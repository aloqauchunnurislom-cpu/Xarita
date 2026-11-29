# XARITA — umumiy reja (tanqidiy tekshiruv, 2026-11-29)

> Foydalanuvchi: "Saytdagi barcha chala ishlarni roʻyxatini tuz … tanqidiy tekshirib chiq … bitta katta reja tuz,
> keyin bitta-bittalab bajar, tasdiq kutma, push qilib boraver."
> Dizayn bandlari batafsil — `docs/dizayn-reja.md`. Bajarilgani `[x]`, oxirida jurnal.

## Tekshiruv natijasi — nima chala yoki notoʻgʻri

**Halollik / izchillik (eng jiddiy)**
- Bosh sahifa eski *namuna* kontentdan gapiradi: "5 daraja · 11 mavzu · 33 AI prompt · 2 nazorat", "A1 → C1",
  sxemada A1–C1 liniyalari. Asosiy xarita esa: 4 liniya, 24 modul, 7 takrorlash, A1 → B1. OG rasm ham "A1 dan C1 gacha · har bekatda AI".
- "Har bir bekatda tayyor AI promptlari bor" — asosiy xaritaning bekatlarida prompt yoʻq ("Keyin qoʻshiladi").
  Promptli darslar (A1–A2 zamonlari) faqat eski xarita sahifalarida bor va asosiy xaritadan ularga yoʻl yoʻq.
- "Darajani aniqlash" menyuda turibdi, lekin sahifa faqat "Tez kunda".

**SEO / infratuzilma**
- `sitemap.xml` da asosiy xarita, bekatlar, tematik mavzular yoʻq; manzil notoʻgʻri (`xarita.vercel.app`, haqiqiysi `xarita-two`).
- `npm audit`: Next ichidagi PostCSS (yuqori) — faqat build vaqtida, lekin tuzatsa boʻladi.
- `public/space/` — 11 MB ishlatilmaydigan rasmlar har deploy’da yuklanadi.
- `README.md` — create-next-app shabloni; repo ochiq, loyiha haqida hech narsa yoʻq.

**Dizayn (`docs/dizayn-reja.md`, D1–D5 boshlanmagan)**
- Shrift tizimniki (qurilmaga qarab har xil); Sofia Sans tayyor turibdi, ulanmagan.
- Xarita sahifasida "Belgilar" kartasi xaritani birinchi ekrandan itarib chiqaradi.
- Bekat sahifasidagi "Dars joyi" — oddiy quti; darsga yoʻl yoʻq.

**Faqat foydalanuvchi qila oladigan ishlar (men qila olmayman)**
- Vercel: `ADMIN_PASSWORD` qoʻshish, `ADMIN_LOGIN` qiymatini tuzatish, `NEXT_PUBLIC_SITE_URL`, Redeploy; 2FA.
- Supabase loyihasini ochish va 3 kalit (`supabase/README.md`).
- Tematik mavzular uchun manbalar; B1–C1 haqiqiy kontent (3-bosqich); repo’ni Private qilish; oʻz domeni.

## Reja

### R1 — Halollik (bosh sahifa, OG, darslarga yoʻl)
- [x] Bosh sahifa hero: raqamlar va sxema asosiy xaritadan (liniya, modul, takrorlash, A1 → B1); matn vaʼdalari toʻgʻrilanadi
- [x] OG rasm matni toʻgʻrilanadi
- [x] Bekat sahifasi: tayyor dars (promptli mavzu sahifasi) bor bekatlarda "Darsni ochish" havolasi (A1–A2 zamonlari)

### R2 — SEO va infratuzilma
- [x] Sitemap: asosiy xarita, barcha bekatlar, tematik mavzular; manzil Vercel’ning haqiqiy production domenidan
- [x] PostCSS zaifligini `overrides` bilan yopish
- [x] `public/space/` ni oʻchirish
- [x] `README.md` — loyiha haqida qisqa, oʻzbekcha

### R3 — Dizayn
- [x] D1: Sofia Sans shriftini ulash, sahifalarni tekshirish
- [x] Xarita sahifasi: "Belgilar" xaritadan keyin (birinchi ekranda xarita)
- [x] Bekat sahifasi: "Dars joyi" — qurilayotgan liniya koʻrinishida

### R4 — Darajani aniqlash (AI’siz birinchi versiya)
- [x] "Men nima qila olaman" roʻyxati (CEFR can-do) → qaysi liniyadan boshlash tavsiyasi + profilga daraja

### R4b — Bosh sahifa: qolgan eski namuna kontent
- [x] 3-bekat "Liniyalar" (`LineStrip`) — asosiy xaritadan (4 liniya, bekat sahifalariga oddiy `Link`, takrorlash belgisi)
- [x] 2-bekat (`Demo`) va 4-bekat (`AiCards`) hali eski kontentdan (Present Simple promptlari) — bular haqiqiy A1 darsi, qoldirsa boʻladi;
      matnlari "tayyor darslarda" deb tekshirish
- [x] `ResumeCard` / kabinet progressi eski xarita mavzularidan — asosiy xaritada progress yoʻq (`nextNodes(graph, id, done?)` kengaytmasi)

### R5 — Yakun
- [~] `tsc`, `eslint`, `validate:map` (0 xato), `npm audit` (0), qorongʻi rejim, jonli sayt (35 sitemap manzili, sarlavhalar,
      shrift, `/admin` → login) — R4b’dan keyin yana bir marta

## Jurnal
- **2026-11-29** — Tekshiruv va reja yozildi.
- **2026-11-29** — R1: hero raqamlari va sxemasi asosiy xaritadan (4 liniya, 24 modul, 7 takrorlash, 56 mavzu, A1 → B1),
  sxema 4 liniyaga moslandi; AI vaʼdalari toʻgʻrilandi; OG rasm; 6 bekatdan tayyor darslarga havola (`src/map/lessons.ts`),
  "Dars joyi" — qurilayotgan liniya.
- **2026-11-29** — R2: sitemap (35 ochiq manzil), sayt manzili Vercel production domenidan; PostCSS 8.5.34 (`overrides`,
  `npm audit` 0); `public/space/` (11 MB) oʻchirildi; README yozildi.
- **2026-11-29** — R3: Sofia Sans (sayt) + Semi Condensed (xaritadagi bekat nomlari) ulandi, `oʻ gʻ ʼ` tekshirildi,
  360–1366px’da toshish yoʻq; "Belgilar" xaritadan keyin.
- **2026-11-29** — R4: `/level-check` — 4 liniya × 4 ta "qila olaman" gapi; ≥3 belgilangan liniya "biladi";
  birinchi bilmagan liniya tavsiya qilinadi; havolalar (birinchi bekat, liniya), profil boʻlsa darajani saqlash.
- **2026-11-29** — R5 (qisman): hamma tekshiruvlar oʻtdi, jonli sayt tekshirildi; `/admin` endi login soʻraydi (ADMIN_* qoʻyilgan).
  R4b — bosh sahifaning "Liniyalar" boʻlimini asosiy xaritaga oʻtkazish (foydalanuvchi toʻxtatdi, keyin "davom et").

## Keyingi navbat (R4b dan keyin)
- `docs/dizayn-reja.md`: D2 (keng joylashuv), D3 (hover — butun yoʻl), D4 (stansiya lavhasi, mavzular jadvali), D5 (sifat)
- Asosiy xaritada progress ("oʻrgandim" belgisi bekatlarda) — 5-bosqich davomi
- Foydalanuvchidan: Supabase kalitlari, tematik mavzular manbalari, B1–C1 kontent, repo’ni Private qilish, Vercel 2FA
- **2026-11-29** — Tuzatish: R2 commit’ida README va PostCSS `overrides` tushib qolgan edi (`git add` `public` yoʻqligi uchun
  xato berdi) — alohida commit qilindi.
- **2026-11-29** — R4b: "Liniyalar" asosiy xaritadan (360/1366px tekshirildi); "Har bekatda AI" → "Darslarda AI", yakuniy matn.
- **2026-11-29** — R4b: asosiy xaritada progress — bekat sahifasida "Oʻrgandim" (profil bilan), xaritada toʻlgan bekatlar,
  "31 ta bekatdan N tasi", Supabase statistikasiga `english-xarita`, admin jadvalida bekat nomlari. (ResumeCard/kabinet hali eski
  xarita boʻyicha — keyingi ish.)
- **2026-11-29** — Bosh sahifadagi chipta va kabinet asosiy xarita boʻyicha (`src/map/route.ts`: 31 bekat, profil darajasi →
  boshlanish liniyasi); profil formasidagi daraja tanlovi eski darajalar (a1…) boʻlib qoldi.
- **2026-11-29** — D3: hover/fokusda bekatgacha butun yoʻl (barcha ajdodlar) + keyingi bekatlar yoritiladi.
- **2026-11-29** — D4: bekat sahifasida mavzular haqiqiy jadval (Mavzu · CEFR · Holati), `TopicRow` oʻrniga `TopicTable`.
- **2026-11-29** — D4: bekat sahifasi tepasida liniya rangidagi "stansiya lavhasi" (liniya · modul · raqam, katta nom, "Oʻrgandim").

## Qolgan ishlar (keyingi safar shu yerdan)
- D2 — keng ekranda xaritaning yangi joylashuvi (`src/map/layout.ts`: darajalar chapdan oʻngga, "S" lenta, zonalar) — katta ish
- D3 qoldiq: zonalar toʻliq enda, liniya 10px, nomlar 15px, "implied" qirralar yengilroq, "N ta bekatdan keyin" yozuvi
- D4 qoldiq: lavha ichida chizma (oldingi → bekat → keyingi) `Neighbourhood` kartasi oʻrniga
- D5 — 360…1920px’da nomlar toʻqnashuvi, klaviatura, JS’siz, kontrast qayta oʻlchash
- Profil formasidagi daraja tanlovi (a1…c1) asosiy xarita liniyalariga oʻtkazilmagan
- **2026-11-29** — Foydalanuvchi qarori: mehmonlarga xaritaning faqat sxemasi (nomsiz bekatlar, havolasiz), bekat sahifalari
  profil bilan; xarita sahifasida tematik mavzular lentasi (4 karta, xaritadan oldin).
