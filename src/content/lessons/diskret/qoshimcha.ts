import type { StationLesson } from "../types.ts";
import { fm, group, mathLesson, q, rows, rule, sv, tbl, wx } from "./build.ts";

/**
 * Line 5 — «Qoʻshimcha»: not in the lecture files, added from the textbook's later chapters because the
 * course's next topics (and most exams) build on them: D-29 … D-32.
 */
export const qoshimcha: Record<string, StationLesson> = {
  // ── D-29 Sanash asoslari ──
  "D-29": mathLesson({
    intro: "«Nechta usul bilan?» — diskret matematikaning eng koʻp beriladigan savoli. Parollar, IP manzillar, toʻplamlar soni, algoritm qadamlari — hammasi ikki qoidaga tayanadi: koʻpaytirish va qoʻshish.",
    rules: [
      rule("Koʻpaytirish va qoʻshish qoidasi", "Product rule, sum rule", "• Koʻpaytirish: ish [ketma-ket] ikki bosqichdan iborat, birinchisi n₁ usulda, har biridan keyin ikkinchisi n₂ usulda — jami n₁ · n₂.\n• Qoʻshish: ish [yo bir, yo boshqa] usulda (umumiy usul yoʻq) — n₁ + n₂.\n• Umumiy usullar boʻlsa — kiritish-chiqarish: n₁ + n₂ − (ikkalasida sanalganlar).", {
        formulas: [fm("n bitli satrlar soni = 2ⁿ"), fm("m elementli toʻplamdan n elementliga funksiyalar soni = nᵐ"), fm("inʼyeksiyalar soni = n(n − 1)…(n − m + 1)")],
      }),
      rule("Dirixle prinsipi", "Pigeonhole principle", "k + 1 ta (yoki undan koʻp) buyum k ta qutiga solinsa, [kamida bitta qutida ikkita] buyum boʻladi.\nUmumlashgan: N ta buyum k ta qutiga — kamida bitta qutida ⌈N/k⌉ ta.", {
        formulas: [fm("kamida bitta qutida ≥ ⌈N / k⌉ buyum")],
        examples: [{ en: "367 kishi", uz: "Kamida ikkitasining tugʻilgan kuni bir xil (366 kun)" }, { en: "100 kishi, 12 oy", uz: "Bir oyda tugʻilganlar kamida ⌈100/12⌉ = 9" }],
      }),
      rule("Oʻrinlashtirish va kombinatsiya", "Permutations, combinations", "Tartib [muhim] boʻlsa — oʻrinlashtirish, [muhim boʻlmasa] — kombinatsiya.", {
        formulas: [fm("P(n, r) = n! / (n − r)!", "n tadan r tasini tartib bilan tanlash"), fm("C(n, r) = n! / (r!(n − r)!)", "n tadan r tasini tartibsiz tanlash"), fm("C(n, r) = C(n, n − r),   C(n, 0) = C(n, n) = 1")],
        table: tbl(["", "Tartib muhim", "Tartib muhim emas"], [["Takrorsiz", "P(n, r)", "C(n, r)"], ["Takror bilan", "nʳ", "C(n + r − 1, r)"]], 0),
        warn: "«Komitet tanlash» — kombinatsiya (tartib yoʻq); «rais, kotib, gʻaznachi tanlash» — oʻrinlashtirish (lavozimlar farqli).",
      }),
      rule("Paskal uchburchagi va binom", "Pascal's triangle, binomial theorem", "Paskal ayniyati: C(n + 1, k) = C(n, k − 1) + C(n, k) — har bir son yuqoridagi ikkitasining yigʻindisi.\nBinom teoremasi: (x + y)ⁿ = Σ_{k=0}^{n} C(n, k) xⁿ⁻ᵏ yᵏ.", {
        formulas: [fm("Σ_{k=0}^{n} C(n, k) = 2ⁿ", "barcha qism-toʻplamlar soni — 22-bekatdagi |P(A)| = 2ⁿ"), fm("(x + y)³ = x³ + 3x²y + 3xy² + y³")],
      }),
    ],
    examples: [
      group("rules", "Qoidalar", [
        wx("Parol: 2 ta lotin harfi (26), keyin 3 ta raqam. Nechta?", "676 000", "26 · 26 · 10 · 10 · 10."),
        wx("Kafedrada 37 oʻqituvchi va 83 talaba. Vakil bitta kishi — nechta tanlov?", "120", "Qoʻshish qoidasi: 37 + 83."),
        wx("8 bitli satrlardan nechtasi 1 bilan boshlanadi yoki 00 bilan tugaydi?", "160", "1 bilan: 2⁷ = 128.", "00 bilan: 2⁶ = 64.", "Ikkalasi: 2⁵ = 32.", "128 + 64 − 32 = 160."),
      ]),
      group("comb", "Tanlash", [
        wx("10 kishidan 3 kishilik komissiya.", "120", "C(10, 3) = 10 · 9 · 8 / 6."),
        wx("10 kishidan rais, oʻrinbosar, kotib.", "720", "P(10, 3) = 10 · 9 · 8."),
        wx("(x + y)⁵ da x³y² koeffitsiyenti.", "10", "C(5, 2) = 10."),
        wx("Uch xil pirojniydan 5 tasini tanlash (takror mumkin).", "21", "C(3 + 5 − 1, 5) = C(7, 5) = 21."),
      ]),
    ],
    quiz: [
      q("C(6, 2) = ?", ["12", "15", "30", "36"], 1, "6 · 5 / 2."),
      q("P(5, 2) = ?", ["10", "20", "25", "120"], 1, "5 · 4."),
      q("8 bitli satrlar soni:", ["8", "64", "256", "16"], 2, "2⁸."),
      q("13 kishidan kamida ikkitasi bir oyda tugʻilgan — qaysi prinsip?", ["Induksiya", "Dirixle", "Duallik", "Kantor"], 1, "13 buyum, 12 quti."),
      q("Komitet tanlashda —", ["Oʻrinlashtirish", "Kombinatsiya", "Koʻpaytma 2ⁿ", "Faktorial"], 1, "Tartib muhim emas."),
      q("(x + y)⁴ da x²y² koeffitsiyenti:", ["4", "6", "8", "2"], 1, "C(4, 2)."),
      q("Σ_{k=0}^{5} C(5, k) = ?", ["10", "25", "32", "120"], 2, "2⁵."),
      q("3 elementli toʻplamdan 2 elementliga funksiyalar soni:", ["6", "8", "9", "5"], 1, "2³."),
      q("100 kishi, 12 oy: bir oyda kamida nechta?", ["8", "9", "10", "12"], 1, "⌈100/12⌉."),
      q("The number of ways to choose r objects from n, order irrelevant:", ["P(n, r)", "C(n, r)", "nʳ", "n!"], 1, "Combination."),
    ],
    solve: [
      sv("5 ta kitobni javonga necha xil tartibda qoʻyish mumkin?", "120", "5! = 120."),
      sv("A = {a, b, c, d, e, f} ning 3 elementli qism-toʻplamlaridan nechtasida a bor?", "10", "a — majburiy, qolgan 5 tadan 2 tasi: C(5, 2)."),
      sv("Kamida nechta talaba boʻlsa, ikkitasining familiyasi bir xil harfdan boshlanishi kafolatlanadi (29 harf)?", "30", "Dirixle: 29 quti + 1."),
      sv("SALOM soʻzidagi harflardan necha xil «soʻz» tuzish mumkin?", "120", "5 xil harf: 5!."),
    ],
  }),

  // ── D-30 Munosabatlar ──
  "D-30": mathLesson({
    intro: "«Teng», «kichik», «boʻladi», «doʻst» — bular munosabatlar. Maʼlumotlar bazasidagi jadval ham munosabat. Bu bekatda munosabat xossalarini, ekvivalentlik va tartibni oʻrganamiz.",
    rules: [
      rule("Munosabat", "Binary relation", "A dan B ga munosabat — A × B ning [har qanday qism-toʻplami]. (a, b) ∈ R yozuvi: a R b.\nA dagi munosabat — A × A ning qism-toʻplami. Funksiya — munosabatning xos holi (har bir a ga aynan bitta b).", {
        formulas: [fm("n elementli toʻplamdagi munosabatlar soni = 2^(n²)")],
        examples: [{ en: "A = {1, 2, 3, 4}, R = {(a, b) | a boʻladi b}", uz: "{(1,1), (1,2), (1,3), (1,4), (2,2), (2,4), (3,3), (4,4)}" }],
      }),
      rule("Xossalar", "Reflexive, symmetric, antisymmetric, transitive", "A dagi R munosabat:", {
        table: tbl(
          ["Xossa", "Shart", "Misol"],
          [
            ["Refleksiv", "∀a: (a, a) ∈ R", "=, ≤, «boʻladi» (ℤ⁺ da)"],
            ["Simmetrik", "(a, b) ∈ R → (b, a) ∈ R", "=, «doʻst»"],
            ["Antisimmetrik", "(a, b), (b, a) ∈ R → a = b", "≤, ⊆"],
            ["Tranzitiv", "(a, b), (b, c) ∈ R → (a, c) ∈ R", "<, ≤, ⊆, «boʻladi»"],
          ],
          1,
        ),
        warn: "Simmetrik va antisimmetrik bir-birining inkori emas: «=» ikkalasi ham, {(1,2), (2,1), (1,3)} esa hech biri emas.",
      }),
      rule("Ekvivalentlik munosabati", "Equivalence relation", "[Refleksiv + simmetrik + tranzitiv] munosabat. U toʻplamni kesishmaydigan sinflarga (ekvivalentlik sinflari) boʻladi: ［a］ = {x | x R a}.\nAsosiy misol — modul boʻyicha taqqoslash: a ≡ b (mod m) ⟺ m | (a − b). mod 3 da sinflar: ［0］, ［1］, ［2］.", {}),
      rule("Qisman tartib", "Partial order", "[Refleksiv + antisimmetrik + tranzitiv] munosabat (≼). Misollar: ℤ da ≤, ℤ⁺ da «boʻladi», P(A) da ⊆.\n«Qisman» — chunki ayrim elementlar solishtirilmaydi: 2 va 3 bir-birini boʻlmaydi. Hammasi solishtirilsa — chiziqli (toʻliq) tartib.\nHasse diagrammasi: refleksiv halqalar va tranzitiv yoylar chizilmaydi, kattasi yuqorida.", {}),
      rule("Matritsa va SQL", "Matrix representation, databases", "Chekli A dagi munosabat 0/1 matritsa bilan beriladi: mᵢⱼ = 1 ⟺ (aᵢ, aⱼ) ∈ R. Refleksiv — diagonal toʻla 1; simmetrik — matritsa simmetrik.\nMaʼlumotlar bazasi jadvali — n-ar munosabat (n-likalar toʻplami); SQL dagi SELECT — tanlash, JOIN — munosabatlarni birlashtirish.", {
        table: tbl(["R", "1", "2", "3"], rows("1 1 1 0", "2 1 1 0", "3 0 0 1"), 0),
      }),
    ],
    examples: [
      group("prop", "Xossalarni tekshirish", [
        wx("ℤ da R = {(a, b) | a + b juft}. Ekvivalentlikmi?", "Ha; 2 sinf: juftlar va toqlar.", "Refleksiv: a + a = 2a.", "Simmetrik: a + b = b + a.", "Tranzitiv: a + b, b + c juft ⇒ a + c = (a + b) + (b + c) − 2b juft."),
        wx("{1, 2, 3} da R = {(1,1), (2,2), (3,3), (1,2)}.", "Refleksiv, antisimmetrik, tranzitiv — qisman tartib; simmetrik emas.", "(1, 2) bor, (2, 1) yoʻq."),
        wx("«a < b» (ℤ da) xossalari?", "Tranzitiv, antisimmetrik; refleksiv emas, simmetrik emas.", "a < a yolgʻon.", "a < b va b < a hech qachon birga rost emas — antisimmetriklik shartsiz bajariladi."),
      ]),
      group("eq", "Sinflar", [
        wx("17 ≡ 5 (mod 6)?", "Ha.", "17 − 5 = 12 = 6 · 2."),
        wx("mod 4 boʻyicha ［3］ sinfi.", "{…, −5, −1, 3, 7, 11, …}", "4k + 3 koʻrinishidagi sonlar."),
      ]),
    ],
    quiz: [
      q("3 elementli toʻplamdagi munosabatlar soni:", ["9", "64", "512", "8"], 2, "2⁹."),
      q("Ekvivalentlik munosabati:", ["Refleksiv, simmetrik, tranzitiv", "Refleksiv, antisimmetrik, tranzitiv", "Faqat simmetrik", "Faqat tranzitiv"], 0, "Uchala xossa."),
      q("Qisman tartib:", ["Refleksiv, simmetrik, tranzitiv", "Refleksiv, antisimmetrik, tranzitiv", "Simmetrik, tranzitiv", "Antisimmetrik"], 1, "≤ kabi."),
      q("ℤ⁺ dagi «boʻladi» munosabati simmetrikmi?", ["Ha", "Yoʻq", "Faqat juftlarda", "Aniqlab boʻlmaydi"], 1, "1 | 2, lekin 2 ∤ 1."),
      q("mod 5 boʻyicha nechta ekvivalentlik sinfi?", ["4", "5", "6", "cheksiz"], 1, "Qoldiqlar 0–4."),
      q("Refleksiv munosabat matritsasi:", ["Diagonali 0", "Diagonali 1", "Simmetrik", "Nol matritsa"], 1, "(a, a) ∈ R."),
      q("Hasse diagrammasida nima chizilmaydi?", ["Elementlar", "Refleksiv halqalar va tranzitiv yoylar", "Eng kichik element", "Hammasi chiziladi"], 1, "Soddalik uchun."),
      q("23 ≡ ? (mod 7)", ["1", "2", "3", "5"], 1, "23 = 3 · 7 + 2."),
      q("«=» munosabati:", ["Faqat simmetrik", "Simmetrik ham, antisimmetrik ham", "Antisimmetrik emas", "Tranzitiv emas"], 1, "a = b va b = a ⇒ a = b."),
      q("A relation that is reflexive, symmetric and transitive is…", ["a partial order", "an equivalence relation", "a function", "a total order"], 1, "Equivalence."),
    ],
    solve: [
      sv("{1, 2, 3, 4} da R = {(a, b) | a ≤ b} ning juftliklari soni.", "10", "Diagonal 4 + (a < b) juftliklari C(4, 2) = 6."),
      sv("ℤ da R = {(a, b) | a − b ga 5 boʻlinadi} ekvivalentlik ekanini isbotlang.", "Isbotlandi. ■", "a − a = 0.", "a − b = 5k ⇒ b − a = 5(−k).", "a − b = 5k, b − c = 5l ⇒ a − c = 5(k + l)."),
      sv("{1, 2, 3, 6, 12} da «boʻladi» munosabatining Hasse diagrammasi.", "1 → 2, 1 → 3; 2 → 6, 3 → 6; 6 → 12", "1 eng pastda, 12 eng yuqorida; 2 va 3 solishtirilmaydi."),
    ],
  }),

  // ── D-31 Graflar ──
  "D-31": mathLesson({
    intro: "Yoʻllar xaritasi, ijtimoiy tarmoq, internet, hatto shu sayt xaritasi — hammasi graf: nuqtalar va ularni tutashtiruvchi chiziqlar. Bu bekatda asosiy tushunchalar va Eyler teoremalarini oʻrganamiz.",
    rules: [
      rule("Graf", "Graph, vertex, edge", "G = (V, E): V — uchlar (vertices), E — qirralar (edges); har bir qirra ikki uchni tutashtiradi.\n• Oddiy graf: halqa (loop) va karrali qirralar yoʻq.\n• Yoʻnaltirilgan graf (digraf): qirralar — strelkalar (u, v).\n• Uchning darajasi deg(v) — unga tutashgan qirralar soni (halqa 2 marta sanaladi).", {
        formulas: [fm("Σ deg(v) = 2|E|", "qoʻl berib koʻrishish teoremasi: har qirra ikki uchga hissa qoʻshadi"), fm("toq darajali uchlar soni — juft")],
      }),
      rule("Maxsus graflar", "Special graphs", "Bular testlarda tez-tez uchraydi:", {
        table: tbl(
          ["Graf", "Tavsif", "Qirralar"],
          [
            ["Kₙ — toʻliq", "har ikki uch tutashgan", "n(n − 1)/2"],
            ["Cₙ — sikl", "n uch halqada (n ≥ 3)", "n"],
            ["Pₙ — yoʻl", "n uch zanjirda", "n − 1"],
            ["Kₘ,ₙ — toʻliq ikki boʻlakli", "har bir chap uch har bir oʻng uchga", "m · n"],
            ["Qₙ — kub", "n bitli satrlar, 1 bitda farq qilsa qoʻshni", "n · 2ⁿ⁻¹"],
          ],
          2,
        ),
      }),
      rule("Yoʻl va bogʻlanganlik", "Path, connectivity", "Yoʻl — qirralar ketma-ketligi; sikl — boshlangan uchda tugaydigan yoʻl. Graf bogʻlangan, agar [har ikki uch orasida yoʻl] boʻlsa.\nGrafni kompyuterda saqlash: qoʻshnilik roʻyxati yoki qoʻshnilik matritsasi (aᵢⱼ = 1 ⟺ vᵢ va vⱼ qoʻshni).", {}),
      rule("Eyler va Gamilton", "Euler and Hamilton paths", "• Eyler sikli — [har bir qirradan] aynan bir marta oʻtib, boshlangʻich uchga qaytish. Bogʻlangan grafda mavjud ⟺ barcha uchlar darajasi juft.\n• Eyler yoʻli (sikl emas) mavjud ⟺ aynan 2 ta toq darajali uch (yoʻl ulardan boshlanib, ularda tugaydi).\n• Gamilton sikli — [har bir uchdan] aynan bir marta. Oddiy mezon yoʻq — bu masala NP-toʻliq.", {
        tip: "Kyonigsberg koʻpriklari (1736): 4 qirgʻoq, 7 koʻprik, toʻrttala uch toq darajali — har bir koʻprikdan bir marta oʻtib boʻlmaydi. Graflar nazariyasi shu masaladan boshlangan.",
      }),
    ],
    examples: [
      group("deg", "Darajalar", [
        wx("10 uchli graf, har bir uch darajasi 6. Qirralar soni?", "30", "Σ deg = 60 = 2|E|."),
        wx("Darajalari 3, 3, 3, 2 boʻlgan graf bormi?", "Yoʻq.", "Toq darajali uchlar soni 3 — toq. Teoremaga zid."),
        wx("K₆ da nechta qirra?", "15", "6 · 5 / 2 = 15 — 6 kishi qoʻl berib koʻrishsa."),
      ]),
      group("euler", "Eyler", [
        wx("K₄ da Eyler sikli bormi? K₅ da-chi?", "K₄ — yoʻq; K₅ — bor.", "K₄: har bir daraja 3 (toq).", "K₅: har bir daraja 4 (juft)."),
        wx("C₅ da Eyler va Gamilton sikllari bormi?", "Ikkalasi ham bor — siklning oʻzi.", "Barcha darajalar 2."),
        wx("Q₃ (kub) da nechta uch va qirra?", "8 uch, 12 qirra", "2³ = 8; 3 · 2² = 12."),
      ]),
    ],
    quiz: [
      q("Σ deg(v) = ?", ["|E|", "2|E|", "|V|", "|V| · |E|"], 1, "Har qirra ikki marta."),
      q("K₅ dagi qirralar soni:", ["5", "10", "20", "25"], 1, "5 · 4 / 2."),
      q("Eyler sikli mavjud (bogʻlangan grafda) ⟺", ["Barcha darajalar juft", "Barcha darajalar toq", "Graf toʻliq", "Uchlar soni juft"], 0, "Eyler teoremasi."),
      q("Aynan 2 ta toq darajali uch boʻlsa —", ["Eyler sikli bor", "Eyler yoʻli bor (sikl emas)", "Gamilton sikli bor", "Graf bogʻlanmagan"], 1, "Yoʻl toq uchlarda boshlanib tugaydi."),
      q("K₃,₄ dagi qirralar:", ["7", "12", "6", "14"], 1, "3 · 4."),
      q("Toq darajali uchlar soni doim:", ["Toq", "Juft", "0", "2"], 1, "Qoʻl berib koʻrishish teoremasi natijasi."),
      q("Kyonigsberg koʻpriklari masalasi kimga tegishli?", ["Kantor", "Eyler", "Bul", "Gamilton"], 1, "1736."),
      q("Gamilton sikli — har biridan bir marta oʻtadi:", ["Qirra", "Uch", "Daraja", "Komponent"], 1, "Uchlardan."),
      q("C₆ dagi qirralar:", ["5", "6", "12", "15"], 1, "Sikl: n qirra."),
      q("The degree of a vertex is…", ["the number of edges incident to it", "the number of vertices", "the length of the longest path", "always even"], 0, "Degree."),
    ],
    solve: [
      sv("7 uchli grafda har bir uch darajasi 3 boʻla oladimi?", "Yoʻq.", "Σ deg = 21 — toq, lekin 2|E| juft boʻlishi kerak."),
      sv("Darajalari 4, 4, 2, 2, 2 boʻlgan bogʻlangan grafda Eyler sikli bormi? Qirralar soni?", "Bor; 7 qirra", "Hammasi juft.", "Σ = 14 = 2|E|."),
      sv("Kₙ da Eyler sikli qachon bor?", "n toq boʻlganda", "Har bir uch darajasi n − 1 — juft boʻlishi kerak."),
    ],
  }),

  // ── D-32 Daraxtlar ──
  "D-32": mathLesson({
    intro: "Papkalar tuzilmasi, oila shajarasi, turnir jadvali, qaror qabul qilish sxemasi — bular daraxtlar. Daraxt — sikli yoʻq bogʻlangan graf; ular qidiruv, saralash va siqish algoritmlarining asosi.",
    rules: [
      rule("Daraxt", "Tree", "Daraxt — [bogʻlangan va siklsiz] yoʻnaltirilmagan graf. Teng kuchli taʼriflar: har ikki uch orasida aynan bitta oddiy yoʻl bor; bogʻlangan va |E| = |V| − 1; siklsiz va bitta qirra qoʻshilsa sikl paydo boʻladi.", {
        formulas: [fm("n uchli daraxtda n − 1 qirra")],
        warn: "|E| = |V| − 1 yolgʻiz oʻzi yetmaydi — graf bogʻlangan (yoki siklsiz) ham boʻlishi kerak.",
      }),
      rule("Ildizli daraxt", "Rooted tree", "Bir uch ildiz deb tanlansa, qirralar ildizdan uzoqlashadigan yoʻnalish oladi. Atamalar: ota (parent), bola (child), aka-uka (siblings), barg (leaf — bolasi yoʻq), ichki uch.\nm-ar daraxt — har bir ichki uchda koʻpi bilan m bola; toʻliq m-ar — aynan m ta. Ikkilik (binar) daraxt — m = 2.\nBalandlik h — ildizdan eng uzoq bargacha qirralar soni.", {
        formulas: [fm("toʻliq m-ar daraxt, i ichki uch:  n = m·i + 1 uch"), fm("balandligi h boʻlgan m-ar daraxtda barglar ≤ mʰ"), fm("binar qidiruv daraxti: qidiruv ≈ h ≥ ⌈log₂(barglar)⌉ qadam")],
      }),
      rule("Qoʻllanilishi", "Applications", "• Binar qidiruv daraxti: chap shoxda kichiklar, oʻngda kattalar — qidiruv O(h).\n• Qaror daraxti: n ta elementni solishtirish orqali saralash kamida ⌈log₂ n!⌉ solishtirish talab qiladi — shuning uchun O(n log n) dan tez saralash yoʻq.\n• Huffman kodi: tez-tez uchraydigan belgiga qisqa kod — fayllarni siqish.\n• Skelet daraxt (spanning tree): bogʻlangan grafning barcha uchlarini qamrab olgan daraxt; eng arzoni — minimal skelet daraxt (Prim, Kruskal algoritmlari).", {}),
      rule("Aylanib chiqish", "Tree traversal", "Ildizli daraxt uchlarini tartib bilan koʻrish:", {
        table: tbl(["Usul", "Tartib"], [["Preorder", "ildiz → chap → oʻng"], ["Inorder", "chap → ildiz → oʻng"], ["Postorder", "chap → oʻng → ildiz"]], 1),
        tip: "Ifoda daraxti (x + y) · z: inorder — x + y · z (qavs kerak), preorder — · + x y z (polyak yozuvi), postorder — x y + z · (teskari polyak: kalkulyator va stek mashinalari).",
      }),
    ],
    examples: [
      group("count", "Sanash", [
        wx("100 ichki uchli toʻliq binar daraxtda nechta uch va barg?", "201 uch, 101 barg", "n = 2 · 100 + 1 = 201.", "Barglar = 201 − 100."),
        wx("Shaxmat turniri olimpiya tizimida: 64 oʻyinchi. Nechta oʻyin?", "63", "Toʻliq binar daraxt: 64 barg ⇒ 63 ichki uch.", "Har bir oʻyinda bittadan chiqib ketadi."),
        wx("Daraxtda 15 uch. Qirralar?", "14", "n − 1."),
      ]),
      group("trav", "Aylanib chiqish", [
        wx("Ifoda: ((x + y) ↑ 2) + ((x − 4) / 3). Postorder?", "x y + 2 ↑ x 4 − 3 / +", "Chap qism: x y + 2 ↑.", "Oʻng qism: x 4 − 3 /.", "Ildiz: + oxirida."),
        wx("Postorder 7 2 3 * − 4 + ni hisoblang.", "5", "2 · 3 = 6.", "7 − 6 = 1.", "1 + 4 = 5."),
      ]),
    ],
    quiz: [
      q("n uchli daraxtda qirralar soni:", ["n", "n − 1", "n + 1", "2n"], 1, "Asosiy xossa."),
      q("Daraxt — bu:", ["Har qanday graf", "Bogʻlangan siklsiz graf", "Toʻliq graf", "Yoʻnaltirilgan sikl"], 1, "Taʼrif."),
      q("Toʻliq binar daraxt, 10 ichki uch. Uchlar soni:", ["20", "21", "11", "19"], 1, "2 · 10 + 1."),
      q("64 oʻyinchili olimpiya turnirida oʻyinlar:", ["32", "63", "64", "128"], 1, "Har oʻyinda bitta chiqadi."),
      q("Inorder tartibi:", ["ildiz, chap, oʻng", "chap, ildiz, oʻng", "chap, oʻng, ildiz", "oʻng, ildiz, chap"], 1, "In — oʻrtada."),
      q("Balandligi 3 boʻlgan binar daraxtda koʻpi bilan nechta barg?", ["3", "6", "8", "9"], 2, "2³."),
      q("Barg (leaf) —", ["Ildiz", "Bolasi yoʻq uch", "Eng katta darajali uch", "Ichki uch"], 1, "Leaf."),
      q("Postorder 3 4 + 2 * = ?", ["11", "14", "10", "24"], 1, "(3 + 4) · 2."),
      q("Minimal skelet daraxtni qaysi algoritm topadi?", ["Binar qidiruv", "Kruskal", "Pufakchali", "Quine–McCluskey"], 1, "Prim yoki Kruskal."),
      q("A tree with n vertices has how many edges?", ["n", "n − 1", "n²", "2n − 1"], 1, "n − 1."),
    ],
    solve: [
      sv("5, 3, 8, 1, 4, 9 sonlarini shu tartibda binar qidiruv daraxtiga qoʻying. Balandlik?", "Ildiz 5; chapda 3 (bolalari 1, 4), oʻngda 8 (bolasi 9); balandlik 2"),
      sv("Daraxtda 3 ta uch 3-darajali, 2 tasi 2-darajali, qolganlari barg (1-daraja). Barglar soni?", "5", "Uchlar n = 5 + b, qirralar n − 1.", "Σ deg = 9 + 4 + b = 2(4 + b) ⇒ b = 5."),
      sv("Prefiks ifoda + * 2 3 − 8 4 ni hisoblang.", "10", "* 2 3 = 6; − 8 4 = 4; 6 + 4."),
    ],
  }),
};
