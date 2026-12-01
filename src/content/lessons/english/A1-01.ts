import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/**
 * 1.1 To be + pronouns & possessives (A1) — the first station, so every sentence uses ONLY: am / is / are (+ not,
 * questions, short answers) and I…they; possessives (my, his…) are a separate topic. Criteria: docs/daraja-mezoni.md. Rules after manba/qoidalar.txt
 * (NotebookLM, 2026-11-30), simplified by hand. Book references are not shown on the site.
 */
const lesson: StationLesson = {
  intro: "Birinchi bekat: am / is / are. Avval qoidalar, keyin misollar, oxirida test.",
  rules: rulesOf("A1-01"),
  examples: [
    {
      id: "positive",
      title: "Tasdiq",
      items: [
        { en: "I [am] from Fergana.", uz: "Men Fargʻonadanman." },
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
        { en: "[Are] Aziz and Ali tired? — No, they [aren't].", uz: "Aziz va Ali charchadimi? — Yoʻq." },
        { en: "[Is] the book new? — Yes, it [is].", uz: "Kitob yangimi? — Ha." },
      ],
    },
  ],
  quiz: [
    { prompt: "I ___ very hungry.", uz: "Men juda ochman.", options: ["am", "is", "are"], answer: 0, explain: "I bilan faqat am." },
    { prompt: "She ___ from Namangan.", uz: "U Namangandan.", options: ["am", "is", "are"], answer: 1, explain: "She (bitta odam) bilan is." },
    { prompt: "We ___ ready.", uz: "Biz tayyormiz.", options: ["am", "is", "are"], answer: 2, explain: "We bilan are." },
    { prompt: "Aziz ___ a teacher.", uz: "Aziz — oʻqituvchi.", options: ["am", "is", "are"], answer: 1, explain: "Aziz — bitta odam (he), shuning uchun is." },
    {
      prompt: "Qaysi gap toʻgʻri?",
      uz: "U haydovchi.",
      options: ["He driver.", "He is a driver.", "He are a driver."],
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
      { uz: "U (ayol) Toshkentdan.", en: ["She is from Tashkent."] },
      { uz: "Siz Buxorodanmisiz?", en: ["Are you from Bukhara?"] },
      { uz: "Kitob eski emas.", en: ["The book is not old."] },
      { uz: "Laylo hozir maktabda.", en: ["Laylo is at school now.", "Laylo is now at school."] },
      { uz: "Biz charchadik.", en: ["We are tired."] },
    ],
    fix: [
      { wrong: "The bus are late.", right: ["The bus is late."], explain: "Bitta avtobus — it: is." },
      { wrong: "I not ready.", right: ["I am not ready."], explain: "am tushib qolgan: I am not." },
      { wrong: "The tea is hot?", right: ["Is the tea hot?"], explain: "Savolda is egadan oldinga chiqadi." },
      { wrong: "They is from Khiva.", right: ["They are from Khiva."], explain: "They bilan are." },
      { wrong: "Malika and Aziz is here.", right: ["Malika and Aziz are here."], explain: "Ikki kishi (Malika and Aziz) = they: are." },
    ],
    order: [
      { words: ["Is", "Aziz", "a", "good", "driver?"], answer: "Is Aziz a good driver?" },
      { words: ["We", "are", "not", "late", "today."], answer: "We are not late today." },
      { words: ["The", "car", "is", "very", "old."], answer: "The car is very old." },
    ],
    speaking: [
      { q: "Are you a student?", uz: "Siz talabamisiz?", sample: "Yes, I am. / No, I am not. I am a teacher." },
      { q: "Are you tired today?", uz: "Bugun charchadingizmi?", sample: "Yes, I am. / No, I am not." },
      { q: "Is it cold today?", uz: "Bugun sovuqmi?", sample: "Yes, it is. / No, it is not. It is hot." },
    ],
  },
};

export default lesson;
