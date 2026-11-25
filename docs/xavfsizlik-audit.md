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
- [ ] Next 16 ga oʻtish (PostCSS zaifliklari) — alohida ish
- [ ] Deploy’dan oldin production build’da CSP va sarlavhalarni tekshirish; `NEXT_PUBLIC_SITE_URL` — https
