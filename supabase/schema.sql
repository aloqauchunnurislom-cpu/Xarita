-- XARITA — learner statistics in Supabase (user decision 2026-11-29).
-- Run once: Supabase → SQL Editor → paste this whole file → Run. Safe to run again.
--
-- Security model (the browser holds only the public anon/publishable key):
--   * Tables have RLS ON and NO policies, and anon/authenticated have no table rights:
--     nobody can read or write them directly through the API.
--   * Browsers write only through sync_learner / forget_learner (security definer, strict validation).
--     A learner is identified by a random 32-hex id kept in that browser — it works like a secret,
--     the admin panel shows only its first 8 characters.
--   * Reading is only through admin_* functions, callable ONLY with the service key — which lives only in the
--     site's server env (Vercel: SUPABASE_SERVICE_ROLE_KEY) behind the admin panel's login (src/middleware.ts).

create table if not exists public.learners (
  id                 text primary key check (id ~ '^[a-f0-9]{32}$'),
  name               text not null check (char_length(name) between 1 and 64),
  avatar             smallint not null default 0 check (avatar between 0 and 31),
  level_id           text check (level_id ~ '^[a-z0-9-]{1,32}$'),
  survey             jsonb,
  survey_at          timestamptz,
  subjects           jsonb not null default '[]'::jsonb,
  streak             integer not null default 0 check (streak between 0 and 10000),
  last_learned_at    timestamptz,
  profile_created_at timestamptz,
  first_seen         timestamptz not null default now(),
  last_seen          timestamptz not null default now()
);
alter table public.learners enable row level security;
revoke all on table public.learners from anon, authenticated;

-- ---------------------------------------------------------------- rate limits (2026-11-29 security review)
-- Counters per key and fixed time window. Keys carry a SHA-256 of the client IP, never the IP itself.

create table if not exists public.rate_limits (
  key          text not null,
  window_start timestamptz not null,
  hits         integer not null default 0,
  primary key (key, window_start)
);
alter table public.rate_limits enable row level security;
revoke all on table public.rate_limits from anon, authenticated;

-- Counts one hit; true while the window holds at most p_max hits. Old windows are cleaned up on the way.
create or replace function public.hit_limit(p_key text, p_window interval, p_max integer) returns boolean
language plpgsql security definer set search_path = public as $$
declare
  v_start timestamptz := date_bin(p_window, now(), timestamptz '2000-01-01');
  v_hits  integer;
begin
  insert into public.rate_limits as r (key, window_start, hits) values (p_key, v_start, 1)
  on conflict (key, window_start) do update set hits = r.hits + 1
  returning hits into v_hits;
  delete from public.rate_limits where window_start < now() - interval '1 day';
  return v_hits <= p_max;
end $$;

-- Hits so far in the current window, without counting a new one.
create or replace function public.limit_hits(p_key text, p_window interval) returns integer
language sql stable security definer set search_path = public as $$
  select coalesce((select hits from public.rate_limits
                    where key = p_key and window_start = date_bin(p_window, now(), timestamptz '2000-01-01')), 0);
$$;

-- SHA-256 of the caller's IP as PostgREST sees it (first X-Forwarded-For entry).
create or replace function public.client_ip_hash() returns text
language sql stable security definer set search_path = public as $$
  select encode(sha256(convert_to(coalesce(nullif(btrim(split_part(
    coalesce(current_setting('request.headers', true), '{}')::json->>'x-forwarded-for', ',', 1)), ''), 'unknown'), 'UTF8')), 'hex');
$$;

-- Admin sign-in guard, called by the site's server (service key) with a hash of the visitor's IP BEFORE the password is
-- checked: every attempt counts (atomically, so parallel requests can't slip through). At most 10 attempts per IP and
-- 50 overall per 15 minutes; true = this attempt may go ahead.
create or replace function public.admin_login_attempt(p_ip_hash text) returns boolean
language plpgsql security definer set search_path = public as $$
declare
  v_ip  boolean := public.hit_limit('login:' || p_ip_hash, interval '15 minutes', 10);
  v_all boolean := public.hit_limit('login:all', interval '15 minutes', 50);
begin
  return v_ip and v_all;
end $$;

-- ---------------------------------------------------------------- writes (browsers)

create or replace function public.sync_learner(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare
  v_id       text := p->>'id';
  v_name     text := btrim(coalesce(p->>'name', ''));
  v_level    text := nullif(p->>'levelId', '');
  v_survey   jsonb := p->'survey';
  v_subjects jsonb := coalesce(p->'subjects', '[]'::jsonb);
  v_clean    jsonb;
  s          jsonb;
begin
  if jsonb_typeof(p) <> 'object' or octet_length(p::text) > 8000 then
    raise exception 'bad payload' using errcode = '22023';
  end if;
  if v_id is null or v_id !~ '^[a-f0-9]{32}$' then raise exception 'bad id' using errcode = '22023'; end if;
  if char_length(v_name) not between 1 and 64 then raise exception 'bad name' using errcode = '22023'; end if;
  if v_level is not null and v_level !~ '^[a-z0-9-]{1,32}$' then raise exception 'bad level' using errcode = '22023'; end if;

  if v_survey is null or jsonb_typeof(v_survey) = 'null' then
    v_survey := null;
  elsif jsonb_typeof(v_survey) <> 'object'
     or (select count(*) from jsonb_object_keys(v_survey)) <> 3
     or coalesce(v_survey->>'aiUse', '')     <> all (array['daily','weekly','rarely','never'])
     or coalesce(v_survey->>'duration', '')  <> all (array['starting','lt6m','6to12m','1to3y','gt3y'])
     or coalesce(v_survey->>'selfLevel', '') <> all (array['a1','a2','b1','b2','c1','unsure']) then
    raise exception 'bad survey' using errcode = '22023';
  end if;

  if jsonb_typeof(v_subjects) <> 'array' or jsonb_array_length(v_subjects) > 10 then
    raise exception 'bad subjects' using errcode = '22023';
  end if;
  for s in select value from jsonb_array_elements(v_subjects) loop
    if jsonb_typeof(s) <> 'object'
       or coalesce(s->>'id', '') !~ '^[a-z0-9-]{1,64}$'
       or jsonb_typeof(s->'learned') is distinct from 'number'
       or jsonb_typeof(s->'total') is distinct from 'number'
       or (s->>'learned')::int not between 0 and 10000
       or (s->>'total')::int not between 0 and 10000
       or (jsonb_typeof(s->'next') = 'string' and (s->>'next') !~ '^[a-z0-9-]{1,64}$')
       or (jsonb_typeof(s->'next') not in ('string', 'null'))
       or (jsonb_typeof(s->'nextLevel') = 'string' and (s->>'nextLevel') !~ '^[a-z0-9-]{1,32}$')
       or (jsonb_typeof(s->'nextLevel') not in ('string', 'null')) then
      raise exception 'bad subject' using errcode = '22023';
    end if;
  end loop;
  -- keep only the known fields
  select coalesce(jsonb_agg(jsonb_build_object(
           'id', e->>'id', 'learned', (e->>'learned')::int, 'total', (e->>'total')::int,
           'next', e->'next', 'nextLevel', e->'nextLevel')), '[]'::jsonb)
    into v_clean from jsonb_array_elements(v_subjects) e;

  -- per IP: at most 20 new learners an hour and 300 updates an hour (a script can't flood the statistics)
  if not exists (select 1 from public.learners where id = v_id)
     and not public.hit_limit('new:' || public.client_ip_hash(), interval '1 hour', 20) then
    raise exception 'too many new learners' using errcode = '54000';
  end if;
  if not public.hit_limit('sync:' || public.client_ip_hash(), interval '1 hour', 300) then
    raise exception 'too many updates' using errcode = '54000';
  end if;

  insert into public.learners as l
    (id, name, avatar, level_id, survey, survey_at, subjects, streak, last_learned_at, profile_created_at)
  values (
    v_id, v_name,
    least(greatest(coalesce((p->>'avatar')::int, 0), 0), 31),
    v_level, v_survey,
    case when v_survey is null then null else (p->>'surveyAt')::timestamptz end,
    v_clean,
    least(greatest(coalesce((p->>'streak')::int, 0), 0), 10000),
    (p->>'lastLearnedAt')::timestamptz,
    (p->>'profileCreatedAt')::timestamptz
  )
  on conflict (id) do update set
    name = excluded.name, avatar = excluded.avatar, level_id = excluded.level_id,
    survey = excluded.survey, survey_at = excluded.survey_at, subjects = excluded.subjects,
    streak = excluded.streak, last_learned_at = excluded.last_learned_at,
    profile_created_at = excluded.profile_created_at, last_seen = now();
end $$;

-- "Chiqish" in the account panel: the learner's row is removed.
create or replace function public.forget_learner(p_id text) returns void
language sql security definer set search_path = public as $$
  delete from public.learners where id = p_id and p_id ~ '^[a-f0-9]{32}$';
$$;

-- ---------------------------------------------------------------- Google accounts (user request 2026-12-05)
-- A learner who signs in with Google (Supabase Auth) keeps profile + survey + progress here, one row per account,
-- so it follows them to every device. The browser reads / writes ONLY its own row, through account_load /
-- account_save (auth.uid() comes from the signed-in user's token; the anon key alone gets nothing).
-- (Not "accounts" / "user_data": the cleanup at the end of this file drops those older tables.)

create table if not exists public.account_data (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.account_data enable row level security;
revoke all on table public.account_data from anon, authenticated;

-- The signed-in user's row: { data, updatedAt } or null.
create or replace function public.account_load() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('data', a.data, 'updatedAt', a.updated_at)
    from public.account_data a
   where auth.uid() is not null and a.user_id = auth.uid();
$$;

-- Replaces the signed-in user's row; returns the new updated_at (as jsonb, the same form account_load gives). Only the known top-level keys are kept
-- (the browser sanitizes their insides again when it reads them back). At most 120 saves a minute per account.
create or replace function public.account_save(p jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid  uuid := auth.uid();
  v_at   timestamptz := now();
  v_data jsonb;
begin
  if v_uid is null then raise exception 'not signed in' using errcode = '42501'; end if;
  if jsonb_typeof(p) <> 'object' or octet_length(p::text) > 200000 then
    raise exception 'bad payload' using errcode = '22023';
  end if;
  if jsonb_typeof(p->'progress') is distinct from 'object' then raise exception 'bad progress' using errcode = '22023'; end if;
  if p->'profile' is not null and jsonb_typeof(p->'profile') not in ('object', 'null') then
    raise exception 'bad profile' using errcode = '22023';
  end if;
  if p->'survey' is not null and jsonb_typeof(p->'survey') not in ('object', 'null') then
    raise exception 'bad survey' using errcode = '22023';
  end if;
  if not public.hit_limit('acct:' || v_uid::text, interval '1 minute', 120) then
    raise exception 'too many saves' using errcode = '54000';
  end if;
  v_data := jsonb_build_object('profile', coalesce(p->'profile', 'null'::jsonb),
                               'survey',  coalesce(p->'survey', 'null'::jsonb),
                               'progress', p->'progress');
  insert into public.account_data as a (user_id, data, updated_at) values (v_uid, v_data, v_at)
  on conflict (user_id) do update set data = excluded.data, updated_at = excluded.updated_at;
  return to_jsonb(v_at);
end $$;

-- ---------------------------------------------------------------- reads (admin only)

create or replace function public.admin_stats() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.role() is distinct from 'service_role' then raise exception 'forbidden' using errcode = '42501'; end if;
  return jsonb_build_object(
    'learners', jsonb_build_object(
      'total',      (select count(*) from learners),
      'new7d',      (select count(*) from learners where first_seen > now() - interval '7 days'),
      'active7d',   (select count(*) from learners where last_seen > now() - interval '7 days'),
      'learning7d', (select count(*) from learners where last_learned_at > now() - interval '7 days')),
    'survey', jsonb_build_object(
      'total', (select count(*) from learners where survey is not null),
      'answers', (select coalesce(jsonb_object_agg(q, counts), '{}'::jsonb) from (
          select q, jsonb_object_agg(a, n) as counts from (
            select k.key as q, k.value as a, count(*) as n
              from learners l, jsonb_each_text(l.survey) k
             where l.survey is not null group by 1, 2) x
          group by q) y)),
    'progress', (select coalesce(jsonb_object_agg(sid, counts), '{}'::jsonb) from (
        select sid, jsonb_object_agg(stage, n) as counts from (
          select e->>'id' as sid,
                 case when (e->>'total')::int > 0 and (e->>'learned')::int >= (e->>'total')::int then 'done'
                      when (e->>'learned')::int = 0 then 'none'
                      else coalesce(e->>'nextLevel', '?') end as stage,
                 count(*) as n
            from learners l, jsonb_array_elements(l.subjects) e group by 1, 2) x
        group by sid) y)
  );
end $$;

create or replace function public.admin_learners(p_offset integer default 0, p_limit integer default 50) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  v_off   integer := greatest(coalesce(p_offset, 0), 0);
  v_lim   integer := least(greatest(coalesce(p_limit, 50), 1), 200);
  v_total integer;
begin
  if auth.role() is distinct from 'service_role' then raise exception 'forbidden' using errcode = '42501'; end if;
  select count(*) into v_total from learners;
  return jsonb_build_object(
    'learners', (select coalesce(jsonb_agg(jsonb_build_object(
        'id', left(t.id, 8), 'name', t.name, 'avatar', t.avatar, 'levelId', t.level_id,
        'survey', t.survey, 'subjects', t.subjects, 'streak', t.streak,
        'lastLearnedAt', t.last_learned_at, 'firstSeen', t.first_seen, 'lastSeen', t.last_seen)
        order by t.last_seen desc), '[]'::jsonb)
      from (select * from learners order by last_seen desc offset v_off limit v_lim) t),
    'next', case when v_off + v_lim < v_total then v_off + v_lim else null end,
    'total', v_total);
end $$;

-- ---------------------------------------------------------------- who may call what

revoke execute on function public.sync_learner(jsonb)               from public, anon, authenticated;
revoke execute on function public.forget_learner(text)              from public, anon, authenticated;
revoke execute on function public.admin_stats()                     from public, anon, authenticated;
revoke execute on function public.admin_learners(integer, integer)  from public, anon, authenticated;
revoke execute on function public.hit_limit(text, interval, integer) from public, anon, authenticated;
revoke execute on function public.limit_hits(text, interval)        from public, anon, authenticated;
revoke execute on function public.client_ip_hash()                  from public, anon, authenticated;
revoke execute on function public.admin_login_attempt(text)         from public, anon, authenticated;

grant execute on function public.sync_learner(jsonb)                to anon, authenticated;
grant execute on function public.forget_learner(text)               to anon, authenticated;
grant execute on function public.admin_stats()                      to service_role;
grant execute on function public.admin_learners(integer, integer)   to service_role;
grant execute on function public.admin_login_attempt(text)          to service_role;

revoke execute on function public.account_load()                    from public, anon, authenticated;
revoke execute on function public.account_save(jsonb)               from public, anon, authenticated;
grant execute on function public.account_load()                     to authenticated;
grant execute on function public.account_save(jsonb)                to authenticated;

-- Removed in the 2026-11-29 revision (admin sign-in moved to the site): drop them if an older version ran.
drop function if exists public.is_admin();
drop table if exists public.admins;
-- first draft of the login limit (check, then count) — replaced by admin_login_attempt
drop function if exists public.admin_login_blocked(text);
drop function if exists public.admin_login_failed(text);

-- Login + password accounts were tried on 2026-11-29 and removed the same day (profiles stay in the browser):
-- drop them if that version of this file ran.
drop trigger if exists xarita_on_auth_user_created on auth.users;
drop function if exists public.on_auth_user_created();
drop function if exists public.admin_account_id(text);
drop table if exists public.user_data;
drop table if exists public.accounts;
