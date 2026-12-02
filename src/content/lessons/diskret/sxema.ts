import type { StationLesson } from "../types.ts";
import { fm, group, mathLesson, q, rows, rule, sv, tbl, wx } from "./build.ts";

/** Line 3, second half — darvozalar, sxemalar, minimallashtirish (6–7-maʼruza): D-18 … D-21. */

/** A 3-variable Karnaugh map as a table: `cells` = the minterm numbers that hold 1 (d = don't care). */
const kmap3 = (ones: number[], dc: number[] = []) => {
  const cell = (m: number) => (ones.includes(m) ? "[1]" : dc.includes(m) ? "d" : "·");
  return tbl(
    ["x \\ yz", "00 (ȳz̄)", "01 (ȳz)", "11 (yz)", "10 (yz̄)"],
    [
      ["0 (x̄)", cell(0), cell(1), cell(3), cell(2)],
      ["1 (x)", cell(4), cell(5), cell(7), cell(6)],
    ],
  );
};

export const sxema: Record<string, StationLesson> = {
  // ── D-18 Mantiqiy darvozalar ──
  "D-18": mathLesson({
    intro: "Bul funksiyasi qogʻozda formula, kompyuterda — darvozalar zanjiri. Bu bekatda formuladan sxema chizamiz, sxemadan formula oʻqiymiz va ikkita klassik masalani yechamiz.",
    rules: [
      rule("Darvozalar", "Logic gates", "Mantiqiy darvoza — kirish bitlaridan bitta chiqish biti hosil qiladigan element. Kombinatsion sxema — darvozalardan tuzilgan, [xotirasi yoʻq] sxema: chiqish faqat hozirgi kirishlarga bogʻliq.", {
        table: tbl(
          ["Darvoza", "Ifoda", "Qachon 1?"],
          [
            ["NOT (inverter)", "x̄", "x = 0"],
            ["AND", "xy", "hamma kirish 1"],
            ["OR", "x + y", "kamida bitta kirish 1"],
            ["NAND", "(xy)′", "kamida bitta kirish 0"],
            ["NOR", "(x + y)′", "hamma kirish 0"],
            ["XOR", "x ⊕ y", "kirishlar har xil (1 lar soni toq)"],
            ["XNOR", "x ⊙ y", "kirishlar bir xil"],
          ],
          1,
        ),
        tip: "AND va OR koʻp kirishli boʻlishi mumkin: x₁x₂…xₙ, x₁ + … + xₙ. Bitta kirish signali bir nechta darvozaga tarmoqlanib berilishi mumkin.",
      }),
      rule("Formuladan sxemaga", "From formula to circuit", "Formulani [tashqi amal] boʻyicha qismlarga ajratamiz: oxirgi bajariladigan amal — chiqishdagi darvoza.\nF = xy + x̄z: chiqishda OR; uning kirishlari — AND(x, y) va AND(x̄, z); x̄ — x dan inverter orqali.\nDarvozalar soni: 1 NOT + 2 AND + 1 OR = 4.", {}),
      rule("Sxemadan formulaga", "From circuit to formula", "Kirishlardan boshlab har bir darvoza chiqishini yozib chiqamiz, oxirgi darvoza — butun formula. Keyin qonunlar bilan soddalashtirish mumkin: x̄y + xy = y(x̄ + x) = y — murakkab koʻringan sxema aslida bitta sim!", {}),
      rule("Sxema chuqurligi", "Depth of a circuit", "Kirishlar chuqurligi 0. Darvoza chiqishining chuqurligi = 1 + (kirishlari chuqurligining maksimumi). Sxema chuqurligi — eng uzun yoʻldagi darvozalar soni. Kichik chuqurlik — tezroq sxema (signal kamroq darvozadan oʻtadi).", {
        formulas: [fm("d(darvoza) = 1 + max(d₁, …, dₖ)")],
        examples: [{ en: "F = xy + x̄z", uz: "x̄ — 1, AND lar — 2, OR — 3: chuqurlik 3" }],
      }),
      rule("Ikki klassik masala", "Majority voting, light switches", "• Koʻpchilik ovozi: uch kishidan [kamida ikkitasi] «ha» desa — qabul. F = xy + xz + yz (3 ta AND, 1 ta OR).\n• Bir necha kalitli chiroq: istalgan kalitni bossangiz, chiroq holati oʻzgaradi — bu paritet. Ikki kalit: F = x ⊕ y (yoki boshlangʻich holatga qarab XNOR); uch kalit, F(1, 1, 1) = 1 boʻlsa: F = x ⊕ y ⊕ z (1 lar soni toq).", {
        table: tbl(["x", "y", "z", "Koʻpchilik", "x ⊕ y ⊕ z"], rows("0 0 0 0 0", "0 0 1 0 1", "0 1 0 0 1", "0 1 1 1 0", "1 0 0 0 1", "1 0 1 1 0", "1 1 0 1 0", "1 1 1 1 1")),
      }),
      rule("Masaladan sxemaga", "Formula ↔ table ↔ circuit", "1) Kirish va chiqishlarni aniqlang. 2) Shartdan rostlik jadvalini tuzing. 3) Jadvaldan SOP yozing. 4) Soddalashtiring (qonunlar yoki Karno xaritasi). 5) Sxemani chizing. 6) Bir-ikki kirishda tekshiring.", {
        tip: "Darvozalar soni — narx va energiya, chuqurlik — tezlik. Minimallashtirish ikkalasini ham yaxshilaydi (20–21-bekatlar).",
      }),
    ],
    examples: [
      group("build", "Sxema", [
        wx("(p ∧ ¬q) ∨ ¬r sxemasida qaysi darvozalar?", "2 NOT, 1 AND, 1 OR", "q va r inverterdan oʻtadi.", "p va q̄ — AND ga.", "AND chiqishi va r̄ — OR ga."),
        wx("Sxema: x va y — NAND ga, natija va z — AND ga. Formula?", "(xy)′ · z", "Birinchi darvoza: (xy)′.", "Ikkinchisi: (xy)′ z = (x̄ + ȳ)z."),
        wx("F = xyz + xȳz̄ + x̄yz̄ + x̄ȳz ni chizish uchun nechta darvoza (soddalashtirmasdan)?", "3 NOT, 4 AND (3 kirishli), 1 OR — jami 8", "Bu x ⊕ y ⊕ z: bitta 3 kirishli XOR yoki 2 ta XOR yetadi."),
      ]),
      group("task", "Masala", [
        wx("Ikki sensor x, y. Signal aynan bittasi ishlaganda chalinsin.", "A = x ⊕ y = x̄y + xȳ", "Jadval: 00→0, 01→1, 10→1, 11→0.", "Bu XOR."),
        wx("Seyf ikki kalitdan biri va kod (k) toʻgʻri boʻlsa ochilsin: (a yoki b) va k.", "F = (a + b)k", "Darvozalar: 1 OR + 1 AND, chuqurlik 2."),
      ]),
    ],
    quiz: [
      q("Inverter (NOT) qanday amal bajaradi?", ["Kirishlarning OR i", "Kirish signalining inkori", "Kirishlarning AND i", "Kirishlarning tengligi"], 1, "NOT — inkor."),
      q("NAND darvozasining ifodasi:", ["p ∨ q", "¬(p ∨ q)", "¬(p ∧ q)", "p ⊕ q"], 2, "NOT AND."),
      q("NOR darvozasi qachon 1?", ["Barcha kirishlar 0", "Barcha kirishlar 1", "Kamida bittasi 1", "Kirishlar farq qilsa"], 0, "OR ning inkori."),
      q("Koʻpchilik ovozi (3 kishi) funksiyasi:", ["x + y + z", "xyz", "xy + xz + yz", "x ⊕ y ⊕ z"], 2, "Kamida ikkitasi 1."),
      q("Kombinatsion sxemaning xususiyati:", ["Xotirasi bor", "Chiqish faqat hozirgi kirishga bogʻliq", "Faqat NAND dan iborat", "Faqat bitta chiqish"], 1, "Xotirasiz."),
      q("F = xy + x̄z sxemasining chuqurligi:", ["1", "2", "3", "4"], 2, "NOT → AND → OR."),
      q("Uch kalitli chiroq (F(1,1,1) = 1):", ["xyz", "x ⊕ y ⊕ z", "x + y + z", "xy + z"], 1, "Paritet."),
      q("x̄y + xy sxemasi nimaga teng?", ["x", "y", "1", "x ⊕ y"], 1, "y(x̄ + x) = y."),
      q("XOR darvozasi qachon 1?", ["Kirishlar bir xil", "Kirishlar har xil", "Hammasi 1", "Hammasi 0"], 1, "Exclusive or."),
      q("A gate whose output is 1 only when all inputs are 1:", ["OR", "AND", "NOR", "XOR"], 1, "AND."),
    ],
    solve: [
      sv("F = (x + ȳ)z sxemasidagi darvozalar va chuqurlik?", "1 NOT, 1 OR, 1 AND; chuqurlik 3", "ȳ (1) → OR (2) → AND (3)."),
      sv("Uch kishidan aynan ikkitasi «ha» desa 1 beradigan sxema formulasi.", "x̄yz + xȳz + xyz̄", "Jadvaldagi 011, 101, 110 satrlari."),
      sv("Sxema: (x NOR y) va (x AND y) — OR ga. Formula va uning maʼnosi?", "(x + y)′ + xy = x̄ȳ + xy = x ⊙ y (tenglik)", "NOR = x̄ȳ.", "Ikkalasi bir xil boʻlsa 1 — XNOR."),
    ],
  }),

  // ── D-19 Yigʻindi, ayirgich, solishtirgich, MUX ──
  "D-19": mathLesson({
    intro: "Kompyuter qanday qoʻshadi? Ikki bitni qoʻshadigan kichik sxemadan boshlab, istalgan uzunlikdagi sonlarni qoʻshadigan zanjirgacha quramiz. Yoʻl-yoʻlakay — ayirish, solishtirish va tanlash sxemalari.",
    rules: [
      rule("Ikkilik sanoq sistemasi", "Binary numbers", "Kompyuter sonlarni ikkilikda saqlaydi: 1011₂ = 1·8 + 0·4 + 1·2 + 1·1 = 11. Oʻnlikdan ikkilikka — 2 ga ketma-ket boʻlib, qoldiqlarni [pastdan yuqoriga] oʻqiymiz: 13 = 1101₂.\nIkkilik qoʻshish: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10₂ (yigʻindi 0, koʻchirish 1), 1 + 1 + 1 = 11₂.", {
        examples: [{ en: "0110₂ + 0111₂", uz: "= 1101₂ (6 + 7 = 13)" }],
      }),
      rule("Yarim yigʻindi", "Half adder", "Ikki bit x, y ni qoʻshadi; ikki chiqish: S — yigʻindi biti, C — koʻchirish (carry).", {
        table: tbl(["x", "y", "C", "S"], rows("0 0 0 0", "0 1 0 1", "1 0 0 1", "1 1 1 0")),
        formulas: [fm("S = x ⊕ y"), fm("C = xy")],
      }),
      rule("Toʻliq yigʻindi", "Full adder", "Uch bitni qoʻshadi: x, y va oldingi razryaddan kelgan Cᵢₙ. S — uchala bitning paritet, Cₒᵤₜ — [kamida ikkitasi 1] (koʻpchilik funksiyasi!).", {
        formulas: [fm("S = x ⊕ y ⊕ Cᵢₙ"), fm("Cₒᵤₜ = xy + xCᵢₙ + yCᵢₙ = xy + Cᵢₙ(x ⊕ y)")],
        table: tbl(["x", "y", "Cᵢₙ", "Cₒᵤₜ", "S"], rows("0 0 0 0 0", "0 0 1 0 1", "0 1 0 0 1", "0 1 1 1 0", "1 0 0 0 1", "1 0 1 1 0", "1 1 0 1 0", "1 1 1 1 1")),
        tip: "Toʻliq yigʻindi = 2 ta yarim yigʻindi + 1 ta OR: birinchisi x + y ni (S₁, C₁), ikkinchisi S₁ + Cᵢₙ ni (S, C₂) qoʻshadi, Cₒᵤₜ = C₁ + C₂.",
      }),
      rule("Koʻp razryadli qoʻshish", "Ripple-carry adder", "n bitli sonlarni qoʻshish: eng kichik razryadga yarim yigʻindi (yoki Cᵢₙ = 0 bilan toʻliq yigʻindi), qolgan har bir razryadga toʻliq yigʻindi; har biri koʻchirishni [keyingisiga uzatadi]. Oxirgi koʻchirish — natijaning eng katta biti: (x₂x₁x₀)₂ + (y₂y₁y₀)₂ = (s₃s₂s₁s₀)₂.\nKamchiligi: koʻchirish razryaddan razryadga «oqib» oʻtadi — chuqurlik n ga proporsional.", {}),
      rule("Ayirgich, solishtirgich, multiplekser", "Half subtractor, comparator, multiplexer", "• Yarim ayirgich (x − y): D = x ⊕ y (ayirma), B = x̄y (qarz, borrow — faqat 0 − 1 da).\n• Bitlarni solishtirish: teng — E = x ⊙ y; x > y — G = xȳ. Ikki bitli X > Y: x₁ȳ₁ + (x₁ ⊙ y₁)x₀ȳ₀ (avval katta razryad).\n• Multiplekser (MUX) 2:1 — boshqaruv biti c kirishlardan birini tanlaydi: [F = c̄x₀ + cx₁] (c = 0 → x₀, c = 1 → x₁).", {
        table: tbl(["x", "y", "B", "D"], rows("0 0 0 0", "0 1 1 1", "1 0 0 1", "1 1 0 0")),
      }),
    ],
    examples: [
      group("add", "Qoʻshish", [
        wx("Toʻliq yigʻindi: x = 1, y = 0, Cᵢₙ = 1. S, Cₒᵤₜ?", "S = 0, Cₒᵤₜ = 1", "1 + 0 + 1 = 10₂.", "Formula: S = 1 ⊕ 0 ⊕ 1 = 0; Cₒᵤₜ = 0 + 1 + 0 = 1."),
        wx("101₂ + 011₂ ni razryadma-razryad qoʻshing.", "1000₂ (5 + 3 = 8)", "0-razryad: 1 + 1 = 10 → s₀ = 0, c = 1.", "1-razryad: 0 + 1 + 1 = 10 → s₁ = 0, c = 1.", "2-razryad: 1 + 0 + 1 = 10 → s₂ = 0, c = 1 = s₃."),
        wx("29 ni ikkilikka oʻtkazing.", "11101₂", "29 : 2 = 14 q 1; 14 : 2 = 7 q 0; 7 : 2 = 3 q 1; 3 : 2 = 1 q 1; 1 : 2 = 0 q 1.", "Qoldiqlar pastdan yuqoriga: 11101."),
      ]),
      group("mux", "Ayirish, solishtirish, MUX", [
        wx("Yarim ayirgich: x = 0, y = 1.", "D = 1, B = 1", "0 − 1 — qarz olinadi: 10₂ − 1 = 1."),
        wx("MUX: x₀ = 0, x₁ = 1. c = 0 va c = 1 da F?", "F = 0, F = 1", "c = 0: 1·0 + 0·1 = 0.", "c = 1: 0·0 + 1·1 = 1."),
        wx("X = 10₂, Y = 01₂. X > Y formulasi nima beradi?", "1", "x₁ȳ₁ = 1 · 1 = 1 — katta razryad hal qildi."),
      ]),
    ],
    quiz: [
      q("Yarim yigʻindining yigʻindi chiqishi:", ["xy", "x + y", "x ⊕ y", "x̄y"], 2, "S = x ⊕ y."),
      q("Yarim yigʻindining koʻchirish chiqishi:", ["xy", "x ⊕ y", "x + y", "(xy)′"], 0, "C = xy."),
      q("Toʻliq yigʻindining Cₒᵤₜ funksiyasi qaysi funksiya?", ["XOR", "Koʻpchilik funksiyasi", "NAND", "MUX"], 1, "Kamida ikkita 1."),
      q("x = y = Cᵢₙ = 1 da S va Cₒᵤₜ:", ["0 va 1", "1 va 1", "1 va 0", "0 va 0"], 1, "1 + 1 + 1 = 11₂."),
      q("1101₂ = ?", ["11", "13", "14", "9"], 1, "8 + 4 + 1."),
      q("Yarim ayirgichning qarz (borrow) biti:", ["xȳ", "x̄y", "xy", "x ⊕ y"], 1, "Faqat 0 − 1 da."),
      q("2:1 MUX formulasi (c — boshqaruv):", ["cx₀ + c̄x₁", "c̄x₀ + cx₁", "x₀ ⊕ x₁", "c(x₀ + x₁)"], 1, "c = 0 → x₀."),
      q("Toʻliq yigʻindini qanday qurish mumkin?", ["2 ta NAND", "2 ta yarim yigʻindi va 1 ta OR", "3 ta XOR", "1 ta MUX"], 1, "Klassik konstruksiya."),
      q("Ikki bit tengligini qaysi darvoza tekshiradi?", ["XOR", "XNOR", "NAND", "OR"], 1, "x ⊙ y."),
      q("A half adder has how many outputs?", ["1", "2", "3", "4"], 1, "Sum and carry."),
    ],
    solve: [
      sv("0111₂ + 0101₂ ni qoʻshing va oʻnlikda tekshiring.", "1100₂ = 12 (7 + 5)", "1 + 1 = 10 (c = 1); 1 + 0 + 1 = 10 (c = 1); 1 + 1 + 1 = 11 (c = 1); 0 + 0 + 1 = 1."),
      sv("Cₒᵤₜ = xy + Cᵢₙ(x ⊕ y) va xy + xCᵢₙ + yCᵢₙ tengligini x = 1, y = 0, Cᵢₙ = 1 da tekshiring.", "Ikkalasi ham 1.", "0 + 1 · 1 = 1.", "0 + 1 + 0 = 1."),
      sv("4 bitli ripple-carry yigʻindida nechta toʻliq va yarim yigʻindi kerak?", "1 yarim + 3 toʻliq (yoki 4 toʻliq, Cᵢₙ = 0)", "Eng kichik razryadda koʻchirish kirmaydi."),
      sv("100 ni ikkilikka oʻtkazing.", "1100100₂", "64 + 32 + 4 = 100."),
    ],
  }),

  // ── D-20 Karno xaritalari ──
  "D-20": mathLesson({
    intro: "SOP formula uzun boʻlishi mumkin. Karno xaritasi — jadvalni shunday chizish-ki, birlashtiriladigan mintermlar yonma-yon tursin. Keyin 1 larni eng katta toʻrtburchaklar bilan oʻrab olamiz — minimal formula tayyor.",
    rules: [
      rule("Gʻoya", "Combining adjacent terms", "Faqat [bitta oʻzgaruvchida farq qiladigan] ikki minterm birlashadi: xyz + xȳz = xz(y + ȳ) = xz. Ular qoʻshni mintermlar deyiladi.\nMinimallashtirish — SOP lar ichidan avval koʻpaytmalar soni, keyin literallar soni eng kam boʻlganini topish.", {}),
      rule("Xarita tuzilishi", "K-map, Gray code", "Kataklar soni = 2ⁿ. Ustun/qator sarlavhalari Gray kodi tartibida: [00 → 01 → 11 → 10] — qoʻshni ustunlar bitta bitda farq qiladi.\n3 oʻzgaruvchida xarita silindrga oʻralgan: eng chap va eng oʻng ustunlar ham qoʻshni (har katakning 3 qoʻshnisi). 4 oʻzgaruvchida — torus: yuqori-pastki qatorlar va chap-oʻng ustunlar qoʻshni (4 qoʻshni).", {
        table: tbl(["x \\ yz", "00", "01", "11", "10"], [["0", "m₀", "m₁", "m₃", "m₂"], ["1", "m₄", "m₅", "m₇", "m₆"]]),
        warn: "Ustunlar 00, 01, [10], 11 emas — 00, 01, 11, 10! Oddiy tartibda qoʻshni ustunlar ikki bitda farq qiladi va guruhlash buziladi.",
      }),
      rule("Guruhlash qoidalari", "Grouping rules", "• Guruh oʻlchami — 2 ning darajasi: 1, 2, 4, 8, … katak; shakli toʻrtburchak.\n• Faqat 1 lar (va d lar) guruhlanadi; guruhlar kesishishi mumkin.\n• Guruh [iloji boricha katta], guruhlar soni iloji boricha kam.\n• n oʻzgaruvchili xaritada 2ᵏ katakli guruh n − k ta literalli koʻpaytma beradi.\n• Guruhda oʻzgarmaydigan oʻzgaruvchilar qoladi, oʻzgaradiganlari yoʻqoladi.\n• Diagonal kataklar qoʻshni emas!", {
        formulas: [fm("2ᵏ katak  →  n − k literal"), fm("hamma 2ⁿ katak 1  →  F = 1")],
      }),
      rule("Implikantlar", "Implicant, prime implicant, essential prime implicant", "• Implikant — 1 lardan iborat 2ᵏ katakli blokka mos koʻpaytma.\n• Asosiy (prime) implikant — kattaroq blok ichiga sigʻmaydigan implikant.\n• Zaruriy asosiy implikant — [qaysidir 1 ni yolgʻiz oʻzi qoplaydigan] asosiy implikant; u minimal javobga albatta kiradi.\nAlgoritm: avval barcha zaruriy asosiy implikantlarni oling, qolgan 1 larni eng kam sonli katta bloklar bilan qoplang.", {}),
      rule("Namuna", "Example", "F = Σm(2, 3, 6, 7): toʻrtta 1 — y = 1 boʻlgan ikki ustunda, 2 × 2 blok. Blok ichida x ham, z ham oʻzgaradi — faqat y qoladi: [F = y].", {
        table: kmap3([2, 3, 6, 7]),
      }),
    ],
    examples: [
      group("k3", "3 oʻzgaruvchi", [
        wx("f = Σm(0, 4). Minimal shakl?", "ȳz̄", "m₀ (000) va m₄ (100) — bitta ustun (yz = 00), x oʻzgaradi.", "Qoladi: y = 0, z = 0 → ȳz̄."),
        wx("f = Σm(0, 2, 4, 6).", "z̄", "Toʻrtta katak: 00 va 10 ustunlari (silindr — ular qoʻshni!).", "Hammasida z = 0."),
        wx("f = Σm(1, 3, 5, 6, 7).", "z + xy", "z = 1 ustunlari (01, 11) — 4 katak: z.", "Qolgan m₆: m₇ bilan juft — xy."),
        wx("Barcha 8 katakda 1.", "F = 1", "8 = 2³ katak → 3 − 3 = 0 literal."),
      ]),
      group("k4", "4 oʻzgaruvchi va amaliyot", [
        wx("Aqlli hovli: chiroq F = 1 — (tun va harakat) yoki (tun, harakat yoʻq, pult) yoki (kunduz va pult). x — harakat, y — tun, z — pult.", "F = xy + z (9 darvoza oʻrniga 2 ta)", "Mintermlar: xyz, xyz̄, x̄yz, x̄ȳz, xȳz = Σm(1, 3, 5, 6, 7).", "z = 1 ustunlari — 4 katak: z.", "m₆ + m₇: xy."),
        wx("4 oʻzgaruvchida toʻrt burchak (m₀, m₂, m₈, m₁₀) — qanday had?", "x̄z̄  (w, x, y, z uchun)", "Torus: burchaklar qoʻshni.", "Toʻrtalasida x = 0 va z = 0, w va y oʻzgaradi."),
      ]),
    ],
    quiz: [
      q("f(x, y, z) = Σm(2, 3, 6, 7). Minimal shakl:", ["x", "ȳ", "z", "y"], 3, "y = 1 boʻlgan 4 katak."),
      q("f(x, y, z) = Σm(0, 4). Minimal shakl:", ["x̄ȳ", "ȳz̄", "x̄z̄", "z̄"], 1, "x oʻzgaradi, y = z = 0."),
      q("3 oʻzgaruvchili xaritaning 8 katagida ham 1. Funksiya:", ["0", "x", "xyz", "1"], 3, "Hamma katak — 1."),
      q("Karno xaritasida ustunlar tartibi:", ["00, 01, 10, 11", "00, 01, 11, 10", "00, 10, 01, 11", "11, 10, 01, 00 — farqi yoʻq"], 1, "Gray kodi."),
      q("4 oʻzgaruvchili xaritada 4 katakli blok nechta literal beradi?", ["1", "2", "3", "4"], 1, "n − k = 4 − 2."),
      q("Qaysi kataklar qoʻshni EMAS?", ["Yonma-yon", "Chap va oʻng chekka", "Diagonal", "Yuqori va pastki (4 oʻzg.)"], 2, "Diagonal — ikki bitda farq."),
      q("Zaruriy asosiy implikant:", ["Eng katta blok", "Qaysidir 1 ni yolgʻiz qoplaydigan asosiy implikant", "Har qanday implikant", "Bitta katak"], 1, "Albatta javobga kiradi."),
      q("Guruh oʻlchami boʻla oladi:", ["3 katak", "6 katak", "4 katak", "5 katak"], 2, "2 ning darajasi."),
      q("f = Σm(0, 2, 4, 6) (x, y, z):", ["x̄", "z̄", "ȳ", "x̄z̄"], 1, "Silindr: 00 va 10 ustunlari."),
      q("Each cell of a 4-variable K-map has how many neighbours?", ["2", "3", "4", "8"], 2, "Torus."),
    ],
    solve: [
      sv("f = Σm(1, 3, 5, 7) ni minimallashtiring.", "z", "Toʻrtala katakda z = 1."),
      sv("f = Σm(0, 1, 2, 3, 6) ni minimallashtiring.", "x̄ + yz̄", "Yuqori qator (x = 0) — 4 katak: x̄.", "m₆ ni m₂ bilan juftlaymiz: yz̄."),
      sv("f = Σm(3, 4, 6, 7) — minimal SOP. Nechta asosiy implikant bor va qaysi biri ortiqcha?", "xz̄ + yz; asosiy implikantlar: xz̄, yz, xy — xy ortiqcha", "m₄ ni faqat xz̄ qoplaydi, m₃ ni faqat yz.", "xy (m₆, m₇) ikkalasi bilan toʻliq qoplangan."),
      sv("Majority Σm(3, 5, 6, 7) ni xarita bilan minimallashtiring.", "xy + xz + yz", "Uchta juftlik, har biri m₇ ni oʻz ichiga oladi."),
    ],
  }),

  // ── D-21 Ahamiyatsiz shartlar va Quine–McCluskey ──
  "D-21": mathLesson({
    intro: "Baʼzi kirishlar hech qachon kelmaydi — ularning natijasini oʻzimiz tanlaymiz. Oʻzgaruvchilar koʻp boʻlsa esa xarita yaramaydi: kompyuter uchun jadval usuli — Quine–McCluskey kerak.",
    rules: [
      rule("Ahamiyatsiz shartlar", "Don't care conditions", "Agar ayrim kirish kombinatsiyalari amalda [hech qachon yuz bermasa], ulardagi chiqish ahamiyatsiz — xaritada d (yoki ×) bilan belgilanadi. Guruhni kattalashtirishga yordam bersa d ni 1 deb, yordam bermasa 0 deb olamiz.\nMisol — BCD: oʻnlik raqam 4 bit bilan kodlanadi, 1010–1111 (10–15) ishlatilmaydi.", {
        examples: [{ en: "BCD raqam ≥ 5 boʻlsa F = 1", uz: "d siz: 9 literal; d bilan: F = w + xy + xz — 5 literal" }],
        warn: "d lar faqat yordam uchun: hamma 1 lar qoplanishi shart, d larni qoplash shart emas.",
      }),
      rule("Quine–McCluskey: 1-bosqich", "Finding prime implicants", "1) Mintermlarni bit satrlari koʻrinishida yozing va [1 lar soni boʻyicha guruhlang].\n2) Qoʻshni guruhlardan faqat bitta bitda farq qiladigan juftlarni birlashtiring, farqli bit oʻrniga «-» qoʻying (001 + 011 → 0-1). Ishlatilganlarni belgilang.\n3) Yangi jadval bilan takrorlang («-» lar bir joyda boʻlishi kerak).\n4) Hech qachon birlashmaganlar — asosiy implikantlar.", {}),
      rule("Quine–McCluskey: 2-bosqich", "Covering table", "Qator — asosiy implikant, ustun — minterm, qoplasa ×. Faqat bitta × boʻlgan ustun — uning implikanti [zaruriy]. Zaruriylarni oling, qolgan mintermlarni eng kam implikant bilan qoplang.", {
        tip: "QM — toʻliq algoritm: istalgan n uchun ishlaydi va dasturlashtiriladi. Lekin murakkabligi oʻzgaruvchilar soni bilan eksponensial oʻsadi; amalda Espresso kabi evristik dasturlar ishlatiladi.",
      }),
      rule("K-map yoki QM?", "Comparison", "Karno xaritasi — vizual, qoʻlda qulay, n ≤ 4 (koʻpi bilan 6) uchun. Quine–McCluskey — jadval, kompyuterga mos, istalgan n uchun. Ikkalasi ham SOP ni minimallashtiradi va bir xil javob beradi.", {
        table: tbl(["", "Karno xaritasi", "Quine–McCluskey"], [["Usul", "Grafik", "Jadval (algoritm)"], ["Qulay n", "≤ 4–6", "istalgan"], ["Avtomatlashtirish", "Noqulay", "Oson"], ["Muallif", "M. Karnaugh, 1953", "W. Quine, E. McCluskey, 1950-yillar"]], 0),
      }),
    ],
    examples: [
      group("qm", "Quine–McCluskey", [
        wx("F = Σm(0, 1, 3, 5, 7) ni QM bilan minimallashtiring.", "F = z + x̄ȳ", "Guruhlar: {000}, {001}, {011, 101}, {111}.", "Juftlar: 0,1 → 00-; 1,3 → 0-1; 1,5 → -01; 3,7 → -11; 5,7 → 1-1.", "Toʻrttaliklar: 0-1 + 1-1 → --1 (1, 3, 5, 7); -01 + -11 → --1 (xuddi shu).", "Asosiy implikantlar: 00- (x̄ȳ) va --1 (z). Ikkalasi zaruriy (m₀ va m₇)."),
        wx("F = Σm(2, 3, 7) ni QM bilan.", "F = x̄y + yz", "010, 011, 111.", "2,3 → 01-; 3,7 → -11.", "Ikkalasi ham asosiy va zaruriy (m₂, m₇)."),
      ]),
      group("dc", "Ahamiyatsiz shartlar", [
        wx("f = Σm(1, 3) + d(5, 7) (x, y, z).", "f = z", "d₅, d₇ ni 1 deb olsak — z = 1 ustunlari toʻliq: 4 katak.", "d siz javob x̄z boʻlardi."),
        wx("f = Σm(0, 2) + d(4, 6).", "f = z̄", "d lar bilan m₀, m₂, m₄, m₆ — z = 0 boʻlgan barcha kataklar."),
      ]),
    ],
    quiz: [
      q("Ahamiyatsiz shart (d) bilan nima qilinadi?", ["Albatta 1 deb olinadi", "Albatta 0 deb olinadi", "Guruhni kattalashtirsa 1, aks holda 0", "Xaritadan oʻchiriladi"], 2, "Tanlov bizda."),
      q("QM usulida mintermlar avval qanday guruhlanadi?", ["Raqami boʻyicha", "1 lar soni boʻyicha", "0 lar soni boʻyicha", "Tasodifiy"], 1, "Qoʻshni guruhlar faqat bitta bitda farq qilishi mumkin."),
      q("001 va 011 birlashsa:", ["0-1", "-01", "01-", "birlashmaydi"], 0, "Ikkinchi bit farq qiladi."),
      q("001 va 110:", ["--1", "birlashmaydi", "-1-", "1-0"], 1, "Uch bitda farq."),
      q("Qoplash jadvalida faqat bitta × boʻlgan ustun nimani bildiradi?", ["Ortiqcha implikant", "Zaruriy asosiy implikant", "d katak", "Xato"], 1, "Uni boshqa hech kim qoplamaydi."),
      q("BCD kodida qaysi kombinatsiyalar ahamiyatsiz?", ["0–9", "10–15", "0–5", "faqat 15"], 1, "4 bit 16 qiymat, raqamlar 10 ta."),
      q("QM ning K-mapdan afzalligi:", ["Tezroq qoʻlda", "Istalgan n uchun va dasturlashga qulay", "Kamroq javob beradi", "d ni ishlatmaydi"], 1, "Algoritmik usul."),
      q("Σm(1, 3) + d(5, 7) (x, y, z) minimal:", ["x̄z", "z", "x̄", "1"], 1, "d lar bilan z ustunlari."),
      q("«--1» qanday had (x, y, z)?", ["x", "y", "z", "x̄ȳ"], 2, "Faqat z belgilangan."),
      q("Quine–McCluskey is mainly suited for…", ["drawing by hand", "computer implementation", "only 2 variables", "POS only"], 1, "Algoritm."),
    ],
    solve: [
      sv("F = Σm(4, 5, 6, 7) ni QM bilan.", "F = x", "100, 101, 110, 111.", "Juftlar: 10-, 1-0, 1-1, 11-.", "Toʻrttalik: 1-- → x."),
      sv("f = Σm(0, 1, 2) + d(3) — minimal SOP.", "x̄", "d₃ = 1 desak, butun yuqori qator (x = 0)."),
      sv("F = Σm(0, 1, 2, 5, 6, 7) uchun barcha asosiy implikantlarni toping.", "x̄ȳ, x̄z̄, ȳz, yz̄, xz, xy — har bir 1 ikki xil juftda; minimal javoblardan biri: x̄ȳ + yz̄ + xz", "Bu «siklik» funksiya: zaruriy implikant yoʻq, tanlov kerak."),
    ],
  }),
};
