# XARITA — dizayn rejasi (yagona, amaldagi)

> 2026-11-25. Foydalanuvchi: "dizayn ustida erkinroq ishla", keyin "rejangni yozib qoʻy, kelasi gal davom etasan".
> Bu loyihadagi **yagona** dizayn rejasi. Eski rejalar oʻchirildi (kerak boʻlsa git’da: `git show 216c853:docs/dizayn-reja-2.md`).
> Birinchi belgilanmagan `[ ]` banddan davom et; bajarilganini `[x]` qil va "Jurnal"ga yoz.

## 0. Qayerda toʻxtadik

- **Kod hali oʻzgarmagan.** Faqat shriftlar tayyor: `src/app/fonts/` (saytga ulanmagan).
- Asos: `xarita-graph-map` tarmogʻi, kod oxirgi marta `0ece858` da oʻzgargan. Asosiy xarita — `/xarita/english` (ishlaydi).
- Keyingi qadam: **D1**.

## 1. Oʻzgarmas qoidalar

- Uslub — **metro / marshrut sxemasi**. Koinot (sayyora, yulduz, galaktika) YOʻQ.
- Liniya = daraja, bekat = modul, oʻtish bekati = takrorlash; satellitlar faqat modul sahifasida; yondosh yoʻnalishlar —
  yupqa chiziqlar. Qirralar — haqiqiy shartlar (JSON), hammasi xaritada boʻlishi shart.
- `data/xarita_topics.json` mazmuni soʻramasdan oʻzgartirilmaydi. Kitob unit/sahifalari koʻrsatilmaydi.
- UI — oʻzbekcha (lotin), grammatika atamalari — inglizcha. UI matni faqat `src/i18n/uz.ts` da. Ingliz tili kodga qattiq yozilmaydi.
- Faqat mavzular skeleti: dars, test, AI prompt, login, bot mazmuni qoʻshilmaydi (boʻsh joy qoladi).
- Xarita sahifani ushlab qolmaydi (pan / zoom yoʻq), telefonda oddiy suriladi; JS’siz roʻyxat koʻrinadi; klaviatura ishlaydi.
- Harakat maʼno beradi, faqat `prefers-reduced-motion: no-preference` ichida; CSS yetadi, Framer Motion kerak emas.
- `/maps/english` (eski xarita) kodi oʻchirilmaydi; push / deploy yoʻq; `design-audit/` va `x-.png` commit’ga kirmaydi.

## 2. Hozirgi xaritaning kamchiliklari

1. Birinchi ekranda xarita deyarli koʻrinmaydi: tepani katta "Belgilar" kartasi egallagan.
2. Kartalar ichidagi yupqa markaziy chiziq: 1- va 2-darajada keng boʻsh joy, plakatdek emas.
3. Bekat nomlari mayda (12.5px).
4. Hover faqat bevosita qoʻshnilarni yoritadi; saytning asosiy gʻoyasi — "bungacha nima kerak" — toʻliq koʻrinmaydi.
5. Bekat sahifasi oddiy: yon karta + har qatorda 2–3 ta "pill".
6. Shrift — tizim shrifti (har qurilmada har xil, DejaVu juda keng).

## 3. Dizayn gʻoyasi

**Shrift.** Sofia Sans (Sofiya shahri uchun yaratilgan, OFL) — butun sayt; Sofia Sans Semi Condensed — bekat nomlari.
Oʻzimizda turadi (`next/font/local`), Google Fonts yoʻq. Ularda `ʻ` (U+02BB) yoʻq edi — `quoteleft` glifi ulandi
(fontTools, faqat latin toʻplami). Fayllar: `sofia-sans.woff2`, `sofia-sans-italic.woff2`, `sofia-sans-semi-condensed.woff2`, `OFL.txt`.

**Xarita — plakat (yagona dadil element).** Keng ekranda darajalar chapdan oʻngga oʻqiladi, oxirgi takrorlashdan qalin
liniya pastga tushib, chapga qaytib keyingi darajani boshlaydi (katta "S" lenta). Darajalar — kartalar emas,
ekran enini toʻldirgan **zonalar** (Londondagi tarif zonalari kabi, fon navbat bilan `paper` / `card`).

```
 ●1  Boshlangʻich poydevor
 │        ┌──○ 1.3 ──┐
 └──○ 1.1 ┴──○ 1.2 ──┴──◎ 1.4 Poydevorni takrorlash      ┊ yondosh
 ┌──────────────────────┘                                ┊ yoʻnalishlar
 ●2  A1                                                  ┊ (vertikal,
 └──○ 2.1 ──○ 2.2 ──◎ 2.3 ──○ 2.4 ──○ 2.6 ──◎ 2.7        ┊ nomi chiziqda)
```

## 4. Bosqichlar

### D1 — Shrift
- [x] `next/font/local` (root layout): Sofia Sans → `--font-sans`; Semi Condensed → `--font-station`; kursiv alohida, `preload: false`
- [x] Barcha sahifalarni koʻrib chiqish (bosh, kirish, kabinet, resurslar, admin, mavzu): toshish, kesilish yoʻq; `oʻ gʻ ʼ` toʻgʻri
- [x] `CLAUDE.md` dagi "System font stack" qatorini yangilash

### D2 — Keng joylashuv (`src/map/layout.ts`, `wide`)
- [ ] Oʻqlarni almashtirish: qadam → x ustun, yoʻlak (lane) → y; magistral oʻrtada, qisqa shoxlar yaqin (hozirgi algoritm)
- [ ] Burchakli yoʻl yordamchisi: ortogonal nuqtalar → 45° kesilgan burchaklar (c ≈ 16)
- [ ] Shox vertikali: keyingi ustundan 40px oldin; birinchi ustundan 64px oldin (daraja boshida)
- [ ] Qaytish liniyasi: yakuniy bekatdan pastga → zona tepasi + 46 → chapga x0 = 44 → pastga magistralga. Rangi — yangi daraja
- [ ] Nom bekat ostida, chapga tekis, eni `min(240, ustun − 16)`; oʻsha oraliqda pastga shox tushsa `ustun − 56`;
      yakuniy bekat nomi oʻngda (eni 150, vertikal markazda)
- [ ] Yoʻlak balandligi nom qatorlariga qarab: `max(72, 30 + nom + 22)`; sarlavha uchun tepada ~150px
- [ ] Bitta bekatli uzun yoʻlaklar pogʻonali (ustunlar boʻyicha surilgan, "chevron") — boʻsh joyni toʻldiradi
- [ ] `WIDE_MIN` ≈ 1180; kichigi — hozirgi `compact` (vertikal), toʻliq enli zonalar bilan
- [ ] Oʻng yoʻlak (gutter ≈ 104px): yondosh yoʻnalishlar 2px, nomi (qavsgacha) har zonada chiziq ustida vertikal; compact’da harflar qoladi

### D3 — Xarita koʻrinishi (`MapCanvas`, `Marker`, `MapLegend`, sahifa)
- [ ] Zonalar toʻliq enda; React Flow konteyneri toʻliq en, ichki chekka `m = max(24, (en − 1440) / 2)`
- [ ] Liniya 10px; modul — oq doira + liniya rangi; takrorlash — kattaroq qora halqa; oxirgi bekat — terminal tayoqcha
- [ ] Nomlar 15px Semi Condensed, fon `var(--zone)`; tepadagi yozuvlar bosh harflarsiz (kichik "eyebrow"lar yoʻq)
- [~] Sarlavha qisqa: nom + bitta gap; xarita birinchi ekrandan boshlanadi. "Belgilar" — xaritadan keyin (bosma xarita kabi) — "Belgilar" koʻchirildi (2026-11-29)
- [x] Hover / fokus: **bekatgacha boʻlgan butun yoʻl** (hamma ajdodlar) rangda, qolgani xira (2026-11-29; "N ta bekatdan keyin" yozuvi hali yoʻq)
- [ ] "Implied" qirralar — juda yengil punktir, hover’da aniq

### D4 — Bekat sahifasi: "stansiya lavhasi"
- [x] Tepada liniya rangidagi toʻliq enli lavha (fon `var(--lN)`, yozuv `--lN-fg`): yoʻl, raqam, katta nom (2026-11-29)
- [ ] Lavha ichida chizma: chapda avval keraklilar (shoxlar birlashadi) → halqa → oʻngda keyingilar (shoxlar ajraladi);
      "yana kerak" — punktir + raqamli havolalar. Telefonda vertikal. `Neighbourhood` kartasi oʻrnini oladi
- [x] Mavzular — haqiqiy `<table>`: Mavzu | CEFR (xaritada boshqa boʻlsa "A1, xaritada A2") | holat; "pill"lar yoʻq (2026-11-29)
- [x] Dars joyi — qurilayotgan liniya (punktir, 3 ta kelajak bekat: Dars, Mashq va test, AI promptlar)

### D5 — Sifat
- [ ] Nomlar toʻqnashuvi / kesilishi: 360, 390, 640, 768, 1024, 1180, 1280, 1440, 1920
- [ ] Yorugʻ / qorongʻi, reduced-motion, klaviatura, teginish, JS’siz, `#station-` / `#level-` havolalar, 4× sekin protsessorda aylantirish
- [ ] Kontrast (§5), `tsc`, `eslint`, `validate:map`; `CLAUDE.md`, jurnal; commit (push yoʻq)

### Keyin, faqat foydalanuvchi soʻrasa
- Marshrut rejalashtirgich ("qaysi mavzuga yetmoqchisiz?"); bosh sahifa sxemasi va statistikasi hali eski 5 daraja / 11 mavzudan
- ~~`public/space/` ni oʻchirish~~ — oʻchirildi 2026-11-29
- OG rasm uchun qalin shrift (endi Sofia Sans bor)

## 5. Ranglar (oʻlchangan kontrast; rang oʻzgarsa qayta oʻlchash)

Talab: matn ≥ 4.5, liniya va fon ≥ 3. ink-2 / paper 8.0 | 10.5; ink-3 / card-2 (eng och matn) 4.8 | 5.8; ok / ok-soft 4.7 | 6.5.

| Liniya | Yorugʻ (fon / yozuv) | Qorongʻi (fon / yozuv) |
|---|---|---|
| l0 qizil | #D52B1E / oq (5.0) | #EF5A4C / qora (5.5) |
| l1 oltin | #C77700 / qora (5.1) | #F2B600 / qora (10.2) |
| l2 yashil | #0B7A3A / oq (5.4) | #2FB26A / qora (6.8) |
| l3 koʻk | #1565C0 / oq (5.8) | #4C9BF0 / qora (6.4) |
| l4 binafsha | #7B3FA0 / oq (6.9) | #B57BE0 / qora (6.1) |
| l5 feruza | #007B86 / oq (5.0) | #1FB3BF / qora (7.3) |

## 6. Metro sxemasi tamoyillari (Beck, Vignelli, Birman)

Faqat 0° / 45° / 90°; nom liniyaga tegmaydi; rang — faqat liniyalarga; almashish bekati qora halqa; terminal tayoqcha;
abstraksiya yaxshi, lekin oʻqiluvchanlik birinchi. Bosh sahifadagi "bitta poyezd sayohati" (ilon liniya, ikki tilli
bekatlar) saqlanadi.

## 7. Jurnal
- **2026-11-25** — Tahlil, shriftlar tayyorlandi, reja yozildi; eski rejalar oʻchirildi. Keyingi: **D1**.
- **2026-11-29** — D1 bajarildi (Sofia Sans); "Belgilar" xaritadan keyin; Dars joyi — qurilayotgan liniya. Batafsil: `docs/umumiy-reja.md`. Keyingi: **D2**.
- **2026-11-30** — Xarita chizmasi qayta qilindi (foydalanuvchi soʻrovi): har liniya — bitta ilonsimon yoʻl (qatorda 5 bekat + takrorlash, yarim aylana burilishlar), telefonda tik yoʻl; liniya bekatma-bekat chiziladi, oʻtilgan qism toʻq, "Keyingi bekat" pulsda. Keyingi: **D2**.
