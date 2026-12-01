# XARITA — yagona reja

> **2026-12-01.** Foydalanuvchi: «Xaritamiz ichidagi manbalar, testlar, misollar ustida jiddiy tekshiruv olib bor. Avval
> grammatika, conversation va bilim testlariga oid manbalarni yuklab olib tahlil qil, keyin xaritani reja asosida toʻliq
> tahlil qil; avvalgi barcha rejalarni oʻchir va yagona reja qoldir… Qaysi misol oʻrniga qaysi misolni qoʻymoqchisan —
> avval hujjatlashtir, keyin amalga oshir. Men aytmagan jihatlarni ham oʻzing hisobga ol.»
> Keyin: «Saytdagi, ishlab turgan eng soʻnggi holatni tekshir — hammasi GitHub’da bor.»
>
> Tekshiruv **GitHub `main` (`f6cf670`) holati** boʻyicha — sayt aynan shu versiyada ishlaydi.
> Bu loyihadagi **yagona reja**. Oldingi rejalar (`docs/umumiy-reja.md`, `docs/dizayn-reja.md`) oʻchirildi; ularning ochiq
> bandlari §7 ga, doimiy qoidalari §1 ga koʻchirildi (eski matn: `git show f6cf670:docs/dizayn-reja.md`).

**Belgilar:** `[+]` bajarildi · `[~]` qisman · `[ ]` hali yoʻq · `[?]` foydalanuvchi qarori kerak.

---

## 0. Qayerdan davom etish

1. §5 dagi **birinchi `[ ]`** bandni toping — ish oʻsha yerdan davom etadi.
2. Band tugagach: `[ ]` → `[+]` va §8 jurnalga bir qator.
3. Har blokdan (B1, B2, …) keyin commit + push (bu reja uchun push oldindan ruxsat etilgan). Token tugashiga yaqin — albatta push.
4. Tekshirish doim GitHub `origin/main` holati boʻyicha; mahalliy, commit qilinmagan fayllar saytda yoʻq (§6, Q5).
5. Faqat §4 dagi roʻyxatni bajaring. Yangi oʻzgarish kerak boʻlsa — avval §4 ga yozing, keyin qiling.

---

## 1. Doimiy qoidalar (eski rejalardan)

- `data/xarita_topics.json` mazmuni foydalanuvchidan soʻramasdan oʻzgartirilmaydi — muammolar §6 ga yoziladi.
- Dars mazmuni — `docs/daraja-mezoni.md`: shu bekat va oldingi bekatlar grammatikasi, A1 soʻzlari, 3–6 soʻz, qisqa tarjima.
  Notoʻgʻri variantlar (distraktorlar) va gapirish savollari ham shu mezonga tushadi.
- Uslub — **metro / marshrut sxemasi** (koinot yoʻq). UI matni faqat `src/i18n/uz.ts` da; oʻzbekcha `oʻ gʻ` — U+02BB, tutuq `ʼ` — U+02BC.
- Kitob, unit, sahifa havolalari saytda koʻrsatilmaydi (manbalar faqat ichki hujjatlarda).
- `npm run build` ishga tushirilmaydi (foydalanuvchi `npm run dev` ishlatadi). Tekshiruv: `npx tsc --noEmit`, `npm run lint`,
  `npm run validate:map`, `npm run validate:lessons`.
- Harakat faqat `prefers-reduced-motion: no-preference` ichida; hamma narsa 360px telefonda va klaviatura bilan ishlaydi.
- `design-audit/`, `x-.png`, `manba/tashqi/` — commit’ga kirmaydi.

### 1.1 Ranglar (oʻlchangan kontrast; rang oʻzgarsa qayta oʻlchash)

Talab: matn ≥ 4.5, liniya va fon ≥ 3. ink-2 / paper 8.0 | 10.5; ink-3 / card-2 (eng och matn) 4.8 | 5.8; ok / ok-soft 4.7 | 6.5.

| Liniya | Yorugʻ (fon / yozuv) | Qorongʻi (fon / yozuv) |
|---|---|---|
| l0 qizil | #D52B1E / oq (5.0) | #EF5A4C / qora (5.5) |
| l1 oltin | #C77700 / qora (5.1) | #F2B600 / qora (10.2) |
| l2 yashil | #0B7A3A / oq (5.4) | #2FB26A / qora (6.8) |
| l3 koʻk | #1565C0 / oq (5.8) | #4C9BF0 / qora (6.4) |
| l4 binafsha | #7B3FA0 / oq (6.9) | #B57BE0 / qora (6.1) |
| l5 feruza | #007B86 / oq (5.0) | #1FB3BF / qora (7.3) |

### 1.2 Metro sxemasi tamoyillari (Beck, Vignelli, Birman)

Faqat 0° / 45° / 90°; nom liniyaga tegmaydi; rang — faqat liniyalarga; almashish bekati — qora halqa; terminal — tayoqcha;
abstraksiya yaxshi, lekin oʻqiluvchanlik birinchi. Bosh sahifadagi "bitta poyezd sayohati" saqlanadi.

---

## 2. Manbalar — yuklab olindi va tahlil qilindi

Nusxalar: `manba/tashqi/` (git’ga kirmaydi — mualliflik huquqi; qayta yuklash uchun havolalar quyida).

| # | Manba | Nima uchun kerak | Fayl |
|---|---|---|---|
| M1 | Council of Europe — [CEFR Companion Volume (2020)](https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4) | A1/A2 suhbat, axborot almashish, grammatik aniqlik deskriptorlari | `cefr-cv-2020.pdf` |
| M2 | British Council / EAQUALS — [Core Inventory for General English (2011)](https://www.eaquals.org/resources/the-core-inventory-for-general-english/) + plakatlar (2018) | A1/A2 grammatika, funksiyalar, mavzular | `core-inventory-2011.pdf`, `core-posters-2018.pdf` |
| M3 | Council of Europe / ALTE — [Manual for Language Test Development and Examining (2011)](https://rm.coe.int/manual-for-language-test-development-and-examining-for-use-with-the-ce/1680667a2b), IV ilova | test savolini yozish boʻyicha maslahatlar | `alte-manual-2011.pdf` |
| M4 | Haladyna & Downing (1989) taksonomiyasi — [Penn State qisqa roʻyxati](https://www.schreyerinstitute.psu.edu/pdf/Multiple_Choice_Item_Writing_Rules.pdf); Haladyna, Downing, Rodriguez (2002), *Applied Measurement in Education* 15(3) | koʻp variantli savol qoidalari | `psu-mc-rules.pdf` |
| M5 | Cambridge — [A2 Key handbook (2020)](https://www.cambridgeenglish.org/images/504505-a2-key-handbook-2020.pdf), Speaking | suhbat savollari formati | `a2-key-handbook-2020.pdf` |
| M6 | Cambridge — [A2 Key vocabulary list (2020)](https://www.cambridgeenglish.org/images/506886-a2-key-2020-vocabulary-list.pdf); [Starters / Movers / Flyers wordlists (2018)](https://www.cambridgeenglish.org/pl/Images/149681-yle-flyers-word-list.pdf) | soʻzlar darajasi | `a2-key-vocabulary-2020.pdf`, `yle-wordlists-2018.pdf` |
| M7 | Oʻzbek oʻquvchilari xatolari: Avilova ([journal.fledu.uz](https://journal.fledu.uz/wp-content/uploads/sites/3/2019/04/article-1652-8516.pdf)); cyberleninka.ru’dagi 4 maqola ([1](https://cyberleninka.ru/article/n/interference-in-english-and-uzbek-languages-and-its-elimination), [2](https://cyberleninka.ru/article/n/interlanguage-analysis-a-study-of-uzbek-student-learning-english-as-a-foreign-language), [3](https://cyberleninka.ru/article/n/teaching-grammar-in-efl-context-the-importance-of-analyzing-the-frequent-errors), [4](https://cyberleninka.ru/article/n/overcoming-different-types-of-language-interference-in-teaching-english-in-uzbek-classes)) | ona tili taʼsiridagi xatolar | `uz-*.pdf`, `uz-*.txt` |
| M8 | Yuklanmadi, maʼlumot uchun: Rodriguez (2005) — "3 variant optimal"; Dunlosky va b. (2013) — oʻzini sinash va oraliq takrorlash eng samarali usullar | test va takrorlash dizayni | — |

### 2.1 Grammatika: Core Inventory A1 roʻyxati ↔ xaritaning A1 qismi

| Core Inventory A1 | Bekat | | Core Inventory A1 | Bekat |
|---|---|---|---|---|
| To be (savol, inkor bilan) | A1-01 | | Present simple | A1-18…A1-23 |
| There is / are | A1-09 | | Present continuous | A1-28 |
| Possessive adjectives / 's | A1-05, A1-07 | | Past simple of to be | A1-29 |
| Demonstratives | A1-06 | | Past simple | A1-30, A1-31 |
| Prepositions of place / time | A1-10, A1-27 | | Going to | A1-34 |
| Imperatives (+/-) | A1-13 | | Comparatives, superlatives | A1-32, A1-33 |
| Adverbs of frequency | A1-20 | | Verb + ing: like / hate / love | A1-35 |
| How much / how many, uncountables | A1-15, A1-17 | | and, but, because | A1-25, A1-26 |
| can / can't | A1-14 | | Pronouns, questions | A1-01, A1-24, A1-22, A1-23 |
| **I'd like** | — **yoʻq** | | **could / couldn't** | — **yoʻq** |
| Funksiya: **yoʻl soʻrash** (directions) | — **yoʻq** | | Funksiya: **narx** (prices) | A1-17 da qisman |

Xulosa: xaritaning A1 qismi Core Inventory A1 ni deyarli toʻliq qoplaydi (+ some/any, have got, mine/yours, it — ortiqcha
emas, A1–A2 chegarasida). Yetishmaydi: *I'd like*, *could*, yoʻl soʻrash. Xarita tuzilishi — foydalanuvchi qarori (§6 Q2);
hozircha *I'd like* va narx soʻrash darslarga eslatma sifatida qoʻshiladi (D16-1, D17-1, D35-1).

### 2.2 Suhbat (M1, M5)

- **CEFR A1, Conversation:** oddiy, oldindan maʼlum mavzuda (oʻz yurti, oila, maktab) suhbat; tanishtirish, salomlashish,
  xayrlashish; "Yes / No / Excuse me / Please / Thank you / Sorry".
- **CEFR A1, Information exchange:** oʻzi va boshqalar haqida savol-javob (qayerda yashaydi, kimni biladi, nimasi bor); vaqt
  (*next week, last Friday, in November, 3 o'clock*), son, narx, rang, sana, yosh.
- **CEFR A2:** kundalik oddiy almashuvlar; ish va boʻsh vaqt haqida savol-javob; yoʻl soʻrash; taklif, uzr; yoqtirgan va
  yoqtirmagan narsalar.
- **A2 Key, Speaking 1-qism:** asosiy savol (*Where do you live?*) + oddiyroq **yordamchi savol** (*Do you live in …?*) +
  **kengaytirilgan javob** (*Tell me something about …*).
- **Xulosa:** bekatdagi gapirish savoli shu bekat grammatikasidan oshmasligi kerak. *do / does* bilan savol soʻzli savollar
  A1-23 dan keyin; undan oldin — *yes / no* savollar, *to be* bilan tayyor iboralar (*What is your name?*) va «Say …»
  topshiriqlari. Yordamchi savol — kelajak gʻoyasi (§7).

### 2.3 Testlar (M3, M4, M8) — tekshiruv roʻyxati

1. Bitta, faqat bitta toʻgʻri javob; oʻzbekcha izoh maʼnoni aniq belgilaydi.
2. Notoʻgʻri variantlar — oʻquvchilarning haqiqiy xatolari (*doesn't works*, *two book*); "tuzoq" savol yoʻq.
3. Variantlar bir xil turda va uzunlikda; grammatik ishora bermaydi.
4. Lugʻat va grammatika oʻquvchi darajasida (variantlar ham).
5. Boʻshliq qisqartmaga qoʻyilmaydi; boʻshliqsiz ham toʻliq gap boʻlib qoladigan joyda — oʻzbekcha izoh bilan.
6. Savollar bir-biriga ishora qilmaydi.
7. Toʻgʻri javob oʻrni teng taqsimlanadi — bizda variantlar har safar aralashtiriladi ✓.
8. 3 variant yetarli (Rodriguez 2005) ✓; har savoldan keyin izoh (darhol fikr-mulohaza) ✓.
9. Tayyor savolni boshqa odam (yoki boshqa koʻz) ishlab koʻradi: xato kalit, ikki toʻgʻri javob shunda chiqadi (ALTE).

### 2.4 Lugʻat (M6) — avtomatik tekshiruv

Darslardagi 507 ta noyob inglizcha soʻz Cambridge roʻyxatlari bilan solishtirildi: **A2 dan yuqori soʻz yoʻq** (ism, son va
*plov* kabi mahalliy soʻzlardan tashqari). A1 bolalar roʻyxatida yoʻq, lekin A2 da bor: *expensive, fresh, gift, guest,
neighbours, rich, umbrella, touch, kilo, tonight, group, stay, cafe* — har gap tarjimasi bilan berilgani uchun qoladi.
Almashtiriladiganlari faqat boshqa sabab bilan birga (D15-1: *loaf, coin*).

### 2.5 Oʻzbek tilining taʼsiri (M7) va darslardagi holat

| Xato turi (manba) | Misol | Darslarda |
|---|---|---|
| Artikl yoʻq | *She is teacher* | A1-03 ✓ |
| Yordamchi feʼl tushadi (Avilova) | *He reading book now* | A1-01, A1-28 ✓ |
| SOV tartib (interlanguage) | *She book reads* | **yoʻq** → D18-1 |
| to be / do aralashuvi | *I am not like tea* | A1-21, A1-22 ✓ |
| Predlog, egaga moslik | *at the school, there was some exercises* | A1-10, A1-29 ✓ |
| «u» jinssiz (bizning xulosa) | *Malika… He is kind* | A1-05 ✓, **A1-01 da yoʻq** → D01-2, D01-3 |
| Ikki inkor («hech qachon … -ma-») | *I never don't eat* | **yoʻq** → D20-1 |
| Talaffuz: -s, -ed, /θ ð w æ/ | *work-ed* | **yoʻq** → D19-2, D30-1 (qolgani S-PHON, §7) |

---

## 3. Tekshiruv natijalari

### 3.1 Nima tekshirildi

- **35 bekat darsi** (A1-01…A1-35): 99 qoida, 257 misol, 283 test savoli, 141 tarjima, 141 xatoni tuzatish, 105 soʻz tartibi,
  105 gapirish savoli — har biri qoʻlda oʻqildi.
- **7 takrorlash** (A1-R1…R7): har biri bekat savollaridan avtomatik yigʻiladi (har bekatdan 2 savol + 1 tadan mashq).
- **Eski xarita** (aʼzolar uchun): 11 mavzu, 32 resurs havolasi; **tematik mavzular** (4 hafta); **darajani aniqlash**
  (16 gap); bosh sahifadagi inglizcha matnlar.
- **Avtomatik:** tuzilish (javob indeksi, bir xil variantlar, boʻshliqlar soni, tartib = javob), oʻzbek imlosi (572 ta `ʻ`,
  107 ta `ʼ` — xato belgi yoʻq), lugʻat roʻyxatlari, havolalarning HTTP holati.

### 3.2 Xulosa

| Turkum | Soni | Jiddiyligi |
|---|---|---|
| Saytda koʻrinadigan xatolar (kod) — K1…K4 | 4 | **yuqori** |
| Darajadan oshgan gap yoki variant (mezon 1-band) | 23 | oʻrta |
| Aniqlik, tabiiylik | 12 | oʻrta |
| Yetishmayotgan muhim qoida / eslatma (L1 xatolari, talaffuz) | 24 | oʻrta |
| Toʻgʻri tarjima "xato" deb chiqadi | 8 | oʻrta |
| Darajani aniqlash gaplari xaritaga mos emas | 3 | oʻrta |
| Bosh sahifa / eski xarita | 2 | past |
| Havolalar: 32 tekshirildi — 31 ishlaydi; British Council bot-himoyasi bilan (brauzerda ishlaydi); Purdue (faqat hujjatda) — 404 | 1 | past |
| Xarita tuzilishi — qaror kerak (§6) | 6 | — |

**Kuchli tomonlar (saqlanadi):** har savolga izoh; variantlar har safar aralashtiriladi; 70 % dan keyin «Oʻrgandim — keyingi
bekatga»; 5 turdagi mashq; har gapda oʻzbekcha tarjima; L1 xatolari ✗ / ✓ juftliklari; imlo xatosi yoʻq.

### 3.3 Saytda koʻrinadigan xatolar (kod)

- **K1** — 78 ta qoida matnidagi `[a] book`, `[There is]` kabi belgilar sahifada **qavsi bilan** koʻrinadi:
  `RulesPanel` qoida matnini `Marked` siz chiqaradi (A1-01 dan boshqa hamma bekat).
- **K2** — A1-19 6-savol `I ___ coffee. My sister ___ tea.`: `Gap` faqat birinchi boʻshliqni koʻrsatadi, gap
  «…My sister» da uziladi. Bu savol A1-R4 takrorlashiga ham tushadi.
- **K3** — tarjima tekshiruvi `'s` ni doim `is` deb ochadi: *She's got a cat* → «she is got» → **xato** deb chiqadi, holbuki
  A1-12 jadvali aynan `'s got` ni oʻrgatadi.
- **K4** — eski xarita mavzu sahifalarida kitob havolalari (*Destination A1, Unit 2, p. 9 · Murphy Elem 5*) koʻrinadi —
  loyiha qoidasiga zid (§1), ular tekshirilmagan ham.

---

## 4. Oʻzgartirishlar roʻyxati (eski → yangi)

`q N` — test savoli, `tr N` — tarjima, `fix N` — xatoni tuzatish, `sp N` — gapirish, `qoida N` — qoida (hammasi 1 dan sanaladi).
Mezon raqamlari — `docs/daraja-mezoni.md`.

### K — kod

| ID | Fayl | Oʻzgarish |
|---|---|---|
| K1 | `src/components/lesson/RulesPanel.tsx` | qoida matni `<Marked text={rule.text} …/>` orqali — `[…]` rangli belgi boʻladi |
| K2 | `src/components/lesson/QuizPanel.tsx` (`Gap`) | bir nechta `___`: har boʻshliq alohida; javob `drink / drinks` boʻlsa boʻlaklarga boʻlinadi |
| K3 | `src/components/lesson/PracticePanels.tsx` (`normalize`) | `X's got` → `X has got` (`'s` → `is` qoidasidan oldin) |
| K4 | `src/components/topic/TopicPage.tsx` | kichik mavzudagi `source` (kitob havolasi) koʻrsatilmaydi; maʼlumot admin uchun qoladi |
| K5 | `scripts/validate-lessons.ts`, `package.json`, `src/content/lessons/english/index.ts` | yangi `npm run validate:lessons`: javob indeksi, bir xil variant, boʻshliq ↔ javob boʻlaklari, `[ ]` juftligi, tartib = javob, fix ≠ wrong, oʻzbek imlosi, dars id ↔ xaritadagi modul, keyingi bekat grammatikasi (ogohlantirish) |
| K6 | `PracticePanels.tsx`, `lessons/types.ts`, `lessons/check.ts` | `~` bilan boshlangan javob **qabul qilinadi, lekin koʻrsatilmaydi** (masalan A1-12 da *We don't have a car.* — toʻgʻri, lekin *don't* hali oʻrgatilmagan); tekshiruvchi `fix` dagi atay notoʻgʻri gapni darajaga tekshirmaydi (B6 natijasi) |

### D — bekat darslari

**A1-01 · to be**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D01-1 | qoida 2, jadval, `I` qatori | `I · am not · — · men … emasman` | `I · am not · I'm not · men … emasman` | «—» «qisqasi yoʻq» deb oʻqiladi; *I'm not* — yagona qisqartma (*amn't* yoʻq) |
| D01-2 | qoida 1, maslahat | «Bitta odam yoki narsa (Ali, the book) → is. Bir nechta … → are.» | «Oʻzbekcha «u» inglizchada uchta: he (Ali), she (Malika), it (narsa, hayvon). Bitta odam yoki narsa → is, bir nechta (Ali and Malika, the books) → are.» | L1: «u» jinssiz (§2.5) |
| D01-3 | q 10 | `It ___ cold today.` (am/is/are — 6-marta) | `Malika is a doctor. ___ is very kind.` · «Malika shifokor. U juda mehribon.» · He / **She** / It | he/she xatosi tekshirilmagan edi |

**A1-02 · koʻplik**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D02-1 | qoida 2, matn | …city → cities, baby → babies. | + «Unli + y — faqat -s: boy → boys, day → days.» | *boies* xatosining oldini olish |
| D02-2 | qoida 3, matn + jadval | man, woman, child, foot, tooth | + `person → people` (odam — odamlar) | eng koʻp ishlatiladigan notoʻgʻri koʻplik |
| D02-3 | sp 1 | `Are the shops big in your city?` | `Are the shops big in Tashkent?` · «Toshkentda doʻkonlar kattami?» | *your* — A1-05 da (mezon 1) |
| D02-4 | sp 2 | `Are your teeth white?` | `Are the buses in Tashkent new?` · «Toshkentdagi avtobuslar yangimi?» · *Yes, they are new. / No, they are old.* | *your* — A1-05 da |
| D02-5 | tr 3 «Bolalar uyda.» | faqat *The children are at home.* | + *Children are at home.* | *the* A1-04 da oʻrgatiladi |

**A1-03 · a / an**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D03-1 | q 8 | `It is ___ hour.` · «Bu bir soat.» | `I am ___ hour late.` · «Men bir soatga kechikdim.» (a / **an** / —) | eski gap tabiiy emas |
| D03-2 | sp 2 | `Is your mother a doctor?` | `Are you a driver?` · «Siz haydovchimisiz?» · *No, I am not. I am a student. / Yes, I am a driver.* | *your* — A1-05 da |

**A1-04 · the, artiklsiz**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D04-1 | qoida 3, matn | …Cats are nice. | + «Tayyor iboralarda ham artikl yoʻq: at home, at school, at work.» | *at the school* — oʻzbek oʻquvchilarining tipik xatosi (M7) |
| D04-2 | sp 2 | `Is your city old?` · *…Samarkand is very old.* | `Is Bukhara old?` · «Buxoro qadimiymi?» · *Yes, it is. Bukhara is very old.* | *your* — A1-05 da |

**A1-05 · my, your…**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D05-1 | qoida 3, maslahat (yangi) | — | «its (uning) va it's (= it is) — boshqa-boshqa soʻz: The house is old. [Its] door is red.» | *its / it's* — eng koʻp adashtiriladigan juftlik |
| D05-2 | q 8, variantlar | Ours / Our / We | My / **Our** / Their; izoh «Bolalarimiz = our children.» | *ours* — A1-08 da; *We children* — grammatik toʻgʻri gap |

**A1-07 · ’s** — D07-1, sp 3: `What is your best friend's name?` → `What is your friend's name?` · «Doʻstingizning ismi nima?» ·
*My friend's name is …* (*best* — A1-33 da).

**A1-08 · mine, yours…**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D08-1 | q 1, variantlar | my / mine / me | my / **mine** / I | *me* — A1-24 da |
| D08-2 | q 3, variantlar | mine / my / me | mine / **my** / I | *me* — A1-24 da |
| D08-3 | q 5, variantlar | our / ours / us | our / **ours** / we | *us* — A1-24 da |
| D08-4 | q 6, variantlar | his / him / he | **his** / hers / he; izoh «Ali — erkak: his (otsiz ham his).» | *him* — A1-24 da |
| D08-5 | sp 3 | `Is your house big or small?` | `Is the black bag yours?` · «Qora sumka siznikimi?» · *No, it is not mine. It is Malika's.* | *or* — A1-25 da; savol mavzuga (mine/yours) qaytadi |

**A1-09 · there is / are**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D09-1 | qoida 1, maslahat (yangi) | — | «Ogʻzaki nutqda: There is → There's. There's a cat in the room.» | oʻquvchi *there's* ni eshitadi |
| D09-2 | sp 2 | `How many rooms are there in your house?` | `Is there a shop in your street?` · «Koʻchangizda doʻkon bormi?» · *Yes, there is a shop in my street. / No, there isn't.* | *how many* — A1-17, savol soʻzi — A1-23 da |
| D09-3 | tr 3 «Bu yerda bank yoʻq.» | *There isn't a bank here.* | + *There is no bank here.* | toʻgʻri javob qabul qilinmas edi |

**A1-11 · it**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D11-1 | qoida 2, misol | `It is hot in July.` · «Iyulda issiq.» | `It is hot today.` · «Bugun issiq.» | *in + oy* — A1-27 da |
| D11-2 | misollar, ob-havo | «Toshkentda shamol.» | «Toshkentda havo shamolli.» | tarjima toʻliq emas |
| D11-3 | tr 2 «Soat besh.» | *It is five o'clock.* | + *It is 5 o'clock.*, *It is five.* | toʻgʻri javoblar |

**A1-12 · have / have got**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D12-1 | kirish | «have got — «… bor (menda)»…» | «have / have got — «… bor». Oʻzbekchada «Mening mashinam bor», inglizchada I have a car yoki I have got a car.» | bekat nomi "Have / Have got", dars faqat *have got* edi |
| D12-2 | qoida 4 (yangi) | — | «have — got siz» / *I have a car. = I have got a car.* Matn: tasdiqda *got* siz ham aytiladi; *have* bilan savol va inkor (*Do you have…? I don't have…*) A1-21, A1-22 da. Misollar: *I [have] a brother.* · «Mening akam bor.»; *Malika [has] a cat.* · «Malikaning mushugi bor.» | zamonaviy va Amerika inglizchasida asosiy shakl |
| D12-3 | q 8 | `___ they got a big house?` | `Malika ___ a cat.` · «Malikaning mushugi bor.» · have / **has** / is; izoh «she bilan has (has got ham toʻgʻri).» | yangi qoida tekshiriladi |
| D12-4 | sp 1 | `Have you got a brother or a sister?` | `Have you got a brother?` · «Akangiz yoki ukangiz bormi?» · *Yes, I have. I have got two brothers. / No, I haven't.* | *or* — A1-25 da |
| D12-5 | tr 1, 2, 3, 4 | faqat *have got* | + *I have a new phone.* · *Malika has two brothers.* · *We don't have a car.* · *Do you have a pen?* | toʻgʻri javoblar |

**A1-13 · buyruq, Let's** (gapirish savollari *do / does* savolisiz, *Say …* bilan)

| ID | Joy | Hozir | Yangi |
|---|---|---|---|
| D13-1 | sp 1 | `What does your teacher say in class? (3 buyruq)` · «Oʻqituvchi darsda nima deydi?» | `You are the teacher. Say three things to the class.` · «Siz oʻqituvchisiz. Sinfga uchta buyruq ayting.» |
| D13-2 | sp 2 | `Your friend is bored. What do you say?` | `Your friend is bored. Say a sentence with Let's.` · «Doʻstingiz zerikdi. Let's bilan taklif ayting.» |
| D13-3 | sp 3 | `A guest is at the door. What do you say?` | `A guest is at the door. Say two things.` · «Eshikda mehmon. Unga ikki gap ayting.» |

**A1-14 · can** — D14-1, sp 3: `What can you do well?` → `Can you play football?` · «Futbol oʻynay olasizmi?» ·
*Yes, I can. / No, I can't. I can play chess.* (savol soʻzi — A1-23 da).

**A1-15 · sanaladigan / sanalmaydigan**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D15-1 | qoida 2, jadval | `a coin, five coins · money`; `a loaf of bread · bread` | `a dollar, ten dollars · money`; `an egg, two eggs · bread` | *coin* — A2, *loaf* — B1 |
| D15-2 | sp 3 | `How many cups are on your table?` | `Is there milk in your fridge?` · «Muzlatgichingizda sut bormi?» · *Yes, there is. / No, there isn't.* | *how many* — A1-17 da |

**A1-16 · some / any**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D16-1 | qoida 3, maslahat (yangi) | — | «Muloyim iltimos — tayyor ibora: I'd like some water, please. (I'd like = I would like — «… istardim»)» | *I'd like* — Core Inventory A1 (§2.1) |
| D16-2 | sp 1 | `Have you got any brothers or sisters?` | `Have you got any sisters?` · «Opa-singillaringiz bormi?» · *Yes, I have got two sisters. / No, I haven't got any sisters.* | *or* — A1-25 da |
| D16-3 | tr 2 «Umuman sut yoʻq.» | *There isn't any milk.* | + *There is no milk.* | toʻgʻri javob |

**A1-17 · much / many**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D17-1 | qoida 2, maslahat (yangi) | — | «Narx soʻrash: [How much] is it? — It is ten dollars.» | CEFR A1: narx (§2.2) |
| D17-2 | tr 1 «Nechta akangiz bor?» | *How many brothers have you got?* | + *How many brothers do you have?* | toʻgʻri javob |

**A1-18 · Present Simple**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D18-1 | qoida 3, ogohlantirish (yangi) | — | «✗ I tea drink. → ✓ I [drink] tea. Oʻzbekchada feʼl oxirida, inglizchada egadan keyin darhol: kim + nima qiladi + nimani.» | SOV taʼsiri (§2.5) |
| D18-2 | sp 3 | `Tell about your day: …` | `Talk about your day: 3 sentences with I.` | *tell about* — notoʻgʻri ibora |
| D18-3 | tr 4 «Men olmani yaxshi koʻraman.» | *I like apples.* | + *I love apples.* | «yaxshi koʻraman» = love ham |

**A1-19 · he / she / it + -s**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D19-1 | qoida 2, matn + jadval | go, watch, study, have | + `do → does` | *does* keyingi bekatlarda kerak |
| D19-2 | qoida 2, maslahat (yangi) | — | «-s uch xil oʻqiladi: works /s/, lives /z/, watches /ɪz/.» | talaffuz (§2.5) |
| D19-3 | sp 3 | `Tell about one person: 3 sentences.` | `Talk about one person: 3 sentences.` | *tell about* |

**A1-20 · always, never…**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D20-1 | qoida 1, ogohlantirish (yangi) | — | «✗ I never don't eat meat. → ✓ I [never] eat meat. never oʻzi inkor — feʼl tasdiq shaklida qoladi.» | ikki inkor (§2.5) |
| D20-2 | qoida 2, maslahat (yangi) | — | «sometimes gap boshida ham kela oladi: Sometimes I walk to work.» | qoida «faqat feʼldan oldin» deb qatʼiy edi |

**A1-21** — D21-1, tr 4 «Dadam yakshanba kuni ishlamaydi.»: + *My dad doesn't work on Sunday.*, *My dad doesn't work on Sundays.*

**A1-22** — D22-1, qoida 1 misollari: + `[Do] you have a brother? — Yes, I do.` · «Akangiz bormi? — Ha.» (A1-12 dagi *have* bilan bogʻlanadi).

**A1-23** — D23-1, qoida 2, maslahat (yangi): «Egani soʻrasangiz do / does kerak emas: [Who] lives here? (✗ Who does live here?)»

**A1-25** — D25-1, fix 3: `I like tea and but coffee.` (tabiiy xato emas) → `Is your bag black and red? (tanlov)` → *Is your bag black or red?* · izoh «Tanlov: or.»

**A1-26 · because / so**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D26-1 | q 1 | `I am hungry ___ I don't eat breakfast.` | `I drink a lot of water ___ it is very hot.` · «Koʻp suv ichaman, chunki juda issiq.» (so / **because** / but) | mantiq gʻalati (bugungi ochlik ↔ odat) |
| D26-2 | q 4 | `He lives near, ___ he goes to work on foot.` | `He lives near the school, ___ he walks there.` · «U maktab yaqinida yashaydi, shuning uchun u yerga piyoda boradi.» (because / **so** / or) | *He lives near* — tugallanmagan gap |

**A1-27 · at / on / in**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D27-1 | qoida 2, maslahat (yangi) | — | «next, last, every, this va today, tomorrow, yesterday bilan predlog qoʻyilmaydi: ✗ on next Monday → ✓ next Monday.» | tipik xato |
| D27-2 | q 8, variant | `She was born in 2010.` | `It is cold in winter.` | *was* — A1-29 da |

**A1-28** — D28-1, qoida 1, maslahat (yangi): «like, love, want, know odatda -ing olmaydi: I [like] it (✗ I am liking it).» (oʻzbekcha «yoqyapti»dan koʻchirma xato).

**A1-29 · was / were**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D29-1 | q 6 | `There ___ many people at the party.` | `There ___ a lot of people at the party.` | A1-17: tasdiqda *a lot of* |
| D29-2 | fix 4 | `There was many people.` → *There were many people.* | `There was a lot of people.` → *There were a lot of people.* | xuddi shu |

**A1-30** — D30-1, qoida 1, maslahat (yangi): «-ed uch xil oʻqiladi: worked /t/, played /d/, wanted /ɪd/. «work-ed» deb alohida boʻgʻin qilinmaydi.»

**A1-32** — D32-1, qoida 3, matn: «Uzun sifat (2–3 boʻgʻin) oldidan more…» → «Ikki va undan koʻp boʻgʻinli sifat oldidan more:
[more expensive], [more beautiful]. Lekin -y bilan tugasa — -ier: easy → easier, happy → happier. Notoʻgʻri: good → [better],
bad → [worse].» (eski matn *easier* ni oʻzi rad etar edi).

**A1-33 · the -est**

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D33-1 | q 2 | `This is ___ film I know.` · «Bu men bilgan eng yomon film.» | `It is ___ film of the year.` · «Bu yilning eng yomon filmi.» | ergash gap — A2; gap tabiiy emas |
| D33-2 | qoida 1, ogohlantirish (yangi) | — | «✗ the tallest of the class → ✓ the tallest [in] the class. Joy yoki guruh bilan — in.» | tipik xato |

**A1-34** — D34-1, q 4 variantlari: Do / Are / Will → Do / **Are** / Is (*will* — A2 da).

**A1-35** — D35-1, qoida 1, maslahat (yangi): «I like to swim ham toʻgʻri (ayniqsa Amerikada). I'd like esa boshqa: «… istardim» —
I'd like a cup of tea, please.»

**B6 da tekshiruvchi topgan qoʻshimcha bandlar** (`npm run validate:lessons` ogohlantirishlari)

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| D05-3 | A1-05 q 1, variantlar | I / My / Me | I / **My** / Your; izoh «Mening ismim — my name.» | *me* — A1-24 da |
| D12-6 | A1-12 tr 3, tr 4 (D12-5 javoblari) | *We don't have a car.*, *Do you have a pen?* koʻrinadi | `~` bilan — qabul qilinadi, koʻrsatilmaydi (K6) | *don't / do* — A1-21, A1-22 da |
| D17-3 | A1-17 tr 1 (D17-2 javobi) | *How many brothers do you have?* koʻrinadi | `~` bilan (K6) | *do* savoli — A1-22 da |
| D20-3 | A1-20 sp 1 | `Say what you always do in the morning.` | `Talk about your morning. Use always.` (oʻzbekchasi oʻsha) | *what you … do* — A1-23 dan keyin |
| D21-2 | A1-21 sp 3 | `Say what you don't do on Sunday.` | `Talk about your Sunday: two sentences with don't.` (oʻzbekchasi oʻsha) | savol soʻzi + do — A1-23 da |
| D25-2 | A1-25 tr 2 | ikki javob faqat vergul bilan farqlanadi | vergulsizi olib tashlanadi | tekshiruv tinish belgisiga qaramaydi — takror |
| D30-2 | A1-30 sp 1 | `Say three things you did yesterday.` | `Talk about yesterday: 3 sentences.` (oʻzbekchasi oʻsha) | *did* — A1-31 da |

### L, H, E, X — boshqa sahifalar va hujjatlar

| ID | Joy | Hozir | Yangi | Sabab |
|---|---|---|---|---|
| L1 | Darajani aniqlash, 2-liniya, 4-gap | «Rejalarimni be going to / will bilan, maslahatni should bilan ayta olaman.» | «Rejalarimni be going to bilan ayta olaman va narsalarni solishtira olaman (bigger, the biggest).» | *will, should* — 3-liniyada; solishtirish 2-liniyaga koʻchgan (2026-11-30) |
| L2 | 3-liniya, 2-gap | «Narsalarni solishtira olaman (bigger, the most interesting).» | «Majburiyat va maslahatni (have to, should), kelajak haqidagi qarorni will bilan ayta olaman.» | xuddi shu |
| L3 | 4-liniya, 3-gap | «must / might / can’t have bilan taxmin qila olaman.» | «must / might / can’t bilan taxmin qila olaman (He must be tired).» | *can't have* (oʻtmish) — xaritada yoʻq (parked) |
| H1 | Bosh sahifa eʼlonlari | *I'm learning English every day* · «Har kuni … oʻrganyapman» | *I learn English every day* · «Har kuni ingliz tilini oʻrganaman» | darsimizda *every day* → Present Simple |
| E1 | Eski xarita, notoʻgʻri feʼllar | «50 ta asosiy feʼl», «50 ta notoʻgʻri feʼl» | «54 ta …» | roʻyxatda 54 ta feʼl |
| X1 | `manba/grammatika-manbalar.md` | Purdue OWL havolasi (404) | olib tashlanadi; §2 manbalariga havola | ishlamaydi |
| X2 | `CLAUDE.md`, `README.md`, `src/lib/lines.ts`, `docs/xavfsizlik-audit.md` §6 | eski rejalarga havola | `docs/reja.md` ga | yagona reja |
| X3 | `.gitignore` | — | `/manba/tashqi/` | yuklangan manbalar git’ga kirmaydi |
| X4 | `CLAUDE.md`, xarita boʻlimi | «Not here yet: tests, AI prompts, lesson content…» | darslar va testlar borligi aytiladi | eskirgan maʼlumot (B7 da topildi) |

---

### M — xarita: kitoblar asosidagi ketma-ketlik (2026-12-01, foydalanuvchi: «ha … amalga joriy qilaver»)

Toʻliq roʻyxat va kitoblardagi oʻrni — `manba/mavzular-tartibi.md`.

| # | Eski | Yangi |
|---|---|---|
| M1 | Liniyalar: «Boshlangʻich poydevor», «A1», «A2 poydevori», «B1» | «A1 · 1-qism», «A1 · 2-qism», «A2», «B1» (`data/xarita_titles.uz.json`) |
| M2 | A1 da *I'd like*, *could*, iltimos (*Can you…?*), yoʻl soʻrash yoʻq (§6 Q2) | A1-37 (2-qism boshi), A1-36 (A1-24 dan keyin), A1-38 (A1-29 dan keyin), A1-39 (A1-33 dan keyin); id lar barqaror |
| M3 | A2: 10 ta katta modul (L2-M1…M10) | A2-01…A2-38, takrorlash har 5 tadan keyin (A2-R1…R8) |
| M4 | B1: 6 ta katta modul (L3-M1…M6) | B1-01…B1-30 (B1-R1…R6); *wish*, Third Conditional, *have something done* — B1 oxiri |
| M5 | Eski L2 / L3 belgilari va havolalari | `migrateMapProgress` koʻchiradi; `next.config.ts` yoʻnaltiradi; tayyor darslar A2-15, A2-17, A2-18 ga |
| M6 | Darslar tekshiruvchisi *would*, *could* ni bilmaydi | `LEVEL_RULES`: A1-37 dan *would like*, A1-38 dan *could* |
| M7 | Darajani aniqlash: A2 gaplarida passive / reported speech | A2 — *used to*, *who / which*; B1 — passive va reported speech (`uz.ts`) |
| M8 | Yangi A1 bekatlarida dars yoʻq | A1-36…A1-39 darslari (`english/a1-g8.ts`): qoidalar, misollar, 8 savol, mashqlar |

### Q — A1 va A2 qoidalari kitoblar asosida qayta yoziladi (2026-12-01)

Foydalanuvchi: «a1 va a2 orasidagi barcha mavzularni qoidalarini qayta koʻrib chiq … beginner va elementaryga tegishli barchasini
oʻqi … qoidalarni oʻzbek tilida juda tushunarli tarzda bayon qil, shunchaki «koʻplikka s yoki es qoʻshiladi» deb emas, badiiy-adabiy
tilda chiroyli tarzda … past simple mavzusiga irregular verbs jadvalini ham kirit. Testlarga tegma.»

Manbalar (faqat mazmun olinadi, matn koʻchirilmaydi; saytda kitob nomi koʻrsatilmaydi):
Headway 5th Beginner (Grammar Reference, 14 unit) va Elementary (Grammar Reference 1–12, notoʻgʻri feʼllar roʻyxati) — asosiy;
Headway 5th Pre-Intermediate Grammar Reference 1–12 — A2; Murphy, *Essential Grammar in Use* (1–113-unitlar: a / the, otlar, some / any,
(a) little / few, too / enough, give sb sth, predloglar, savollar) — tushuntirish va istisnolar; *Grammar Practice for Elementary
Students* (99 unit) — A1–A2 qoidalari; Round-Up 1–3; Gʻapporov, Qosimova — oʻzbekcha atamalar (ega, kesim, qiyosiy / orttirma daraja,
obyekt kelishigi, sanaladigan otlar); `manba/tashqi/uz-*` — oʻzbek oʻquvchilarining odatiy xatolari.

| # | Nima | Qanday |
|---|---|---|
| Q1 | A1-01…A1-39 qoidalari | Yangidan: har qoida — nima uchun kerak, oʻzbek tili bilan qiyos, qanday yasaladi, jadval / formula, 2–3 misol (daraja mezoni), oʻzbeklar xatosi, eslab qolish yoʻli. Testlar, mashqlar va «Misollar» qismi **oʻzgarmaydi**; qoidalar testlardagi har bir izohni qamraydi |
| Q2 | A1-30 Past Simple | Notoʻgʻri feʼllar jadvali (V1 · V2 · V3 · maʼnosi, ~70 feʼl, Headway Elementary roʻyxati boʻyicha) |
| Q3 | A2-01…A2-38 | Hozir darssiz — faqat qoidalar qoʻshiladi (misollar va testlar keyingi bosqich, B10) |
| Q4 | Kod | Qoidalar alohida fayllarda (`english/rules/`), dars fayllarida faqat `rules:` qatori almashadi; qoida matni bir necha xatboshi boʻla oladi (`\n`); faqat qoidasi bor bekatda «Misollarga» tugmasi chiqmaydi va «Dars qurilmoqda» qismi qoladi; tekshiruvchiga A2 shakllari (will, have to, must, should) bekatlari bilan |

### T — A2 bekatlariga misollar, testlar va mashqlar (2026-12-01, foydalanuvchi: «davom et keyingi qadamlarni»)

A2-01…A2-38 da hozir faqat qoidalar bor (§4 Q3). Har bekatga A1 dagi bilan bir xil tuzilma qoʻshiladi: «Misollar» (3–4 guruh,
~10 gap), test (8 savol, 3 variant, oʻzbekcha izoh), tarjima 4, xatoni tuzatish 4, soʻz tartibi 3, gapirish 3. Takrorlash bekatlari
(A2-R1…R8) aralash testni oʻzi yigʻadi (`reviewLesson`).

Mezon: `docs/daraja-mezoni.md` (A2 — 10 soʻzgacha, faqat shu va oldingi bekatlar grammatikasi), §2.3 test qoidalari (bitta toʻgʻri
javob, notoʻgʻri variantlar — oʻzbek oʻquvchilarining haqiqiy xatolari, §2.5), A2 Key lugʻati. Test turlari test kitoblaridan
(Headway Pre-Intermediate Test Booklet: shaklni tanlash, savol soʻzi, javobga savol tuzish) — savollar oʻzimizniki, kitobdan
koʻchirilmaydi. A1 testlari oʻzgarmaydi.

| # | Nima |
|---|---|
| T1 | A2-01…A2-10 (`english/a2-g1.ts`) |
| T2 | A2-11…A2-20 (`english/a2-g2.ts`) |
| T3 | A2-21…A2-30 (`english/a2-g3.ts`) |
| T4 | A2-31…A2-38 (`english/a2-g4.ts`); `rules/index.ts` dagi vaqtinchalik «faqat qoida» darslari olib tashlanadi |

### U — B1 bekatlariga qoidalar va darslar (2026-12-01, foydalanuvchi: «rejadagi qolgan ishlarni davom ettir»)

B1-01…B1-30 da hozir dars yoʻq («Dars qurilmoqda»). Har bekatga A2 dagi bilan bir xil tuzilma: qoidalar (§4 Q uslubida — nima
uchun kerak, oʻzbek tili bilan qiyos, formula / jadval, misollar, ✗ → ✓, eslab qolish yoʻli), «Misollar» (2–4 guruh), test (8 savol,
3 variant, oʻzbekcha izoh), tarjima 4, xatoni tuzatish 4, soʻz tartibi 3, gapirish 3. Takrorlash bekatlari (B1-R1…R6) aralash testni
oʻzi yigʻadi (`reviewLesson`).

Manbalar: *Destination B1* (grammatika unitlari — asosiy), *English Grammar in Use*, Headway Intermediate / Pre-Intermediate
(mundarija), Round-Up 4 — mazmun olinadi, matn koʻchirilmaydi, saytda kitob nomi koʻrsatilmaydi. Mezon: `docs/daraja-mezoni.md` —
B1 uchun yangi qator: **12 soʻzgacha** (soʻz tartibi mashqi — 9 soʻzgacha), faqat shu va oldingi bekatlar grammatikasi, A2 Key / B1
Preliminary lugʻati.

| # | Nima |
|---|---|
| U0 | Kod: `rules/b1-*.ts`, `english/b1-g*.ts` (`introOf` B1 ni ham oʻqiydi); tekshiruvchiga B1 shakllari bekatlari bilan (Past Perfect, Present Perfect Continuous, passiv, Future Continuous, Second / Third Conditional, modal + have + V3, be / get used to, savol qoʻshimchalari, so / neither do I, although / however, *such a*, oʻzlashtirma gap, *wish*, *have something done*); `docs/daraja-mezoni.md` ga B1 qatori |
| U1 | B1-01…B1-10 (`rules/b1-1.ts`, `english/b1-g1.ts`) |
| U2 | B1-11…B1-20 (`rules/b1-2.ts`, `english/b1-g2.ts`) |
| U3 | B1-21…B1-30 (`rules/b1-3.ts`, `english/b1-g3.ts`) |

### V — mashqlar takrorlanmasin (2026-12-01, foydalanuvchi: «mashqlarning barchasi bir xil shablonda… gap tuzatish ham tuzish
ham tarjima ham barchasi bir xil gaplarda boʻlib qolgan, ularni tuzat… takrorlanmaslik, savollar va qoidalarga ahamiyat ber —
loyihaning qiymati aynan ular bilan»)

Oʻlchov (77 dars, 849 mashq gapi — tarjima, xatoni tuzatish, soʻz tartibi): **477 tasi** shu darsdagi qoida misoli, «Misollar»,
test gapi yoki boshqa mashqning **aynan oʻzi**, yana **267 tasi** deyarli bir xil (soʻzlarining ≥ 60 % i umumiy); faqat 105 tasi
yangi. Oʻquvchi tarjimaga oʻtganda javobni bir daqiqa oldin koʻrgan boʻladi — mashq oʻz vazifasini bajarmaydi.

Qoida: bekatning har bir mashq gapi **yangi** — shu darsda (qoidalar, «Misollar», test, boshqa mashqlar) va boshqa bekatlarning
mashqlarida uchramaydi; grammatikasi oʻsha (mezon 1-band), lekin vaziyat, ega, soʻzlar boshqa (oila → shahar → ish → bozor…).
Tarjima — oʻzbekcha tabiiy gap; xatoni tuzatish — oʻzbek oʻquvchisining haqiqiy xatosi (testdagi notoʻgʻri variant takrorlanmaydi);
soʻz tartibi — gapning tartibi oʻzbekchadan farq qiladigan joyi (savol, inkor, ravish, predlog).

| # | Nima |
|---|---|
| V0 | Tekshiruvchi (`check.ts`): mashq gapi shu darsdagi boshqa gapning aynan oʻzi yoki deyarli oʻzi (soʻzlarining ≥ 80 % i) boʻlsa — **ogohlantirish**; boshqa bekat mashqida aynan shu gap boʻlsa — ogohlantirish. Natija 0 ga tushiriladi |
| V1 | A1-01…A1-39: tarjima, xatoni tuzatish, soʻz tartibi — yangi gaplar (gapirish savollari oʻz joyida) |
| V2 | A2-01…A2-38: xuddi shunday |
| V3 | Test savoli «Misollar» gapining aynan oʻzi boʻlsa — yangi gap (test oʻquvchi koʻrmagan gapda tekshiradi) |

### R — oʻqish matnlari (Reading) (2026-12-01, foydalanuvchi: «reading qismlarini qoʻshishni boshla, xarita atrofiga…»)

| # | Nima |
|---|---|
| R1 | Maʼlumot: `src/content/reading/` — matn: sarlavha (oʻzbekcha + inglizcha), liniya, «qaysi bekatdan keyin» (`after`: shu bekatgacha grammatika), 60–220 soʻzli matn, lugʻat (8–12 soʻz), har gap tarjimasi, 5–6 savol (toʻgʻri / notoʻgʻri, test, javob matndan) |
| R2 | Sahifalar: `/xarita/<subject>/oqish` (roʻyxat, liniyalar boʻyicha) va `/xarita/<subject>/oqish/<id>` (matn · lugʻat · tarjima ochiladi · savollar). Xarita sarlavhasida havola, bekat sahifasida «Shu bekatdan keyin oʻqing» |
| R3 | Matnlar: A1 · 1-qism 4 ta, A1 · 2-qism 4 ta, A2 5 ta, B1 4 ta — har biri `after` bekati grammatikasidan oshmaydi (tekshiruvchi) |

### N — notoʻgʻri feʼllar (2026-12-01, foydalanuvchi: «irregular verbsni qoʻshish va unga oid quizlar…»)

| # | Nima |
|---|---|
| N1 | Maʼlumot: ~120 feʼl (V1 · V2 · V3 · maʼno · daraja A1 / A2 / B1 · guruh: AAA *cut*, ABB *buy*, ABC *go*, ABA *come*) |
| N2 | Sahifa `/xarita/<subject>/feellar`: jadval (qidiruv, daraja va guruh boʻyicha), kartochkalar (V1 → V2 · V3), test (V2 / V3 ni tanlash), yozish mashqi, «gapda» mashqi; natija faqat brauzerda |
| N3 | A1-30, A2-15 (Present Perfect) bekatlari va xarita sarlavhasidan havola |

### W — tematik mavzularni toʻldirish (2026-12-01, foydalanuvchi: «tematik mavzular uchun lugʻatlar, reading matnlar, conversation
uchun gaplar, yodlash uchun gaplar, writing namunalar»)

| # | Nima |
|---|---|
| W1 | `data/xarita_themes.json` tuzilishi va sahifasi koʻrib chiqiladi; har hafta: lugʻat (soʻz · tarjima · misol), oʻqish matni, suhbat (dialog + savollar), yodlash uchun 8–10 gap, yozma ish namunasi (+ topshiriq) |
| W2 | 4 hafta mazmuni (Q4 dagi daraja masalasi: A1 asos + A2 qoʻshimcha) |

### Z — yakuniy tekshiruv (foydalanuvchi: «barcha ish tugasa yangi reja tuz va boshidan har bir qismini 0 dan bittalab tekshir»)

| # | Nima |
|---|---|
| Z1 | Yangi tekshiruv roʻyxati (§9): har dars — qoida ↔ test izohlari, bitta toʻgʻri javob, takror yoʻq, daraja; oʻqish, feʼllar, mavzular |
| Z2 | Bittalab tekshirish, topilganlar tuzatiladi; `tsc`, `lint`, `validate:*`; push |

## 5. Bajarish tartibi

**B0 — Reja**
- [+] Manbalar yuklandi va tahlil qilindi (§2)
- [+] Xarita toʻliq tekshirildi (§3)
- [+] Oʻzgartirishlar roʻyxati yozildi (§4)
- [+] Eski rejalar oʻchirildi; X2, X3; xotira yangilandi; commit + push

**B1 — Kod (saytda koʻrinadigan xatolar)**
- [+] K1 qoida matnidagi belgilar
- [+] K2 bir nechta boʻshliq
- [+] K3 `'s got`
- [+] K4 kitob havolalari
- [+] `tsc`, `lint`; commit + push

**B2 — Darslar A1-01…A1-10**
- [+] D01-1…D01-3, D02-1…D02-5, D03-1, D03-2, D04-1, D04-2, D05-1, D05-2, D07-1, D08-1…D08-5, D09-1…D09-3; commit + push

**B3 — Darslar A1-11…A1-20**
- [+] D11-1…D11-3, D12-1…D12-5, D13-1…D13-3, D14-1, D15-1, D15-2, D16-1…D16-3, D17-1, D17-2, D18-1…D18-3, D19-1…D19-3,
      D20-1, D20-2; commit + push

**B4 — Darslar A1-21…A1-35**
- [+] D21-1, D22-1, D23-1, D25-1, D26-1, D26-2, D27-1, D27-2, D28-1, D29-1, D29-2, D30-1, D32-1, D33-1, D33-2, D34-1, D35-1;
      commit + push

**B5 — Boshqa sahifalar**
- [+] L1…L3, H1, E1, X1; commit + push

**B6 — Darslar tekshiruvchisi**
- [+] K5 `npm run validate:lessons` — 0 xato; ogohlantirishlar koʻrib chiqildi; `CLAUDE.md` ga buyruq; commit + push
- [+] K6, D05-3, D12-6, D17-3, D20-3, D21-2, D25-2, D30-2 (tekshiruvchi topganlari); qayta tekshiruv — 0 ogohlantirish

**B7 — Yakun**
- [+] `tsc`, `lint`, `validate:map`, `validate:lessons`; dev server boʻlsa — A1-01, A1-12, A1-19, A1-R4 sahifalari; jonli sayt
      deploy’dan keyin; push; foydalanuvchiga hisobot (§6 savollari bilan); X4

**B8 — Kitoblar asosida mavzular ketma-ketligi (A1–B1)** — foydalanuvchi: «155 ta kitobni oʻrganib, A1–B1 ketma-ketligini tuz»
- [+] Kitoblar saralandi; Headway (Beginner → Intermediate), Round-Up 1–4, Essential Grammar in Use, Grammar Practice for
      Elementary, English Grammar in Use, Destination B1 mundarijalari oʻqildi (matn koʻchirilmadi)
- [+] `manba/mavzular-tartibi.md` yangilandi: A1 35 + 4 yangi, A2 38, B1 30; har bekatda kitobdagi oʻrni; tartib tekshirildi
- [+] Foydalanuvchi tasdigʻi: «ha … amalga joriy qilaver» (2026-12-01)

**B9 — Ketma-ketlikni xaritaga kiritish (§4 M)**
- [+] M1…M8; `tsc`, `eslint`, `validate:map` 0/0/0, `validate:lessons` 0/0; dev’da yangi bekat sahifalari va yoʻnaltirish; commit + push

**B10 — Qoidalar va testlarni kitoblar asosida qayta koʻrib chiqish** (foydalanuvchining keyingi bosqichi)
- [+] A1 darslarini kitoblar mundarijasi va `docs/daraja-mezoni.md` bilan solishtirish — B2…B7 (darslar mezon boʻyicha,
      tekshiruvchi 0/0) va B11 (qoidalar kitoblardan qayta yozildi) da bajarilgan
- [+] A2 bekatlariga misollar, testlar, mashqlar (§4 T): T1 ✓ · T2 ✓ · T3 ✓ · T4 ✓
- [+] B1 bekatlariga qoidalar va darslar (§4 U) — B13 da bajarildi:
  - [+] U0 kod: tekshiruvchida B1 shakllari (25 qoida); A2-32 q1 dagi B1 varianti *was used to* → *used*; `daraja-mezoni.md` da
        B1 qatori; `introOf` B1 ni oʻqiydi (`rules/b1-1.ts` hozircha boʻsh); tarjima tekshiruvi *'s* = is / has, *'d* = had / would
        (*She's seen*, *I'd gone*, *I'd buy* qabul qilinadi — 14 holat sinaldi)
  - U1…U3 → B13

**B11 — A1 va A2 qoidalari kitoblar asosida (§4 Q)**
- [+] Q4 kod · Q1 A1 qoidalari (39 bekat, 136 qoida) · Q2 jadval (60 feʼl) · Q3 A2 qoidalari (38 bekat, 96 qoida); tekshiruvlar; commit + push

**B12 — Mashqlar takrorlanmasin (§4 V)** — 2026-12-01 kechasi, foydalanuvchi uxlayapti: hammasi tasdiqsiz, har blokdan keyin push
- [+] V0 tekshiruvchi: shu darsdagi gap bilan ≥ 80 % umumiy soʻz yoki boshqa bekatdagi aynan shu mashq gapi — ogohlantirish
- [+] V1 A1 mashqlari (A1-01…A1-13 · A1-14…A1-26 · A1-27…A1-39): 39 bekat · 429 yangi gap; A1 da 0 ogohlantirish
- [+] V2 A2 mashqlari (A2-01…A2-38): 38 bekat · 418 yangi gap; butun tekshiruv 0 xato · 0 ogohlantirish (oldin 707 takror)
- [+] V3 testdagi takrorlar: 130 savol «Misollar» / qoida gapini aynan takrorlar edi → 105 ta misol va 25 ta test gapi almashtirildi;
      tekshiruvchi buni ham ushlaydi; `validate:lessons` 0 / 0; commit + push

**B13 — B1 darslari (§4 U1–U3)** — B10 dagi U1…U3 shu yerda bajariladi (yangi gaplar, V qoidasi bilan)
- [+] U1 B1-01…B1-10: 23 qoida (`rules/b1-1.ts`), darslar (`english/b1-g1.ts`): 80 test savoli, 40 tarjima, 40 xato, 30 tartib, 30 gapirish;
      tekshiruvchi qoida matnidagi oʻzbek harflarini ham tekshiradi; passiv *must be done* — taxmin (B1-14) deb hisoblanmaydi
- [+] U2 B1-11…B1-20: 22 qoida (`rules/b1-2.ts`), darslar (`english/b1-g2.ts`); B1-24 tekshiruvi *told him not to* ni
      B1-12 ga qoldiradi (u yerda oʻrgatiladi)
- [+] U3 B1-21…B1-30: 21 qoida (`rules/b1-3.ts`), darslar (`english/b1-g3.ts`). Jami: 107 dars · 296 qoida · 859 test savoli · 0 / 0

**B14 — Oʻqish matnlari (§4 R)**
- [+] R1 maʼlumot va tekshiruvchi (`src/content/reading/`, `checkReading`: bekat grammatikasi, soʻz soni, savollar, oʻzbek harflari)
- [+] R2 `/xarita/english/oqish` (roʻyxat, ochiq) va `/oqish/<id>` (matn · tarjima · lugʻat · savollar, aʼzolar uchun);
      xarita sahifasida «Oʻqish matnlari» kartasi, bekat sahifasida «Shu bekatdan keyin oʻqing», sitemap
- [+] R3 17 matn: A1 · 1-qism 4, A1 · 2-qism 4, A2 5, B1 4 (79…203 soʻz, 85 savol); brauzerda 1280 / 380 px tekshirildi; commit + push

**B15 — Notoʻgʻri feʼllar (§4 N)**
- [+] N1 120 feʼl (A1 35, A2 45, B1 40) + 36 gap (`src/content/verbs/`), tekshiruvchi `checkVerbs`
- [+] N2 `/xarita/english/feellar` (aʼzolar uchun): jadval (qidiruv, daraja, 4 guruh), kartochkalar, test (V2 / V3, notoʻgʻri
      variant — *goed* kabi xato), yozish, gapda; brauzerda 1280 / 380 px bosib tekshirildi
- [+] N3 xarita sahifasida karta; A1-30, A1-31, A2-15, A2-16, A2-18, B1-02, B1-06 bekatlarida havola; commit + push

**B16 — Tematik mavzular (§4 W)**
- [+] W1 tuzilish: `data/xarita_themes.json` oʻzgarmadi; har mavzu uchun daftar `src/content/themes/english.ts` da, sahifada
      hafta kartasi ostida 5 ta ochiladigan qism (JS’siz ishlaydi); tekshiruvchi `checkThemes` (yodlash gaplari takrorlanmaydi)
- [+] W2 4 hafta: 64 soʻz (tarjima + misol), 4 oʻqish matni (+ savol-javob), 4 dialog (+ 20 ibora), 40 yodlash gapi,
      4 yozma ish (topshiriq, namuna, tarjima, iboralar, tekshiruv roʻyxati); daraja — A2 (Q4 dagi taklif boʻyicha); commit + push

**B18 — Takrorlash bekatlariga oʻz testi** (§7 dagi band; foydalanuvchi: «takrorlanmaslik … loyihaning qiymati aynan ular bilan»)
- [+] 21 ta takrorlash bekati (A1-R1…R7, A2-R1…R8, B1-R1…R6) hozir bekatlarning test savollarini aynan qaytaradi. Har biriga
      oʻz aralash testi: qamragan har bekatdan 2 ta yangi savol (10–12 ta), shu bekatlar grammatikasi doirasida; bekatlardagi
      biror gapni takrorlamaydi (tekshiruvchi). Mashq boʻlimlari bekatlardan olinishda davom etadi. A1 · A2 · B1; har biridan keyin push
      → bajarildi: `english/reviews.ts` — 21 test, 222 savol; `checkReviews` (bekat gaplariga ≥ 80 % oʻxshashlik, keyingi
      grammatika); brauzerda A1-R1 va B1-R6 da yangi savollar chiqishi koʻrildi

**B17 — Yakuniy tekshiruv (§4 Z)**
- [+] Z1 yangi tekshiruv roʻyxati — §9
- [+] Z2 bittalab tekshirish: B1 testlari (Z2-1) · A1 / A2 mashqlari (Z2-2) · oʻqish matnlari (Z2-3) · feʼllar (Z2-4) ·
      mavzular (Z2-5) · kod va sahifalar (Z2-6); topilganlar §9.1 ga, tuzatilgach push

---

## 6. Foydalanuvchi qarori kerak (`data/xarita_topics.json` yoki mazmun egasi)

- [+] **Q1** (2026-12-01): kitoblar (Headway Beginner 8, Round-Up 2) ham *there is* → predloglar tartibida — tartib qoladi.
  Eski matn: **A1-09 (there is) ↔ A1-10 (joy predloglari) tartibi.** *There is* gaplari *in / on* siz boʻlmaydi, predloglar esa
  keyingi bekatda. Taklif: tartibni almashtirish (A1-10 → A1-09) yoki ikkalasini bitta bekat qilish. Hozircha darsda faqat
  *in / on* ishlatiladi.
- [+] **Q2** (2026-12-01): A1-36…A1-39 bekatlari qoʻshildi (§4 M2). Eski matn: **A1 da yetishmaydiganlar (Core Inventory A1):** *I'd like* (tayyor ibora bekati yoki S-CHUNK), *could / couldn't*
  (oʻtmishdagi qobiliyat, *Could you…?*), yoʻl soʻrash (*Go straight, turn left*). Hozircha faqat eslatmalar (D16-1, D35-1, D17-1).
- [?] **Q3. A1-R7 "A1 yakuniy aralash takrorlash"** faqat 31–35-bekatlarni qamraydi. Taklif: butun A1 dan savol olish yoki
  nomini «Takrorlash: oʻtgan zamon savollari, solishtirish, going to, like + -ing» qilish.
- [?] **Q4. Tematik mavzular darajasi** (`data/xarita_themes.json`, "1-oy"): soʻz va savollarning bir qismi B1 (*commute, degree,
  career, patient, curious*; «Besh yildan keyin oʻzingizni qayerda koʻrasiz?»). Taklif — har haftaga A1 savollari va bekatlar:
  1-hafta (A1-01, A1-05): *What's your name? Where are you from? How old are you? Have you got any brothers or sisters?*;
  2-hafta (A1-18…A1-22): *What time do you get up? What do you have for breakfast? What do you do in the evening?*;
  3-hafta (A1-34): *Are you a student? What is your favourite subject? What are you going to do next year?*;
  4-hafta (A1-14, A1-35): *What do you like doing in your free time? Can you play the guitar? Where do you go with your friends?*
  Hozirgi savollar A2 sifatida qoladi. Resurslar — mazmun egasidan.
  2026-12-01 (B16): mavzu daftarlari A2 darajasida yozildi; JSON dagi soʻz va savollar oʻzgarmadi — qaror hali foydalanuvchida.
- [?] **Q5. Mahalliy, commit qilinmagan ish** (GitHub’da yoʻq): `PlatformStrip` (bekat lavhasida oldingi ← shu → keyingi bekat) va
  profil formasidagi daraja tanlovi xarita liniyalaridan (`src/map/route.ts`, `ProfileForm`, `ProfileView`, `LoginView`,
  `level-check/page.tsx`, `uz.ts` da 6 qator). Bu eski rejadagi D4 va «profil darajasi» bandlari. Koʻrib chiqib — push yoki tashlash.
- [?] **Q7** (2026-12-01): foydalanuvchi «a1-a2-b1-b2 mavzularini … koʻrib chiq» dedi, lekin xaritada **B2 liniyasi yoʻq**
  (`data/xarita_topics.json`: A1 · 1, A1 · 2, A2, B1). B2 liniyasini qoʻshish — xarita maʼlumotini oʻzgartirish, shuning uchun
  soʻraladi. Taklif: `manba/mavzular-tartibi.md` kabi kitoblar (Headway Upper-Intermediate, *Destination B2*, *English Grammar in
  Use*) boʻyicha ~25 bekat roʻyxati tuziladi, tasdiqdan keyin xaritaga kiritiladi.
- [+] **Q6** (2026-12-01): A2 va B1 qayta qurildi (§4 M3, M4). Eski matn: **A2 va B1 liniyalarini** `manba/mavzular-tartibi.md` boʻyicha A1 kabi qayta qurish — foydalanuvchi A1 ni koʻrib chiqqach.

---

## 7. Keyingi ishlar (eski rejalardan va yangi gʻoyalar)

- [ ] Gapirish kartalariga **yordamchi savol** (A2 Key formati, §2.2): `speaking[].backup` — zaif oʻquvchi uchun yes/no varianti.
- [ ] **Takrorlash bekatlari** uchun oʻz savollari (hozir bekat savollari qaytariladi) va oraliq takrorlash (M8).
- [ ] **S-PHON** yoʻnalishi: /θ ð/, /w/–/v/, /æ/, soʻz urgʻusi — qisqa talaffuz mashqlari (§2.5).
- [ ] Dizayn sifati (eski D5): 360…1920px’da nomlar, yorugʻ / qorongʻi, reduced-motion, klaviatura, JS’siz, kontrastni qayta oʻlchash.
      (Eski D2/D3 — 2026-11-30 dagi ilonsimon xarita bilan almashgan, qolmadi.)
- [ ] Bot serveri yozilganda `docs/telegram-bot.md` §9 talablarini band-band tekshirish (xavfsizlik auditi §6 dan).
- [ ] Faqat soʻralsa: marshrut rejalashtirgich («qaysi mavzuga yetmoqchisiz?»); OG rasm uchun qalin shrift.
- [ ] Bosqichlar: 3 — B1–C1 haqiqiy kontent; 4 — nazorat testlari; 5 — server va kirish (Google / Telegram), qurilmalararo
      progress; 6 — AI bilan daraja testi.

---

- [ ] «Starter (A1 dan oldin)» chizigʻi: alifbo, sonlar, salomlashish, kunlar, ranglar (hozir yon chiziqlar S-PHON, S-NUM,
      S-CHUNK, S-VOCAB) — foydalanuvchi soʻrasa; kitoblarda Headway Beginner 1–6 lugʻat / Everyday English.

---

## 9. Yakuniy tekshiruv roʻyxati (B17, 2026-12-01)

Har bir boʻlim shu savollar bilan, boshidan bittalab oʻqiladi:

1. **Test savoli** — faqat bitta variant toʻgʻri (boshqa variant ham grammatik va maʼnoviy toʻgʻri boʻlib qolmaydimi:
   *will / going to*, *can / could*, *the / —*); oʻzbekcha izoh maʼnoni aniq belgilaydi; izoh javobni toʻgʻri tushuntiradi.
2. **Tarjima** — oʻzbekcha gapning boshqa tabiiy tarjimalari ham qabul qilinadi (qisqartmalar avtomatik); javob darajadan oshmaydi.
3. **Xatoni tuzatish** — notoʻgʻri gapda bitta, haqiqiy xato; toʻgʻri javoblar roʻyxati toʻliq.
4. **Soʻz tartibi** — gapning yagona toʻgʻri tartibi bor (bosh harf va oxirgi tinish belgisi joyni belgilaydi).
5. **Takror yoʻq** — tekshiruvchi 0 / 0; bir xil savol boshqa bekatda aynan qaytmaydi.
6. **Qoida ↔ test** — testdagi har izoh qoidada tushuntirilgan.
7. **Oʻqish** — faktlar toʻgʻri, har savolning javobi matnda va yagona, tarjima toʻliq.
8. **Feʼllar** — shakl va maʼno toʻgʻri, test variantlarida ikkinchi toʻgʻri shakl yoʻq.
9. **Mavzular** — gaplar tabiiy, tarjima aniq, yodlash gaplari boshqa qismlarni takrorlamaydi.
10. **Kod** — `tsc`, `lint`, `validate:*`; 380 / 1280 px, JS’siz (details), klaviatura (`aria-pressed`, `label`), reduced motion.

### 9.1 Topilganlar

| # | Joy | Muammo | Holat |
|---|---|---|---|
| Z-1 | B1-05 q 2 | *has tidied all afternoon* ham toʻgʻri boʻlib qolishi mumkin edi | gap «…still hasn't finished» bilan — faqat Continuous [+] |
| Z-2 | B1-13 q 1 | *You can't bring food* ham maʼnoli | variant *don't need* (to siz — notoʻgʻri) [+] |
| Z-3 | B1-15 q 7 | *must have got lost* ham toʻgʻri boʻlishi mumkin edi | «— or maybe his phone is dead» — faqat *might have* [+] |
| Z-4 | B1-23 q 1, 3, 6, 7, 8 | hali ham rost boʻlgan gapda *is / will / can / tomorrow* ham qabul qilinadi | oʻtgan vaqt koʻrsatildi yoki variant almashtirildi [+] |
| Z-5 | B1-26 order 3 | *Put on your shoes and go* ham toʻgʻri tartib | *Put your coat on, please.* (vergul joyni belgilaydi) [+] |
| Z-6 | 6 ta test gapi, 7 ta gapirish savoli | boshqa bekatdagisini aynan takrorlaydi (A1-01 ↔ A1-03, A1-04; A1-17 ↔ A2-06; A1-36 ↔ A2-08; A1-34 ↔ A2-12; …) | yangi gaplar; tekshiruvchi bekatlararo takrorni ham ushlaydi [+] |
| Z-8 | Tarjima tekshiruvi | *mum / mother, movie / film, center / centre, favorite / favourite…* — toʻgʻri javob «xato» chiqardi | `normalize` teng soʻzlarni bir xil oʻqiydi [+] |
| Z-9 | 15 ta tarjima (A1, A2, B1) | tabiiy boshqa tarjima qabul qilinmas edi (*Can I have your pencil?*, *Every day I eat bread.*, *I'm not upset with you.*…) | qoʻshildi (darajadan oshganlari `~` bilan) [+] |
| Z-7 | Feʼllar testi | *hanged, lighted, shined, broadcasted* ham ishlatiladi — «notoʻgʻri» variant boʻlib chiqishi mumkin edi | bunday feʼllarda -ed varianti berilmaydi [+] |

## 8. Jurnal

- **2026-12-01** — GitHub `main` (`f6cf670`) holati tekshirildi. 13 manba yuklab olindi (`manba/tashqi/`), tahlil §2 da.
  35 dars, 7 takrorlash, eski xarita, mavzular, darajani aniqlash, bosh sahifa koʻrib chiqildi; 80 ta oʻzgarish §4 ga yozildi
  (67 — darslarda, 5 — kodda, 8 — boshqa sahifa va hujjatlarda); 6 savol foydalanuvchiga (§6). Oldingi ikki reja shu
  hujjatga birlashtirildi.
- **2026-12-01** — B1: K1 (qoida matni `Marked` bilan), K2 (bir nechta boʻshliq), K3 (`'s got` → has got, 6 holat sinaldi),
  K4 (kitob havolalari yashirildi); `tsc` va `eslint` — 0 xato.
- **2026-12-01** — B2: A1-01…A1-10 — 23 ta oʻzgarish (D01…D09) §4 boʻyicha; `tsc` 0 xato.
- **2026-12-01** — B3: A1-11…A1-20 — 29 ta oʻzgarish (D11…D20); A1-12 ga «have — got siz» qoidasi qoʻshildi; `tsc` 0 xato.
- **2026-12-01** — B4: A1-21…A1-35 — 17 ta oʻzgarish (D21…D35); `tsc` 0 xato.
- **2026-12-01** — B5: darajani aniqlash (3 gap), bosh sahifa eʼloni, eski xaritada 54 ta feʼl, manbalar hujjati (Purdue olib
  tashlandi). `uz.ts` dagi foydalanuvchining commit qilinmagan 6 qatori commit’ga kirmadi (§6 Q5).
- **2026-12-01** — B6: `npm run validate:lessons` (K5): birinchi ishga tushirishda 0 xato, 9 ogohlantirish → 7 ta yangi band
  (K6 «~» javoblar, D05-3, D12-6, D17-3, D20-3, D21-2, D25-2, D30-2) §4 ga yozilib bajarildi → 0 xato, 0 ogohlantirish.
  Ataylab buzilgan namunada hamma 12 turdagi xato ushlandi. `tsc`, `eslint`, `validate:map` — toza.
- **2026-12-01** — B7: GitHub’dagi daraxt alohida tekshirildi (`tsc`, `eslint`, `validate:lessons` 0/0, `validate:map` 0 xato).
  Jonli sayt (xarita-two.vercel.app, Supabase va boshqa tashqi soʻrovlar toʻsilgan holda) brauzerda: A1-12 qoidalarida qavs
  yoʻq va 4-qoida bor, *Malika's got…* qabul qilinadi, `~` javob koʻrinmaydi lekin qabul qilinadi, A1-19 6-savol toʻliq,
  A1-R4 testi bor, eski xaritada kitob havolasi yoʻq va 54 ta feʼl, darajani aniqlash yangilangan — 13/13 tekshiruv oʻtdi.
  **Reja bajarildi; keyingisi — §6 savollariga foydalanuvchi javobi, soʻng §7.**
- **2026-12-01** — B8: `ingliz tili/` dagi kitoblar saralandi (A1–B1 uchun 10 tasi asos, IELTS / B2+ / lugʻat / test kitoblari
  keyingi bosqichlarga). Kitoblar §6 Q1 (tartib toʻgʻri) va Q2 (*I'd like*, *could*, *Can I…?*, yoʻl soʻrash — A1 ga)
  savollariga javob berdi. Yangi ketma-ketlik — `manba/mavzular-tartibi.md`; xarita hali oʻzgarmadi.
- **2026-12-01** — B9: ketma-ketlik xaritaga kiritildi: 4 liniya · 107 bekat · 21 takrorlash (A1 39, A2 38, B1 30). Yangi A1
  bekatlarining id si barqaror (A1-36…A1-39), chunki xarita bekat raqamini joyidan oladi. A1-36 (iltimos) A1-24 dan keyin
  qoʻyildi: A1-14 da *Can I…?* ruxsat allaqachon bor, iltimosga *me / us* kerak. Tekshiruvlar: `validate:map` 0/0/0,
  `validate:lessons` 39 dars 0/0, `tsc`, `eslint`; vaqtinchalik dev serverda bekat sahifalari 200, `L2-M2` → `A2-15`.
- **2026-12-01** — B11: A1 va A2 qoidalari Headway Beginner / Elementary / Pre-Intermediate Grammar Reference, Murphy
  (*Essential Grammar in Use*), *Grammar Practice for Elementary Students*, Round-Up va Gʻapporov–Qosimova asosida qayta
  yozildi: 77 bekat · 232 qoida (`src/content/lessons/english/rules/`). Testlar, mashqlar, «Misollar» oʻzgarmadi (315 savol).
  A1-30 da 60 ta notoʻgʻri feʼl jadvali (V1 · V2 · V3 · maʼnosi). A2 bekatlarida hozircha faqat qoidalar. Tekshiruvchiga A2
  shakllari (Past Continuous, will, Present Perfect, have to, must, should, may / might, used to) bekatlari bilan qoʻshildi —
  0 xato, 0 ogohlantirish. Brauzerda (1280 / 380px) koʻrildi: 380px da jadval sahifani yonga choʻzayotgan edi — bekat sahifasi
  toʻriga `grid-cols-1`; uzun jadval qatorlari animatsiyasi 0,5 s bilan cheklandi.
- **2026-12-01** — B10 (§4 T1–T4): A2-01…A2-38 ga misollar (≈ 400 gap), 304 test savoli, 152 tarjima, 152 xatoni tuzatish, 114 soʻz
  tartibi, 114 gapirish savoli (`english/a2-g1…g4.ts`). Test turlari test kitoblaridan (shaklni tanlash, savol soʻzi, «Qaysi gap
  toʻgʻri?»), notoʻgʻri variantlar — oʻzbek oʻquvchilarining xatolari. Tekshiruvchi: 77 dars · 619 savol · 0 xato, 0 ogohlantirish
  (A2-24 da keyingi bekatning *must* i variantlardan olib tashlandi). A2 takrorlash bekatlari aralash testni oʻzi yigʻadi —
  brauzerda A2-01, A2-R1, A2-R8, A2-38 tekshirildi (380px, xato yoʻq). A1 testlari oʻzgarmadi.
- **2026-12-01** — B10 ning A1 bandi `[+]` (B2…B7 va B11 da bajarilgan edi). B1 uchun §4 U yozildi; U0 (kod) bajarildi.
  **Qolgan ish:** U1, U2, U3 (B1 qoidalari va darslari); §6 Q3, Q4, Q5; §7.
- **2026-12-01** — B12 V0, V1: tekshiruvchi takrorni oʻlchaydi (oldin 849 mashq gapining 477 tasi aynan takror edi). A1 ning
  39 bekatida tarjima, xatoni tuzatish, soʻz tartibi yangi gaplar bilan qayta yozildi: yangi vaziyat va soʻzlar (bozor, oshxona,
  poyezd, sport…), xatolar — oʻzbek oʻquvchilariniki va testdagi variantlardan boshqa. `closed` sifat sifatida passiv deb
  hisoblanmaydi. A1: 0 xato · 0 ogohlantirish.
- **2026-12-01** — B12 V2: A2 ning 38 bekatida mashqlar yangi gaplar bilan qayta yozildi (har bekatga 4 tarjima, 4 xato, 3 tartib).
  Tekshiruvchi: 77 dars · 0 xato · 0 ogohlantirish. Testlarning 130 / 619 tasi «Misollar» gapining aynan oʻzi — V3.
- **2026-12-01** — B12 V3: test gapi oʻquvchi hozirgina koʻrgan misolning aynan oʻzi boʻlmasin — 130 holat tuzatildi (A1 70, A2 60):
  «Misollar» dagi gap yangisiga almashtirildi yoki test savoli yangi gapga oʻtkazildi (variantlar va izoh mos). Tekshiruvchiga qoida qoʻshildi.
  **B12 tugadi.**
- **2026-12-01** — B13: B1-01…B1-30 — 66 qoida (oʻzbekcha qiyos, formula / jadval, ✗ → ✓, eslab qolish yoʻli), 240 test savoli,
  120 tarjima, 120 xato, 90 tartib, 90 gapirish; hammasi yangi gaplar (V qoidasi). Tekshiruvchi: B1-24 *told him not to* ni
  B1-12 ga, passiv *must be done* ni B1-07 ga qoldiradi; qoida matnidagi oʻzbek harflari ham tekshiriladi. **B13 tugadi.**
- **2026-12-01** — B14: oʻqish matnlari. Har matn bekatga bogʻlangan (`after`), tekshiruvchi uning gaplarini shu bekat grammatikasi
  bilan solishtiradi (17 matn · 0 / 0). Faktlar tekshirildi (Ichan-qalʼa — YuNESKO 1990, Registon madrasalari XV va XVII asr,
  Issiqkoʻl, shivit oshi). `uz.ts` va bekat sahifasidagi foydalanuvchining commit qilinmagan qatorlari commit’ga kirmadi (Q5).
- **2026-12-01** — B15: notoʻgʻri feʼllar sahifasi. Guruhlar avtomatik (cut–cut–cut, buy–bought–bought, come–came–come,
  go–went–gone); test variantlari: toʻgʻri shakl, -ed xatosi va shu feʼlning boshqa shakli (ikki xil yoziladigan *learnt / learned*
  variant boʻlib chiqmaydi). Hech narsa saqlanmaydi.
- **2026-12-01** — B16: tematik mavzular toʻldirildi — har haftaga lugʻat, oʻqish matni, suhbat, yodlash uchun gaplar va yozma
  ish namunasi. `data/xarita_themes.json` ga tegilmadi (mazmun egasi qarori, Q4). Brauzerda 1280 / 380 px tekshirildi.
- **2026-12-01** — B17 Z2-1: B1 ning 240 test savoli bittalab oʻqildi; ikkinchi toʻgʻri javob xavfi boʻlgan 9 savol, bitta soʻz
  tartibi mashqi, bekatlararo 13 takror va feʼllar testidagi -ed varianti tuzatildi (§9.1 Z-1…Z-7).
- **2026-12-01** — B17 Z2-2: A1, A2, B1 ning 428 ta tarjima mashqi qabul qilinadigan javoblari bilan oʻqildi; 15 tasiga tabiiy
  muqobil qoʻshildi, tekshiruv tenglashtirgichi (mum / mother, centre / center…) yozildi (§9.1 Z-8, Z-9).
- **2026-12-01** — B17 Z2-3…Z2-6: oʻqish savollari, feʼl shakllari, mavzu daftarlari qayta oʻqildi; sahifalar 380 / 1280 px,
  qorongʻi rejim, reduced motion va klaviatura bilan tekshirildi (xato yoʻq). `CLAUDE.md` yangi papkalar bilan yangilandi.
  **B12…B17 tugadi.** Ochiq: §6 Q3, Q4 (mavzular darajasi), Q5 (foydalanuvchining commit qilinmagan ishi), Q7 (B2 liniyasi); §7.
- **2026-12-01** — B18: takrorlash bekatlari oʻz aralash testini oldi (21 bekat, 222 yangi savol). Tekshiruvchi 22 ta oʻxshash yoki
  keyingi grammatikali savolni topdi — hammasi almashtirildi. Mashq boʻlimlari hali ham bekatlardan olinadi (§7).
