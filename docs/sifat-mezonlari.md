# Sifat mezonlari: suhbat, idiomalar, tarjima mashqlari

Foydalanuvchi talabi (2026-12-01): suhbat gaplari, idiomalar va tarjima gaplari darajaga mos boʻlsin va **hech biri
takrorlanmasin**. Bitta shablonni oʻzgartirib qayta yozish ham takror hisoblanadi: *I go to school* va *Singlim maktabga
boradi* — ikki xil gap emas, bitta shablon.

Fayllar:
- `src/content/conversation/english.ts` — suhbat: savol + javob, A1–B2 da 100 tadan, zamon boʻyicha saralangan.
- `src/content/idioms/english.ts` — idiomalar: A1–B2 da 25 tadan, maʼnosi, qayerda va qanday ishlatilishi, misol.
- `src/content/translation/english.ts` — tarjima: A1–B2 da 200 tadan (150 oʻzbekcha → inglizcha, 50 inglizcha → oʻzbekcha).
- `src/content/writing/english.ts` — yozish namunalari (2026-12-02): A1–B2 da 20 tadan; topshiriq (oʻzbekcha + inglizcha),
  namuna matn va paragrafma-paragraf tarjimasi, foydali iboralar, tekshirish roʻyxati.
- Tekshiruvchi: `npm run validate:practice` (`src/content/practice/check.ts`). Natija **0 xato · 0 ogohlantirish** boʻlishi shart.

Manbalar (`ingliz tili/`, git-ignored, matn koʻchirilmaydi, faqat mavzu, vaziyat va tuzilma olinadi):
- *500 Grammar Based Conversation Questions* (L. Pitts): zamon va qurilma boʻyicha savollar.
- *English Conversation Book* (30 ta vaziyat), *Practice Makes Perfect: English Conversation* (J. Yates): suhbat
  vazifalari (tanishish, fikr bildirish, iltimos, rejalashtirish, hikoya qilish).
- *101 Conversations in Simple English* (O. Richards), *500 Real English Phrases*, *650 English Phrases for Everyday Speaking*:
  jonli soʻzlashuv iboralari.
- *Essential Idioms in English* (R. Dixson: Elementary / Intermediate / Advanced boʻlimlari), *Idioms for IELTS Speaking*,
  *English Vocabulary Idioms*, *Cambridge International Dictionary of Idioms*: idiomalar va ularning darajasi.
- `docs/daraja-mezoni.md` va saytning grammatika tartibi (`data/xarita_topics.json`): qaysi daraja qaysi grammatikani biladi.

## 1. Takrorlanmaslik (eng muhim)

| # | Mezon | Tekshiruv |
|---|---|---|
| T1 | Aynan bir xil gap uch faylning hech birida, hech bir darajada ikki marta uchramaydi (inglizcha ham, oʻzbekcha ham). | xato |
| T2 | Ikki gapning soʻzlari 80 % mos kelsa yoki 60 % mos kelib, kamida bitta mazmunli soʻz umumiy boʻlsa — takror. Oʻzbekcha gaplar ham (soʻz oʻzagi boʻyicha, 70 %). | xato |
| T3 | **Shablon (mazmun):** ikki gap kamida 2 ta mazmunli soʻzni (lemma: *goes / went / go* — bitta soʻz) boʻlishsa, bu qisqaroq gapning 67 % i boʻlsa va barcha soʻzlarning 45 % i umumiy boʻlsa — bitta qolip (*I go to school* / *My sister goes to school*). Vaqt soʻzlari (*yesterday, last night*) hisobga olinmaydi. | xato |
| T3b | **Shablon (skelet):** bir daraja va bir faylda ikki gapning skeleti bir xil boʻlmasin. Skelet = yordamchi soʻzlar tartibi, mazmunli soʻzlar `_` (*This museum is very old* → `this _ is very _`). | ogohlantirish |
| T4 | Bir darajada bir xil uch soʻzli boshlanish (*I want to…*, *Do you like…*) 3 martadan koʻp boʻlmasin. | ogohlantirish |
| T5 | Bir xil toʻrt soʻzli birikma (*go to the shop*) butun toʻplamda 2 martadan koʻp kelmasin (yordamchi soʻzlardan iborat birikmalar hisobga olinmaydi). | ogohlantirish |
| T6 | Yangi gaplar xarita darslaridagi misol, test va mashq gaplarini takrorlamaydi (T1–T2 shu gaplarga ham qoʻllanadi). | xato |
| T7 | Suhbatda bir xil savol ikki darajada ham boʻlmasin; javoblar ham bir-biridan farq qiladi. | xato |

Yozishda qoʻllanadigan usullar: har gap boshqa vaziyatdan (oila, ish, oʻqish, bozor, sayohat, sogʻliq, texnika, sport,
ob-havo, bayram, oshxona, transport…), boshqa egadan (men, singlim, qoʻshni, shifokor, jamoa…), boshqa gap turidan
(darak, inkor, soʻroq, undov, ergash gapli), boshqa uzunlikdan.

## 2. Daraja mosligi

| Daraja | Grammatika | Soʻz | Uzunlik (tarjima) |
|---|---|---|---|
| A1 | to be, Present Simple, Present Continuous, there is, have got, can, Past Simple, going to, qiyoslash | eng koʻp ishlatiladigan 1000 soʻz | 3–12 soʻz |
| A2 | + Past Continuous, will, Present Perfect, must / should / have to, may / might, used to, 1-shart gap | A2 Key roʻyxati | 4–15 soʻz |
| B1 | + Present Perfect Continuous, Past Perfect, passiv, 2- va 3-shart gap, koʻchirma gap, wish, relative clause | B1 Preliminary roʻyxati | 6–18 soʻz |
| B2 | + Future Perfect, Past Perfect Continuous, aralash shart gaplar, inversiya, modal + have V3, participle clause | B2 First darajasidagi soʻzlar | 8–26 soʻz |

- Tekshiruvchi A1, A2 va B1 gaplarini darslarning grammatika qoidalari (`LEVEL_RULES`) bilan solishtiradi: yuqori daraja
  grammatikasi topilsa — ogohlantirish. Har ogohlantirish oʻqiladi va gap tuzatiladi.
- Uzunlik chegarasidan chiqish — ogohlantirish.

## 3. Suhbat (savol + javob)

- S1. Har juftlikda savol va javob inglizcha + oʻzbekcha tarjimasi bilan.
- S2. Har juftlik bitta zamonga tegishli va oʻsha boʻlimda turadi; savol yoki javobda shu zamon shakli albatta bor
  (tekshiruvchi zamon belgisini qidiradi — xato).
- S3. Javob savolga mos va tabiiy: haqiqiy odam shunday javob beradi (*Yes, I do.* emas — toʻliq, maʼlumotli javob).
- S4. Javob 1–2 gap, A1 da qisqa, B2 da fikr va sababli.
- S5. Savollar suhbatni davom ettirishga yaraydi: oʻquvchi oʻz javobini aytishi mumkin.

## 4. Idiomalar

- I1. Har idioma: ibora, oʻzbekcha maʼnosi, **qayerda va qanday ishlatiladi** (vaziyat, rasmiy / norasmiy), misol
  gap va uning tarjimasi; oʻxshash oʻzbek iborasi boʻlsa — u ham.
- I2. Daraja: A1 — kundalik qotib qolgan iboralar (*Never mind*, *Take care*), A2 — oddiy obrazli iboralar (*piece of
  cake*), B1 — keng tarqalgan idiomalar (*spill the beans*), B2 — murakkab yoki rasmiyroq idiomalar (*a double-edged sword*).
- I3. Eskirgan yoki kam ishlatiladigan iboralar yoʻq (*raining cats and dogs* kabi).
- I4. Idioma toʻplam ichida takrorlanmaydi; misol gaplar T1–T3 ga boʻysunadi.

## 5. Tarjima

- R1. Har darajada 150 ta oʻzbekcha → inglizcha va 50 ta inglizcha → oʻzbekcha.
- R2. Oʻzbekcha → inglizcha: bir nechta toʻgʻri variant beriladi (soʻz tartibi, sinonim); qisqartmalar (*isn't*),
  *mum / mother*, Britaniya / Amerika yozuvi tekshiruvda tenglashtiriladi.
- R3. Inglizcha → oʻzbekcha: namuna tarjima beriladi, oʻquvchi oʻzini oʻzi tekshiradi.
- R4. Oʻzbekcha gaplar tabiiy adabiy tilda, `oʻ`, `gʻ` (U+02BB) va `ʼ` (U+02BC) bilan.
- R5. Gap maʼnosi aniq: kontekstsiz ham bitta tarjima kutiladi (ikki maʼnoli soʻzlar izoh bilan).

## 5a. Yozish namunalari

- Y1. Turlari Cambridge A2 Key (qisqa xabar, hikoya), B1 Preliminary (e-mail, maqola, hikoya), B2 First (esse, maqola,
  sharh, hisobot, xat, taklifnoma) va darsliklarning writing sahifalariga tayanadi; imtihon formatiga bogʻlanmagan.
- Y2. Hajm: A1 25–55, A2 40–90, B1 80–140, B2 140–200 soʻz (tekshiruvchi sanaydi).
- Y3. Har gap alohida T1, T2, T3 va T6 tekshiruvidan oʻtadi (butun toʻplam va darslar bilan). Faqat qotib qolgan xat
  formulalari (*Dear Sir or Madam*, *I look forward to hearing from you*, *Yours faithfully*) takrorlanishi mumkin.
- Y4. A1–B1 namunalarida darajadan yuqori grammatika yoʻq (LEVEL_RULES); har paragrafning tarjimasi bor.

## 6. Saytda

`/xarita/english/mashgulotlar` — «Mashgʻulotlar» boʻlimi (asosiy menyuda): Suhbat (`/suhbat`), Idiomalar (`/idiomalar`),
Yozish (`/yozish`: topshiriqlar ochiq, namuna profil bilan),
Tarjima mashqlari (`/tarjima`), Oʻqish, Tematik mavzular, Notoʻgʻri feʼllar. Suhbat va idiomalar roʻyxati hammaga ochiq,
mashq rejimi va tarjima trenajyori profil bilan (MemberGate). Hech narsa saqlanmaydi va yuborilmaydi.

## 7. Tekshiruv tartibi

1. Fayllar yozilgach `npm run validate:practice` — barcha xato va ogohlantirishlar tuzatiladi.
2. Shablon roʻyxati (T3, T4, T5) qoʻlda oʻqiladi: oʻxshash gaplar qayta yoziladi, sonlar oʻzgarmaydi.
3. `npm run validate:lessons` ham 0 / 0 da qoladi.
4. `npm run lint`, sahifalar 380 va 1280 px da, yorugʻ / qorongʻi rejimda koʻriladi.
