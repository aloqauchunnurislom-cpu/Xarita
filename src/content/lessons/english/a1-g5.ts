import { ex, fix, formula, group, lesson, order, q, speak, tr } from "../build";
import type { StationLesson } from "../types";

/** A1 stations 21–25 (group 5). Before them: everything up to Present Simple affirmative, -s and frequency adverbs. */
export const g5: Record<string, StationLesson> = {
  // ── A1-21 Present Simple: negative
  "A1-21": lesson({
    intro: "«… -mayman» — don't / doesn't + feʼl. doesn't bilan feʼl -s ni yoʻqotadi.",
    rules: [
      {
        title: "don't + feʼl",
        titleEn: "I don't like coffee.",
        text: "I / you / we / they bilan: [don't] (= do not) + feʼl: I [don't] like coffee. They [don't] work here.",
        formula: formula("I / you / we / they", "key:don't", "feʼl"),
      },
      {
        title: "doesn't + feʼl (-s siz)",
        titleEn: "She doesn't work.",
        text: "he / she / it bilan: [doesn't] (= does not) + feʼlning oddiy shakli. -s endi doesn't da, feʼlda emas: She [doesn't] work on Sunday.",
        formula: formula("he / she / it", "key:doesn't", "feʼl (-s siz)"),
        warn: "✗ He doesn't works. → ✓ He [doesn't] work.",
      },
      {
        title: "to be bilan emas",
        titleEn: "I am not… / I don't…",
        text: "to be (am / is / are) inkori — not: I am not tired. Boshqa feʼllar inkori — don't / doesn't: I don't like tea.",
        warn: "✗ I am not like tea. → ✓ I [don't] like tea. ✗ I don't tired. → ✓ I am not tired.",
      },
    ],
    examples: [
      group("dont", "don't", [ex("I [don't] drink coffee.", "Men qahva ichmayman."), ex("We [don't] live in Tashkent.", "Biz Toshkentda yashamaymiz."), ex("They [don't] speak English.", "Ular inglizcha gapirmaydi.")]),
      group("doesnt", "doesn't", [ex("She [doesn't] like milk.", "U sutni yoqtirmaydi."), ex("My father [doesn't] work on Sunday.", "Dadam yakshanba kuni ishlamaydi."), ex("It [doesn't] rain here in summer.", "Bu yerda yozda yomgʻir yogʻmaydi.")]),
    ],
    quiz: [
      q("We ___ like coffee.", "Biz qahvani yoqtirmaymiz.", ["doesn't", "don't", "aren't"], 1, "we bilan don't."),
      q("He ___ in Samarkand.", "U Samarqandda yashamaydi.", ["doesn't live", "doesn't lives", "don't live"], 0, "doesn't + feʼl (-s siz)."),
      q("She ___ work on Sunday.", "U yakshanba kuni ishlamaydi.", ["don't", "doesn't", "isn't"], 1, "she bilan doesn't."),
      q("I ___ tired.", "Men charchagan emasman.", ["don't", "am not", "doesn't"], 1, "to be: am not."),
      q("I ___ milk.", "Men sut ichmayman.", ["am not drink", "don't drink", "doesn't drink"], 1, "I bilan don't."),
      q("My brother ___ football.", "Akam futbol oʻynamaydi.", ["doesn't play", "don't play", "doesn't plays"], 0, "he bilan doesn't + play."),
      q("Qaysi gap toʻgʻri?", "U choy ichmaydi.", ["She doesn't drinks tea.", "She doesn't drink tea.", "She don't drink tea."], 1, "doesn't + drink."),
      q("Qaysi gapda xato bor?", undefined, ["They don't work here.", "I am not like fish.", "He doesn't eat meat."], 1, "I don't like fish."),
    ],
    practice: {
      translate: [tr("Men qahva ichmayman.", "I don't drink coffee.", "I do not drink coffee."), tr("U (ayol) sutni yoqtirmaydi.", "She doesn't like milk.", "She does not like milk."), tr("Biz Toshkentda yashamaymiz.", "We don't live in Tashkent.", "We do not live in Tashkent."), tr("Dadam yakshanba kuni ishlamaydi.", "My father doesn't work on Sunday.", "My father doesn't work on Sundays.", "My dad doesn't work on Sunday.", "My dad doesn't work on Sundays.")],
      fix: [
        fix("He doesn't works.", "He doesn't work.", "doesn't + oddiy feʼl."),
        fix("She don't like tea.", "She doesn't like tea.", "she bilan doesn't."),
        fix("I am not like coffee.", "I don't like coffee.", "Feʼl bilan don't."),
        fix("They doesn't speak English.", "They don't speak English.", "they bilan don't."),
      ],
      order: [order("I don't drink coffee."), order("She doesn't like milk."), order("They don't work here.")],
      speaking: [
        speak("Say two things you don't like.", "Yoqtirmaydigan ikki narsangizni ayting.", "I don't like coffee. I don't like cold weather."),
        speak("Say what your friend doesn't eat.", "Doʻstingiz nimani yemasligini ayting.", "My friend doesn't eat …"),
        speak("Say what you don't do on Sunday.", "Yakshanba kuni nima qilmasligingizni ayting.", "I don't work on Sunday."),
      ],
    },
  }),

  // ── A1-22 Present Simple: yes / no questions
  "A1-22": lesson({
    intro: "Do you…? Does she…? — savol uchun do / does gap boshiga chiqadi.",
    rules: [
      {
        title: "Do / Does + ega + feʼl",
        titleEn: "Do you like tea?",
        text: "Savol: [Do] + I / you / we / they + feʼl? [Does] + he / she / it + feʼl (-s siz)? Oʻzbekchadagi «-mi» oʻrniga.",
        formula: formula("key:Do / Does", "Ega", "feʼl", "slot:…?"),
        examples: [ex("[Do] you like tea?", "Choy yoqadimi?"), ex("[Does] she work here?", "U shu yerda ishlaydimi?"), ex("[Do] you have a brother? — Yes, I do.", "Akangiz bormi? — Ha.")],
        warn: "✗ Does she works? → ✓ [Does] she work?",
      },
      {
        title: "Qisqa javob",
        titleEn: "Yes, I do. / No, she doesn't.",
        text: "Javobda feʼl takrorlanmaydi: Yes, I [do]. / No, I [don't]. Yes, she [does]. / No, she [doesn't].",
        warn: "✗ Yes, I like. → ✓ Yes, I [do].",
      },
      {
        title: "to be bilan — do yoʻq",
        titleEn: "Are you…? / Do you…?",
        text: "to be savoli: Are you tired? Boshqa feʼl: Do you work? Ikkalasini aralashtirmang.",
        warn: "✗ Do you are tired? → ✓ Are you tired?",
      },
    ],
    examples: [
      group("do", "Do", [ex("[Do] you speak English? — Yes, I do.", "Inglizcha gapirasizmi? — Ha."), ex("[Do] they live here? — No, they don't.", "Ular shu yerda yashaydimi? — Yoʻq.")]),
      group("does", "Does", [ex("[Does] Malika go to school? — Yes, she does.", "Malika maktabga boradimi? — Ha."), ex("[Does] your father work on Sunday? — No, he doesn't.", "Dadangiz yakshanba kuni ishlaydimi? — Yoʻq.")]),
    ],
    quiz: [
      q("___ you speak English?", "Inglizcha gapirasizmi?", ["Are", "Does", "Do"], 2, "you bilan Do."),
      q("___ Malika go to school?", "Malika maktabga boradimi?", ["Do", "Does", "Is"], 1, "she bilan Does."),
      q("Does she ___ here?", "U shu yerda ishlaydimi?", ["works", "work", "working"], 1, "Does + oddiy feʼl."),
      q("Do you like tea? — Yes, I ___.", "Ha.", ["like", "do", "am"], 1, "Yes, I do."),
      q("Does he drive? — No, he ___.", "Yoʻq.", ["don't", "doesn't", "isn't"], 1, "No, he doesn't."),
      q("___ you tired?", "Charchadingizmi?", ["Do", "Are", "Does"], 1, "to be: Are you…?"),
      q("___ your parents live in Bukhara?", "Ota-onangiz Buxoroda yashaydimi?", ["Does", "Do", "Are"], 1, "parents = they: Do."),
      q("Qaysi gapda xato bor?", undefined, ["Do you like music?", "Does she works here?", "Does it rain a lot?"], 1, "Does she work."),
    ],
    practice: {
      translate: [tr("Inglizcha gapirasizmi?", "Do you speak English?"), tr("U (ayol) shu yerda ishlaydimi?", "Does she work here?"), tr("Ota-onangiz Buxoroda yashaydimi?", "Do your parents live in Bukhara?"), tr("Choy yoqadimi? — Ha.", "Do you like tea? — Yes, I do.")],
      fix: [
        fix("Does she works here?", "Does she work here?", "Does + oddiy feʼl."),
        fix("Do he like tea?", "Does he like tea?", "he bilan does."),
        fix("Do you like tea? — Yes, I like.", "Do you like tea? — Yes, I do.", "Qisqa javob: I do."),
        fix("Do you are tired?", "Are you tired?", "to be bilan do yoʻq."),
      ],
      order: [order("Do you speak English?"), order("Does she work here?"), order("Do they live in Bukhara?")],
      speaking: [
        speak("Do you like tea?", "Choy yoqadimi?", "Yes, I do. / No, I don't."),
        speak("Does your mother work?", "Onangiz ishlaydimi?", "Yes, she does. / No, she doesn't."),
        speak("Do you get up early?", "Erta turasizmi?", "Yes, I do. I get up at six. / No, I don't."),
      ],
    },
  }),

  // ── A1-23 Wh-questions and word order
  "A1-23": lesson({
    intro: "Where, what, when, who, how… — savol soʻzi gap boshida, keyin do / does yoki am / is / are.",
    rules: [
      {
        title: "Savol soʻzlari",
        titleEn: "what, where, when, who, how",
        text: "what — nima, where — qayerda, when — qachon, who — kim, why — nega, how — qanday, how old — necha yoshda, how many — nechta.",
        table: {
          head: ["Soʻz", "Oʻzbekcha"],
          rows: [
            ["what", "nima"],
            ["where", "qayerda / qayerga"],
            ["when", "qachon"],
            ["who", "kim"],
            ["why", "nega"],
            ["how", "qanday"],
          ],
          enCols: [0],
        },
      },
      {
        title: "Tartib",
        titleEn: "Where do you live?",
        text: "Savol soʻzi + do / does + ega + feʼl: [Where] do you live? [What] does she do? to be bilan: savol soʻzi + am / is / are + ega: [Where] is your bag?",
        formula: formula("key:Savol soʻzi", "do / does", "Ega", "feʼl", "slot:?"),
        warn: "✗ Where you live? → ✓ [Where] do you live? ✗ What she does? → ✓ [What] does she do?",
        tip: "Egani soʻrasangiz do / does kerak emas: [Who] lives here? (✗ Who does live here?)",
      },
    ],
    examples: [
      group("do", "do / does bilan", [ex("[Where] do you live?", "Qayerda yashaysiz?"), ex("[What] does your father do?", "Dadangiz nima ish qiladi?"), ex("[When] do you get up?", "Qachon turasiz?")]),
      group("be", "to be bilan", [ex("[What] is your name?", "Ismingiz nima?"), ex("[How old] are you?", "Necha yoshdasiz?"), ex("[Where] is the bank?", "Bank qayerda?")]),
    ],
    quiz: [
      q("Qaysi savol toʻgʻri?", "Qayerda yashaysiz?", ["Where you live?", "Where do you live?", "Where you do live?"], 1, "Savol soʻzi + do + ega + feʼl."),
      q("___ old are you?", "Necha yoshdasiz?", ["What", "How", "Who"], 1, "Yosh: How old."),
      q("What ___ your father do?", "Dadangiz nima ish qiladi?", ["do", "does", "is"], 1, "father = he: does."),
      q("___ is your name?", "Ismingiz nima?", ["What", "Where", "Who"], 0, "Nima: what."),
      q("Where ___ the bank?", "Bank qayerda?", ["does", "is", "do"], 1, "to be: is."),
      q("___ do you get up?", "Qachon turasiz?", ["When", "Who", "What"], 0, "Qachon: when."),
      q("Qaysi savol toʻgʻri?", "U nima ish qiladi?", ["What does she do?", "What she does?", "What do she do?"], 0, "does + ega + do."),
      q("___ is that man?", "Anavi odam kim?", ["What", "Who", "Where"], 1, "Kim: who."),
    ],
    practice: {
      translate: [tr("Qayerda yashaysiz?", "Where do you live?"), tr("Ismingiz nima?", "What is your name?", "What's your name?"), tr("Dadangiz nima ish qiladi?", "What does your father do?"), tr("Necha yoshdasiz?", "How old are you?")],
      fix: [
        fix("Where you live?", "Where do you live?", "do kerak."),
        fix("What she does?", "What does she do?", "does + ega + do."),
        fix("Where does the bank?", "Where is the bank?", "to be: is."),
        fix("How many years you have?", "How old are you?", "Yosh: How old are you."),
      ],
      order: [order("Where do you live?"), order("What does your father do?"), order("How old are you?")],
      speaking: [
        speak("Where do you live?", "Qayerda yashaysiz?", "I live in …"),
        speak("What do you do?", "Nima ish qilasiz?", "I am a student. / I work in …"),
        speak("When do you get up?", "Qachon turasiz?", "I get up at …"),
      ],
    },
  }),

  // ── A1-24 Object pronouns
  "A1-24": lesson({
    intro: "me, him, her, us, them — feʼldan keyin keladigan olmoshlar («meni, unga»).",
    rules: [
      {
        title: "Ega yoki toʻldiruvchi?",
        titleEn: "I → me, he → him",
        text: "Feʼldan oldin (bajaruvchi) — I, he, she, we, they. Feʼldan keyin (kimni? kimga?) — [me], [him], [her], [us], [them]. Oʻzbekchada buni «-ni, -ga» beradi.",
        table: {
          head: ["Ega", "Toʻldiruvchi", "Oʻzbekcha"],
          rows: [
            ["I", "me", "meni / menga"],
            ["you", "you", "sizni / sizga"],
            ["he", "him", "uni / unga (erkak)"],
            ["she", "her", "uni / unga (ayol)"],
            ["it", "it", "uni / unga (narsa)"],
            ["we", "us", "bizni / bizga"],
            ["they", "them", "ularni / ularga"],
          ],
          enCols: [0, 1],
        },
        warn: "✗ She loves he. → ✓ She loves [him].",
      },
      {
        title: "Predlogdan keyin ham",
        titleEn: "for me, with us",
        text: "for, with, to, at dan keyin ham: This is for [you]. Come with [us]. Look at [them].",
        warn: "✗ This is for she. → ✓ This is for [her].",
      },
    ],
    examples: [
      group("v", "Feʼldan keyin", [ex("I know [him].", "Men uni bilaman."), ex("Please call [me].", "Iltimos, menga qoʻngʻiroq qiling."), ex("We help [them].", "Biz ularga yordam beramiz.")]),
      group("p", "Predlogdan keyin", [ex("This gift is for [her].", "Bu sovgʻa u uchun."), ex("Come with [us].", "Biz bilan yuring."), ex("Look at [it]!", "Unga qarang!")]),
    ],
    quiz: [
      q("I know Aziz. I like ___.", "Uni yoqtiraman.", ["he", "him", "his"], 1, "Feʼldan keyin him."),
      q("Malika is nice. We often help ___.", "Biz unga tez-tez yordam beramiz.", ["she", "her", "hers"], 1, "Feʼldan keyin her."),
      q("Please call ___.", "Iltimos, menga qoʻngʻiroq qiling.", ["I", "my", "me"], 2, "Feʼldan keyin me."),
      q("My parents live in Bukhara. I visit ___ every month.", "Ularni har oy koʻrgani boraman.", ["they", "them", "their"], 1, "they → them."),
      q("This book is for ___.", "Bu kitob siz uchun.", ["you", "your", "yours"], 0, "Predlogdan keyin you."),
      q("Qaysi gap toʻgʻri?", "U bizni biladi.", ["He knows we.", "He knows us.", "He knows our."], 1, "we → us."),
      q("Where is the cat? I can't see ___.", "Mushuk qayerda? Uni koʻrmayapman.", ["it", "its", "him"], 0, "Hayvon / narsa: it."),
      q("Qaysi gapda xato bor?", undefined, ["Look at them.", "Come with me.", "This is for she."], 2, "Predlogdan keyin her."),
    ],
    practice: {
      translate: [tr("Men uni (erkak) bilaman.", "I know him."), tr("Iltimos, menga qoʻngʻiroq qiling.", "Please call me.", "Call me, please."), tr("Bu kitob siz uchun.", "This book is for you."), tr("Biz ularga yordam beramiz.", "We help them.")],
      fix: [
        fix("She loves he.", "She loves him.", "Feʼldan keyin him."),
        fix("Call I, please.", "Call me, please.", "Feʼldan keyin me."),
        fix("This gift is for she.", "This gift is for her.", "Predlogdan keyin her."),
        fix("Come with we.", "Come with us.", "we → us."),
      ],
      order: [order("I know him."), order("This book is for you."), order("We help them.")],
      speaking: [
        speak("Do you know your neighbours?", "Qoʻshnilaringizni bilasizmi?", "Yes, I know them well. / No, I don't know them."),
        speak("Who helps you with English?", "Ingliz tilida sizga kim yordam beradi?", "My teacher helps me."),
        speak("Do you often call your mother?", "Onangizga tez-tez qoʻngʻiroq qilasizmi?", "Yes, I call her every day."),
      ],
    },
  }),

  // ── A1-25 And / but / or
  "A1-25": lesson({
    intro: "and — va, but — lekin, or — yoki. Ikki soʻz yoki ikki gapni bogʻlaydi.",
    rules: [
      {
        title: "and — va",
        titleEn: "tea and coffee",
        text: "Qoʻshish: I like tea [and] coffee. I have got a brother [and] a sister.",
      },
      {
        title: "but — lekin",
        titleEn: "I like tea, but I don't like coffee.",
        text: "Qarama-qarshi fikr: I like tea, [but] I don't like coffee. Odatda oldidan vergul qoʻyiladi.",
        warn: "✗ I like tea and I don't like coffee. (maʼno qarama-qarshi) → ✓ …, [but] I don't like coffee.",
      },
      {
        title: "or — yoki",
        titleEn: "Tea or coffee?",
        text: "Tanlov: Tea [or] coffee? Inkor gapda ham or: I don't drink tea [or] coffee.",
      },
    ],
    examples: [
      group("and", "and", [ex("I have got a cat [and] a dog.", "Mening mushugim va itim bor."), ex("Aziz [and] Malika are students.", "Aziz va Malika talaba.")]),
      group("but", "but", [ex("My house is small, [but] it is nice.", "Uyim kichik, lekin yoqimli."), ex("He can swim, [but] he can't drive.", "U suza oladi, lekin mashina hayday olmaydi.")]),
      group("or", "or", [ex("Do you want tea [or] coffee?", "Choy xohlaysizmi yoki qahva?"), ex("Is it hot [or] cold?", "Issiqmi yoki sovuq?")]),
    ],
    quiz: [
      q("I have got a brother ___ a sister.", "Akam va singlim bor.", ["but", "and", "or"], 1, "Qoʻshish: and."),
      q("I like apples, ___ I don't like bananas.", "Olmani yaxshi koʻraman, lekin bananni yoqtirmayman.", ["but", "or", "and"], 0, "Qarama-qarshi: but."),
      q("Tea ___ coffee?", "Choymi yoki qahva?", ["and", "but", "or"], 2, "Tanlov: or."),
      q("Aziz ___ Malika are friends.", "Aziz va Malika doʻst.", ["or", "and", "but"], 1, "and."),
      q("He is rich, ___ he isn't happy.", "U boy, lekin baxtli emas.", ["and", "or", "but"], 2, "Qarama-qarshi: but."),
      q("Is your bag black ___ red?", "Sumkangiz qorami yoki qizil?", ["or", "and", "but"], 0, "Tanlov: or."),
      q("I don't drink tea ___ coffee.", "Men choy ham, qahva ham ichmayman.", ["and", "or", "but"], 1, "Inkorda or."),
      q("Qaysi gap toʻgʻri?", "U suza oladi, lekin hayday olmaydi.", ["He can swim and he can't drive.", "He can swim, but he can't drive.", "He can swim or he can't drive."], 1, "Qarama-qarshi: but."),
    ],
    practice: {
      translate: [tr("Mening akam va singlim bor.", "I have got a brother and a sister.", "I have a brother and a sister."), tr("Choyni yaxshi koʻraman, lekin qahvani yoqtirmayman.", "I like tea, but I don't like coffee.", "I like tea but I don't like coffee."), tr("Choymi yoki qahva?", "Tea or coffee?"), tr("Aziz va Malika talaba.", "Aziz and Malika are students.")],
      fix: [
        fix("I like tea, and I don't like coffee.", "I like tea, but I don't like coffee.", "Qarama-qarshi: but."),
        fix("Tea and coffee? (tanlov)", "Tea or coffee?", "Tanlov: or."),
        fix("Is your bag black and red? (tanlov)", "Is your bag black or red?", "Tanlov: or."),
        fix("I don't drink tea and coffee.", "I don't drink tea or coffee.", "Inkorda or."),
      ],
      order: [order("I like tea and coffee."), order("Tea or coffee?"), order("He can swim, but he can't drive.")],
      speaking: [
        speak("Do you like tea or coffee?", "Choy yoqadimi yoki qahva?", "I like tea, but I don't like coffee."),
        speak("Have you got brothers and sisters?", "Aka-uka va opa-singillaringiz bormi?", "I have got a brother and a sister."),
        speak("Say what you can do and what you can't do.", "Nima qila olishingiz va nima qila olmasligingizni ayting.", "I can swim, but I can't drive."),
      ],
    },
  }),
};
