import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import { rulesOf } from "./rules/index.ts";

/**
 * 1.1 To be: am / is / are (A1) — the first station. Since 2026-12-09 only the positive sentence: pronouns are A1-40,
 * questions and negatives A1-41 (the map follows the new A1 order). So every sentence uses ONLY am / is / are in a
 * statement; no my / your, this / that, 's. Criteria: docs/daraja-mezoni.md.
 */
export default lesson({
  intro: "Birinchi bekat: am / is / are. Avval qoidalar, keyin misollar, oxirida test.",
  rules: rulesOf("A1-01"),
  examples: [
    group("positive", "Tasdiq", [
      ex("I [am] from Fergana.", "Men Fargʻonadanman."),
      ex("He [is] a doctor.", "U shifokor."),
      ex("Malika [is] happy.", "Malika xursand."),
      ex("We [are] from Samarkand.", "Biz Samarqanddanmiz."),
      ex("They [are] at school.", "Ular maktabda."),
      ex("The car [is] new.", "Mashina yangi."),
    ]),
    group("about", "Ism, yosh, joy, holat", [
      ex("I [am] Aziz.", "Men Azizman."),
      ex("She [is] twenty.", "U yigirma yoshda."),
      ex("The shop [is] near.", "Doʻkon yaqin."),
      ex("Ali and Aziz [are] brothers.", "Ali bilan Aziz — aka-uka."),
      ex("The tea [is] hot.", "Choy issiq."),
    ]),
  ],
  quiz: [
    q("I ___ very hungry.", "Men juda ochman.", ["am", "is", "are"], 0, "I bilan faqat am."),
    q("She ___ from Namangan.", "U Namangandan.", ["am", "is", "are"], 1, "She (bitta odam) bilan is."),
    q("We ___ ready.", "Biz tayyormiz.", ["am", "is", "are"], 2, "We bilan are."),
    q("Aziz ___ at school.", "Aziz maktabda.", ["am", "is", "are"], 1, "Aziz — bitta odam (he), shuning uchun is."),
    q("Qaysi gap toʻgʻri?", "U dehqon.", ["He farmer.", "He is a farmer.", "He are a farmer."], 1, "Feʼl kerak: he bilan is."),
    q("Ali and Aziz ___ in the garden.", "Ali bilan Aziz bogʻda.", ["are", "is", "am"], 0, "Ikki kishi = they: are."),
    q("The weather ___ nice today.", "Bugun havo yaxshi.", ["is", "are", "am"], 0, "Weather bitta narsa (it): is."),
    q("I ___ twenty.", "Men yigirma yoshdaman.", ["am", "have", "is"], 0, "Yosh to be bilan aytiladi: I am twenty."),
    q("Qaysi gapda xato bor?", undefined, ["I am a teacher.", "She are a nurse.", "We are friends."], 1, "She bilan is: She is a nurse."),
    q("The books ___ on the table.", "Kitoblar stolda.", ["are", "is", "am"], 0, "Koʻplik (books) bilan are."),
  ],
  practice: {
    translate: [
      tr("U (ayol) Toshkentdan.", "She is from Tashkent."),
      tr("Laylo hozir maktabda.", "Laylo is at school now.", "Laylo is now at school."),
      tr("Biz charchadik.", "We are tired."),
      tr("Men Samarqanddanman.", "I am from Samarkand."),
      tr("Havo juda sovuq.", "The weather is very cold."),
    ],
    fix: [
      fix("The bus are late.", "The bus is late.", "Bitta avtobus — it: is."),
      fix("They is from Khiva.", "They are from Khiva.", "They bilan are."),
      fix("Malika and Aziz is here.", "Malika and Aziz are here.", "Ikki kishi (Malika and Aziz) = they: are."),
      fix("We students.", "We are students.", "Feʼl tushib qolgan: We are students."),
      fix("He from Khiva.", "He is from Khiva.", "Oʻzbekchada «-dan» yetadi, inglizchada is kerak."),
    ],
    order: [order("The car is very old."), order("Ali is a good driver."), order("We are in the park now.")],
    speaking: [
      speak("About you: name, age, city.", "Oʻzingiz haqingizda ayting: ism, yosh, shahar.", "I am Aziz. I am twenty. I am from Tashkent."),
      speak("Today: a feeling.", "Bugungi holatingiz.", "I am fine. / I am tired. / I am happy."),
      speak("The weather today?", "Bugun havo qanday?", "It is cold. / It is hot. / It is nice."),
    ],
  },
});
