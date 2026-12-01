import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/**
 * A1 stations 02–05 (group 1). Every sentence uses only the grammar of its station and the stations before it
 * (docs/daraja-mezoni.md, order: manba/mavzular-tartibi.md). Rules after manba/testlar-toplam.md, checked 2026-11-30.
 */
export const g1: Record<string, StationLesson> = {
  // ── A1-02 Singular and plural nouns ── before: to be
  "A1-02": lesson({
    intro: "Bitta narsa — birlik, bir nechta — koʻplik. Inglizchada koʻplik deyarli doim soʻz oxiridagi -s bilan bilinadi.",
    rules: rulesOf("A1-02"),
    examples: [
      group("s", "-s", [ex("two [cats]", "ikkita mushuk"), ex("four [pens]", "toʻrtta ruchka"), ex("The [bags] are red.", "Sumkalar qizil.")]),
      group("es", "-es / -ies", [ex("two [boxes]", "ikkita quti"), ex("three [buses]", "uchta avtobus"), ex("five [cities]", "beshta shahar"), ex("two [babies]", "ikkita chaqaloq")]),
      group("irr", "Notoʻgʻri", [ex("two [men]", "ikkita erkak"), ex("three [women]", "uchta ayol"), ex("The [children] are at school.", "Bolalar maktabda."), ex("The [teeth] are white.", "Tishlar oq.")]),
      group("be", "is / are", [ex("The car [is] new.", "Mashina yangi."), ex("The cars [are] new.", "Mashinalar yangi."), ex("The women [are] teachers.", "Ayollar — oʻqituvchilar."), ex("The box [is] big.", "Quti katta.")]),
    ],
    quiz: [
      q("two ___", "ikkita kitob", ["book", "books", "bookes"], 1, "Raqamdan keyin koʻplik: books."),
      q("three ___", "uchta quti", ["boxs", "box", "boxes"], 2, "x bilan tugasa -es: boxes."),
      q("five ___", "beshta shahar", ["cities", "citys", "cityes"], 0, "Undosh + y → ies: cities."),
      q("The ___ are at school.", "Bolalar maktabda.", ["childs", "children", "childrens"], 1, "child → children."),
      q("two ___", "ikkita ayol", ["womans", "womens", "women"], 2, "woman → women."),
      q("The books ___ new.", "Kitoblar yangi.", ["is", "are", "am"], 1, "Koʻplik bilan are."),
      q("The bus ___ big.", "Avtobus katta.", ["is", "are", "am"], 0, "Birlik bilan is."),
      q("Qaysi gap toʻgʻri?", "Ikkita erkak shu yerda.", ["Two man are here.", "Two mans are here.", "Two men are here."], 2, "man → men."),
    ],
    practice: {
      translate: [tr("ikkita mushuk", "two cats"), tr("uchta avtobus", "three buses"), tr("Bolalar uyda.", "The children are at home.", "Children are at home."), tr("Kitoblar yangi.", "The books are new.")],
      fix: [
        fix("two book", "two books", "Raqamdan keyin -s."),
        fix("three childs", "three children", "child → children."),
        fix("The cars is new.", "The cars are new.", "Koʻplik bilan are."),
        fix("two boxs", "two boxes", "x bilan tugasa -es."),
      ],
      order: [order("The children are at school."), order("The books are new."), order("The women are teachers.")],
      speaking: [
        speak("Are the shops big in Tashkent?", "Toshkentda doʻkonlar kattami?", "Yes, they are. / No, they are not."),
        speak("Are the buses in Tashkent new?", "Toshkentdagi avtobuslar yangimi?", "Yes, they are new. / No, they are old."),
        speak("Are the children at school now?", "Bolalar hozir maktabdami?", "Yes, they are. / No, they are at home."),
      ],
    },
  }),

  // ── A1-03 Articles: a / an ── before: to be, plurals
  "A1-03": lesson({
    intro: "a / an — «bitta, qandaydir». Oʻzbekchada bunday soʻz yoʻq, shuning uchun u koʻp tushib qoladi.",
    rules: rulesOf("A1-03"),
    examples: [
      group("a", "a", [ex("It is [a] car.", "Bu mashina."), ex("He is [a] driver.", "U haydovchi."), ex("It is [a] big city.", "Bu katta shahar."), ex("I am [a] student.", "Men talabaman.")]),
      group("an", "an", [ex("It is [an] apple.", "Bu olma."), ex("It is [an] egg.", "Bu tuxum."), ex("She is [an] artist.", "U rassom."), ex("It is [an] old car.", "Bu eski mashina.")]),
      group("pl", "Koʻplik — a yoʻq", [ex("They are students.", "Ular talaba."), ex("They are apples.", "Bular olmalar."), ex("We are doctors.", "Biz shifokormiz.")]),
    ],
    quiz: [
      q("She is ___ teacher.", "U oʻqituvchi.", ["a", "an", "—"], 0, "Kasb oldidan a."),
      q("It is ___ apple.", "Bu olma.", ["a", "an", "—"], 1, "apple unli tovush: an."),
      q("It is ___ egg.", "Bu tuxum.", ["an", "a", "—"], 0, "egg unli tovush: an."),
      q("He is ___ student.", "U talaba.", ["an", "—", "a"], 2, "student undosh tovush: a."),
      q("It is ___ old car.", "Bu eski mashina.", ["a", "an", "—"], 1, "old unli tovush bilan: an."),
      q("They are ___ doctors.", "Ular shifokor.", ["a", "an", "—"], 2, "Koʻplikda a yoʻq."),
      q("Qaysi gap toʻgʻri?", "U haydovchi.", ["He is driver.", "He is a driver.", "He is an driver."], 1, "Kasb oldidan a."),
      q("I am ___ hour late.", "Men bir soatga kechikdim.", ["a", "an", "—"], 1, "hour dagi h oʻqilmaydi: an hour."),
    ],
    practice: {
      translate: [tr("U shifokor.", "She is a doctor.", "He is a doctor."), tr("Bu olma.", "It is an apple."), tr("Men talabaman.", "I am a student."), tr("Ular oʻqituvchi.", "They are teachers.")],
      fix: [
        fix("She is teacher.", "She is a teacher.", "Kasb oldidan a."),
        fix("It is a apple.", "It is an apple.", "Unli tovush: an."),
        fix("They are a students.", "They are students.", "Koʻplikda a yoʻq."),
        fix("It is an book.", "It is a book.", "Undosh tovush: a."),
      ],
      order: [order("She is a teacher."), order("It is an apple."), order("I am a student.")],
      speaking: [
        speak("Are you a student?", "Siz talabamisiz?", "Yes, I am a student. / No, I am a teacher."),
        speak("Are you a driver?", "Siz haydovchimisiz?", "No, I am not. I am a student. / Yes, I am a driver."),
        speak("Is Tashkent a big city?", "Toshkent katta shaharmi?", "Yes, it is a very big city."),
      ],
    },
  }),

  // ── A1-04 The and zero article ── before: to be, plurals, a/an
  "A1-04": lesson({
    intro: "the — «oʻsha, maʼlum». Qaysi biri ekanini ikkalamiz ham bilsak, the qoʻyiladi.",
    rules: rulesOf("A1-04"),
    examples: [
      group("the", "the", [ex("[The] door is open.", "Eshik ochiq."), ex("[The] moon is big.", "Oy katta."), ex("[The] teacher is here.", "Oʻqituvchi shu yerda."), ex("[The] shops are open.", "Doʻkonlar ochiq.")]),
      group("athe", "a → the", [ex("It is [a] house. [The] house is old.", "Bu uy. Uy eski."), ex("It is [an] apple. [The] apple is red.", "Bu olma. Olma qizil.")]),
      group("zero", "Artiklsiz", [ex("Samarkand is old.", "Samarqand qadimiy."), ex("Malika is a doctor.", "Malika shifokor."), ex("Apples are sweet.", "Olmalar shirin.")]),
    ],
    quiz: [
      q("___ sun is hot today.", "Bugun quyosh issiq.", ["A", "The", "—"], 1, "Quyosh yagona: the."),
      q("It is a cat. ___ cat is white.", "Bu mushuk. Mushuk oq.", ["A", "An", "The"], 2, "Ikkinchi marta: the."),
      q("___ Tashkent is big.", "Toshkent katta.", ["The", "—", "A"], 1, "Shahar nomi oldidan artikl yoʻq."),
      q("___ door is open.", "Eshik ochiq (xonadagi).", ["The", "A", "An"], 0, "Qaysi eshik — aniq: the."),
      q("Qaysi gap toʻgʻri?", "Oy katta.", ["Moon is big.", "The moon is big.", "A moon is big."], 1, "Oy yagona: the."),
      q("___ Aziz is a teacher.", "Aziz — oʻqituvchi.", ["—", "The", "An"], 0, "Ism oldidan artikl yoʻq."),
      q("It is an egg. ___ egg is big.", "Bu tuxum. Tuxum katta.", ["An", "The", "A"], 1, "Ikkinchi marta: the."),
      q("Qaysi gapda xato bor?", undefined, ["The door is open.", "The Bukhara is old.", "The sun is hot."], 1, "Shahar nomi oldidan the yoʻq."),
    ],
    practice: {
      translate: [tr("Quyosh issiq.", "The sun is hot."), tr("Eshik ochiq.", "The door is open."), tr("Samarqand qadimiy.", "Samarkand is old."), tr("Bu mushuk. Mushuk oq.", "It is a cat. The cat is white.")],
      fix: [
        fix("Sun is hot.", "The sun is hot.", "Yagona narsa: the."),
        fix("The Tashkent is big.", "Tashkent is big.", "Shahar nomida artikl yoʻq."),
        fix("It is a book. A book is new.", "It is a book. The book is new.", "Ikkinchi marta: the."),
        fix("The Aziz is here.", "Aziz is here.", "Ism oldidan artikl yoʻq."),
      ],
      order: [order("The door is open."), order("The sun is hot."), order("Tashkent is a big city.")],
      speaking: [
        speak("Is the sun hot today?", "Bugun quyosh issiqmi?", "Yes, it is. / No, it is not."),
        speak("Is Bukhara old?", "Buxoro qadimiymi?", "Yes, it is. Bukhara is very old."),
        speak("Is the teacher here?", "Oʻqituvchi shu yerdami?", "Yes, the teacher is here. / No, the teacher is not here."),
      ],
    },
  }),

  // ── A1-05 Possessive adjectives ── before: to be, plurals, articles
  "A1-05": lesson({
    intro: "my, your, his, her… — «kimning?» degan savolga javob. Ular doim otdan oldin keladi.",
    rules: rulesOf("A1-05"),
    examples: [
      group("my", "my / your", [ex("[My] name is Malika.", "Mening ismim Malika."), ex("[Your] book is here.", "Kitobingiz shu yerda."), ex("[My] parents are doctors.", "Ota-onam shifokor.")]),
      group("hh", "his / her / its", [ex("[His] car is black.", "Uning mashinasi qora."), ex("[Her] mother is a teacher.", "Uning onasi oʻqituvchi."), ex("The house is old. [Its] door is red.", "Uy eski. Uning eshigi qizil.")]),
      group("ot", "our / their", [ex("[Our] school is big.", "Maktabimiz katta."), ex("[Their] house is old.", "Ularning uyi eski."), ex("[Our] children are at school.", "Bolalarimiz maktabda.")]),
    ],
    quiz: [
      q("___ name is Aziz.", "Mening ismim Aziz.", ["I", "My", "Your"], 1, "Mening ismim — my name."),
      q("Malika is here. ___ bag is red.", "Uning sumkasi qizil.", ["His", "Her", "She"], 1, "Malika — ayol: her."),
      q("Ali is here. ___ car is new.", "Uning mashinasi yangi.", ["His", "Her", "He"], 0, "Ali — erkak: his."),
      q("We are students. ___ teacher is kind.", "Oʻqituvchimiz mehribon.", ["We", "Our", "Their"], 1, "we → our."),
      q("They are at home. ___ house is big.", "Ularning uyi katta.", ["Their", "They", "Our"], 0, "they → their."),
      q("The house is old. ___ door is red.", "Uning eshigi qizil.", ["Its", "His", "Her"], 0, "Narsa: its."),
      q("Qaysi gap toʻgʻri?", "Bu mening sumkam.", ["It is my bag.", "It is the my bag.", "It is I bag."], 0, "my + ot, artiklsiz."),
      q("___ children are at school.", "Bolalarimiz maktabda.", ["My", "Our", "Their"], 1, "Bolalarimiz = our children."),
    ],
    practice: {
      translate: [tr("Mening ismim Malika.", "My name is Malika."), tr("Uning (erkak) mashinasi yangi.", "His car is new."), tr("Uning (ayol) sumkasi qizil.", "Her bag is red."), tr("Bizning uyimiz katta.", "Our house is big.")],
      fix: [
        fix("I name is Aziz.", "My name is Aziz.", "Otdan oldin my."),
        fix("Malika and his mother are here.", "Malika and her mother are here.", "Ayol: her."),
        fix("They house is old.", "Their house is old.", "they → their."),
        fix("It is the my book.", "It is my book.", "my dan oldin the yoʻq."),
      ],
      order: [order("My name is Aziz."), order("Her bag is red."), order("Our teacher is kind.")],
      speaking: [
        speak("What is your name?", "Ismingiz nima?", "My name is …"),
        speak("Is your house big?", "Uyingiz kattami?", "Yes, my house is big. / No, it is small."),
        speak("Is your teacher kind?", "Oʻqituvchingiz mehribonmi?", "Yes, my teacher is very kind."),
      ],
    },
  }),
};
