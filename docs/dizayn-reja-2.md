# XARITA — yangi dizayn rejasi (2-reja)

> 2026-11-23 da boshlandi. Oldingi reja (`docs/dizayn-reja.md`) koinot gʻoyasiga qurilgan va
> deyarli bajarilgan. Bu reja boshqa savoldan boshlanadi: **koinot bu saytga umuman mos keladimi?**
> Har bosqich tugaganda `[x]` qoʻyiladi va "Jurnal"ga yozuv qoʻshiladi.

## 1. Savol: koinot mos keladimi?

Sayt kim uchun va qanday ishlatiladi:
- Oʻquvchi — ingliz tilini oʻrganayotgan oʻzbek yoshi, koʻpincha **telefonda va mobil internetda**.
- U saytga **har kuni qaytadi**: kerakli narsa — keyingi mavzuni tez topish, qoidani oʻqish, promptni nusxalash.
- Mavzu panelida endi **koʻp matn** bor (kichik mavzular, izohlar, manbalar) — bu oʻqish uchun sahifa.

### Koinotning foydasi
- Birinchi taassurot kuchli, sayt esda qoladi; "sayohat" gʻoyasi oʻqish yoʻliga mos.
- Daraja = sayyora, mavzu = yoʻldosh — tuzilma koʻzga koʻrinadi.

### Koinotning muammolari
1. **Ogʻirlik.** Bosh sahifa birinchi yuklanishi ~4 MB (video, katta suratlar). Mobil internetda sekin va qimmat.
2. **Kontentgacha uzoq yoʻl.** Pinned sahnalar (Quyosh, qora tuynuk, tumanlik) bir necha ekran scroll talab qiladi —
   har kuni qaytgan oʻquvchi uchun bu toʻsiq.
3. **Maʼno aloqasi zaif.** Sayyoralar va qora tuynuk ingliz tili bilan bogʻlanmaydi — bu bezak, metafora emas.
   Sayt nomi esa **XARITA** — "yoʻl xaritasi" gʻoyasi koinotsiz ham kuchli.
4. **Uzoq oʻqish.** Qorongʻi, rang-barang fon ustida uzun matn koʻzni charchatadi.
5. **Murakkablik.** Har yangi sahifa yoki element "real kosmik surat" qoidasiga moslanishi kerak —
   kontent qoʻshishni sekinlashtiradi.

### Xulosa (taklif)
Koinot **asosiy uslub sifatida** mos emas: u taassurot uchun yaxshi, lekin oʻqish va har kungi
foydalanish uchun xalaqit beradi. Asosiy metafora — **marshrut / xarita** boʻlishi kerak.
Yakuniy qarorni foydalanuvchi prototiplarni koʻrib qabul qiladi (Y1).

## 2. Yoʻnalishlar (prototip qilinadi)

| | A. Koinot — faqat eshik | B. Marshrut sxemasi | C. Sayohat xaritasi |
|---|---|---|---|
| Gʻoya | Bosh sahifada bitta yengil koinot sahnasi; xarita, mavzu, profil — tinch, oʻqishga qulay | Metro sxemasidek: darajalar — liniyalar, mavzular — bekatlar, nazorat nuqtasi — almashish bekati | Kartografik xarita (relyef chiziqlari, yoʻl, shaharlar): darajalar — manzillar |
| Kuchli tomoni | Hozirgi ishning bir qismi saqlanadi, eng arzon | Eng aniq: "qayerdaman, keyingisi nima" bir qarashda; juda yengil (SVG) | XARITA nomiga va mahalliy oʻziga xoslikka (Ipak yoʻli) mos, iliq |
| Zaif tomoni | Bosh sahifa va ichki sahifalar ikki xil dunyo | Kamroq "wow" | Chiroyli chizish qiyin; real tarixiy xaritalarni topish va litsenziyasi |
| Rang | qorongʻi hero + yorugʻ/qorongʻi oʻqish rejimi | yorugʻ fon, har daraja oʻz rangidagi liniya | qogʻoz rang, siyoh, bitta urgʻu rangi |
| Ogʻirlik (maqsad) | < 1.5 MB | < 0.5 MB | < 1 MB |

Taklif: **B** (asosiy), A dan esa bitta narsa olish mumkin — bosh sahifadagi qisqa, yengil kirish.

**Qaror (foydalanuvchi, 2026-11-23): B — marshrut sxemasi.** Prototiplar bosqichi oʻtkazib yuborildi,
B toʻgʻridan-toʻgʻri saytga qilindi. Qoʻshimcha talab: profil (kabinet) bosh menyu bilan birlashtirilmaydi —
kirgandan keyin alohida, oddiy panel sahifasi.

## 3. Animatsiya qoidalari (yangi yondashuv)

- Animatsiya **maʼno beradi**, bezak emas: progress toʻlishi, "oʻrgandim" belgisi, keyingi bekatga harakat,
  panel ochilishi. Har ekranda bitta urgʻu.
- **Scroll'ni ushlab qolmaslik** (pinned sahnalar yoʻq): kontent birinchi ekrandayoq koʻrinadi.
- Davomiylik 150–400 ms; uzun "kino" sahnalari yoʻq.
- `prefers-reduced-motion` — hammasi harakatsiz, lekin toʻliq ishlaydi (hozirgi qoida saqlanadi).
- Framer Motion ruxsat etilgan (foydalanuvchi qarori), lekin oddiy holatlar CSS bilan.

## 4. Bosqichlar

### Y0 — Hozirgi holatni oʻlchash
- [~] Sahifa ogʻirligi, scroll soni — oʻtkazib yuborildi (qaror tez qabul qilindi)
- [x] "Oldin" holati: kod zaxirasi `~/Desktop/xarita-koinot-zaxira-2026-11-23/`

### Y1 — Qaror: prototiplar
- [~] Prototiplar — kerak boʻlmadi, foydalanuvchi B ni tanladi
- [x] Tanlov: B (yuqorida)

### Y2 — Dizayn tizimi
- [x] Ranglar `globals.css` da CSS oʻzgaruvchilar (yorugʻ + qorongʻi), Tailwind’ga `@theme inline` orqali; liniya ranglari `lib/lines.ts`
- [x] `LineBullet`, `Avatar`, `Logo`; bekat, almashish bekati (nazorat nuqtasi), "Keyingi bekat"

### Y3 — Xarita sahifasi (eng koʻp ishlatiladi)
- [x] Tepada butun marshrut sxemasi (gorizontal), pastda har liniya vertikal bekatlar bilan; oʻrganilgan qism rangga toʻladi
- [x] Kichik mavzular — kichik bekat + "Qoʻshimcha"; nazorat nuqtasi — almashish bekati
- [x] Mobil: sxema yonga suriladi va "Keyingi bekat"ga avtomatik oʻtadi; toshish yoʻq

### Y4 — Mavzu paneli (oʻqish)
- [x] Yorugʻ panel; kichik mavzular — mini liniya; prompt matni balandligi cheklangan
- [x] Mehmon / profil egasi farqi saqlandi

### Y5 — Bosh sahifa
- [x] Hero + haqiqiy darajalardan chizilgan sxema (liniyalar chiziladi, "poyezd" yuradi), qadamlar, liniyalar, CTA

### Y6 — Qolgan sahifalar
- [x] Kabinet `(account)` guruhida: alohida sarlavha, asosiy menyusiz, animatsiyasiz panel; resurslar, kirish, 404

### Y7 — Tozalash
- [x] Koinot komponentlari, `planets.ts`, `credits.ts`, koinot CSS oʻchirildi (zaxirada bor)
- [ ] `public/space/` suratlari va videosi hali turibdi — foydalanuvchi roziligi bilan oʻchirish (OG rasm — Apollo Yer, `app/opengraph-image.jpg` — yangi uslubga almashtirish)
- [x] `CLAUDE.md` yangilandi

### Y8 — Sifat
- [x] Audit (Playwright): 1440 / 390, yorugʻ / qorongʻi, reduced-motion — konsol xatosiz, toshish yoʻq
- [x] Kontrastni oʻlchash (4-reja P8), klaviatura bilan toʻliq yurib chiqish (2026-11-24)

## 5. Jurnal
- **2026-11-23** — Reja yozildi. Keyingi qadam: **Y0 + Y1** (oʻlchash va prototiplar, keyin qaror).
- **2026-11-23** — Foydalanuvchi B ni tanladi. Y2–Y6 bajarildi: yangi dizayn tizimi, metro xarita, panel,
  bosh sahifa, alohida kabinet. Keyingi: **Y7 oxiri** (`public/space/`, OG rasm) va **Y8** kontrast/klaviatura.
- **2026-11-24** — Y8 klaviatura: 10 sahifa (aʼzo 1440/360, mehmon 360) Tab bilan yurildi — har toʻxtash koʻrinadi,
  nomli va fokus halqali; bosh sahifa sxemasidagi liniyalar oʻz fokus uslubi bilan (boshqalari xiraladi + tagiga chiziq).
  Y7 `public/space/` — foydalanuvchi roziligi kutilmoqda.
