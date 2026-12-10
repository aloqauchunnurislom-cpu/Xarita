# Darajaga moslik mezoni

## 1. Darslar (qoida misollari, misollar, testlar)

Har bir bekatning qoida misoli, misoli va test savoli (notoʻgʻri variantlari ham) shu 5 shartdan oʻtishi kerak.
Bittasidan oʻtmasa — gap almashtiriladi.

1. **Grammatika** — faqat shu bekatning mavzusi + undan oldingi bekatlar (xaritadagi `prerequisites`).
   Boshqa feʼl, zamon, olmosh turi, qisqartma boʻlmaydi.
2. **Bitta yangi narsa** — bir gapda faqat bitta yangi qoida koʻrsatiladi. Qolgan hamma narsa oʻquvchiga tanish.
3. **Soʻzlar** — A1 bekatlarida eng koʻp ishlatiladigan ~500 soʻz: oila (mother, brother), kasblar (teacher,
   student, doctor), joylar (home, school, Tashkent), oddiy sifatlar (big, small, happy, tired, hungry, cold, new, old),
   ranglar, raqamlar, narsalar (book, bag, pen, phone, car). Ismlar — Aziz, Malika, Ali… Qiyin soʻz
   (programmer, engineer, laptop, office, results, playground…) — yoʻq.
4. **Uzunlik** — A1: 3–6 soʻz, bitta gap. A2: 10 soʻzgacha. B1: 12 soʻzgacha (soʻz tartibi mashqi — 9 soʻzgacha);
   B1 da soʻzlar — A2 Key / B1 Preliminary roʻyxatlari darajasida.
5. **Tarjima** — oʻzbekcha qanday aytilsa shunday, qisqa.

### 1.1 "To be" bekati uchun aniq roʻyxat
- Bor: am / is / are; is not / are not (isn't, aren't); savol (Is he…? Are you…?) va qisqa javob (Yes, I am.);
  I, you, he, she, it, we, they.
- Yoʻq (keyingi bekatlarda): my / your / his / her… (egalik — alohida mavzu), me / him / us / them, ’s (Ali's), its / it's, I'm / he's / we're qisqartmalari
  (jadvalda eslatiladi, gaplarda yoʻq), boshqa har qanday feʼl (live, like, have, go, saw…), buyruq, a / the qoidasi
  (a teacher — tayyor ibora sifatida mumkin).

---

## 2. Mashqlar uchun daraja mezoni (suhbat, tarjima, idiomalar, yozish, tematik gaplar)

Foydalanuvchi talabi (2026-12-02): «darajalar uchun aniq mezon belgilab ol va mashqlarni shu mezon asosida shakllantir».
Bu boʻlim `src/content/conversation|translation|idioms|writing` dagi har bir inglizcha gapga qoʻllanadi. Gap besh
shartdan (2.1–2.5) oʻtmasa, almashtiriladi yoki yuqoriroq darajaga koʻchiriladi. Takrorlanmaslik qoidalari
(`docs/sifat-mezonlari.md` §1) oʻz kuchida qoladi.

### 2.0 Manbalar

| Nima uchun | Manba | Qayerda |
|---|---|---|
| Grammatika chegarasi | Destination A1 / A2, Murphy *Essential* va *English Grammar in Use*, Eastwood, Swan — 65 mavzuli qiyosiy jadval | `manba/daraja` |
| Grammatika chegarasi | British Council / EAQUALS *Core Inventory for General English* (2011), CEFR *Companion Volume* (2020) | `manba/tashqi/` |
| Grammatika tartibi | xarita bekatlari (`data/xarita_topics.json`) va `LEVEL_RULES` (`src/content/lessons/check.ts`) | loyiha |
| Lugʻat: A1 | Cambridge *Pre A1 Starters* + *A1 Movers* soʻz roʻyxati (2018) + kattalar uchun A1 soʻzlari (`ADULT_A1`) | `manba/tashqi/yle-wordlists-2018.pdf`, `src/content/practice/vocab.ts` |
| Lugʻat: A2 | Cambridge *A2 Flyers* + *A2 Key Vocabulary List* (2025) | `manba/tashqi/` |
| Lugʻat: B1 | Cambridge *B1 Preliminary Vocabulary List* (2025) | `manba/tashqi/b1-preliminary-vocabulary.pdf` |
| Oʻzbek oʻquvchilari xatolari | uz-frequent-errors, uz-interference, uz-interlanguage, Avilova (2019) | `manba/tashqi/` |

Roʻyxatlar mualliflik huquqi bilan himoyalangan: git'ga kirmaydi, faqat soʻzlar
`manba/tashqi/wordlists.json` ga ajratib olinadi (`python3 -I scripts/build-wordlists.py`).

### 2.1 Grammatika

| Daraja | Bor (shu va oldingi darajalar) | Yoʻq (keyingi daraja) |
|---|---|---|
| **A1** | to be; there is / are; this / that; egalik (my, ’s, mine); have got; buyruq, Let's; can; would like; some / any, much / many; chastota ravishlari; Present Simple; Present Continuous; was / were; Past Simple (A1 notoʻgʻri feʼllari); could (oʻtmishdagi qobiliyat); qiyosiy va orttirma daraja; be going to; like + -ing; and, but, or, so, because | ergash gap (*when I…, before he…, if…, who / which / that…*); will; Present Perfect; Past Continuous; must / should / have to; passiv; phrasal verb (*look after*) |
| **A2** | + Past Continuous; will; Present Perfect (ever, just, already, yet, for / since); have to, must, should; may / might; used to; 0- va 1-shart gap; when / before / after / while / until gaplari; who / which / that / where (aniqlovchi ergash gap); to + infinitive, -ing; oddiy phrasal verb | Past Perfect; Present Perfect Continuous; passivning murakkab shakllari; 2- va 3-shart gap; koʻchirma gap; wish; modal + have V3 |
| **B1** | + Present Perfect Continuous; Past Perfect; passiv (oddiy va modal); 2- va 3-shart gap; koʻchirma gap va savol; wish; modal + have V3 (deduksiya, afsus); be / get used to; indirect questions; although / however; such … that; have something done | Future Perfect; Past Perfect Continuous; aralash shart gap; inversiya; participle clause |
| **B2** | + Future Perfect (Continuous); Past Perfect Continuous; aralash shart gaplar; inversiya (*Never have I…*); participle clause; murakkab passiv (*is said to*); cleft gap (*What I need is…*) | C1 uslubiy vositalari |

**A1 suhbat boʻlimlari bekat tartibida** (bitta yangi narsa — 1-boʻlim, 2-shart): Present Simple boʻlimi faqat A1-27
gacha oʻrgatilgan grammatikani ishlatadi (oʻtgan zamon, qiyoslash, going to yoʻq); Present Continuous boʻlimi A1-28
gacha; Past Simple boʻlimi A1-33 gacha; be going to boʻlimi — butun A1.

Tekshiruv: `level` (darajadan yuqori shakl), `section` (A1 boʻlimidan keyingi bekat shakli), `clause` (A1 dagi ergash gap).

### 2.2 Lugʻat

- Har bir soʻz (asosiy shakli: *walked → walk*, *children → child*, *bigger → big*) shu daraja roʻyxatida boʻladi:
  - **A1** = Starters + Movers + `ADULT_A1` (ish, shahar, ovqat, vaqt, oila: *job, office, nurse, bank, ticket…*) + A1 darslarida ishlatilgan soʻzlar (~1 100 soʻz);
  - **A2** = A1 + Flyers + A2 Key + A2 darslari (~2 300 soʻz);
  - **B1** = A2 + B1 Preliminary + B1 darslari (~3 500 soʻz);
  - **B2** — roʻyxat yoʻq (English Vocabulary Profile bepul emas): B1 roʻyxatidan tashqari soʻzlar qoʻlda tekshiriladi, faqat keng tarqalgan (*crucial, consequence, reluctant*), tor sohaviy yoki kitobiy soʻzlar yoʻq.
- Istisnolar: ismlar va joy nomlari (*Dilnoza, Chorsu, Nukus*), oʻzbek hayotiga oid soʻzlar (`LOCAL`: *plov, somsa,
  sumalak, Navruz, mahalla, lyceum, wedding*), idioma misolida idiomaning oʻz soʻzlari.
- Roʻyxatda yoʻq soʻz kerak boʻlsa — gap yuqori darajaga koʻchiriladi yoki soʻz oddiyrogʻiga almashtiriladi
  (*kettle → water*, *fluently → well*, *narrow → small*). Bir soʻz uchun istisno qilinmaydi.

Tekshiruv: `vocab`.

### 2.3 Gap tuzilishi va uzunligi

| | A1 | A2 | B1 | B2 |
|---|---|---|---|---|
| Tarjima gapi (soʻz, §5) | 2–8 | 3–12 | 4–16 | 6–22 |
| Suhbat savoli (soʻz) | ≤ 9 | ≤ 12 | ≤ 16 | ≤ 22 |
| Suhbat javobi (soʻz) | ≤ 12, ≤ 2 gap | ≤ 18 | ≤ 26 | ≤ 36 |
| Gap tuzilishi | sodda gap yoki and / but / or / so / because bilan ikki sodda gap | + bitta ergash gap (when, before, if, who…) | + ikki ergash gap, sabab va natija | + murakkab, fikr va dalil |
| Yozish namunasi (soʻz) | 25–55 | 40–90 | 80–140 | 140–200 |
| Yodlash gapi (soʻz, §4) | ≤ 9 | ≤ 13 | ≤ 18 | — |

Tekshiruv: `length`, `clause`.

### 2.4 Mavzu va nutq vazifalari (CEFR / Core Inventory)

- **A1** — oʻzi va oilasi, uy, kundalik ish, ovqat, xarid, shahar, ob-havo, boʻsh vaqt. Vazifalar: tanishtirish,
  odat va hozirgi ish haqida aytish, oddiy savol berish, nima yoqishini aytish, oʻtgan kun haqida qisqa gapirish, reja.
- **A2** — sayohat, sogʻliq, ish va oʻqish, oʻtgan voqealar, tajriba, rejalar, odam va joyni tasvirlash. Vazifalar:
  taklif, iltimos, maslahat, solishtirish, sabab aytish, oddiy hikoya.
- **B1** — fikr va his-tuygʻu, muammo va yechim, yangiliklar, ommaviy axborot, madaniyat. Vazifalar: fikr bildirish
  va asoslash, rozi / norozi boʻlish, taxmin, afsus, eshitganini yetkazish.
- **B2** — mavhum mavzular (texnologiya, taʼlim, jamiyat, atrof-muhit). Vazifalar: bahslashish, ikki tomonni
  solishtirish, faraz, rasmiy va norasmiy uslub.

### 2.5 Mashq turi boʻyicha

- **Suhbat:** savol oʻquvchi oʻzi javob bera oladigan savol; javob — shu darajadagi tabiiy, maʼlumotli javob (2.3
  uzunlikda). A1 javobi oʻquvchi yod olib aytadigan namuna boʻladi, shuning uchun eng qisqa va eng toza.
- **Tarjima oʻzbekcha → inglizcha:** oʻquvchi gapni oʻzi tuzadi, shuning uchun hamma soʻz shu darajada (2.2) va
  oʻzbekchasi bitta maʼnoli; ikki-uch toʻgʻri variant qabul qilinadi.
- **Tarjima inglizcha → oʻzbekcha:** oʻqib tushunish, lekin baribir shu daraja roʻyxatidagi soʻzlar.
- **Idiomalar:** `sifat-mezonlari.md` I2 (A1 — qotib qolgan kundalik iboralar). Misol gap 2.1–2.3 ga boʻysunadi,
  idiomaning oʻzidan boshqa soʻzlar darajada.
- **Yozish:** har gap 2.1–2.3 dan oʻtadi; hajm 2.3 jadvalida.

### 2.6 Tekshiruv

`npm run validate:practice` — natija **0 xato · 0 ogohlantirish**. Har ogohlantirish oʻqiladi: gap almashtiriladi
yoki yuqoriroq darajaga koʻchiriladi; mezonni yumshatish uchun roʻyxatga soʻz qoʻshilmaydi (faqat `ADULT_A1` /
`LOCAL` ga, agar soʻz haqiqatan A1 darsliklarida boʻlsa yoki oʻzbek hayotining nomi boʻlsa).

---

## 3. Oʻqish matnlari (`src/content/reading/texts/`)

Foydalanuvchi talabi (2026-12-04): «matnlar qisqa va darajalarga mos emas». Har bir matn xaritadagi bitta bekatdan
keyin oʻqiladi (`after`) va shu bekat turgan liniya meʼyoriga boʻysunadi. Hajmlar Cambridge (A2 Key, B1 Preliminary)
va British Council LearnEnglish darajali matnlariga qarab olingan.

| | A1 · 1-qism | A1 · 2-qism | A2 | B1 |
|---|---|---|---|---|
| Hajm (soʻz) | 120–200 | 200–300 | 300–450 | 450–650 |
| Gapning oʻrtacha uzunligi (soʻz) | ≤ 9 | ≤ 11 | ≤ 14 | ≤ 18 |
| Eng uzun gap (soʻz) | ≤ 19 | ≤ 24 | ≤ 30 | ≤ 39 |
| Savollar | ≥ 6 | ≥ 7 | ≥ 8 | ≥ 9 |
| Daraja ustidagi soʻzlar | ≤ 6 | ≤ 8 | ≤ 12 | ≤ 15 |

1. **Grammatika** — faqat `after` bekatigacha oʻrganilganlar (`LEVEL_RULES`); savol va variantlar ham shunga kiradi.
2. **Lugʻat** — daraja roʻyxatidan (2.2) tashqaridagi har bir soʻz lugʻatda tarjimasi bilan turadi; lugʻatdagi har
   bir soʻz matnda bor. Ismlar va joy nomlari hisobga kirmaydi.
3. **Savollar** — asosiy fikr (A2 dan), tafsilot, matndagi soʻz yoki iboraning maʼnosi va True / False / Not given
   (variantlar shu tartibda turadi, aralashtirilmaydi). Har savol izohi matndan iqtibos keltiradi; notoʻgʻri
   variantlar ham matndagi soʻzlardan tuziladi, lekin matnga zid.
4. **Mazmun** — har matnda oʻz qahramonlari (ism takrorlanmaydi), hikoya mantiqan toʻgʻri; Oʻzbekiston haqidagi
   maʼlumotlar tekshirilgan (sana, oʻlcham, joy).
5. **Tarjima** — abzatsma-abzats, tabiiy adabiy oʻzbek tilida, soʻzma-soʻz emas.

Tekshiruv: `npm run validate:lessons` (`checkReading`) — natija **0 xato · 0 ogohlantirish**.

### 3.1 Hikoyalar (qoʻshimcha oʻqish, `texts/stories-*.ts`)

Foydalanuvchi talabi (2026-12-10): «koʻproq input uchun uzunroq hikoyalar, 4 ta gap emas, 30+ gap; idiomalar va lugʻat tarjimasi
yonida alohida tursin». Hikoya `kind: "story"`, 3-boʻlim qoidalari saqlanadi, meʼyorlari boshqa (`STORY_NORMS`):

| | A1 | A2 | B1 |
|---|---|---|---|
| Gaplar soni | ≥ 30 | ≥ 30 | ≥ 30 |
| Hajm (soʻz) | 280–600 | 450–800 | 600–1000 |
| Iboralar | ≥ 10 | ≥ 12 | ≥ 14 |
| Savollar | ≥ 8 | ≥ 8 | ≥ 8 |
| Daraja ustidagi soʻzlar (hammasi tarjimada) | ≤ 25 | ≤ 32 | ≤ 40 |

- **Haqiqiy hikoya** — qahramon, muammo, kutilmagan burilish va yakun bor; dialog koʻp.
- **Iboralar** matnda `[ ]` bilan belgilanadi va `idioms` roʻyxatida xuddi shu tartibda lugʻat shaklida turadi (belgi soni = ibora
  soni, tekshiruvchi sanaydi). Faqat jonli, koʻp ishlatiladigan iboralar.

## 4. Mavzu daftaridagi yodlash gaplari (`src/content/themes/`)

Foydalanuvchi talabi (2026-12-04): «yodlaydigan gaplar ham, tematik gaplar ham ala-chalkash». Har mavzuda 50 gap:

1. **Vaziyatlar** — 5 guruh × 10 gap, har guruhning oʻzbekcha sarlavhasi bor (masalan «Ertalab», «Ojiz tomonlarim»).
   Oxirgi guruh — suhbat uchun savollar va javob iboralari. Bir guruhdagi gaplar bir-biriga zid emas; tanlov
   tabiiy boʻlgan joyda (maktab / talaba / bitiruvchi) guruhga izoh yoziladi.
2. **Oddiydan murakkabga** — guruh ichida A1 → A2 → B1. Har gapning darajasi (`level`) soʻzlari (2.2) va
   grammatikasi (2.1) boʻyicha qoʻyiladi va `validate:practice` da tekshiriladi; uzunligi 2.3 jadvalida.
3. **Shaxsiy qism** — oʻquvchi oʻziga moslab almashtiradigan soʻz `[ ]` ichida, inglizchada ham, oʻzbekchada ham
   (sahifada nuqtali chiziq bilan koʻrinadi).
4. **Takror va qolip yoʻq** — gap mavzuning matni, suhbati, yozma namunasi va soʻz misollarini, boshqa mavzularni,
   darslarni va mashqlarni takrorlamaydi (`sifat-mezonlari.md` T1–T6); bir guruhda ikki gap bir xil uch soʻz bilan
   boshlanmaydi. Maqol va idiomalar bu yerga emas, idiomalar boʻlimiga kiradi.
5. **Tarjima** — inglizcha gapning oʻzbekcha tabiiy aytilishi, maʼnosi bir xil.

Tekshiruv: `npm run validate:lessons` (`checkThemes`: tuzilma, tartib, `[ ]`) va `npm run validate:practice`
(daraja, uzunlik, takror) — ikkalasi ham **0 xato · 0 ogohlantirish**.

## 5. Tarjima mashqlari (`src/content/translation/`)

Foydalanuvchi talabi (2026-12-10): «gaplar juda tartibsiz va murakkab… mavzu asosida qil, eng kamida 20 tadan, meʼyoridan
ortiq qiyin qilib yuborma».

1. **Mavzu** — A1–B1 da xaritadagi har bir grammatika bekatiga bitta mavzu (xarita tartibida); B2 da liniya yoʻq, oltita
   yirik mavzu. Sarlavha xaritadan olinadi.
2. **Son** — har mavzuda **≥ 20** oʻzbekcha → inglizcha va **≥ 20** inglizcha → oʻzbekcha gap.
3. **Grammatika** — faqat shu bekat va undan oldingilar. A1 da xaritadan tushgan shakllar (Past Simple, Present Continuous,
   going to, have got, qiyosiy daraja) **yoʻq**; A2 dan boshlab ular maʼlum hisoblanadi.
4. **Uzunlik** (inglizchasi, soʻz) — A1 **2–8**, A2 **3–12**, B1 **4–16**, B2 **6–22**. Mavzuning boshida qisqa, oxirida uzunroq.
5. **Lugʻat** — daraja roʻyxati (2.2). Qiyinlik grammatikada boʻlsin, notanish soʻzda emas.
6. **Bir maʼnolilik** — oʻzbekcha gapdan inglizchasi aniq chiqsin; tabiiy variantlarning hammasi qabul qilinadi
   (*photo / picture*, *flat / apartment*, qisqartmalar, «u» → *he* yoki *she*). *like / love*, *little / younger brother*,
   *mum / mother* kabi yaqin soʻzlarni tekshiruvchi oʻzi tenglashtiradi (`PracticePanels.tsx`: `sameAnswer`).
7. **Takror** — bir gap ikki mavzuda turmaydi; bir mavzuda bir qolip A1 da 5, A2 da 4, B1 va B2 da 3 martadan koʻp emas; dars
   gaplari koʻchirilmaydi. Bitta shaklni mashq qilish mayda soʻzlarni oʻzi takrorlaydi, shuning uchun T2–T4 bu yerda yumshoqroq.
8. **Oʻzbekchasi** — tabiiy, soʻzma-soʻz emas; qavs ichida izoh yozilmaydi.

Tekshiruv: `npm run validate:practice` — **0 xato · 0 ogohlantirish**.
