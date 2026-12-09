import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/**
 * A1 stations added on 2026-12-09, when the first line was ordered by the user's plan (to be → pronouns → to be questions and
 * negatives → nouns → a / an → this / that …): A1-40 personal pronouns, A1-41 to be: questions and negatives (both were part
 * of A1-01 before). Each one uses only its own form + the stations before it (no my / your, this / that, 's yet).
 */
export const g9: Record<string, StationLesson> = {
  // ── A1-40 Personal pronouns
  "A1-40": lesson({
    intro: "Ikkinchi bekat: I, you, he, she, it, we, they — kim haqida gapirayotganimizni aytadigan yetti soʻz.",
    rules: rulesOf("A1-40"),
    examples: [
      group("one", "Bitta kishi yoki narsa", [
        ex("[I] am a driver.", "Men haydovchiman."),
        ex("[You] are very kind.", "Siz juda mehribonsiz."),
        ex("Aziz is here. [He] is tall.", "Aziz shu yerda. U novcha."),
        ex("Malika is happy. [She] is at home.", "Malika xursand. U uyda."),
        ex("The bag is red. [It] is big.", "Sumka qizil. U katta."),
      ]),
      group("many", "Bir nechta kishi yoki narsa", [
        ex("[We] are at school.", "Biz maktabdamiz."),
        ex("Ali and Aziz are brothers. [They] are students.", "Ali bilan Aziz — aka-uka. Ular talaba."),
        ex("The shoes are new. [They] are black.", "Tuflilar yangi. Ular qora."),
      ]),
      group("be", "Olmosh + am / is / are", [
        ex("[I am] hungry.", "Men ochman."),
        ex("[She is] a teacher.", "U oʻqituvchi."),
        ex("[They are] in the garden.", "Ular bogʻda."),
      ]),
    ],
    quiz: [
      q("Malika is a doctor. ___ is kind.", "Malika shifokor. U mehribon.", ["She", "He", "It"], 0, "Malika — ayol: she."),
      q("Aziz is here. ___ is a driver.", "Aziz shu yerda. U haydovchi.", ["He", "She", "They"], 0, "Aziz — erkak: he."),
      q("The books are new. ___ are cheap.", "Kitoblar yangi. Ular arzon.", ["They", "It", "We"], 0, "Koʻplik (books): they."),
      q("The cat is small. ___ is black.", "Mushuk kichkina. U qora.", ["It", "He", "They"], 0, "Hayvon yoki narsa: it."),
      q("Hello, Ali! ___ are very kind.", "Salom, Ali! Siz juda mehribonsiz.", ["You", "He", "I"], 0, "Suhbatdosh — you."),
      q("Aziz and Ali are brothers. ___ are tall.", "Aziz bilan Ali — aka-uka. Ular novcha.", ["They", "He", "We"], 0, "Ikki kishi: they."),
      q("___ am happy today.", "Bugun xursandman.", ["I", "You", "She"], 0, "am faqat I bilan."),
      q("Aziz va men (ikkimiz) talabamiz: ___ are students.", undefined, ["We", "They", "You"], 0, "Gapiruvchi ham kirsa — we."),
      q("Qaysi gapda xato bor?", undefined, ["I am a driver.", "Is a student.", "They are at home."], 1, "Ega tushib qolgan: She is a student."),
      q("The tea is hot. ___ is very good.", "Choy issiq. U juda yaxshi.", ["It", "She", "They"], 0, "Narsa: it."),
    ],
    practice: {
      translate: [tr("Biz doʻstmiz.", "We are friends."), tr("U (ayol) shifokor.", "She is a doctor."), tr("Ular uyda.", "They are at home."), tr("U (mushuk) kichkina.", "It is small."), tr("Men toʻqman.", "I am full.")],
      fix: [
        fix("Am tired.", "I am tired.", "Ega tushib qolgan: I am tired."),
        fix("Malika is a doctor. He is kind.", "She is kind.", "Malika — ayol: she."),
        fix("The car is new. He is red.", "It is red.", "Mashina — narsa: it."),
        fix("I is at home.", "I am at home.", "I bilan faqat am."),
        fix("Aziz and Ali are brothers. She are tall.", "They are tall.", "Ikki kishi: they are."),
      ],
      order: [order("She is a very kind nurse."), order("We are very happy today."), order("They are very tired.")],
      speaking: [
        speak("A friend: name, age, job.", "Doʻstingiz haqida ayting.", "He is Ali. He is a student. He is twenty."),
        speak("A family: who are they?", "Oilangiz haqida ayting.", "We are four. We are happy."),
        speak("A phone: colour, size?", "Telefoningiz haqida ayting.", "It is new. It is black."),
      ],
    },
  }),

  // ── A1-41 To be: questions and negatives
  "A1-41": lesson({
    intro: "Uchinchi bekat: am / is / are bilan inkor (not) va savol. Qisqa shakllar ham shu yerda.",
    rules: rulesOf("A1-41"),
    examples: [
      group("negative", "Inkor", [
        ex("I [am not] hungry.", "Men och emasman."),
        ex("He [is not] a teacher.", "U oʻqituvchi emas."),
        ex("It [isn't] cold.", "Sovuq emas."),
        ex("You [aren't] late.", "Siz kechikmadingiz."),
        ex("They [aren't] at home.", "Ular uyda emas."),
      ]),
      group("questions", "Savol", [
        ex("[Are] you tired? — Yes, I [am].", "Charchadingizmi? — Ha."),
        ex("[Is] he a teacher? — No, he [isn't].", "U oʻqituvchimi? — Yoʻq."),
        ex("[Is] she a doctor? — Yes, she [is].", "U shifokormi? — Ha."),
        ex("[Are] Aziz and Ali tired? — No, they [aren't].", "Aziz bilan Ali charchadimi? — Yoʻq."),
        ex("[Is] the book new? — Yes, it [is].", "Kitob yangimi? — Ha."),
      ]),
      group("wh", "Savol soʻzi bilan", [
        ex("Where [are] you from?", "Siz qayerdansiz?"),
        ex("How old [is] she?", "U necha yoshda?"),
        ex("Where [is] the bank?", "Bank qayerda?"),
      ]),
    ],
    quiz: [
      q("They ___ at school.", "Ular maktabda emas.", ["are not", "is not", "am not"], 0, "They bilan are → are not."),
      q("Qaysi gapda xato bor?", undefined, ["I am not tired.", "He not is at home.", "We are not late."], 1, "Not feʼldan keyin keladi: He is not at home."),
      q("___ you a student?", "Siz talabamisiz?", ["Are", "Is", "Am"], 0, "You bilan are; savolda u oldinga chiqadi."),
      q("Is Malika at home? — Yes, she ___.", "Malika uydami? — Ha.", ["is", "are", "am"], 0, "She bilan is: Yes, she is."),
      q("Are they at school? — No, they ___.", "Ular maktabdami? — Yoʻq.", ["aren't", "isn't", "am not"], 0, "They bilan are → aren't."),
      q("Malika ___ at home.", "Malika uyda emas.", ["isn't", "aren't", "am not"], 0, "She bilan is → isn't."),
      q("I ___ a doctor.", "Men shifokor emasman.", ["am not", "isn't", "aren't"], 0, "I bilan: am not (amn't yoʻq)."),
      q("___ Aziz and Ali in the garden?", "Aziz bilan Ali bogʻdami?", ["Are", "Is", "Am"], 0, "Ikki kishi = they: Are."),
      q("How ___ the children?", "Bolalar qandaymi?", ["are", "is", "am"], 0, "You bilan are."),
      q("Is the shop open? — No, it ___.", "Doʻkon ochiqmi? — Yoʻq.", ["isn't", "aren't", "not"], 0, "It bilan is → isn't."),
    ],
    practice: {
      translate: [tr("Siz Buxorodanmisiz?", "Are you from Bukhara?"), tr("Kitob eski emas.", "The book is not old.", "The book isn't old."), tr("Biz kechikmadik.", "We are not late.", "We aren't late."), tr("Ali shifokor emas.", "Ali is not a doctor.", "Ali isn't a doctor."), tr("Mashina yangimi?", "Is the car new?")],
      fix: [
        fix("I not ready.", "I am not ready.", "am tushib qolgan: I am not."),
        fix("The tea is hot?", "Is the tea hot?", "Savolda is egadan oldinga chiqadi."),
        fix("Are he at work?", "Is he at work?", "He bilan is."),
        fix("Are you ready? — Yes, I'm.", "Yes, I am.", "Ijobiy qisqa javobda am qisqarmaydi."),
        fix("She not is a nurse.", ["She is not a nurse.", "She isn't a nurse."], "Not feʼldan keyin keladi."),
      ],
      order: [order("Is Aziz a good driver?"), order("The tea is not sweet today."), order("Where are they from?")],
      speaking: [
        speak("Are you a student?", "Siz talabamisiz?", "Yes, I am. / No, I am not. I am a teacher."),
        speak("Are you tired today?", "Bugun charchadingizmi?", "Yes, I am. / No, I am not."),
        speak("Is it cold today?", "Bugun sovuqmi?", "Yes, it is. / No, it is not. It is hot."),
      ],
    },
  }),
};
