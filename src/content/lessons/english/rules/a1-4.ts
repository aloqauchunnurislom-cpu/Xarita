import { ex, formula } from "../../build.ts";
import type { LessonRule } from "../../types.ts";

/** Rules of A1 stations A1-25 … A1-29 and A1-38. Sources and level rules: see ./a1-1.ts. */
export const a1Rules4: Record<string, LessonRule[]> = {
  // ── A1-25 and / but / or
  "A1-25": [
    {
      title: "and — qoʻshadi",
      titleEn: "tea and bread",
      text:
        "Bogʻlovchilar — gapdagi koʻpriklar: ular soʻzlarni va butun gaplarni bir-biriga ulaydi. Birinchi koʻprik [and] — «va». U oʻxshash narsalarni yonma-yon qoʻyadi: tea [and] bread. I live in Tashkent [and] I work in a bank.\n" +
        "Roʻyxatda and faqat oxirgi soʻzdan oldin keladi, qolganlari vergul bilan ajraladi: bread, cheese [and] tea.",
      examples: [ex("I have got a brother [and] a sister.", "Mening akam va singlim bor."), ex("She reads [and] he cooks.", "U kitob oʻqiydi, u esa ovqat pishiradi."), ex("We need bread, milk [and] eggs.", "Bizga non, sut va tuxum kerak.")],
    },
    {
      title: "but — qarama-qarshi qoʻyadi",
      titleEn: "small but nice",
      text:
        "[but] — «lekin, ammo». U ikki fikrni bir-biriga qarama-qarshi qoʻyadi: birinchisi kutgan narsamizni aytsa, ikkinchisi kutilmagan tomonni ochadi. The house is small, [but] it is nice. But dan oldin koʻpincha vergul qoʻyiladi.",
      examples: [ex("The car is old, [but] it is fast.", "Mashina eski, lekin tez."), ex("I like tea, [but] I don't like coffee.", "Choyni yoqtiraman, lekin qahvani yoqtirmayman.")],
    },
    {
      title: "or — tanlov beradi",
      titleEn: "tea or coffee?",
      text:
        "[or] — «yoki». U ikki imkoniyat orasida tanlov taklif qiladi: Tea [or] coffee? Is it big [or] small?\n" +
        "Inkor gapda or oʻzbekchadagi «na… na» oʻrnini bosadi: I don't drink tea [or] coffee. — «Men na choy, na qahva ichaman». Inkor gapda and emas, or ishlatiladi.",
      examples: [ex("Is your bag black [or] red?", "Sumkangiz qorami yoki qizil?"), ex("I don't eat meat [or] fish.", "Men goʻsht ham, baliq ham yemayman.")],
      warn: "✗ I don't like tea and coffee. → ✓ I don't like tea [or] coffee.",
    },
  ],

  // ── A1-26 because / so
  "A1-26": [
    {
      title: "because — sababni ochadi",
      titleEn: "because I am tired",
      text:
        "[because] — «chunki». U «Nega?» degan savolga javob beradi va sababni oʻziga ergashtiradi: I am at home [because] I am ill. — «Uydaman, chunki kasalman».\n" +
        "Why…? savoliga javobni koʻpincha because bilan boshlaymiz: Why are you sad? — Because it is cold.",
      formula: formula("Natija", "key:because", "Sabab"),
      examples: [ex("I drink tea [because] I am cold.", "Choy ichaman, chunki sovqotdim."), ex("She is happy [because] her son is here.", "U xursand, chunki oʻgʻli shu yerda.")],
    },
    {
      title: "so — natijaga olib keladi",
      titleEn: "I am tired, so I go to bed.",
      text:
        "[so] — «shuning uchun». U endi teskari yoʻnalishda yuradi: avval sabab, keyin natija. I am tired, [so] I go to bed early. — «Charchadim, shuning uchun erta yotaman». So dan oldin vergul qoʻyiladi.",
      formula: formula("Sabab", "key:, so", "Natija"),
      examples: [ex("It is cold, [so] I am at home.", "Sovuq, shuning uchun uydaman."), ex("I like books, [so] I often read.", "Kitobni yaxshi koʻraman, shuning uchun koʻp oʻqiyman.")],
    },
    {
      title: "Ikkalasi bir gapda emas",
      titleEn: "because… or …, so — not both",
      text:
        "Oʻzbek tilida baʼzan «Chunki charchadim, shuning uchun uxladim» deymiz — sabab ham, natija ham belgilanadi. Ingliz tilida bitta gapga bitta koʻprik yetadi: yo because, yo so.",
      warn: "✗ Because I am tired, so I go to bed. → ✓ I go to bed [because] I am tired. / I am tired, [so] I go to bed.",
    },
  ],

  // ── A1-27 at / on / in (time)
  "A1-27": [
    {
      title: "at — soatdagi nuqta",
      titleEn: "at seven o'clock",
      text:
        "Vaqt predloglarini uch qavatli piramida deb tasavvur qiling. Eng uchida, eng tor nuqtada — [at]: aniq soat va daqiqa. [at] seven o'clock, [at] half past six, [at] noon.\n" +
        "Yana bir necha tayyor ibora shu yerga tegishli: [at] night (kechasi), [at] the weekend (dam olish kunlari).",
      examples: [ex("I get up [at] seven o'clock.", "Soat yettida turaman."), ex("The film starts [at] eight.", "Film sakkizda boshlanadi."), ex("I sleep [at] night.", "Kechasi uxlayman.")],
    },
    {
      title: "on — kun va sana",
      titleEn: "on Monday, on 5 May",
      text:
        "Piramidaning oʻrtasida — [on]: hafta kunlari, sanalar, bayramlar va tugʻilgan kun. [on] Monday, [on] 21 March, [on] my birthday. Kunning qismi bilan birga kelsa ham on qoladi: [on] Monday morning.",
      examples: [ex("We play football [on] Sunday.", "Yakshanba kuni futbol oʻynaymiz."), ex("My birthday is [on] 5 May.", "Tugʻilgan kunim 5-may."), ex("I see my friends [on] Friday evening.", "Juma kuni kechqurun doʻstlarimni koʻraman.")],
    },
    {
      title: "in — uzunroq vaqt",
      titleEn: "in May, in 2025, in summer",
      text:
        "Piramidaning keng asosida — [in]: kun qismlari, oylar, fasllar va yillar. [in] the morning, [in] the evening, [in] May, [in] summer, [in] 2025.",
      table: {
        head: ["Vaqt", "Predlog", "Misol"],
        rows: [
          ["soat", "at", "at 7 o'clock, at noon"],
          ["tun, dam olish kunlari", "at", "at night, at the weekend"],
          ["hafta kuni, sana", "on", "on Monday, on 9 May"],
          ["kun qismi", "in", "in the morning, in the evening"],
          ["oy, fasl, yil", "in", "in July, in winter, in 2025"],
        ],
        enCols: [1, 2],
      },
    },
    {
      title: "Predlogsiz",
      titleEn: "next week, every day, yesterday",
      text:
        "Ayrim vaqt soʻzlari predlog olmaydi — ular oʻzi yetarli: next, last, this, every bilan boshlanadigan iboralar va today, tomorrow, yesterday. Next week, every day, this morning, tomorrow.",
      warn: "✗ on next Monday, ✗ in this morning → ✓ next Monday, this morning.",
      tip: "Piramidani eslang: at — nuqta (soat), on — kun, in — kengroq vaqt.",
    },
  ],

  // ── A1-28 Present Continuous
  "A1-28": [
    {
      title: "Hozir, shu daqiqada",
      titleEn: "I am reading now.",
      text:
        "Oʻzbek tilida «Men hozir kitob oʻqiyapman» deganimizda «-yap-» qoʻshimchasi harakat aynan shu payt davom etayotganini koʻrsatadi. Ingliz tilida buni ikki qismli shakl bildiradi: [am / is / are] + feʼl[-ing].\n" +
        "Xuddi kamera bilan shu lahzani suratga olgandek: She [is cooking]. They [are playing] football. It [is raining].",
      formula: formula("Ega", "key:am / is / are", "key:feʼl + ing"),
      examples: [ex("I [am reading] a book now.", "Hozir kitob oʻqiyapman."), ex("Aziz [is sleeping].", "Aziz uxlayapti."), ex("The children [are playing] in the park.", "Bolalar bogʻda oʻynayapti.")],
      warn: "✗ I reading. ✗ I am read. → ✓ I [am reading]. Ikkala qism ham kerak.",
    },
    {
      title: "-ing imlosi",
      titleEn: "write — writing, sit — sitting",
      text:
        "Koʻp feʼllarga -ing shunchaki qoʻshiladi: read — reading, play — playing. Lekin uchta holatda soʻz biroz oʻzgaradi. Feʼl tovushsiz -e bilan tugasa, e tushib qoladi: write — writing, dance — dancing. Bitta boʻgʻinli feʼl bitta unli + bitta undosh bilan tugasa, oxirgi undosh ikkilanadi: sit — sitting, run — running, swim — swimming. -ie esa -y ga aylanadi: lie — lying.",
      table: {
        head: ["Qoida", "-ing shakli", "Yana misol"],
        rows: [
          ["oddiy", "read — reading", "go — going"],
          ["-e tushadi", "write — writing", "make — making"],
          ["undosh ikkilanadi", "sit — sitting", "run — running"],
          ["-ie → -y", "lie — lying", "die — dying"],
        ],
        enCols: [1, 2],
      },
    },
    {
      title: "Inkor va savol",
      titleEn: "isn't working / Are you listening?",
      text:
        "Bu zamonda yordamchi rolini am / is / are bajaradi, shuning uchun do kerak emas. Inkor: She [isn't] working. Savol: [Are] you listening? Qisqa javob: Yes, I am. / No, I'm not.",
      table: {
        head: ["Savol", "Ha", "Yoʻq"],
        rows: [
          ["Are you working?", "Yes, I am.", "No, I'm not."],
          ["Is it raining?", "Yes, it is.", "No, it isn't."],
          ["What are you doing?", "I'm reading.", "—"],
        ],
        enCols: [0, 1, 2],
      },
      tip: "Bu zamonning doʻstlari: now, at the moment, today, Look!, Listen!",
    },
  ],

  // ── A1-29 was / were
  "A1-29": [
    {
      title: "am / is → was, are → were",
      titleEn: "I was at home yesterday.",
      text:
        "Oʻtmish haqida gapirganda to be ham orqaga qaraydi. Oʻzbek tilida «edi» soʻzi qoʻshiladi: «Men uyda edim». Ingliz tilida to be ning ikki oʻtgan zamon shakli bor: am va is → [was], are → [were].\n" +
        "Bu bekatdan boshlab oʻtmish vaqt soʻzlari bilan tanishamiz: yesterday (kecha), last night (kecha kechasi), last week (oʻtgan hafta).",
      table: {
        head: ["Hozir", "Oʻtmish", "Misol"],
        rows: [
          ["I am", "I was", "I was at home."],
          ["he / she / it is", "he / she / it was", "She was tired."],
          ["you / we / they are", "you / we / they were", "We were in Samarkand."],
        ],
        enCols: [0, 1, 2],
      },
    },
    {
      title: "Inkor va savol",
      titleEn: "wasn't, Were you…?",
      text:
        "Hammasi am / is / are dagi kabi: inkorda not qoʻshiladi — [wasn't], [weren't]; savolda was / were oldinga chiqadi — [Were] you at school yesterday? Qisqa javob: Yes, I was. / No, I wasn't.",
      examples: [ex("I [wasn't] at home yesterday.", "Kecha uyda emas edim."), ex("[Were] you at school? — Yes, I was.", "Maktabda edingizmi? — Ha."), ex("They [weren't] late.", "Ular kechikmagan edi.")],
      warn: "✗ You was… ✗ They was… → ✓ You [were]… They [were]… you bilan doim were.",
    },
    {
      title: "There was / There were",
      titleEn: "There was a park here.",
      text:
        "«Bor edi» deyish uchun there is / there are ham oʻtmishga koʻchadi: [There was] a cinema in our street. [There were] many people at the party.",
      examples: [ex("[There was] a park here.", "Bu yerda bogʻ bor edi."), ex("[There were] two cats in the house.", "Uyda ikkita mushuk bor edi.")],
    },
    {
      title: "Tugʻilganman — was born",
      titleEn: "I was born in 2005.",
      text:
        "Tugʻilish bir marta, oʻtmishda boʻlgan voqea, shuning uchun inglizlar uni doim oʻtgan zamonda aytadi: I [was born] in 2005. Where [were] you [born]?",
      warn: "✗ I am born in Tashkent. → ✓ I [was born] in Tashkent.",
    },
  ],

  // ── A1-38 Could / couldn't
  "A1-38": [
    {
      title: "can ning oʻtgan zamoni",
      titleEn: "I could swim when I was five.",
      text:
        "can — «qila olaman», [could] esa — «qila olardim», oʻtmishdagi qobiliyat. Bolaligimizni eslaganda aynan shu soʻz kerak boʻladi: When I was five, I [could] swim. — «Besh yoshimda suza olardim».\n" +
        "can ning oltin qoidalari bu yerda ham amal qiladi: could hamma ega bilan bir xil, undan keyin to kelmaydi va feʼl sodda shaklda turadi.",
      formula: formula("Ega", "key:could / couldn't", "feʼl"),
      examples: [ex("I [could] swim when I was five.", "Besh yoshimda suza olardim."), ex("My grandmother [could] speak Russian.", "Buvim ruscha gapira olardi.")],
      warn: "✗ I could to swim. ✗ I could swam. → ✓ I [could] swim.",
    },
    {
      title: "Qila olmadim: couldn't",
      titleEn: "I couldn't sleep.",
      text:
        "Inkor — [couldn't] (could not). U koʻpincha biror ishni uddalay olmaganimizni va sababini aytadi: I [couldn't] sleep. It was very hot. — «Uxlay olmadim. Juda issiq edi».",
      examples: [ex("He [couldn't] come. He was ill.", "U kela olmadi. Kasal edi."), ex("We [couldn't] find the shop.", "Doʻkonni topa olmadik.")],
      warn: "✗ I didn't could sleep. → ✓ I [couldn't] sleep.",
    },
    {
      title: "Savol va qisqa javob",
      titleEn: "Could you read at six?",
      text:
        "Savolda could egadan oldinga chiqadi: [Could] you read when you were six? — Yes, I could. / No, I couldn't. Hozir haqida — can, oʻtmish haqida — could.",
      table: {
        head: ["Hozir", "Oʻtmish"],
        rows: [
          ["I can swim.", "I could swim."],
          ["She can't drive.", "She couldn't drive."],
          ["Can you read?", "Could you read?"],
        ],
        enCols: [0, 1],
      },
      tip: "Could you help me? — bu oʻtmish emas, juda muloyim iltimos. Uni A2 da alohida oʻrganamiz.",
    },
  ],
};
