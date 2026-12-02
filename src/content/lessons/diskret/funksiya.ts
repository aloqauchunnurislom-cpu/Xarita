import type { StationLesson } from "../types.ts";
import { fm, group, mathLesson, q, rule, sv, tbl, wx } from "./build.ts";

/** Line 4, second half — ketma-ketliklar, algoritmlar, oʻsish (9-maʼruza): D-26 … D-28. */
export const funksiya: Record<string, StationLesson> = {
  // ── D-26 Ketma-ketliklar va yigʻindilar ──
  "D-26": mathLesson({
    intro: "Ketma-ketlik — butun sonlardan funksiya: a₀, a₁, a₂, … Uni formula yoki oldingi hadlar orqali (rekurrent) berish mumkin. Algoritmlarning ish vaqti aynan shunday yigʻindi va rekurrent tengliklar bilan hisoblanadi.",
    rules: [
      rule("Ketma-ketlik", "Sequence", "Ketma-ketlik — ℕ (yoki ℤ⁺) dan toʻplamga funksiya; aₙ — n-had. Masalan, aₙ = 1/n: 1, 1/2, 1/3, …\nIkki asosiy tur:", {
        formulas: [fm("arifmetik: aₙ = a + nd", "har qadamda d qoʻshiladi: 1, 3, 5, 7, … (a = 1, d = 2)"), fm("geometrik: aₙ = a · rⁿ", "har qadamda r ga koʻpaytiriladi: 3, 6, 12, 24, … (a = 3, r = 2)")],
        tip: "Umumiy hadni topish: ketma-ket hadlar farqiga (doimiymi?) va nisbatiga (doimiymi?) qarang; 1, −1, 1, … → (−1)ⁿ⁺¹.",
      }),
      rule("Rekurrent munosabat", "Recurrence relation", "aₙ ni [oldingi hadlar orqali] ifodalaydigan tenglik + boshlangʻich shart(lar). Yechim — aₙ uchun yopiq formula.\nFibonachchi: f₀ = 0, f₁ = 1, fₙ = fₙ₋₁ + fₙ₋₂ → 0, 1, 1, 2, 3, 5, 8, 13, 21, …\nIteratsiya usuli: aₙ ni ketma-ket oldingisi bilan almashtirib, qonuniyatni topamiz.", {
        formulas: [fm("aₙ = aₙ₋₁ + d,  a₀  ⇒  aₙ = a₀ + nd"), fm("aₙ = r · aₙ₋₁,  a₀  ⇒  aₙ = a₀ · rⁿ"), fm("murakkab foiz: Pₙ = 1.08 · Pₙ₋₁  ⇒  Pₙ = P₀ · 1.08ⁿ")],
      }),
      rule("Σ yozuvi", "Summation notation", "Σ_{j=m}^{n} aⱼ = aₘ + aₘ₊₁ + … + aₙ; j — indeks, m — quyi, n — yuqori chegara.\nXossalari: Σ(aⱼ + bⱼ) = Σaⱼ + Σbⱼ;  Σ c·aⱼ = c·Σaⱼ.\nIkki karrali yigʻindi: ichkisini avval hisoblang.", {
        examples: [{ en: "Σ_{i=1}^{4} Σ_{j=1}^{3} ij", uz: "= (Σi)(Σj) = 10 · 6 = 60" }],
      }),
      rule("Muhim yigʻindilar", "Useful summation formulas", "Yodlang — testlarda bevosita keladi:", {
        table: tbl(
          ["Yigʻindi", "Yopiq shakl"],
          [
            ["Σ_{k=0}^{n} a·rᵏ  (r ≠ 1)", "a(rⁿ⁺¹ − 1)/(r − 1)"],
            ["Σ_{k=1}^{n} k", "n(n + 1)/2"],
            ["Σ_{k=1}^{n} k²", "n(n + 1)(2n + 1)/6"],
            ["Σ_{k=1}^{n} k³", "n²(n + 1)²/4"],
            ["Σ_{k=0}^{∞} xᵏ  (|x| < 1)", "1/(1 − x)"],
          ],
          1,
        ),
      }),
    ],
    examples: [
      group("seq", "Hadlar va formulalar", [
        wx("aₙ = 2·(−3)ⁿ + 5ⁿ: a₀, a₁, a₂, a₃?", "3, −1, 43, 71", "a₀ = 2 + 1 = 3.", "a₁ = −6 + 5 = −1.", "a₂ = 18 + 25 = 43.", "a₃ = −54 + 125 = 71."),
        wx("aₙ = 2aₙ₋₁ + 1, a₀ = 1: a₁…a₄?", "3, 7, 15, 31", "Yopiq shakl: aₙ = 2ⁿ⁺¹ − 1."),
        wx("Iteratsiya: aₙ = aₙ₋₁ + 4, a₀ = 3.", "aₙ = 3 + 4n", "aₙ = aₙ₋₂ + 2·4 = … = a₀ + 4n."),
        wx("aₙ = 2aₙ₋₁ + 3, a₀ = 1 — yopiq formula.", "aₙ = 4 · 2ⁿ − 3", "a₁ = 5, a₂ = 13, a₃ = 29.", "aₙ + 3 = 2(aₙ₋₁ + 3) ⇒ aₙ + 3 = 4 · 2ⁿ."),
      ]),
      group("sum", "Yigʻindilar", [
        wx("Σ_{j=0}^{4} (−2)ʲ", "11", "1 − 2 + 4 − 8 + 16 = 11."),
        wx("Σ_{k=0}^{8} 3·2ᵏ", "1533", "3(2⁹ − 1)/(2 − 1) = 3 · 511."),
        wx("Σ_{k=0}^{∞} (1/3)ᵏ", "3/2", "1/(1 − 1/3)."),
        wx("5000 $ yillik 8 % murakkab foiz bilan 10 yil.", "≈ 10 794.62 $", "P₁₀ = 5000 · 1.08¹⁰ ≈ 5000 · 2.1589."),
      ]),
    ],
    quiz: [
      q("1 + 2 + … + n = ?", ["n²", "n(n − 1)/2", "n(n + 1)/2", "2n + 1"], 2, "Gauss formulasi."),
      q("Fibonachchi: f₆ = ? (f₀ = 0, f₁ = 1)", ["5", "8", "13", "6"], 1, "0, 1, 1, 2, 3, 5, 8."),
      q("3, 6, 12, 24, … ning umumiy hadi (n ≥ 1):", ["3n", "3 · 2ⁿ⁻¹", "3 + 3n", "2 · 3ⁿ"], 1, "Geometrik, r = 2."),
      q("aₙ = 3aₙ₋₁, a₀ = 2 ⇒ aₙ = ?", ["2 · 3ⁿ", "3 · 2ⁿ", "2 + 3n", "6ⁿ"], 0, "Geometrik progressiya."),
      q("Σ_{k=1}^{5} (2k + 1) = ?", ["30", "35", "25", "36"], 1, "3 + 5 + 7 + 9 + 11."),
      q("Σ_{k=0}^{∞} (1/2)ᵏ = ?", ["1", "2", "∞", "1/2"], 1, "1/(1 − 1/2)."),
      q("1, −1, 1, −1, … ning umumiy hadi (n ≥ 1):", ["(−1)ⁿ", "(−1)ⁿ⁺¹", "−1", "n"], 1, "n = 1 da 1."),
      q("Σ_{k=1}^{n} k² = ?", ["n²(n + 1)²/4", "n(n + 1)(2n + 1)/6", "n(n + 1)/2", "n³/3"], 1, "Kvadratlar yigʻindisi."),
      q("aₙ = aₙ₋₁ + 4, a₀ = 3 ⇒ a₁₀ = ?", ["40", "43", "47", "34"], 1, "3 + 4 · 10."),
      q("A recurrence relation expresses aₙ in terms of…", ["n only", "previous terms", "the limit", "a random value"], 1, "Previous terms."),
    ],
    solve: [
      sv("1, 3, 5, 7, 9, … ning n-hadi (n ≥ 1).", "aₙ = 2n − 1"),
      sv("Σ_{i=1}^{3} Σ_{j=1}^{4} (i + j) ni hisoblang.", "54", "Ichki: Σⱼ (i + j) = 4i + 10.", "Σᵢ (4i + 10) = 4 · 6 + 30 = 54."),
      sv("Σ_{k=1}^{10} k³ = ?", "3025", "10² · 11² / 4 = 100 · 121 / 4."),
      sv("f₇ va f₈ (Fibonachchi).", "13 va 21"),
    ],
  }),

  // ── D-27 Algoritmlar ──
  "D-27": mathLesson({
    intro: "Algoritm — masalani yechadigan aniq qadamlar ketma-ketligi. Bu bekatda klassik algoritmlarni qoʻlda bajarib koʻramiz: maksimum, chiziqli va binar qidiruv, ikki saralash, ochkoʻz algoritm.",
    rules: [
      rule("Algoritm xossalari", "Properties of algorithms", "Algoritmda boʻlishi kerak: kirish va chiqish; aniqlik (har qadam bir maʼnoli); toʻgʻrilik (toʻgʻri javob); chekli (chekli qadamda tugaydi); samaradorlik; umumiylik (bir turdagi barcha masalalar uchun).\nPsevdokod — tilga bogʻliq boʻlmagan yozuv: procedure max(a₁, …, aₙ): max := a₁; for i := 2 to n: if max < aᵢ then max := aᵢ; return max.", {}),
      rule("Qidiruv", "Linear and binary search", "• Chiziqli qidiruv: elementlarni [birma-bir] solishtiradi; roʻyxat tartiblanmagan boʻlsa ham ishlaydi; eng yomoni n ta solishtirish.\n• Binar qidiruv: faqat [tartiblangan] roʻyxatda. Har qadamda oʻrtadagi element bilan solishtirib, yarmini tashlaydi; ~log₂ n qadam.", {
        formulas: [fm("chiziqli: ≈ n solishtirish;   binar: ≈ log₂ n solishtirish", "n = 1 000 000: million va 20 ta")],
      }),
      rule("Saralash", "Bubble sort, insertion sort", "• Pufakchali saralash: qoʻshni juftliklarni solishtirib, notoʻgʻri tartibdagilarni almashtiradi; har bir oʻtishda eng katta element [oxiriga «suzib chiqadi»].\n• Kiritish saralash: j-elementni oldingi (allaqachon saralangan) qismdagi toʻgʻri joyiga qoʻyadi — karta oʻyinchisi kabi.\nIkkalasi ham eng yomon holda ~n²/2 solishtirish.", {}),
      rule("Ochkoʻz algoritm", "Greedy algorithm", "Har qadamda [hozir eng yaxshi koʻringan] tanlov qilinadi. Qaytim berish: eng katta tangadan boshlab, iloji boricha koʻp olamiz.\n25, 10, 5, 1 sentlik tangalar uchun ochkoʻz usul doim optimal. Lekin 25, 10, 1 (5 yoʻq) boʻlsa, 30 sent uchun: ochkoʻz — 25 + 1·5 = 6 tanga, optimal — 10·3 = 3 tanga. Demak ochkoʻz algoritm [har doim ham optimal emas].", {}),
    ],
    examples: [
      group("search", "Qidiruv", [
        wx("1, 3, 4, 5, 6, 8, 9, 11 da x = 9 ni binar qidiruv bilan toping.", "7-oʻrinda topildi.", "i = 1, j = 8: m = 4, a₄ = 5 < 9 ⇒ i = 5.", "i = 5, j = 8: m = 6, a₆ = 8 < 9 ⇒ i = 7.", "i = 7, j = 8: m = 7, a₇ = 9 ≥ 9 ⇒ j = 7.", "i = j = 7, a₇ = 9 — topildi."),
        wx("Xuddi shu roʻyxatda x = 7.", "Topilmadi (0 qaytaradi).", "a₄ = 5 < 7 ⇒ i = 5; a₆ = 8 ≥ 7 ⇒ j = 6; a₅ = 6 < 7 ⇒ i = 6.", "a₆ = 8 ≠ 7."),
        wx("1, 8, 12, 9, 11, 2, 14, 5, 10, 4 dan maksimumni toping — max qanday oʻzgaradi?", "14", "max: 1 → 8 → 12 → 14 (7-element)."),
      ]),
      group("sort", "Saralash va ochkoʻz", [
        wx("3, 2, 4, 1, 5 ni pufakchali saralang.", "1, 2, 3, 4, 5", "1-oʻtish: 2, 3, 1, 4, 5.", "2-oʻtish: 2, 1, 3, 4, 5.", "3-oʻtish: 1, 2, 3, 4, 5.", "4-oʻtish: almashtirish yoʻq."),
        wx("6, 2, 3, 1, 5, 4 ni kiritish usulida saralang.", "1, 2, 3, 4, 5, 6", "2 ni qoʻyamiz: 2, 6, 3, 1, 5, 4.", "3: 2, 3, 6, 1, 5, 4.", "1: 1, 2, 3, 6, 5, 4.", "5: 1, 2, 3, 5, 6, 4.", "4: 1, 2, 3, 4, 5, 6."),
        wx("67 sent qaytim (25, 10, 5, 1).", "25 + 25 + 10 + 5 + 1 + 1 — 6 tanga", "2 × 25 = 50, qoladi 17.", "1 × 10, qoladi 7; 1 × 5, qoladi 2; 2 × 1."),
      ]),
    ],
    quiz: [
      q("Binar qidiruv qanday roʻyxatda ishlaydi?", ["Istalgan", "Tartiblangan", "Faqat sonlar", "Faqat juft uzunlikdagi"], 1, "Yarmini tashlash uchun tartib kerak."),
      q("1 000 000 elementli tartiblangan roʻyxatda binar qidiruv taxminan nechta qadam?", ["1 000 000", "1000", "20", "2"], 2, "log₂ 10⁶ ≈ 20."),
      q("Pufakchali saralashning birinchi oʻtishidan keyin:", ["Eng kichik element boshida", "Eng katta element oxirida", "Roʻyxat saralangan", "Oʻrtadagi element joyida"], 1, "Katta element «suzib chiqadi»."),
      q("Ochkoʻz algoritm har doim optimalmi?", ["Ha", "Yoʻq", "Faqat tangalarda", "Faqat saralashda"], 1, "25, 10, 1 bilan 30 sent — qarshi misol."),
      q("67 sentga (25, 10, 5, 1) ochkoʻz usul nechta tanga beradi?", ["5", "6", "7", "4"], 1, "25, 25, 10, 5, 1, 1."),
      q("Chiziqli qidiruvning eng yomon holi:", ["1 solishtirish", "log n", "n solishtirish", "n²"], 2, "Hammasini koʻrib chiqadi."),
      q("Algoritmning «chekli» xossasi:", ["Kirish chekli", "Chekli qadamda tugaydi", "Xotira chekli", "Bitta javob"], 1, "Finiteness."),
      q("Kiritish saralashida j-element:", ["Oxiriga qoʻyiladi", "Saralangan qismdagi toʻgʻri joyiga qoʻyiladi", "Eng kattasi bilan almashtiriladi", "Tashlab yuboriladi"], 1, "Insertion."),
      q("25, 10, 1 tangalar bilan 30 sent: ochkoʻz vs optimal:", ["3 va 3", "6 va 3", "4 va 3", "6 va 2"], 1, "25 + 5 × 1 vs 3 × 10."),
      q("Pseudocode is…", ["a programming language", "a language-independent description of an algorithm", "machine code", "a sorting method"], 1, "Psevdokod."),
    ],
    solve: [
      sv("Roʻyxatdagi manfiy sonlar sonini hisoblovchi psevdokod yozing.", "count := 0; for i := 1 to n: if aᵢ < 0 then count := count + 1; return count", "Chiziqli oʻtish."),
      sv("Satr palindromligini tekshiruvchi psevdokod.", "for i := 1 to ⌊n/2⌋: if aᵢ ≠ aₙ₊₁₋ᵢ then return false; return true", "Chetdan markazga qarab juftlarni solishtiramiz."),
      sv("Oxirgi juft sonning indeksini qaytaruvchi algoritm (yoʻq boʻlsa 0).", "k := 0; for i := 1 to n: if aᵢ juft then k := i; return k"),
    ],
  }),

  // ── D-28 Big-O ──
  "D-28": mathLesson({
    intro: "Algoritm qanchalik tez? Soniyalar kompyuterga bogʻliq, shuning uchun n oʻsganda ish hajmi qanday oʻsishini oʻlchaymiz. Big-O — «koʻpi bilan shunday tez oʻsadi» degani.",
    rules: [
      rule("Big-O", "Big-O notation", "f(x) = O(g(x)), agar shunday C va k konstantalar (guvohlar, witnesses) bor boʻlsa-ki, [x > k uchun |f(x)| ≤ C|g(x)|].\nYaʼni katta x larda f g dan doimiy koʻpaytuvchi aniqligida tez oʻsmaydi.", {
        formulas: [fm("f(x) = O(g(x))  ⟺  ∃C ∃k ∀x > k:  |f(x)| ≤ C · |g(x)|")],
        tip: "Guvohlar yagona emas: bitta (C, k) jufti topilsa, kattaroqlari ham ishlaydi.",
      }),
      rule("Guvohlarni topish", "Finding witnesses", "Usul: x > 1 da har bir kichik darajani eng katta darajaga almashtirib baholaymiz.\nx² + 2x + 1 ≤ x² + 2x² + x² = 4x² (x > 1) ⇒ O(x²), C = 4, k = 1.\nUmumiy qoida: koʻphad aₙxⁿ + … + a₀ = O(xⁿ).", {
        formulas: [fm("3x + 7 ≤ 3x + 7x = 10x  (x > 1)  ⇒  O(x), C = 10, k = 1")],
        warn: "O(x²) dagi funksiya O(x³) ham boʻladi (Big-O — yuqori chegara). Lekin x³ ≠ O(x²): x³ ≤ Cx² ⇒ x ≤ C — katta x da buziladi.",
      }),
      rule("Big-Ω va Big-Θ", "Big-Omega, Big-Theta", "• f = Ω(g): x > k da |f(x)| ≥ C|g(x)| — [quyi chegara].\n• f = Θ(g): f = O(g) va f = Ω(g) — bir xil tartibda oʻsadi.\n8x³ + 5x² + 7 = Θ(x³); 1 + 2 + … + n = n(n + 1)/2 = Θ(n²).", {}),
      rule("Oʻsish tartibi", "Growth hierarchy", "Sekindan tezga:", {
        formulas: [fm("1 ≺ log n ≺ √n ≺ n ≺ n log n ≺ n² ≺ n³ ≺ 2ⁿ ≺ 3ⁿ ≺ n!")],
        table: tbl(
          ["Murakkablik", "Nomi", "Misol"],
          [
            ["O(1)", "doimiy", "massiv elementiga murojaat"],
            ["O(log n)", "logarifmik", "binar qidiruv"],
            ["O(n)", "chiziqli", "chiziqli qidiruv, max"],
            ["O(n log n)", "n log n", "merge sort"],
            ["O(n²)", "kvadratik", "pufakchali, kiritish saralash"],
            ["O(2ⁿ)", "eksponensial", "barcha qism-toʻplamlarni koʻrish"],
            ["O(n!)", "faktorial", "barcha oʻrin almashtirishlar"],
          ],
          0,
        ),
        tip: "Yigʻindi qoidasi: O(f) + O(g) = O(max(f, g)). Koʻpaytma: O(f) · O(g) = O(fg). Ichma-ich ikki sikl n × n — O(n²).",
      }),
    ],
    examples: [
      group("o", "Isbotlash", [
        wx("x² + 2x + 1 = O(x²). Guvohlar?", "C = 4, k = 1", "x > 1 da 2x < 2x², 1 < x².", "Yigʻindi ≤ 4x²."),
        wx("x⁴ + 9x³ + 4x + 7 = O(x⁴).", "C = 21, k = 1", "x > 1: har bir had ≤ (koeffitsiyent) · x⁴.", "1 + 9 + 4 + 7 = 21."),
        wx("(x² + 1)/(x + 1) = O(x).", "C = 1, k = 1", "x² + 1 ≤ x² + x = x(x + 1) (x ≥ 1).", "Boʻlsak: ≤ x."),
        wx("2ⁿ⁺¹ = O(2ⁿ) mi? 2²ⁿ chi?", "Ha (C = 2); 2²ⁿ = 4ⁿ — yoʻq.", "2ⁿ⁺¹ = 2 · 2ⁿ.", "4ⁿ / 2ⁿ = 2ⁿ → ∞, doimiy C yoʻq."),
      ]),
      group("order", "Tartiblash", [
        wx("Oʻsish boʻyicha tartiblang: 2ⁿ, n¹⁰⁰, 1000 log n, n!, √n, n log n, 3ⁿ.", "1000 log n, √n, n log n, n¹⁰⁰, 2ⁿ, 3ⁿ, n!", "Doimiy koʻpaytuvchi (1000) tartibga taʼsir qilmaydi.", "Har qanday koʻphad har qanday 2ⁿ dan sekin."),
        wx("(n log n + 1)² + (log n + 1)(n² + 1) — eng aniq Big-O?", "O(n² log² n)", "Birinchi qism: n² log² n.", "Ikkinchi: n² log n — kichikroq."),
      ]),
    ],
    quiz: [
      q("3x² + 8x log x = ?", ["Θ(x)", "Θ(x²)", "Θ(x log x)", "Θ(x³)"], 1, "Eng katta had x²."),
      q("Binar qidiruv murakkabligi:", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 1, "Har qadam yarmini tashlaydi."),
      q("Qaysi biri eng tez oʻsadi?", ["n¹⁰⁰", "2ⁿ", "n!", "3ⁿ"], 2, "Faktorial."),
      q("f = O(g) taʼrifida C va k —", ["Koeffitsiyentlar", "Guvohlar (witnesses)", "Ildizlar", "Chegaralar"], 1, "Witnesses."),
      q("x² = O(x³)?", ["Ha", "Yoʻq", "Faqat x < 1 da", "Aniqlab boʻlmaydi"], 0, "Big-O — yuqori chegara."),
      q("x³ = O(x²)?", ["Ha", "Yoʻq", "C = 1 da ha", "k = 0 da ha"], 1, "x ≤ C katta x da buziladi."),
      q("1 + 2 + … + n = ?", ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(2ⁿ)"], 2, "n(n + 1)/2."),
      q("Ikki ichma-ich sikl (har biri n marta):", ["O(n)", "O(2n)", "O(n²)", "O(log n)"], 2, "n · n."),
      q("Big-Ω nimani bildiradi?", ["Yuqori chegara", "Quyi chegara", "Aniq tartib", "Oʻrtacha"], 1, "Lower bound."),
      q("Which grows slowest?", ["n", "log n", "√n", "n log n"], 1, "log n."),
    ],
    solve: [
      sv("f(x) = 8x³ + 5x² + 7 = Ω(x³) ekanini guvohlar bilan koʻrsating.", "C = 8, k = 0", "x > 0 da 8x³ + 5x² + 7 ≥ 8x³."),
      sv("x² + 4x + 17 = O(x³), lekin x³ ≠ O(x² + 4x + 17).", "C = 22, k = 1 (birinchisi); ikkinchisi — x ≤ C cheksiz oʻsadi", "x > 1: x² + 4x + 17 ≤ x³ + 4x³ + 17x³.", "x³ ≤ C(x² + 4x + 17) ≤ 22Cx² ⇒ x ≤ 22C — katta x da yolgʻon."),
      sv("2x² + x³ log x uchun eng kichik n: f = O(xⁿ).", "n = 4", "x³ log x — x³ dan tez, lekin x⁴ dan sekin."),
      sv("Pufakchali saralash eng yomon holda nechta solishtirish qiladi?", "(n − 1) + (n − 2) + … + 1 = n(n − 1)/2 = Θ(n²)"),
    ],
  }),
};
