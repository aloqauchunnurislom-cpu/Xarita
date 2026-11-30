import type { StationLesson } from "../types";

/** 1.1 To be + pronouns & possessives (A1). Draft written 2026-11-29 for choosing the lesson template. */
const lesson: StationLesson = {
  intro: "Avval qoidalarni oʻqing, keyin misollarni koʻring va oxirida oʻzingizni sinab koʻring.",
  rules: [
    {
      title: "To be nima?",
      titleEn: "What is “to be”?",
      text: "To be — «boʻlmoq» feʼli. Oʻzbek tilida koʻpincha feʼlsiz gapiramiz: «Men talabaman», «U uyda». Ingliz tilida esa gapda feʼl boʻlishi shart — shu joyga am, is yoki are qoʻyiladi.",
      formula: [{ text: "Ega" }, { text: "am / is / are", kind: "key" }, { text: "kim? qanday? qayerda?", kind: "slot" }],
      examples: [
        { en: "I [am] a student.", uz: "Men talabaman." },
        { en: "She [is] at home.", uz: "U uyda." },
        { en: "We [are] happy.", uz: "Biz xursandmiz." },
      ],
      warn: "«She teacher» deyish xato — feʼl tushib qolgan. Toʻgʻrisi: «She [is] a teacher».",
    },
    {
      title: "Qaysi olmoshga qaysi shakl?",
      titleEn: "am, is, are",
      text: "To be uchta shaklda keladi. Qaysi biri kerakligini ega (olmosh) belgilaydi. Ogʻzaki nutqda koʻpincha qisqa shakli ishlatiladi.",
      table: {
        head: ["Olmosh", "To be", "Qisqa shakl", "Oʻzbekcha"],
        rows: [
          ["I", "am", "I'm", "men"],
          ["you", "are", "you're", "sen / siz"],
          ["he", "is", "he's", "u (erkak)"],
          ["she", "is", "she's", "u (ayol)"],
          ["it", "is", "it's", "u (narsa, hayvon)"],
          ["we", "are", "we're", "biz"],
          ["they", "are", "they're", "ular"],
        ],
        enCols: [0, 1, 2],
      },
      switcher: {
        label: "Olmoshni tanlang — gap oʻzgaradi:",
        options: [
          { key: "I", en: "I [am] ready.", uz: "Men tayyorman." },
          { key: "you", en: "You [are] ready.", uz: "Siz tayyorsiz." },
          { key: "he", en: "He [is] ready.", uz: "U tayyor." },
          { key: "she", en: "She [is] ready.", uz: "U tayyor." },
          { key: "it", en: "It [is] ready.", uz: "U (narsa) tayyor." },
          { key: "we", en: "We [are] ready.", uz: "Biz tayyormiz." },
          { key: "they", en: "They [are] ready.", uz: "Ular tayyor." },
        ],
      },
      tip: "Ism yoki bitta narsa — is: «Ali [is] tall», «The book [is] new». Bir nechta — are: «Ali and Vali [are] tall», «The books [are] new».",
    },
    {
      title: "Inkor gap",
      titleEn: "Negative: not",
      text: "«Emas» maʼnosi uchun to be dan keyin not qoʻyiladi. Qisqa shakllari: is not → isn't, are not → aren't, I am not → I'm not.",
      formula: [{ text: "Ega" }, { text: "am / is / are", kind: "key" }, { text: "not", kind: "key" }, { text: "…", kind: "slot" }],
      examples: [
        { en: "I [am not] tired.", uz: "Men charchagan emasman." },
        { en: "He [isn't] at school.", uz: "U maktabda emas." },
        { en: "They [aren't] late.", uz: "Ular kech qolmagan." },
      ],
      warn: "«I amn't» degan shakl yoʻq. Faqat: «I [am not]» yoki «I['m not]».",
    },
    {
      title: "Savol gap",
      titleEn: "Questions",
      text: "Savolda to be eganing oldiga chiqadi. Oʻzbekchadagi «-mi» qoʻshimchasining oʻrnini mana shu joy almashuvi bajaradi.",
      formula: [{ text: "Am / Is / Are", kind: "key" }, { text: "Ega" }, { text: "…", kind: "slot" }, { text: "?" }],
      examples: [
        { en: "[Are] you a student?", uz: "Siz talabamisiz?" },
        { en: "[Is] he from Tashkent?", uz: "U Toshkentdanmi?" },
        { en: "Where [is] your bag?", uz: "Sumkangiz qayerda?" },
      ],
      tip: "Qisqa javob: «Yes, I [am]. / No, I['m not].», «Yes, she [is]. / No, she [isn't].». «Ha» javobida qisqa shakl ishlatilmaydi: «Yes, I'm» emas, «Yes, I [am]».",
    },
    {
      title: "Egalik soʻzlari",
      titleEn: "my, your, his, her…",
      text: "«Kimning?» degan savolga javob beradi. Egalik soʻzi narsadan oldin keladi va oʻzgarmaydi: my book, my books.",
      table: {
        head: ["Olmosh", "Egalik", "Misol", "Oʻzbekcha"],
        rows: [
          ["I", "my", "my book", "mening kitobim"],
          ["you", "your", "your name", "sizning ismingiz"],
          ["he", "his", "his car", "uning (erkak) mashinasi"],
          ["she", "her", "her bag", "uning (ayol) sumkasi"],
          ["it", "its", "its colour", "uning (narsa) rangi"],
          ["we", "our", "our house", "bizning uyimiz"],
          ["they", "their", "their teacher", "ularning oʻqituvchisi"],
        ],
        enCols: [0, 1, 2],
      },
      warn: "Oʻzbekchada «uning» bitta, inglizchada uchta: his (erkak), her (ayol), its (narsa, hayvon). Egasiga qarang: «Ali and [his] sister», «Malika and [her] brother».",
      tip: "it's = it is («[It's] cold»), its = uning («The cat drinks [its] milk»). Apostrof — faqat «it is» ning qisqasida.",
    },
  ],
  examples: [
    {
      id: "positive",
      title: "Tasdiq",
      items: [
        { en: "I [am] from Samarkand.", uz: "Men Samarqanddanman." },
        { en: "My name [is] Aziz.", uz: "Mening ismim Aziz." },
        { en: "She [is] my sister.", uz: "U mening singlim." },
        { en: "They [are] in the classroom.", uz: "Ular sinfda." },
        { en: "It [is] cold today.", uz: "Bugun sovuq." },
        { en: "We [are] friends.", uz: "Biz doʻstmiz." },
      ],
    },
    {
      id: "negative",
      title: "Inkor",
      items: [
        { en: "[I'm not] hungry.", uz: "Men och emasman." },
        { en: "He [isn't] a doctor.", uz: "U shifokor emas." },
        { en: "We [aren't] at home.", uz: "Biz uyda emasmiz." },
        { en: "It [isn't] my phone.", uz: "Bu mening telefonim emas." },
        { en: "You [aren't] late.", uz: "Siz kech qolmadingiz." },
      ],
    },
    {
      id: "questions",
      title: "Savol",
      items: [
        { en: "[Are] you tired?", uz: "Charchadingizmi?" },
        { en: "[Is] this your bag?", uz: "Bu sizning sumkangizmi?" },
        { en: "Where [is] your brother?", uz: "Akangiz qayerda?" },
        { en: "[Is] she a teacher? — Yes, she [is].", uz: "U oʻqituvchimi? — Ha." },
        { en: "[Are] they from Bukhara? — No, they [aren't].", uz: "Ular Buxorodanmi? — Yoʻq." },
      ],
    },
    {
      id: "possessives",
      title: "Egalik",
      items: [
        { en: "[His] name is Timur.", uz: "Uning ismi Temur." },
        { en: "[Her] phone is new.", uz: "Uning telefoni yangi." },
        { en: "[Our] teacher is kind.", uz: "Bizning oʻqituvchimiz mehribon." },
        { en: "[Their] house is big.", uz: "Ularning uyi katta." },
        { en: "The cat is hungry. [Its] bowl is empty.", uz: "Mushuk och. Uning idishi boʻsh." },
        { en: "Is this [your] pen?", uz: "Bu sizning ruchkangizmi?" },
      ],
    },
  ],
  quiz: [
    { prompt: "She ___ a doctor.", uz: "U shifokor.", options: ["am", "is", "are"], answer: 1, explain: "She (u) bilan — is." },
    { prompt: "I ___ 20 years old.", uz: "Men 20 yoshdaman.", options: ["am", "is", "are"], answer: 0, explain: "I bilan faqat am. Yosh ham to be bilan aytiladi: I am 20." },
    {
      prompt: "Qaysi gap toʻgʻri?",
      uz: "U oʻqituvchi.",
      options: ["He teacher.", "He is teacher.", "He is a teacher."],
      answer: 2,
      explain: "Feʼl (is) kerak, kasbdan oldin esa a: He is a teacher.",
    },
    { prompt: "They ___ at school today.", uz: "Ular bugun maktabda emas.", options: ["isn't", "aren't", "amn't"], answer: 1, explain: "They bilan are → inkori aren't. «amn't» degan shakl yoʻq." },
    { prompt: "___ you hungry?", uz: "Och qoldingizmi?", options: ["Is", "Am", "Are"], answer: 2, explain: "You bilan are; savolda u gap boshiga chiqadi." },
    {
      prompt: "Is he your brother? — Yes, he ___.",
      options: ["is", "'s", "are"],
      answer: 0,
      explain: "«Ha» qisqa javobida qisqa shakl ishlatilmaydi: Yes, he is.",
    },
    { prompt: "Malika loves ___ cat.", uz: "Malika mushugini yaxshi koʻradi.", options: ["his", "her", "its"], answer: 1, explain: "Malika — ayol, demak her." },
    { prompt: "This is Ali and ___ sister.", uz: "Bu Ali va uning singlisi.", options: ["his", "her", "their"], answer: 0, explain: "Ega — Ali (erkak), demak his." },
    {
      prompt: "The dog is hungry. ___ bowl is empty.",
      uz: "It och. Uning idishi boʻsh.",
      options: ["It's", "Its", "His"],
      answer: 1,
      explain: "Hayvonga tegishli — its. It's = it is, bu yerda mos emas.",
    },
    { prompt: "We are students. ___ teacher is from London.", uz: "Biz talabamiz. Oʻqituvchimiz Londondan.", options: ["Our", "Their", "We"], answer: 0, explain: "We → our (bizning)." },
  ],
};

export default lesson;
