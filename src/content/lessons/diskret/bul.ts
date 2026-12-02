import type { StationLesson } from "../types.ts";
import { fm, group, mathLesson, q, rows, rule, sv, tbl, wx } from "./build.ts";

/** Line 3, first half — Bul funksiyalari (5-maʼruza): D-15 … D-17. Complement: x̄ (combining macron) = x′. */
export const bul: Record<string, StationLesson> = {
  // ── D-15 Bul funksiyalari va qonunlari ──
  "D-15": mathLesson({
    intro: "Mulohazalar mantiqining «muhandislik» tili — Bul algebrasi: T oʻrniga 1, F oʻrniga 0, ∨ oʻrniga +, ∧ oʻrniga koʻpaytma. Har bir raqamli sxema — Bul funksiyasi.",
    rules: [
      rule("Bul amallari", "Boolean operations", "B = {0, 1} toʻplamida uchta asosiy amal:\n• komplement x̄ (yoki x′) — NOT: 0̄ = 1, 1̄ = 0;\n• Bul yigʻindisi x + y — OR: 1 + 1 = [1] (!);\n• Bul koʻpaytmasi x · y = xy — AND.\nUstuvorlik: komplement → koʻpaytma → yigʻindi.", {
        table: tbl(["Mantiq", "Bul algebrasi"], [["T / F", "1 / 0"], ["¬p", "x̄  (x′)"], ["p ∨ q", "x + y"], ["p ∧ q", "xy"]], 1),
        warn: "Bul yigʻindisi oddiy qoʻshish emas: 1 + 1 = 1. Ikkilik qoʻshish (1 + 1 = 10₂) — boshqa narsa, u yigʻindi sxemasida (19-bekat) chiqadi.",
      }),
      rule("Bul funksiyasi", "Boolean function", "F: Bⁿ → B — n ta 0/1 kirish oladigan va 0/1 qaytaradigan funksiya (n darajali Bul funksiyasi). U [rostlik jadvali] bilan toʻliq aniqlanadi. Ikki funksiya barcha 2ⁿ kirishda bir xil qiymat bersa, ular teng.\nn oʻzgaruvchili funksiyalar soni: jadval 2ⁿ satr, har satrga 0 yoki 1 — demak [2^(2ⁿ)] ta funksiya.", {
        formulas: [fm("Bul funksiyalari soni = 2^(2ⁿ)", "n = 1: 4,  n = 2: 16,  n = 3: 256,  n = 4: 65 536")],
        table: tbl(["x", "y", "z", "xy", "z̄", "F = xy + z̄"], rows("0 0 0 0 1 1", "0 0 1 0 0 0", "0 1 0 0 1 1", "0 1 1 0 0 0", "1 0 0 0 1 1", "1 0 1 0 0 0", "1 1 0 1 1 1", "1 1 1 1 0 1"), 5),
      }),
      rule("Bul algebrasi qonunlari", "Boolean identities", "Mulohazalar mantiqidagi qonunlarning aynan oʻzi, faqat boshqa yozuvda:", {
        table: tbl(
          ["Qonun", "Ayniyat"],
          [
            ["Ikki karra komplement", "x̿ = x"],
            ["Idempotentlik", "x + x = x,  x · x = x"],
            ["Ayniyat", "x + 0 = x,  x · 1 = x"],
            ["Ustunlik", "x + 1 = 1,  x · 0 = 0"],
            ["Komplement", "x + x̄ = 1,  x · x̄ = 0"],
            ["Kommutativlik", "x + y = y + x,  xy = yx"],
            ["Taqsimot", "x(y + z) = xy + xz,  x + yz = (x + y)(x + z)"],
            ["De Morgan", "(xy)′ = x̄ + ȳ,  (x + y)′ = x̄ ȳ"],
            ["Yutilish", "x + xy = x,  x(x + y) = x"],
          ],
          1,
        ),
        tip: "Tez-tez kerak boʻladigan natija: x + x̄y = x + y (yutilishning «kuchli» shakli). Isbot: x + x̄y = (x + x̄)(x + y) = x + y.",
      }),
      rule("Duallik prinsipi", "Duality principle", "Ifodaning duali: [+ ↔ ·] va [0 ↔ 1] almashtiriladi; oʻzgaruvchilar va ularning komplementlari oʻzgarmaydi.\nAgar ayniyat rost boʻlsa, uning duali ham rost. Shuning uchun qonunlar juft-juft keladi: x + 0 = x ⟷ x · 1 = x.", {
        examples: [
          { en: "x(y + 0)  →  dual:  x + (y · 1)", uz: "· → +, + → ·, 0 → 1" },
          { en: "x · 1 + (y + z)  →  dual:  (x + 0)(yz)", uz: "Qavslar maʼnoni saqlash uchun qoʻyiladi" },
          { en: "x(x + y) = x  →  dual:  x + xy = x", uz: "Yutilish qonunining ikki shakli" },
        ],
        warn: "Dual ≠ komplement! Dualda oʻzgaruvchilar inkor qilinmaydi. x(y + 0) ning duali x + y·1, x̄(ȳ + 1) emas.",
      }),
    ],
    examples: [
      group("calc", "Hisoblash", [
        wx("1 · 0 + (0 + 1)′ = ?", "0", "1 · 0 = 0.", "0 + 1 = 1, komplementi 0.", "0 + 0 = 0."),
        wx("F = x + yz, (x, y, z) = (0, 1, 1) da F = ?", "1", "yz = 1 · 1 = 1.", "0 + 1 = 1."),
        wx("7 oʻzgaruvchili Bul funksiyalari soni?", "2^128", "2⁷ = 128 satr.", "Har satrga 2 tanlov: 2^128."),
      ]),
      group("simp", "Soddalashtirish", [
        wx("xy + xȳ = ?", "x", "x(y + ȳ) = x · 1 = x."),
        wx("(x + y)(x + ȳ) = ?", "x", "Taqsimot: x + yȳ.", "yȳ = 0 ⇒ x + 0 = x."),
        wx("x(x + y) = x ni boshqa qonunlardan chiqaring.", "x", "x(x + y) = (x + 0)(x + y).", "Taqsimot: x + 0 · y = x + 0 = x."),
        wx("x̄ + xy = ?", "x̄ + y", "x̄ + xy = (x̄ + x)(x̄ + y) = 1 · (x̄ + y)."),
      ]),
    ],
    quiz: [
      q("x(y + 0) ifodaning duali:", ["x + (y · 1)", "x̄(ȳ + 1)", "x + (y · 0)", "x(y + 1)"], 0, "+ ↔ ·, 0 ↔ 1."),
      q("(x, y, z) = (0, 1, 1) da F = x + yz:", ["0", "2", "1", "3"], 2, "0 + 1 · 1 = 1."),
      q("Bul algebrasida 1 + 1 = ?", ["0", "1", "2", "10"], 1, "Bul yigʻindisi — OR."),
      q("3 oʻzgaruvchili Bul funksiyalari soni:", ["8", "16", "64", "256"], 3, "2^(2³) = 2⁸ = 256."),
      q("x + x̄ = ?", ["0", "1", "x", "x̄"], 1, "Komplement qonuni."),
      q("x + xy = ?", ["xy", "y", "x", "x + y"], 2, "Yutilish."),
      q("(x + y)′ = ?", ["x̄ + ȳ", "x̄ ȳ", "xy", "x + ȳ"], 1, "De Morgan."),
      q("xy + xȳ = ?", ["y", "x", "1", "xy"], 1, "x(y + ȳ) = x."),
      q("2 oʻzgaruvchili Bul funksiyalari soni:", ["4", "8", "16", "32"], 2, "2^(2²) = 16."),
      q("The dual of x + 0 = x is…", ["x · 0 = 0", "x · 1 = x", "x + 1 = 1", "x̄ + 0 = x̄"], 1, "+ → ·, 0 → 1."),
    ],
    solve: [
      sv("F(x, y, z) = xy + x̄z ning rostlik jadvalini tuzing.", "F: 0 1 0 1 0 0 1 1 (000 dan 111 gacha)", "x = 0 da F = z.", "x = 1 da F = y."),
      sv("x + ȳx = x + y emasligini koʻrsating va toʻgʻri natijani toping.", "x + xȳ = x (yutilish), x + y emas.", "x = 0, y = 1: x + xȳ = 0, x + y = 1."),
      sv("xz + x · 0 + x̄ · 1 ning dualini toping.", "(x + z)(x + 1)(x̄ + 0)", "Har bir · → +, + → ·, 0 ↔ 1."),
      sv("x ∈ {0, 1} uchun yeching: x · 1 = 0; x + x = 0; x · x̄ = 1.", "x = 0; x = 0; yechim yoʻq.", "x · 1 = x.", "x + x = x.", "x · x̄ = 0 doim."),
    ],
  }),

  // ── D-16 SOP va POS ──
  "D-16": mathLesson({
    intro: "Rostlik jadvali berilgan — formulasini qanday topamiz? Har bir «1» satriga bitta minterm yozib, ularni qoʻshamiz. Bu usul har qanday funksiyaga ishlaydi.",
    rules: [
      rule("Literal va minterm", "Literal, minterm", "Literal — oʻzgaruvchi yoki uning komplementi: x, x̄.\nMinterm — [har bir oʻzgaruvchidan aynan bitta literal] qatnashgan koʻpaytma. U aynan bitta satrda 1 ga teng.\nQoida: satrdagi 1 → oʻzgaruvchining oʻzi, 0 → komplementi. (0, 1, 1) satri → x̄yz.", {
        table: tbl(["x y z", "№", "Minterm", "Maxterm"], [["0 0 0", "0", "x̄ȳz̄", "x + y + z"], ["0 0 1", "1", "x̄ȳz", "x + y + z̄"], ["0 1 0", "2", "x̄yz̄", "x + ȳ + z"], ["0 1 1", "3", "x̄yz", "x + ȳ + z̄"], ["1 0 0", "4", "xȳz̄", "x̄ + y + z"], ["1 0 1", "5", "xȳz", "x̄ + y + z̄"], ["1 1 0", "6", "xyz̄", "x̄ + ȳ + z"], ["1 1 1", "7", "xyz", "x̄ + ȳ + z̄"]], 2),
        tip: "Satr raqami — kirishning ikkilik qiymati: 011₂ = 3, shuning uchun x̄yz — m₃.",
      }),
      rule("SOP / DNF", "Sum of products, disjunctive normal form", "Funksiya [1 boʻlgan] har bir satr uchun minterm yozib, ularni + bilan birlashtiramiz — mintermlar yigʻindisi (SOP, kanonik DNF).\nQisqa yozuv: F = Σm(…) — 1 boʻlgan satr raqamlari.", {
        formulas: [fm("x ⊕ y = x̄y + xȳ = Σm(1, 2)"), fm("F = Σm(1, 2, 4, 7) = x̄ȳz + x̄yz̄ + xȳz̄ + xyz")],
      }),
      rule("Maxterm va POS / KNF", "Maxterm, product of sums, conjunctive normal form", "Maxterm — har bir oʻzgaruvchidan bitta literal qatnashgan yigʻindi; u aynan bitta satrda [0 ga teng].\nQoida minterm qoidasiga teskari: satrdagi 0 → oʻzgaruvchining oʻzi, 1 → komplementi. (0, 1, 1) da 0 boʻladigan maxterm: x + ȳ + z̄.\nPOS (kanonik KNF): funksiya [0 boʻlgan] satrlarning maxtermlari koʻpaytmasi. Yozuv: F = ΠM(…).", {
        formulas: [fm("x ⊕ y = (x + y)(x̄ + ȳ) = ΠM(0, 3)"), fm("Σm(A) = ΠM(qolgan satrlar)", "bir funksiyaning ikki yozuvi")],
        warn: "Minterm va maxterm qoidalarini adashtirmang: minterm 1-satrni «tutadi» (1 → x), maxterm 0-satrni «tutadi» (0 → x).",
      }),
      rule("Algebraik kengaytirish", "Expanding to SOP algebraically", "Ifodani avval koʻpaytmalar yigʻindisiga keltiring, keyin har bir hadga yetishmaydigan oʻzgaruvchini [1 = y + ȳ] koʻrinishida koʻpaytiring.\n(x + y)z̄ = xz̄ + yz̄ = xz̄(y + ȳ) + yz̄(x + x̄) = xyz̄ + xȳz̄ + x̄yz̄ (takror xyz̄ bir marta qoladi).", {}),
      rule("Algoritm", "From a truth table to a formula", "SOP: 1) F = 1 satrlarni belgilang; 2) har biriga minterm (1 → x, 0 → x̄); 3) + bilan birlashtiring; 4) kerak boʻlsa soddalashtiring.\nPOS: 1) F = 0 satrlar; 2) har biriga maxterm (0 → x, 1 → x̄); 3) · bilan birlashtiring.\nQaysi biri qisqa? 1 lar kam boʻlsa — SOP, 0 lar kam boʻlsa — POS.", {}),
    ],
    examples: [
      group("sop", "SOP", [
        wx("F(x, y) faqat (1, 1) da 1. SOP?", "F = xy", "Bitta 1-satr: 11 → xy."),
        wx("F(x, y, z) = 1 faqat (1,1,0), (1,0,1), (0,1,0) da. SOP?", "xyz̄ + xȳz + x̄yz̄", "110 → xyz̄.", "101 → xȳz.", "010 → x̄yz̄."),
        wx("Koʻpchilik funksiyasi (kamida ikkitasi 1) ni Σm bilan yozing.", "Σm(3, 5, 6, 7) = x̄yz + xȳz + xyz̄ + xyz", "Kamida ikkita 1: 011, 101, 110, 111.", "Soddalashtirilgan shakli: xy + xz + yz."),
      ]),
      group("pos", "POS", [
        wx("F(x, y) = x + y ning POS shakli?", "F = (x + y) — bitta maxterm.", "F faqat 00 da 0.", "00 → x + y."),
        wx("Σm(1, 2, 4, 7) ning POS shakli.", "(x + y + z)(x + ȳ + z̄)(x̄ + y + z̄)(x̄ + ȳ + z)", "0-satrlar: 0, 3, 5, 6.", "000 → x + y + z; 011 → x + ȳ + z̄; 101 → x̄ + y + z̄; 110 → x̄ + ȳ + z."),
      ]),
    ],
    quiz: [
      q("(x, y, z) = (0, 1, 1) da qaysi maxterm 0 ga teng?", ["x̄ + y + z", "x + y + z", "x + ȳ + z̄", "x̄yz"], 2, "Maxterm: 0 → x, 1 → komplement."),
      q("F(x, y) faqat (1, 1) da 1. SOP shakli:", ["xy", "x + y", "x̄ȳ", "xȳ"], 0, "Bitta minterm."),
      q("(1, 0, 1) satriga mos minterm:", ["xȳz", "x̄yz̄", "x + ȳ + z", "xyz"], 0, "1 → x, 0 → x̄."),
      q("m₆ (x, y, z) qaysi minterm?", ["x̄yz̄", "xyz̄", "xȳz", "xyz"], 1, "6 = 110₂."),
      q("XOR ning SOP shakli:", ["xy + x̄ȳ", "x̄y + xȳ", "(x + y)(x̄ + ȳ)", "x + y"], 1, "1-satrlar: 01 va 10."),
      q("POS qaysi satrlardan tuziladi?", ["F = 1 satrlardan", "F = 0 satrlardan", "Barcha satrlardan", "Diagonal satrlardan"], 1, "Maxtermlar — 0-satrlar."),
      q("Σm(0, 1, 2, 3) (x, y uchun) = ?", ["0", "x", "1", "xy"], 2, "Barcha satrlar 1."),
      q("Minterm nechta satrda 1 ga teng?", ["0", "Aynan 1", "2", "Hammasida"], 1, "Har bir minterm bitta satrni ifodalaydi."),
      q("Σm(1, 3, 5) (x, y, z) ning POS yozuvi:", ["ΠM(1, 3, 5)", "ΠM(0, 2, 4, 6, 7)", "ΠM(0, 2, 4)", "ΠM(6, 7)"], 1, "Qolgan satrlar."),
      q("SOP stands for…", ["sum of products", "set of propositions", "sequence of primes", "state of program"], 0, "Sum of products."),
    ],
    solve: [
      sv("F(x, y, z) = 1 faqat (0,0,1), (0,1,0), (1,1,1) da. SOP ni yozing.", "x̄ȳz + x̄yz̄ + xyz", "001 → x̄ȳz; 010 → x̄yz̄; 111 → xyz."),
      sv("F(x, y, z) = (x + y)z ni mintermlar yigʻindisiga kengaytiring.", "xyz + xȳz + x̄yz = Σm(3, 5, 7)", "xz + yz.", "xz(y + ȳ) + yz(x + x̄).", "Takroriy xyz bir marta."),
      sv("F = x̄y + z ning jadvalini tuzib, POS ini yozing.", "F = (x + y + z)(x̄ + y + z)(x̄ + ȳ + z) = ΠM(0, 4, 6)", "F = 0: z = 0 va x̄y = 0 — satrlar 000, 100, 110."),
      sv("Faqat x = 0, y = 1, z = 0 boʻlganda 1 boʻladigan mintermni yozing.", "x̄yz̄", "0 → komplement, 1 → oʻzi."),
    ],
  }),

  // ── D-17 Funksional toʻliqlik ──
  "D-17": mathLesson({
    intro: "Har qanday Bul funksiyasini qurish uchun nechta turdagi darvoza kerak? Javob kutilmagan: bitta — NAND yoki NOR yetadi. Chip zavodlari aynan shunga tayanadi.",
    rules: [
      rule("Funksional toʻliqlik", "Functionally complete set", "Operatorlar toʻplami funksional toʻliq, agar u bilan [istalgan] Bul funksiyasini ifodalash mumkin boʻlsa.\n{·, +, ¯} toʻliq — chunki har funksiya SOP da yoziladi. De Morgan bilan bittasini olib tashlash mumkin:\nx + y = (x̄ ȳ)′ ⇒ {·, ¯} toʻliq;  xy = (x̄ + ȳ)′ ⇒ {+, ¯} toʻliq.", {
        warn: "{·, +} (komplementsiz) toʻliq emas: undan faqat «monoton» funksiyalar chiqadi, masalan x̄ ni hosil qilib boʻlmaydi.",
      }),
      rule("NAND", "NAND, Sheffer stroke", "x | y = (xy)′ — «AND emas»: faqat [ikkalasi 1] boʻlganda 0.", {
        table: tbl(["x", "y", "x | y"], rows("0 0 1", "0 1 1", "1 0 1", "1 1 0"), 2),
        formulas: [fm("x̄ = x | x"), fm("xy = (x | y) | (x | y)"), fm("x + y = (x | x) | (y | y)")],
        tip: "NAND yolgʻiz oʻzi funksional toʻliq: undan NOT va AND chiqdi, {AND, NOT} esa toʻliq.",
      }),
      rule("NOR", "NOR, Peirce arrow", "x ↓ y = (x + y)′ — «OR emas»: faqat [ikkalasi 0] boʻlganda 1.", {
        table: tbl(["x", "y", "x ↓ y"], rows("0 0 1", "0 1 0", "1 0 0", "1 1 0"), 2),
        formulas: [fm("x̄ = x ↓ x"), fm("x + y = (x ↓ y) ↓ (x ↓ y)"), fm("xy = (x ↓ x) ↓ (y ↓ y)")],
      }),
      rule("XOR va XNOR", "XOR, XNOR", "x ⊕ y — kirishlar [har xil] boʻlsa 1; XNOR (x ⊙ y) — bir xil boʻlsa 1.", {
        formulas: [fm("x ⊕ y = x̄y + xȳ = (x + y)(x̄ + ȳ)"), fm("x ⊕ 0 = x,   x ⊕ 1 = x̄,   x ⊕ x = 0,   x ⊕ x̄ = 1"), fm("x ⊙ y = (x ⊕ y)′ = xy + x̄ȳ"), fm("x₁ ⊕ x₂ ⊕ … ⊕ xₙ = 1  ⟺  1 lar soni toq", "paritet (juft-toqlik) tekshiruvi")],
        tip: "XOR assotsiativ va kommutativ, shuning uchun qavssiz yoziladi. Maʼlumot uzatishda paritet biti xatoni aniqlash uchun aynan shu xossaga tayanadi.",
      }),
    ],
    examples: [
      group("nand", "Faqat NAND / NOR", [
        wx("x + y ni faqat NAND bilan yozing.", "(x | x) | (y | y)", "x | x = x̄, y | y = ȳ.", "x̄ | ȳ = (x̄ȳ)′ = x + y (De Morgan)."),
        wx("xy ni faqat NOR bilan yozing.", "(x ↓ x) ↓ (y ↓ y)", "x ↓ x = x̄, y ↓ y = ȳ.", "x̄ ↓ ȳ = (x̄ + ȳ)′ = xy."),
        wx("x → y (= x̄ + y) ni faqat NAND bilan.", "x | (y | y)", "x̄ + y = (x · ȳ)′ = x | ȳ.", "ȳ = y | y."),
      ]),
      group("xor", "XOR", [
        wx("x ⊕ y ⊕ x = ?", "y", "Kommutativlik: x ⊕ x ⊕ y.", "x ⊕ x = 0, 0 ⊕ y = y."),
        wx("1011 bitlarining paritet biti (1 lar soni juft boʻlsin)?", "1", "1 ⊕ 0 ⊕ 1 ⊕ 1 = 1 — 1 lar soni toq.", "Juft qilish uchun 1 qoʻshamiz: 1011 1."),
      ]),
    ],
    quiz: [
      q("NAND darvozasining ifodasi:", ["p ∨ q", "¬(p ∨ q)", "¬(p ∧ q)", "p ⊕ q"], 2, "NOT AND."),
      q("NOR qachon 1 beradi?", ["Barcha kirishlar 0 boʻlganda", "Barcha kirishlar 1 boʻlganda", "Kamida bittasi 1 boʻlganda", "Kirishlar farq qilganda"], 0, "OR ning inkori."),
      q("x | x = ?", ["x", "x̄", "0", "1"], 1, "(xx)′ = x̄."),
      q("Qaysi toʻplam funksional toʻliq EMAS?", ["{·, ¯}", "{+, ¯}", "{NAND}", "{·, +}"], 3, "Komplementsiz inkor chiqmaydi."),
      q("x ⊕ 1 = ?", ["x", "x̄", "0", "1"], 1, "1 bilan XOR — inkor."),
      q("x ⊕ x = ?", ["x", "1", "0", "x̄"], 2, "Bir xil kirishlar — 0."),
      q("x ↓ y = ?", ["(xy)′", "(x + y)′", "x̄ + ȳ", "x ⊕ y"], 1, "NOR."),
      q("1 ⊕ 1 ⊕ 1 = ?", ["0", "1", "3", "aniqlanmagan"], 1, "Uchta 1 — toq."),
      q("XNOR qachon 1?", ["Kirishlar teng boʻlganda", "Kirishlar farq qilganda", "Faqat 11 da", "Faqat 00 da"], 0, "Ekvivalensiya."),
      q("Which single operator is functionally complete?", ["AND", "OR", "NAND", "XOR"], 2, "NAND (va NOR)."),
    ],
    solve: [
      sv("x̄ ni faqat NOR bilan, x + y ni faqat NOR bilan yozing.", "x ↓ x;  (x ↓ y) ↓ (x ↓ y)", "x ↓ x = (x + x)′ = x̄.", "(x ↓ y)′ = x + y, inkor = oʻzi bilan NOR."),
      sv("x ⊕ y ⊕ z qaysi kirishlarda 1?", "001, 010, 100, 111", "1 lar soni toq boʻlgan satrlar."),
      sv("x̄ + ȳ ni bitta darvoza bilan yozing.", "x | y (NAND)", "De Morgan: x̄ + ȳ = (xy)′."),
    ],
  }),
};
