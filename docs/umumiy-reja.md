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

### R5 — Yakun
- [ ] `tsc`, `eslint`, `validate:map`, sahifalar 360–1366px; CLAUDE.md; jurnal; push; jonli saytni tekshirish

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
