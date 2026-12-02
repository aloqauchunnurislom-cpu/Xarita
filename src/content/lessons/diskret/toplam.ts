import type { StationLesson } from "../types.ts";
import { fm, group, mathLesson, q, rule, sv, tbl, wx } from "./build.ts";

/** Line 4, first half — toʻplamlar va funksiyalar (8–9-maʼruza): D-22 … D-25. */
export const toplam: Record<string, StationLesson> = {
  // ── D-22 Toʻplamlar ──
  "D-22": mathLesson({
    intro: "Munosabatlar, graflar, funksiyalar, avtomatlar — hammasi toʻplamlar tilida quriladi. Bu bekatda toʻplamni yozish, qism-toʻplamni tanish va elementlarni sanashni oʻrganamiz.",
    rules: [
      rule("Toʻplam", "Set, element", "Toʻplam — [tartibsiz] obyektlar jamlanmasi; obyektlar — elementlar. a ∈ A — «a A ga tegishli», a ∉ A — tegishli emas.\nTartib va takror ahamiyatsiz: {1, 3, 5} = {5, 3, 1} = {1, 1, 3, 5}.\nIkki toʻplam teng, agar ular [aynan bir xil elementlardan] iborat boʻlsa: A = B ⟺ ∀x (x ∈ A ↔ x ∈ B).", {
        table: tbl(["Belgi", "Toʻplam"], [["ℕ", "natural sonlar {0, 1, 2, …} (Rosen boʻyicha 0 bilan)"], ["ℤ", "butun sonlar"], ["ℤ⁺", "musbat butun sonlar {1, 2, 3, …}"], ["ℚ", "ratsional sonlar"], ["ℝ", "haqiqiy sonlar"], ["∅ yoki {}", "boʻsh toʻplam"]], 0),
        warn: "∅ va {∅} — boshqa-boshqa! ∅ da element yoʻq, {∅} da bitta element bor (boʻsh toʻplamning oʻzi).",
      }),
      rule("Toʻplamni berish", "Roster and set-builder notation", "• Roʻyxat bilan: V = {a, e, i, o, u}; O = {1, 3, 5, 7, 9}.\n• Xossa bilan (set-builder): O = {x ∈ ℤ⁺ | x toq va x < 10}; ℚ = {p/q | p, q ∈ ℤ, q ≠ 0}.\n• Venn diagrammasi: U (universal toʻplam) — toʻrtburchak, toʻplamlar — doiralar.", {}),
      rule("Qism-toʻplam", "Subset, proper subset", "A ⊆ B — A ning [har bir elementi] B da ham bor: ∀x (x ∈ A → x ∈ B).\nA ⊂ B (xos qism-toʻplam) — A ⊆ B va A ≠ B.\nHar qanday A uchun: ∅ ⊆ A va A ⊆ A.\nA = B ⟺ A ⊆ B va B ⊆ A — toʻplamlar tengligi shunday isbotlanadi.", {
        warn: "∈ va ⊆ ni adashtirmang: 1 ∈ {1, 2}, lekin {1} ⊆ {1, 2}. {1} ∈ {1, 2} — yolgʻon (lekin {1} ∈ {{1}, 2} — rost).",
      }),
      rule("Quvvat va darajali toʻplam", "Cardinality, power set", "|A| — chekli toʻplamdagi turli elementlar soni: |{a, b, c}| = 3, |∅| = 0.\nP(A) — A ning [barcha qism-toʻplamlari] toʻplami: P({0, 1}) = {∅, {0}, {1}, {0, 1}}.", {
        formulas: [fm("|P(A)| = 2ⁿ,  n = |A|", "har bir element uchun ikki tanlov: kiradi / kirmaydi"), fm("k elementli qism-toʻplamlar soni = C(n, k) = n! / (k!(n − k)!)"), fm("aniq elementni oʻz ichiga olgan qism-toʻplamlar = 2ⁿ⁻¹")],
      }),
      rule("Dekart koʻpaytmasi", "Cartesian product", "A × B = {(a, b) | a ∈ A, b ∈ B} — barcha [tartiblangan juftliklar]. (a, b) ≠ (b, a), agar a ≠ b.\nA × B × C — tartiblangan uchliklar. A × B ning har bir qism-toʻplami — A dan B ga munosabat (30-bekat).", {
        formulas: [fm("|A × B| = |A| · |B|"), fm("A × B ≠ B × A  (umumiy holda)")],
        examples: [{ en: "A = {1, 2}, B = {a, b, c}:  A × B = ?", uz: "{(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)} — 6 ta juftlik" }],
      }),
    ],
    examples: [
      group("count", "Sanash", [
        wx("A = {a, b, c, d, e, f}. Nechta qism-toʻplamida a bor?", "32", "a ni albatta olamiz, qolgan 5 element uchun 2 tanlov: 2⁵."),
        wx("Xuddi shu A da b bor, c yoʻq qism-toʻplamlar soni?", "16", "b — majburiy, c — taqiqlangan; qolgan 4 element erkin: 2⁴."),
        wx("Xuddi shu A ning 2 elementli qism-toʻplamlari soni?", "15", "C(6, 2) = 6 · 5 / 2."),
        wx("A ga 1 element qoʻshilsa qism-toʻplamlar soni, 1 element olib tashlangandagidan 24 ta koʻp. |P(A)| = ?", "16", "|A| = n: 2ⁿ⁺¹ − 2ⁿ⁻¹ = 24.", "2ⁿ⁻¹(4 − 1) = 24 ⇒ 2ⁿ⁻¹ = 8 ⇒ n = 4.", "|P(A)| = 2⁴ = 16."),
      ]),
      group("rel", "Tegishlilik", [
        wx("A = 36 ning natural boʻluvchilari, B = 24 ning natural boʻluvchilari. |A ∩ B| = ?", "6", "Umumiy boʻluvchilar = EKUB(36, 24) = 12 ning boʻluvchilari.", "{1, 2, 3, 4, 6, 12} — 6 ta."),
        wx("48 ning butun boʻluvchilari soni?", "20", "48 = 2⁴ · 3: natural boʻluvchilar (4 + 1)(1 + 1) = 10.", "Butun — manfiylari ham: 20."),
        wx("P(∅) va P({∅}) ni yozing.", "P(∅) = {∅};  P({∅}) = {∅, {∅}}", "|P(∅)| = 2⁰ = 1, |P({∅})| = 2¹ = 2."),
      ]),
    ],
    quiz: [
      q("A = {a, b, c, d, e, f} ning nechta qism-toʻplamida a bor?", ["16", "8", "32", "64"], 2, "2⁵."),
      q("|P(A)| = ?, agar |A| = 5", ["10", "25", "32", "5"], 2, "2⁵."),
      q("A = {a, b, c, d, e, f} ning 2 elementli qism-toʻplamlari:", ["15", "4", "8", "16"], 0, "C(6, 2)."),
      q("|A × B|, agar |A| = 3, |B| = 4:", ["7", "12", "64", "81"], 1, "3 · 4."),
      q("Qaysi biri doim rost?", ["∅ ∈ A", "∅ ⊆ A", "A ⊂ A", "A ∈ A"], 1, "Boʻsh toʻplam har qanday toʻplamning qism-toʻplami."),
      q("{1, 3, 5} va {5, 1, 3, 3}:", ["Teng", "Teng emas", "Biri ikkinchisining xos qismi", "Aniqlab boʻlmaydi"], 0, "Tartib va takror ahamiyatsiz."),
      q("|{∅}| = ?", ["0", "1", "2", "aniqlanmagan"], 1, "Bitta element — ∅."),
      q("Qaysi biri rost?", ["{1} ∈ {1, 2}", "1 ⊆ {1, 2}", "{1} ⊆ {1, 2}", "{1, 2} ⊂ {1, 2}"], 2, "Qism-toʻplam belgisi."),
      q("{1; 2} ⊂ {1; 2; 3; 4}, {1; 3} ⊂ {1; 2; 3; 5}, {2; 3} ⊂ {1; 2; 4; 5} — qaysilari toʻgʻri?", ["Birinchi va ikkinchi", "Birinchi va uchinchi", "Hammasi", "Faqat uchinchi"], 0, "3 ∉ {1, 2, 4, 5}."),
      q("The power set of A is…", ["A × A", "the set of all subsets of A", "the complement of A", "|A|²"], 1, "P(A)."),
    ],
    solve: [
      sv("A = {1, 2, 3}. P(A) ni yozing.", "{∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}} — 8 ta", "2³ = 8."),
      sv("A = {0, 1}, B = {x, y}. A × B va B × A ni yozing. Ular tengmi?", "A × B = {(0,x), (0,y), (1,x), (1,y)}; B × A = {(x,0), (x,1), (y,0), (y,1)}; teng emas", "Juftliklar tartiblangan."),
      sv("A = {x ∈ ℤ | x ≥ 2}, B = {x ∈ ℤ | x ≥ 8}. B ⊆ A mi? |A ∩ B|?", "Ha, B ⊆ A; A ∩ B = B — cheksiz", "x ≥ 8 ⇒ x ≥ 2."),
      sv("B ≠ ∅, B ⊂ A, |A| = m, |B| = n, n + 3m = 18. m = ?", "m = 5", "n < m va n ≥ 1.", "m = 5 ⇒ n = 3 (< 5 ✓). m = 4 ⇒ n = 6 (> 4 ✗). m = 6 ⇒ n = 0 (B = ∅ ✗)."),
    ],
  }),

  // ── D-23 Toʻplam amallari va qonunlari ──
  "D-23": mathLesson({
    intro: "Toʻplamlar bilan ham amallar bajariladi — va ularning qonunlari mantiq qonunlarining aynan nusxasi. Bonus: kiritish-chiqarish prinsipi — «ikki marta sanalganini bir marta ayir».",
    rules: [
      rule("Amallar", "Union, intersection, difference, complement", "Har bir toʻplam amali — mantiqiy amalning tarjimasi:", {
        table: tbl(
          ["Amal", "Taʼrif", "Mantiq"],
          [
            ["A ∪ B — birlashma", "{x | x ∈ A ∨ x ∈ B}", "∨"],
            ["A ∩ B — kesishma", "{x | x ∈ A ∧ x ∈ B}", "∧"],
            ["A − B (A \\ B) — ayirma", "{x | x ∈ A ∧ x ∉ B}", "p ∧ ¬q"],
            ["Ā (A′) — toʻldiruvchi", "{x ∈ U | x ∉ A}", "¬"],
            ["A ⊕ B — simmetrik ayirma", "(A − B) ∪ (B − A)", "⊕"],
          ],
          0,
        ),
        tip: "A ∩ B = ∅ boʻlsa, A va B kesishmaydigan (disjoint) toʻplamlar. A − B = A ∩ B̄ — bu ayirmani toʻldiruvchi orqali yozish usuli.",
      }),
      rule("Qonunlar", "Set identities", "Har bir qonun 6-bekatdagi mantiqiy qonunning tarjimasi (∨ → ∪, ∧ → ∩, ¬ → toʻldiruvchi, T → U, F → ∅):", {
        table: tbl(
          ["Qonun", "Ayniyat"],
          [
            ["Ayniyat", "A ∪ ∅ = A,  A ∩ U = A"],
            ["Ustunlik", "A ∪ U = U,  A ∩ ∅ = ∅"],
            ["Idempotentlik", "A ∪ A = A,  A ∩ A = A"],
            ["Toʻldiruvchi", "A ∪ Ā = U,  A ∩ Ā = ∅,  (Ā)′ = A"],
            ["Taqsimot", "A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)"],
            ["Taqsimot", "A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)"],
            ["De Morgan", "(A ∪ B)′ = Ā ∩ B̄,  (A ∩ B)′ = Ā ∪ B̄"],
            ["Yutilish", "A ∪ (A ∩ B) = A,  A ∩ (A ∪ B) = A"],
          ],
          1,
        ),
      }),
      rule("Ayniyatni isbotlash", "Proving set identities", "Uch usul:\n1) Ikki tomonlama qism-toʻplam: chap ⊆ oʻng va oʻng ⊆ chap.\n2) Taʼrif zanjiri (set-builder): x ∈ A ∩ (B ∪ C) ⟺ x ∈ A ∧ (x ∈ B ∨ x ∈ C) ⟺ (x ∈ A ∧ x ∈ B) ∨ (x ∈ A ∧ x ∈ C) ⟺ x ∈ (A ∩ B) ∪ (A ∩ C).\n3) Aʼzolik jadvali (rostlik jadvaliga oʻxshash: 1 — tegishli, 0 — yoʻq).", {}),
      rule("Kiritish-chiqarish prinsipi", "Inclusion–exclusion", "Birlashmani sanashda kesishma [ikki marta] sanaladi — bir marta ayiramiz:", {
        formulas: [fm("|A ∪ B| = |A| + |B| − |A ∩ B|"), fm("|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|"), fm("1 dan n gacha k ga boʻlinadigan sonlar soni = ⌊n / k⌋")],
      }),
      rule("Rostlik toʻplami va filtrlash", "Truth sets, database queries", "P(x) predikatning rostlik toʻplami: {x ∈ D | P(x)}. ℤ da |x| = 1 → {−1, 1}; x² = 2 → ∅.\n∀x∈S P(x) = ∀x (x ∈ S → P(x)) — kvantor ham toʻplam tilida.\nMaʼlumotlar bazasida: A — matematikani topshirganlar, B — dasturlashni: A ∪ B — kamida bittasini, A ∩ B — ikkalasini, A − B — faqat matematikani, Ā — matematikani topshirmaganlar. SQL dagi OR, AND, EXCEPT aynan shu.", {}),
    ],
    examples: [
      group("ops", "Amallar", [
        wx("A = {1, 3, 5}, B = {1, 2, 3}. A ∪ B, A ∩ B, A − B, B − A, A ⊕ B?", "{1, 2, 3, 5}, {1, 3}, {5}, {2}, {2, 5}", "Ayirma — faqat birinchisida borlari.", "Simmetrik ayirma — aynan bittasida borlari."),
        wx("Venn: (A ∩ B̄) ∪ (Ā ∩ B) qaysi soha?", "A ⊕ B — kesishmasidan tashqari ikkala doira", "A ∩ B̄ — faqat A; Ā ∩ B — faqat B."),
        wx("A = {4n | n ∈ ℕ}, B = {4n + 2 | n ∈ ℕ}. A ∪ B?", "Barcha juft natural sonlar {2n}", "4 ga boʻlinadiganlar va 4 ga boʻlganda 2 qoldiq beradiganlar — hamma juftlar."),
      ]),
      group("ie", "Kiritish-chiqarish", [
        wx("1 dan 200 gacha nechta son 6 ga boʻlinadi, lekin 9 ga boʻlinmaydi?", "22", "6 ga: ⌊200/6⌋ = 33.", "6 ga ham, 9 ga ham ⇔ EKUK(6, 9) = 18 ga: ⌊200/18⌋ = 11.", "33 − 11 = 22."),
        wx("30 oʻquvchi: 3x + 1 tasi rus tilini, 2x − 1 tasi ingliz tilini, x − 1 tasi ikkalasini biladi, 5 tasi hech birini. Rus tilini nechtasi biladi?", "19", "Kamida bittasini biladiganlar: 30 − 5 = 25.", "Kiritish-chiqarish: (3x + 1) + (2x − 1) − (x − 1) = 25 ⇒ 4x + 1 = 25 ⇒ x = 6.", "Rus tili: 3 · 6 + 1 = 19. Tekshiruv: 19 + 11 − 5 = 25 ✓."),
        wx("|A| = 10, |B| = 12, |C| = 15. |A ∪ B ∪ C| eng kamida?", "15", "Eng koʻp kesishsa: A ⊆ C va B ⊆ C.", "Unda birlashma = C, 15 ta."),
      ]),
    ],
    quiz: [
      q("A − B qaysi ifodaga teng?", ["A ∩ B", "A ∩ B̄", "Ā ∩ B", "A ∪ B̄"], 1, "B da yoʻq, A da bor."),
      q("(A ∪ B)′ = ?", ["Ā ∪ B̄", "Ā ∩ B̄", "A ∩ B", "A′ ∪ B"], 1, "De Morgan."),
      q("|A ∪ B|, agar |A| = 8, |B| = 5, |A ∩ B| = 3:", ["13", "10", "16", "11"], 1, "8 + 5 − 3."),
      q("1 dan 200 gacha 6 ga boʻlinib, 9 ga boʻlinmaydigan sonlar:", ["22", "33", "44", "11"], 0, "33 − 11."),
      q("(A ∩ B′) ∪ (A′ ∩ B) qaysi amal?", ["A ∩ B", "A ∪ B", "A ⊕ B", "A − B"], 2, "Simmetrik ayirma."),
      q("A ∩ (A ∪ B) = ?", ["B", "A ∪ B", "A", "∅"], 2, "Yutilish."),
      q("A va B kesishmaydigan (disjoint), agar:", ["A ∪ B = U", "A ∩ B = ∅", "A ⊆ B", "A − B = ∅"], 1, "Umumiy element yoʻq."),
      q("A = {x ∈ ℤ | x ≥ 2} ning ℤ ga nisbatan toʻldiruvchisi:", ["{x | x ≥ 2}", "{x ∈ ℤ | x < 2}", "{x ∈ ℤ | x < 1}", "∅"], 1, "≥ 2 ning inkori < 2."),
      q("Rus/ingliz masalasida (30 oʻquvchi, 5 tasi hech birini) rus tilini biladiganlar:", ["16", "19", "21", "11"], 1, "x = 6 ⇒ 3x + 1 = 19."),
      q("A ∪ (B ∩ C) = ?", ["(A ∪ B) ∩ (A ∪ C)", "(A ∩ B) ∪ (A ∩ C)", "A ∩ B ∩ C", "(A ∪ B) ∪ C"], 0, "Distributive law."),
    ],
    solve: [
      sv("U = {1, …, 10}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7}. Ā ∩ B, (A ∪ B)′, A ⊕ B.", "{6, 7}; {8, 9, 10}; {1, 2, 3, 6, 7}", "Ā = {6, …, 10}."),
      sv("1 dan 100 gacha 2 ga yoki 3 ga boʻlinadigan sonlar soni.", "67", "50 + 33 − 16 = 67 (6 ga boʻlinadiganlar 16 ta)."),
      sv("(A − B) − C = A − (B ∪ C) ni taʼrif zanjiri bilan isbotlang.", "Isbotlandi. ■", "x ∈ (A − B) − C ⟺ x ∈ A ∧ x ∉ B ∧ x ∉ C.", "⟺ x ∈ A ∧ ¬(x ∈ B ∨ x ∈ C) ⟺ x ∈ A − (B ∪ C)."),
      sv("A = {x ∈ ℝ | x² ≤ 64}, B = {x ∈ ℝ | x² > 4}. A ∩ B?", "−8 ≤ x < −2 yoki 2 < x ≤ 8", "A: −8 ≤ x ≤ 8. B: x < −2 yoki x > 2."),
    ],
  }),

  // ── D-24 Sanaluvchan va sanalmaydigan ──
  "D-24": mathLesson({
    intro: "Cheksizliklar ham har xil boʻladi. Natural sonlar qancha boʻlsa, toq sonlar ham, ratsional sonlar ham shuncha — lekin haqiqiy sonlar koʻproq. Isboti — Kantorning ajoyib diagonal argumenti.",
    rules: [
      rule("Teng quvvat", "Same cardinality", "Cheksiz toʻplamlarni sanab boʻlmaydi — juftlab solishtiramiz. A va B orasida [biyeksiya] (birga-bir va ustiga moslik) boʻlsa, |A| = |B|. A dan B ga inʼyeksiya boʻlsa, |A| ≤ |B|.", {}),
      rule("Sanaluvchanlik", "Countable sets", "Toʻplam sanaluvchan, agar u chekli boʻlsa yoki ℤ⁺ bilan teng quvvatli boʻlsa. Cheksiz sanaluvchan toʻplam quvvati — ℵ₀ («alef-nol»).\nAmaliy mezon: elementlarni [s₁, s₂, s₃, … roʻyxatiga] terib chiqish mumkin boʻlsa (har bir element qachondir chiqadi) — sanaluvchan.", {
        examples: [
          { en: "Toq musbat sonlar: f(n) = 2n − 1", uz: "ℤ⁺ → {1, 3, 5, …} biyeksiya — sanaluvchan" },
          { en: "ℤ: 0, 1, −1, 2, −2, 3, −3, …", uz: "Roʻyxat bor — sanaluvchan" },
          { en: "ℚ⁺: p/q ni p + q = 2, 3, 4, … boʻyicha diagonal sanash", uz: "Sanaluvchan, takroriy kasrlar (2/2 = 1/1) tashlab ketiladi" },
        ],
      }),
      rule("Hilbert mehmonxonasi", "Hilbert's Grand Hotel", "Cheksiz xonali, toʻla mehmonxonaga yangi mehmon keldi: n-xonadagini n + 1-xonaga koʻchiramiz — 1-xona boʻshaydi. Cheksiz koʻp yangi mehmon kelsa: n → 2n, toq xonalar boʻshaydi.\nXulosa: cheksiz toʻplam [oʻzining xos qismi bilan teng quvvatli] boʻlishi mumkin — chekli toʻplamda bu imkonsiz.", {}),
      rule("Kantorning diagonal argumenti", "Cantor's diagonal argument", "ℝ sanalmaydi. Isbot (ziddiyat): 0 va 1 orasidagi barcha haqiqiy sonlar roʻyxati bor deylik: r₁ = 0.d₁₁d₁₂…, r₂ = 0.d₂₁d₂₂…, …\nYangi r = 0.d₁d₂d₃… tuzamiz: dᵢ = 4, agar dᵢᵢ ≠ 4; dᵢ = 5, agar dᵢᵢ = 4. Unda r [i-raqamda rᵢ dan farq qiladi] — roʻyxatda yoʻq. Zid! ■", {
        formulas: [fm("|ℕ| = |ℤ| = |ℚ| = ℵ₀ < |ℝ|")],
        tip: "Sanaluvchan toʻplamlar birlashmasi sanaluvchan (a₁, b₁, a₂, b₂, … navbat bilan). Shuning uchun irratsional sonlar sanalmaydi: aks holda ℝ = ℚ ∪ (irratsionallar) sanaluvchan boʻlib qolardi.",
      }),
    ],
    examples: [
      group("count", "Sanaluvchanmi?", [
        wx("Juft musbat sonlar {2, 4, 6, …} sanaluvchanmi?", "Ha: f(n) = 2n.", "Inʼyektiv: 2n = 2m ⇒ n = m.", "Syurʼyektiv: har bir juft 2k = f(k)."),
        wx("Manfiy butun sonlar?", "Ha: f(n) = −n.", "ℤ⁺ ↔ {−1, −2, …}."),
        wx("0 va 1 orasidagi haqiqiy sonlar?", "Yoʻq — Kantor.", "Diagonal argument."),
        wx("3 ga karrali butun sonlar?", "Ha: 0, 3, −3, 6, −6, …", "ℤ kabi roʻyxat."),
      ]),
    ],
    quiz: [
      q("Qaysi toʻplam sanalmaydi?", ["ℤ", "ℚ", "ℝ", "toq sonlar"], 2, "Kantor."),
      q("|ℤ⁺| = |toq musbat sonlar| ni koʻrsatuvchi funksiya:", ["f(n) = n²", "f(n) = 2n − 1", "f(n) = 2n", "f(n) = n + 1"], 1, "1, 3, 5, …"),
      q("ℵ₀ — bu:", ["Haqiqiy sonlar quvvati", "Cheksiz sanaluvchan toʻplam quvvati", "Boʻsh toʻplam quvvati", "Eng katta son"], 1, "Alef-nol."),
      q("ℚ sanaluvchanmi?", ["Ha", "Yoʻq", "Faqat ℚ⁺", "Zich boʻlgani uchun yoʻq"], 0, "Diagonal sanash."),
      q("Cheksiz toʻplam oʻzining xos qism-toʻplami bilan teng quvvatli boʻla oladimi?", ["Hech qachon", "Ha", "Faqat ℝ", "Faqat chekli"], 1, "Hilbert mehmonxonasi."),
      q("Ikki sanaluvchan toʻplam birlashmasi:", ["Sanalmaydi", "Sanaluvchan", "Chekli", "Boʻsh"], 1, "Navbat bilan sanash."),
      q("Kantor argumenti qaysi isbot turi?", ["Induksiya", "Ziddiyat", "Konstruktiv", "Hollar"], 1, "Roʻyxat bor degan farazga zid."),
      q("Irratsional sonlar toʻplami:", ["Sanaluvchan", "Sanalmaydi", "Chekli", "Boʻsh"], 1, "Aks holda ℝ sanaluvchan boʻlardi."),
      q("|A| = |B| boʻlishi uchun kerak:", ["A ⊆ B", "A va B orasida biyeksiya", "A ∩ B = ∅", "A = B"], 1, "Teng quvvat taʼrifi."),
      q("A set that is finite or has the same cardinality as ℤ⁺ is…", ["uncountable", "countable", "empty", "dense"], 1, "Countable."),
    ],
    solve: [
      sv("ℤ uchun ℤ⁺ → ℤ biyeksiyani formula bilan yozing.", "f(n) = n/2 (n juft), f(n) = −(n − 1)/2 (n toq)", "f(1) = 0, f(2) = 1, f(3) = −1, f(4) = 2, …"),
      sv("Hilbert mehmonxonasiga bir vaqtda 3 ta mehmon keldi. Qanday joylashtiramiz?", "n → n + 3; 1, 2, 3-xonalar boʻshaydi."),
      sv("ℤ⁺ × ℤ⁺ sanaluvchan ekanini tushuntiring.", "Juftliklarni a + b = 2, 3, 4, … diagonallari boʻyicha terib chiqamiz.", "Har bir diagonal chekli — har bir juftlik qachondir chiqadi."),
    ],
  }),

  // ── D-25 Funksiyalar ──
  "D-25": mathLesson({
    intro: "Funksiya — har bir kirishga aynan bitta chiqish. Dasturdagi funksiya, xesh, shifrlash — hammasi shu. Bu bekatda funksiya turlarini (in-, syur-, biyeksiya), teskari funksiya va kompozitsiyani oʻrganamiz.",
    rules: [
      rule("Funksiya", "Function, domain, codomain, range", "f: A → B — A ning [har bir] elementiga B ning [aynan bitta] elementini moslashtiradi.\n• A — aniqlanish sohasi (domain), B — qiymatlar sohasi (codomain).\n• f(a) = b: b — a ning tasviri, a — b ning asli.\n• Range (tasvir) — haqiqatan olingan qiymatlar: f(A) ⊆ B.\n• S ⊆ A ning tasviri: f(S) = {f(s) | s ∈ S}.", {
        warn: "f(x) = ±√(x² + 1) funksiya emas (bitta x ga ikki qiymat). f(x) = 1/(x² − 4) esa ℝ → ℝ funksiya emas — x = ±2 da aniqlanmagan.",
      }),
      rule("Inʼyeksiya, syurʼyeksiya, biyeksiya", "One-to-one, onto, bijection", "• Inʼyektiv (birga-bir): f(a) = f(b) ⇒ a = b — [har xil kirish, har xil chiqish].\n• Syurʼyektiv (ustiga): ∀b ∈ B ∃a ∈ A: f(a) = b — [B ning har bir elementi olinadi].\n• Biyektiv — ham inʼyektiv, ham syurʼyektiv; faqat biyeksiyaning teskarisi bor.", {
        table: tbl(
          ["Funksiya", "Inʼyektiv", "Syurʼyektiv"],
          [
            ["f(n) = n + 5, ℤ → ℤ", "ha", "ha — biyeksiya"],
            ["f(n) = 2n + 1, ℤ → ℤ", "ha", "yoʻq (juftlar olinmaydi)"],
            ["f(n) = n² + 1, ℤ → ℤ", "yoʻq (f(1) = f(−1))", "yoʻq"],
            ["f(n) = ⌈n/2⌉, ℤ → ℤ", "yoʻq (f(1) = f(2))", "ha"],
            ["f(x) = −3x + 4, ℝ → ℝ", "ha", "ha — biyeksiya"],
            ["f(x) = x², ℝ → ℝ", "yoʻq", "yoʻq (manfiylar)"],
          ],
          0,
        ),
        tip: "Chekli A, B da: inʼyeksiya bor ⇒ |A| ≤ |B|; syurʼyeksiya ⇒ |A| ≥ |B|; |A| = |B| boʻlsa, inʼyektiv ⇔ syurʼyektiv.",
      }),
      rule("Teskari funksiya va kompozitsiya", "Inverse, composition", "Biyeksiya f uchun f⁻¹(b) = a ⟺ f(a) = b. Topish: y = f(x) dan x ni ifodalang.\nKompozitsiya: (f ∘ g)(x) = f(g(x)) — avval g, keyin f. Umuman [f ∘ g ≠ g ∘ f].", {
        formulas: [fm("f(x) = 2x − 5  ⇒  f⁻¹(x) = (x + 5)/2"), fm("(f ∘ f⁻¹)(x) = x,  (f⁻¹ ∘ f)(x) = x"), fm("f = 2x + 3, g = 3x + 2:  f ∘ g = 6x + 7,  g ∘ f = 6x + 11")],
      }),
      rule("Butun qism funksiyalari", "Floor and ceiling", "⌊x⌋ (floor) — x dan oshmaydigan eng katta butun; ⌈x⌉ (ceiling) — x dan kichik boʻlmagan eng kichik butun.", {
        formulas: [fm("⌊2.7⌋ = 2,  ⌈2.7⌉ = 3,  ⌊−2.7⌋ = −3,  ⌈−2.7⌉ = −2"), fm("⌊x + n⌋ = ⌊x⌋ + n,  n ∈ ℤ"), fm("⌈n / 8⌉ — n bitga kerakli baytlar soni")],
        warn: "Manfiy sonda ⌊−2.7⌋ = −3, −2 emas! Floor har doim «pastga» (−∞ tomonga) yaxlitlaydi.",
      }),
    ],
    examples: [
      group("type", "Turini aniqlash", [
        wx("f(n) = 2n + 1, ℤ → ℤ syurʼyektivmi?", "Yoʻq.", "2n + 1 = 2 ⇒ n = 1/2 ∉ ℤ — 2 olinmaydi."),
        wx("f(x) = (x + 1)/(x + 2), ℝ∖{−2} → ℝ∖{1} biyeksiyami?", "Ha.", "Inʼyektiv: (a + 1)/(a + 2) = (b + 1)/(b + 2) ⇒ a = b.", "y = (x + 1)/(x + 2) ⇒ x = (1 − 2y)/(y − 1), y ≠ 1 — har bir y olinadi."),
        wx("f(m, n) = m + n, ℤ × ℤ → ℤ.", "Syurʼyektiv, inʼyektiv emas.", "f(k, 0) = k — har bir k olinadi.", "f(1, 0) = f(0, 1) = 1."),
      ]),
      group("comp", "Kompozitsiya va qiymatlar", [
        wx("f(x) = x² + 1, g(x) = x + 2. f ∘ g va g ∘ f?", "f ∘ g = x² + 4x + 5;  g ∘ f = x² + 3", "f(g(x)) = (x + 2)² + 1.", "g(f(x)) = x² + 1 + 2."),
        wx("f: {a, b, c, d, e} → {1, …, 5}: f(a) = 2, f(b) = 1, f(c) = 4, f(d) = 1, f(e) = 5. Range? f({a, b, d})?", "{1, 2, 4, 5};  {1, 2}", "Olingan qiymatlar: 2, 1, 4, 1, 5.", "f(a) = 2, f(b) = f(d) = 1."),
        wx("150 bit uchun kamida nechta bayt?", "19", "⌈150 / 8⌉ = ⌈18.75⌉ = 19."),
      ]),
    ],
    quiz: [
      q("Qaysi f: ℤ → ℤ inʼyektiv?", ["n² + 1", "n³", "|n|", "⌈n/2⌉"], 1, "Kub monoton oʻsadi."),
      q("Qaysi f: ℤ → ℤ syurʼyektiv?", ["2n + 1", "n + 5", "n²", "3n"], 1, "Har bir m = (m − 5) + 5."),
      q("⌊−2.7⌋ = ?", ["−2", "−3", "2", "−2.7"], 1, "Pastga yaxlitlash."),
      q("f(x) = 2x − 5 ning teskarisi:", ["(x − 5)/2", "(x + 5)/2", "2x + 5", "1/(2x − 5)"], 1, "y = 2x − 5 ⇒ x = (y + 5)/2."),
      q("f = 2x + 3, g = 3x + 2. (f ∘ g)(x) = ?", ["6x + 7", "6x + 11", "5x + 5", "6x + 5"], 0, "2(3x + 2) + 3."),
      q("Biyeksiya —", ["Faqat inʼyektiv", "Faqat syurʼyektiv", "Ham inʼyektiv, ham syurʼyektiv", "Teskarisi yoʻq funksiya"], 2, "One-to-one and onto."),
      q("f(x) = x², ℝ → ℝ:", ["Biyeksiya", "Faqat inʼyektiv", "Faqat syurʼyektiv", "Na inʼyektiv, na syurʼyektiv"], 3, "f(1) = f(−1), manfiylar olinmaydi."),
      q("⌈−1.1⌉ + ⌊1.1⌋ = ?", ["0", "−1", "1", "2"], 0, "−1 + 1."),
      q("|A| = 5, |B| = 3. A → B inʼyeksiya bormi?", ["Ha", "Yoʻq", "Faqat bitta", "Aniqlab boʻlmaydi"], 1, "|A| > |B| — ikki element bir joyga tushadi."),
      q("A function is onto if…", ["different inputs give different outputs", "every element of the codomain is an image", "it has no inverse", "domain = codomain"], 1, "Surjective."),
    ],
    solve: [
      sv("f(n) = 3n − 2 (ℤ → ℤ) — inʼyektivmi, syurʼyektivmi?", "Inʼyektiv, syurʼyektiv emas.", "3a − 2 = 3b − 2 ⇒ a = b.", "3n − 2 = 0 ⇒ n = 2/3 ∉ ℤ."),
      sv("f(x) = x³ + 2 (ℝ → ℝ) biyeksiya ekanini koʻrsating va teskarisini toping.", "f⁻¹(x) = ∛(x − 2)", "x³ qatʼiy oʻsadi — inʼyektiv; ∛(y − 2) har bir y uchun mavjud — syurʼyektiv."),
      sv("⌊x + n⌋ = ⌊x⌋ + n ni isbotlang (n ∈ ℤ).", "Isbotlandi. ■", "⌊x⌋ = m ⇔ m ≤ x < m + 1.", "Unda m + n ≤ x + n < m + n + 1 ⇒ ⌊x + n⌋ = m + n."),
      sv("f(m, n) = (m + n, m − n), ℤ² → ℤ² — inʼyektivmi? syurʼyektivmi?", "Inʼyektiv, syurʼyektiv emas.", "m + n va m − n dan m, n bir qiymatli topiladi.", "(1, 0) olinmaydi: m + n va m − n juftligi bir xil boʻladi."),
    ],
  }),
};
