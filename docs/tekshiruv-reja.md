# XARITA — kodni tekshirish rejasi (2026-11-20)

> Butun kod bazasini bosqichma-bosqich tekshirish va tuzatish rejasi. Har bosqich tugaganda `[x]`.
> Yakuniy hisobot — ushbu faylning oxirida.

## T1 — Statik tekshiruv
- [x] `tsc --noEmit` — xato yoʻq
- [x] `eslint` — ogohlantirish yoʻq
- [x] i18n intizomi: komponentlarda qattiq yozilgan UI matni yoʻq (hammasi `src/i18n/uz.ts` da)
- [x] Har bir faylni oʻqib chiqish: `content/`, `lib/`, `app/`, `components/{map,user,layout,home,motion,space,resources}`

## T2 — Brauzerda avtomatik audit (Chromium + CDP)
- [x] 8 sahifa × 3 rejim (1440, 390, 390 + reduced-motion), profilsiz va profil bilan
- [x] Tekshiriladi: konsol xatolari/ogohlantirishlari, istisnolar, 4xx/5xx soʻrovlar, gorizontal toshish,
      `alt` siz rasm, nomsiz tugma/havola, `h1` soni, takroriy `id`, `#t=` havolasi panelni ochishi
- [x] Natija: 47/48 toza; 1 ogohlantirish — profil avatari LCP (`priority` yoʻq)

## T3 — Maʼlumot qatlami
- [x] Kontent validatori: takroriy `id`, mavjud boʻlmagan `afterLevelId`, 4 tadan ortiq asosiy mavzu,
      takroriy/yetishmayotgan prompt turlari, boʻsh maydonlar, `https` boʻlmagan havolalar → build/dev xato bilan toʻxtaydi
      (3-bosqichda haqiqiy kontent yozilganda xatolar darhol koʻrinadi)

## T4 — Foydalanuvchi maʼlumotlari (`lib/user-store.ts`)
- [x] Buzilgan/eskirgan localStorage qiymatlariga chidamlilik: avatar diapazoni (manfiy indeks → `undefined` → sahifa yiqilardi),
      kunlik maqsad diapazoni, ism uzunligi
- [x] Zaxira nusxa: profil sahifasida progressni JSON faylga yuklab olish va qayta tiklash
      (serversiz yagona saqlash joyi — brauzer; tozalansa hamma narsa yoʻqoladi)

## T5 — Sarlavha (SiteHeader)
- [x] Gidratatsiyagacha "Kirish" chaqnashi: profili bor foydalanuvchi har sahifada avval "Kirish"ni koʻrardi
      (`CLAUDE.md` qoidasi: `useHydrated()` dan oldin "chiqib ketgan" UI koʻrsatilmaydi)
- [x] Mobil menyu tashqariga bosilganda yopiladi

## T6 — Mavzu paneli va xarita
- [x] Klaviatura: `←` / `→` oldingi/keyingi mavzu (matn kiritish maydonida emas)
- [x] Manzildagi `#t=` kodlanishi `topicHref()` bilan bir xil (bitta funksiya)
- [x] Oxirgi mavzuda ham "oʻrgandim — marshrut tugadi" yakuni

## T7 — SEO va ulashish
- [x] `metadataBase` (`NEXT_PUBLIC_SITE_URL`), Open Graph / Twitter metamaʼlumotlari
- [x] OG rasm — haqiqiy Apollo 17 Yer surati ustida sarlavha (`next/og`, qoʻshimcha kutubxonasiz)
- [x] `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, SVG favicon (sarlavhadagi Quyosh + yoʻldosh logotipi)

## T8 — Tozalash va unumdorlik
- [x] Ishlatilmaydigan fayllar: `StatsBand.tsx`, `MapPreview.tsx`, `m101.jpg` (+ `credits.ts` dagi yozuv), standart Next favicon
- [x] `Planet` ga `priority` (profil avatari LCP)

## T9 — Yakuniy tekshiruv va hisobot
- [x] `tsc`, `eslint`, brauzer auditi qayta
- [x] Hisobot (pastda)

---

# Hisobot

## Umumiy holat
Kod bazasi boshidanoq yaxshi holatda edi: TypeScript va ESLint xatosiz, UI matnlari toʻliq `uz.ts` da,
reduced-motion, klaviatura va 360–400px kenglik oldingi sessiyalarda puxta ishlangan. Brauzer auditi
(48 holat) birinchi oʻtishdayoq deyarli toza chiqdi. Shuning uchun ish asosan **yashirin xatolar**,
**mustahkamlik** va **yetishmayotgan qismlar** ustida boʻldi.

## Topilgan va tuzatilgan xatolar
| # | Joy | Muammo | Tuzatish |
|---|-----|--------|----------|
| 1 | `lib/planets.ts`, `lib/user-store.ts` | localStorage'dagi `avatar` manfiy boʻlsa, `planetColors(-1)` → `undefined` → **sarlavha va profil sahifasi yiqilardi** (sayt butunlay ochilmasdi, chunki sarlavha har sahifada) | `planetColors` har qanday indeksni toʻgʻri aylantiradi; saqlangan maʼlumot toʻliq tozalanadi (avatar, maqsad 5–240 daq., ism, sanalar) |
| 2 | `SiteHeader` | Profili bor foydalanuvchi har sahifa yuklanganda avval "Kirish"ni koʻrardi (`CLAUDE.md` qoidasiga zid) | `useHydrated()` gacha joy saqlovchi boʻsh blok — chaqnash ham, siljish ham yoʻq |
| 3 | `SubjectMap` | `#t=` ochilganda sinxronlash effekti bir lahza hash'ni oʻchirib, qayta qoʻshardi; hash yozish va oʻqish turlicha kodlanardi; notoʻgʻri `%` li qoʻlda yozilgan URL `decodeURIComponent` da istisno tashlardi | `topicHash()` / `topicIdFromHash()` — bitta joyda, xavfsiz; ochilish paytida hash saqlanadi |
| 4 | `PlanetSystem` | 5-asosiy mavzu jimgina koʻrinmay qolardi (faqat 4 ta yoʻldosh) | Kontent validatori buni build vaqtida aytadi |
| 5 | Xarita sahifasi metamaʼlumotlari | (Oʻzim kiritib, tekshiruvda topgan) sahifadagi `openGraph` ildizdagini almashtirib, ulashish rasmini oʻchirardi | Olib tashlandi, `CLAUDE.md` ga ogohlantirish yozildi |
| 6 | Profil | Avatar surati LCP, lekin dangasa yuklanardi | `Planet` ga `priority` |

## Yangi imkoniyatlar
- **Kontent validatori** (`src/content/validate.ts`) — 3-bosqichda haqiqiy kontent yozilganda takroriy id,
  yoʻq daraja, yetishmayotgan prompt, `http://` havola va h.k. darhol aniq roʻyxat bilan koʻrinadi.
- **Zaxira nusxa** — profil sahifasida "Faylga saqlash" / "Fayldan tiklash". Server yoʻqligi sababli bu
  progressni boshqa qurilmaga koʻchirishning yagona yoʻli. Tiklash **birlashtiradi** (hech narsa yoʻqolmaydi,
  erta sana saqlanadi), begona JSON rad etiladi. Yangi qurilmada (profil yoʻq) ham mavjud.
- **Mavzu paneli**: `←` / `→` bilan marshrut boʻylab yurish; oxirgi mavzuda "Oʻrgandim — marshrut tugadi".
- **Mobil menyu** tashqariga bosilganda yopiladi.
- **Ulashish va SEO**: haqiqiy suratlardan yigʻilgan OG rasm (Orion tumanligi + Apollo 17 Yer + marshrut
  sayyoralari), SVG favicon (sarlavhadagi logotip), `sitemap.xml`, `robots.txt` (`/profile` yopiq),
  `manifest.webmanifest` (telefonga "ilova" sifatida oʻrnatish), `metadataBase`.

## Tozalash
`StatsBand.tsx`, `MapPreview.tsx`, `m101.jpg` (+ kredit yozuvi), create-next-app standart favicon'i oʻchirildi.

## Tekshiruv natijalari
- `tsc --noEmit`, `eslint` — toza.
- Brauzer auditi: 8 sahifa × 3 rejim × (profilsiz / profil bilan) — konsol xatosi, istisno, toshish yoʻq.
  Qolgan ikki belgi xato emas: 404 sahifasining oʻz 404 javobi va Next dev'ning LCP ogohlantirishi
  (bir xil surat sahifada ikki marta boʻlgani uchun src boʻyicha yolgʻon signal; production'da chiqmaydi).
- Funksional testlar (Chromium, 20 ta): hash, `←/→`, yakun tugmasi, buzilgan storage, zaxira eksport/import,
  begona fayl, sarlavha, mobil menyu — **20/20 PASS**.

## Tavsiyalar (qilinmadi — qaror sizniki)
1. ✅ **`Elektronika/` va `cyber/`** (244 MB maʼruza fayllari) 2026-11-20 da loyihadan
   `~/Desktop/xarita-materiallar/` ga koʻchirildi. `x-.png` hali ildizda (kodda ishlatilmaydi).
2. Deploy qilinganda `NEXT_PUBLIC_SITE_URL` ni oʻrnating (aks holda sitemap/OG `localhost` ga ishora qiladi).
3. Hech narsa commit qilinmagan: birinchi commit'dan keyin barcha ish hali git tarixida yoʻq.
4. Keyingi bosqich — 3 (haqiqiy kontent): validator endi xavfsizlik toʻri boʻlib xizmat qiladi.

---

## T10 — Qayta tekshiruv (2026-11-23)
- [x] `tsc --noEmit`, `eslint` — toza
- [x] Qoʻlda oʻqildi: `lib/user-store`, `lib/next-step`, `content/{index,links,validate}`, `SubjectMap`, `TopicPanel`,
      `PlanetSystem`, `CopyButton`, `ProfileView`, `ProfileForm`, `LoginView`, `ResumeCard`, `SiteHeader`, `motion/*`
- [x] Brauzer auditi: 7 sahifa × (1440, 390, 390 + reduced-motion) × (profilsiz / profil bilan) — 42 holat.
      Faqat kutilgan belgilar: 404 sahifasining oʻz 404 javobi; reduced-motion'da fon rasmi LCP ogohlantirishi
      skript sahifani dasturiy aylantirgani uchun chiqadi (haqiqiy gʻildirak bilan chiqmaydi — yolgʻon signal)
- [x] Sahifalararo oʻtishlar (client navigation): bosh sahifa "Davom etish" va profil "keyingi qadam" → panel ochiladi;
      profil daraja havolasi → darajaga aylantiradi; Esc → hash tozalanadi; `→` keyingi mavzu; notoʻgʻri `#t=` → hech narsa
- Tuzatildi:
  1. `layout.tsx`: `<html data-scroll-behavior="smooth">` — Next.js ogohlantirishi (har sahifa oʻtishida konsolda)
  2. `ProfileForm`: ism maydoni 40 belgi qabul qilardi, tekshiruv esa 30 dan oshsa xato berardi → `maxLength={30}`
  3. `LoginView`: profili bor foydalanuvchi gidratatsiyagacha bir lahza "profil yaratish" formasini koʻrardi → joy saqlovchi
  4. `ProfileView` zaxira: oʻqib boʻlmaydigan fayl (`file.text()` xatosi) ushlanmagan istisno berardi → "notoʻgʻri fayl" xabari
