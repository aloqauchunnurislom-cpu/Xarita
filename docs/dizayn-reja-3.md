# XARITA — 3-reja: bosh sahifa va menyu (marshrut uslubi, chuqur ishlov)

> 2026-11-23. Foydalanuvchi talabi: "Bu dizayn ustida alohida jiddiy eʼtibor bilan ishla, shunga oʻxshash
> dizayn va shablonlarni chuqurroq oʻrgan, bosh menyuni animatsiyali va ancha sifatliroq qil."
> Asos: 2-reja (B — marshrut sxemasi) bajarilgan. Bu reja **bosh sahifa** va **sarlavha menyusi**ga qaratilgan.
> Har bosqich tugaganda `[x]`, oxirida "Jurnal".

## 1. Tadqiqot

### 1.1 Transport xaritasi klassikasi
- **Harry Beck (London, 1931–33):** geografiya emas, topologiya. Faqat 90° va 45° chiziqlar, bekatlar orasi teng.
  Avval "juda radikal" deb rad etilgan, keyin butun dunyo uslubiga aylangan.
- **Massimo Vignelli (Nyu-York, 1972):** Beck mantigʻi; har liniya — rang, har bekat — nuqta. Tanqid:
  geografik tayanch yoʻq, mayda shrift. Xulosa: abstraksiya kerak, lekin oʻqiluvchanlik birinchi.
- **Ilya Birman, "Transport map design" (1–3-qismlar):**
  - bekat belgisi: London — liniyadan chiqib turgan *tik* (chiziq kengligining 2/3 qismi), Parij — toʻla doira;
  - almashish bekati: ingichka qora halqa + liniya kengligidagi "yoʻlak";
  - **nom hech qachon liniyaga tegmaydi**, atrofida boʻsh joy; oxirgi bekat (terminal) alohida taʼkidlanadi;
  - liniya rangi — shahar identitetining bir qismi; xarita — brend;
  - xato: "bekatlarni shunchaki roʻyxat qilish" — roʻyxatdan ortiq maʼno bermaydigan sxema.
- **Vagon ichidagi chiziq sxemasi (strip map):** bitta liniya gorizontal, bekatlar teng oraliqda,
  nomlar navbat bilan yuqori/pastda. Biz uchun: bitta darajani batafsil koʻrsatishning tabiiy usuli.
- **Jadval tablosi (split-flap / departures board):** "Keyingi poyezd" — harflar aylanib almashadi.
  Biz uchun: "Keyingi bekat" — oʻquvchi keyingi mavzusi.

### 1.2 Veb namunalar (Awwwards va boshqalar)
- *Station Scroll* (Nexio), *Page Line Scroll* (Behave), *Map-inspired scroll layout*: sahifa boʻylab bitta
  chiziq chiziladi, boʻlimlar uning bekatlari.
- *Roadmap Animation* (Dora AI): bosqichlar scroll bilan ketma-ket yonadi.
- *subway-effect* (GitHub): menyu — bekatli liniya, sahifalar orasida poyezd yuradi.
- Umumiy texnika: SVG `stroke-dasharray` / `stroke-dashoffset` (`pathLength="1"`) bilan chizish;
  CSS scroll-driven animations (`animation-timeline: view()`) Safari’da toʻliq emas → oʻz JS hookimiz `--p` yozadi.

### 1.3 Xulosa — qoidalar (bosh sahifa uchun)
1. Octilinear: chiziqlar faqat 0°/45°/90°; burilishlar yumaloq (r ≈ chiziq kengligi).
2. Bekat — toʻla doira (asosiy mavzu) yoki tik (qoʻshimcha); almashish — qora halqa; terminal — qalin tayoqcha.
3. Nom liniyaga tegmaydi; terminal nomlari va liniya belgilari (A1, A2…) aniq.
4. Rang — faqat liniyalarga; qolgan hamma narsa qora-oq (qogʻoz, siyoh).
5. Har sahnada bitta "yodda qoladigan" harakat, u maʼnoni tushuntiradi.
6. Kontent birinchi ekrandayoq; scroll ushlanmaydi (pinned yoʻq); harakat scroll bilan *bogʻlangan*, lekin majburlamaydi.
7. Reduced-motion: hamma narsa yakuniy, tushunarli holatda turadi.

## 2. Gʻoya: "Bitta poyezd sayohati"

Bosh sahifa — bitta marshrut. Chap chetdan (telefonda ham) **asosiy liniya** pastga tushadi va scroll bilan
chiziladi; uning ustida **poyezd** sizning scroll oʻrningizda yuradi. Har boʻlim — shu liniyaning **bekati**:
bekat doirasi boʻlim koʻringanda yonadi, liniya rangi bekatdan bekatga oʻzgaradi (A1 qizil → … → C1 binafsha).

```
[0] SARLAVHA MENYU   shaffof → scroll’da qogʻoz fon; faol band ostida siljiydigan "liniya + bekat" indikatori;
                     mobil menyu — vertikal liniya, bandlar bekat boʻlib ketma-ket chiqadi
[1] HERO             katta tipografiya + liniya belgilari qatori; oʻngda interaktiv octilinear sxema:
                     liniyalar chiziladi, poyezd yuradi, liniya ustiga kelinsa qolganlari xiralashadi,
                     terminal yonida daraja nomi; har liniya — xaritadagi oʻsha darajaga havola
[2] CHIPTA           qaytgan oʻquvchi uchun "chipta": keyingi bekat + progress (ResumeCard yangilanadi)
[3] 1-bekat MUAMMO   "Chalkash yoʻllar": tarqoq manbalar (YouTube, PDF, Telegram…) chigal chiziqlar →
                     scroll bilan ular yechilib, bitta toʻgʻri marshrutga aylanadi
[4] 2-bekat QANDAY   jonli demo: mini xarita → kursor bekatni bosadi → panel ochiladi → "Tushuntir" nusxalanadi →
                     "Oʻrgandim" → bekat rangga toʻladi. Yonida 4 qadam — demo bilan sinxron yonadi
[5] 3-bekat LINIYALAR "Vagon sxemasi": A1…C1 tugmalari; tanlangan liniya bekat nomlari bilan chiziladi
                     (nomlar yuqori/pastda navbat bilan, qoʻshimcha — tik, terminal — tayoqcha); har bekat — havola
[6] 4-bekat AI       uchta prompt turi: chat koʻrinishida haqiqiy prompt boshi chiqadi, AI "yozmoqda", javob chiziqlari
[7] TERMINAL         tablo: "Keyingi poyezd" qatorlari harflari aylanib (split-flap) paydo boʻladi + yakuniy chaqiruv
```

## 3. Texnik asos
- `motion/useInView` — boʻlim koʻringanda `data-inview` (bir marta); demo va tablo shu bilan boshlanadi,
  ekrandan chiqsa demo pauza (`data-playing`).
- `motion/useScrollProgress` — element uchun `--p` (0–1), rAF bilan; asosiy liniya, poyezd va "chalkash yoʻllar" shu bilan.
- `html.js` klassi qaytariladi: yashirin boshlangʻich holatlar faqat JS bor va harakatga ruxsat boʻlsa.
- Animatsiya tokenlari: `--ease-out`, `--ease-in-out`, davomiyliklar; hammasi `no-preference` ichida.
- Faqat SVG/CSS, rasm yoʻq; bosh sahifa JS < ~15 kB qoʻshimcha.
- Matnlar — `uz.ts`; haqiqiy maʼlumot (darajalar, mavzular, prompt) — serverdan slim props.

## 4. Bosqichlar

### M0 — Tadqiqot va reja
- [x] Beck / Vignelli / Birman tamoyillari, strip map, tablo; Awwwards namunalari; scroll-driven texnika
- [x] Ushbu reja

### M1 — Harakat poydevori
- [x] `useInView`, `useScrollProgress` hooklari; `html.js`
- [x] Animatsiya tokenlari va umumiy klasslar (globals.css)

### M2 — Sarlavha menyu
- [x] Bosh sahifada shaffof, scroll’da fon va chiziq
- [x] Faol band indikatori: siljiydigan liniya + bekat nuqtasi (sahifa almashganda harakatlanadi)
- [x] Mobil menyu: vertikal liniya, bandlar bekat boʻlib ketma-ket chiqadi; Esc / tashqariga bosish
- [x] Klaviatura fokus koʻrinishi

### M3 — Hero
- [x] Tipografiya: katta sarlavha, liniya belgilari qatori (A1 → C1), statistika
- [x] Sxema v2: octilinear, yumaloq burilishlar, teng bekat oraligʻi, terminal tayoqchalari, daraja nomlari
      liniyaga tegmasdan; liniya ustiga kelganda qolganlari xiralashadi; har liniya — havola
- [x] Chizilish → bekatlar → poyezd ketma-ketligi; reduced-motion: tayyor sxema

### M4 — Asosiy liniya (sahifa boʻylab)
- [x] Chapdagi liniya scroll bilan rangli toʻladi, poyezd scroll oʻrnida
- [x] Har boʻlim boshida bekat belgisi + "bekat nomi" (raqam, nom); koʻringanda yonadi
- [x] Mobil: liniya chap chetda, matn bilan toʻqnashmaydi

### M5 — 1-bekat: chalkash yoʻllar → bitta marshrut
- [x] SVG: 6 ta chigal yoʻl + manba yorliqlari; scroll bilan oʻchadi, toʻgʻri marshrut chiziladi
- [x] Matn: muammo → yechim; reduced-motion: yakuniy holat + roʻyxat

### M6 — 2-bekat: jonli demo
- [x] Interfeys maketi (mini xarita, panel, tugmalar), 10 s sikl, faqat koʻrinib turganda
- [x] 4 qadam demo bilan sinxron yonadi
- [x] Reduced-motion: demo yakuniy holatda, qadamlar oddiy roʻyxat

### M7 — 3-bekat: vagon sxemasi
- [x] Liniya tanlash (tablist, klaviatura ← →), tanlanganda qayta chiziladi
- [x] Nomlar yuqori/pastda navbat bilan; qoʻshimcha — tik; terminallar; har bekat — mavzu havolasi
- [x] Mobil: vertikal sxema

### M8 — 4-bekat: AI
- [x] Uchta karta: haqiqiy prompt boshi, "yozmoqda" nuqtalari, javob chiziqlari; navbat bilan

### M9 — Terminal: tablo
- [x] Split-flap harflar, "Keyingi poyezd" qatorlari (haqiqiy mavzular), yakuniy chaqiruv
- [x] Qaytgan oʻquvchi: chipta (M2 dagi ResumeCard yangilanadi)

### M10 — Sifat
- [x] Skrinshotlar: 1440 / 390, yorugʻ / qorongʻi, reduced-motion; konsol, toshish
- [x] Klaviatura bilan butun sahifa; ekran oʻquvchi uchun nomlar
- [x] `CLAUDE.md` va 2-rejaga yozuv

## 5. Jurnal
- **2026-11-23** — M0: tadqiqot va reja.
- **2026-11-23** — M1–M10 bajarildi. Tekshirildi (Playwright): 1440 / 390, yorugʻ / qorongʻi, reduced-motion,
  demo kadrlari, klaviatura (Tab tartibi, liniya tanlash ← →) — konsol xatosiz, gorizontal toshish yoʻq.
  Tuzatilganlar: asosiy liniya rangi bekatlarga bogʻlandi (scale emas, clip-path — aks holda gradient siljiydi);
  vagon sxemasi faqat ekranga kelganda chiziladi; telefonda hero sxemasidan nomlar olinib, kodlar kattalashtirildi.
- Keyingi gʻoyalar (qilinmagan): sahifalar orasida "poyezd" oʻtishi (View Transitions API), xarita sahifasiga
  ham shu harakat tili (bekatga yetganda liniya toʻlishi), OG rasmni yangi uslubga almashtirish.
- **2026-11-24** — Foydalanuvchi: "pastga tushayotgan liniya oʻngdan chapga, chapdan oʻngga, markazdan oʻtsin; saytga
  ingliz tili oʻrganish muhitini ber". Asosiy liniya endi SVG ilon: boʻlimlar navbat bilan chap/oʻng tomonda, liniya
  ular orasida sahifa markazidan kesib oʻtadi (45° — toʻgʻri — 45°, yumaloq burilish); poyezd scroll bilan yuradi va
  burilishda aylanadi; har kesishmada lugʻat bekati (step, level, ask, arrive — transkripsiya va tarjima).
  "Ikki tilli metro": bekat yozuvlari oʻzbekcha + inglizcha, hero ostida "English — one clear route",
  hero ortidan "Bekat eʼlonlari" tablosi (kundalik inglizcha iboralar + tarjima, LED kabi suriladi, hover’da toʻxtaydi;
  reduced-motion’da qoʻlda suriladi). Tekshirildi: 1440 / 390, yorugʻ / qorongʻi, reduced-motion — xatosiz, toshish yoʻq.
