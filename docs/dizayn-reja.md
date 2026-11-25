# XARITA — dizayn rejasi (koinot sayohati)

> ⚠️ 2026-11-23: yangi yoʻnalish `docs/dizayn-reja-2.md` da (koinot mos keladimi — qayta koʻrib chiqilmoqda).
> Bu fayl tarix va texnik eslatmalar uchun qoldirildi.

> Bu fayl dizayn ishining yagona rejasi. Har bosqich tugaganda `[x]` qoʻyiladi va
> "Jurnal" boʻlimiga qisqa yozuv qoʻshiladi. Keyingi sessiya shu fayldan davom etadi.

## 1. Tadqiqot xulosasi

Koʻrib chiqilgan manbalar: Designmodo "Space websites" toʻplami, Awwwards
("A Cosmic Scroll Journey", "The Race to Save Space", Virgin Galactic, Astra Nova),
Little Workshop "Equinox" (WebGL), Converge "Cinematic Solar System Explorer"
shabloni, Codrops / CodePen CSS-scroll demolari.

Kuchli koinot saytlarida takrorlanadigan usullar:

1. **Sahna (pinned scene)** — boʻlim ekranga "yopishib" turadi (`position: sticky`,
   balandligi 200–300vh), scroll esa sahna ichidagi harakatni boshqaradi.
2. **Yaqinlashish (zoom-through)** — obyekt (quyosh, sayyora) scroll bilan kattalashib,
   ekrandan oʻtib ketadi va keyingi sahnaga olib kiradi.
3. **Qatlamli parallaks** — yulduzlar, tumanlik, sayyora va matn har xil tezlikda siljiydi.
4. **Assimetriya** — matn bir chetda, katta sayyora ikkinchi chetda, qisman ekrandan chiqib turadi.
5. **Katta tipografiya grafik element sifatida** — sayyora ortida yoki ustida kontur (stroke) harflar.
6. **Gorizontal trek** — vertikal scroll ichida sayyoralar gorizontal "uchib oʻtadi".
7. **Yorugʻlik realizmi** — terminator (kunduz/tun chegarasi), atmosfera hoshiyasi
   (rim light), quyosh tomondan tushgan nur.
8. **Bitta urgʻu** — har sahnada bitta "esda qoladigan" harakat, qolgani tinch.

Bizning cheklovlar (`CLAUDE.md`): faqat CSS/SVG, animatsiya kutubxonasiz, faqat haqiqiy
NASA/ESA/ESO/EHT suratlari, `prefers-reduced-motion` hurmat qilinadi, 360px kenglikda ishlaydi.

## 2. Asosiy gʻoya (hozirgi holat, 2026-11-17)

Bosh sahifa — **Quyoshdan chiqib, qora tuynukdan oʻtib, bilim sayyoralariga uchadigan sayohat**:

```
[1] HERO / QUYOSH      matn chapda | haqiqiy Quyosh (SDO) oʻngda; scroll → yaqinlashadi, nur bilan oʻtish
[2] DAVOM ETTIRISH     faqat qaytgan oʻquvchiga, chap chetdan kiradi
[3] QORA TUYNUK        NASA vizualizatsiyasi (oq-issiq qilib qayta ranglangan), ortida linzalangan
                       Somon yoʻli; soʻzlar har tomondan tortiladi → soyaga shoʻngʻish → Hubble Deep Field
[4] XARITA NIMA        toʻliq kenglikdagi qatorlar, chetlardan kiradi; kosmonavt suzib oʻtadi
[5] QADAMLAR           diagonal zinapoya, 67P kometasi; Bennu asteroidi aylanib oʻtadi
[6] ORION TUMANLIGI    sayyoralar yadrodan tugʻilib, A1 → C1 qatorga tiziladi
[7] YER GORIZONTI      raqamlar + yakuniy chaqiriq
```
(Suqrot boʻlimi foydalanuvchi talabi bilan olib tashlandi.)

## 3. Bosqichlar

### D0 — Tadqiqot va reja
- [x] Koinot saytlari va shablonlarini tahlil qilish
- [x] Ushbu rejani yozish

### D1 — Poydevor
- [x] `useScrollProgress` hook: boʻlim boʻyicha `--p` (0–1) oʻzgaruvchisi (barcha brauzerlarda ishlaydi)
- [x] Yangi haqiqiy suratlar: Quyosh (NASA SDO) + `credits.ts` (M87* keyinroq NASA vizualizatsiyasiga almashtirildi va oʻchirildi)
- [x] Sayyora realizmi: terminator soyasi + atmosfera hoshiyasi (`Planet` komponentining `light` propi)

### D2 — Hero: yaqinlashayotgan Quyosh
- [x] Assimetrik joylashuv: matn chapda, Quyosh oʻngda (mobilda yuqorida)
- [x] Pinned sahna: scroll bilan Quyosh kattalashadi, toj (korona) yorishadi, matn chapga chiqib ketadi
- [x] Quyosh nuri bilan keyingi sahnaga oʻtish (oq-oltin "flash")
- [x] Reduced-motion: harakatsiz, lekin chiroyli dam holati

### D3 — Qora tuynuk sahnasi (birinchi versiya — R1 bilan almashtirilgan)
- [x] Haqiqiy M87* surati, aylanayotgan akkretsiya yorugʻligi, gravitatsion "egilish" halqasi
- [x] Muammo matni: tartibsiz manbalar soʻzlari scroll bilan tuynukka spiral boʻylab tortiladi
- [x] Yechim: XARITA — tuynukdan chiqish yoʻli (matn oʻngga/chapga ochiladi)

### D4 — Sayyoralar treki (gorizontal uchish)
- [x] Pinned gorizontal trek: har daraja — katta sayyora + haqiqiy yoʻldoshlar + kontur kod + matn + mavzu havolalari
- [x] Sayyoralar orqadagi Quyoshdan yoritilgan (`light`), yoʻldoshni bosish → mavzu xaritada ochiladi
- [x] Pastda marshrut relsi: zond Yerdan Neptungacha, nazorat nuqtalari oltin halqa
- [x] Mobil: trek mobilda ham ishlaydi (sayyora tepada, matn pastda); reduced-motion → oddiy gorizontal scroller (snap)
- [x] Klaviatura: chetdagi sayyoradagi havolaga fokus → sahifa oʻsha sayyoraga aylanadi

### D5 — Boʻlimlar ritmi
- [x] "XARITA nima" — kartalar oʻrniga chap/oʻng almashadigan katta qatorlar (kontur raqam, yon tomondan kirish)
- [x] Raqamlar + yakuniy CTA sahnasi: ulkan Yer gorizonti (Apollo 17, 2400px), ustida raqamlar va chaqiriq
- [x] Statistika kartalari va eski xarita oldindan koʻrinishi olib tashlandi; boʻlimlar orasidagi boʻshliqlar qisqartirildi
- [x] Suqrot → qora tuynuk orasidagi boʻshliq (keng ekran), "1000 ta PDF" matnga tegishi tuzatildi

## 0. ASOSIY QOIDA (foydalanuvchi, 2026-11-17): realizm va sifat birinchi oʻrinda
Har bir obyekt multfilmdek emas, haqiqiy darajada koʻrinishi kerak: faqat haqiqiy suratlar yoki NASA/ESA
ilmiy vizualizatsiyalari (fizika asosida hisoblangan), CSS bilan "chizilgan" obyektlar emas. Maʼlumotlar
markazdagi bitta ustunda pastga tushmaydi — chapdan, oʻngdan, yuqoridan, burchaklardan kirib keladi.

### R1 — Qora tuynuk (Interstellar darajasi)
- [x] Manba: NASA Goddard / J. Schnittman 2019 vizualizatsiyasi (Gargantua bilan bir xil fizika: diskning
      orqa qismi tuynuk ustidan egilib koʻrinadi). Chetdan koʻrinish qismi 7.5 s choksiz siklga kesildi,
      `public/space/blackhole/disk-loop.{webm,mp4}` + `disk-poster.webp`
- [x] Sahna: tuynuk chapda (mobilda tepada). (Vaqtinchalik "qora fazo" `.bh-void` v3/v5 da olib tashlandi)
- [x] Yaqinlashish → ichiga kirish: scroll bilan kattalashadi, soya butun ekranni yutadi
- [x] Ichkaridan "boshqa koinot"ga chiqish: Hubble Ultra Deep Field ochiladi, yechim pastki-chapdan chiqadi
- [x] Soʻzlar ekran tashqarisidan (har tomondan) uchib kirib, diskka tortiladi
- [x] Muammo matni oʻng chetdan kiradi; reduced-motion: poster + oddiy roʻyxat
- [x] v3: atrofdagi "qora dogʻ" oʻrniga gravitatsion linza — haqiqiy Hubble SWEEPS yulduz maydoni
      Shvartsshild nuqta linzasi orqali oflayn hisoblangan (β = θ − θE²/θ, θE = 1.3 × fotonlar halqasi):
      Eynshteyn halqasi, ikkilamchi tasvirlar. Video ustida `mix-blend-mode: lighten` (ikkalasi `.bh-hole`
      ichida) — disk ortidagi yulduzlarni toʻsadi. Soya markazi aniqlandi: kadrning 50% / 53.1%, R = 8.3% kenglik
- [x] Tuynuk qotgandan keyin qorongʻilikdan paydo boʻladi (Quyosh nuri soʻnishi bilan bogʻlangan)
- [x] v4: olovrang (NASA false colour) → oq-issiq disk, muzdek havorang fotonlar halqasi, bloom. Har kadr
      oflayn qayta ranglangan (`scratchpad/tools/grade.py`), geometriya va harakat oʻzgarmagan
- [x] v5 (fon): SWEEPS "tuz" yulduzlari oʻrniga ESO Somon yoʻli panoramasi linza orqali (5200 birlik maydon,
      butun ekranni qoplaydi). Galaktika va tuynuk birga `--in` bilan Quyosh nuri ichidan paydo boʻladi
- [x] Shoʻngʻish nuqtasi soyaning disk ustidagi qismiga (46%) — disk ekrandan pastga ketadi, kulrang tasma yoʻq
- [x] Harakatsiz rejim: qora "kino polosasi" (`.bh-pin` qora fon + clip)
- [~] Rad etildi (sababi bilan): dinamik linza WebGL talab qiladi — `CLAUDE.md` "CSS/SVG only" qoidasiga zid;
      2560 px video — shoʻngʻish endi qorongʻi soyaga qaratilgan, aniqlik farqi koʻrinmaydi, fayl esa ~3× ogʻir

### R2 — Markaziy ustunni buzish (barcha boʻlimlar)
- [x] `Drift` komponenti: element berilgan tomondan (8 yoʻnalish) scroll bilan bogʻlangan holda kiradi, orqaga aylantirsa chiqib ketadi
- [x] ~~Suqrot: katta byust chap chetdan~~ — boʻlim olib tashlandi
- [x] "XARITA nima": illyustratsiya oʻz ekran chetiga yopishgan va oʻsha tomondan kiradi, matn qarama-qarshi tomondan
- [x] Qadamlar: toʻliq kenglikdagi diagonal zinapoya, har qadam boshqa tomondan
- [x] Davom ettirish kartasi: chap chetdan; sarlavhalar oʻz tomonidan (chap/oʻng), "01 — EYEBROW" klishesi olib tashlandi

### R3 — Haqiqiy koinot jismlari animatsiyada
- [x] `Floater` komponenti: haqiqiy surat boʻlim boʻylab scroll bilan uchadi va aylanadi
- [x] Kosmonavt (McCandless, 1984) — "XARITA nima" boʻylab oʻngdan chapga suzadi
- [x] Bennu asteroidi — qadamlar orqasida aylanib oʻtadi
- [x] 67P kometasi — zinapoya boʻylab koma va ikki dum (ion + chang) bilan uchadi, oʻtgan qadamni yoqadi
- [x] Kometa yadrosi kattalashtirildi (w-20/28, koma 11rem, dumlar 22/16rem); `max-w-none` — aks holda img 0 px edi
- [x] "Bepul va ochiq" qulf chizmasi oʻrniga haqiqiy XKS surati (NASA, STS-132). Qolgan 2 illyustratsiya
      (xarita marshruti, AI chat) — interfeys sxemasi, koinot obyekti emas, shuning uchun qoldirildi

### R4 — Tumanlikdan paydo boʻladigan xarita (sayyoralar trekining oʻrniga) — oldingi D10
- [x] `NebulaMap`: haqiqiy Orion tumanligi (Hubble 2006), yadro (Trapezium) — sayyoralar "tugʻiladigan" joy
- [x] Har sayyora yadrodan kichik, xira, oʻta yorqin holda chiqib, yoy boʻylab bizga uchadi va qatorga tiziladi
      (foydalanuvchi talabi: chiziq boʻylab emas). Nazorat nuqtalari ikki sayyora qoʻngandan keyin yonadi
- [x] Mobil: ustun; reduced-motion: tayyor qator. Eski `PlanetTrack` va trek CSS oʻchirildi

### D8 — Qora tuynuk v2 (R1 ichida bajarildi)
- [x] Qora tuynuk chap tomonda, matn oʻngda
- [x] Quyosh kabi yaqinlashish va ichiga kirish
- [x] Soʻzlar ekranning turli burchaklaridan uchib kelib, tuynukka tushadi
- [x] Sahnalar bogʻlanishi: Quyosh nuri soʻnishi bilan tuynuk va galaktika paydo boʻladi
      (avvalgi "egilgan nur chizigʻi" gʻoyasi linzalangan galaktika bilan almashtirildi)

### D9 — Sahnalarni bogʻlovchi yoʻl + koinot jismlari
- [x] Oltin trayektoriya (`ScrollTrail`): qora tuynukdan keyin chap chet boʻylab, boʻlimlar orasida bir marta
      kesib oʻtib, oʻng chet boʻylab — matn ustidan oʻtmaydi; zond uchida
- [x] "XARITA nima" — keng joylashuv, kosmonavt (R2/R3)
- [x] XKS surati "Bepul va ochiq" qatorida
- [x] "Qadamlar" — diagonal zinapoya, kometa (R2/R3)

### D10 — = R4 (bajarildi; marshrut chizigʻi foydalanuvchi talabi bilan qator bilan almashtirildi)

### D6 — Xarita sahifasi
- [x] Xaritadagi barcha sayyoralar va yoʻldoshlar bitta Quyoshdan (yuqori-chap) yoritilgan
- [x] Joriy daraja sayyorasining rangidagi yorugʻlik butun sahnani toʻldiradi, darajadan darajaga oʻtadi

### D7 — Sifat
- [x] Avtomatik audit (`scratchpad/tools/audit.mjs`): 7 sahifa × 1920 / 390 / reduced-motion — konsol xatosi,
      buzilgan rasm, alt, boʻsh havola, yashirin fokus, gorizontal toshish: hammasi OK (2026-11-17)
- [x] Topilgan va tuzatilgan: reduced-motion'da 16px toshish, fon rasmi `sizes`, 404 sarlavhasi
- [x] Kontrast oʻlchandi (WCAG): `slate-500` qorongʻi fonda 2.8–4.3:1 — barcha matnlarda `slate-400` (5.2–8:1) ga
      almashtirildi; `slate-300`/`amber-200` ≥ 8.9:1
- [x] Yuklanish: bosh sahifa birinchi yuklanishi 8.4 MB → 4.1 MB (390px: 3.4 MB). Fon sahnalari navbat bilan,
      qora tuynuk videosi sahnaga yaqinlashganda, Deep Field shoʻngʻishda yuklanadi; fon `sizes` 105vw
- [x] Topilgan jiddiy xato: shoʻngʻish (16×) sahifani 37 900 px gacha choʻzardi — `.bh-pin` endi `overflow: clip`
      (ikkala oʻq; `overflow-clip-margin` gorizontalni ham boʻshatib 437 px toshish berardi). Kirishdagi qattiq
      qirra `--in` ga bogʻlangan niqob bilan yumshatildi (sahnaning oʻzida; `.bh-anchor` 0×0 boʻlgani uchun)
- [~] Lighthouse: bu muhitda yoʻq; dev rejimida oʻlchangan JS (1.7 MB `main-app.js`) production'da 103 kB'ga tushadi

## 4. Jurnal
- **2026-11-17** — D0 bajarildi (tadqiqot + reja).
- **2026-11-17** — D1, D2, D3 bajarildi. Brauzerda tekshirildi: 1440 va 390/360px, reduced-motion,
  bosiladigan kontent (sahna ustida qolmaydi). Keyingi: **D4 — sayyoralar treki**.
- **2026-11-17** — R1 (Interstellar darajasidagi qora tuynuk) bajarildi.
- **2026-11-17** — Barcha ochiq bosqichlar yopildi: R4 (Orion tumanligida tugʻiladigan sayyoralar), D6, D9,
  R3 oxiri, D7 (kontrast, yuklanish, sahifa choʻzilish xatosi). Ikki band sababi bilan rad etildi ([~]).
- **2026-11-17** — Qora tuynuk v4 (oq-issiq rang), v5 (linzalangan Somon yoʻli fon), shoʻngʻish nuqtasi,
  hero → tuynuk boʻshligʻi yopildi (`.hero-pin` −88vh). Butun sayt auditi (D7). Keyingi: **R4**, keyin D6.
- **2026-11-17** — Suqrot boʻlimi olib tashlandi (foydalanuvchi talabi). Qora tuynuk v3: gravitatsion linza.
- **2026-11-17** — R2, R3 bajarildi (1920, 390, reduced-motion tekshirildi). Keyingi: **R4 — tumanlikdan
  paydo boʻladigan xarita** (sayyoralar trekining oʻrniga), keyin R3 oxirgi bandi.
- **2026-11-17** — D4, D5 bajarildi. 1920×940, 1440, 390px, reduced-motion va klaviatura fokusi tekshirildi.
  Bosh sahifa tartibi: Quyosh → Suqrot → qora tuynuk → XARITA nima → qadamlar → sayyoralar treki → Yer gorizonti.
  Keyingi: **D6 — xarita sahifasi**.

## 5. Keyingi sessiya uchun texnik eslatmalar
- Sahna andozasi: `useScrollProgress("pin")` → boʻlimga `--p` (0–1). Boʻlim balandligi va harakat
  faqat `@media (prefers-reduced-motion: no-preference)` ichida (`.hero-pin`, `.bh-pin`); tashqarida
  birinchi kadr = dam holati. JS boʻlmasa yashiriladigan narsalar `.js` bilan cheklanadi.
- Sahna `sticky top-[var(--header-h)] h-[calc(100dvh-var(--header-h))]` (`--header-h: 57px`,
  `SiteHeader` qatori `h-14`). Sarlavha balandligi oʻzgarsa, oʻzgaruvchini ham yangilang.
- Bosh sahifada hero tugagach keyingi konteyner `relative z-10` va `.hero-pin` ning manfiy
  `margin-bottom` i bilan boʻsh sahna ustiga chiqadi — aks holda bir ekranlik "oʻlik zona" qoladi.
- Suratlar: `public/space/stars/sun.webp` (SDO). Qora tuynuk: `public/space/blackhole/` (disk-loop, disk-poster,
  lensed-milky-way.webp). Linzani qayta hisoblash: soya markazi kliping 50%/53.1%, R=133 birlik (1600×800 klip).
- `NebulaMap`: har sayyora `--a` (boshlanish) va `--d` (davomiylik) oynasida `--e` 0→1; yadro `--cx/--cy`.
- SVG chiziqlar (`pathLength` + dash) uchun haqiqiy piksel viewBox ishlating — choʻzilgan 0–100 viewBox +
  `vector-effect: non-scaling-stroke` Chromium'da chiziqni boʻlaklab qoʻyadi.
- `PlanetSystem` endi generic (`id`/`title` yetarli) va `light` qabul qiladi.
- D6 gʻoyalari: xarita sahifasidagi sayyoralarga ham `light` berish; yoʻldoshlar (moon) hozir tekis
  yoritilgan — ularga ham terminator qoʻshish mumkin.
- Unlayered CSS (globals.css) Tailwind utilitalaridan (layer) kuchli: `.bh-stage { position }` kabi
  qoidalar `sticky`/`absolute` klasslarini bosib ketadi — pozitsiyani CSS'da toʻliq yozing.
- `mix-blend-mode` sticky/transform ichida sahifa foniga yetmaydi (stacking context) — shuning uchun
  video bilan linza bitta `.bh-hole` ichida (`lighten`).
- `useScrollProgress("pin")` `--in` ham yozadi (boʻlim qotishdan oldin qanchalik koʻringan).
- Testda profil kerak boʻlsa, uni skrinshot olinadigan oʻsha brauzer seansida yozing (har ishga tushirishda yangi profil).
- Ishlatilmayotgan `MapPreview.tsx`, `StatsBand.tsx`, `m101.jpg` 2026-11-20 da oʻchirildi (qarang: `docs/tekshiruv-reja.md`).
- `Drift`: tashqi element oʻlchanadi (harakatsiz), ichki `.drift-inner` harakatlanadi — aks holda
  getBoundingClientRect transformni oʻz ichiga olib, scroll progress bilan feedback loop boʻladi.
- Dev server ishlayotganda `npm run build` qilmang — `.next` umumiy, dev server 500 qaytaradi.
  Rasmni almashtirganda `.next/cache/images` ni tozalang (eski optimizatsiya keshi qoladi).
