import type { StationLesson } from "../types.ts";
import { fm, group, mathLesson, q, rule, sv, tbl, wx } from "./build.ts";

/** Line 2, first half — predikatlar, kvantorlar, xulosa qoidalari (3–4-maʼruza): D-07 … D-10. */
export const predikat: Record<string, StationLesson> = {
  // ── D-07 Predikatlar va kvantorlar ──
  "D-07": mathLesson({
    intro: "«x > 3» mulohaza emas edi. Endi undan mulohaza yasashning ikki yoʻlini oʻrganamiz: x ga qiymat berish yoki «har bir x uchun» / «shunday x bor» deyish.",
    rules: [
      rule(
        "Predikat",
        "Predicate, propositional function",
        "«x 3 dan katta» gapida x — subyekt, «3 dan katta» — predikat (xossa). Yozuvi: P(x). P(x) — mulohazaviy funksiya: x ga qiymat berilsa, [mulohazaga aylanadi].\nP(4): 4 > 3 — T; P(2): 2 > 3 — F.\nBir necha oʻzgaruvchili predikatlar ham boʻladi: Q(x, y): «x = y + 3», R(x, y, z): «x + y = z». n ta oʻzgaruvchili predikat — n-ar predikat.",
        {
          examples: [
            { en: "Q(x, y): x = y + 3.  Q(3, 0) = ?", uz: "3 = 0 + 3 — T" },
            { en: "R(x, y, z): x + y = z.  R(0, 0, 1) = ?", uz: "0 + 0 = 1 — F" },
          ],
          tip: "Dasturdagi «if x > 0 then x := x + 1» da x > 0 — predikat: shu paytdagi x qiymati qoʻyilib tekshiriladi.",
        },
      ),
      rule(
        "Umumiylik kvantori",
        "Universal quantifier ∀",
        "∀x P(x) — «[sohadagi har bir] x uchun P(x) rost». Oʻqilishi: «barcha x uchun», «har qanday x uchun».\nSoha (universum, domain of discourse) — x qabul qila oladigan qiymatlar toʻplami; u har doim aytilishi kerak, chunki javob unga bogʻliq.\n∀x P(x) ni yolgʻon qiladigan bitta x — [qarshi misol] (counterexample).",
        {
          examples: [
            { en: "∀x (x + 1 > x), soha ℝ", uz: "T — har qanday son uchun" },
            { en: "∀x (x² > 0), soha ℤ", uz: "F — qarshi misol x = 0" },
            { en: "∀x (x² ≥ x), soha ℝ", uz: "F — x = 1/2: 1/4 < 1/2" },
            { en: "∀x (x² ≥ x), soha ℤ", uz: "T — 0 va 1 orasida butun son yoʻq" },
          ],
          warn: "Bir xil formula turli sohalarda turli qiymat oladi (oxirgi ikki misol). Sohani hech qachon tashlab ketmang.",
        },
      ),
      rule(
        "Mavjudlik va yagonalik kvantori",
        "Existential quantifier ∃, uniqueness ∃!",
        "∃x P(x) — «sohada [shunday x mavjudki], P(x) rost». Oʻqilishi: «kamida bitta x uchun», «baʼzi x uchun».\n∃!x P(x) — «P(x) ni rost qiladigan [yagona] x bor». Masalan, ℝ da ∃!x (x − 1 = 0) rost.",
        {
          table: tbl(
            ["Ifoda", "Qachon rost?", "Qachon yolgʻon?"],
            [
              ["∀x P(x)", "P(x) har bir x uchun rost", "Kamida bitta x uchun P(x) yolgʻon"],
              ["∃x P(x)", "Kamida bitta x uchun P(x) rost", "P(x) har bir x uchun yolgʻon"],
            ],
            0,
          ),
          tip: "Boʻsh sohada: ∀x P(x) — doim T (qarshi misol yoʻq), ∃x P(x) — doim F (guvoh yoʻq).",
        },
      ),
      rule(
        "Chekli sohada kvantor = ∧ va ∨",
        "Quantifiers over finite domains",
        "Soha {x₁, …, xₙ} boʻlsa, kvantorni oddiy mulohazalar bilan yozish mumkin:",
        {
          formulas: [fm("∀x P(x) ≡ P(x₁) ∧ P(x₂) ∧ … ∧ P(xₙ)"), fm("∃x P(x) ≡ P(x₁) ∨ P(x₂) ∨ … ∨ P(xₙ)")],
          tip: "Dasturchi koʻzi bilan: ∀ — sikl, birinchi yolgʻonda «false» qaytaradi; ∃ — sikl, birinchi rostda «true» qaytaradi.",
        },
      ),
      rule(
        "Erkin va bogʻlangan oʻzgaruvchi",
        "Free and bound variables, scope",
        "Kvantor qoʻllangan oʻzgaruvchi — bogʻlangan; kvantorsiz va qiymatsiz oʻzgaruvchi — erkin. Formulada [erkin oʻzgaruvchi qolsa], u mulohaza emas.\nKvantor taʼsir qiladigan qism — uning taʼsir sohasi (scope). ∃x (x + y = 1) da x bogʻlangan, y erkin.\nKvantorlar barcha mantiqiy amallardan kuchli: ∀x P(x) ∨ Q(x) = (∀x P(x)) ∨ Q(x) — bu yerda oxirgi x erkin!",
      ),
      rule(
        "Dastlabki va yakuniy shartlar",
        "Preconditions and postconditions",
        "Dastur toʻgʻriligini predikatlar bilan yozamiz: kirish maʼlumoti qanoatlantirishi kerak boʻlgan shart — dastlabki shart, natija qanoatlantirishi kerak boʻlgan shart — yakuniy shart.\nAlmashtirish dasturi (temp := x; x := y; y := temp) uchun: dastlabki shart x = a ∧ y = b, yakuniy shart [x = b ∧ y = a].",
      ),
    ],
    examples: [
      group("val", "Qiymatini topish", [
        wx("P(x): «x² < 10», soha {1, 2, 3, 4}. ∀x P(x) = ?", "F", "∀x P(x) ≡ P(1) ∧ P(2) ∧ P(3) ∧ P(4).", "P(4): 16 < 10 — yolgʻon.", "Bitta yolgʻon — butun konyunksiya F."),
        wx("Xuddi shu sohada ∃x (x² > 10) = ?", "T", "P(1) ∨ … ∨ P(4).", "P(4): 16 > 10 — rost; bitta guvoh yetarli."),
        wx("Q(x): «x = x + 1», soha ℝ. ∃x Q(x) = ?", "F", "x = x + 1 ⇒ 0 = 1 — hech bir son uchun bajarilmaydi."),
      ]),
      group("free", "Erkin / bogʻlangan", [
        wx("∃x (P(x) ∧ Q(x)) ∨ ∀x R(x) da qaysi oʻzgaruvchilar erkin?", "Hech biri — formula mulohaza.", "Birinchi x ning taʼsir sohasi: P(x) ∧ Q(x).", "Ikkinchisi: R(x). Ular kesishmaydi — ∀y R(y) deb yozish ham mumkin."),
        wx("∀x (x > y) — mulohazami?", "Yoʻq.", "y erkin: uning qiymati berilmagan.", "y ga qiymat bersak yoki ∃y / ∀y qoʻysak — mulohaza boʻladi."),
      ]),
      group("prog", "Dastur", [
        wx("P(x): «x > 1». «if P(x) then x := 1» dan keyin x = ? (boshida x = 0, 1, 2)", "0, 1, 1", "x = 0: P(0) — F, x oʻzgarmaydi.", "x = 1: P(1) — F (1 > 1 emas), x = 1.", "x = 2: P(2) — T, x := 1."),
      ]),
    ],
    quiz: [
      q("P(x): «x > 3». P(2) ning qiymati:", ["T", "F", "Mulohaza emas", "x ga bogʻliq"], 1, "2 > 3 — yolgʻon."),
      q("∀x (x² > 0), soha butun sonlar:", ["T", "F, qarshi misol x = 0", "F, qarshi misol x = −1", "Mulohaza emas"], 1, "0² = 0 > 0 emas."),
      q("∃x (x² = 2), soha butun sonlar:", ["T", "F", "Mulohaza emas", "Faqat x = √2 da"], 1, "Kvadrati 2 boʻlgan butun son yoʻq."),
      q("Chekli soha {a, b, c} da ∀x P(x) ≡ ?", ["P(a) ∨ P(b) ∨ P(c)", "P(a) ∧ P(b) ∧ P(c)", "P(a) ⊕ P(b) ⊕ P(c)", "¬P(a) ∧ ¬P(b)"], 1, "Umumiylik — konyunksiya."),
      q("∃x (x + y = 1) da:", ["x va y bogʻlangan", "x bogʻlangan, y erkin", "x erkin, y bogʻlangan", "Ikkalasi erkin"], 1, "Kvantor faqat x ga."),
      q("∀x P(x) ∨ Q(x) qanday oʻqiladi?", ["∀x (P(x) ∨ Q(x))", "(∀x P(x)) ∨ Q(x)", "∀x P(x) ∧ ∀x Q(x)", "∃x (P(x) ∨ Q(x))"], 1, "Kvantor ∨ dan kuchli — faqat P(x) ga tegishli."),
      q("∃!x (x − 1 = 0), soha ℝ:", ["T", "F", "Mulohaza emas", "Faqat butun sonlarda T"], 0, "Yagona yechim x = 1."),
      q("Boʻsh sohada ∀x P(x) qiymati:", ["Doim T", "Doim F", "P ga bogʻliq", "Aniqlanmagan"], 0, "Qarshi misol yoʻq — rost."),
      q("∀x (x² ≥ x) qaysi sohada rost?", ["ℝ", "ℤ", "Ikkalasida", "Hech birida"], 1, "ℝ da x = 1/2 qarshi misol, ℤ da yoʻq."),
      q("What do we call a value that makes ∀x P(x) false?", ["witness", "counterexample", "domain", "scope"], 1, "Counterexample — qarshi misol."),
    ],
    solve: [
      sv("P(x): «x = x²», soha ℤ. P(0), P(1), P(2), P(−1), ∃x P(x), ∀x P(x).", "T, T, F, F, T, F", "0 = 0, 1 = 1 — rost.", "2 = 4, −1 = 1 — yolgʻon.", "Guvoh bor (0) — ∃ rost; qarshi misol bor (2) — ∀ yolgʻon."),
      sv("Soha {0, 1, 2, 3, 4}. ∃x P(x), ∀x ¬P(x), ¬∀x P(x) ni kvantorsiz yozing.", "P(0) ∨ … ∨ P(4); ¬P(0) ∧ … ∧ ¬P(4); ¬(P(0) ∧ … ∧ P(4)).", "∃ → ∨, ∀ → ∧."),
      sv("Q(x): «x + 1 > 2x», soha ℤ. Q(0), Q(−1), Q(1), ∃x Q(x), ∀x Q(x).", "T, T, F, T, F", "x + 1 > 2x ⇔ x < 1.", "0 va −1 < 1 — rost; 1 < 1 emas."),
      sv("Soha ℝ: ∃x (x³ = −1), ∃x (x⁴ < x²), ∀x ((−x)² = x²), ∀x (2x > x).", "T, T, T, F", "x = −1.", "x = 1/2: 1/16 < 1/4.", "Kvadratda ishora yoʻqoladi.", "x = 0 yoki manfiy son — qarshi misol."),
    ],
  }),

  // ── D-08 Kvantorlar inkori va tarjima ──
  "D-08": mathLesson({
    intro: "«Hamma talaba imtihondan oʻtdi» notoʻgʻri boʻlsa — demak, kamida bittasi oʻtmagan. Kvantorni inkor qilish va gaplarni toʻgʻri formulaga oʻgirish — imtihonning eng koʻp savol beriladigan joyi.",
    rules: [
      rule("Kvantorlar uchun De Morgan", "Negating quantified expressions", "Inkor kvantordan oʻtganda [∀ ↔ ∃ almashadi], inkor ichkariga kiradi.", {
        formulas: [fm("¬∀x P(x) ≡ ∃x ¬P(x)", "«hammasi emas» = «kimdir emas»"), fm("¬∃x P(x) ≡ ∀x ¬P(x)", "«hech kim» = «hamma … emas»")],
        examples: [
          { en: "¬∀x (x² > x) ≡ ∃x (x² ≤ x)", uz: "> ning inkori ≤" },
          { en: "¬∃x (x² = 2) ≡ ∀x (x² ≠ 2)", uz: "= ning inkori ≠" },
          { en: "¬∀x (P(x) → Q(x)) ≡ ∃x (P(x) ∧ ¬Q(x))", uz: "¬(P → Q) ≡ P ∧ ¬Q" },
        ],
        warn: "«Hamma siyosatchi halol» ning inkori «hamma siyosatchi insofsiz» emas! Toʻgʻrisi: «kamida bitta siyosatchi halol emas».",
      }),
      rule("Cheklangan sohali kvantorlar", "Restricted domains", "Kvantor yoniga shart yoziladi: ∀x<0 (x² > 0), ∃z>0 (z² = 2). Uni oddiy shaklga oʻtkazish qoidasi:", {
        formulas: [fm("∀x∈S P(x) ≡ ∀x (x ∈ S → P(x))", "∀ bilan — [implikatsiya]"), fm("∃x∈S P(x) ≡ ∃x (x ∈ S ∧ P(x))", "∃ bilan — [konyunksiya]")],
      }),
      rule("Tarjimadagi ikki oltin qoida", "Translating with quantifiers", "Soha keng boʻlsa (masalan, «barcha odamlar»), S(x): «x shu sinf talabasi» predikati qoʻshiladi.\n• «Har bir talaba …» → ∀x (S(x) [→] C(x)).\n• «Baʼzi talaba …» → ∃x (S(x) [∧] M(x)).", {
        table: tbl(
          ["Notoʻgʻri", "Nega notoʻgʻri"],
          [
            ["∀x (S(x) ∧ C(x))", "«Hamma odam shu sinf talabasi va Calculusni oʻqigan» — juda kuchli"],
            ["∃x (S(x) → M(x))", "Sinfda boʻlmagan birorta odam uchun implikatsiya oʻz-oʻzidan rost — juda kuchsiz"],
          ],
          0,
        ),
        tip: "Yodlash: «∀ bilan →, ∃ bilan ∧». Bu qoidani buzish — kvantorli tarjimadagi xatolarning 90 %.",
      }),
      rule("Taqsimlanish", "Distributing quantifiers", "∀ konyunksiya boʻyicha, ∃ dizyunksiya boʻyicha taqsimlanadi. Teskarisi umumiy holda [notoʻgʻri].", {
        formulas: [
          fm("∀x (P(x) ∧ Q(x)) ≡ ∀x P(x) ∧ ∀x Q(x)"),
          fm("∃x (P(x) ∨ Q(x)) ≡ ∃x P(x) ∨ ∃x Q(x)"),
          fm("∀x (P(x) ∨ Q(x)) ≢ ∀x P(x) ∨ ∀x Q(x)", "har bir son juft yoki toq, lekin «hamma juft yoki hamma toq» emas"),
        ],
      }),
      rule("Mantiqiy dasturlash: Prolog", "Prolog", "Prolog (Programming in Logic, 1970-yillar) dasturi — faktlar va qoidalar. Fakt: instructor(chan, math273). Qoida: teaches(P, S) :- instructor(P, C), enrolled(S, C) — «shunday C kurs bor-ki, P uning oʻqituvchisi va S unga yozilgan». Qoidadagi vergul — ∧, qoidaning oʻzi — ∃C bilan implikatsiya. Soʻrov ?enrolled(X, math273) barcha mos X larni qaytaradi.", {}),
    ],
    examples: [
      group("neg", "Inkor", [
        wx("«Sinfdagi har bir talaba Calculusni oʻqigan» ni inkor qiling.", "«Calculusni oʻqimagan kamida bitta talaba bor» — ∃x ¬C(x).", "¬∀x C(x) ≡ ∃x ¬C(x)."),
        wx("∀x (x² ≥ 0) ning inkorini yozing va qiymatini ayting (soha ℝ).", "∃x (x² < 0) — yolgʻon.", "≥ ning inkori <.", "Asl gap rost, demak inkori yolgʻon."),
        wx("¬∃x (P(x) ∧ Q(x)) ni soddalashtiring.", "∀x (¬P(x) ∨ ¬Q(x)) ≡ ∀x (P(x) → ¬Q(x))", "Kvantor uchun De Morgan: ∀x ¬(P(x) ∧ Q(x)).", "Mulohazalar uchun De Morgan: ¬P ∨ ¬Q ≡ P → ¬Q."),
      ]),
      group("tr", "Tarjima", [
        wx("«Hech bir katta qush asal bilan oziqlanmaydi.» Q: katta, R: asal bilan oziqlanadi.", "¬∃x (Q(x) ∧ R(x)) ≡ ∀x (Q(x) → ¬R(x))", "«Hech bir» = «mavjud emas».", "Ikkala shakl ham toʻgʻri."),
        wx("«Baʼzi sherlar qahva ichmaydi.» P: sher, R: qahva ichadi.", "∃x (P(x) ∧ ¬R(x))", "∃ bilan ∧.", "∃x (P(x) → ¬R(x)) notoʻgʻri: sher boʻlmagan har qanday jonzot uni rost qiladi."),
        wx("«1 MB dan katta har bir xat siqiladi.» S(m, y): m hajmi y MB dan katta, C(m): siqiladi.", "∀m (S(m, 1) → C(m))", "∀ bilan →."),
      ]),
    ],
    quiz: [
      q("¬∃x (x > 5) qaysi ifodaga teng kuchli?", ["∃x (x ≤ 5)", "∀x (x ≤ 5)", "∀x (x > 5)", "∃x (x < 5)"], 1, "¬∃ ≡ ∀¬, > ning inkori ≤."),
      q("¬∀x P(x) ≡ ?", ["∀x ¬P(x)", "∃x ¬P(x)", "¬∃x P(x)", "∃x P(x)"], 1, "«Hammasi emas» = «kimdir emas»."),
      q("«Har bir talaba (S) Calculusni oʻqigan (C)», soha — barcha odamlar:", ["∀x (S(x) ∧ C(x))", "∀x (S(x) → C(x))", "∃x (S(x) ∧ C(x))", "∀x S(x) → C(x)"], 1, "∀ bilan →."),
      q("«Baʼzi talaba (S) Meksikaga borgan (M)», soha — barcha odamlar:", ["∃x (S(x) → M(x))", "∀x (S(x) → M(x))", "∃x (S(x) ∧ M(x))", "∃x S(x) ∨ M(x)"], 2, "∃ bilan ∧."),
      q("¬∀x (P(x) → Q(x)) ≡ ?", ["∃x (P(x) ∧ ¬Q(x))", "∀x (P(x) ∧ ¬Q(x))", "∃x (¬P(x) → Q(x))", "∃x (P(x) → ¬Q(x))"], 0, "∃x ¬(P → Q) ≡ ∃x (P ∧ ¬Q)."),
      q("∀x<0 (x² > 0) ning oddiy shakli:", ["∀x (x < 0 ∧ x² > 0)", "∀x (x < 0 → x² > 0)", "∃x (x < 0 ∧ x² > 0)", "∀x (x² > 0 → x < 0)"], 1, "Cheklangan ∀ — implikatsiya."),
      q("Qaysi tenglik umumiy holda NOTOʻGʻRI?", ["∀x (P ∧ Q) ≡ ∀x P ∧ ∀x Q", "∃x (P ∨ Q) ≡ ∃x P ∨ ∃x Q", "∀x (P ∨ Q) ≡ ∀x P ∨ ∀x Q", "¬∃x P ≡ ∀x ¬P"], 2, "∀ dizyunksiya boʻyicha taqsimlanmaydi."),
      q("«Halol siyosatchi mavjud» ning inkori:", ["Hamma siyosatchi halol", "Halol boʻlmagan siyosatchi bor", "Hech bir siyosatchi halol emas", "Baʼzi siyosatchilar halol"], 2, "¬∃x H(x) ≡ ∀x ¬H(x)."),
      q("∃x∈S P(x) ≡ ?", ["∃x (x ∈ S → P(x))", "∃x (x ∈ S ∧ P(x))", "∀x (x ∈ S ∧ P(x))", "∃x P(x) → x ∈ S"], 1, "Cheklangan ∃ — konyunksiya."),
      q("¬∀x (x² > x) ≡ ?", ["∀x (x² ≤ x)", "∃x (x² ≤ x)", "∃x (x² < x)", "∀x (x² < x)"], 1, "> ning inkori ≤, ∀ → ∃."),
    ],
    solve: [
      sv("«Barcha kolibrilar rang-barang» (P, S) va «Kolibrilar kichik — yaʼni katta emas» (P, Q) ni yozing.", "∀x (P(x) → S(x)); ∀x (P(x) → ¬Q(x))", "Ikkalasi ham «har bir kolibri …» — ∀ bilan →."),
      sv("P(x): rus tilida gapiradi, Q(x): C++ biladi. «Rus tilida gapiradigan, lekin C++ ni bilmaydigan talaba bor.»", "∃x (P(x) ∧ ¬Q(x))", "«lekin» — ∧."),
      sv("«Har bir foydalanuvchining paroli kamida 8 belgidan iborat» ni inkor qiling va oddiy tilda ayting.", "∃u ¬L(u): «Paroli 8 belgidan qisqa boʻlgan foydalanuvchi bor».", "¬∀ ≡ ∃¬."),
      sv("∃x (C(x) ∧ D(x) ∧ F(x)) ni oʻqing (C: mushugi bor, D: iti bor, F: fretkasi bor, soha — sinf).", "«Sinfda mushugi, iti va fretkasi bor talaba bor.»"),
    ],
  }),

  // ── D-09 Ichma-ich kvantorlar ──
  "D-09": mathLesson({
    intro: "«Har bir son uchun undan katta son bor» va «Hammadan katta son bor» — bir xil soʻzlar, butunlay boshqa maʼno. Farq kvantorlar tartibida. Bu mavzu maʼruzada qisqa, lekin imtihonda albatta keladi.",
    rules: [
      rule("Ichma-ich kvantorlar", "Nested quantifiers", "Bir kvantor ikkinchisining taʼsir sohasida tursa, ular ichma-ich. ∀x ∃y (x + y = 0) — «har bir x uchun shunday y bor-ki, x + y = 0» (y = −x).\nOʻqish usuli: [chapdan oʻngga], har bir kvantorni ichki sikl deb tasavvur qiling: ∀x — tashqi sikl, ∃y — ichki sikl.", {
        tip: "∀x ∀y va ∃x ∃y da tartib ahamiyatsiz. Faqat ∀ va ∃ aralashganda tartib maʼnoni oʻzgartiradi.",
      }),
      rule("Tartib muhim", "Order matters: ∀x∃y vs ∃y∀x", "• ∀x ∃y P(x, y): har bir x uchun [oʻz y si] topiladi — y x ga bogʻliq boʻlishi mumkin.\n• ∃y ∀x P(x, y): [bitta y] barcha x lar uchun birdaniga ishlaydi.\nIkkinchisidan birinchisi kelib chiqadi, aksincha — yoʻq.", {
        formulas: [fm("∃y ∀x P(x, y) → ∀x ∃y P(x, y)", "har doim rost; teskarisi — yoʻq")],
        table: tbl(
          ["Ifoda (soha ℤ)", "Maʼnosi", "Qiymati"],
          [
            ["∀x ∃y (y > x)", "Har bir songa undan kattasi bor", "T"],
            ["∃y ∀x (y > x)", "Hammadan katta son bor", "F"],
            ["∀x ∃y (x + y = 0)", "Har biriga qarama-qarshisi bor", "T"],
            ["∃y ∀x (x + y = x)", "Hammaga neytral son bor (y = 0)", "T"],
          ],
          0,
        ),
      }),
      rule("Ichma-ich kvantorni inkor qilish", "Negating nested quantifiers", "De Morgan qoidasini [har bir kvantorga] ketma-ket qoʻllang: inkor chapdan oʻngga oʻtib, har bir ∀ ni ∃ ga, ∃ ni ∀ ga aylantiradi, oxirida predikat inkor boʻladi.", {
        formulas: [fm("¬∀x ∃y P(x, y) ≡ ∃x ∀y ¬P(x, y)"), fm("¬∃x ∀y P(x, y) ≡ ∀x ∃y ¬P(x, y)")],
        examples: [{ en: "¬∀x ∃y (xy = 1) ≡ ∃x ∀y (xy ≠ 1)", uz: "Soha ℝ: inkor rost — x = 0 uchun hech bir y yaramaydi" }],
      }),
      rule("Gapdan formulaga", "Translating nested quantifiers", "Gapni boʻlaklarga ajrating: «Har bir talabaning [sinfda doʻsti] bor» → ∀x ∃y F(x, y). «Hammaning doʻsti boʻlgan bitta odam bor» → ∃y ∀x F(x, y).\nMatematikadagi taʼriflar ham shunday: limit taʼrifi ∀ε>0 ∃δ>0 ∀x (…) — uch qavatli kvantor.", {
        warn: "«Hamma kimnidir yaxshi koʻradi» (∀x ∃y L(x, y)) va «Kimnidir hamma yaxshi koʻradi» (∃y ∀x L(x, y)) — boshqa-boshqa gaplar.",
      }),
    ],
    examples: [
      group("val", "Qiymati", [
        wx("Soha ℤ: ∀x ∃y (x = y + 1) = ?", "T", "Har bir x uchun y = x − 1 olamiz — u ham butun son."),
        wx("Soha ℕ = {0, 1, 2, …}: ∀x ∃y (x = y + 1) = ?", "F", "x = 0 uchun y = −1 kerak, u ℕ da yoʻq — qarshi misol."),
        wx("Soha ℝ: ∃x ∀y (xy = 0) = ?", "T", "x = 0 — har qanday y uchun 0 · y = 0."),
        wx("Soha ℝ: ∀x ∀y ∃z (z = (x + y)/2) = ?", "T", "Ikki son oʻrtasi har doim haqiqiy son."),
      ]),
      group("neg", "Inkor", [
        wx("¬∀x ∃y (y > x) ni soddalashtiring va maʼnosini ayting.", "∃x ∀y (y ≤ x): «hammadan katta yoki teng son bor».", "∀ → ∃, ∃ → ∀, > → ≤."),
        wx("«Har bir talaba kamida bitta kursga yozilgan» ni inkor qiling.", "«Hech bir kursga yozilmagan talaba bor»: ∃s ∀c ¬E(s, c).", "¬∀s ∃c E(s, c) ≡ ∃s ∀c ¬E(s, c)."),
      ]),
    ],
    quiz: [
      q("«Har bir butun x uchun undan katta butun y bor»:", ["∃x ∀y (y > x)", "∀x ∃y (y > x)", "∀x ∀y (y > x)", "∃x ∃y (x > y)"], 1, "Har bir x ga oʻz y si — ∀x ∃y."),
      q("«Shunday y bor-ki, barcha x lar uchun x ≤ y»:", ["∃y ∀x (x ≤ y)", "∀y ∃x (x ≤ y)", "∀x ∃y (x ≤ y)", "∃x ∀y (x ≤ y)"], 0, "Avval ∃y, keyin ∀x."),
      q("∀x ∃y P(x, y) va ∃y ∀x P(x, y) orasidagi farq:", ["Ikkalasida y bitta", "Birinchida y bitta, ikkinchida x ga bogʻliq", "Birinchida y x ga bogʻliq boʻlishi mumkin, ikkinchida y bitta", "Farq yoʻq"], 2, "∀x ∃y — y tanlovi x dan keyin; ∃y ∀x — y avval tanlanadi."),
      q("Soha ℤ: ∃y ∀x (y > x) qiymati:", ["T", "F", "Mulohaza emas", "y ga bogʻliq"], 1, "Eng katta butun son yoʻq."),
      q("¬∀x ∃y P(x, y) ≡ ?", ["∃x ∀y ¬P(x, y)", "∀x ∃y ¬P(x, y)", "∃x ∃y ¬P(x, y)", "∀x ∀y ¬P(x, y)"], 0, "Har bir kvantor almashadi, oxirida ¬P."),
      q("Qaysi implikatsiya har doim rost?", ["∀x ∃y P → ∃y ∀x P", "∃y ∀x P → ∀x ∃y P", "∀x ∃y P → ∀x ∀y P", "∃x ∃y P → ∀x ∃y P"], 1, "Bitta y hammaga yaragan boʻlsa, har bir x ga ham yaraydi."),
      q("Soha ℝ: ∀x ∃y (xy = 1)?", ["T", "F (x = 0)", "F (x = 1)", "Mulohaza emas"], 1, "0 · y = 1 boʻladigan y yoʻq."),
      q("∀x ∀y P(x, y) va ∀y ∀x P(x, y):", ["Teng kuchli", "Teng kuchli emas", "Faqat chekli sohada teng", "Birinchisi kuchliroq"], 0, "Bir xil kvantorlarni almashtirish mumkin."),
      q("«Hamma kimnidir yaxshi koʻradi» (L(x, y): x y ni yaxshi koʻradi):", ["∃y ∀x L(x, y)", "∀x ∃y L(x, y)", "∀x ∀y L(x, y)", "∃x ∃y L(x, y)"], 1, "Har bir x ning oʻz y si."),
      q("In ∀x ∃y P(x, y), y may depend on…", ["nothing", "x", "P only", "the order of ∀ and ∃ does not matter"], 1, "y x tanlangandan keyin tanlanadi."),
    ],
    solve: [
      sv("Soha ℤ. Qiymatini toping: a) ∀x ∃y (x + y = 0); b) ∃y ∀x (x + y = 0); c) ∀x ∃y (x = 2y).", "a) T; b) F; c) F", "a) y = −x.", "b) Bitta y hammaga qarama-qarshi boʻla olmaydi.", "c) x = 1: 1 = 2y ⇒ y = 1/2 ∉ ℤ."),
      sv("¬∃x ∀y (x ≤ y) ni soddalashtiring va soha ℤ da qiymatini ayting.", "∀x ∃y (y < x) — T", "Inkor: ∀x ∃y ¬(x ≤ y) ≡ ∀x ∃y (y < x).", "Har bir butun sondan kichigi bor (x − 1)."),
      sv("«Har bir kompyuter kamida bitta tarmoqqa ulangan» va «Hamma kompyuter ulangan tarmoq bor» ni yozing (A(c, n)).", "∀c ∃n A(c, n);  ∃n ∀c A(c, n)", "Ikkinchisi kuchliroq — undan birinchisi kelib chiqadi."),
    ],
  }),

  // ── D-10 Xulosa chiqarish qoidalari ──
  "D-10": mathLesson({
    intro: "Isbot — xulosa chiqarish qoidalarining zanjiri. Bu bekatda toʻgʻri argumentni notoʻgʻrisidan ajratishni va asosiy qoidalarni oʻrganamiz — keyingi isbot bekatlarining poydevori.",
    rules: [
      rule("Argument", "Argument, premises, conclusion, validity", "Argument — mulohazalar ketma-ketligi: oldingilari — [premisalar] (asoslar), oxirgisi — xulosa (∴ belgisi bilan).\nArgument toʻgʻri (valid), agar barcha premisalar rost boʻlganda xulosa yolgʻon boʻla olmasa. Boshqacha: (p₁ ∧ p₂ ∧ … ∧ pₙ) → q — tavtologiya.", {
        formulas: [fm("p₁, p₂, …, pₙ ∴ q  toʻgʻri  ⟺  (p₁ ∧ … ∧ pₙ) → q ≡ T")],
        warn: "Toʻgʻri argument rost xulosani kafolatlamaydi — faqat premisalar rost boʻlsa. «Agar √2 > 3/2 boʻlsa, 2 > 9/4» — shakli toʻgʻri (modus ponens), lekin premisa yolgʻon.",
      }),
      rule("Asosiy qoidalar", "Rules of inference", "Har bir qoida — tavtologiya. Eng muhimlarini yodlang:", {
        table: tbl(
          ["Qoida", "Premisalar ∴ xulosa"],
          [
            ["Modus ponens", "p,  p → q  ∴  q"],
            ["Modus tollens", "¬q,  p → q  ∴  ¬p"],
            ["Gipotetik sillogizm", "p → q,  q → r  ∴  p → r"],
            ["Dizyunktiv sillogizm", "p ∨ q,  ¬p  ∴  q"],
            ["Qoʻshish (addition)", "p  ∴  p ∨ q"],
            ["Soddalashtirish", "p ∧ q  ∴  p"],
            ["Konyunksiya", "p,  q  ∴  p ∧ q"],
            ["Rezolyutsiya", "p ∨ q,  ¬p ∨ r  ∴  q ∨ r"],
          ],
          1,
        ),
      }),
      rule("Rezolyutsiya", "Resolution", "p ∨ q va ¬p ∨ r dan [qarama-qarshi literal (p, ¬p) yoʻqoladi] — q ∨ r qoladi. Avtomatik isbotlovchi dasturlar va Prolog shu qoidaga tayanadi. Undan oldin formulalar dizyunksiyalarga (klozlarga) keltiriladi.", {
        examples: [{ en: "«Yomgʻir yogʻmayapti yoki Ali soyabon oldi», «Yomgʻir yogʻyapti yoki Ali shapka kiydi» ∴ ?", uz: "«Ali soyabon oldi yoki shapka kiydi» (¬y ∨ s, y ∨ h ∴ s ∨ h)" }],
      }),
      rule("Kvantorli qoidalar", "Rules for quantified statements", "• Umumiylikdan konkretlashtirish: ∀x P(x) ∴ P(c) (c — sohadagi istalgan element).\n• Umumiylashtirish: P(c) ixtiyoriy c uchun ∴ ∀x P(x).\n• Mavjudlikdan konkretlashtirish: ∃x P(x) ∴ P(c) — biror c ga nom beramiz.\n• Mavjudlikka umumlashtirish: P(c) ∴ ∃x P(x).\nUniversal modus ponens: ∀x (P(x) → Q(x)), P(a) ∴ [Q(a)].", {
        examples: [{ en: "«Har bir diskret talabasi informatikani oʻqigan», «Marla — diskret talabasi» ∴ ?", uz: "«Marla informatikani oʻqigan» — universal modus ponens" }],
        warn: "Umumiylashtirishda c [ixtiyoriy] boʻlishi kerak. Bitta tanlangan son uchun isbotlangan narsa «barcha sonlar uchun» emas.",
      }),
      rule("Mantiqiy xatolar", "Fallacies", "Rostga oʻxshaydi, lekin tavtologiya emas:", {
        table: tbl(
          ["Xato", "Sxema", "Qarshi misol"],
          [
            ["Xulosani tasdiqlash", "p → q,  q  ∴  p", "n > 0 → n² > 0; n² > 0, lekin n = −1"],
            ["Shartni inkor qilish", "p → q,  ¬p  ∴  ¬q", "n > 0 emas, lekin n² > 0 (n = −1)"],
            ["Doiraviy mulohaza", "isbotlanayotgan fikr asos sifatida", "«U rost, chunki u rost»"],
          ],
          1,
        ),
      }),
    ],
    examples: [
      group("chain", "Qoidalar zanjiri", [
        wx("Premisalar: «Bugun quyoshli emas va kechagidan sovuq», «Faqat quyoshli boʻlsa suzamiz», «Suzmasak, qayiqda sayr qilamiz», «Qayiqda sayr qilsak, quyosh botishida uyga qaytamiz». Xulosa: «Quyosh botishida uyga qaytamiz».", "Toʻgʻri argument.", "p: quyoshli, q: sovuq, r: suzamiz, s: qayiq, t: uyga qaytamiz. Premisalar: ¬p ∧ q, r → p, ¬r → s, s → t.", "Soddalashtirish: ¬p.", "Modus tollens (r → p, ¬p): ¬r.", "Modus ponens (¬r → s): s.", "Modus ponens (s → t): t."),
        wx("p ∨ q, ¬q ∨ r, ¬r ∴ ?", "p", "Rezolyutsiya: p ∨ q, ¬q ∨ r ∴ p ∨ r.", "Dizyunktiv sillogizm: p ∨ r, ¬r ∴ p."),
      ]),
      group("name", "Qaysi qoida?", [
        wx("«Agar qor yogʻsa, changʻi uchamiz. Qor yogʻyapti. ∴ Changʻi uchamiz.»", "Modus ponens.", "p → q, p ∴ q."),
        wx("«Agar qor yogʻsa, changʻi uchamiz. Changʻi uchmaymiz. ∴ Qor yogʻmayapti.»", "Modus tollens.", "p → q, ¬q ∴ ¬p."),
        wx("«Agar qor yogʻsa, changʻi uchamiz. Changʻi uchyapmiz. ∴ Qor yogʻyapti.»", "Xato — xulosani tasdiqlash.", "p → q, q ∴ p — tavtologiya emas: changʻini sunʼiy qorda ham uchish mumkin."),
      ]),
    ],
    quiz: [
      q("p, p → q ∴ q — qaysi qoida?", ["Modus tollens", "Modus ponens", "Gipotetik sillogizm", "Rezolyutsiya"], 1, "Shartni tasdiqlash — modus ponens."),
      q("¬q, p → q ∴ ?", ["q", "p", "¬p", "p ∨ q"], 2, "Modus tollens."),
      q("p ∨ q, ¬p ∴ ?", ["q", "¬q", "p", "p ∧ q"], 0, "Dizyunktiv sillogizm."),
      q("p ∨ q, ¬p ∨ r ∴ ?", ["p ∨ r", "q ∨ r", "q ∧ r", "¬p"], 1, "Rezolyutsiya: p va ¬p yoʻqoladi."),
      q("p → q, q ∴ p — bu:", ["Modus ponens", "Toʻgʻri argument", "Xulosani tasdiqlash xatosi", "Rezolyutsiya"], 2, "Fallacy of affirming the conclusion."),
      q("p → q, ¬p ∴ ¬q — bu:", ["Modus tollens", "Shartni inkor qilish xatosi", "Toʻgʻri argument", "Soddalashtirish"], 1, "Fallacy of denying the hypothesis."),
      q("p → q, q → r ∴ ?", ["r → p", "p → r", "q", "p ∧ r"], 1, "Gipotetik sillogizm — implikatsiyalar zanjiri."),
      q("∀x (P(x) → Q(x)), P(a) ∴ ?", ["P(a)", "Q(a)", "∀x Q(x)", "∃x P(x)"], 1, "Universal modus ponens."),
      q("Argument toʻgʻri (valid) qachon?", ["Xulosa rost boʻlsa", "Premisalar rost boʻlsa", "(premisalar ∧) → xulosa tavtologiya boʻlsa", "Premisalar va xulosa teng kuchli boʻlsa"], 2, "Shakl toʻgʻriligi — implikatsiyaning tavtologiyaligi."),
      q("p ∴ p ∨ q is called…", ["simplification", "addition", "conjunction", "resolution"], 1, "Addition — qoʻshish qoidasi."),
    ],
    solve: [
      sv("p → q, ¬r → ¬q, ¬r ∴ ¬p ni qoidalar bilan isbotlang.", "Toʻgʻri.", "Modus ponens: ¬r, ¬r → ¬q ∴ ¬q.", "Modus tollens: ¬q, p → q ∴ ¬p."),
      sv("«Agar bugun seshanba boʻlsa, testim bor. Agar testim boʻlsa, kech yotaman. Bugun seshanba.» Nima xulosa?", "«Kech yotaman.»", "Gipotetik sillogizm: seshanba → kech yotish.", "Modus ponens: seshanba ∴ kech yotaman."),
      sv("Rezolyutsiya bilan: (p ∧ q) ∨ r, r → s ∴ p ∨ s.", "Toʻgʻri.", "(p ∧ q) ∨ r ≡ (p ∨ r) ∧ (q ∨ r); undan p ∨ r.", "r → s ≡ ¬r ∨ s.", "Rezolyutsiya: p ∨ r, ¬r ∨ s ∴ p ∨ s."),
      sv("«Barcha sherlar yovuz. Baʼzi sherlar qahva ichmaydi. ∴ Baʼzi yovuz jonzotlar qahva ichmaydi.» Toʻgʻrimi?", "Toʻgʻri.", "∃x (P(x) ∧ ¬R(x)) dan biror c: P(c) ∧ ¬R(c).", "∀x (P(x) → Q(x)) dan Q(c).", "Q(c) ∧ ¬R(c) ∴ ∃x (Q(x) ∧ ¬R(x))."),
    ],
  }),
};
