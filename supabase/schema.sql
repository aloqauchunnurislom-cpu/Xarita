-- XARITA — learner statistics in Supabase (user decision 2026-11-29).
-- Run once: Supabase → SQL Editor → paste this whole file → Run. Safe to run again.
--
-- Security model (the browser holds only the public anon/publishable key):
--   * Tables have RLS ON and NO policies, and anon/authenticated have no table rights:
--     nobody can read or write them directly through the API.
--   * Browsers write only through sync_learner / forget_learner (security definer, strict validation).
--     A learner is identified by a random 32-hex id kept in that browser — it works like a secret,
--     the admin panel shows only its first 8 characters.
--   * Reading is only through admin_* functions, which require a signed-in Supabase user whose
--     e-mail is listed in public.admins.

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

create table if not exists public.admins (
  email text primary key check (email = lower(email))
);
alter table public.admins enable row level security;
revoke all on table public.admins from anon, authenticated;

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

-- ---------------------------------------------------------------- reads (admin only)

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select auth.role() = 'authenticated'
     and exists (select 1 from public.admins a where a.email = lower(coalesce(auth.jwt()->>'email', '')));
$$;

create or replace function public.admin_stats() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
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
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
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
revoke execute on function public.is_admin()                        from public, anon, authenticated;
revoke execute on function public.admin_stats()                     from public, anon, authenticated;
revoke execute on function public.admin_learners(integer, integer)  from public, anon, authenticated;

grant execute on function public.sync_learner(jsonb)                to anon, authenticated;
grant execute on function public.forget_learner(text)               to anon, authenticated;
grant execute on function public.is_admin()                         to authenticated;
grant execute on function public.admin_stats()                      to authenticated;
grant execute on function public.admin_learners(integer, integer)   to authenticated;

-- Then add yourself as admin (your Supabase Auth user's e-mail, lower case):
--   insert into public.admins (email) values ('you@example.com') on conflict do nothing;
