# «Farqlar» boʻlimi rejasi

Foydalanuvchi talabi (2026-12-08). Mezonlar — `docs/farqlar-mezonlari.md`. Bu fayl faqat shu boʻlim uchun
(CLAUDE.md dagi «reja fayli yoʻq» qarori umumiy rejaga tegishli; bu reja foydalanuvchining oʻzi soʻragani).

## 1. Maqsad

Oʻquvchi oʻxshash shakllarni (zamonlar, modal feʼllar, olmoshlar, artikllar…) **qachon qaysi biri** ekanini ajrata
olsin. Bekat darslari bitta shaklni oʻrgatadi; farqlar boʻlimi ularni yonma-yon qoʻyadi: bitta vaziyat — har xil shakl —
har xil maʼno.

## 2. Roʻyxat (40 ta farq)

`after` — farq ochiladigan bekat (undagi barcha shakllar shu bekatgacha oʻrgatilgan).

### A1 (13) — faqat A1 grammatikasi

| id | Farq | after |
|---|---|---|
| a1-a-the | a / an yoki the | A1-12 |
| a1-there-it-have | There is / It is / I have got | A1-12 |
| a1-some-any | some yoki any | A1-17 |
| a1-much-many | much yoki many | A1-17 |
| a1-be-do | am / is / are yoki do / does (*I am a nurse / I work*) | A1-22 |
| a1-like-would-like | I like yoki I'd like | A1-22 |
| a1-pronouns | I / me / my / mine | A1-24 |
| a1-in-on-at | at / on / in (vaqt) | A1-27 |
| a1-simple-continuous | I play yoki I'm playing | A1-28 |
| a1-present-past | I play yoki I played | A1-31 |
| a1-was-did | was / were yoki did | A1-31 |
| a1-comparative-superlative | bigger yoki the biggest | A1-33 |
| a1-four-forms | I go / I'm going / I went / I'm going to go (foydalanuvchi misoli, A1 qismi) | A1-34 |

`can / could` alohida farq qilinmadi: bitta bekat (A1-38) ularni allaqachon yonma-yon oʻrgatadi.

### A2 (14)

| id | Farq | after |
|---|---|---|
| a2-state-verbs | I think yoki I'm thinking; doimiy yoki vaqtincha | A2-01 |
| a2-past-continuous | I walked yoki I was walking (when / while) | A2-04 |
| a2-to-ing | want to do yoki enjoy doing | A2-10 |
| a2-future | will / be going to / Present Continuous | A2-13 |
| a2-been-gone | has been yoki has gone | A2-16 |
| a2-for-since-ago | for / since / ago | A2-17 |
| a2-perfect-past | I have lost yoki I lost | A2-18 |
| a2-five-forms | I go / I'm going / I went / I was going / I've just been (foydalanuvchi misoli toʻliq) | A2-18 |
| a2-adj-adv | quick yoki quickly | A2-22 |
| a2-ed-ing | bored yoki boring | A2-23 |
| a2-must-have-to | must / mustn't / have to / don't have to | A2-25 |
| a2-should-must | should yoki must | A2-26 |
| a2-might-will | will yoki might | A2-28 |
| a2-used-to | I used to yoki I usually | A2-32 |

### B1 (13)

| id | Farq | after |
|---|---|---|
| b1-narrative | Past Simple / Past Continuous / Past Perfect | B1-03 |
| b1-perfect-continuous | I have done yoki I have been doing | B1-05 |
| b1-active-passive | They built yoki It was built | B1-07 |
| b1-future-forms | will / going to / will be doing | B1-09 |
| b1-if-1-2 | If I have yoki If I had | B1-10 |
| b1-stop-remember-try | stop doing yoki stop to do | B1-11 |
| b1-must-deduction | must (majburiyat) yoki must be (taxmin) | B1-14 |
| b1-should-have | should yoki should have | B1-15 |
| b1-used-to-be-used-to | used to / be used to / get used to | B1-16 |
| b1-although-however | although / however / despite | B1-21 |
| b1-say-tell-reported | toʻgʻri va koʻchirma gap: said / told | B1-23 |
| b1-wish-hope | I hope yoki I wish | B1-28 |
| b1-if-2-3 | If I had yoki If I had had | B1-29 |

## 3. Qadamlar

1. ✅ Mezonlar (`docs/farqlar-mezonlari.md`) va shu reja.
2. ✅ Maʼlumot turi (`src/content/differences/types.ts`), A1 / A2 / B1 fayllari, roʻyxat (`index.ts`).
3. ✅ Tekshiruvchi: `checkDifferences` + farq gaplari `checkPractice` ning daraja (bekat boʻyicha), lugʻat, uzunlik,
   takror (T1–T6) tekshiruvlariga qoʻshiladi; `validate:practice` 0 / 0.
4. ✅ Sahifalar: `/xarita/english/farqlar` (roʻyxat) va `/farqlar/<id>` (farq + test), Mashgʻulotlar kartasi, bekat
   sahifasida «Bu bekatdan keyin ochiladigan farqlar», sitemap.
5. ✅ Har farqni qoʻlda oʻqish: M1 (bitta toʻgʻri javob), M3 (holat feʼllari), M4 (tabiiy gap).

Holat (2026-12-08): 40 ta farq (A1 13, A2 14, B1 13), 322 test savoli; `validate:practice` 0 / 0. `farq` gaplari
T4 dan ozod (mezonlar §4). `'ll` bilan boshlanadigan variant oldingi soʻzga qoʻshiladi (*I'll*): tekshiruvchi va test
paneli shunday toʻldiradi.

## 4. Keyin (hozir emas)

B2 farqlari (aralash shart gap, Future Perfect, inversiya) — B2 liniyasi paydo boʻlganda; leksik farqlar (*say / tell*
dan tashqari *make / do, bring / take, look / see / watch*) — alohida soʻrov boʻlsa.
