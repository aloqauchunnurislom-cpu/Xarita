# XARITA — 4-reja: ranglar, mavzu (tema) va qoʻshimcha sayqal

> 2026-11-23. Foydalanuvchi: "Dizayni ustida qoʻshimcha ishlar — ranglar va boshqa qoʻshimcha narsalar
> ustida ishlashda davom et." 2- va 3-rejalar bajarilgan. Bu reja butun saytni bir xil sifat darajasiga chiqaradi.
> Har bosqich tugaganda `[x]`, oxirida "Jurnal".

## 1. Ranglar auditi (WCAG, oʻlchangan)

| Juftlik | Yorugʻ | Qorongʻi | Talab |
|---|---|---|---|
| ink-2 / paper | 8.0 | 10.5 | 4.5 ✓ |
| ink-3 / card-2 (eng och matn) | 4.8 | 5.8 | 4.5 ✓ |
| ok / ok-soft | 4.7 | 6.5 | 4.5 ✓ |
| **sariq liniya / paper** | **1.68** ✗ | 10.2 | 3.0 (grafika) |
| **binafsha liniya / paper** | 6.3 | **2.71** ✗ | 3.0 |
| oq matn / yashil belgi | **4.43** ~ | — | 4.5 |

Xulosa: liniya ranglari **har mavzu (tema) uchun alohida** boʻlishi kerak — yorugʻda toʻqroq,
qorongʻida yorqinroq va belgidagi yozuv qorongʻi. Rang endi CSS oʻzgaruvchisi (`--l0…--l5`, `--l0-fg…`).

| Liniya | Yorugʻ (fon / yozuv) | Qorongʻi (fon / yozuv) |
|---|---|---|
| A1 qizil | #D52B1E / oq (5.0) | #EF5A4C / qora (5.5) |
| A2 sariq → oltin | #C77700 / qora (5.1) | #F2B600 / qora (10.2) |
| B1 yashil | #0B7A3A / oq (5.4) | #2FB26A / qora (6.8) |
| B2 koʻk | #1565C0 / oq (5.8) | #4C9BF0 / qora (6.4) |
| C1 binafsha | #7B3FA0 / oq (6.9) | #B57BE0 / qora (6.1) |
| 6-feruza | #007B86 / oq (5.0) | #1FB3BF / qora (7.3) |

## 2. Bosqichlar

### P1 — Rang tizimi
- [x] `--l0…--l5` + `--lN-fg` tokenlari (yorugʻ / qorongʻi); `lineColor()` endi oʻzgaruvchi qaytaradi
- [x] Qattiq yozilgan ranglar (logo, footer, demo, CTA) tokenlarga
- [x] Tanlash (selection), fokus halqasi, soya tokenlari; `--shadow-1/2`

### P2 — Tema almashtirgich
- [x] Tizim / Yorugʻ / Qorongʻi: `html[data-theme]`, tanlov brauzerda saqlanadi, sahifa yuklanishida "chaqnash" yoʻq
      (inline skript); sarlavhada va kabinetda tugma (ikonka, aylanib almashadi)
- [x] `theme-color` meta tanlovga mos

### P3 — Xarita sahifasi sayqali
- [x] Sarlavha bosh sahifa uslubida (statistika — chap chiziqli raqamlar)
- [x] Liniya boʻlimlari ekranga kirganda paydo boʻladi
- [x] Sxemada "Keyingi bekat" yonida poyezd belgisi (oldingi oraliqda siyoh "vagon", kirib keladi — `.map-train`)
- [x] Oʻrganilgan bekat qatorida liniya rangi bilan chap chiziq

### P4 — Mavzu sahifasi
- [x] Tepada shu liniyaning kichik sxemasi: bekatlar, joriy bekat, oʻrganilganlar — bosiladigan
- [x] Mavzu oʻrganilganda liniya rangi bilan yengil "tabrik" (bekat toʻladi)

### P5 — Kabinet
- [x] Darajalar natijasi — progress chizigʻi oʻrniga bekatli kichik liniyalar (har mavzu — nuqta)
- [x] Avatar rangi bilan sarlavha urgʻusi — "Kim" kartasi tepasida avatar rangidagi liniya (harakatsiz)

### P6 — Kichik sahifalar
- [x] 404: "Bunday bekat yoʻq" — uzilgan liniya chizmasi, xarita/bosh sahifaga yoʻl
- [x] "Darajani aniqlash": "Tez kunda" + bu bekat qayerda boʻlishini koʻrsatuvchi sxema

### P7 — Ulashish rasmi (OG)
- [x] `opengraph-image` — yangi uslubda (`next/og`): qogʻoz fon, liniyalar, sarlavha; eski Apollo surati olib tashlanadi

### P8 — Sifat
- [x] Kontrast qayta oʻlchash, 1440 / 390, yorugʻ / qorongʻi / tanlangan tema, reduced-motion, konsol, toshish
- [x] `CLAUDE.md`, jurnal

## 3. Jurnal
- **2026-11-23** — Reja va rang auditi.
- **2026-11-23** — P1–P8 bajarildi. Liniya ranglari tema boʻyicha (`--l0…--l5`), A2 yorugʻda oltin (#C77700).
  Tema almashtirgich (qurilma → yorugʻ → qorongʻi) sarlavhada va kabinetda; tanlov qayta yuklanganda saqlanadi,
  chaqnash yoʻq (`lib/theme.ts` dagi inline skript — "use client" fayldan server layout’ga satr import qilib boʻlmaydi).
  Xarita: sarlavha statistikasi, boʻlimlar ekranga kirganda paydo boʻladi, oʻrganilgan qator rangli chiziq bilan.
  Mavzu sahifasi: tepada liniya sxemasi. Kabinet: darajalar — bekatli liniyalar. 404 "Bunday bekat yoʻq",
  "Darajani aniqlash" — qurilayotgan bekat. OG rasm `app/opengraph-image.tsx` (next/og; eski Apollo surati olib tashlandi,
  zaxirada bor). Tekshirildi: 1440 / 390, yorugʻ / qorongʻi / tanlangan tema, reduced-motion — konsol xatosiz, toshish yoʻq.
- Keyingi gʻoyalar: OG uchun qalin shrift (hozir next/og standart shrifti, faqat oddiy qalinlik);
  ʻ (U+02BB) harfi OG matnida ishlatilmadi — standart shriftda boʻlmasligi mumkin.
- **2026-11-24** — P3 poyezd belgisi va P5 avatar rangi bajarildi. Kabinet sarlavhasi 360–430px da oʻngdan kesilardi —
  `Logo compact`: 440px dan tor ekranda faqat belgi (nomi sr-only). Tekshirildi: 1440 / 390, yorugʻ / qorongʻi,
  reduced-motion — konsol xatosiz, toshish yoʻq.
