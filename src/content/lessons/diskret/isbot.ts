import type { StationLesson } from "../types.ts";
import { fm, group, mathLesson, q, rule, sv, tbl, wx } from "./build.ts";

/** Line 2, second half — isbot usullari (4-maʼruza): D-11 … D-14. */
export const isbot: Record<string, StationLesson> = {
  // ── D-11 Toʻgʻridan-toʻgʻri isbot va kontrapozitsiya ──
  "D-11": mathLesson({
    intro: "Isbot — har bir qadami asoslangan mantiqiy zanjir. Eng koʻp ishlatiladigan ikki usul: toʻgʻridan-toʻgʻri va kontrapozitsiya.",
    rules: [
      rule("Isbot tili", "Theorem, lemma, corollary, axiom", "• Teorema — isbotlangan muhim hukm; propozitsiya — kichikroq teorema.\n• Lemma — boshqa teoremani isbotlash uchun yordamchi teorema.\n• Natija (corollary) — teoremadan bevosita kelib chiqadigan hukm.\n• Aksioma — isbotsiz qabul qilinadigan hukm.\n• Gipoteza (conjecture) — hali isbotlanmagan taxmin.\nKoʻp teoremalar aslida [∀x (P(x) → Q(x))] shaklida, faqat ∀ yozilmaydi.", {}),
      rule("Juft va toq", "Even and odd", "Isbotlarda taʼrifdan boshlash kerak. Butun n:", {
        formulas: [fm("n juft  ⟺  n = 2k,  k ∈ ℤ"), fm("n toq  ⟺  n = 2k + 1,  k ∈ ℤ"), fm("m — toʻla kvadrat  ⟺  m = s²,  s ∈ ℤ"), fm("r ratsional  ⟺  r = p/q,  p, q ∈ ℤ,  q ≠ 0")],
        warn: "Ikki son uchun [har xil harf] oling: a = 2m, b = 2n. a = 2k, b = 2k desangiz, a = b deb faraz qilgan boʻlasiz.",
      }),
      rule("Toʻgʻridan-toʻgʻri isbot", "Direct proof", "p → q ni isbotlash uchun [p ni rost deb olamiz] va taʼriflar, aksiomalar, oldingi teoremalar yordamida q ga yetib boramiz.\nSxema: p ⟹ … ⟹ q.\nTeorema: n toq ⇒ n² toq. Isbot: n = 2k + 1 ⇒ n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 — toq. ■", {
        tip: "Isbotni «Faraz qilaylik, …» bilan boshlab, «… Demak, …» bilan tugating. ■ yoki «isbot tugadi» belgisi qoʻyiladi.",
      }),
      rule("Boʻsh va trivial isbot", "Vacuous and trivial proofs", "• Boʻsh isbot: p yolgʻon ekanini koʻrsatamiz — unda [p → q avtomatik rost].\n  P(0): «agar 0 > 1 boʻlsa, 0² > 0» — shart yolgʻon, implikatsiya rost.\n• Trivial isbot: q oʻz-oʻzidan rost ekanini koʻrsatamiz — unda ham p → q rost.\n  «Agar n > 10 boʻlsa, n² ≥ 0» — xulosa doim rost.", {}),
      rule("Kontrapozitsiya orqali isbot", "Proof by contraposition", "p → q ≡ ¬q → ¬p. Shuning uchun p dan q ga yoʻl qiyin boʻlsa, [¬q ni faraz qilib, ¬p ni] isbotlaymiz.\nTeorema: 3n + 2 toq ⇒ n toq. Isbot: n toq emas, yaʼni n = 2k ⇒ 3n + 2 = 6k + 2 = 2(3k + 1) — juft, yaʼni toq emas. Kontrapozitiv isbotlandi. ■", {
        tip: "Kontrapozitsiya qulay, agar xulosaning inkori («n juft») shartning inkoriga («3n + 2 juft») qaraganda «ushlashga» oson boʻlsa — ayniqsa shartda n² yoki ildiz bor boʻlsa.",
        warn: "Teskari (q → p) ni isbotlash asl teoremani isbotlamaydi!",
      }),
    ],
    examples: [
      group("direct", "Toʻgʻridan-toʻgʻri", [
        wx("Ikki juft son yigʻindisi juft.", "a + b = 2(m + n) — juft. ■", "a = 2m, b = 2n (m, n ∈ ℤ).", "a + b = 2m + 2n = 2(m + n).", "m + n — butun son."),
        wx("m va n toʻla kvadrat boʻlsa, mn ham toʻla kvadrat.", "mn = (st)². ■", "m = s², n = t².", "mn = s²t² = (st)², st ∈ ℤ."),
        wx("Ikki ratsional son yigʻindisi ratsional.", "r + s = (pu + qt)/(qu). ■", "r = p/q, s = t/u (q, u ≠ 0).", "r + s = (pu + qt)/(qu).", "Surat va maxraj butun, qu ≠ 0."),
      ]),
      group("contra", "Kontrapozitsiya", [
        wx("n² juft ⇒ n juft.", "Kontrapozitiv: n toq ⇒ n² toq — isbotlangan. ■", "Toʻgʻridan-toʻgʻri qiyin: n² = 2k dan n ni ajratib boʻlmaydi.", "¬q: n toq, n = 2k + 1.", "n² = 2(2k² + 2k) + 1 — toq, yaʼni ¬p."),
        wx("n = ab (a, b musbat) ⇒ a ≤ √n yoki b ≤ √n.", "Kontrapozitiv: a > √n va b > √n ⇒ ab > n. ■", "¬(a ≤ √n ∨ b ≤ √n) ≡ a > √n ∧ b > √n (De Morgan).", "ab > √n · √n = n, yaʼni ab ≠ n."),
      ]),
    ],
    quiz: [
      q("Toʻgʻridan-toʻgʻri isbotda P ⇒ Q qanday isbotlanadi?", ["Q ni faraz qilib, P ni chiqarish", "P ni faraz qilib, Q ni chiqarish", "¬P ni faraz qilib, ¬Q ni chiqarish", "¬Q ni faraz qilib, ¬P ni chiqarish"], 1, "Shartdan boshlab xulosaga boriladi."),
      q("Ixtiyoriy butun m va n uchun qaysi formulalar ikkita juft sonni beradi?", ["a = 2m + 1, b = 2n + 1", "a = 2m, b = 2n + 1", "a = 2m + 1, b = 2n", "a = 2m, b = 2n"], 3, "Juft = 2 · butun."),
      q("Kontrapozitsiya bilan p → q ni isbotlash uchun:", ["q dan p ni chiqaramiz", "¬q dan ¬p ni chiqaramiz", "¬p dan ¬q ni chiqaramiz", "p ∧ ¬q dan ziddiyat"], 1, "p → q ≡ ¬q → ¬p."),
      q("«Agar n > 1 boʻlsa, n² > n» uchun P(0) qanday isbotlanadi?", ["Trivial", "Boʻsh (vacuous)", "Induksiya", "Qarshi misol"], 1, "Shart (0 > 1) yolgʻon."),
      q("«Agar n > 10 boʻlsa, n² ≥ 0» qanday isbot?", ["Boʻsh", "Trivial", "Kontrapozitsiya", "Ziddiyat"], 1, "Xulosa doim rost."),
      q("Lemma nima?", ["Isbotsiz qabul qilingan hukm", "Boshqa teoremani isbotlashga yordamchi teorema", "Isbotlanmagan taxmin", "Teoremadan kelib chiqadigan natija"], 1, "Lemma — yordamchi teorema."),
      q("«n² juft ⇒ n juft» ni isbotlashga eng qulay usul:", ["Toʻgʻridan-toʻgʻri", "Kontrapozitsiya", "Trivial", "Boʻsh"], 1, "n toq ⇒ n² toq — oson."),
      q("Toq son taʼrifi:", ["n = 2k", "n = 2k + 1, k ∈ ℤ", "n = k + 1", "n = 2k − 2"], 1, "Toq: 2k + 1."),
      q("«3n + 2 toq ⇒ n toq» ning kontrapozitivi:", ["n toq ⇒ 3n + 2 toq", "n juft ⇒ 3n + 2 juft", "3n + 2 juft ⇒ n juft", "n juft ⇒ 3n + 2 toq"], 1, "¬q: n juft (toq emas), ¬p: 3n + 2 juft."),
      q("A statement assumed true without proof is…", ["a lemma", "an axiom", "a corollary", "a conjecture"], 1, "Axiom — aksioma."),
    ],
    solve: [
      sv("Toq va juft son yigʻindisi toq ekanini isbotlang.", "(2m + 1) + 2n = 2(m + n) + 1 — toq. ■", "Toq: 2m + 1, juft: 2n — har xil harflar!"),
      sv("n butun, n³ + 5 toq ⇒ n juft. Kontrapozitsiya bilan isbotlang.", "n toq ⇒ n³ + 5 juft. ■", "n = 2k + 1.", "n³ = 8k³ + 12k² + 6k + 1 — toq.", "toq + 5 = juft: n³ + 5 = 2(4k³ + 6k² + 3k + 3)."),
      sv("Ikki toq son koʻpaytmasi toq ekanini isbotlang.", "(2m + 1)(2n + 1) = 2(2mn + m + n) + 1 — toq. ■"),
      sv("«Agar n² < 0 boʻlsa, n = 5» rostmi (n ∈ ℤ)? Qaysi isbot?", "Rost — boʻsh isbot.", "n² < 0 hech qachon bajarilmaydi — shart yolgʻon."),
    ],
  }),

  // ── D-12 Ziddiyatga keltirish, ekvivalentlik, qarshi misol ──
  "D-12": mathLesson({
    intro: "Baʼzan haqiqatni toʻgʻridan isbotlab boʻlmaydi — teskarisini faraz qilib, uni absurdga olib boramiz. Bu bekatda ziddiyat usulini, «faqat va faqat» hukmlarini va rad etishning eng qisqa yoʻli — qarshi misolni oʻrganamiz.",
    rules: [
      rule("Ziddiyatga keltirish", "Proof by contradiction", "p ni isbotlash uchun [¬p ni vaqtincha rost deb olamiz]. Agar undan ziddiyat (r ∧ ¬r) kelib chiqsa, ¬p yolgʻon, demak p rost.\nSxema: ¬p ⟹ … ⟹ ziddiyat ⟹ p.\nShartli hukm p → q uchun: [p ∧ ¬q] ni faraz qilib, ziddiyatga kelamiz.", {
        formulas: [fm("(¬p → (r ∧ ¬r)) → p", "tavtologiya — usulning asosi")],
        tip: "Kontrapozitsiya bilan farqi: kontrapozitsiyada ¬p ga yetib boramiz va toʻxtaymiz; ziddiyatda istalgan qarama-qarshilik (r va ¬r) yetarli. Ikkalasi ham bilvosita (indirect) isbot.",
      }),
      rule("√2 — irratsional", "√2 is irrational", "Klassik ziddiyat isboti:\n1) Faraz: √2 = a/b, kasr qisqarmaydigan (EKUB(a, b) = 1).\n2) 2 = a²/b² ⇒ a² = 2b² ⇒ a² juft ⇒ a juft: a = 2k.\n3) 4k² = 2b² ⇒ b² = 2k² ⇒ b juft.\n4) a ham, b ham 2 ga boʻlinadi — [EKUB = 1 ga zid]. Demak √2 ratsional emas. ■", {}),
      rule("«Faqat va faqat» ni isbotlash", "Proving biconditionals", "p ↔ q uchun ikkala yoʻnalish isbotlanadi: p → q va q → p. Har bir yoʻnalishga oʻz usulini tanlash mumkin.\nn toq ⇔ n² toq: «⇒» toʻgʻridan-toʻgʻri, «⇐» kontrapozitsiya bilan.\np₁, p₂, …, pₙ ning hammasi teng kuchli ekanini koʻrsatish uchun zanjir yetarli: [p₁ → p₂ → … → pₙ → p₁].", {
        formulas: [fm("p ↔ q ≡ (p → q) ∧ (q → p)")],
      }),
      rule("Qarshi misol", "Counterexample", "∀x P(x) ni [rad etish] uchun bitta a topish kifoya: P(a) yolgʻon.\n• «Har bir tub son toq» — yolgʻon, qarshi misol 2.\n• «Har bir musbat butun son ikki kvadrat yigʻindisi» — yolgʻon, qarshi misol 3 (0 + 0, 0 + 1, 1 + 1 — hech biri 3 emas).\n• ∀n ∈ ℤ (n² > n) — yolgʻon, n = 0 yoki n = 1.", {
        warn: "Asimmetriya: bitta qarshi misol universal hukmni [rad etadi], lekin bitta (yoki mingta) misol uni [isbotlamaydi].",
      }),
    ],
    examples: [
      group("contra", "Ziddiyat", [
        wx("3n + 2 toq ⇒ n toq. Ziddiyat bilan.", "Ziddiyat — teorema rost. ■", "Faraz: 3n + 2 toq va n toq emas, yaʼni n = 2k.", "3n + 2 = 6k + 2 = 2(3k + 1) — juft.", "Bu «3n + 2 toq» faraziga zid."),
        wx("Eng katta butun son yoʻq.", "Ziddiyat. ■", "Faraz: N — eng katta butun son.", "N + 1 ham butun son va N + 1 > N.", "N eng katta emas — zid."),
        wx("Har qanday 22 kun ichida kamida 4 tasi haftaning bir kunida.", "Ziddiyat. ■", "Faraz: har bir hafta kuniga koʻpi bilan 3 kun.", "Jami ≤ 7 · 3 = 21 < 22 — zid."),
      ]),
      group("counter", "Qarshi misol", [
        wx("«a² = b² ⇒ a = b» (a, b ∈ ℤ) — rostmi?", "Yolgʻon: a = 1, b = −1.", "1² = (−1)², lekin 1 ≠ −1."),
        wx("«n² + n + 41 — har doim tub» (n ∈ ℕ)?", "Yolgʻon: n = 40.", "n = 0…39 da hammasi tub — bu isbot emas!", "n = 40: 1600 + 40 + 41 = 1681 = 41²."),
      ]),
    ],
    quiz: [
      q("Ziddiyatga keltirishda p ni isbotlash uchun avval:", ["p ni faraz qilamiz", "¬p ni faraz qilamiz", "q ni faraz qilamiz", "p → q ni faraz qilamiz"], 1, "Inkorni faraz qilib, ziddiyatga kelamiz."),
      q("p → q ni ziddiyat bilan isbotlashda nima faraz qilinadi?", ["p ∧ q", "¬p ∧ q", "p ∧ ¬q", "¬p ∧ ¬q"], 2, "Implikatsiyaning inkori: p ∧ ¬q."),
      q("√2 ning irratsionalligi isbotida ziddiyat qayerda?", ["a > b", "a va b ikkalasi juft, lekin kasr qisqarmaydigan", "a² < 0", "b = 0"], 1, "EKUB(a, b) = 1 farazi buziladi."),
      q("«Har bir tub son toq» ni rad etish uchun:", ["Isbot kerak", "Qarshi misol 2", "Qarshi misol 9", "Induksiya"], 1, "2 — tub va juft."),
      q("p ↔ q ni isbotlash uchun:", ["Faqat p → q", "Faqat q → p", "p → q va q → p", "p ∧ q"], 2, "Ikkala yoʻnalish."),
      q("p₁, p₂, p₃ teng kuchli ekanini koʻrsatish uchun yetarli:", ["p₁ → p₂", "p₁ → p₂, p₂ → p₃, p₃ → p₁", "p₁ ↔ p₂", "p₁ ∧ p₂ ∧ p₃"], 1, "Yopiq zanjir."),
      q("∀n ∈ ℤ (n² > n) uchun qarshi misol:", ["n = 2", "n = −1", "n = 1", "n = 3"], 2, "1² = 1 > 1 emas."),
      q("Mingta misolda tekshirilgan universal hukm:", ["Isbotlangan", "Isbotlanmagan", "Yolgʻon", "Aksioma"], 1, "Misollar isbot emas."),
      q("Kontrapozitsiya va ziddiyat usuli:", ["Bir xil", "Ikkalasi ham bilvosita isbot", "Ikkalasi ham toʻgʻridan-toʻgʻri", "Faqat ziddiyat bilvosita"], 1, "Indirect proofs."),
      q("To disprove ∀x P(x) it is enough to…", ["prove ∀x ¬P(x)", "find one a with ¬P(a)", "check 100 cases", "use induction"], 1, "One counterexample."),
    ],
    solve: [
      sv("√3 irratsional ekanini isbotlang (n² 3 ga boʻlinsa, n ham boʻlinadi — maʼlum deb oling).", "Ziddiyat. ■", "√3 = a/b, EKUB = 1 ⇒ a² = 3b² ⇒ 3 | a ⇒ a = 3k.", "9k² = 3b² ⇒ b² = 3k² ⇒ 3 | b.", "3 — umumiy boʻluvchi, zid."),
      sv("«Har qanday ikki irratsional son yigʻindisi irratsional» — rad eting.", "Qarshi misol: √2 + (−√2) = 0.", "0 ratsional."),
      sv("Butun n uchun: n juft ⇔ 7n + 4 juft. Ikkala yoʻnalishni isbotlang.", "Isbotlandi. ■", "⇒: n = 2k ⇒ 7n + 4 = 2(7k + 2).", "⇐ (kontrapozitsiya): n = 2k + 1 ⇒ 7n + 4 = 14k + 11 = 2(7k + 5) + 1 — toq."),
    ],
  }),

  // ── D-13 Hollar, mavjudlik, yagonalik ──
  "D-13": mathLesson({
    intro: "Baʼzi teoremalarni bitta argument bilan qamrab boʻlmaydi — hollarga boʻlamiz. «Shunday son bor» va «yagona yechim bor» degan hukmlarning ham oʻz isbot sxemasi bor. Oxirida — isbotdagi tipik xatolar.",
    rules: [
      rule("Hollar boʻyicha isbot", "Proof by cases", "Agar p₁ ∨ p₂ ∨ … ∨ pₙ barcha imkoniyatlarni qamrasa, q ni isbotlash uchun [har bir pᵢ → q] ni alohida isbotlash yetarli.\nTeorema: har bir butun n uchun n² ≥ n. 1-hol: n = 0 — 0 ≥ 0. 2-hol: n ≥ 1 — n ≥ 1 ni n ga koʻpaytiramiz: n² ≥ n. 3-hol: n ≤ −1 — n² ≥ 0 > n. ■", {
        formulas: [fm("((p₁ ∨ … ∨ pₙ) → q) ≡ (p₁ → q) ∧ … ∧ (pₙ → q)")],
        warn: "Hollar [hammasini] qamrashi shart: haqiqiy x ni «musbat» va «manfiy» ga ajratsangiz, x = 0 tushib qoladi.",
      }),
      rule("Toʻliq tekshirish va WLOG", "Exhaustive proof, without loss of generality", "• Toʻliq tekshirish: imkoniyatlar kam boʻlsa, hammasini tekshiramiz. «n ≤ 4 musbat butun uchun (n + 1)³ ≥ 3ⁿ»: 8 ≥ 3, 27 ≥ 9, 64 ≥ 27, 125 ≥ 81 ✓.\n• «Umumiylikni yoʻqotmasdan» (WLOG): hollar simmetrik boʻlsa, bittasini isbotlab, qolganini «xuddi shunday» deymiz. Masalan, «x ≤ y deb olaylik» — teskari hol x va y ning oʻrnini almashtirsa hosil boʻladi.", {
        warn: "WLOG faqat hollar haqiqatan teng kuchli boʻlganda ishlatiladi.",
      }),
      rule("Mavjudlik isboti", "Existence proofs", "∃x P(x) ni isbotlashning ikki turi:\n• Konstruktiv — [aniq guvoh] koʻrsatiladi: 1729 = 10³ + 9³ = 12³ + 1³ (ikki xil kublar yigʻindisi).\n• Nokonstruktiv — obyekt bor, lekin qaysi biri ekani koʻrsatilmaydi: irratsional x, y bor-ki, xʸ ratsional. (√2)^√2 ratsional boʻlsa — x = y = √2; boʻlmasa x = (√2)^√2, y = √2: xʸ = (√2)² = 2. Qaysi biri ishlashi nomaʼlum, lekin juftlik bor.", {}),
      rule("Yagonalik isboti", "Uniqueness proofs", "∃!x P(x) ikki qismdan iborat:\n1) Mavjudlik: P(x) ni qanoatlantiruvchi x bor.\n2) Yagonalik: [P(x) va P(y) boʻlsa, x = y].\nMisol: a ≠ 0 da ar + b = 0 ning yagona yechimi bor. Mavjudlik: r = −b/a. Yagonalik: as + b = 0 ham boʻlsa, ar + b = as + b ⇒ ar = as ⇒ r = s (a ≠ 0). ■", {
        formulas: [fm("∃!x P(x) ≡ ∃x (P(x) ∧ ∀y (P(y) → y = x))")],
      }),
      rule("Tipik xatolar va strategiya", "Mistakes and strategy", "• Nolga boʻlish: «1 = 2» soxta isbotida a = b boʻlgani uchun (a − b) ga qisqartirish — nolga boʻlish.\n• Xulosani tasdiqlash: p → q, q ∴ p.\n• Doiraviy mulohaza: isbotlanayotgan fikrni asos qilish.\n• Bitta misoldan umumiy xulosa.\nStrategiya: taʼriflarni oching → shart va xulosani ajrating → hukm shaklini aniqlang (→, ↔, ∀, ∃) → usulni tanlang. Oldinga fikrlash: shartdan boshlab yuramiz; orqaga fikrlash: xulosadan boshlab «buning uchun nima yetarli?» deb soʻraymiz, keyin isbotni oldinga yozamiz.", {
        table: tbl(
          ["Hukm turi", "Mos usul"],
          [
            ["p → q, taʼrif shartdan xulosaga olib boradi", "Toʻgʻridan-toʻgʻri"],
            ["Xulosaning inkori bilan ishlash oson", "Kontrapozitsiya"],
            ["Inkor qilsak, tabiiy qarama-qarshilik chiqadi", "Ziddiyat"],
            ["«faqat va faqat»", "Ikki yoʻnalish"],
            ["Turli holatlarda turli argument", "Hollar"],
            ["«shunday … bor»", "Mavjudlik (guvoh)"],
            ["«barcha n ≥ b uchun»", "Induksiya"],
            ["Universal hukmni rad etish", "Qarshi misol"],
          ],
          1,
        ),
      }),
    ],
    examples: [
      group("cases", "Hollar", [
        wx("|xy| = |x| · |y| (x, y ∈ ℝ).", "4 hol tekshirildi. ■", "x ≥ 0, y ≥ 0: |xy| = xy = |x||y|.", "x ≥ 0, y < 0: xy ≤ 0, |xy| = −xy = x(−y) = |x||y|.", "x < 0, y ≥ 0 — WLOG oldingisi bilan bir xil.", "x < 0, y < 0: xy > 0, |xy| = xy = (−x)(−y)."),
        wx("n² ni 4 ga boʻlgandagi qoldiq 0 yoki 1.", "Ikki hol. ■", "n = 2k: n² = 4k² — qoldiq 0.", "n = 2k + 1: n² = 4(k² + k) + 1 — qoldiq 1."),
      ]),
      group("exist", "Mavjudlik va yagonalik", [
        wx("Ketma-ket uchta musbat butun son bor-ki, ularning yigʻindisi 42.", "13 + 14 + 15 = 42 — konstruktiv. ■", "n + (n + 1) + (n + 2) = 3n + 3 = 42 ⇒ n = 13."),
        wx("x + 5 = 9 ning ℝ da yagona yechimi bor.", "x = 4, yagona. ■", "Mavjudlik: 4 + 5 = 9.", "Yagonalik: y + 5 = 9 boʻlsa, y = 4 = x."),
      ]),
      group("err", "Xatoni toping", [
        wx("a = b ⇒ a² = ab ⇒ a² − b² = ab − b² ⇒ (a − b)(a + b) = b(a − b) ⇒ a + b = b ⇒ 2b = b ⇒ 2 = 1.", "Xato: (a − b) ga boʻlish — bu nolga boʻlish.", "a = b ⇒ a − b = 0."),
      ]),
    ],
    quiz: [
      q("Hollar boʻyicha isbotda eng muhim shart:", ["Hollar soni 2 ta", "Hollar barcha imkoniyatlarni qamrashi", "Har holda bir xil argument", "Faqat juft/toq hollar"], 1, "Birorta hol tushib qolmasligi kerak."),
      q("Haqiqiy x ni «x > 0» va «x < 0» hollariga ajratish xatosi:", ["Xato yoʻq", "x = 0 tushib qolgan", "Hollar kesishadi", "Hollar koʻp"], 1, "Nol holi yoʻqolgan."),
      q("1729 = 10³ + 9³ = 12³ + 1³ — qanday isbot?", ["Nokonstruktiv mavjudlik", "Konstruktiv mavjudlik", "Yagonalik", "Ziddiyat"], 1, "Aniq guvoh koʻrsatilgan."),
      q("Yagonalik isboti qaysi ikki qismdan iborat?", ["Bazis va qadam", "Mavjudlik va yagonalik", "Shart va xulosa", "Ikki yoʻnalish"], 1, "Avval bor, keyin bittadan koʻp emas."),
      q("«1 = 2» soxta isbotidagi xato:", ["Kvadratga oshirish", "Nolga boʻlish", "Qavs ochish", "Kontrapozitsiya"], 1, "a − b = 0 ga qisqartirilgan."),
      q("Kam sonli holatlarni bittalab tekshirish:", ["Induksiya", "Toʻliq tekshirish (exhaustive proof)", "WLOG", "Ziddiyat"], 1, "Exhaustive proof."),
      q("«Universal hukmni rad etish» uchun usul:", ["Induksiya", "Qarshi misol", "Mavjudlik", "Trivial"], 1, "Bitta qarshi misol."),
      q("Irratsional x, y bor-ki, xʸ ratsional — (√2)^√2 bilan isbot qanday?", ["Konstruktiv", "Nokonstruktiv", "Trivial", "Boʻsh"], 1, "Qaysi juftlik ishlashi koʻrsatilmagan."),
      q("Isbotlanayotgan fikrni asos qilib olish:", ["Modus ponens", "Doiraviy mulohaza", "Rezolyutsiya", "WLOG"], 1, "Circular reasoning."),
      q("“Without loss of generality” is used when…", ["cases are symmetric", "there is one case", "the proof is by induction", "we use a counterexample"], 0, "Simmetrik hollarda."),
    ],
    solve: [
      sv("min(a, b) + max(a, b) = a + b ni hollar bilan isbotlang.", "Ikki hol. ■", "a ≤ b: min = a, max = b — yigʻindi a + b.", "a > b: min = b, max = a — yigʻindi a + b."),
      sv("n³ − n har doim 3 ga boʻlinadi (n ∈ ℤ). Hollar: n = 3k, 3k + 1, 3k + 2.", "Isbotlandi. ■", "n³ − n = (n − 1)n(n + 1) — uchta ketma-ket son koʻpaytmasi.", "Har bir holda bittasi 3 ga boʻlinadi."),
      sv("2x − 6 = 0 ning ℝ da yagona yechimini isbotlang.", "x = 3, yagona. ■", "Mavjudlik: 2·3 − 6 = 0.", "Yagonalik: 2y − 6 = 0 ⇒ y = 3."),
    ],
  }),

  // ── D-14 Matematik induksiya ──
  "D-14": mathLesson({
    intro: "Cheksiz koʻp hukmni ikki qadam bilan isbotlash — matematik induksiya. Domino toshlarini tasavvur qiling: birinchisi yiqilsa va har biri keyingisini yiqitsa — hammasi yiqiladi.",
    rules: [
      rule("Induksiya prinsipi", "Principle of mathematical induction", "Barcha musbat butun n uchun P(n) ni isbotlash:\n1) [Bazis] (basis step): P(1) rost.\n2) [Induksiya qadami] (inductive step): ixtiyoriy k ≥ 1 uchun P(k) → P(k + 1).\nQadamda P(k) rost deb olinadi — bu induksiya farazi (inductive hypothesis).", {
        formulas: [fm("(P(1) ∧ ∀k (P(k) → P(k + 1))) → ∀n P(n)")],
        warn: "Induksiya farazi «P(k) barcha k uchun rost» emas! Faqat [bitta ixtiyoriy, lekin belgilangan] k uchun olinadi. Shuning uchun induksiya doiraviy mulohaza emas.",
      }),
      rule("Shablon", "Template for induction proofs", "1) Hukmni «barcha n ≥ b uchun P(n)» shaklida yozing.\n2) Bazis: P(b) ni tekshiring (b har doim 1 emas! n ≥ 0 boʻlsa — P(0)).\n3) Faraz: ixtiyoriy k ≥ b uchun P(k) rost.\n4) P(k + 1) nimani bildirishini [aniq yozing].\n5) Farazdan foydalanib P(k + 1) ni isbotlang.\n6) Xulosa: induksiya prinsipiga koʻra P(n) barcha n ≥ b uchun rost.", {
        tip: "Yigʻindi formulalarida P(k + 1) ning chap tomoni = (P(k) ning chap tomoni) + (k + 1)-had. Faraz shu birinchi qismni almashtirishga imkon beradi.",
      }),
      rule("Muhim yigʻindilar", "Summation formulas", "Induksiya bilan isbotlanadigan klassik formulalar — imtihonda bevosita soʻraladi:", {
        formulas: [
          fm("1 + 2 + … + n = n(n + 1)/2"),
          fm("1 + 3 + 5 + … + (2n − 1) = n²"),
          fm("1² + 2² + … + n² = n(n + 1)(2n + 1)/6"),
          fm("1 + 2 + 2² + … + 2ⁿ = 2ⁿ⁺¹ − 1"),
          fm("a + ar + … + arⁿ = a(rⁿ⁺¹ − 1)/(r − 1),  r ≠ 1"),
        ],
      }),
      rule("Tengsizlik va boʻlinuvchanlik", "Inequalities and divisibility", "Tengsizlikda qadam: P(k) dan boshlab, P(k + 1) ning bir tomonini baholaymiz. 2ⁿ ≥ n + 1: 2ᵏ⁺¹ = 2 · 2ᵏ ≥ 2(k + 1) = 2k + 2 ≥ k + 2.\nBoʻlinuvchanlikda: f(k + 1) ni [f(k) + (boʻlinadigan qism)] shaklida yozamiz. 3 | n³ − n: (k + 1)³ − (k + 1) = (k³ − k) + 3(k² + k).", {}),
      rule("Kuchli induksiya", "Strong induction", "Baʼzan P(k + 1) uchun faqat P(k) emas, [oldingi barcha] P(b), …, P(k) kerak. Kuchli induksiyada qadam: (P(1) ∧ … ∧ P(k)) → P(k + 1).\nMisol: har bir n ≥ 2 tub sonlar koʻpaytmasi. k + 1 tub boʻlsa — tayyor; boʻlmasa k + 1 = ab (2 ≤ a, b ≤ k) va a, b uchun faraz ishlaydi.", {
        tip: "Fibonachchi sonlari, «8 va undan katta har qanday summani 3 va 5 lik tangalar bilan toʻlash» kabi masalalar kuchli induksiya talab qiladi.",
      }),
    ],
    examples: [
      group("sum", "Yigʻindi", [
        wx("1 + 2 + … + n = n(n + 1)/2.", "Isbotlandi. ■", "Bazis: n = 1: 1 = 1·2/2.", "Faraz: 1 + … + k = k(k + 1)/2.", "Qadam: 1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2.", "Bu aynan P(k + 1)."),
        wx("1 + 3 + … + (2n − 1) = n².", "Isbotlandi. ■", "Bazis: 1 = 1².", "Qadam: k² + (2k + 1) = (k + 1)²."),
        wx("1 + 2 + … + 2ⁿ = 2ⁿ⁺¹ − 1 (n ≥ 0).", "Isbotlandi. ■", "Bazis n = 0: 1 = 2 − 1.", "Qadam: (2ᵏ⁺¹ − 1) + 2ᵏ⁺¹ = 2 · 2ᵏ⁺¹ − 1 = 2ᵏ⁺² − 1."),
      ]),
      group("ineq", "Tengsizlik va boʻlinuvchanlik", [
        wx("n < 2ⁿ (n ≥ 1).", "Isbotlandi. ■", "Bazis: 1 < 2.", "Qadam: k + 1 < 2ᵏ + 1 ≤ 2ᵏ + 2ᵏ = 2ᵏ⁺¹."),
        wx("n³ − n 3 ga boʻlinadi (n ≥ 0).", "Isbotlandi. ■", "Bazis: 0 − 0 = 0.", "(k + 1)³ − (k + 1) = k³ + 3k² + 3k + 1 − k − 1 = (k³ − k) + 3(k² + k).", "Birinchi qism faraz boʻyicha 3 ga boʻlinadi, ikkinchisi — 3 koʻpaytuvchi."),
      ]),
      group("bad", "Notoʻgʻri induksiya", [
        wx("«Barcha otlar bir xil rangda»: k ta ot bir xil ⇒ k + 1 ta ot bir xil (birinchi k ta va oxirgi k ta). Xato qayerda?", "Qadam k = 1 dan k + 1 = 2 ga ishlamaydi.", "Ikki ot uchun «birinchi 1 ta» va «oxirgi 1 ta» kesishmaydi — umumiy ot yoʻq.", "Qadam barcha k ≥ b uchun ishlashi shart."),
      ]),
    ],
    quiz: [
      q("1 + 2 + … + n yigʻindi formulasi:", ["n²", "n(n − 1)/2", "n(n + 1)/2", "2n + 1"], 2, "Gauss formulasi."),
      q("Induksiyaning ikki qadami:", ["Faraz va xulosa", "Bazis va induksiya qadami", "Shart va xulosa", "Mavjudlik va yagonalik"], 1, "Basis step + inductive step."),
      q("Induksiya farazi nima?", ["P(n) barcha n uchun rost", "Ixtiyoriy belgilangan k uchun P(k) rost", "P(1) rost", "P(k + 1) rost"], 1, "Bitta ixtiyoriy k uchun."),
      q("1 + 3 + 5 + … + (2n − 1) = ?", ["n²", "2n²", "n(n + 1)", "2ⁿ"], 0, "Birinchi n ta toq son yigʻindisi."),
      q("1 + 2 + 4 + … + 2ⁿ = ?", ["2ⁿ", "2ⁿ⁺¹ − 1", "2ⁿ − 1", "n²"], 1, "Geometrik yigʻindi."),
      q("«Barcha n ≥ 5 uchun 2ⁿ > n²» — bazis qaysi?", ["P(0)", "P(1)", "P(5)", "P(6)"], 2, "Bazis — eng kichik n."),
      q("Kuchli induksiyada qadam:", ["P(k) → P(k + 1)", "P(1) ∧ … ∧ P(k) → P(k + 1)", "P(k + 1) → P(k)", "P(1) → P(n)"], 1, "Oldingi barcha hollar ishlatiladi."),
      q("1² + 2² + … + n² = ?", ["n(n + 1)/2", "n(n + 1)(2n + 1)/6", "n²(n + 1)²/4", "n³"], 1, "Kvadratlar yigʻindisi."),
      q("«Barcha otlar bir xil rangda» soxta isbotidagi xato:", ["Bazis notoʻgʻri", "Qadam k = 1 da ishlamaydi", "Faraz yoʻq", "Hech qanday xato yoʻq"], 1, "1 → 2 qadami uziladi."),
      q("In the inductive step we prove…", ["P(1)", "P(k) → P(k + 1)", "P(k + 1) → P(k)", "∀n P(n) directly"], 1, "Inductive step."),
    ],
    solve: [
      sv("1² + 2² + … + n² = n(n + 1)(2n + 1)/6 ni isbotlang.", "Isbotlandi. ■", "Bazis: 1 = 1·2·3/6.", "Qadam: k(k + 1)(2k + 1)/6 + (k + 1)² = (k + 1)[k(2k + 1) + 6(k + 1)]/6.", "= (k + 1)(2k² + 7k + 6)/6 = (k + 1)(k + 2)(2k + 3)/6."),
      sv("n ≥ 4 uchun 2ⁿ < n! ni isbotlang.", "Isbotlandi. ■", "Bazis n = 4: 16 < 24.", "Qadam: 2ᵏ⁺¹ = 2 · 2ᵏ < 2 · k! < (k + 1) · k! = (k + 1)!  (k + 1 > 2)."),
      sv("6 | 7ⁿ − 1 (n ≥ 0) ni isbotlang.", "Isbotlandi. ■", "Bazis: 7⁰ − 1 = 0.", "7ᵏ⁺¹ − 1 = 7(7ᵏ − 1) + 6.", "Ikkala qism 6 ga boʻlinadi."),
      sv("1 + 2 + … + 100 = ?", "5050", "n(n + 1)/2 = 100 · 101 / 2."),
    ],
  }),
};
