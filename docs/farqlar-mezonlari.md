# «Farqlar» boʻlimi mezonlari

Foydalanuvchi talabi (2026-12-08): «farqlar boʻlimini kirit: *I go to university / I am going to university / I went to
university / I have just gone to university* kabi zamon farqlari va shunga oʻxshash mavzularning farqini ajratadigan
misollar va qoidalar. Darajalarni mosla — A1 uchun shu darajaga mos gaplar boʻlsin. Mezonlarga jiddiy qara: koʻp
jihatlarda sen bularni farqlay olmay qolyapsan».

Shu sababli boʻlimning asosiy talabi — **har bir gapda faqat bitta shakl toʻgʻri boʻlsin va nima uchun aynan u
toʻgʻri ekanini gapning oʻzidagi belgi koʻrsatib tursin.** Qolgan mezonlar shundan kelib chiqadi.

Fayllar: `src/content/differences/` (maʼlumot), tekshiruv — `npm run validate:practice` (`checkDifferences` +
umumiy takror tekshiruvi). Natija **0 xato · 0 ogohlantirish**.

## 0. Manbalar

| Nima uchun | Manba |
|---|---|
| Qaysi shakllar qarama-qarshi qoʻyiladi | Murphy *Essential Grammar in Use* va uning *Supplementary Exercises* (boʻlimlar: *I am doing and I do*, *was/were and I worked*, *I do / I have done / I did*, *I am doing / I am going to do / I'll do*, *there and it*, *a/an and the*, *(a) little / (a) few*, *enough and too*); Murphy *English Grammar in Use* 5th (3–4, 10, 12–14, 19, 23, 25, 28, 31, 38, 42–43, 56–58, 61) |
| Daraja chegarasi | `docs/daraja-mezoni.md` §2.1, xarita bekatlari tartibi (`data/xarita_topics.json`), `LEVEL_RULES` |
| Lugʻat | Cambridge Starters + Movers (A1), Flyers + A2 Key (A2), B1 Preliminary (B1) — `manba/tashqi/wordlists.json` |
| Oʻzbek oʻquvchisining xatolari | `manba/tashqi/uz-interlanguage.txt` (to be ↔ to do, zamonlar), `uz-overcoming.txt` (Present Perfect oʻzbekchada oʻtgan zamon bilan tarjima qilinadi), `uz-frequent-errors.txt` (artikl, predlog, infinitiv ↔ gerund) |

Kitob matni koʻchirilmaydi; saytda kitob yoki bob raqami koʻrsatilmaydi.

## 1. Daraja (eng qatʼiy shart)

| # | Mezon | Tekshiruv |
|---|---|---|
| D1 | Har farq bitta darajada turadi va `after` bekatiga ega: farqdagi **barcha** shakllar shu bekatgacha oʻrgatilgan boʻladi. Farq sahifasidagi har bir inglizcha gap (sahna, misol, xato va toʻgʻri shakl, test) `after` bekatidan keyingi grammatikani ishlatmaydi (`LEVEL_RULES`). | xato |
| D2 | **A1 da faqat A1 shakllari:** am/is/are, Present Simple, Present Continuous, was/were, Past Simple, be going to, can/could, would like. Present Perfect (*have just gone*), *will*, Past Continuous — A2. Foydalanuvchi misolining toʻrtinchi gapi shuning uchun A1 da yoʻq, A2 dagi farqda turadi. | xato (D1 orqali) |
| D3 | Lugʻat — daraja roʻyxatidan (`daraja-mezoni.md` §2.2). Roʻyxatda yoʻq soʻz kerak boʻlsa, soʻz almashtiriladi; farq yuqori darajaga koʻchirilmaydi. | ogohlantirish |
| D4 | Uzunlik: A1 3–9 soʻz, A2 4–13, B1 6–18 (`LENGTH`). A1 da bitta sodda gap yoki *and / but / because / so* bilan ikki sodda gap; ergash gap yoʻq (`clause`). | ogohlantirish |
| D5 | Mavzular darajaga mos (`daraja-mezoni.md` §2.4): A1 — oila, uy, kun tartibi, ovqat, shahar; A2 — sayohat, sogʻliq, ish, tajriba; B1 — fikr, muammo, yangilik. | qoʻlda |

## 2. Maʼno aniqligi (farqning oʻzi)

| # | Mezon | Tekshiruv |
|---|---|---|
| M1 | **Bitta toʻgʻri javob.** Test gapida boshqa variantlarning hech biri shu kontekstda toʻgʻri boʻlmaydi. *I ___ in Tashkent (live / am living)* kabi ikkala shakl ham ishlaydigan gap yozilmaydi; kontekst (vaqt soʻzi, ikkinchi gap, vaziyat) farqni hal qiladi. | qoʻlda + `signal` |
| M2 | **Belgi gapning ichida.** Har test savolida va har sahna gapida shaklni tanlatadigan belgi bor (*every day, now, yesterday, tomorrow, just, since 2020, Look!, at the moment*, yoki maʼnoni hal qiladigan ikkinchi gap). Test izohi shu belgini «…» ichida keltiradi va u gapda haqiqatan bor. | xato |
| M3 | **Holat feʼllari** (*know, like, want, need, have* — egalik, *understand, believe, mean, belong*) Continuous shaklda kelmaydi — hatto notoʻgʻri variant sifatida ham faqat xato sifatida koʻrsatiladi. | xato (ruxsat etilgan «xato» qismidan tashqari) |
| M4 | **Tabiiy gap.** Har gapni ona tilida soʻzlashuvchi shu vaziyatda aytadi. Masalan *I have just gone to university* aytilmaydi (*gone* — «ketgan, hali u yerda»: gapirayotgan odam oʻzi haqida aytmaydi); toʻgʻrisi *She has just gone to university* yoki *I have just been to university*. *been / gone* farqi alohida (A2). | qoʻlda |
| M5 | **Bir sahna — bir vaziyat.** «Bitta vaziyat, har xil shakl» qismida (foydalanuvchi misoli shu) bir xil ega va bir xil harakat har shaklda keladi, faqat vaqt belgisi va shakl oʻzgaradi. Bu ataylab qilingan qolip: sahna ichidagi gaplar bir-biri bilan takror hisoblanmaydi (bitta element), lekin boshqa joydagi gaplar bilan solishtiriladi. | — |
| M6 | **Oʻzbekcha tarjima farqni koʻrsatadi.** Sahnaning ikki gapi bir xil oʻzbekcha tarjimaga ega boʻlmaydi (*boraman / boryapman / bordim / borish niyatidaman*). Oʻzbekchada bir xil aytiladigan joyda (Present Perfect ↔ Past Simple — ikkalasi ham «-dim») tarjimaga qavs ichida izoh qoʻshiladi: *(hozir ham shu yerda)*. | xato |
| M7 | Shakllar jadvalida har shaklning: nomi, qolipi (formula), **qachon** ishlatiladi (bir gap), belgi soʻzlari (≥ 2), oʻzbekcha mosligi. Ikki shaklning «qachon» ustuni bir-birini istisno qiladi. | xato (boʻsh maydon) |

## 3. Tuzilma (har bir farq)

| Qism | Talab |
|---|---|
| Sarlavha | oʻzbekcha nom + inglizcha qisqa koʻrinish (*I go / I'm going / I went*) |
| Asosiy fikr | 1–2 gap: farqni bir jumlada aytish («odat — har kuni; jarayon — hozir») |
| Shakllar | 2–5 shakl (M7) |
| Bitta vaziyat, har xil shakl | har shaklga bitta gap (M5), har birida belgi va «nima uchun» izohi |
| Misollar | har shaklga 2 ta yangi gap (sahnadan boshqa vaziyat) |
| Oʻzbek tilida | oʻzbekcha qanday farqlanishi va qayerda chalkashtirilishi (1–3 gap) |
| Tipik xatolar | 3 ta ✗ → ✓ (oʻzbek oʻquvchisi qiladigan xato, manba §0), har birida sabab |
| Test | 8 savol: variantlar — farqdagi shakllar; har shakl kamida 2 marta toʻgʻri javob boʻladi; izoh belgini «…» da keltiradi (M2) |

Tekshiruv (`checkDifferences`): sonlar, maydonlar, `after` — haqiqiy bekat va farqning darajasida, `stations`
`after` dan keyin emas, test javob indeksi, har shakl ≥ 2 marta javob, `___` bor, oʻzbek harflari (ʻ U+02BB, ʼ U+02BC).

## 4. Takrorlanmaslik

`sifat-mezonlari.md` §1 (T1–T6) toʻliq qoʻllanadi: farqlardagi gaplar bir-birini, suhbat / tarjima / idioma / yozish /
mavzu gaplarini va bekat darslarini takrorlamaydi. Istisno faqat M5: bitta sahnaning gaplari bir element.
Xato va toʻgʻri shakl (✗ → ✓) bitta element. T4 (bir xil uch soʻzli boshlanish) farqlarga qoʻllanmaydi: bu boʻlimda oʻrganilayotgan shakl aynan gap boshida turadi (*Would you like…*, *There is a…*), bu takror emas, mavzuning oʻzi.

## 5. Ketma-ketlik

Farqlar daraja ichida `after` bekatining tartibida turadi: oʻquvchi bekatni oʻtgach, shu bekat ochgan farqni koʻradi.
Bekat sahifasi oʻsha bekatdan keyin ochiladigan farqlarga havola beradi.

## 6. Saytda

`/xarita/english/farqlar` — roʻyxat (A1 / A2 / B1), `/xarita/english/farqlar/<id>` — bitta farq: asosiy fikr,
shakllar jadvali, sahna, misollar, oʻzbek tilida, xatolar — hammaga ochiq; test — profil bilan (boshqa mashqlar kabi).
