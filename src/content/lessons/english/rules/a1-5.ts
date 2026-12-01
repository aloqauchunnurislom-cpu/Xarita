import { ex, formula } from "../../build.ts";
import type { LessonRule } from "../../types.ts";

/**
 * Rules of A1 stations A1-30 … A1-35 and A1-39 (the end of A1). Sources and level rules: see ./a1-1.ts.
 * The irregular verb table follows the elementary coursebook's list (base form · past simple · past participle).
 */

/** Base form · Past Simple · Past participle · meaning — the verbs an A1–A2 learner meets first. */
const IRREGULAR: [string, string, string, string][] = [
  ["be", "was / were", "been", "boʻlmoq"],
  ["become", "became", "become", "boʻlib qolmoq"],
  ["begin", "began", "begun", "boshlamoq"],
  ["break", "broke", "broken", "sindirmoq"],
  ["bring", "brought", "brought", "olib kelmoq"],
  ["build", "built", "built", "qurmoq"],
  ["buy", "bought", "bought", "sotib olmoq"],
  ["catch", "caught", "caught", "tutmoq, ushlamoq"],
  ["choose", "chose", "chosen", "tanlamoq"],
  ["come", "came", "come", "kelmoq"],
  ["cost", "cost", "cost", "(narxi) turmoq"],
  ["cut", "cut", "cut", "kesmoq"],
  ["do", "did", "done", "qilmoq"],
  ["draw", "drew", "drawn", "chizmoq"],
  ["drink", "drank", "drunk", "ichmoq"],
  ["drive", "drove", "driven", "(mashina) haydamoq"],
  ["eat", "ate", "eaten", "yemoq"],
  ["fall", "fell", "fallen", "yiqilmoq"],
  ["feel", "felt", "felt", "his qilmoq"],
  ["find", "found", "found", "topmoq"],
  ["fly", "flew", "flown", "uchmoq"],
  ["forget", "forgot", "forgotten", "unutmoq"],
  ["get", "got", "got", "olmoq; boʻlmoq"],
  ["give", "gave", "given", "bermoq"],
  ["go", "went", "gone", "bormoq"],
  ["grow", "grew", "grown", "oʻsmoq"],
  ["have", "had", "had", "ega boʻlmoq"],
  ["hear", "heard", "heard", "eshitmoq"],
  ["keep", "kept", "kept", "saqlamoq"],
  ["know", "knew", "known", "bilmoq"],
  ["learn", "learnt / learned", "learnt / learned", "oʻrganmoq"],
  ["leave", "left", "left", "ketmoq; qoldirmoq"],
  ["lose", "lost", "lost", "yoʻqotmoq"],
  ["make", "made", "made", "yasamoq, tayyorlamoq"],
  ["meet", "met", "met", "uchrashmoq, tanishmoq"],
  ["pay", "paid", "paid", "toʻlamoq"],
  ["put", "put", "put", "qoʻymoq"],
  ["read", "read (/red/)", "read (/red/)", "oʻqimoq"],
  ["ride", "rode", "ridden", "minmoq (velosiped, ot)"],
  ["run", "ran", "run", "yugurmoq"],
  ["say", "said", "said", "aytmoq"],
  ["see", "saw", "seen", "koʻrmoq"],
  ["sell", "sold", "sold", "sotmoq"],
  ["send", "sent", "sent", "yubormoq"],
  ["sing", "sang", "sung", "kuylamoq"],
  ["sit", "sat", "sat", "oʻtirmoq"],
  ["sleep", "slept", "slept", "uxlamoq"],
  ["speak", "spoke", "spoken", "gapirmoq"],
  ["spend", "spent", "spent", "sarflamoq; oʻtkazmoq"],
  ["stand", "stood", "stood", "turmoq (oyoqda)"],
  ["swim", "swam", "swum", "suzmoq"],
  ["take", "took", "taken", "olmoq; olib bormoq"],
  ["teach", "taught", "taught", "oʻrgatmoq"],
  ["tell", "told", "told", "aytib bermoq"],
  ["think", "thought", "thought", "oʻylamoq"],
  ["understand", "understood", "understood", "tushunmoq"],
  ["wake", "woke", "woken", "uygʻonmoq"],
  ["wear", "wore", "worn", "kiymoq, kiyib yurmoq"],
  ["win", "won", "won", "yutmoq, gʻolib boʻlmoq"],
  ["write", "wrote", "written", "yozmoq"],
];

export const a1Rules5: Record<string, LessonRule[]> = {
  // ── A1-30 Past Simple: affirmative
  "A1-30": [
    {
      title: "Tugagan voqea",
      titleEn: "I watched TV yesterday.",
      text:
        "Past Simple — xotiralar zamoni. U oʻtmishda boshlanib, oʻtmishda tugagan voqeani aytadi: kecha, oʻtgan hafta, besh yil oldin. Oʻzbek tilida bu «-di» qoʻshimchali oʻtgan zamon: «Kecha televizor koʻrdim» — I [watched] TV yesterday.\n" +
        "Bu zamon koʻpincha vaqtni koʻrsatuvchi soʻz bilan keladi: yesterday (kecha), last week (oʻtgan hafta), in 2010 (2010-yilda), two days ago (ikki kun oldin). ago soʻzi vaqtdan keyin turadi: three years [ago] — «uch yil oldin».",
      examples: [ex("I [watched] TV yesterday.", "Kecha televizor koʻrdim."), ex("We [visited] Bukhara last summer.", "Oʻtgan yozda Buxoroga bordik."), ex("She [started] school two years ago.", "U ikki yil oldin maktabga bordi.")],
    },
    {
      title: "Toʻgʻri feʼllar: -ed",
      titleEn: "work — worked",
      text:
        "Koʻpchilik feʼllar oʻtmishga bir xil yoʻl bilan oʻtadi: oxiriga [-ed] qoʻshiladi. Bunday feʼllar toʻgʻri feʼllar deyiladi: work — worked, play — played, watch — watched.\n" +
        "Yozuvda uchta kichik oʻzgarish bor. Feʼl -e bilan tugasa, faqat -d qoʻshiladi: live — lived. Bitta unli + bitta undosh bilan tugasa, undosh ikkilanadi: stop — stopped, plan — planned. Undosh + y boʻlsa, y → -ied: study — studied, carry — carried. Unli + y esa oʻzgarmaydi: play — played.",
      table: {
        head: ["Qoida", "Oʻtgan zamon", "Yana misol"],
        rows: [
          ["oddiy", "work — worked", "start — started"],
          ["-e bilan tugasa", "live — lived", "love — loved"],
          ["undosh ikkilanadi", "stop — stopped", "plan — planned"],
          ["undosh + y", "study — studied", "carry — carried"],
          ["unli + y", "play — played", "enjoy — enjoyed"],
        ],
        enCols: [1, 2],
      },
    },
    {
      title: "-ed ning uch xil ovozi",
      titleEn: "/t/, /d/, /id/",
      text:
        "Yozuvda -ed bir xil, lekin talaffuzda uch xil eshitiladi. Ovozsiz tovushdan keyin — /t/: worked, watched, stopped. Ovozli tovushdan keyin — /d/: played, lived, opened. t yoki d dan keyin esa yangi boʻgʻin paydo boʻladi — /id/: wanted, started, needed.",
      tip: "Faqat t va d bilan tugaydigan feʼllarda -ed alohida boʻgʻin boʻladi: start-ed, need-ed. Qolganlarida «e» oʻqilmaydi: work-t, play-d.",
    },
    {
      title: "Hamma ega bilan bir xil",
      titleEn: "I worked, she worked",
      text:
        "Present Simple dagi he / she / it uchun -s oʻtmishda yoʻqoladi: oʻtgan zamon shakli hamma ega uchun bitta. I worked, she worked, they worked.",
      examples: [ex("She [worked] in a bank.", "U bankda ishladi."), ex("My father [went] to Moscow.", "Otam Moskvaga ketdi.")],
      warn: "✗ She worked-s. ✗ He wents. → ✓ She [worked]. He [went].",
    },
    {
      title: "Notoʻgʻri feʼllar — oilalarga boʻlib yodlang",
      titleEn: "go — went, buy — bought",
      text:
        "Ingliz tilidagi eng koʻp ishlatiladigan feʼllarning aksariyati -ed olmaydi — ular oʻtmishga oʻz yoʻli bilan oʻtadi. Ularni notoʻgʻri feʼllar deyishadi: go — [went], see — [saw], buy — [bought]. Bu feʼllar qoidaga emas, xotiraga tayanadi.\n" +
        "Yodlashni yengillashtirish uchun ularni oilalarga boʻling. Baʼzilari umuman oʻzgarmaydi, baʼzilari bir xil ohangda tugaydi, baʼzilarida faqat bitta unli almashadi.",
      table: {
        head: ["Oila", "Misollar", "Belgisi"],
        rows: [
          ["oʻzgarmaydiganlar", "put — put, cut — cut, cost — cost", "uchala shakl bir xil"],
          ["-ought / -aught", "buy — bought, think — thought, teach — taught", "bir xil ohang"],
          ["i → a", "drink — drank, swim — swam, sing — sang, begin — began", "bitta unli almashadi"],
          ["ee / ea → e", "meet — met, feel — felt, sleep — slept, keep — kept", "unli qisqaradi"],
          ["o-e", "write — wrote, drive — drove, ride — rode", "«o» tovushi"],
          ["butunlay boshqa", "go — went, be — was / were, eat — ate", "yod olinadi"],
        ],
        enCols: [1],
      },
    },
    {
      title: "Notoʻgʻri feʼllar jadvali",
      titleEn: "Irregular verbs",
      text:
        "Quyida eng koʻp ishlatiladigan 60 ta notoʻgʻri feʼl. Birinchi ustun — feʼlning oʻzi (lugʻatdagi shakli), ikkinchisi — oʻtgan zamon (Past Simple), uchinchisi — uchinchi shakl (Past Participle). Hozir bizga ikkinchi ustun kerak; uchinchisi A2 da, Present Perfect bekatlarida ishga tushadi.\n" +
        "Maslahat: har kuni 5 tadan yodlang va har biri bilan bitta gap tuzing — «I went to school», «I saw my friend». Uch haftada jadval sizniki boʻladi.",
      table: {
        head: ["Feʼl", "Past Simple", "Past Participle", "Maʼnosi"],
        rows: IRREGULAR.map(([v1, v2, v3, uz]) => [v1, v2, v3, uz]),
        enCols: [0, 1, 2],
      },
    },
  ],

  // ── A1-31 Past Simple: negatives and questions
  "A1-31": [
    {
      title: "Inkor: didn't + feʼl",
      titleEn: "I didn't see him.",
      text:
        "Present Simple da do yordam bergani kabi, oʻtmishda ham yordamchi bor — u [did]. Inkorda u not ni oʻziga oladi: did not → [didn't].\n" +
        "Eng muhimi: oʻtgan zamonning belgisi endi did ga oʻtadi, asosiy feʼl esa sodda shaklga qaytadi. I went → I [didn't go]. She saw → She [didn't see]. Oʻtmish gapda bir marta belgilanadi — ikki marta emas.",
      formula: formula("Ega", "key:didn't", "feʼl (sodda shakl)"),
      examples: [ex("I [didn't go] to school yesterday.", "Kecha maktabga bormadim."), ex("She [didn't see] the film.", "U filmni koʻrmadi."), ex("We [didn't buy] bread.", "Biz non olmadik.")],
      warn: "✗ I didn't went. ✗ She didn't saw. → ✓ I [didn't go]. She [didn't see].",
    },
    {
      title: "Savol: Did + ega + feʼl",
      titleEn: "Did you see the film?",
      text:
        "Savolda did gapning boshiga chiqadi, asosiy feʼl yana sodda shaklda qoladi: [Did] you see the film? [Did] she call you? Qisqa javob: Yes, I did. / No, I didn't. Did hamma ega bilan bir xil — he / she / it uchun ham.",
      table: {
        head: ["Savol", "Ha", "Yoʻq"],
        rows: [
          ["Did you like the film?", "Yes, I did.", "No, I didn't."],
          ["Did she call you?", "Yes, she did.", "No, she didn't."],
          ["Did they come?", "Yes, they did.", "No, they didn't."],
        ],
        enCols: [0, 1, 2],
      },
      warn: "✗ Did you saw…? ✗ You saw the film? → ✓ [Did] you see the film?",
    },
    {
      title: "Savol soʻzi bilan",
      titleEn: "Where did you go?",
      text:
        "Savol soʻzi bilan tartib Present Simple dagi kabi: savol soʻzi + did + ega + feʼl. [Where did] you go? [What did] you do yesterday? [When did] she come?",
      examples: [ex("[Where did] you go last summer?", "Oʻtgan yozda qayerga bordingiz?"), ex("[What did] you eat?", "Nima yedingiz?"), ex("[When did] they come home?", "Ular uyga qachon keldi?")],
    },
    {
      title: "was / were bilan did yoʻq",
      titleEn: "Were you tired? — Did you sleep?",
      text:
        "to be oʻtmishda ham oʻz yoʻlidan yuradi: inkor va savolni was / were ning oʻzi yasaydi. [Were] you tired? I [wasn't] at home. Oddiy feʼl boʻlsa — did: [Did] you sleep?",
      warn: "✗ Did you be tired? ✗ I didn't was… → ✓ [Were] you tired? I [wasn't]…",
    },
  ],

  // ── A1-32 Comparative adjectives
  "A1-32": [
    {
      title: "-roq va -dan: than",
      titleEn: "Ali is taller than Malika.",
      text:
        "Ikki narsani solishtirganda oʻzbek tilida sifatga «-roq», solishtirilayotgan narsaga esa «-dan» qoʻshamiz: «Ali Malika-dan baland-roq». Ingliz tilida «-roq» oʻrnida sifatga [-er] qoʻshiladi, «-dan» oʻrnida esa alohida soʻz — [than] keladi: Ali is tall[er] [than] Malika.\n" +
        "Tartibga eʼtibor bering: oʻzbekchada «Malikadan» sifatdan oldin turadi, inglizchada esa than + Malika sifatdan keyin keladi.",
      formula: formula("A", "is", "key:sifat + er", "key:than", "B"),
      examples: [ex("Ali is [taller than] Malika.", "Ali Malikadan balandroq."), ex("Tashkent is [bigger than] Bukhara.", "Toshkent Buxorodan kattaroq."), ex("My bag is [older than] your bag.", "Mening sumkam siznikidan eskiroq.")],
      warn: "✗ Ali is taller Malika. ✗ Ali is taller from Malika. → ✓ Ali is taller [than] Malika.",
    },
    {
      title: "Imlo: -r, ikkilanish, -ier",
      titleEn: "nice — nicer, big — bigger, happy — happier",
      text:
        "Sifat -e bilan tugasa, faqat -r qoʻshiladi: nice — nicer, large — larger. Bitta unli + bitta undosh bilan tugasa, undosh ikkilanadi: big — bigger, hot — hotter, thin — thinner. Undosh + y bilan tugasa, y → -ier: happy — happier, easy — easier, busy — busier.",
      table: {
        head: ["Qoida", "Qiyosiy daraja", "Yana misol"],
        rows: [
          ["oddiy", "tall — taller", "cold — colder"],
          ["-e bilan", "nice — nicer", "large — larger"],
          ["undosh ikkilanadi", "big — bigger", "hot — hotter"],
          ["undosh + y", "happy — happier", "easy — easier"],
        ],
        enCols: [1, 2],
      },
    },
    {
      title: "Uzun sifatlar: more",
      titleEn: "more expensive, more beautiful",
      text:
        "Ikki va undan koʻp boʻgʻinli sifatlarga -er qoʻshilsa, soʻz choʻzilib, tilga qiyin keladi. Shuning uchun ular -er olmaydi — oldiga [more] («koʻproq») qoʻyiladi: expensive — [more] expensive, beautiful — [more] beautiful, interesting — [more] interesting.\n" +
        "Istisno: -y bilan tugaydigan ikki boʻgʻinli sifatlar baribir -ier oladi: happy — happier, easy — easier.",
      examples: [ex("This car is [more expensive than] that car.", "Bu mashina anavi mashinadan qimmatroq."), ex("Samarkand is [more beautiful than] my town.", "Samarqand mening shahrimdan chiroyliroq.")],
      warn: "✗ more big, ✗ beautifuller, ✗ more taller → ✓ [bigger], [more beautiful], [taller].",
    },
    {
      title: "Oʻz yoʻlidan yuradiganlar",
      titleEn: "good — better, bad — worse",
      text:
        "Bir necha eng koʻp ishlatiladigan sifat qoidaga boʻysunmaydi — ularni alohida yodlang.",
      table: {
        head: ["Sifat", "Qiyosiy daraja", "Oʻzbekcha"],
        rows: [
          ["good", "better", "yaxshiroq"],
          ["bad", "worse", "yomonroq"],
          ["far", "further / farther", "uzoqroq"],
        ],
        enCols: [0, 1],
      },
      tip: "Farqni kuchaytirish uchun much yoki a lot ishlatiladi: much bigger — «ancha katta».",
    },
  ],

  // ── A1-33 Superlative adjectives
  "A1-33": [
    {
      title: "Eng — the + -est",
      titleEn: "the tallest",
      text:
        "Oʻzbek tilida eng yuqori darajani bitta soʻz — «eng» beradi: «eng baland». Ingliz tilida esa sifatga [-est] qoʻshiladi va oldiga [the] qoʻyiladi: the tall[est]. the shart, chunki «eng baland» odam guruhda faqat bitta — u aniq, tanish.\n" +
        "Qiyosiy daraja ikki narsani solishtiradi, orttirma daraja esa bittasini butun guruhdan ajratib koʻrsatadi.",
      formula: formula("key:the", "key:sifat + est"),
      examples: [ex("Aziz is [the tallest] in the class.", "Aziz sinfdagi eng baland bola."), ex("It is [the biggest] city in Uzbekistan.", "Bu Oʻzbekistondagi eng katta shahar.")],
      warn: "✗ Aziz is tallest. → ✓ Aziz is [the tallest]. the tushib qolmasin.",
    },
    {
      title: "Imlo va uzun sifatlar",
      titleEn: "the biggest, the most beautiful",
      text:
        "Imlo qoidalari -er dagi bilan bir xil: nice — the nicest, big — the biggest, happy — the happiest. Uzun sifatlar -est olmaydi, oldiga [the most] qoʻyiladi: the most expensive, the most beautiful.",
      table: {
        head: ["Sifat", "Qiyosiy", "Orttirma"],
        rows: [
          ["tall", "taller", "the tallest"],
          ["big", "bigger", "the biggest"],
          ["happy", "happier", "the happiest"],
          ["beautiful", "more beautiful", "the most beautiful"],
          ["good", "better", "the best"],
          ["bad", "worse", "the worst"],
          ["far", "further", "the furthest"],
        ],
        enCols: [0, 1, 2],
      },
    },
    {
      title: "Qayerda «eng»? — in",
      titleEn: "the best in the world",
      text:
        "Guruh yoki joyni koʻrsatish uchun koʻpincha [in] ishlatiladi: the tallest [in] the class, the biggest city [in] the world, the best restaurant [in] Tashkent.",
      examples: [ex("This is [the best] café in the street.", "Bu koʻchadagi eng yaxshi kafe."), ex("Summer is [the hottest] season.", "Yoz — eng issiq fasl.")],
      warn: "✗ the most good, ✗ the baddest → ✓ [the best], [the worst].",
    },
  ],

  // ── A1-39 Directions
  "A1-39": [
    {
      title: "Yoʻl soʻrash",
      titleEn: "Excuse me, where is…?",
      text:
        "Notanish shaharda yoʻl soʻrashning ham oʻz odobi bor. Avval eʼtiborni muloyimlik bilan jalb qilamiz: [Excuse me]. Keyin uch xil savoldan birini beramiz: [Where is] the bank? — «Bank qayerda?», [How can I get to] the station? — «Vokzalga qanday borsam boʻladi?», [Is there] a pharmacy near here? — «Shu yaqinda dorixona bormi?».",
      examples: [ex("[Excuse me], where is the bus stop?", "Kechirasiz, avtobus bekati qayerda?"), ex("[How can I get to] the park?", "Bogʻga qanday borsam boʻladi?"), ex("[Is there] a bank near here?", "Shu yaqinda bank bormi?")],
    },
    {
      title: "Yoʻl koʻrsatish — buyruq shaklida",
      titleEn: "Go straight on. Turn left.",
      text:
        "Yoʻl koʻrsatish — qisqa buyruqlar zanjiri. [Go straight on] — «toʻgʻriga yuring», [turn left / right] — «chapga / oʻngga buriling», [take the first street] on the left — «chapdagi birinchi koʻchaga kiring».\n" +
        "Eʼtibor bering: «chapga» — turn left (to siz), «chap tomonda» esa on the left.",
      formula: formula("key:Go / Turn / Take", "slot:straight on / left / the second street"),
      examples: [ex("[Go straight on] and [turn right].", "Toʻgʻriga yuring va oʻngga buriling."), ex("[Take the second street] on the left.", "Chapdagi ikkinchi koʻchaga kiring.")],
      warn: "✗ Go to left. ✗ Turn to the left side. → ✓ [Turn left].",
    },
    {
      title: "Harakat predloglari",
      titleEn: "along, across, past, over, through",
      text: "Joy predloglari narsaning qayerda turganini aytsa, harakat predloglari yoʻlning qayoqqa ketishini chizadi.",
      table: {
        head: ["Oʻzbekcha", "Predlog", "Misol"],
        rows: [
          ["boʻylab", "along", "Go along this street."],
          ["(koʻchaning) narigi tomoniga", "across", "Go across the road."],
          ["yonidan oʻtib", "past", "Go past the school."],
          ["ustidan oshib", "over", "Go over the bridge."],
          ["ichidan oʻtib", "through", "Go through the park."],
          ["tepaga / pastga", "up / down", "Go up the hill."],
          ["ichiga / ichidan tashqariga", "into / out of", "Go into the shop."],
        ],
        enCols: [1, 2],
      },
    },
    {
      title: "Manzil qayerda?",
      titleEn: "It's on the left.",
      text:
        "Yoʻl oxirida manzilni koʻrsatamiz: It's [on the left] / [on the right]. It's [opposite] the bank. It's [next to] the café. It's [on the corner]. It's [at the end of] the street.",
      examples: [ex("The bank is [on the right].", "Bank oʻng tomonda."), ex("It is [opposite] the school.", "U maktabning roʻparasida."), ex("The café is [at the end of] the street.", "Kafe koʻchaning oxirida.")],
    },
  ],

  // ── A1-34 be going to
  "A1-34": [
    {
      title: "Reja va niyat",
      titleEn: "I am going to visit my grandmother.",
      text:
        "Kelajak haqida gapirganda oʻzbek tilida «-moqchiman» deymiz: «Buvimnikiga bormoqchiman». Ingliz tilida bunday oldindan oʻylangan reja va niyatni [be going to] + feʼl bildiradi: I [am going to] visit my grandmother.\n" +
        "Bu shaklda ikki qism ishlaydi: am / is / are (egaga qarab) va going to — u hech oʻzgarmaydi. Undan keyin feʼl sodda shaklda keladi.",
      formula: formula("Ega", "key:am / is / are going to", "feʼl"),
      examples: [ex("I [am going to] buy a new phone.", "Yangi telefon olmoqchiman."), ex("She [is going to] study English.", "U ingliz tilini oʻrganmoqchi."), ex("We [are going to] watch a film tonight.", "Bugun kechqurun film koʻrmoqchimiz.")],
      warn: "✗ I going to buy… ✗ I am going buy… → ✓ I [am going to] buy…",
    },
    {
      title: "Koʻrinib turgan belgi",
      titleEn: "Look at the clouds! It's going to rain.",
      text:
        "going to ning ikkinchi vazifasi — hozir koʻz oldimizda turgan belgi asosida keyin nima boʻlishini aytish. Osmonni qora bulut qoplagan — demak, yomgʻir yogʻadi: Look at the clouds! It [is going to] rain.",
      examples: [ex("Look! It [is going to] rain.", "Qarang! Yomgʻir yogʻadi."), ex("Be careful! You [are going to] fall.", "Ehtiyot boʻling! Yiqilasiz.")],
    },
    {
      title: "Inkor va savol",
      titleEn: "I'm not going to… / Are you going to…?",
      text:
        "Bu shaklda yordamchi — am / is / are, shuning uchun hammasi tanish: inkor — I'm [not] going to call him. Savol — [Are] you going to come? — Yes, I am. / No, I'm not. Savol soʻzi bilan: [What are] you going to do tomorrow?",
      table: {
        head: ["Savol", "Javob"],
        rows: [
          ["Are you going to come?", "Yes, I am. / No, I'm not."],
          ["Is she going to work?", "Yes, she is. / No, she isn't."],
          ["What are you going to do?", "I'm going to read."],
        ],
        enCols: [0, 1],
      },
      tip: "Kelajak soʻzlari: tomorrow, tonight, next week, this weekend, next year. Qoʻshiqlarda «gonna» eshitasiz — bu going to ning ogʻzaki talaffuzi, yozuvda ishlatilmaydi.",
    },
  ],

  // ── A1-35 like / love / hate + -ing
  "A1-35": [
    {
      title: "-ish = -ing",
      titleEn: "I like swimming.",
      text:
        "Bu bekatda ingliz tili oʻzbek tiliga juda oʻxshab ketadi. Oʻzbek tilida «Suzishni yaxshi koʻraman» deymiz — feʼlga «-ish» qoʻshib, uni otga aylantiramiz. Ingliz tilida aynan shu ishni [-ing] bajaradi: I like swim[ming].\n" +
        "Yoqtirish va yoqtirmaslikni bildiruvchi feʼllardan keyin ikkinchi feʼl -ing oladi: like, love, hate, enjoy.",
      formula: formula("Ega", "like / love / hate", "key:feʼl + ing"),
      examples: [ex("I [like reading].", "Kitob oʻqishni yoqtiraman."), ex("She [loves dancing].", "U raqs tushishni juda yaxshi koʻradi."), ex("They [hate getting up] early.", "Ular erta turishni yomon koʻradi.")],
      warn: "✗ I like swim. → ✓ I like [swimming].",
    },
    {
      title: "His-tuygʻu zinapoyasi",
      titleEn: "love — like — don't like — hate",
      text: "Munosabatni kuchiga qarab tanlang: eng iliq — love, eng sovuq — hate.",
      table: {
        head: ["Kuchi", "Ibora", "Oʻzbekcha"],
        rows: [
          ["❤❤", "I love cooking.", "Ovqat pishirishni juda yaxshi koʻraman."],
          ["❤", "I like cooking.", "Ovqat pishirishni yoqtiraman."],
          ["🙂", "I enjoy cooking.", "Ovqat pishirishdan zavqlanaman."],
          ["✗", "I don't like cooking.", "Ovqat pishirishni yoqtirmayman."],
          ["✗✗", "I hate cooking.", "Ovqat pishirishni yomon koʻraman."],
        ],
        enCols: [1],
      },
    },
    {
      title: "Imlo, he / she va savol",
      titleEn: "He likes running. What do you like doing?",
      text:
        "-ing imlosi Present Continuous dagidek: dance — dancing, swim — swimming, run — running. he / she / it bilan like / love / hate oʻzi -s oladi: He [likes] running.\n" +
        "Savol: [Do you like] swimming? — Yes, I do. [What do you like doing]? — I like playing football.",
      examples: [ex("He [likes running].", "U yugurishni yoqtiradi."), ex("[Do you like] cooking? — Yes, I do.", "Ovqat pishirishni yoqtirasizmi? — Ha.")],
    },
    {
      title: "like + -ing va 'd like",
      titleEn: "I like swimming ≠ I'd like a tea",
      text:
        "Eslatma: like + -ing — umuman, doimo yoqtiradigan mashgʻulotimiz: I like swimming. would like esa hozirgi istak: I'd like a cup of tea. Bu ikki iborani aralashtirmang.",
    },
  ],
};
