import type { StationLesson } from "../types.ts";
import { fm, group, mathLesson, q, rows, rule, sv, tbl, wx } from "./build.ts";

/** Line 1 — Mulohazalar mantiqi (1–2-maʼruza): D-01 … D-06. */
export const mantiq: Record<string, StationLesson> = {
  // ── D-01 Mulohaza va asosiy amallar ──
  "D-01": mathLesson({
    intro: "Mantiqning eng kichik «gʻishti» — mulohaza. Bu bekatda mulohazani taniymiz va uni toʻrtta amal bilan birlashtiramiz: ¬, ∧, ∨, ⊕.",
    rules: [
      rule(
        "Mulohaza nima?",
        "Proposition",
        "Mulohaza — rost (T) yoki yolgʻon (F) boʻla oladigan, lekin bir vaqtda ikkalasi boʻla olmaydigan [darak gap]. Uning qiymati — rostlik qiymati (truth value).\nSavol, buyruq, undov gaplar mulohaza emas: ular hech narsani tasdiqlamaydi. Oʻzgaruvchili gap (x + 1 = 2) ham mulohaza emas — x maʼlum boʻlmaguncha u na rost, na yolgʻon.\nMulohazalar p, q, r, s… harflari bilan belgilanadi. Boshqa mulohazalarga boʻlib boʻlmaydigan mulohaza atomar (sodda) mulohaza deyiladi.",
        {
          examples: [
            { en: "Toshkent — Oʻzbekiston poytaxti.", uz: "Mulohaza, qiymati T" },
            { en: "2 + 3 = 7", uz: "Mulohaza, qiymati F (yolgʻon boʻlsa ham — mulohaza!)" },
            { en: "Eshikni yoping!", uz: "Mulohaza emas — buyruq" },
            { en: "x + 1 = 2", uz: "Mulohaza emas — x nomaʼlum (bu predikat, 7-bekat)" },
          ],
          warn: "Yolgʻon gap ham mulohaza boʻladi. Testlarda «qaysi biri mulohaza emas?» savoliga koʻpincha yolgʻon tenglik (2 + 3 = 7) tuzoq qilib qoʻyiladi — u mulohaza.",
        },
      ),
      rule(
        "Inkor",
        "Negation, NOT",
        "p mulohazaning inkori ¬p («p emas», «p boʻlishi notoʻgʻri») — qiymati p ning qiymatiga [teskari] boʻlgan mulohaza.\nInkor bitta mulohazaga qoʻllanadi (unar amal), qolganlari ikkita mulohazani bogʻlaydi (binar amallar).",
        {
          formulas: [fm("¬p,  p̄,  ~p,  p′,  !p", "hammasi bir narsa: p ning inkori (!p — dasturlash tillarida)")],
          table: tbl(["p", "¬p"], rows("T F", "F T"), 1),
          warn: "«Smartfonda kamida 32 GB xotira bor» ning inkori — «32 GB dan [kam] xotira bor», «koʻp emas» emas. Inkor qilishda faqat «emas» qoʻshing va maʼnosini tekshiring.",
        },
      ),
      rule(
        "Konyunksiya",
        "Conjunction, AND",
        "p ∧ q («p va q») — [ikkalasi ham rost] boʻlgandagina rost, qolgan uch holda yolgʻon.\nOʻzbek tilida «va», «hamda», shuningdek «lekin», «ammo», «biroq» ham mantiqda ∧ boʻladi: «Quyosh chiqdi, lekin sovuq» = «Quyosh chiqdi ∧ sovuq».",
        { table: tbl(["p", "q", "p ∧ q"], rows("T T T", "T F F", "F T F", "F F F"), 2) },
      ),
      rule(
        "Dizyunksiya",
        "Disjunction, inclusive OR",
        "p ∨ q («p yoki q») — kamida bittasi rost boʻlsa rost; faqat [ikkalasi ham yolgʻon] boʻlganda yolgʻon.\nBu inklyuziv «yoki»: ikkalasi ham rost boʻlishi mumkin. «Hisob yoki informatikani oʻqigan talaba kira oladi» — ikkalasini oʻqigan ham kiradi.",
        { table: tbl(["p", "q", "p ∨ q"], rows("T T T", "T F T", "F T T", "F F F"), 2) },
      ),
      rule(
        "Eksklyuziv «yoki»",
        "Exclusive OR, XOR",
        "p ⊕ q — [aynan bittasi] rost boʻlganda rost; ikkalasi bir xil boʻlsa (TT yoki FF) yolgʻon.\nKundalik tildagi «yo… yo…» koʻpincha shu maʼnoda: «Tushlikka yo shoʻrva, yo salat» — ikkalasi birga emas.",
        {
          table: tbl(["p", "q", "p ⊕ q"], rows("T T F", "T F T", "F T T", "F F F"), 2),
          formulas: [fm("p ⊕ q ≡ (p ∨ q) ∧ ¬(p ∧ q)", "«kamida bittasi, lekin ikkalasi emas»"), fm("p ⊕ q ≡ ¬(p ↔ q)", "XOR — ekvivalensiyaning inkori")],
          tip: "∨ bilan ⊕ faqat bitta satrda farq qiladi: p = q = T. Jadvalni yodlashning eng oson yoʻli shu.",
        },
      ),
      rule(
        "Atamalar ikki tilda",
        "Terms",
        "Imtihon savollari oʻzbek va ingliz tilida beriladi. Asosiy atamalarni ikkala tilda tanib olish kerak.",
        {
          table: tbl(
            ["English", "Oʻzbekcha", "Belgi"],
            [
              ["proposition", "mulohaza", "p, q"],
              ["truth value", "rostlik qiymati", "T / F"],
              ["negation (NOT)", "inkor", "¬"],
              ["conjunction (AND)", "konyunksiya", "∧"],
              ["disjunction (OR)", "dizyunksiya", "∨"],
              ["exclusive or (XOR)", "eksklyuziv «yoki»", "⊕"],
              ["compound proposition", "murakkab mulohaza", "p ∧ ¬q …"],
            ],
            1,
          ),
        },
      ),
    ],
    examples: [
      group("prop", "Mulohazami?", [
        wx("«Soat necha boʻldi?»", "Mulohaza emas.", "Bu savol gap — u hech narsani tasdiqlamaydi, rost yoki yolgʻon deyish mumkin emas."),
        wx("«1 + 1 = 2»", "Mulohaza, qiymati T.", "Darak gap, aniq tasdiq. Tekshiramiz: 1 + 1 haqiqatan 2."),
        wx("«x + y = z»", "Mulohaza emas.", "Gapda oʻzgaruvchilar bor: x, y, z ning qiymati berilmaguncha rost-yolgʻonligini aytib boʻlmaydi."),
        wx("«Toronto — Kanada poytaxti.»", "Mulohaza, qiymati F.", "Darak gap. Kanada poytaxti — Ottava, demak gap yolgʻon, lekin baribir mulohaza."),
      ]),
      group("neg", "Inkor", [
        wx("p: «Sardorning kompyuteri Linuxda ishlaydi.» ¬p = ?", "¬p: «Sardorning kompyuteri Linuxda ishlamaydi.»", "Inkor — gapga «emas» maʼnosini qoʻshish.", "Yana bir toʻgʻri shakl: «Sardorning kompyuteri Linuxda ishlaydi, degan gap notoʻgʻri.»"),
        wx("p: «Bugun harorat 0 °C dan yuqori.» ¬p = ?", "¬p: «Bugun harorat 0 °C dan yuqori emas», yaʼni «0 °C yoki undan past».", "«Yuqori» ning inkori «past» emas — «yuqori emas» (= past yoki teng).", "Chegara holat (aynan 0 °C) inkorga kiradi."),
      ]),
      group("ops", "Qiymatini hisoblash", [
        wx("p = T, q = F. p ∧ q, p ∨ q, p ⊕ q = ?", "p ∧ q = F, p ∨ q = T, p ⊕ q = T", "∧: ikkalasi rost emas → F.", "∨: kamida bittasi (p) rost → T.", "⊕: aynan bittasi rost → T."),
        wx("p = T, q = T. p ∨ q va p ⊕ q ni solishtiring.", "p ∨ q = T, lekin p ⊕ q = F", "Ikkalasi rost: inklyuziv «yoki» uchun bu yaxshi — T.", "Eksklyuziv «yoki» ikkalasining birga rost boʻlishini taqiqlaydi — F."),
        wx("«Salat yoki shoʻrva, lekin ikkalasi emas» — qaysi amal?", "p ⊕ q", "p: salat yeydi, q: shoʻrva ichadi.", "«lekin ikkalasi emas» — aynan bittasi: bu XOR."),
      ]),
    ],
    quiz: [
      q("Qaysi biri mulohaza emas?", ["Toshkent — Oʻzbekiston poytaxti.", "2 + 3 = 7", "Eshikni yoping!", "7 > 4"], 2, "Buyruq gap hech narsani tasdiqlamaydi. 2 + 3 = 7 yolgʻon, lekin mulohaza."),
      q("p mulohazaning inkori qanday belgilanadi?", ["p ∧ q", "p ∨ q", "¬p", "p → q"], 2, "Inkor: ¬p (yoki p̄)."),
      q("p ∨ q qachon yolgʻon?", ["Ikkalasi ham rost boʻlganda", "Faqat ikkalasi ham yolgʻon boʻlganda", "Aynan bittasi rost boʻlganda", "Hech qachon"], 1, "Dizyunksiya kamida bittasi rost boʻlsa rost; faqat FF satrda yolgʻon."),
      q("p ∧ q qachon rost?", ["Kamida bittasi rost boʻlsa", "Ikkalasi ham rost boʻlsa", "Ikkalasi ham yolgʻon boʻlsa", "Aynan bittasi rost boʻlsa"], 1, "Konyunksiya faqat TT satrda rost."),
      q("p = T, q = T boʻlsa, p ⊕ q = ?", ["T", "F", "Aniqlab boʻlmaydi", "p"], 1, "XOR ikkalasi bir xil boʻlganda yolgʻon."),
      q("«x > 3» gapi haqida toʻgʻri fikr:", ["Rost mulohaza", "Yolgʻon mulohaza", "Mulohaza emas, chunki x nomaʼlum", "Tavtologiya"], 2, "Oʻzgaruvchi qiymati berilmaguncha gap rost ham, yolgʻon ham emas."),
      q("«Kamida 32 GB xotira bor» ning inkori:", ["Kamida 32 GB xotira yoʻq — 32 GB dan kam", "32 GB dan koʻp xotira bor", "Aynan 32 GB xotira bor", "64 GB xotira bor"], 0, "«≥ 32» ning inkori «< 32»."),
      q("«Quyosh chiqdi, lekin sovuq» mantiqda qaysi amal?", ["p ∨ q", "p ∧ q", "p ⊕ q", "¬p ∧ q"], 1, "«lekin», «ammo» mantiqda «va» kabi: ikkala qism ham tasdiqlanadi."),
      q("Ikki mulohazadan ∨ va ⊕ jadvallari nechta satrda farq qiladi?", ["0", "1", "2", "4"], 1, "Faqat p = q = T satrida: ∨ → T, ⊕ → F."),
      q("Which connective is «exclusive or»?", ["∧", "∨", "⊕", "¬"], 2, "Exclusive or = XOR = ⊕."),
    ],
    solve: [
      sv("Quyidagilardan qaysilari mulohaza? a) «Buni diqqat bilan oʻqing.» b) «4 + x = 5.» c) «Oy Yerning yoʻldoshi.» d) «2 + 2 = 3.»", "c (T) va d (F) — mulohaza; a va b — yoʻq.", "a — buyruq.", "b — oʻzgaruvchi bor.", "c va d — darak gaplar, qiymati aniq."),
      sv("p = F, q = T. Hisoblang: ¬p, p ∧ q, p ∨ q, p ⊕ q, ¬p ∧ q.", "T, F, T, T, T", "¬p = ¬F = T.", "p ∧ q: p yolgʻon → F.", "p ∨ q: q rost → T.", "p ⊕ q: aynan bittasi rost → T.", "¬p ∧ q = T ∧ T = T."),
      sv("p: «Men kinoga boraman», q: «Men kitob oʻqiyman». «Men kinoga ham bormayman, kitob ham oʻqimayman» ni yozing.", "¬p ∧ ¬q", "«ham … ham emas» — ikkala inkor bir vaqtda: konyunksiya."),
      sv("p ⊕ q ≡ (p ∨ q) ∧ ¬(p ∧ q) ekanini jadval bilan tekshiring.", "Toʻrtala satrda ustunlar bir xil: F, T, T, F.", "TT: (T) ∧ ¬(T) = F.", "TF: (T) ∧ ¬(F) = T.", "FT: (T) ∧ ¬(F) = T.", "FF: (F) ∧ … = F."),
    ],
  }),

  // ── D-02 Implikatsiya va ekvivalensiya ──
  "D-02": mathLesson({
    intro: "«Agar …, u holda …» — matematikaning asosiy jumlasi. Uning rostlik jadvali koʻpchilikni hayron qoldiradi: yolgʻon shartdan har narsa kelib chiqadi.",
    rules: [
      rule(
        "Implikatsiya",
        "Conditional statement, implication",
        "p → q («agar p, u holda q») — faqat [p rost, q yolgʻon] boʻlganda yolgʻon; qolgan uch holda rost.\np — shart (gipoteza, antetsedent), q — xulosa (konsekvent).\nNega F → … rost? Vaʼdani tasavvur qiling: «Agar imtihondan 5 olsang, telefon olib beraman». Siz 5 olmadingiz — ota-ona telefon olib bersa ham, bermasa ham vaʼdani buzmadi. Vaʼda faqat 5 olib, telefon olmaganingizda buziladi.",
        {
          table: tbl(["p", "q", "p → q"], rows("T T T", "T F F", "F T T", "F F T"), 2),
          formulas: [fm("p → q ≡ ¬p ∨ q", "imtihonda eng koʻp soʻraladigan teng kuchlilik"), fm("¬(p → q) ≡ p ∧ ¬q", "implikatsiya faqat shu holda buziladi")],
          warn: "p → q va q → p — boshqa-boshqa mulohazalar. «Agar yomgʻir yogʻsa, yer hoʻl» rost, lekin «agar yer hoʻl boʻlsa, yomgʻir yogʻgan» shart emas (suv sepilgan boʻlishi mumkin).",
        },
      ),
      rule(
        "Implikatsiyani aytish usullari",
        "Ways to express p → q",
        "Bir xil p → q ni koʻp xil aytish mumkin. Eng muhimlari — «yetarli» va «zarur»:\n• p — q uchun [yetarli] shart: p boʻlsa, q albatta boʻladi.\n• q — p uchun [zarur] shart: q boʻlmasa, p boʻla olmaydi.\n«faqat agar» (only if) ham → beradi: «p faqat agar q boʻlsa» = p → q. Diqqat: «q, agar p» ham p → q.",
        {
          table: tbl(
            ["Ibora", "Mantiqiy shakli"],
            [
              ["agar p, u holda q", "p → q"],
              ["q, agar p boʻlsa", "p → q"],
              ["p faqat agar q boʻlsa (only if)", "p → q"],
              ["p — q uchun yetarli", "p → q"],
              ["q — p uchun zarur", "p → q"],
              ["q, qachonki p", "p → q"],
              ["q, agar ¬p boʻlmasa (unless)", "¬p → q"],
            ],
            1,
          ),
          tip: "«Zarur» soʻzi qayerda turgan boʻlsa, oʻsha mulohaza → ning [oʻng] tomoniga yoziladi.",
        },
      ),
      rule(
        "Teskari, kontrapozitiv, inversiya",
        "Converse, contrapositive, inverse",
        "p → q dan uchta yangi implikatsiya hosil boʻladi:\n• teskari (converse): q → p\n• kontrapozitiv (contrapositive): ¬q → ¬p\n• inversiya (inverse): ¬p → ¬q\nFaqat [kontrapozitiv] asl implikatsiyaga teng kuchli. Teskari va inversiya bir-biriga teng kuchli (biri ikkinchisining kontrapozitivi), lekin asliga emas.",
        {
          formulas: [fm("p → q ≡ ¬q → ¬p", "kontrapozitiv — 11-bekatdagi isbot usulining asosi"), fm("q → p ≡ ¬p → ¬q", "teskari ≡ inversiya")],
          warn: "Eng koʻp xato: teskarisini asl bilan bir deb oʻylash. «Agar n 4 ga boʻlinsa, n juft» rost; teskarisi «agar n juft boʻlsa, 4 ga boʻlinadi» — yolgʻon (n = 6).",
        },
      ),
      rule(
        "Ekvivalensiya",
        "Biconditional, iff",
        "p ↔ q («p faqat va faqat q boʻlsa», if and only if, iff) — p va q ning qiymatlari [bir xil] boʻlganda rost.\nBu ikki tomonga implikatsiya: p → q ham, q → p ham bajariladi. «Samolyotga faqat va faqat chipta sotib olsangizgina chiqasiz».",
        {
          table: tbl(["p", "q", "p ↔ q"], rows("T T T", "T F F", "F T F", "F F T"), 2),
          formulas: [fm("p ↔ q ≡ (p → q) ∧ (q → p)"), fm("p ↔ q ≡ (p ∧ q) ∨ (¬p ∧ ¬q)"), fm("p ↔ q ≡ ¬(p ⊕ q)", "XNOR: XOR ning inkori")],
          tip: "Kundalik tilda «agar» koʻpincha aslida «faqat va faqat agar» maʼnosida ishlatiladi. Matematikada esa ular farq qiladi — matnda «faqat va faqat» deyilmagan boʻlsa, → oling.",
        },
      ),
      rule(
        "Dasturlashdagi if",
        "if p then S",
        "Dasturdagi «if p then S» da p — mulohaza (shart), S esa mulohaza emas, [buyruqlar] toʻplami: p rost boʻlsa S bajariladi, yolgʻon boʻlsa — yoʻq. Shuning uchun dasturdagi if mantiqdagi → bilan bir xil narsa emas, faqat oʻxshash.",
        {
          examples: [
            { en: "if 2 + 2 = 4 then x := x + 1", uz: "Shart rost: x bittaga oshadi" },
            { en: "if 2 + 2 = 5 then x := x + 1", uz: "Shart yolgʻon: x oʻzgarmaydi" },
          ],
        },
      ),
    ],
    examples: [
      group("tv", "Qiymati", [
        wx("«Agar 2 + 2 = 5 boʻlsa, Oy pishloqdan yasalgan» — rostmi?", "Rost.", "Shart p: 2 + 2 = 5 — yolgʻon.", "F → har qanday q = T (vaʼda buzilmadi)."),
        wx("«Agar 1 < 2 boʻlsa, 3 < 1» — rostmi?", "Yolgʻon.", "p: 1 < 2 — rost.", "q: 3 < 1 — yolgʻon.", "T → F = F."),
      ]),
      group("say", "Tarjima", [
        wx("p: «Sardor diskretni oʻrganadi», q: «Sardor yaxshi ish topadi». p → q ni oʻzbekcha 3 xil ayting.", "«Agar Sardor diskretni oʻrgansa, yaxshi ish topadi»; «Yaxshi ish topishi uchun diskretni oʻrganishi yetarli»; «Sardor yaxshi ish topadi, qachonki diskretni oʻrgansa».", "Shart (p) — yetarli shart, xulosa (q) — zarur shart."),
        wx("«Siz saylovda ovoz bera olasiz, faqat agar 18 yoshga toʻlgan boʻlsangiz.» v: ovoz bera olasiz, a: 18 ga toʻlgansiz.", "v → a", "«faqat agar» (only if) dan keyingi qism → ning oʻng tomoniga oʻtadi.", "Diqqat: a → v emas — 18 ga toʻlgan har kim ham ovoz bera olmaydi (masalan, roʻyxatda yoʻq)."),
        wx("«Hosil yaxshi boʻlishi uchun yomgʻir zarur.» h, y.", "h → y", "«zarur» — y. Zarur shart → ning oʻng tomonida."),
      ]),
      group("conv", "Teskari / kontrapozitiv / inversiya", [
        wx("«Yomgʻir yogʻsa, uy jamoasi yutadi.» Uchala bogʻliq mulohazani yozing.", "Teskari: «Jamoa yutsa, yomgʻir yogʻgan». Kontrapozitiv: «Jamoa yutmasa, yomgʻir yogʻmagan». Inversiya: «Yomgʻir yogʻmasa, jamoa yutmaydi».", "p: yomgʻir yogʻadi, q: jamoa yutadi.", "q → p, ¬q → ¬p, ¬p → ¬q.", "Faqat kontrapozitiv asl gapga teng kuchli."),
        wx("p → q yolgʻon boʻlsa, kontrapozitiv ¬q → ¬p qanday?", "Yolgʻon.", "p → q yolgʻon ⇒ p = T, q = F.", "¬q = T, ¬p = F ⇒ T → F = F.", "Teng kuchli formulalar har doim bir xil qiymatda."),
      ]),
    ],
    quiz: [
      q("p → q qachon yolgʻon?", ["p = T, q = T", "p = T, q = F", "p = F, q = T", "p = F, q = F"], 1, "Implikatsiya faqat rost shartdan yolgʻon xulosa chiqqanda yolgʻon."),
      q("p → q qaysi ifodaga teng kuchli?", ["¬p ∨ q", "p ∨ ¬q", "¬p ∧ q", "p ∧ ¬q"], 0, "p → q ≡ ¬p ∨ q."),
      q("p → q ning kontrapozitivi:", ["q → p", "¬p → ¬q", "¬q → ¬p", "¬q ∧ p"], 2, "Kontrapozitiv: xulosaning inkoridan shartning inkoriga."),
      q("Asl implikatsiyaga qaysi biri teng kuchli?", ["Teskarisi", "Inversiyasi", "Kontrapozitivi", "Hech biri"], 2, "Faqat kontrapozitiv: p → q ≡ ¬q → ¬p."),
      q("«p — q uchun zarur shart» qanday yoziladi?", ["p → q", "q → p", "p ↔ q", "¬p → q"], 1, "Zarur shart → ning oʻng tomonida: q → p."),
      q("p ↔ q qachon rost?", ["p va q bir xil qiymatda", "Aynan bittasi rost", "Faqat ikkalasi rost", "Faqat ikkalasi yolgʻon"], 0, "Ekvivalensiya qiymatlar teng boʻlganda rost (TT va FF)."),
      q("¬(p → q) ≡ ?", ["¬p → ¬q", "p ∧ ¬q", "¬p ∧ q", "¬p ∨ ¬q"], 1, "¬(¬p ∨ q) = p ∧ ¬q (De Morgan)."),
      q("«Agar 2 + 2 = 5 boʻlsa, men — Napoleonman» rostmi?", ["Rost", "Yolgʻon", "Mulohaza emas", "Aniqlab boʻlmaydi"], 0, "Shart yolgʻon — implikatsiya rost."),
      q("«p faqat agar q boʻlsa» (p only if q) ning shakli:", ["q → p", "p → q", "p ↔ q", "¬q → p"], 1, "«only if» dan keyingi qism xulosa: p → q."),
      q("What is the converse of p → q?", ["¬q → ¬p", "q → p", "¬p → ¬q", "p ∧ q"], 1, "Converse = teskari: q → p."),
    ],
    solve: [
      sv("«Agar n 6 ga boʻlinsa, n 3 ga boʻlinadi.» Teskarisini, kontrapozitivini, inversiyasini yozing va qiymatini ayting (n — butun son).", "Teskari: 3 ga boʻlinsa → 6 ga (yolgʻon, n = 3). Kontrapozitiv: 3 ga boʻlinmasa → 6 ga boʻlinmaydi (rost). Inversiya: 6 ga boʻlinmasa → 3 ga boʻlinmaydi (yolgʻon, n = 9).", "Asl gap rost: 6 = 2·3.", "Kontrapozitiv asl bilan teng kuchli — rost.", "Teskari va inversiyaga qarshi misol topiladi."),
      sv("p → q, q → p va p ↔ q uchun bitta jadval tuzing.", "p→q: T F T T; q→p: T T F T; p↔q: T F F T.", "Satrlar tartibi: TT, TF, FT, FF.", "p ↔ q ustuni — oldingi ikki ustunning ∧ i."),
      sv("«Agar sen yugursang, avtobusga ulgurasan» — p → q. Inkorini oʻzbekcha yozing.", "«Sen yugurasan, lekin avtobusga ulgurmaysan.»", "¬(p → q) ≡ p ∧ ¬q.", "Implikatsiyaning inkori — yana implikatsiya emas, konyunksiya!"),
      sv("«Xavfsiz parol uchun kamida 8 belgi zarur.» Mantiq tilida yozing (x: parol xavfsiz, s: kamida 8 belgi).", "x → s", "Zarur shart (s) — oʻng tomonda.", "8 belgi boʻlishi xavfsizlik uchun yetarli emas: x ↔ s emas."),
    ],
  }),

  // ── D-03 Rostlik jadvallari, ustuvorlik, bitlar ──
  "D-03": mathLesson({
    intro: "Har qanday murakkab mulohazaning qiymatini rostlik jadvali bilan topamiz. Bu bekatda jadvalni tez va xatosiz tuzishni, amallar tartibini va kompyuterdagi bit amallarini oʻrganamiz.",
    rules: [
      rule(
        "Rostlik jadvali qanday tuziladi?",
        "Truth table",
        "1) Oʻzgaruvchilar sonini sanang: n ta boʻlsa, jadvalda [2ⁿ satr] boʻladi.\n2) Birinchi ustunda T va F yarmidan, ikkinchisida choragidan … almashadi (TTFF, TFTF) — shunda birorta holat tushib qolmaydi.\n3) Har bir kichik ifodaga alohida ustun oching, ichkaridan tashqariga hisoblang.\n4) Oxirgi ustun — butun formulaning qiymati.",
        {
          formulas: [fm("satrlar soni = 2ⁿ", "n = 2 → 4, n = 3 → 8, n = 4 → 16")],
          table: tbl(
            ["p", "q", "¬q", "p ∨ ¬q", "p ∧ q", "(p ∨ ¬q) → (p ∧ q)"],
            rows("T T F T T T", "T F T T F F", "F T F F F T", "F F T T F F"),
            5,
          ),
        },
      ),
      rule(
        "Amallar ustuvorligi",
        "Precedence of operators",
        "Qavs boʻlmasa, amallar shu tartibda bajariladi: ¬ → ∧ → ∨ → (→) → ↔. Inkor eng kuchli, ekvivalensiya eng kuchsiz.\nMasalan, p ∧ q ∨ r = (p ∧ q) ∨ r, va p ∨ q → r = (p ∨ q) → r.",
        {
          table: tbl(["Amal", "Ustuvorlik"], [["¬", "1 (birinchi)"], ["∧", "2"], ["∨", "3"], ["→", "4"], ["↔", "5 (oxirgi)"]], 0),
          warn: "¬p ∧ q — bu (¬p) ∧ q, ¬(p ∧ q) emas. Inkor faqat oʻzidan keyingi bitta harfga tegishli, qavs qoʻyilmasa.",
          tip: "Shubha boʻlsa — qavs qoʻying. Qavs hech qachon xato emas.",
        },
      ),
      rule(
        "Bit va bit amallari",
        "Bits and bit operations",
        "Kompyuter maʼlumotni bitlarda saqlaydi: bit — 0 yoki 1 (binary digit, atamani 1946-yilda Jon Tyuki kiritgan). Mantiq bilan moslik: [T ↔ 1, F ↔ 0].\nBit amallari mantiqiy amallarning oʻzi: OR = ∨, AND = ∧, XOR = ⊕. Dasturlashda: | (OR), & (AND), ^ (XOR), ~ (NOT).",
        {
          table: tbl(["x", "y", "x ∨ y", "x ∧ y", "x ⊕ y"], rows("0 0 0 0 0", "0 1 1 0 1", "1 0 1 0 1", "1 1 1 1 0")),
        },
      ),
      rule(
        "Bitlar satri",
        "Bit string",
        "Bitlar satri — bitlar ketma-ketligi; uzunligi — bitlar soni (101010011 — uzunligi 9). Bir xil uzunlikdagi ikki satrga bit amali [har bir oʻrinda alohida] qoʻllanadi (bitwise).",
        {
          table: tbl(
            ["", "Satr"],
            [
              ["x", "01 1011 0110"],
              ["y", "11 0001 1101"],
              ["x OR y", "11 1011 1111"],
              ["x AND y", "01 0001 0100"],
              ["x XOR y", "10 1010 1011"],
            ],
            1,
          ),
          tip: "XOR bilan bir xil satrni ikki marta qoʻllasangiz, asli qaytadi: (x ⊕ k) ⊕ k = x. Oddiy shifrlash shu gʻoyaga tayanadi.",
        },
      ),
    ],
    examples: [
      group("tt", "Jadval", [
        wx("¬p ∨ q va p → q ning jadvallarini solishtiring.", "Ikkala ustun: T, F, T, T — teng kuchli.", "¬p: F, F, T, T.", "¬p ∨ q: T, F, T, T.", "p → q: T, F, T, T."),
        wx("p, q, r uchun p ∧ (q ∨ r) jadvalida nechta satr va nechta T?", "8 satr, 3 ta T.", "2³ = 8.", "p = F boʻlgan 4 satrda natija F.", "p = T da q ∨ r: TT, TF, FT → T; FF → F. Demak 3 ta T."),
      ]),
      group("prec", "Ustuvorlik", [
        wx("p ∨ q ∧ r ni qavslar bilan yozing.", "p ∨ (q ∧ r)", "∧ ∨ dan oldin bajariladi."),
        wx("¬p ∧ q → r ni qavslar bilan yozing.", "((¬p) ∧ q) → r", "Avval ¬, keyin ∧, oxirida →."),
        wx("p = T, q = F, r = F: p ∨ q ∧ r = ?", "T", "q ∧ r = F.", "p ∨ F = T. (Agar chapdan oʻngga hisoblasangiz (T ∨ F) ∧ F = F chiqardi — bu xato!)"),
      ]),
      group("bits", "Bitlar", [
        wx("1011 AND 0110, 1011 OR 0110, 1011 XOR 0110", "0010, 1111, 1101", "Har bir ustunni alohida hisoblang:", "1∧0, 0∧1, 1∧1, 1∧0 → 0010.", "XOR: farq qilgan oʻrinlarda 1 → 1101."),
        wx("x = 1010 0101 kalit k = 1111 0000 bilan XOR qilindi. Natija va uni qayta XOR qilsak?", "0101 0101; qayta XOR → 1010 0101 (asli).", "x ⊕ k: chap yarmi teskari boʻladi, oʻng yarmi oʻzgarmaydi.", "(x ⊕ k) ⊕ k = x ⊕ (k ⊕ k) = x ⊕ 0 = x."),
      ]),
    ],
    quiz: [
      q("3 ta oʻzgaruvchili formulaning rostlik jadvalida nechta satr?", ["3", "6", "8", "9"], 2, "2³ = 8."),
      q("Kompyuterda T va F odatda qaysi bitlarga mos?", ["T ↔ 0, F ↔ 1", "T ↔ 1, F ↔ 0", "T ↔ 1, F ↔ 1", "T ↔ 0, F ↔ 0"], 1, "Rost — 1, yolgʻon — 0."),
      q("Qaysi amal eng birinchi bajariladi?", ["∧", "∨", "¬", "→"], 2, "Inkor eng yuqori ustuvorlikka ega."),
      q("p ∧ q ∨ r qanday oʻqiladi?", ["p ∧ (q ∨ r)", "(p ∧ q) ∨ r", "p ∨ (q ∧ r)", "¬(p ∧ q) ∨ r"], 1, "∧ ∨ dan kuchliroq."),
      q("0110 XOR 1100 = ?", ["1010", "0100", "1110", "0010"], 0, "Farq qiladigan oʻrinlarda 1: 1010."),
      q("1101 AND 1011 = ?", ["1111", "1001", "0110", "1011"], 1, "Ikkalasida ham 1 boʻlgan oʻrinlar: 1001."),
      q("101010011 bitlar satrining uzunligi:", ["5", "8", "9", "10"], 2, "Bitlar sanaladi: 9 ta."),
      q("p = F, q = T, r = T. ¬p ∧ q → ¬r = ?", ["T", "F", "Aniqlab boʻlmaydi", "q"], 1, "((¬p) ∧ q) = T ∧ T = T; ¬r = F; T → F = F."),
      q("4 ta oʻzgaruvchili jadvalda birinchi ustunda T va F qanday almashadi?", ["Har satrda", "Har 2 satrda", "Har 4 satrda", "8 tadan"], 3, "16 satrning yarmi — 8 ta T, keyin 8 ta F."),
      q("What is the bitwise OR of 0011 and 0101?", ["0001", "0111", "0110", "1000"], 1, "OR: kamida bittasida 1 → 0111."),
    ],
    solve: [
      sv("(p → q) ∧ (q → p) uchun rostlik jadvalini tuzing va qaysi amalga tengligini ayting.", "T, F, F, T — bu p ↔ q.", "p → q: T F T T.", "q → p: T T F T.", "∧: T F F T."),
      sv("(p ⊕ q) → r jadvalida nechta F bor?", "2 ta.", "8 satr.", "Implikatsiya F faqat p ⊕ q = T va r = F boʻlganda.", "p ⊕ q = T: TF va FT holatlar; r = F bilan — 2 satr."),
      sv("x = 1110 0011, y = 0101 1010. x AND y, x OR y, x XOR y.", "0100 0010, 1111 1011, 1011 1001", "Har ustunni alohida hisoblang."),
      sv("p ∨ ¬q ∧ r ni qavslar bilan yozing va p = F, q = F, r = T da hisoblang.", "p ∨ ((¬q) ∧ r) = T", "¬q = T.", "T ∧ r = T.", "F ∨ T = T."),
    ],
  }),

  // ── D-04 Tarjima, spetsifikatsiya, jumboqlar ──
  "D-04": mathLesson({
    intro: "Mantiqning amaliy kuchi — noaniq gapni aniq formulaga aylantirish. Bu bekatda tabiiy tildagi gaplarni, tizim talablarini va qidiruv soʻrovlarini mantiq tiliga oʻgiramiz, jumboqlarni yechamiz.",
    rules: [
      rule(
        "Gapni formulaga oʻgirish",
        "Translating English sentences",
        "1) Atomar mulohazalarni ajrating va harf bilan belgilang (inkorsiz shaklda!).\n2) Bogʻlovchilarni toping: va / lekin → ∧, yoki → ∨, agar…u holda / faqat agar → →, faqat va faqat → ↔, emas → ¬.\n3) Qavslarni maʼnoga qarab qoʻying.\nMisol: «Kampusdan Internetga faqat informatika talabasi boʻlsangiz yoki birinchi kurs boʻlmasangiz kira olasiz» → [a → (c ∨ ¬f)].",
        {
          warn: "Harflarni inkor gapga bermang: «f: siz birinchi kurs emassiz» oʻrniga «f: siz birinchi kurssiz» deb, keyin ¬f yozing. Aks holda ikki karra inkorda adashasiz.",
        },
      ),
      rule(
        "Tizim spetsifikatsiyalari",
        "System specifications",
        "Muhandislar talablarni tabiiy tilda oladi va ularni aniq mantiqiy formulalarga aylantiradi. «Fayl tizimi toʻla boʻlganda avtomatik javob yuborilmaydi» → [q → ¬p] (q: fayl tizimi toʻla, p: avtomatik javob yuboriladi).\nSpetsifikatsiyalar toʻplami izchil (consistent) deyiladi, agar ularning [hammasini bir vaqtda rost] qiladigan qiymatlar mavjud boʻlsa. Izchil boʻlmagan talablar bilan dastur yozib boʻlmaydi.",
        {
          examples: [
            { en: "p ∨ q,  ¬p,  p → q", uz: "Izchil: p = F, q = T da uchalasi ham rost" },
            { en: "p ∨ q,  ¬p,  q → p", uz: "Izchil emas: ¬p ⇒ p = F; p ∨ q ⇒ q = T; q → p = T → F = F" },
          ],
        },
      ),
      rule(
        "Bul qidiruvi",
        "Boolean searches",
        "Qidiruv tizimlari va maʼlumotlar bazalari mantiqiy bogʻlovchilarni ishlatadi: AND — ikkala soʻz ham boʻlsin, OR — kamida bittasi, NOT (yoki −) — bu soʻz boʻlmasin. Iqtibos (\"…\") — soʻzlar birikma sifatida.\nMasalan: \"New Mexico\" AND universities; (Toshkent OR Samarqand) AND universitet NOT xususiy.",
      ),
      rule(
        "Ritsarlar va firibgarlar",
        "Knights and knaves",
        "Ritsar doim rost, firibgar doim yolgʻon gapiradi. Usul: har bir kishi uchun harf oling (p: A ritsar). Kishi gapirsa, [p ↔ (uning gapi)] — ritsar boʻlsa gap rost, firibgar boʻlsa yolgʻon. Keyin barcha imkoniyatlarni tekshiring.\nMasalan, A: «B — ritsar», B: «Biz qarama-qarshi turdamiz». Javob: ikkalasi ham firibgar. (Agar A ritsar boʻlsa, B ham ritsar, lekin B ning gapi yolgʻon chiqadi — zid. Demak A firibgar, B ham firibgar; B ning gapi yolgʻon — haqiqatan ikkalasi bir turda.)",
        { tip: "Jumboqni tez yechish: barcha 2ⁿ imkoniyatni kichik jadvalga yozing va har birini gaplar bilan solishtiring." },
      ),
      rule(
        "Sxemaga birinchi qadam",
        "Logic circuits",
        "Mantiqiy formula elektron sxema sifatida ham yashaydi: kirishlar — bitlar, darvozalar — NOT (¬), AND (∧), OR (∨), chiqish — natija. Masalan (p ∧ ¬q) ∨ ¬r: q va r inverterdan oʻtadi, p bilan ¬q — AND ga, natija va ¬r — OR ga. Bu mavzu 18-bekatda toʻliq oʻrganiladi.",
      ),
    ],
    examples: [
      group("tr", "Tarjima", [
        wx("«Agar siz 1,2 m dan past boʻlsangiz va 16 yoshdan katta boʻlmasangiz, attraksionga chiqa olmaysiz.» q: chiqa olasiz, r: 1,2 m dan pastsiz, s: 16 dan kattasiz.", "(r ∧ ¬s) → ¬q", "Shart: «past» (r) va «katta emas» (¬s).", "Xulosa: «chiqa olmaysiz» — ¬q."),
        wx("«Siz faqat parolni bilsangizgina tizimga kira olasiz.» k: kira olasiz, p: parolni bilasiz.", "k → p", "«faqat … gina» (only if) — p zarur shart."),
      ]),
      group("spec", "Spetsifikatsiya", [
        wx("Izchilmi? «Diagnostika xabari bufer yoki qayta uzatishda saqlanadi.» «Xabar buferda emas.» «Xabar buferda boʻlsa, qayta uzatiladi.»", "Izchil: b = F, r = T.", "b: buferda, r: qayta uzatiladi: b ∨ r, ¬b, b → r.", "¬b ⇒ b = F; b ∨ r ⇒ r = T; b → r = F → T = T.", "Hammasi rost — izchil."),
      ]),
      group("puzzle", "Jumboq", [
        wx("Uch sandiq, xazina bittasida. Yozuvlar: 1-sandiq «bu sandiq boʻsh», 2-sandiq «bu sandiq boʻsh», 3-sandiq «xazina 2-sandiqda». Faqat bitta yozuv rost. Xazina qayerda?", "1-sandiqda.", "pᵢ: xazina i-sandiqda. Yozuvlar: ¬p₁, ¬p₂, p₂.", "¬p₂ va p₂ dan aynan bittasi rost — demak 1-yozuv (¬p₁) yolgʻon boʻlishi shart.", "¬p₁ yolgʻon ⇒ p₁ rost: xazina 1-sandiqda (2-sandiq yozuvi — yagona rost)."),
        wx("A: «Men firibgarman yoki B ritsar.» A va B kim?", "Ikkalasi ham ritsar.", "Agar A firibgar boʻlsa, gapining birinchi qismi rost boʻlib qoladi — gap rost; firibgar rost gapira olmaydi. Demak A ritsar.", "A ritsar ⇒ gap rost; «men firibgarman» yolgʻon ⇒ «B ritsar» rost."),
      ]),
    ],
    quiz: [
      q("«Siz kira olasiz (a) faqat informatika talabasi (c) yoki 1-kurs emas (f) boʻlsangiz» ning formulasi:", ["a → (c ∨ ¬f)", "(c ∨ ¬f) → a", "a ∧ (c ∨ f)", "a ↔ c"], 0, "«faqat agar» — oʻng tomondagi shart zarur: a → (c ∨ ¬f)."),
      q("«Fayl tizimi toʻla (q) boʻlganda avtomatik javob yuborilmaydi (p)»:", ["p → q", "q → ¬p", "¬q → p", "q ∧ p"], 1, "Shart — q, xulosa — ¬p."),
      q("Spetsifikatsiyalar qachon izchil?", ["Hammasi tavtologiya boʻlsa", "Hammasini bir vaqtda rost qiladigan qiymatlar bor boʻlsa", "Kamida bittasi rost boʻlsa", "Hech biri yolgʻon boʻlmasa"], 1, "Izchillik — birgalikda bajariluvchanlik."),
      q("p ∨ q, ¬p, ¬q — izchilmi?", ["Ha", "Yoʻq", "Faqat p = T da", "Faqat q = T da"], 1, "¬p, ¬q ⇒ p = q = F ⇒ p ∨ q = F."),
      q("Bul qidiruvida «NOT» nimani bildiradi?", ["Soʻz boʻlishi shart", "Soʻz boʻlmasligi kerak", "Kamida bitta soʻz", "Soʻzlar birikmasi"], 1, "NOT bu soʻz qatnashgan natijalarni chiqarib tashlaydi."),
      q("Ritsar A shunday dedi: «Men firibgarman». Bu holat:", ["Mumkin", "Mumkin emas", "A firibgar boʻlsa mumkin", "Faqat B ga bogʻliq"], 1, "Ritsar yolgʻon gapirmaydi, firibgar rost gapirmaydi — hech kim buni ayta olmaydi."),
      q("«Kun quyoshli va issiq emas» ni yozing (s: quyoshli, h: issiq).", ["s ∧ ¬h", "¬(s ∧ h)", "s ∨ ¬h", "¬s ∧ h"], 0, "«emas» faqat «issiq» ga tegishli."),
      q("«Sen kino koʻrasan, agar uy vazifasini bajarsang» (k, u):", ["k → u", "u → k", "k ∧ u", "k ↔ u"], 1, "«q, agar p» = p → q: u → k."),
      q("A: «B — ritsar». B: «Biz qarama-qarshi turdamiz». A va B kim?", ["Ikkalasi ritsar", "A ritsar, B firibgar", "A firibgar, B ritsar", "Ikkalasi firibgar"], 3, "A ritsar boʻlsa B ritsar, lekin B ning gapi yolgʻon chiqadi. Demak ikkalasi firibgar."),
      q("Which search returns pages with BOTH words?", ["cats OR dogs", "cats AND dogs", "cats NOT dogs", "\"cats dogs\" OR"], 1, "AND — ikkala soʻz ham boʻlishi kerak."),
    ],
    solve: [
      sv("«Agar telefon zaryadsiz boʻlsa yoki internet yoʻq boʻlsa, xabar yuborilmaydi.» z, i, x bilan yozing.", "(z ∨ ¬i) → ¬x", "z: zaryadsiz, i: internet bor, x: xabar yuboriladi.", "«internet yoʻq» — ¬i."),
      sv("Izchilmi: «Tizim qulf holatida (q) boʻlsa, yangi xabar navbatga qoʻyilmaydi (n)». «Tizim qulf holatida emas». «Yangi xabar navbatga qoʻyiladi yoki tizim qulf holatida».", "Izchil: q = F, n = T.", "Talablar: q → ¬n, ¬q, n ∨ q.", "¬q ⇒ q = F.", "n ∨ q ⇒ n = T.", "Tekshiruv: q → ¬n = F → F = T. Uchala talab ham rost — demak izchil."),
      sv("A: «Ikkimizdan kamida bittamiz firibgar». A va B kim?", "A — ritsar, B — firibgar.", "A firibgar boʻlsa, gap rost chiqadi — mumkin emas.", "A ritsar ⇒ gap rost ⇒ kimdir firibgar ⇒ bu B."),
      sv("Kutubxona katalogida «diskret matematika» boʻyicha, lekin «olimpiada» soʻzi boʻlmagan kitoblarni qidirish soʻrovini yozing.", "\"diskret matematika\" AND NOT olimpiada", "Iqtibos — birikma; NOT — chiqarib tashlash."),
    ],
  }),

  // ── D-05 Tavtologiya, ziddiyat, teng kuchlilik ──
  "D-05": mathLesson({
    intro: "Baʼzi formulalar har doim rost, baʼzilari hech qachon. Ikki formula esa tashqi koʻrinishi har xil boʻlsa ham, aynan bir xil «ishlashi» mumkin — bu teng kuchlilik, soddalashtirishning asosi.",
    rules: [
      rule(
        "Tavtologiya, ziddiyat, ehtimoliy formula",
        "Tautology, contradiction, contingency",
        "• Tavtologiya — [barcha satrlarda T] boʻlgan formula: p ∨ ¬p.\n• Ziddiyat (contradiction) — barcha satrlarda F: p ∧ ¬p.\n• Ehtimoliy formula (contingency) — na tavtologiya, na ziddiyat: baʼzi satrda T, baʼzisida F (masalan, p → q).",
        {
          table: tbl(["p", "¬p", "p ∨ ¬p", "p ∧ ¬p"], rows("T F T F", "F T T F")),
          formulas: [fm("p ∨ ¬p ≡ T", "uchinchisi istisno qonuni"), fm("p ∧ ¬p ≡ F", "ziddiyat qonuni")],
        },
      ),
      rule(
        "Mantiqiy ekvivalentlik",
        "Logical equivalence",
        "F va G formulalar [barcha qiymatlarda bir xil natija] bersa, ular teng kuchli: F ≡ G.\nTekshirishning ikki yoʻli: 1) rostlik jadvalida oxirgi ustunlar bir xil; 2) F ↔ G tavtologiya.",
        {
          formulas: [fm("F ≡ G  ⟺  F ↔ G — tavtologiya"), fm("p → q ≡ ¬p ∨ q")],
          warn: "≡ — formula emas, ikki formula haqidagi [tasdiq] (metabelgi). ↔ esa formula ichidagi amal. p ↔ q baʼzan rost, baʼzan yolgʻon; «p ≡ q» esa umuman notoʻgʻri tasdiq.",
        },
      ),
      rule(
        "Jadval bilan isbotlash",
        "Proving with a truth table",
        "Teng kuchlilikni isbotlash uchun har ikki formulaga ustun ochib, satrma-satr solishtiring. Bitta farqli satr ham yetarli — formulalar [teng kuchli emas].\nMasalan, p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) — 8 satrda tekshiriladi va hammasi mos keladi (taqsimot qonuni).",
        {
          table: tbl(["p", "q", "p ↔ q", "(p ∧ q) ∨ (¬p ∧ ¬q)"], rows("T T T T", "T F F F", "F T F F", "F F T T")),
          tip: "Ikki formula teng kuchli emasligini koʻrsatish uchun butun jadval shart emas — bitta «qarshi satr» kifoya.",
        },
      ),
      rule(
        "Bajariluvchanlik",
        "Satisfiability (SAT)",
        "Formula bajariluvchan (satisfiable) deyiladi, agar uni [rost qiladigan kamida bitta] qiymatlar toʻplami boʻlsa. Ziddiyat — bajarilmaydigan formula.\nF tavtologiya ⇔ ¬F bajarilmaydi. Katta formulalar uchun SAT masalasi juda qiyin — kompyuter fanidagi eng mashhur masalalardan (sudoku, jadval tuzish, chip tekshiruvi shunga keltiriladi).",
        { tip: "Bu mavzu maʼruzada qisqa, lekin testlarda «bajariluvchanmi?» savoli uchraydi: bitta rost satr toping — yetarli." },
      ),
    ],
    examples: [
      group("kind", "Turini aniqlash", [
        wx("(p → q) ∨ (q → p) — qanday formula?", "Tavtologiya.", "Agar q = T boʻlsa, p → q = T.", "Agar q = F boʻlsa, q → p = T.", "Har ikki holda dizyunksiya rost."),
        wx("(p ∧ q) ∧ ¬p — qanday formula?", "Ziddiyat.", "Rost boʻlishi uchun p = T va ¬p = T bir vaqtda kerak — mumkin emas."),
        wx("(p → q) ∧ p ∧ ¬q bajariluvchanmi?", "Yoʻq — ziddiyat.", "p = T, q = F boʻlishi kerak.", "Unda p → q = F — butun konyunksiya F."),
      ]),
      group("eq", "Teng kuchlilik", [
        wx("¬(p ∨ q) ≡ ¬p ∧ ¬q ni jadval bilan tekshiring.", "Ikkala ustun: F, F, F, T — teng kuchli.", "p ∨ q: T, T, T, F → inkori F, F, F, T.", "¬p ∧ ¬q: faqat FF satrda T."),
        wx("p → q va q → p teng kuchlimi?", "Yoʻq.", "p = T, q = F satrida: p → q = F, q → p = T.", "Bitta qarshi satr yetarli."),
      ]),
    ],
    quiz: [
      q("Qaysi formula tavtologiya?", ["p ∧ ¬p", "p ∨ ¬p", "p → ¬p", "p ⊕ p"], 1, "p ∨ ¬p har doim rost."),
      q("Qaysi formula ziddiyat?", ["p ∨ ¬p", "p → p", "p ∧ ¬p", "p ↔ p"], 2, "p ∧ ¬p hech qachon rost emas."),
      q("F ≡ G boʻlishi uchun:", ["F → G tavtologiya", "F ↔ G tavtologiya", "F ∧ G bajariluvchan", "F ∨ G tavtologiya"], 1, "Teng kuchlilik = ekvivalensiyaning tavtologiyaligi."),
      q("p → q qanday formula?", ["Tavtologiya", "Ziddiyat", "Ehtimoliy (contingency)", "Mulohaza emas"], 2, "Baʼzi satrda T, baʼzisida F."),
      q("p ↔ q ga teng kuchli:", ["(p ∧ q) ∨ (¬p ∧ ¬q)", "(p ∨ q) ∧ ¬p", "p ⊕ q", "¬p ∨ q"], 0, "Qiymatlar teng: ikkalasi T yoki ikkalasi F."),
      q("Formula bajariluvchan, agar:", ["Hamma satrda T", "Kamida bitta satrda T", "Hamma satrda F", "Aynan bitta satrda T"], 1, "Bitta rost satr kifoya."),
      q("Ikki formula teng kuchli emasligini koʻrsatish uchun nima yetarli?", ["Butun jadval", "Bitta farqli satr", "Ikki farqli satr", "Ular har xil koʻrinsa"], 1, "Bitta qarshi satr."),
      q("(p ∧ q) → p qanday formula?", ["Tavtologiya", "Ziddiyat", "Ehtimoliy", "Bajarilmaydi"], 0, "p ∧ q rost boʻlsa, p albatta rost — F boʻladigan satr yoʻq."),
      q("¬(p → q) ∧ q — qanday?", ["Tavtologiya", "Ziddiyat", "Ehtimoliy", "p ga teng"], 1, "¬(p → q) = p ∧ ¬q; u q bilan birga rost boʻla olmaydi."),
      q("A formula that is always true is called a…", ["contradiction", "tautology", "contingency", "predicate"], 1, "Tautology — tavtologiya."),
    ],
    solve: [
      sv("[(p → q) ∧ p] → q tavtologiya ekanini koʻrsating.", "Tavtologiya (bu modus ponens).", "Yolgʻon boʻlishi uchun: (p → q) ∧ p = T va q = F.", "p = T, q = F ⇒ p → q = F — shart bajarilmaydi.", "Demak F satri yoʻq."),
      sv("p → (q → r) va (p ∧ q) → r teng kuchlimi?", "Ha.", "Ikkalasi ham faqat p = T, q = T, r = F da yolgʻon.", "Qolgan 7 satrda ikkalasi rost."),
      sv("(p ∨ q) ∧ (¬p ∨ q) ∧ ¬q — bajariluvchanmi?", "Yoʻq.", "¬q ⇒ q = F.", "p ∨ q ⇒ p = T; ¬p ∨ q ⇒ ¬p = T ⇒ p = F. Zid."),
      sv("p ⊕ q va ¬(p ↔ q) teng kuchli ekanini jadval bilan tekshiring.", "Ikkalasi: F, T, T, F.", "p ↔ q: T, F, F, T → inkori F, T, T, F."),
    ],
  }),

  // ── D-06 Qonunlar va soddalashtirish ──
  "D-06": mathLesson({
    intro: "Rostlik jadvali 5–6 oʻzgaruvchida 32–64 satrga yetadi. Shuning uchun formulalarni algebradagidek qonunlar bilan soddalashtiramiz. Quyidagi jadvalni bilish — imtihonning yarmi.",
    rules: [
      rule("Asosiy qonunlar (1)", "Laws of logic", "Har bir qonun — tavtologiya; ularni chap tomondan oʻngga ham, oʻngdan chapga ham ishlatish mumkin.", {
        table: tbl(
          ["Qonun", "Formula"],
          [
            ["Ikki karra inkor", "¬(¬p) ≡ p"],
            ["Idempotentlik", "p ∧ p ≡ p,  p ∨ p ≡ p"],
            ["Ayniyat (birlik element)", "p ∧ T ≡ p,  p ∨ F ≡ p"],
            ["Ustunlik (nol element)", "p ∨ T ≡ T,  p ∧ F ≡ F"],
            ["Komplement (inkor)", "p ∨ ¬p ≡ T,  p ∧ ¬p ≡ F"],
            ["Kommutativlik", "p ∧ q ≡ q ∧ p,  p ∨ q ≡ q ∨ p"],
            ["Assotsiativlik", "(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)"],
          ],
          1,
        ),
      }),
      rule("Asosiy qonunlar (2)", "Distributive, De Morgan, absorption", "Eng koʻp ishlatiladigan va eng koʻp chalkashtiriladigan qonunlar:", {
        table: tbl(
          ["Qonun", "Formula"],
          [
            ["Taqsimot (∧ ∨ ustidan)", "p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)"],
            ["Taqsimot (∨ ∧ ustidan)", "p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)"],
            ["De Morgan", "¬(p ∧ q) ≡ ¬p ∨ ¬q"],
            ["De Morgan", "¬(p ∨ q) ≡ ¬p ∧ ¬q"],
            ["Yutilish", "p ∨ (p ∧ q) ≡ p,  p ∧ (p ∨ q) ≡ p"],
          ],
          1,
        ),
        warn: "Mantiqda ∨ ham ∧ ustidan taqsimlanadi: p ∨ (q ∧ r) = (p ∨ q) ∧ (p ∨ r). Oddiy algebrada a + bc ≠ (a + b)(a + c) — shuning uchun bu qonun koʻp unutiladi.",
      }),
      rule("De Morgan qonunlari", "De Morgan's laws", "Inkor qavs ichiga kirganda [∧ ↔ ∨ almashadi] va har bir qism inkor qilinadi. Kundalik misol: «choy ham, qahva ham ichmayman» = «choy ichmayman va qahva ichmayman»; «ham aqlli, ham chiroyli emas» = «aqlli emas yoki chiroyli emas».", {
        formulas: [fm("¬(p ∧ q) ≡ ¬p ∨ ¬q"), fm("¬(p ∨ q) ≡ ¬p ∧ ¬q"), fm("¬(p₁ ∨ p₂ ∨ … ∨ pₙ) ≡ ¬p₁ ∧ ¬p₂ ∧ … ∧ ¬pₙ", "n ta mulohaza uchun ham")],
        warn: "¬(p ∧ q) ≠ ¬p ∧ ¬q! Amalni almashtirishni unutish — eng koʻp uchraydigan xato.",
      }),
      rule("→ va ↔ ni almashtirish", "Conditional and biconditional laws", "Soddalashtirishdan oldin → va ↔ ni faqat ¬, ∧, ∨ orqali yozib oling:", {
        formulas: [
          fm("p → q ≡ ¬p ∨ q"),
          fm("p → q ≡ ¬q → ¬p", "kontrapozitsiya"),
          fm("¬(p → q) ≡ p ∧ ¬q"),
          fm("(p → q) ∧ (p → r) ≡ p → (q ∧ r)"),
          fm("(p → r) ∧ (q → r) ≡ (p ∨ q) → r"),
          fm("p ↔ q ≡ (p → q) ∧ (q → p) ≡ (p ∧ q) ∨ (¬p ∧ ¬q)"),
        ],
      }),
      rule("Soddalashtirish strategiyasi", "Simplification strategy", "1) → va ↔ ni ¬, ∧, ∨ orqali yozing.\n2) De Morgan bilan inkorni ichkariga, oʻzgaruvchilar oldiga olib kiring.\n3) Ikki karra inkorni olib tashlang.\n4) Kommutativlik / assotsiativlik bilan oʻxshash hadlarni yonma-yon qoʻying.\n5) Taqsimot bilan umumiy qismni qavsdan chiqaring.\n6) Yutilish, idempotentlik, komplement, ayniyat qonunlarini qoʻllang.\n7) Shubha boʻlsa — jadval bilan tekshiring.", {
        examples: [
          { en: "(p ∧ q) ∨ (p ∧ ¬q) ≡ p ∧ (q ∨ ¬q) ≡ p ∧ T ≡ [p]", uz: "Taqsimot → komplement → ayniyat" },
          { en: "(p ∨ q) ∧ ¬p ≡ (p ∧ ¬p) ∨ (q ∧ ¬p) ≡ F ∨ (¬p ∧ q) ≡ [¬p ∧ q]", uz: "Taqsimot → ziddiyat → ayniyat" },
        ],
        tip: "Dasturdagi murakkab if-shartni soddalashtirish — xuddi shu ish. Raqamli sxemalarda esa qisqa formula = kamroq darvoza (15–21-bekatlar).",
      }),
    ],
    examples: [
      group("simp", "Soddalashtirish", [
        wx("¬(p → q) ∨ (p ∧ q) ni soddalashtiring.", "p", "¬(p → q) ≡ p ∧ ¬q.", "(p ∧ ¬q) ∨ (p ∧ q) ≡ p ∧ (¬q ∨ q).", "≡ p ∧ T ≡ p."),
        wx("(p → q) ∧ (p → r) ni soddalashtiring.", "p → (q ∧ r)", "≡ (¬p ∨ q) ∧ (¬p ∨ r).", "Taqsimot (oʻngdan chapga): ≡ ¬p ∨ (q ∧ r).", "≡ p → (q ∧ r)."),
        wx("¬(p ∨ (¬p ∧ q)) ni soddalashtiring.", "¬p ∧ ¬q", "De Morgan: ¬p ∧ ¬(¬p ∧ q).", "Yana De Morgan: ¬p ∧ (p ∨ ¬q).", "Taqsimot: (¬p ∧ p) ∨ (¬p ∧ ¬q) ≡ F ∨ (¬p ∧ ¬q) ≡ ¬p ∧ ¬q."),
        wx("p ∨ (¬p ∧ q) ni soddalashtiring.", "p ∨ q", "Taqsimot: (p ∨ ¬p) ∧ (p ∨ q).", "≡ T ∧ (p ∨ q) ≡ p ∨ q."),
      ]),
      group("taut", "Qonun bilan tavtologiyani isbotlash", [
        wx("(p ∧ q) → (p ∨ q) tavtologiya ekanini qonunlar bilan koʻrsating.", "≡ T", "≡ ¬(p ∧ q) ∨ (p ∨ q).", "De Morgan: ≡ (¬p ∨ ¬q) ∨ (p ∨ q).", "Assotsiativlik, kommutativlik: ≡ (¬p ∨ p) ∨ (¬q ∨ q) ≡ T ∨ T ≡ T."),
      ]),
      group("dm", "De Morgan tilda", [
        wx("«Ali ham Vali ham kelmadi» ning boshqa shakli.", "«Ali kelmadi va Vali kelmadi» = ¬a ∧ ¬v ≡ ¬(a ∨ v).", "«Ikkalasi ham … -madi» — dizyunksiyaning inkori."),
        wx("«Bu ham arzon, ham sifatli, degan gap notoʻgʻri» ni soddalashtiring.", "«Bu arzon emas yoki sifatli emas» = ¬a ∨ ¬s.", "¬(a ∧ s) ≡ ¬a ∨ ¬s."),
      ]),
    ],
    quiz: [
      q("P ∨ (Q ∧ R) ga taqsimot qonuni qoʻllansa:", ["(P ∧ Q) ∨ (P ∧ R)", "P ∨ Q ∨ R", "P ∧ (Q ∨ R)", "(P ∨ Q) ∧ (P ∨ R)"], 3, "∨ ∧ ustidan taqsimlanadi."),
      q("(P ∧ Q) ∨ (P ∧ ¬Q) ni soddalashtiring:", ["P", "P ∨ Q", "Q", "P ∧ Q"], 0, "P ∧ (Q ∨ ¬Q) = P ∧ T = P."),
      q("(P ∨ Q) ∧ ¬P qaysi ifodaga teng kuchli?", ["P ∧ Q", "¬P ∧ Q", "¬P ∨ Q", "Q"], 1, "(P ∧ ¬P) ∨ (Q ∧ ¬P) = ¬P ∧ Q."),
      q("¬(p ∧ q) ≡ ?", ["¬p ∧ ¬q", "¬p ∨ ¬q", "p ∨ q", "¬p ∨ q"], 1, "De Morgan: amal almashadi."),
      q("p ∨ (p ∧ q) ≡ ?", ["p ∧ q", "q", "p", "p ∨ q"], 2, "Yutilish qonuni."),
      q("p ∧ F ≡ ?", ["p", "F", "T", "¬p"], 1, "Ustunlik (nol element) qonuni."),
      q("¬(¬p ∨ q) ≡ ?", ["p ∧ ¬q", "¬p ∧ q", "p ∨ ¬q", "p → q"], 0, "De Morgan + ikki karra inkor."),
      q("(p → r) ∧ (q → r) ≡ ?", ["(p ∧ q) → r", "(p ∨ q) → r", "p → (q ∧ r)", "r"], 1, "Ikkalasi ham r ga olib kelsa — «p yoki q» r ga olib keladi."),
      q("(p ∨ q) ∧ (p ∨ ¬q) ≡ ?", ["q", "p", "T", "p ∨ q"], 1, "p ∨ (q ∧ ¬q) = p ∨ F = p."),
      q("Which law says ¬(p ∨ q) ≡ ¬p ∧ ¬q?", ["Distributive", "Absorption", "De Morgan's", "Idempotent"], 2, "De Morgan's law."),
    ],
    solve: [
      sv("¬(p ∨ ¬q) ni soddalashtiring.", "¬p ∧ q", "De Morgan: ¬p ∧ ¬¬q.", "Ikki karra inkor: ¬p ∧ q."),
      sv("p ∧ (¬p ∨ q) ni soddalashtiring.", "p ∧ q", "Taqsimot: (p ∧ ¬p) ∨ (p ∧ q).", "≡ F ∨ (p ∧ q) ≡ p ∧ q."),
      sv("p → (q → r) ni faqat ¬ va ∨ orqali yozing.", "¬p ∨ ¬q ∨ r", "q → r ≡ ¬q ∨ r.", "p → (…) ≡ ¬p ∨ (¬q ∨ r)."),
      sv("¬((p ∨ q) ∧ r) ga De Morganni qoʻllang.", "(¬p ∧ ¬q) ∨ ¬r", "¬(A ∧ r) = ¬A ∨ ¬r, bu yerda A = p ∨ q.", "¬(p ∨ q) = ¬p ∧ ¬q."),
      sv("Dastur sharti: if (x > 0 and y > 0) or (x > 0 and not y > 0). Soddaroq yozing.", "if x > 0", "p: x > 0, q: y > 0.", "(p ∧ q) ∨ (p ∧ ¬q) ≡ p."),
    ],
  }),
};
