import type { StationLesson } from "../types";

/**
 * 1.1 To be + pronouns & possessives (A1) — topics [1] and [17] of the map.
 * Content: manba/qoidalar.txt (NotebookLM, 2026-11-30: Destination A1 units 1, 31–32; Essential Grammar in Use
 * units 1–2, 59–61, 64), cleaned up by hand. Book references are not shown on the site.
 */
const lesson: StationLesson = {
  intro: "Bu bekatda ikki mavzu bor: to be (am / is / are) va olmoshlar bilan egalik. Avval qoidalar, keyin misollar, oxirida test.",
  rules: [
    {
      title: "To be: am, is, are",
      titleEn: "Affirmative",
      text: "Inglizcha gapda doim feʼl boʻlishi kerak. Gapda harakat boʻlmasa — kimligimiz, qanday ekanimiz yoki qayerdaligimiz haqida gapirsak — feʼl oʻrnida to be keladi. Oʻzbekchada buni qoʻshimcha bildiradi: «Men talaba-man». Inglizchada esa alohida soʻz: «I am a student». Qaysi soʻz kelishi egaga bogʻliq: I — am, he / she / it — is, you / we / they — are.",
      formula: [{ text: "Ega" }, { text: "am / is / are", kind: "key" }, { text: "kim? qanday? qayerda?", kind: "slot" }],
      table: {
        head: ["Ega", "To be", "Qisqa shakl", "Oʻzbekcha"],
        rows: [
          ["I", "am", "I'm", "men …man"],
          ["you", "are", "you're", "siz …siz"],
          ["he / she / it", "is", "he's / she's / it's", "u …"],
          ["we", "are", "we're", "biz …miz"],
          ["they", "are", "they're", "ular …"],
        ],
        enCols: [0, 1, 2],
      },
      switcher: {
        label: "Olmoshni bosing — uning yoʻli koʻrinadi:",
        targets: ["am", "is", "are"],
        options: [
          { key: "I", to: 0, en: "I [am] a student.", uz: "Men talabaman." },
          { key: "he", to: 1, en: "He [is] a student.", uz: "U talaba." },
          { key: "she", to: 1, en: "She [is] a student.", uz: "U talaba." },
          { key: "it", to: 1, en: "It [is] a good book.", uz: "Bu yaxshi kitob." },
          { key: "you", to: 2, en: "You [are] a student.", uz: "Siz talabasiz." },
          { key: "we", to: 2, en: "We [are] students.", uz: "Biz talabamiz." },
          { key: "they", to: 2, en: "They [are] students.", uz: "Ular talaba." },
        ],
      },
      examples: [
        { en: "I [am] a student in Tashkent.", uz: "Men Toshkentda talabaman." },
        { en: "He [is] a doctor in Samarkand.", uz: "U Samarqandda shifokor." },
        { en: "They [are] at school today.", uz: "Ular bugun maktabda." },
      ],
      warn: "✗ I student. → ✓ I [am] a student. Oʻzbekchada «Men talabaman» deymiz va alohida feʼl yoʻq — inglizchada am / is / are tushib qolmaydi.",
      tip: "Uch guruhni eslang: I → am; bitta odam yoki narsa (he, she, it, Ali, the book) → is; bir nechta (we, you, they) → are.",
    },
    {
      title: "Inkor: not",
      titleEn: "Negative",
      text: "«Emas» maʼnosi uchun am / is / are dan keyin not qoʻyiladi. Qisqa shakllari: is not → isn't, are not → aren't. «I amn't» degan shakl yoʻq — faqat I'm not.",
      formula: [{ text: "Ega" }, { text: "am / is / are", kind: "key" }, { text: "not", kind: "key" }, { text: "…", kind: "slot" }],
      table: {
        head: ["Ega", "Toʻliq shakl", "Qisqa shakl", "Oʻzbekcha"],
        rows: [
          ["I", "am not", "I'm not", "men … emasman"],
          ["he / she / it", "is not", "isn't", "u … emas"],
          ["you / we / they", "are not", "aren't", "siz / biz / ular … emas"],
        ],
        enCols: [0, 1, 2],
      },
      examples: [
        { en: "I [am not] tired.", uz: "Men charchagan emasman." },
        { en: "She [isn't] at home right now.", uz: "U hozir uyda emas." },
        { en: "We [aren't] late for the lesson.", uz: "Biz darsga kechikkanimiz yoʻq." },
      ],
      warn: "✗ He not is a teacher. → ✓ He [is not] a teacher. Not doim am / is / are dan keyin keladi, oldin emas.",
    },
    {
      title: "Savol va qisqa javob",
      titleEn: "Questions & short answers",
      text: "Savol tuzish uchun am / is / are egadan oldinga chiqadi — oʻzbekchadagi «-mi» qoʻshimchasining ishini shu joy almashuvi bajaradi. Qisqa javobda «Ha» bilan qisqa shakl ishlatilmaydi, «Yoʻq» bilan ishlatiladi.",
      formula: [{ text: "Am / Is / Are", kind: "key" }, { text: "Ega" }, { text: "…", kind: "slot" }, { text: "?" }],
      table: {
        head: ["Savol", "Ha", "Yoʻq"],
        rows: [
          ["Am I ready?", "Yes, you are.", "No, you aren't."],
          ["Is he / she / it ready?", "Yes, he is.", "No, he isn't."],
          ["Are you / we / they ready?", "Yes, we are.", "No, we aren't."],
        ],
        enCols: [0, 1, 2],
      },
      examples: [
        { en: "[Are] you a student?", uz: "Siz talabamisiz?" },
        { en: "[Is] Dilshod from Bukhara?", uz: "Dilshod Buxorodanmi?" },
        { en: "Yes, he [is]. / No, he [isn't].", uz: "Ha. / Yoʻq." },
      ],
      warn: "✗ Yes, he's. → ✓ Yes, he [is]. «Ha» qisqa javobida feʼl toʻliq yoziladi.",
    },
    {
      title: "Ega va toʻldiruvchi olmoshlari",
      titleEn: "I → me, he → him",
      text: "Feʼldan oldin, harakatni bajaruvchi sifatida ega olmoshi keladi: I, you, he, she, it, we, they. Feʼl yoki predlogdan keyin esa toʻldiruvchi olmoshi keladi: me, you, him, her, it, us, them. Oʻzbekchada bu farqni «-ni, -ga» qoʻshimchalari beradi.",
      formula: [{ text: "Ega olmoshi", kind: "key" }, { text: "feʼl" }, { text: "toʻldiruvchi olmoshi", kind: "key" }],
      table: {
        head: ["Ega", "Toʻldiruvchi", "Oʻzbekcha"],
        rows: [
          ["I", "me", "meni / menga"],
          ["you", "you", "sizni / sizga"],
          ["he", "him", "uni / unga (erkak)"],
          ["she", "her", "uni / unga (ayol)"],
          ["it", "it", "uni / unga (narsa, hayvon)"],
          ["we", "us", "bizni / bizga"],
          ["they", "them", "ularni / ularga"],
        ],
        enCols: [0, 1],
      },
      examples: [
        { en: "[I] saw Dilshod yesterday and talked to [him].", uz: "Men kecha Dilshodni koʻrdim va u bilan gaplashdim." },
        { en: "She gave [us] a book about Samarkand.", uz: "U bizga Samarqand haqida kitob berdi." },
        { en: "[They] invited [me] to the party.", uz: "Ular meni bazmga taklif qilishdi." },
      ],
      warn: "✗ Give I the book. → ✓ Give [me] the book. Feʼldan keyin I emas, me keladi.",
      tip: "Feʼldan oldin — I, he, she; feʼldan keyin — me, him, her.",
    },
    {
      title: "Egalik soʻzlari",
      titleEn: "my, your, his, her, its, our, their",
      text: "Bu soʻzlar narsa kimga tegishli ekanini koʻrsatadi va doim otdan oldin keladi: my book, our teacher. Ular yolgʻiz ishlatilmaydi va koʻplikda oʻzgarmaydi: my book, my books.",
      formula: [{ text: "my / your / his / her / its / our / their", kind: "key" }, { text: "ot", kind: "slot" }],
      table: {
        head: ["Olmosh", "Egalik", "Oʻzbekcha"],
        rows: [
          ["I", "my", "mening"],
          ["you", "your", "sizning"],
          ["he", "his", "uning (erkak)"],
          ["she", "her", "uning (ayol)"],
          ["it", "its", "uning (narsa, hayvon)"],
          ["we", "our", "bizning"],
          ["they", "their", "ularning"],
        ],
        enCols: [0, 1],
      },
      examples: [
        { en: "This is [my] new laptop.", uz: "Bu mening yangi noutbukim." },
        { en: "Aziza lost [her] keys in the park.", uz: "Aziza bogʻda kalitlarini yoʻqotib qoʻydi." },
        { en: "The cat ate [its] food quickly.", uz: "Mushuk ovqatini tez yeb qoʻydi." },
      ],
      warn: "Oʻzbekchada «uning» bitta, inglizchada uchta: his (erkak), her (ayol), its (narsa, hayvon). Egasiga qarang: «Rustam and [his] brother», «Aziza and [her] keys».",
      tip: "its = uning (✓ [Its] tail is long). it's = it is (✓ [It's] cold). Egalikda apostrof yoʻq.",
    },
    {
      title: "Egalik qoʻshimchasi ’s",
      titleEn: "Ali's car",
      text: "Odam yoki hayvonga tegishli narsani aytish uchun otga ’s qoʻshiladi: Ali's car — Alining mashinasi. -s bilan tugaydigan koʻplikka faqat apostrof qoʻyiladi: the boys' room. -s siz koʻplikka (children, women) yana ’s: children's toys.",
      formula: [{ text: "Ism / ot" }, { text: "'s", kind: "key" }, { text: "narsa", kind: "slot" }],
      examples: [
        { en: "This is [Anvar's] new office.", uz: "Bu Anvarning yangi idorasi." },
        { en: "The [children's] playground is safe.", uz: "Bolalarning oʻyin maydonchasi xavfsiz." },
        { en: "My [parents'] house is in Bukhara.", uz: "Ota-onamning uyi Buxoroda." },
      ],
      warn: "✗ The house of Anvar. → ✓ [Anvar's] house. Odamlar haqida of emas, ’s ishlatiladi.",
      tip: "Bitta odam → ’s (Ali's book). -s bilan tugagan koʻplik → ' (the teachers' room).",
    },
  ],
  examples: [
    {
      id: "positive",
      title: "Tasdiq",
      items: [
        { en: "Anvar [is] an engineer in Tashkent.", uz: "Anvar Toshkentda muhandis." },
        { en: "My parents [are] very kind.", uz: "Ota-onam juda mehribon." },
        { en: "I [am] ready for the English exam.", uz: "Men ingliz tili imtihoniga tayyorman." },
        { en: "Malika and Rustam [are] classmates.", uz: "Malika va Rustam sinfdosh." },
        { en: "It [is] a beautiful park near Chorsu.", uz: "Bu Chorsu yaqinidagi chiroyli bogʻ." },
      ],
    },
    {
      id: "negative",
      title: "Inkor",
      items: [
        { en: "Jasur [isn't] in the office today.", uz: "Jasur bugun idorada emas." },
        { en: "We [aren't] hungry right now.", uz: "Biz hozir och emasmiz." },
        { en: "I['m not] afraid of hard work.", uz: "Men ogʻir ishdan qoʻrqmayman." },
        { en: "The shops [aren't] open today.", uz: "Doʻkonlar bugun ochiq emas." },
        { en: "This laptop [isn't] expensive.", uz: "Bu noutbuk qimmat emas." },
      ],
    },
    {
      id: "questions",
      title: "Savol",
      items: [
        { en: "[Is] your brother a programmer? — Yes, he [is].", uz: "Akangiz dasturchimi? — Ha." },
        { en: "[Are] you from Fergana? — No, I['m not]. I'm from Andijan.", uz: "Siz Fargʻonadanmisiz? — Yoʻq, Andijondanman." },
        { en: "[Is] it cold in Charvak today?", uz: "Bugun Chorvoqda sovuqmi?" },
        { en: "Where [are] my keys?", uz: "Kalitlarim qayerda?" },
      ],
    },
    {
      id: "pronouns",
      title: "Olmoshlar",
      items: [
        { en: "[We] met [them] near Amir Timur Square.", uz: "Biz ularni Amir Temur maydoni yaqinida uchratdik." },
        { en: "Please call [me] when you arrive.", uz: "Yetib borganingizda menga qoʻngʻiroq qiling." },
        { en: "[He] bought a present for [her].", uz: "U qizga sovgʻa sotib oldi." },
        { en: "[They] always help [us] with homework.", uz: "Ular uy vazifasida doim bizga yordam berishadi." },
      ],
    },
    {
      id: "possessives",
      title: "Egalik",
      items: [
        { en: "[Our] English teacher lives in Tashkent.", uz: "Ingliz tili oʻqituvchimiz Toshkentda yashaydi." },
        { en: "Rustam and [his] brother are repairing the car.", uz: "Rustam va akasi mashinani taʼmirlashyapti." },
        { en: "What is [your] phone number?", uz: "Telefon raqamingiz nechchi?" },
        { en: "Where is [Malika's] school bag?", uz: "Malikaning maktab sumkasi qayerda?" },
        { en: "My [brother's] car is very fast.", uz: "Akamning mashinasi juda tez." },
        { en: "The [students'] results were excellent.", uz: "Talabalarning natijalari aʼlo boʻldi." },
      ],
    },
  ],
  quiz: [
    { prompt: "Jasur ___ a programmer.", uz: "Jasur — dasturchi.", options: ["am", "is", "are"], answer: 1, explain: "Jasur — bitta odam (he), shuning uchun is." },
    { prompt: "We ___ ready to start the lesson.", uz: "Biz darsni boshlashga tayyormiz.", options: ["is", "am", "are"], answer: 2, explain: "We (biz) bilan are." },
    {
      prompt: "Qaysi gap toʻgʻri?",
      uz: "Men Toshkentda shifokorman.",
      options: ["I doctor in Tashkent.", "I am doctor in Tashkent.", "I am a doctor in Tashkent."],
      answer: 2,
      explain: "Feʼl (am) kerak, kasbdan oldin esa a: I am a doctor.",
    },
    { prompt: "Is your mother at home? — No, she ___.", uz: "Onangiz uydami? — Yoʻq.", options: ["aren't", "isn't", "am not"], answer: 1, explain: "She bilan is → inkori isn't." },
    { prompt: "I ___ very tired after the trip.", uz: "Safardan keyin juda charchadim.", options: ["are", "is", "am"], answer: 2, explain: "I bilan faqat am." },
    { prompt: "___ your brothers students?", uz: "Akalaringiz talabami?", options: ["Is", "Are", "Am"], answer: 1, explain: "Brothers — koʻplik, savol Are bilan boshlanadi." },
    { prompt: "Are you ready? — Yes, ___.", uz: "Tayyormisiz? — Ha.", options: ["I'm", "I am", "I are"], answer: 1, explain: "«Ha» qisqa javobida qisqa shakl ishlatilmaydi: Yes, I am." },
    {
      prompt: "Qaysi gap notoʻgʻri?",
      options: ["I'm not a teacher.", "She isn't a nurse.", "He not is a student."],
      answer: 2,
      explain: "Not feʼldan keyin keladi: He is not (isn't) a student.",
    },
    { prompt: "I saw Nargiza and spoke to ___.", uz: "Nargizani koʻrdim va u bilan gaplashdim.", options: ["she", "her", "hers"], answer: 1, explain: "Predlogdan (to) keyin toʻldiruvchi olmoshi: her." },
    { prompt: "This is ___ new car; he bought it last week.", uz: "Bu uning yangi mashinasi.", options: ["his", "him", "he"], answer: 0, explain: "Otdan (car) oldin egalik soʻzi: his." },
    { prompt: "Look at that dog! ___ tail is very short.", uz: "Itga qarang! Uning dumi juda kalta.", options: ["It's", "Its", "It"], answer: 1, explain: "Egalik — its (apostrofsiz). It's = it is." },
    { prompt: "Where are ___ keys? I can't find them.", uz: "Kalitlarim qayerda?", options: ["me", "my", "I"], answer: 1, explain: "Otdan (keys) oldin my." },
    { prompt: "This is my ___ computer.", uz: "Bu akamning kompyuteri.", options: ["brother", "brother's", "brothers's"], answer: 1, explain: "Bitta odamga ’s qoʻshiladi: brother's." },
    { prompt: "They invited ___ to their house.", uz: "Ular bizni uylariga taklif qilishdi.", options: ["we", "our", "us"], answer: 2, explain: "Feʼldan (invited) keyin us." },
    { prompt: "The ___ coats are in the hall.", uz: "Ayollarning paltolari yoʻlakda.", options: ["women's", "womens'", "womans"], answer: 0, explain: "Women -s bilan tugamaydi, shuning uchun ’s: women's." },
    {
      prompt: "Qaysi gap toʻgʻri?",
      uz: "Bu Alining mashinasi.",
      options: ["This is Ali car.", "This is Alis car.", "This is Ali's car."],
      answer: 2,
      explain: "Odamga tegishli narsa — ’s: Ali's car.",
    },
  ],
};

export default lesson;
