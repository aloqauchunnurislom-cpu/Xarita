# XARITA

Free educational website: a **visual learning map** for a subject, where every
step of the map is connected to AI (copy-ready prompts now, built-in AI later).
First map: **English for Uzbek speakers** (A1 → C1). The structure is generic —
new subjects are added by adding data only.

## Stack
- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`)
- No own backend, no AI calls (yet). Profile and progress live in the browser (`localStorage`); optional Google sign-in syncs them (below). All pages are static.
  Supabase (user decision 2026-11-29, `supabase/schema.sql` + README): CloudSync sends each profile's name, level, survey
  answers and progress COUNTS/IDS via `sync_learner`; signing out calls `forget_learner`. Admin reads (`admin_*`) are
  granted to service_role only and called from `/api/admin-data/[kind]` with SUPABASE_SERVICE_ROLE_KEY (server env).
  Tables are closed (RLS, no policies) — any new data path = a new validated security-definer function.
- Google sign-in (user request 2026-12-05): Supabase Auth, plain-fetch PKCE in `lib/auth.ts` (→ /login/callback). The account's
  profile + survey + progress live in `account_data` (account_load / account_save, schema.sql); `lib/account.ts` syncs
  (take / save / merge by the last synced snapshot), `AccountSync` in the root layout. Local profiles still work without it.
  Google Cloud project `xarita-516810` (OAuth client "Xarita web", consent screen in production, no logo). Privacy: /maxfiylik.
- Admin lock (user request 2026-11-29): `src/middleware.ts` + `lib/server/admin-gate.ts` guard /admin and admin APIs on the
  server: ADMIN_LOGIN / ADMIN_PASSWORD (≥12) env → /admin/login sets an HMAC HttpOnly cookie (12 h); production without
  them = 404; dev without them = open. The Telegram bot sign-in is only for the Bot section.
- Visuals: CSS/SVG only, no animation/graphics libraries — one exception: React Flow (`@xyflow/react` 12) draws the graph
  map at /xarita/<subject> (user decision 2026-11-25). Fonts: Sofia Sans + Semi Condensed (map station names), self-hosted via
  next/font/local from src/app/fonts (OFL; no Google Fonts).
  Design: a transit / route map ("marshrut sxemasi") on light paper; dark follows the OS unless the learner picks a
  theme (ThemeToggle: device → light → dark, saved in localStorage `xarita:theme`, applied before paint by
  `themeScript` from `lib/theme.ts` in the root layout → `html[data-theme]`).

## Commands
- `npm run dev` — dev server at http://localhost:3000, bound to 127.0.0.1 only (the admin's local editors write files)
- `npm run dev:lan` — reachable from the network (phone testing); admin file writing is OFF there
- `npm run build` / `npm start` — production build / serve
- `npm run lint`
- `npm run validate:map` — checks `data/*_topics.json` (errors / warnings / info) and their Uzbek titles
- `npm run validate:practice` — checks the conversation pairs, idioms, translation sentences and writing samples (docs/sifat-mezonlari.md):
  counts, tense of each pair, level grammar (A1–B1), and NO repeats or templates — across all three files, all levels and
  the station lessons (T1 same sentence, T2 near-same, T3 same frame / content, T6 lesson sentences). Keep it at 0 / 0
  It also checks the «Farqlar» data (docs/farqlar-mezonlari.md): grammar ≤ the `after` station on EVERY option (D1), the
  signal of each quiz / scene line quoted in «…» and present in the sentence (M2), no stative -ing (M3), counts
  Level criteria (2026-12-02): docs/daraja-mezoni.md §2 — grammar (A1 conversation sections follow the stations), vocabulary
  (Cambridge Starters+Movers → A1, Flyers+A2 Key → A2, B1 Preliminary → B1; `manba/tashqi/wordlists.json`, git-ignored, built by
  `python3 -I scripts/build-wordlists.py`; extras in src/content/practice/vocab.ts), sentence length and A1 clauses
- `npm run validate:lessons` — checks the station lessons (`src/content/lessons/check.ts`): broken test items, `[ ]` marks,
  Uzbek letters, lesson id ↔ map module (errors) and English that uses a later station's grammar (warnings). Keep it at 0 / 0;
  a translation answer starting with `~` is accepted but not shown (a correct form not taught yet)

## Folder structure
```
src/
  app/
    layout.tsx              bare document (html/body, skip link); two route groups give it a frame:
    (site)/                 public pages with SiteHeader (main menu) + SiteFooter
      page.tsx              home: hero + RouteDiagram, ResumeCard, how it works, the lines, CTA
      maslahatlar/          tips & quotes (2026-11-29): data/maslahatlar.json (newest first) via src/content/tips.ts, TipCard frames
      yol-2027/             «Yoʻl 2027» habit tracker (user request 2026-12-06): 12 habits, one per month
                            (src/content/habits/2027.ts), every day marked done / missed; marks in localStorage
                            `xarita:odatlar:v1` (lib/habits-store.ts, not in backups or the account yet); HabitYear component.
                            In the main menu — the desktop menu now starts at lg (6 items)
      level-check/          two tabs (LevelCheckTabs): «Qisqa test» (2026-12-08, default) = PlacementTest, 6 new questions per
                            main-map line (src/content/placement, checked by validate:practice), it stops at the first line with
                            < 5 / 6 right → start line; wrong answers link to their stations. «Oʻzimni baholayman» = the
                            self-assessment (2026-11-29): 4 can-do statements per line (LevelCheck)
      xarita/[subject]/     GRAPH MAP (2026-11-25): open to everyone, driven by data/<subject>_topics.json; [node]/ = one
                            station's page. THE MAIN MAP: every "Xarita" link uses mainMapHref (map/links.ts)
                            mavzular/ = "Tematik mavzular" (2026-11-29): weekly themes, vocabulary → speaking → Q&A,
                            data/xarita_themes.json via src/map/themes.ts (2026-12-06, user request: replaced by Food & Cooking, Shopping & Money,
                            Travel & Transport, Health & Body; no companion name); linked from the map header;
                            each week has a workbook (words, reading, dialogue, 50 sentences to learn, model writing) from
                            src/content/themes (2026-12-01)
                            oqish/ = graded reading texts (2026-12-01): list public, oqish/[text] members only; data in
                            src/content/reading, each text tied to the station after which it can be read (`after`); STORIES (user request
                            2026-12-10, kind "story", texts/stories-a1|a2|b1.ts): 12 long ones (4 per level, 30+ sentences), idioms marked
                            [ ] in the text = the `idioms` list in the same order, shown beside it; norms STORY_NORMS, docs/daraja-mezoni.md §3.1
                            feellar/ = irregular verbs (2026-12-01, members only): table + cards, test, typing, gap sentences;
                            data in src/content/verbs. Both are linked from the map page (MapExtras) and from station pages
                            mashgulotlar/ = the PRACTICE hub (user request 2026-12-01, in the main menu as «Mashgʻulotlar»):
                            suhbat/ (conversation Q&A, A1 100 · A2 160 · B1 100 · B2 100, by tense; A1 = to be, Present Simple, there is, can only), idiomalar/ (25 per level), yozish/
                            (writing samples, 20 per level, 2026-12-02: task, sample + translation, phrases, checklist), tarjima/
                            (2026-12-10: by TOPIC — one per A1–B1 grammar station in map order, six for B2; ≥ 20 uz→en and ≥ 20 en→uz each;
                            list public, tarjima/[topic] members only, data src/content/translation/{a1,a2,b1,b2}.ts, criteria docs/daraja-mezoni.md §5) + reading, themes, verbs. Lists public, practice modes and
                            the translation trainer members only. Data: src/content/conversation|idioms|translation|writing
                            (english.ts each, types in src/content/practice), cards from components/practice/extras.ts
                            tinglash/ = Listening (user request 2026-12-08, public): 60 A1 shadowing videos from the YouTube playlist
                            of the channel English Shadowing (src/content/listening), short topics then longer stories; links open
                            YouTube (no embed), the channel is credited
                            farqlar/ = «Farqlar» (user request 2026-12-08, public; test members only): similar forms side by side
                            (I go / I'm going / I went / I've been, some / any, used to / be used to …), 40 differences A1 13 · A2 14 ·
                            B1 13 in src/content/differences (a1/a2/b1.ts). Each: forms, one situation in every form, 2 examples per
                            form, Uzbek note, 3 mistakes, 8+ test items; each opens `after` a station (shown on that station page via
                            StationExtras). Criteria docs/farqlar-mezonlari.md, plan docs/farqlar-reja.md; checked by validate:practice
                            sonlar/ = «Sonlar, sanalar, vaqt» (2026-12-08, learner-side audit): the strand S-NUM had no content. Rules
                            public, trainer members only (numbers / time / dates / listen-and-type). The English is GENERATED by
                            src/content/numbers/english.ts (British: "three hundred and forty-five", "quarter to eight", "the
                            twenty-first of March") — right by construction; change the generators, not single answers
                            sozlar/ = «Soʻz boyligi» (2026-12-08, learner-side audit): 263 everyday A1 words in 14 topics
                            (src/content/vocabulary; food, shopping, travel, health stay in the theme weeks), word lists public
                            with audio, cards (both directions) + a 10-word test members only; spaced review 1·3·7·14·30 days in
                            lib/vocab-store.ts (localStorage `xarita:sozlar:v1`, not in backups yet). The strand S-VOCAB links here
                            xatolar/ = «Xatolar daftari» (2026-12-08, members only, noindex): every wrong answer of a station or
                            «Farqlar» test (QuizPanel `track`) is asked again after 1 and 3 days (Leitner; the third right answer
                            takes it out, a wrong one starts it again); tests with a best score under 70 % are listed. Results +
                            notebook: lib/quiz-store.ts (localStorage `xarita:testlar:v1`, NOT in backups or the account yet);
                            StationScore shows the best score beside «Oʻrgandim», the account panel has a MistakesCard
    (admin)/admin/          ADMIN PANEL (user request 2026-11-24), own frame (AdminShell), noindex, not linked, LOCKED (middleware):
                            dashboard, content/ (subject JSON editor), site/ (home texts), users/ (stats, survey,
                            learners), bot/ (broadcast, send log). Local editors → /api/admin/* (dev only);
                            users/bot → bot server admin API with a Telegram-approved session (lib/admin-api.ts)
    api/admin/              content/[subject], site-texts: LOCAL file API — 404 unless NODE_ENV=development and not
                            dev:lan; Host must be localhost, writes need same Origin + JSON (lib/server/local-admin.ts)
    (account)/              the learner's own space, SEPARATE from the main menu (user decision 2026-11-23):
      layout.tsx            AccountHeader only (logo · "Kabinet", Xarita, Resurslar, ← Saytga qaytish); no footer
      maps/[subject]/       earlier map, kept in the repo (don't delete): /maps/english redirects to /xarita/english (next.config)
                            unless ?eski=1 — only linked as "Eski xarita" in ProfileView (MEMBERS ONLY via MemberGate; static params from content registry)
        [topic]/            a topic's own page (MEMBERS ONLY; static params for every topic of the route)
      resources/            every resource, filterable by kind, linked to topics (MEMBERS ONLY via MemberGate)
      profile/              account panel: greeting, next step, stats, progress per level, settings (backup, reset)
      login/                create a local profile (no password, no server)
    not-found.tsx ("Bunday bekat yoʻq"), globals.css (design tokens), icon.svg, manifest.ts, sitemap.ts, robots.ts,
    opengraph-image.tsx (drawn with next/og) — absolute URLs come from `site.url` (Vercel production domain, else NEXT_PUBLIC_SITE_URL).
                            Don't set `openGraph` in a page's metadata: it replaces the root one and drops the image
  components/
    layout/                 SiteHeader (sticky; links fold into a menu below md; account = one button → /profile),
                            AccountHeader, SiteFooter, Logo (+ LogoMark), PlaceholderPage
    ui/                     LineBullet (a level's round line badge), Avatar (initial on the chosen line colour)
    home/                   one "train journey": RouteDiagram (hero: octilinear lines from
                            real levels, names off the lines, hover dims other lines, train), Ticker (platform
                            announcements: everyday English + Uzbek, LED-style marquee), ResumeCard (ticket),
                            Ride + Stop (main line snakes down the page in SVG: sections alternate left/right — the
                            page pads that side via `pl/pr-[var(--pad)]` — and the line crosses the centre between
                            them (45°–straight–45°) at an English vocabulary station; fills by scroll, the train
                            rides at the scroll position and turns with the line; stop signs are bilingual), Tangle (stop 1, scroll-driven),
                            Demo (stop 2, 10 s CSS loop, plays only on screen), LineStrip (stop 3, metro-car diagram, tabs), AiCards (stop 4), Board (terminal,
                            split-flap departures board)
    motion/hooks.ts         useInView (data-inview / data-playing), useScrollProgress (writes --p 0–1)
    map/                    SubjectMap (RouteScheme overview + vertical lines with Station rows linking to topic
                            pages, checkpoints as interchanges, "Keyingi bekat"), CopyButton
    graph/                  the graph map: MapCanvas (client, React Flow, drawing only), Marker, MapLegend, StationList (no-JS
                            fallback), Neighbourhood (before → here → next), TopicTable, LessonSlot, MarkStation, MapProgress (empty place for lessons)
    topic/                  TopicPage (client): one topic on its own page — mark learned, what to know, subtopics
                            as a mini line, 3 prompts (copy / open in ChatGPT·Claude), resources, prev/next, ← → keys
    resources/              ResourceLibrary (client: kind filter), KindIcon
    level/                  LevelCheck (client): can-do self-assessment, nothing sent, can save the profile level
    themes/                 ThemeResources (interchange-style resources block)
    admin/                  AdminShell, AdminLogin + RemoteGate, Dashboard, ContentEditor, SiteTextsEditor, UsersView,
                            BotView, ui.tsx (Field/Area/Select/StringList/SaveBar/… — admin is plain, no motion)
    user/                   ProfileForm, LoginView, ProfileView, MemberGate + GateLink + loginFor(),
                            ReminderCard (Telegram reminders in the account panel), BotSync (root layout: pushes
                            reminder settings + progress summary to the bot server once linked),
                            Onboarding (welcome survey in an envelope; mounted in the root layout) — all client
  content/
    types.ts                Subject -> Level -> Topic {description, shouldKnow, subtopics?, prompts, resources} + Checkpoint
    index.ts                subject registry, getSubject(), buildMapPath(), subjectStats(), routeTopics(),
                            routeLevels() (slim copy for client components), subjectResources()
    links.ts                topicHref() (→ /maps/<subject>/<topic>), topicIdFromHash() (old #t= links) — data-free
    validate.ts             structural content checks; run when the registry loads (unique ids, ≤4 major topics,
                            3 prompt kinds, https, enums) + parseSubject() strict shape check for untrusted JSON
    templates.ts            prompt templates (draftPrompts, tensePrompts) for new topics
    lessons/                station lessons + check.ts (the checker of lessons, reading, verbs and theme workbooks)
    reading/ verbs/ themes/ reading texts, irregular verbs, theme workbooks (2026-12-01); plain .ts data, server-side only
    subjects/english.json   English map DATA (edited in /admin/content or by hand); english.ts only imports it.
                            The pre-JSON TypeScript original: manba/english-ts-zaxira-2026-11-24.txt.
                            English map data: A1–A2 = 4 tenses (one week each) + irregular verbs + 4-tense review,
                            from `manba/javob.txt` (draft, test questions not used yet); B1–C1 = placeholder samples
  map/                      graph map logic (relative .ts imports: also compiled for the validator script):
                            types, validate, titles, load (getMap), graph (next / implied / strands), view (slim props),
                            layout (wide ≥1180 / compact), links, registry (subjects)
  i18n/
    uz.ts                   ALL UI strings (Uzbek, Latin script) — never hard-code UI text in components
    editable.json           home texts the admin edits (spread into t.home); checked by lib/site-texts.ts
    index.ts                exports active language as `t`
  lib/lines.ts              lineColor(i) → { base: "var(--lI)", fg: "var(--lI-fg)" } (A1 red, A2 gold, B1 green, B2 blue,
                            C1 purple, teal; values per theme in globals.css); also avatar colours; softLine()
  lib/theme.ts              ThemeChoice, THEME_KEY, themeScript (plain module — the server layout imports it)
  lib/survey.ts             welcome survey: questions → answer ids (stable, for sending later), SurveyRecord
  lib/site.ts               author name, Telegram, email
  lib/user-store.ts         profile + learned topics in localStorage (useUserData, userActions, currentStreak);
                            everything read is sanitized; exportBackup/importBackup (JSON file, merge)
  lib/next-step.ts          nextStep() / routeProgress() — shared by the map, the account panel and ResumeCard
  map/route.ts              mapRoute(): the main map as a RouteLevel[] (progress key, station hrefs, profile level → start line)
                            — ResumeCard and the account panel follow the MAIN map (2026-11-29)
  lib/reminders.ts          Telegram reminder settings (time, ISO weekdays, tz, secret link code) — plain module
  lib/safe-path.ts          safeLocalPath(): the only way to turn a ?next= value into a same-site path
  lib/site-texts.ts         parseSiteTexts() for editable.json; lib/admin-api.ts — admin session + bot admin API + localApi
  lib/server/local-admin.ts guard + atomic JSON writes for /api/admin (dev only)
  lib/cloud.ts              Supabase client (plain fetch): cloudRpc, learner id, cloudAuth; components/user/CloudSync
  lib/bot-api.ts            client for the SEPARATE bot server (docs/telegram-bot.md): status/sync/test/unlink;
                            env NEXT_PUBLIC_TELEGRAM_BOT + NEXT_PUBLIC_BOT_API_URL (unset → "coming soon" card)
  lib/ai-links.ts           AI assistants a prompt opens in (prefilled URL, no API call)
  map/prompts.ts            AI prompts of a station (2026-12-08): explain · practice · talk · check, built from the station's lesson
                            (rule headings, ✗ → ✓ notes, the 4 stations before it; a review lists its stations); StationPrompts
                            shows them on every English station page under the lesson (copy / open in ChatGPT · Claude)
  lib/speech.ts             reading English aloud with the browser's own voice (Web Speech API, no library, nothing sent by the
                            site): local en-GB voice first, sentence by sentence. components/ui/SpeakButton (drawn only when an
                            English voice exists; never inside another button) beside lesson examples, farqlar, verbs,
                            conversation pairs, reading paragraphs, theme sentences and the numbers page
data/                       xarita_topics.json = single source of truth of the graph map: NEVER edit its content without asking,
                            report problems instead; xarita_titles.uz.json = approved Uzbek titles (levels, reviews, strands)
scripts/                    validate-map.ts (compiled by tsc, run with plain node)
manba/                      source notes from the user's NotebookLM + pr-*.txt request files; answers come back
                            here as .txt files (javob.txt = the 4-tense answer)
```

## Conventions
- UI text → `src/i18n/uz.ts`. Learning content → `src/content/subjects/*.ts`.
- Translations never show by themselves (user request 2026-12-09): Uzbek meanings of English sentences go in `<Uz>`, word lists in
  `<UzGroup>` + `<UzItem>` (`components/ui/Uz.tsx`), opened by the «Tarjima» button.
- Uzbek uses the typographic letters `oʻ`, `gʻ` (U+02BB) and `ʼ` (U+02BC) for the tutuq belgisi.
- Topics may set `importance: "minor"`; on the map major topics are big stations, minor ones small stops with a
  "Qoʻshimcha" tag (validator still allows max 4 major topics per level).
- Content items carry `status: "draft" | "published"`. Draft content shows a "Namuna" badge and a notice on the map.
- To add a subject: create `src/content/subjects/<id>.ts` exporting a `Subject`, add it to `subjects` in `src/content/index.ts`. The route `/maps/<id>` is generated automatically.
- Checkpoints are placed on the path via `afterLevelId`.
- Topics open on their own page (user decision 2026-11-23: no side panel — the lessons are still being built):
  `/maps/<subject>/<topic id>`, always built with `topicHref()`. Old `/maps/<subject>#t=<id>` links are forwarded by
  `SubjectMap`. Level anchors stay `#level-<id>`.
- Client components must not import `@/content` (it bundles all subject data); pass slim props
  (`routeLevels()`) from the server page and import helpers from `@/content/links`.
- Accessibility: respect `prefers-reduced-motion` (all animations live inside a `no-preference` media query in globals.css), keep text contrast high (ink-3 is the lightest text colour), everything must work at ~360–400px width and by keyboard.
- Guests vs members (user decision, 2026-11-23, replaces the earlier "short public map"): the main menu has
  Bosh sahifa + Xarita (the open graph map, user decision 2026-11-25) + Mashgʻulotlar (2026-12-01) + Darajani aniqlash +
  Maslahatlar (+ Kirish / Kabinet). The OLD map and the resources are members-only: their pages are
  wrapped in `<MemberGate>` (guests see a "Profil yaratish" card). Every link into them from public pages uses
  `<GateLink>` (guests → `/login?next=<that link>`; `LoginView` returns there, same-site paths only), so clicking a
  topic on the home page either opens it in the member's map or asks to sign up. This is a UX gate, not access
  control: with no server the full content still ships in the page data.
- Welcome survey (user request 2026-11-23, docs/sorovnoma.md): asked once a profile exists and `survey` is null
  (any page except /login): envelope flies in → opens → card with 3 questions (AI use, how long, self level).
  Answers are ids from `lib/survey.ts`, saved via `userActions.saveSurvey` (also sets profile.levelId), shown and
  editable in the account panel (`OPEN_SURVEY_EVENT`). "Keyinroq"/Esc snoozes for the session only. The sign-up form
  no longer asks the level (`ProfileForm askLevel={false}`). Sending answers to the author is NOT built yet.
- Telegram bot (user decision 2026-11-24): a separate bot server (Python/Node on a VPS), NOT inside Next.js. The site
  talks to its HTTP API from the browser; the only credential is the per-browser link code (bearer). The bot TOKEN
  never goes into the site or any NEXT_PUBLIC_* var. The API contract lives in docs/telegram-bot.md — change both
  together. The link code is never put in backup files. Env template: `.env.example`.
- Admin panel security model: the page is public code with no secrets. Local editors are protected by the local API
  (dev + localhost + Origin), remote data by the bot server (Telegram ADMIN_IDS → short session token in
  sessionStorage). Any new admin write must re-validate on the server side (parseSubject / parseSiteTexts style).
- Security (audit 2026-11-24, docs/xavfsizlik-audit.md): security headers + CSP live in next.config.ts (connect-src = self +
  bot origin — add any new host there). Redirect targets from the URL go through `safeLocalPath()` (lib/safe-path.ts),
  never string checks. The bot only receives IDS (BotSnapshot v2) — titles/links come from `/bot-catalog.json`.
  Linking flows show `confirmCode()` and the bot must ask for confirmation. Stored keys are slugs only.
- Accounts: besides Google sign-in (see Stack) there is NO server login. The local "login" creates a profile stored in this browser (`lib/user-store.ts`; a summary goes
  to Supabase for the author's statistics, see Stack);
  never add a password field or anything that looks like real authentication until a backend exists. Components
  must go through `useUserData()` / `userActions` so the storage can be swapped for a real backend later.
  Data is empty on the server and during hydration — use `useHydrated()` before showing "logged out" UI.
- Design tokens: colours are CSS variables in globals.css (`--paper`, `--card`, `--card-2`, `--ink`, `--ink-2`, `--ink-3`,
  `--rule`, `--rule-2`, `--ok`, `--warn-*`, `--danger`), redefined for dark mode and exposed to Tailwind as
  `bg-paper`, `text-ink`, `border-rule`, … Use them, never raw slate/amber/white classes. Level colours come only from
  `lineColor(index)` / `var(--lN)` (never hex), text on a line colour uses its `fg`. Light and dark values are defined
  twice (media query for "device" + `:root[data-theme="dark"]`) — change both. Contrast targets: text ≥ 4.5, lines vs paper ≥ 3; re-measure when changing a colour.
- Visual language: levels = coloured lines, topics = stations (filled when learned), checkpoints = black-ringed
  interchanges, the next topic = "Keyingi bekat" (ink chip + `here-pulse`). Primary buttons are ink on paper.
- Motion: classes in globals.css, all inside the `no-preference` query (`rise`, `draw-line` with `pathLength={1}`,
  `grow-x`, `station-in`, `route-train`, `here-pulse`, `pop`), tuned with `--d` delay. Motion must explain something;
  no scroll-jacking or pinned scenes. Elements must look right in their resting state. Keyframes use `transform`, so
  don't put Tailwind `translate-*`/`scale-*` on the same element.
- Entrances: put `data-inview` (from `useInView`) on a wrapper and give children `.enter` (+ `.enter-left` / `.enter-right`, `--d`);
  hidden "before" states need `html.js` (inline script in the root layout) and live in the motion query.
  Scroll-linked visuals read `--p` from `useScrollProgress`; their `--p` rules also live only in the motion query, so the
  resting state is the finished picture.
- English-learning vibe = a bilingual metro (user request 2026-11-24): signs are Uzbek first, English second
  (italic, `lang="en"`), English words/phrases live in `uz.ts` (`titleEn`, `stopLabelEn`, `rideWords`, `announcements`).
- The account area (`(account)` group) stays plain: no decorative motion, no main menu.
- A horizontal scroller with `sr-only` content inside needs `position: relative` on the scroller (otherwise the
  page overflows sideways in Chromium with reduced motion).

## Graph map (/xarita/<subject>)
- It is the site's main map (user decision 2026-11-25). Guests (user decision 2026-11-29) see the OUTLINE only: lines and
  station signs without names or links (MapCanvas `gated`), plus `MapGate` ("create a profile"); station pages
  `/xarita/<subject>/<node>` are wrapped in `MemberGate`, links to them from public pages use `GateLink`. The map page itself
  is public: link to it with a plain `Link` + `mainMapHref`. Station pages are not in the sitemap.
- Thematic topics are shown on the map page as `ThemesRibbon` (4 week cards; user request 2026-11-29) — since 2026-12-06 BELOW
  the level picker: the page opens with the level names only (`LevelMap`: A1 Boshlangʻich … C1 Yuqori, Linux: its lines); pressing
  a card draws that level's map, pressing it again folds it (user request 2026-12-06).
- Metro style, NOT space (user, 2026-11-25). Levels = lines, modules = stations, reviews = interchanges, satellites only on
  their module's page, strands = thin lines beside the map. Parked topics are dropped in `load.ts`. `meta` is never shown.
- A1 ROADMAP (user request 2026-12-09, supersedes the order below): ONE line L0 «A1» = 18 grammar stations alternating with 18 practice
  checkpoints (review nodes with `practice: true`, ids A1-P01…P18, label «Amaliyot», no lessons yet; they don't end a map row). Grammar ids:
  A1-01, 42, 41, 02, 03, 06, 18, 19, 43, 05, 09, 44, 21, 45, 22, 23, 14, 13 (list A1_ON_MAP in lessons/english/index.ts). Lessons of the
  other A1 stations stay in the files but are off the site; every A1 station on the map has rules + a lesson since 2026-12-10 (rules/a1-6.ts, a1-g10.ts).
  Since then: general reviews A1-R1 (after 1.12), A1-R2 (after 1.24), A1-R3 (end of A1, A2 follows it). Practice texts live in
  lessons/english/a1-practice.ts (P01–P06 = the user's texts + exercises, P07–P18 = stories written by Claude, exercises still to come;
  keep texts simple, story-like, reusing the earlier grammar). manba/amaliyot-matnlari.md collects them all: rebuild with
  `python3 -I scripts/export-practice-texts.py` after every change.
  Older note: A1 line 1 re-ordered 2026-12-09 (user request, plan pasted by the user, 3 groups of 6 without separate lines): A1-01, A1-40 (personal
  pronouns, new), A1-41 (to be: questions and negatives, new; both split from A1-01), A1-02, A1-03, A1-06, R1 · A1-05, A1-09, A1-10, A1-12,
  A1-14, A1-13, R2 · A1-11, A1-15, A1-04, A1-07, A1-08, R3. Lessons of A1-01/06 and R1–R3 tests rewritten (no my / your before A1-05);
  reading our-flat / malikas-bag now after A1-08. Topics 118–119 added. The older order below is otherwise still valid.
  Order (2026-12-01, user approved): checked against the coursebooks in `ingliz tili/` (git-ignored) → manba/mavzular-tartibi.md.
  Lines: L0 «A1 · 1-qism» (A1-01…15), L1 «A1 · 2-qism» (A1-37, A1-16…35 with A1-36 after A1-24, A1-38 after A1-29, A1-39
  after A1-33), L2 «A2» (A2-01…38 + A2-39 «Be able to» before the final review), L3 «B1» (B1-01…30 + B1-31 «Unless and in
  case» after B1-10; 2026-12-08 audit, the user allowed fixing gaps); a review after every 5 stations (A1 line 2: 6). Station ids are stable — the map
  shows positions ("2.3"), ids only appear in URLs — so a new station gets the next free id, never a renumbering.
  Old L0–L3 marks are migrated by migrateMapProgress (src/map/progress.ts), old URLs redirect (next.config.ts).
  Station lessons: src/content/lessons (rules · examples · tests + practice; A1-01…A1-35 written 2026-11-30 in english/a1-g1…g7, A1-36…39 in a1-g8;
  RULES of A1 + A2 rewritten 2026-12-01 from the books in english/rules/ (lesson files take them with rulesOf()); A2 lessons in english/a2-g1…g4,
  B1 rules in english/rules/b1-1…3 and lessons in english/b1-g1…g3 (2026-12-01: every A1, A2 and B1 station has a full lesson);
  practice and test sentences never repeat a sentence of the lesson or another station's (checker, plan §4 V),
  helpers in build.ts, one list in english/index.ts (new lesson files go there; imports carry `.ts` for the validator);
  reviews get a mixed test built by reviewLesson()), after the test "Oʻrgandim — keyingi bekatga"
  (NextStation) marks the station and opens the next one in file order. Level rules in docs/daraja-mezoni.md,
  the reviewed collection of rules and tests in manba/testlar-toplam.md.
- Drawing (redesign 2026-11-30, user: "chiroyli, ekranga sig'adigan, biroz animatsiyali"): each line is ONE track through its
  stations in file order — wide (≥ SNAKE_MIN 720px) it snakes in rows (a row ends after a review) with half-circle turns,
  names under the stations; phones get one vertical track. The track draws itself station by station; the travelled part
  is solid, the rest lighter; the first unlearned station pulses as "Keyingi bekat". Real prerequisites (the JSON edges)
  are no longer drawn on the map — station pages show them (Neighbourhood).
- Progress (2026-11-29): `MarkStation` on station pages ("Oʻrgandim", needs a profile) stores marks in user-store under
  `"<subject>-xarita"` / lower-case node ids (`src/map/progress.ts`); MapCanvas fills learned stations, `MapProgress` counts them,
  CloudSync sends the count. `nextNodes(graph, id, done?)` is still unused for real progress. `LessonSlot` links ready lessons
  (`src/map/lessons.ts`) and shows the line under construction (lesson · practice & test · AI).
- React Flow must not pan, zoom or trap scrolling; `layoutMap(view, width)` fits the map to the page. After changing label
  fonts or sizes keep `SIZES` in layout.ts in step and re-check overlaps at 360–1920px. File order = learning order.
- No English hard-coding: subject facts (title, contentLang, files) live in `src/map/registry.ts`.
- Practice content (conversation, idioms, translation, writing samples): every sentence is new — never a copy of a lesson sentence or of
  another practice sentence, never the same frame with one word swapped (user rule 2026-12-01). Write new items with a new
  situation, then run `npm run validate:practice`.
- Not here yet: checkpoint tests, login, bot, a B2 line (plan §6 Q7). Every A1–B1 station has a lesson and AI prompts
  (map/prompts.ts). Strands are links now (strandHref in map/links.ts: S-PHON → tinglash, S-CHUNK → suhbat, S-VOCAB →
  sozlar, S-NUM → sonlar).
  Never show book/unit references.

## Diskret tuzilmalar (/xarita/diskret, user request 2026-12-02)
- OFF THE SITE since 2026-12-05 (user request): removed from `mapSubjects` and the lessons list, /xarita/diskret redirects to
  /xarita/english; data, lessons and the validator stay. The notes below describe it for when it comes back.
- Second subject on the graph map: `data/diskret_topics.json` + `data/diskret_titles.uz.json` (registered in
  `src/map/registry.ts`, contentLang "uz"), built from the user's sources in `Diskret tuzilmalar/` (9 lectures, a 0-variant
  exam, set exercises, Rosen's textbook PDF — copyrighted, keep out of git). 5 lines: D1 mulohazalar mantiqi, D2 predikatlar
  va isbotlar, D3 Bul algebrasi va sxemalar, D4 toʻplamlar/funksiyalar/algoritmlar, D5 «Qoʻshimcha» (sanash, munosabatlar,
  graflar, daraxtlar — not in the lectures). Stations D-01…D-32, reviews D-R1…D-R8; ids stable. The topic table's CEFR
  column holds the SOURCE (`t.graph.topicLabels.diskret`): official = in the course, estimated = added by Claude.
- Lessons: `src/content/lessons/diskret/` (helpers in build.ts: rule/fm/tbl/rows/wx/group/q/sv/mathLesson; one file per
  topic group, list in index.ts). `mode: "math"`: parts Nazariya / Yechilgan misollar / Test va masalalar, rules may carry
  `formulas` and `table.keyCol`, examples `steps`, practice `solve` (paper problems, answer on click); `en` fields hold
  formulas, not English (no lang="en"). Complement = x̄ or (…)′. `[ ]` is a highlight — write intervals in words.
  `npm run validate:lessons` checks them with checkMathLessons (every module has a lesson; keep 0 / 0).
- The map page shows a subject switcher (all `mapSubjects`).

## Linux (/xarita/linux, user request 2026-12-05)
- OFF THE SITE since 2026-12-08 (user request): removed from `mapSubjects` and the lessons list, /xarita/linux redirects to
  /xarita/english; data, lessons and the validator stay. The notes below describe it for when it comes back.
- Third subject: `data/linux_topics.json` + `data/linux_titles.uz.json` (registry, contentLang "uz"), built from the user's guide
  «Linux_va_Kiberxavfsizlik_Mukammal_Qollanma» (docx in the repo root, untracked). Chapters 1–7 and 10 only; chapters 8–9
  (OSINT, exploitation, passwords, Wi-Fi) are NOT on the site. 8 lines LX1…LX8 (line = chapter, LX8 = chapter 10), stations
  LX-01…LX-57, reviews LX-R1…LX-R10; ids stable. `cefr` = the chapter (kept in the data, no longer shown).
- No CEFR levels → `LevelMap` offers one card per line («Boʻlimni tanlang»).
- Every topic carries `syntax` (the command form; `TopicTable` shows it in the «Sintaksis» column instead of the chapter —
  user request 2026-12-06; theory topics show «nazariya»). Command groups have their own stations LX-47…LX-57 «Buyruqlar: …»
  (topics 200–245), one or two before each line's review; lessons in linux/buyruq-*.ts, formulas start with `sx()` (the form:
  `\\[ \\]` optional, `...` repeatable, CAPITALS = your value, `a|b` one of them).
- Lessons: `src/content/lessons/linux/` (build.ts helpers: rule/cmd/tbl/wx/group/q/qa/techLesson; one file per chapter group,
  list in index.ts). `mode: "tech"`: parts Nazariya / Amaliy misollar / Test va savol-javob, `formulas` = terminal commands
  (monospace, kept as typed), `practice.solve` = Savol-javob. In rule text, commands, tables, examples and Q&A `[…]` is a
  highlight and a real bracket is `\\[` / `\\]` (shell tests, regex, unit files, Python slices); quiz items are plain text.
  Checked by checkMathLessons(…, "tech") in validate:lessons — keep 0 / 0.
- Content is written from the defender's / administrator's side: no exploit recipes, payloads or privilege-escalation
  commands; scanning only on one's own lab network.

## Plans
No plan file exists (user decision 2026-12-01: all plans deleted, including docs/reja.md — still in git history, e.g. a0b93ae).
Work only on what the user asks. Don't revive the space design (backup outside the project: `~/Desktop/xarita-koinot-zaxira-2026-11-23/`).
- Don't run `npm run build` while `npm run dev` is running (shared `.next`).
- Downloaded reference PDFs live in `manba/tashqi/` (git-ignored: copyrighted).


## Staged plan
1. ✅ **Stage 1 — skeleton**: pages, generic data model, sample English data.
2. ✅ **Stage 2 — visual design**: metro / route map (the first space design was dropped).
3. Stage 3 — real content for English (replace draft data, set `status: "published"`).
4. Stage 4 — tests at checkpoints.
5. 🟡 Stage 5 — login and saved progress: local profile, "learned" marks and the profile page are done
   (browser storage). Still to do: a real backend with sign-in (e.g. Google/Telegram) and cross-device sync.
6. Stage 6 — AI-based level check.

Build only the stage the user asks for. 