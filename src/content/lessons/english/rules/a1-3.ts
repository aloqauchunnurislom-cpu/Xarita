import { ex, formula } from "../../build.ts";
import type { LessonRule } from "../../types.ts";

/** Rules of A1 stations on line 2, first half: A1-37, A1-16 … A1-24, A1-36. Sources and level rules: see ./a1-1.ts. */
export const a1Rules3: Record<string, LessonRule[]> = {
  // ── A1-37 Would like
  "A1-37": [
    {
      title: "Istardim — muloyim soʻrov",
      titleEn: "I'd like a tea, please.",
      text:
        "Doʻkonda yoki kafeda «Menga choy bering» deyish oʻzbekchada ham biroz keskin eshitiladi, shuning uchun «Bir piyola choy istardim» deymiz. Ingliz tilida bu nazokatni [would like] beradi: I [would like] a cup of tea. Jonli nutqda u qisqarib [I'd like] boʻladi.\n" +
        "would like hamma ega bilan bir xil: I'd like, she'd like, they'd like — -s qoʻshilmaydi. Oxiriga qoʻshilgan please esa gapni yanada iliq qiladi.",
      formula: formula("Ega", "key:'d like / would like", "slot:a / an + ot", "please"),
      examples: [ex("I['d like] a sandwich, please.", "Bitta sendvich istardim."), ex("We['d like] a big pizza.", "Biz bitta katta pitsa istardik."), ex("She['d like] an ice cream.", "U muzqaymoq istardi.")],
      warn: "✗ I want a tea. (qoʻpolroq) → ✓ I['d like] a tea, please. ✗ She'd likes → ✓ She['d like].",
    },
    {
      title: "Taklif qilish",
      titleEn: "Would you like…?",
      text:
        "Mehmonga biror narsa taklif qilganda inglizlar [Would you like…?] deydi: Would you like a cup of tea? — «Bir piyola choy ichasizmi?». Savolda would egadan oldinga chiqadi.\n" +
        "Javob ham odob bilan beriladi: rozi boʻlsangiz — Yes, please. Rad etsangiz — No, thank you. «No, I wouldn't» deyish qoʻpol eshitiladi.",
      table: {
        head: ["Taklif", "Ha", "Yoʻq"],
        rows: [
          ["Would you like a coffee?", "Yes, please.", "No, thank you."],
          ["What would you like?", "I'd like a tea, please.", "—"],
        ],
        enCols: [0, 1, 2],
      },
    },
    {
      title: "like va 'd like — ikki xil dunyo",
      titleEn: "I like tea ≠ I'd like a tea",
      text:
        "Bu ikki ibora bir-biriga oʻxshaydi, lekin maʼnosi boshqa. I like tea — «Choyni yoqtiraman», umuman, har doim. I['d like] a tea — «Hozir bitta choy istardim», aynan shu daqiqada.\n" +
        "Shuning uchun taklif qilganda Do you like…? emas, [Would you like…?] deymiz.",
      warn: "✗ Do you like a cup of tea? (taklif sifatida) → ✓ [Would you like] a cup of tea?",
      tip: "Keyinroq feʼl bilan ham ishlatamiz: I'd like to go home — «Uyga ketgim keladi».",
    },
  ],

  // ── A1-16 Some / any
  "A1-16": [
    {
      title: "some — «bir oz, bir nechta»",
      titleEn: "some apples, some water",
      text:
        "Oʻzbek tilida «Stolda olma bor» deganimizda nechtaligini aytmaymiz. Ingliz tilida bunday noaniq miqdorni [some] bildiradi: There are [some] apples on the table. — «Stolda bir nechta olma bor». Sanalmaydigan narsalar bilan u «bir oz» degani: There is [some] water.\n" +
        "some tasdiq gaplarda, koʻplikdagi yoki sanalmaydigan otlar bilan ishlatiladi. Birlikdagi sanaladigan ot bilan esa a / an keladi.",
      formula: formula("key:some", "slot:koʻplik ot / sanalmaydigan ot"),
      examples: [ex("There are [some] apples.", "Bir nechta olma bor."), ex("There is [some] milk.", "Bir oz sut bor."), ex("I have got [some] books.", "Menda bir nechta kitob bor.")],
      warn: "✗ some apple → ✓ [some] apples / an apple.",
    },
    {
      title: "any — inkor va savolda",
      titleEn: "Is there any milk?",
      text:
        "Gap inkor yoki savolga aylanganda some odatda [any] ga almashadi: There isn't [any] milk. — «Sut (umuman) yoʻq». [Are there any] eggs? — «Tuxum bormi?».\n" +
        "Inkordagi any oʻzbekchadagi «hech» soʻziga yaqin: «hech qanday sut yoʻq».",
      table: {
        head: ["Gap turi", "Soʻz", "Misol"],
        rows: [
          ["Tasdiq", "some", "There is some bread."],
          ["Inkor", "any", "There isn't any bread."],
          ["Savol", "any", "Is there any bread?"],
        ],
        enCols: [1, 2],
      },
      warn: "✗ There aren't some eggs. → ✓ There aren't [any] eggs.",
    },
    {
      title: "Taklif va iltimosda — some",
      titleEn: "Would you like some tea?",
      text:
        "Savol boʻlsa ham, biror narsa taklif qilganda yoki soʻraganda some qoladi. Chunki biz «yoʻqmi?» deb emas, «bersam / bersangiz» deb soʻrayapmiz va javob «ha» boʻlishini kutyapmiz.",
      examples: [ex("Would you like [some] tea?", "Choy ichasizmi?"), ex("Can I have [some] water, please?", "Biroz suv bera olasizmi?")],
    },
  ],

  // ── A1-17 Much / many / a lot of
  "A1-17": [
    {
      title: "many — sanaladigan narsalar",
      titleEn: "How many apples?",
      text:
        "Oʻzbek tilidagi bitta «koʻp» soʻzi ingliz tilida uchga boʻlinadi. Birinchisi — [many]: u sanaladigan, koʻplikdagi otlar bilan ishlatiladi. «Nechta?» degan savol ham shu soʻz bilan yasaladi: [How many] apples are there?\n" +
        "many koʻproq savol va inkor gaplarda keladi: There aren't [many] people here.",
      examples: [ex("[How many] books are there?", "Nechta kitob bor?"), ex("There aren't [many] cars.", "Mashinalar koʻp emas."), ex("[How many] brothers have you got?", "Nechta akangiz bor?")],
    },
    {
      title: "much — sanalmaydigan narsalar",
      titleEn: "How much water?",
      text:
        "Ikkinchisi — [much]: u sanalmaydigan otlar bilan yuradi — suv, pul, vaqt, non. «Qancha?» degan savol: [How much] water is there? Inkorda: There isn't [much] money.\n" +
        "Tasdiq gapda much kam ishlatiladi — u yerda uchinchi soʻz yordamga keladi.",
      examples: [ex("[How much] milk is there?", "Qancha sut bor?"), ex("There isn't [much] bread.", "Non koʻp emas."), ex("We haven't got [much] time.", "Vaqtimiz koʻp emas.")],
    },
    {
      title: "a lot of — ikkalasi bilan",
      titleEn: "a lot of people, a lot of water",
      text:
        "Uchinchisi — [a lot of]. U eng koʻp qirrali: sanaladigan va sanalmaydigan otlar bilan ham ishlayveradi va ayniqsa tasdiq gaplarda yaxshi eshitiladi: There are [a lot of] people. There is [a lot of] water.",
      table: {
        head: ["", "Sanaladigan (apples)", "Sanalmaydigan (water)"],
        rows: [
          ["Savol", "How many apples?", "How much water?"],
          ["Inkor", "not many apples", "not much water"],
          ["Tasdiq", "a lot of apples", "a lot of water"],
        ],
        enCols: [1, 2],
      },
      warn: "✗ many water, ✗ much apples → ✓ [a lot of] water, [many] apples.",
    },
    {
      title: "Narx soʻrash",
      titleEn: "How much is it?",
      text:
        "Doʻkonda narx soʻrash ham much bilan: [How much is] this bag? — «Bu sumka qancha turadi?». Bir nechta narsa uchun: [How much are] these apples?\n" +
        "Javobda narx it yoki they bilan aytiladi: It's 50,000 soʻm. They're 20,000 soʻm.",
      examples: [ex("[How much is] this book?", "Bu kitob necha pul?"), ex("[How much are] the apples?", "Olmalar necha pul?")],
    },
  ],

  // ── A1-18 Present Simple: affirmative
  "A1-18": [
    {
      title: "Odat va doimiy haqiqatlar",
      titleEn: "I live in Tashkent.",
      text:
        "Present Simple — hayotimizning odatiy, takrorlanib turadigan manzarasi: har kuni nima qilamiz, qayerda yashaymiz, nimani yoqtiramiz. Oʻzbek tilidagi «-aman, -asan, -adi» qoʻshimchali hozirgi zamon aynan shunga mos keladi: «Men Toshkentda yashayman» — I [live] in Tashkent.\n" +
        "Bu zamon hozir, shu daqiqada boʻlayotgan ishni emas, umuman, doimo boʻladigan ishni aytadi.",
      examples: [ex("I [work] in a bank.", "Men bankda ishlayman."), ex("We [drink] tea every day.", "Biz har kuni choy ichamiz."), ex("They [live] in Samarkand.", "Ular Samarqandda yashaydi.")],
    },
    {
      title: "Yasalishi — feʼlning oʻzi",
      titleEn: "I / you / we / they + verb",
      text:
        "I, you, we, they bilan feʼl hech oʻzgarmaydi — lugʻatdagi shakli qanday boʻlsa, shunday turadi: I [work], you [work], we [work], they [work].\n" +
        "Oʻzbek oʻquvchilarining eng koʻp uchraydigan xatosi — feʼl oldiga am / is / are qoʻshib yuborish: «I am live». Oʻzbekchadagi «-man» qoʻshimchasi am kerakdek tuyuladi. Lekin to be faqat feʼl yoʻq gapda kerak edi; bu yerda esa feʼl bor — u oʻzi yetarli.",
      formula: formula("I / you / we / they", "key:feʼl", "slot:…"),
      warn: "✗ I am live in Tashkent. ✗ They are work here. → ✓ I [live] in Tashkent. They [work] here.",
    },
    {
      title: "Soʻz tartibi va vaqt soʻzlari",
      titleEn: "I drink tea every morning.",
      text:
        "Oʻzbek gapida feʼl oxirida turadi: «Men har kuni ertalab choy ichaman». Ingliz gapida esa feʼl egadan keyin darhol keladi, qolgan hamma narsa uning ortidan saflanadi: kim — nima qiladi — nimani — qayerda — qachon.\n" +
        "Vaqt soʻzlari (every day, every morning, at the weekend) odatda gap oxirida turadi.",
      formula: formula("Ega", "key:feʼl", "nimani?", "slot:qayerda?", "slot:qachon?"),
      examples: [ex("I [drink] tea every morning.", "Men har kuni ertalab choy ichaman."), ex("We [play] football at the weekend.", "Biz dam olish kunlari futbol oʻynaymiz.")],
      warn: "✗ I every day tea drink. → ✓ I [drink] tea every day.",
    },
    {
      title: "Kundalik feʼllar",
      titleEn: "live, work, study…",
      text: "Present Simple bilan eng koʻp aytiladigan feʼllarni yodda tuting — ular kundalik hayotimizning soʻzlari.",
      table: {
        head: ["Feʼl", "Misol", "Oʻzbekcha"],
        rows: [
          ["live", "I live in Bukhara.", "yashamoq"],
          ["work", "We work in a school.", "ishlamoq"],
          ["study", "They study English.", "oʻqimoq, oʻrganmoq"],
          ["speak", "I speak Uzbek.", "gapirmoq"],
          ["like", "You like tea.", "yoqtirmoq"],
          ["get up", "I get up at seven.", "turmoq (uyqudan)"],
          ["have", "We have breakfast at eight.", "(nonushta) qilmoq"],
          ["go", "They go to school.", "bormoq"],
        ],
        enCols: [0, 1],
      },
    },
  ],

  // ── A1-19 he / she / it + -s
  "A1-19": [
    {
      title: "Uchinchi shaxsning belgisi",
      titleEn: "She works in a bank.",
      text:
        "Present Simple da feʼl faqat bir joyda oʻzgaradi — ega he, she yoki it boʻlganda. Shunda feʼlga [-s] qoʻshiladi: I work — she [works], we live — he [lives].\n" +
        "Oʻzbek tilida ham «u» uchun alohida shakl bor: «ishlay-di». Ingliz tilidagi -s xuddi shu «-di»ning vazifasini bajaradi. Bitta odamning ismi yoki bitta narsa ham he / she / it hisoblanadi: My father [works]. Malika [likes] tea. The shop [opens] at nine.",
      formula: formula("he / she / it", "key:feʼl + s", "slot:…"),
      examples: [ex("He [works] in a hospital.", "U kasalxonada ishlaydi."), ex("My mother [likes] tea.", "Onam choyni yaxshi koʻradi."), ex("The shop [opens] at nine.", "Doʻkon soat toʻqqizda ochiladi.")],
      warn: "✗ She work here. ✗ My father live in Tashkent. → ✓ She [works] here. My father [lives] in Tashkent.",
    },
    {
      title: "-es: qoʻshimcha boʻgʻin",
      titleEn: "watches, goes, does",
      text:
        "Koʻplikdagi otlarda boʻlgani kabi, feʼl s, ss, sh, ch, x yoki o bilan tugasa, [-es] qoʻshiladi: watch — watches, wash — washes, finish — finishes, go — [goes], do — [does].",
      examples: [ex("She [watches] TV.", "U televizor koʻradi."), ex("He [goes] to school.", "U maktabga boradi."), ex("My brother [finishes] work at six.", "Akam ishni oltida tugatadi.")],
    },
    {
      title: "y ning oʻzgarishi va has",
      titleEn: "study — studies, have — has",
      text:
        "Feʼl undosh + y bilan tugasa, y → [-ies]: study — studies, fly — flies. Unli + y boʻlsa, faqat -s: play — plays, buy — buys.\n" +
        "have feʼli esa oʻz yoʻlidan yuradi: he / she / it bilan u [has] boʻladi.",
      table: {
        head: ["Qoida", "he / she / it", "Misol"],
        rows: [
          ["oddiy", "works, lives, reads", "She reads a lot."],
          ["s, sh, ch, x, o", "watches, goes, does", "He goes home."],
          ["undosh + y", "studies, flies", "She studies English."],
          ["unli + y", "plays, buys", "He plays chess."],
          ["have", "has", "She has a sister."],
        ],
        enCols: [1, 2],
      },
      tip: "-s uch xil eshitiladi: /s/ — works, /z/ — plays, /iz/ — watches.",
    },
  ],

  // ── A1-20 Adverbs of frequency
  "A1-20": [
    {
      title: "Qanchalik tez-tez?",
      titleEn: "always, usually, often, sometimes, never",
      text:
        "Odatlarimiz haqida gapirganda ularning qanchalik tez-tez takrorlanishini ham aytamiz. Bu soʻzlarni bir zinapoyadek tasavvur qiling: eng yuqorida — har doim, eng pastda — hech qachon.",
      table: {
        head: ["Qanchalik", "Soʻz", "Oʻzbekcha"],
        rows: [
          ["100%", "always", "doim, har doim"],
          ["≈ 80%", "usually", "odatda"],
          ["≈ 60%", "often", "tez-tez, koʻpincha"],
          ["≈ 30%", "sometimes", "baʼzan"],
          ["0%", "never", "hech qachon"],
        ],
        enCols: [1],
      },
    },
    {
      title: "Feʼldan oldin",
      titleEn: "She always gets up at seven.",
      text:
        "Bu soʻzlarning oʻrni oʻzbek tilidagi bilan bir xil: ega va feʼl orasida. «U doim yettida turadi» — She [always] gets up at seven.\n" +
        "he / she / it bilan feʼlning -s ini unutmang — always uni olib ketmaydi.",
      formula: formula("Ega", "key:always / often…", "feʼl"),
      examples: [ex("I [usually] walk to school.", "Men odatda maktabga piyoda boraman."), ex("She [often] reads books.", "U tez-tez kitob oʻqiydi."), ex("We [sometimes] play chess.", "Biz baʼzan shaxmat oʻynaymiz.")],
      warn: "✗ I go always to school. ✗ Always I go… → ✓ I [always] go to school.",
    },
    {
      title: "to be dan keyin",
      titleEn: "He is always late.",
      text:
        "to be (am / is / are) bilan tartib oʻzgaradi: bu soʻzlar endi to be dan keyin turadi. He is [always] late. The bus is [often] full.\n" +
        "Eslab qolish oson: oddiy feʼldan — oldin, to be dan — keyin.",
      examples: [ex("He is [always] late.", "U doim kechikadi."), ex("I am [never] tired in the morning.", "Ertalab hech qachon charchamayman.")],
      warn: "✗ He always is late. → ✓ He is [always] late.",
    },
    {
      title: "never — oʻzi inkor",
      titleEn: "I never drink coffee.",
      text:
        "Oʻzbek tilida «Men hech qachon qahva ichmayman» deymiz — gapda ikkita inkor bor: «hech qachon» va «-ma». Ingliz tili bitta inkor bilan kifoyalanadi: [never] ning oʻzi yetarli, feʼl tasdiq shaklda qoladi: I [never] drink coffee.",
      warn: "✗ I don't never drink coffee. → ✓ I [never] drink coffee.",
      tip: "every day, every week kabi iboralar gap oxirida turadi: I drink tea every day.",
    },
  ],

  // ── A1-21 Present Simple: negative
  "A1-21": [
    {
      title: "don't + feʼl",
      titleEn: "I don't like fish.",
      text:
        "Oʻzbek tilida inkorni feʼlning ichiga kiradigan «-ma-» yasaydi: ishla-ma-yman. Ingliz tilida esa feʼlning oʻzi oʻzgarmaydi — uning oldiga yordamchi [do] keladi va not ni oʻziga oladi: do not → [don't].\n" +
        "I, you, we, they bilan: I [don't] like fish. They [don't] work on Sunday.",
      formula: formula("I / you / we / they", "key:don't", "feʼl"),
      examples: [ex("I [don't] like fish.", "Men baliqni yoqtirmayman."), ex("We [don't] live here.", "Biz bu yerda yashamaymiz."), ex("They [don't] speak English.", "Ular inglizcha gapirmaydi.")],
      warn: "✗ I not like fish. ✗ I no like fish. → ✓ I [don't] like fish.",
    },
    {
      title: "doesn't — -s ni oʻzi oladi",
      titleEn: "She doesn't work.",
      text:
        "he, she, it bilan yordamchi feʼl [does] boʻladi: does not → [doesn't]. Bu yerda bitta muhim sir bor: uchinchi shaxsning -s belgisi endi doesn't ga oʻtib ketadi, asosiy feʼl esa sodda shaklga qaytadi. She works → She [doesn't] work.\n" +
        "-s gapda ikki marta kelmaydi: yo feʼlda (works), yo yordamchida (doesn't work).",
      formula: formula("he / she / it", "key:doesn't", "feʼl"),
      examples: [ex("She [doesn't] work on Monday.", "U dushanba kuni ishlamaydi."), ex("My brother [doesn't] drink tea.", "Akam choy ichmaydi.")],
      warn: "✗ She doesn't works. ✗ He don't like… → ✓ She [doesn't] work. He [doesn't] like…",
    },
    {
      title: "to be bilan do kerak emas",
      titleEn: "I'm not tired. — I don't work.",
      text:
        "do faqat oddiy feʼllarning yordamchisi. Gapda am / is / are boʻlsa, inkor oʻzimizga tanish yoʻl bilan — not qoʻshib yasaladi: I am not tired. She isn't at home.",
      table: {
        head: ["Gap", "Inkor", "Nima uchun"],
        rows: [
          ["I am a student.", "I'm not a student.", "to be — do kerak emas"],
          ["I work here.", "I don't work here.", "oddiy feʼl — don't"],
          ["She is happy.", "She isn't happy.", "to be"],
          ["She lives here.", "She doesn't live here.", "oddiy feʼl — doesn't"],
        ],
        enCols: [0, 1],
      },
      warn: "✗ I don't tired. ✗ She doesn't happy. → ✓ I'm [not] tired. She [isn't] happy.",
    },
  ],

  // ── A1-22 Present Simple: yes / no questions
  "A1-22": [
    {
      title: "Do / Does + ega + feʼl",
      titleEn: "Do you live here?",
      text:
        "Oʻzbek tilida savolni «-mi» yasaydi: «Shu yerda yashaysizmi?». Ingliz tilida esa savolning boshiga yordamchi [Do] chiqib oladi: [Do] you live here? he / she / it bilan esa [Does]: [Does] she work here?\n" +
        "Inkordagi kabi, Does bilan asosiy feʼl -s ni yoʻqotadi: Does she work — «works» emas.",
      formula: formula("key:Do / Does", "Ega", "feʼl", "slot:…?"),
      examples: [ex("[Do] you speak English?", "Inglizcha gapirasizmi?"), ex("[Does] he like football?", "U futbolni yoqtiradimi?"), ex("[Do] your parents live here?", "Ota-onangiz shu yerda yashaydimi?")],
      warn: "✗ You live here? ✗ Does she works? → ✓ [Do] you live here? [Does] she work?",
    },
    {
      title: "Qisqa javob",
      titleEn: "Yes, I do. / No, she doesn't.",
      text:
        "Inglizlar savolga bir soʻz bilan emas, ega va yordamchi feʼl bilan javob beradi: Yes, I [do]. / No, I [don't]. Yes, she [does]. / No, she [doesn't]. Asosiy feʼl takrorlanmaydi.",
      table: {
        head: ["Savol", "Ha", "Yoʻq"],
        rows: [
          ["Do you like tea?", "Yes, I do.", "No, I don't."],
          ["Does she work here?", "Yes, she does.", "No, she doesn't."],
          ["Do they live here?", "Yes, they do.", "No, they don't."],
        ],
        enCols: [0, 1, 2],
      },
      warn: "✗ Yes, I like. ✗ Yes, I do like. → ✓ Yes, I [do].",
    },
    {
      title: "to be bilan — do yoʻq",
      titleEn: "Are you…? — Do you…?",
      text:
        "Gapda am / is / are boʻlsa, ular oʻzlari oldinga chiqadi, do chaqirilmaydi: [Are] you a student? Oddiy feʼl boʻlsa — [Do] you study?",
      table: {
        head: ["Gap", "Savol"],
        rows: [
          ["You are a student.", "Are you a student?"],
          ["You study English.", "Do you study English?"],
          ["She is at home.", "Is she at home?"],
          ["She lives at home.", "Does she live at home?"],
        ],
        enCols: [0, 1],
      },
      warn: "✗ Do you are a student? → ✓ [Are] you a student?",
    },
  ],

  // ── A1-23 Wh-questions
  "A1-23": [
    {
      title: "Savol soʻzlari",
      titleEn: "what, where, when, who, why, how",
      text: "Ha yoki yoʻq bilan emas, maʼlumot bilan javob beriladigan savollar maxsus soʻzlar bilan boshlanadi. Ularni oʻzbekcha juftlari bilan birga eslab qoling.",
      table: {
        head: ["Oʻzbekcha", "Savol soʻzi", "Misol"],
        rows: [
          ["nima?", "what", "What do you do?"],
          ["qayerda? qayerga?", "where", "Where do you live?"],
          ["qachon?", "when", "When do you get up?"],
          ["kim?", "who", "Who is she?"],
          ["nega?", "why", "Why are you sad?"],
          ["qanday?", "how", "How are you?"],
          ["necha yoshda?", "how old", "How old are you?"],
          ["soat nechada?", "what time", "What time do you go to work?"],
        ],
        enCols: [1, 2],
      },
    },
    {
      title: "Tartib: savol soʻzi doim boshda",
      titleEn: "Where do you live?",
      text:
        "Oʻzbek tilida savol soʻzi gapning ichida turadi: «Siz qayerda yashaysiz?». Ingliz tilida esa u doim gapning eng boshiga chiqadi, ortidan esa oddiy savolning hammasi keladi: savol soʻzi + do / does + ega + feʼl.\n" +
        "Buni qisqa qilib «S-Y-E-F» deb eslab qolish mumkin: Savol soʻzi — Yordamchi — Ega — Feʼl.",
      formula: formula("key:Where / What…", "do / does", "Ega", "feʼl", "?"),
      examples: [ex("[Where] do you live?", "Qayerda yashaysiz?"), ex("[What] does your father do?", "Otangiz nima ish qiladi?"), ex("[When] do they get up?", "Ular qachon turadi?")],
      warn: "✗ Where you live? ✗ What your father does? → ✓ [Where] do you live? [What] does your father do?",
    },
    {
      title: "to be bilan",
      titleEn: "Where are you from?",
      text:
        "Gapda am / is / are boʻlsa, do kerak emas — savol soʻzidan keyin darhol to be keladi: [Where] are you from? [How old] is your sister? [What] is your name?",
      examples: [ex("[Where] are you from?", "Qayerdansiz?"), ex("[How old] is your sister?", "Singlingiz necha yoshda?"), ex("[Who] is that man?", "Anavi odam kim?")],
      tip: "«What do you do?» — «Nima ish qilasiz? (kasbingiz nima?)» degan tayyor savol. Javob: I'm a teacher.",
    },
  ],

  // ── A1-24 Object pronouns
  "A1-24": [
    {
      title: "Ega yoki toʻldiruvchi?",
      titleEn: "I — me, he — him",
      text:
        "Oʻzbek tilida «men» soʻzi gapdagi oʻrniga qarab «meni», «menga» boʻlib oʻzgaradi. Ingliz tilida ham shunday: harakatni bajaruvchi — ega (I, he, she…), harakat yoʻnalgan kishi esa boshqa shaklda — [me], [him], [her]… Bu shaklni grammatikada obyekt kelishigi deyishadi.\n" +
        "Bitta qulaylik bor: inglizcha me ham «meni», ham «menga» maʼnosini beradi.",
      table: {
        head: ["Ega (kim?)", "Toʻldiruvchi", "Oʻzbekcha"],
        rows: [
          ["I", "me", "meni, menga"],
          ["you", "you", "seni, sizni, sizga"],
          ["he", "him", "uni, unga (erkak)"],
          ["she", "her", "uni, unga (ayol)"],
          ["it", "it", "uni, unga (narsa)"],
          ["we", "us", "bizni, bizga"],
          ["they", "them", "ularni, ularga"],
        ],
        enCols: [0, 1],
      },
    },
    {
      title: "Feʼldan keyin",
      titleEn: "She loves him.",
      text:
        "Ega feʼldan oldin, toʻldiruvchi esa feʼldan keyin turadi: [He] likes [her]. [She] likes [him]. Gapdagi oʻrin rolni belgilaydi — shakl ham shunga moslashadi.",
      examples: [ex("I know [him].", "Men uni taniyman."), ex("She calls [me] every day.", "U menga har kuni qoʻngʻiroq qiladi."), ex("We love [them].", "Biz ularni yaxshi koʻramiz.")],
      warn: "✗ She loves he. ✗ Call I. → ✓ She loves [him]. Call [me].",
    },
    {
      title: "Predlogdan keyin",
      titleEn: "with me, for her",
      text:
        "with, for, to, at kabi predloglardan keyin ham doim shu shakl keladi: with [me] — men bilan, for [her] — u uchun, to [us] — bizga.",
      examples: [ex("Come with [me].", "Men bilan yuring."), ex("This is for [you].", "Bu siz uchun."), ex("Look at [them].", "Ularga qarang.")],
      warn: "✗ with I, ✗ for she → ✓ with [me], for [her].",
    },
  ],

  // ── A1-36 Requests
  "A1-36": [
    {
      title: "Iltimos qilish: Can you…?",
      titleEn: "Can you help me, please?",
      text:
        "Kimdandir biror ish qilib berishni soʻraganda inglizlar buyruq emas, savol shaklini tanlaydi: [Can you] help me, please? — «Menga yordam bera olasizmi?». Savol shakli gapga yumshoqlik beradi: siz buyurmayapsiz, imkon soʻrayapsiz.\n" +
        "please gap oxirida yoki can you dan keyin turadi: Can you please help me?",
      formula: formula("key:Can you", "feʼl", "slot:…", "please?"),
      examples: [ex("[Can you] help me, please?", "Menga yordam bera olasizmi?"), ex("[Can you] open the window, please?", "Derazani ochib bera olasizmi?"), ex("[Can you] say it again, please?", "Yana bir marta ayta olasizmi?")],
      warn: "✗ You can help me? → ✓ [Can you] help me, please?",
    },
    {
      title: "Narsa soʻrash: Can I have…?",
      titleEn: "Can I have the menu, please?",
      text:
        "Doʻkonda, kafeda yoki dasturxon atrofida biror narsa soʻrash: [Can I have] a glass of water, please? — soʻzma-soʻz «Menda bir stakan suv boʻla oladimi?». «Give me…» (Menga ber) deyish qoʻpol eshitiladi.",
      examples: [ex("[Can I have] the menu, please?", "Menyuni bera olasizmi?"), ex("[Can I have] a cup of tea, please?", "Bir piyola choy bera olasizmi?")],
      warn: "✗ Give me water. → ✓ [Can I have] some water, please?",
    },
    {
      title: "Javob berish",
      titleEn: "Sure. / Here you are. / Sorry, I can't.",
      text:
        "Iltimosga rozilik: [Sure.] / [Of course.] Biror narsani uzatayotganda: [Here you are.] — «Mana, oling». Rad etish ham odob bilan: [Sorry, I can't.] — va sababini qoʻshish mumkin: I'm busy.\n" +
        "Yordam uchun minnatdorchilik: Thank you! — You're welcome. (Arzimaydi.)",
      examples: [ex("Can you help me? — Sure.", "Yordam bera olasizmi? — Albatta."), ex("Can I have your pen? — Yes, here you are.", "Ruchkangizni bera olasizmi? — Ha, mana."), ex("Can you call me? — Sorry, I can't.", "Qoʻngʻiroq qila olasizmi? — Kechirasiz, qila olmayman.")],
      tip: "Yanada muloyimroq shakl — Could you…? — A2 liniyasida.",
    },
  ],
};
