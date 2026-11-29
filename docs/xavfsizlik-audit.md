# XARITA — xavfsizlik auditi (2026-11-24)

> Foydalanuvchi: "Butun kodimizni kiberxavfsizlik jihatidan juda jiddiy tekshirib chiq, toki uni AI bilan ham buzib boʻlmasin."
> Qamrov: butun sayt kodi (`src/`, `next.config.ts`, bogʻliqliklar) + bot serveri uchun shartnoma (`docs/telegram-bot.md`).
> Bot serverining oʻzi hali yozilmagan — uning talablari `docs/telegram-bot.md` §9 da.

## 1. Hujum yuzasi (attack surface)
| Qism | Kim tegishi mumkin | Himoya |
|---|---|---|
| Statik sahifalar (bosh sahifa, xarita, mavzu, kabinet) | Hamma | Maʼlumot faqat React matni sifatida chiqadi; CSP; sarlavhalar |
| Brauzerdagi maʼlumot (`localStorage`, zaxira fayl) | Foydalanuvchining oʻzi, zararli zaxira fayl | Har oʻqishda `sanitize()`; kalitlar slug; prototip kalitlari rad |
| `/login?next=` | Havola yuborgan har kim | `safeLocalPath()` — faqat shu sayt yoʻli |
| `/api/admin/*` (fayl yozadi) | Faqat `npm run dev`, shu kompyuter | NODE_ENV, 127.0.0.1, Host, Origin, Sec-Fetch-Site, JSON, sxema, oq roʻyxatdagi fayllar |
| `/admin` sahifasi | Hamma ochishi mumkin (statik kod) | Sirsiz; maʼlumot faqat bot serveridan, Telegram sessiyasi bilan |
| Bot API (`/v1/*`) | Internet | Bot serverida — §9 roʻyxati |
| `/bot-catalog.json` | Hamma (ochiq kontent) | Faqat oʻqish, statik |

## 2. Topilmalar va tuzatishlar

| # | Daraja | Topilma | Holat |
|---|---|---|---|
| 1 | **Yuqori** | **Open redirect**: `/login?next=/%09/evil.com` — brauzer tab/yangi qatorni olib tashlaydi → `//evil.com`; foydalanuvchi profil yaratgach begona saytga ketardi (fishing) | ✅ `src/lib/safe-path.ts`: manzil brauzer kabi `new URL()` bilan hisoblanadi, origin mos boʻlishi shart. 13 holat + brauzerda 5 variant sinaldi |
| 2 | **Yuqori** | **Ulash havolasi fishingi** (device-code phishing): hujumchi `t.me/<bot>?start=<oʻz kodi>` ni yuboradi → qurbon "Start" bossa uning chati hujumchiga bogʻlanadi; admin kirishida — hujumchi admin sessiyasini oladi | ✅ Sayt **tasdiq kodi**ni koʻrsatadi (`confirmCode()`); botga "Tasdiqlash / Rad etish" va kod solishtirish majburiy (§3.1); yangi admin sessiyasi haqida xabar |
| 3 | **Yuqori** | **Bot orqali soxta xabar**: snapshot’da mavzu nomi va URL erkin matn edi — oʻzgartirilgan brauzer bot nomidan istalgan matn/havola yuborardi | ✅ Snapshot v2 — faqat id’lar; nom va havolalar `/bot-catalog.json` dan; botda HTML escape majburiy |
| 4 | **Oʻrta** | Xavfsizlik sarlavhalari yoʻq edi (CSP, clickjacking, MIME sniffing) | ✅ `next.config.ts`: CSP (`connect-src` faqat sayt + bot serveri → XSS boʻlsa ham kod/tokenni begona joyga yuborib boʻlmaydi), `frame-ancestors 'none'`, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP, HSTS (prod), `poweredByHeader: false`; `/admin`, `/api` — `noindex` + `no-store`. Iframe’ga joylash brauzerda bloklandi |
| 5 | **Oʻrta** | `next dev` butun lokal tarmoqqa ochiq edi — admin fayl yozish API’si qoʻshilgach tarmoqdagi har kim kontentni oʻzgartira olardi | ✅ `npm run dev` → `-H 127.0.0.1`; `npm run dev:lan` da yozish oʻchiq (`XARITA_LAN=1`); Host tekshiruvi (DNS rebinding) |
| 6 | **Oʻrta** | Lokal admin API’ga CSRF (siz ochgan begona sayt `localhost:3000` ga soʻrov yuborishi) | ✅ Origin = host, `Sec-Fetch-Site: same-origin`, faqat `application/json` (oddiy forma yubora olmaydi). 12 ta hujum soʻrovi `curl` bilan rad etildi |
| 7 | **Oʻrta** | Tahrirlovchi yuborgan JSON tekshirilmasdan faylga yozilishi mumkin edi | ✅ `parseSubject()` (qatʼiy sxema, notanish maydon yoʻq, oʻlcham chegarasi) + `validateSubject()` (enum, slug, faqat `https://` URL — `javascript:` rad); fayl yoʻli oq roʻyxatdan; atomik yozish; id oʻzgartirib boʻlmaydi |
| 8 | Past | Zaxira fayldagi `__proto__` / `constructor` kalitlari (prototip ifloslanishi — global emas, lekin keraksiz) | ✅ Kalitlar faqat slug va `Object.prototype` da yoʻq |
| 9 | Past | Bot manzili `http://` boʻlsa kod/token ochiq tarmoqda ketardi; username’dan URL qurilardi | ✅ Productionda faqat `https`; username — `^[A-Za-z0-9_]{5,32}$` |
| 10 | Past | Bogʻliqliklar: 8 ta maʼlum zaiflik (ESLint `minimatch`, Next ichidagi PostCSS) | ✅ `npm audit fix` — 6 tasi yopildi. ⚠️ Qolgan 2 tasi: Next 15 ichidagi PostCSS (build vaqtida faqat **bizning** CSS’imizni oʻqiydi, hujumchi maʼlumoti yetmaydi — amaliy xavf past). Toʻliq yopish: Next 16 ga oʻtish (katta oʻzgarish — sizning qaroringiz) |

## 3. Tekshirilgan va muammo topilmagan
- **XSS**: `dangerouslySetInnerHTML` faqat oʻzimizning qatʼiy theme skriptida (qiymat oq roʻyxatdan). Ism, mavzu nomlari, bot javoblari —
  hammasi React matni. Brauzerda sinov: ismga `<img onerror>` / `<script>`, buzilgan `localStorage` — 6 sahifada hech biri ishlamadi.
- **Tashqi havolalar**: hammasi `rel="noopener noreferrer"`; resurs URL’lari faqat `https://` (registr yuklanganda tekshiriladi).
- **AI havolalari** (ChatGPT/Claude): prompt `encodeURIComponent` bilan; promptlarni faqat muallif yozadi.
- **Eski `#t=` havolalari**: faqat mavjud mavzu id’siga yoʻnaltiradi.
- **Sirlar**: kodda token/kalit yoʻq; `.env*` git’dan chetlatilgan; `.env.example` — faqat ochiq qiymatlar.
- **Tasodifiy sonlar**: kodlar `crypto.getRandomValues` (24 bayt = 192 bit) — taxmin qilish amalda imkonsiz.
- **Admin sessiyasi**: `sessionStorage`, 12 soat, `credentials: "omit"` (cookie yoʻq → CSRF yoʻq), `401` da avtomatik chiqish.

## 4. "AI bilan buzish" haqida
Avtomatlashtirilgan (shu jumladan AI boshqaradigan) hujumlar odatda shulardan boshlaydi: XSS, open redirect, CSRF, inʼeksiya,
brute force, fishing havolalari, DoS. Yuqoridagilarning hammasi saytda yopildi yoki sinab koʻrildi. Saytda **LLM yoʻq**,
shuning uchun prompt-injection orqali "AI’ni aldash" nuqtasi yoʻq: oʻquvchilar nusxa oladigan promptlarni faqat muallif yozadi,
boshqa foydalanuvchi matni hech kimga koʻrsatilmaydi. Qolgan xavf — **bot serveri** (ochiq internet API): uning uchun rate limit,
qatʼiy sxema, hash’langan kodlar, tasdiqlash tugmalari va infratuzilma talablari `docs/telegram-bot.md` §9 da.

## 5. Cheklovlar (halol)
- Production build sinalmadi (qoida: dev ishlab turganda `npm run build` qilinmaydi). Production CSP’da `'unsafe-eval'` yoʻq —
  deploy’dan oldin `npm run build && npm start` bilan bir marta koʻrib chiqing (konsolda "Refused to…" boʻlmasligi kerak).
- CSP’da `'unsafe-inline'` skriptlar qoldi (Next statik sahifalari nonce’siz shuni talab qiladi). Bu XSS’ga qarshi CSP’ni
  zaiflashtiradi, lekin XSS manbasi topilmadi va `connect-src` maʼlumot chiqib ketishini baribir cheklaydi.
- Mehmon/aʼzo farqi (MemberGate) — UX, kirish nazorati emas: serversiz kontent sahifa maʼlumotida bor (oldindan maʼlum qaror).
- Bot serveri yozilmagan — uning xavfsizligi §9 roʻyxati bajarilishiga bogʻliq.

## 6. Keyin qilinadiganlar
- [ ] Bot serveri yozilganda §9 roʻyxatini band-band tekshirish (yoki menga topshiring)
- [x] PostCSS zaifliklari — `overrides` bilan yopildi (2026-11-29), Next 16 shart emas
- [x] Production’da CSP va sarlavhalar tekshirildi (2026-11-29, jonli sayt)

## 7. Ikkinchi tekshiruv (2026-11-29) — Vercel + Supabase + admin qulfi

**Jonli sayt (xarita-two.vercel.app)**
- Sarlavhalar: CSP (`connect-src` = self + Supabase), HSTS 2 yil, `X-Frame-Options: DENY`, `nosniff`, COOP/CORP,
  `Referrer-Policy`, `Permissions-Policy` — hammasi bor. `x-powered-by` yoʻq.
- Admin qulfi (`src/middleware.ts`): `/admin`, `/ADMIN`, `/%61dmin`, `/admin%2Fusers`, `?_rsc=1`, `RSC: 1`, `../`,
  `x-middleware-subrequest` (CVE-2025-29927) — hammasi login’ga yoʻnaltiriladi yoki 401. Soxta cookie → 401.
  Boshqa saytdan yoki Origin’siz login → 403. Lokal fayl API (`/api/admin/*`) production’da yopiq.
- Supabase: ochiq kalit bilan jadvalni oʻqish va `admin_*` funksiyalari → `permission denied` (jonli bazada sinaldi);
  sinov yozuvi yozildi va oʻchirildi.
- Repo tarixida kalit, parol, token yoʻq; `.env*` git’da yoʻq (faqat `.env.example`). `npm audit`: 0.
- Kodda `dangerouslySetInnerHTML` faqat doimiy mavzu skripti; `target="_blank"` hammasi `rel="noopener noreferrer"`.

**Topildi va tuzatildi**
1. Admin parolini taxmin qilish cheksiz edi (faqat 1–1.5 s kechikish, parallel soʻrovlar bilan chetlab oʻtiladi) →
   `admin_login_attempt`: har urinish parol tekshirilishidan OLDIN atomar sanaladi — 10 / IP va 50 / jami har 15 daqiqada,
   keyin 429. Sinov: 12 ta parallel urinishdan aniq 10 tasi oʻtdi. Baza ishlamasa login yopiladi (503); funksiya hali
   yaratilmagan boʻlsa (404) faqat kechikish qoladi.
2. Soxta profillar bilan statistikani toʻldirish mumkin edi → `sync_learner`: bitta IP’dan soatiga 20 ta yangi profil va
   300 ta yangilash. IP bazada saqlanmaydi — faqat SHA-256 (`client_ip_hash`, sayt serverida esa tuzli hash).

**Qolgan tavsiyalar (foydalanuvchi)**
- `ADMIN_PASSWORD` — kamida 16 belgili tasodifiy parol (ism + raqamlar emas); boshqa joyda ishlatilmagan.
- ~~Supabase sign-up’ni oʻchirish~~ — 2026-11-29 dan hisoblar bor: sign-up yoqiq, *Confirm email* oʻchiq; trigger faqat
  `<login>@u.xarita-two.vercel.app` ni qabul qiladi (haqiqiy emaillar rad etiladi → loyiha nomidan xat ketmaydi).
- Vercel, GitHub, Supabase — uchalasida 2FA; GitHub repo’ni Private qilish (`manba/`, ushbu hujjat).
- Yangi `schema.sql` ni Supabase SQL Editor’da qayta ishga tushirish (xavfsiz, takroriy ishga tushirishga moslangan).

**Cheklovlar**
- CSP’da `'unsafe-inline'` skriptlar (Next statik sahifalari) — oʻzgarmadi.
- Mehmon/aʼzo farqi (xarita nomlari, bekat sahifalari) — UX, kirish nazorati emas.
- Admin sessiyasi holatsiz (HMAC cookie, 12 soat): "Chiqish" cookie’ni oʻchiradi, lekin oʻgʻirlangan cookie muddati
  tugaguncha ishlaydi; parolni almashtirish hamma sessiyalarni bekor qiladi.

## 8. Hisoblar (login + parol, 2026-11-29)
- `user_data`: RLS — `auth.uid() = user_id` (oʻqish/yozish/qoʻshish); begona qatorga yozish va boshqa id bilan qoʻshish rad
  etiladi; `accounts` jadvali brauzerga yopiq; maʼlumot faqat JSON obyekt, < 200 KB. Lokal Postgres’da sinaldi.
- Login formati bazada ham tekshiriladi (`^[a-z0-9_.]{3,32}$`), bir login — bitta hisob.
- Sessiya tokenlari localStorage’da (supabase-js kabi); XSS boʻlsa oʻgʻirlanishi mumkin — CSP `connect-src` faqat sayt va
  Supabase’ga ruxsat beradi.
- Parolni tiklash faqat admin orqali (`/api/admin-account`: admin qulfi + cookie + Origin + service kalit serverda).
- Kirish urinishlari Supabase Auth’ning oʻz limitlari bilan cheklanadi (Authentication → Rate Limits).

