import type { StationLesson } from "../types.ts";

/**
 * 1.1 To be + pronouns & possessives (A1) — the first station, so every sentence uses ONLY: am / is / are (+ not,
 * questions, short answers) and I…they; possessives (my, his…) are a separate topic. Criteria: docs/daraja-mezoni.md. Rules after manba/qoidalar.txt
 * (NotebookLM, 2026-11-30), simplified by hand. Book references are not shown on the site.
 */
const lesson: StationLesson = {
  intro: "Birinchi bekat: am / is / are. Avval qoidalar, keyin misollar, oxirida test.",
  rules: [
    {
      title: "To be: am, is, are",
      titleEn: "I am, he is, we are",
      text: "Inglizcha gapda doim feʼl boʻlishi kerak. Gapda harakat boʻlmasa — kimligimiz, qanday ekanimiz yoki qayerdaligimiz haqida gapirsak — feʼl oʻrnida to be keladi. Oʻzbekchada buni qoʻshimcha bildiradi: «Men talaba-man». Inglizchada esa alohida soʻz: «I am a student». Qaysi soʻz kelishi egaga bogʻliq: I — am, he / she / it — is, you / we / they — are.",
      formula: [{ text: "Ega" }, { text: "am / is / are", kind: "key" }, { text: "kim? qanday? qayerda?", kind: "slot" }],
      switcher: {
        label: "Olmoshni bosing — uning yoʻli koʻrinadi:",
        targets: ["am", "is", "are"],
        options: [
          { key: "I", to: 0, en: "I [am] a student.", uz: "Men talabaman." },
          { key: "he", to: 1, en: "He [is] a teacher.", uz: "U oʻqituvchi." },
          { key: "she", to: 1, en: "She [is] a doctor.", uz: "U shifokor." },
          { key: "it", to: 1, en: "It [is] big.", uz: "U katta." },
          { key: "you", to: 2, en: "You [are] happy.", uz: "Siz xursandsiz." },
          { key: "we", to: 2, en: "We [are] at home.", uz: "Biz uydamiz." },
          { key: "they", to: 2, en: "They [are] at school.", uz: "Ular maktabda." },
        ],
      },
      examples: [
        { en: "I [am] from Tashkent.", uz: "Men Toshkentdanman." },
        { en: "Ali [is] a teacher.", uz: "Ali — oʻqituvchi." },
        { en: "The book [is] new.", uz: "Kitob yangi." },
      ],
      warn: "✗ I student. → ✓ I [am] a student. Oʻzbekchada alohida feʼl yoʻq, inglizchada am / is / are tushib qolmaydi.",
      tip: "Oʻzbekcha «u» inglizchada uchta: he (Ali), she (Malika), it (narsa, hayvon). Bitta odam yoki narsa → is, bir nechta (Ali and Malika, the books) → are.",
    },
    {
      title: "Inkor: not",
      titleEn: "I am not, he is not",
      text: "«Emas» deyish uchun am / is / are dan keyin not qoʻyiladi. Ogʻzaki nutqda is not → isn't, are not → aren't deb qisqartiriladi.",
      formula: [{ text: "Ega" }, { text: "am / is / are", kind: "key" }, { text: "not", kind: "key" }, { text: "…", kind: "slot" }],
      table: {
        head: ["Ega", "Inkor", "Qisqasi", "Oʻzbekcha"],
        rows: [
          ["I", "am not", "I'm not", "men … emasman"],
          ["he / she / it", "is not", "isn't", "u … emas"],
          ["you / we / they", "are not", "aren't", "siz / biz / ular … emas"],
        ],
        enCols: [0, 1, 2],
      },
      examples: [
        { en: "I [am not] tired.", uz: "Men charchamaganman." },
        { en: "She [is not] at home.", uz: "U uyda emas." },
        { en: "We [aren't] late.", uz: "Biz kechikmadik." },
      ],
      warn: "✗ He not is a teacher. → ✓ He [is not] a teacher. Not doim am / is / are dan keyin keladi.",
    },
    {
      title: "Savol va qisqa javob",
      titleEn: "Is he…? Are you…?",
      text: "Savol uchun am / is / are egadan oldinga chiqadi. Oʻzbekchadagi «-mi» qoʻshimchasining ishini shu joy almashuvi bajaradi. Javob qisqa boʻladi: Yes, I am. / No, I am not.",
      formula: [{ text: "Am / Is / Are", kind: "key" }, { text: "Ega" }, { text: "…", kind: "slot" }, { text: "?" }],
      table: {
        head: ["Savol", "Ha", "Yoʻq"],
        rows: [
          ["Are you a student?", "Yes, I am.", "No, I am not."],
          ["Is he a teacher?", "Yes, he is.", "No, he isn't."],
          ["Are they at home?", "Yes, they are.", "No, they aren't."],
        ],
        enCols: [0, 1, 2],
      },
      examples: [
        { en: "[Are] you a student?", uz: "Siz talabamisiz?" },
        { en: "[Is] Malika at school?", uz: "Malika maktabdami?" },
        { en: "[Is] it cold?", uz: "Sovuqmi?" },
      ],
      warn: "✗ You are a student? → ✓ [Are] you a student? Savolda soʻz tartibi oʻzgaradi.",
    },
  ],
  examples: [
    {
      id: "positive",
      title: "Tasdiq",
      items: [
        { en: "I [am] a student.", uz: "Men talabaman." },
        { en: "He [is] a doctor.", uz: "U shifokor." },
        { en: "Malika [is] happy.", uz: "Malika xursand." },
        { en: "We [are] from Samarkand.", uz: "Biz Samarqanddanmiz." },
        { en: "They [are] at school.", uz: "Ular maktabda." },
        { en: "The car [is] new.", uz: "Mashina yangi." },
      ],
    },
    {
      id: "negative",
      title: "Inkor",
      items: [
        { en: "I [am not] hungry.", uz: "Men och emasman." },
        { en: "He [is not] a teacher.", uz: "U oʻqituvchi emas." },
        { en: "It [isn't] cold.", uz: "Sovuq emas." },
        { en: "You [aren't] late.", uz: "Siz kechikmadingiz." },
        { en: "They [aren't] at home.", uz: "Ular uyda emas." },
      ],
    },
    {
      id: "questions",
      title: "Savol",
      items: [
        { en: "[Are] you tired? — Yes, I [am].", uz: "Charchadingizmi? — Ha." },
        { en: "[Is] he a teacher? — No, he [isn't].", uz: "U oʻqituvchimi? — Yoʻq." },
        { en: "[Is] she a doctor? — Yes, she [is].", uz: "U shifokormi? — Ha." },
        { en: "[Are] they at school? — No, they [aren't].", uz: "Ular maktabdami? — Yoʻq." },
        { en: "[Is] the book new? — Yes, it [is].", uz: "Kitob yangimi? — Ha." },
      ],
    },
  ],
  quiz: [
    { prompt: "I ___ a student.", uz: "Men talabaman.", options: ["am", "is", "are"], answer: 0, explain: "I bilan faqat am." },
    { prompt: "She ___ a doctor.", uz: "U shifokor.", options: ["am", "is", "are"], answer: 1, explain: "She (bitta odam) bilan is." },
    { prompt: "We ___ at home.", uz: "Biz uydamiz.", options: ["am", "is", "are"], answer: 2, explain: "We bilan are." },
    { prompt: "Aziz ___ a teacher.", uz: "Aziz — oʻqituvchi.", options: ["am", "is", "are"], answer: 1, explain: "Aziz — bitta odam (he), shuning uchun is." },
    {
      prompt: "Qaysi gap toʻgʻri?",
      uz: "U oʻqituvchi.",
      options: ["He teacher.", "He is a teacher.", "He are a teacher."],
      answer: 1,
      explain: "Feʼl kerak: he bilan is.",
    },
    { prompt: "They ___ at school.", uz: "Ular maktabda emas.", options: ["is not", "am not", "are not"], answer: 2, explain: "They bilan are → are not." },
    {
      prompt: "Qaysi gapda xato bor?",
      options: ["I am not tired.", "He not is at home.", "We are not late."],
      answer: 1,
      explain: "Not feʼldan keyin keladi: He is not at home.",
    },
    { prompt: "___ you a student?", uz: "Siz talabamisiz?", options: ["Am", "Is", "Are"], answer: 2, explain: "You bilan are; savolda u oldinga chiqadi." },
    { prompt: "Is Malika at home? — Yes, she ___.", uz: "Malika uydami? — Ha.", options: ["is", "are", "am"], answer: 0, explain: "She bilan is: Yes, she is." },
    {
      prompt: "Malika is a doctor. ___ is very kind.",
      uz: "Malika shifokor. U juda mehribon.",
      options: ["He", "She", "It"],
      answer: 1,
      explain: "Malika — ayol: she. Oʻzbekcha «u» inglizchada he / she / it boʻladi.",
    },
    { prompt: "Are they at school? — No, they ___.", uz: "Ular maktabdami? — Yoʻq.", options: ["isn't", "aren't", "am not"], answer: 1, explain: "They bilan are → aren't." },
  ],
  practice: {
    translate: [
      { uz: "Men talabaman.", en: ["I am a student."] },
      { uz: "U shifokor emas.", en: ["He is not a doctor.", "She is not a doctor."] },
      { uz: "Siz tayyormisiz?", en: ["Are you ready?"] },
      { uz: "Biz uydamiz.", en: ["We are at home."] },
      { uz: "Ular maktabda emas.", en: ["They are not at school."] },
    ],
    fix: [
      { wrong: "I is a teacher.", right: ["I am a teacher."], explain: "I bilan am." },
      { wrong: "They is happy.", right: ["They are happy."], explain: "They bilan are." },
      { wrong: "She not is at home.", right: ["She is not at home."], explain: "Not feʼldan keyin keladi." },
      { wrong: "You are tired?", right: ["Are you tired?"], explain: "Savolda are oldinga chiqadi." },
      { wrong: "Aziz doctor.", right: ["Aziz is a doctor."], explain: "Feʼl tushib qolgan: is." },
    ],
    order: [
      { words: ["I", "am", "a", "student."], answer: "I am a student." },
      { words: ["She", "is", "not", "at", "home."], answer: "She is not at home." },
      { words: ["Are", "you", "ready?"], answer: "Are you ready?" },
    ],
    speaking: [
      { q: "Are you a student?", uz: "Siz talabamisiz?", sample: "Yes, I am. / No, I am not. I am a teacher." },
      { q: "Are you tired today?", uz: "Bugun charchadingizmi?", sample: "Yes, I am. / No, I am not." },
      { q: "Is it cold today?", uz: "Bugun sovuqmi?", sample: "Yes, it is. / No, it is not. It is hot." },
    ],
  },
};

export default lesson;
