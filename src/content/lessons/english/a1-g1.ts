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
      group("es", "-es / -ies", [ex("two [boxes]", "ikkita quti"), ex("three [buses]", "uchta avtobus"), ex("two [countries]", "ikkita mamlakat"), ex("two [babies]", "ikkita chaqaloq")]),
      group("irr", "Notoʻgʻri", [ex("two [men]", "ikkita erkak"), ex("three [women]", "uchta ayol"), ex("The [children] are hungry.", "Bolalar och."), ex("The [teeth] are white.", "Tishlar oq.")]),
      group("be", "is / are", [ex("The car [is] new.", "Mashina yangi."), ex("The cars [are] new.", "Mashinalar yangi."), ex("The women [are] teachers.", "Ayollar — oʻqituvchilar."), ex("The box [is] big.", "Quti katta.")]),
    ],
    quiz: [
      q("two ___", "ikkita kitob", ["book", "books", "bookes"], 1, "Raqamdan keyin koʻplik: books."),
      q("three ___", "uchta quti", ["boxs", "box", "boxes"], 2, "x bilan tugasa -es: boxes."),
      q("five ___", "beshta shahar", ["cities", "citys", "cityes"], 0, "Undosh + y → ies: cities."),
      q("The ___ are in the garden.", "Bolalar bogʻda.", ["childs", "children", "childrens"], 1, "child → children."),
      q("two ___", "ikkita ayol", ["womans", "womens", "women"], 2, "woman → women."),
      q("The books ___ new.", "Kitoblar yangi.", ["is", "are", "am"], 1, "Koʻplik bilan are."),
      q("The bus ___ big.", "Avtobus katta.", ["is", "are", "am"], 0, "Birlik bilan is."),
      q("Qaysi gap toʻgʻri?", "Ikkita erkak shu yerda.", ["Two man are here.", "Two mans are here.", "Two men are here."], 2, "man → men."),
    ],
    practice: {
      translate: [tr("uchta qiz", "three girls"), tr("toʻrtta qoʻl soati", "four watches"), tr("Erkaklar baland boʻyli.", "The men are tall.", "Men are tall."), tr("Doʻkonlar yopiq.", "The shops are closed.", "Shops are closed.")],
      fix: [
        fix("three child", "three children", "child — notoʻgʻri koʻplik: children."),
        fix("two foots", "two feet", "foot → feet (-s qoʻshilmaydi)."),
        fix("The dogs is small.", "The dogs are small.", "Koʻplik bilan are."),
        fix("five familys", "five families", "Undosh + y → -ies: families."),
      ],
      order: [order("The boys are not tired."), order("Are the apples red?"), order("The women are from Khiva.")],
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
      group("a", "a", [ex("It is [a] car.", "Bu mashina."), ex("He is [a] pilot.", "U uchuvchi."), ex("It is [a] big city.", "Bu katta shahar."), ex("I am [a] student.", "Men talabaman.")]),
      group("an", "an", [ex("It is [an] onion.", "Bu piyoz."), ex("It is [an] umbrella.", "Bu soyabon."), ex("She is [an] artist.", "U rassom."), ex("It is [an] old house.", "Bu eski uy.")]),
      group("pl", "Koʻplik — a yoʻq", [ex("They are students.", "Ular talaba."), ex("They are apples.", "Bular olmalar."), ex("We are doctors.", "Biz shifokormiz.")]),
    ],
    quiz: [
      q("She is ___ singer.", "U — qoʻshiqchi.", ["a", "an", "—"], 0, "Kasb oldidan a."),
      q("It is ___ elephant.", "Bu fil.", ["a", "an", "—"], 1, "elephant unli tovush bilan boshlanadi: an."),
      q("It is ___ egg.", "Bu tuxum.", ["an", "a", "—"], 0, "egg unli tovush: an."),
      q("He is ___ student.", "U talaba.", ["an", "—", "a"], 2, "student undosh tovush: a."),
      q("It is ___ old photo.", "Bu eski surat.", ["a", "an", "—"], 1, "old unli tovush bilan: an."),
      q("They are ___ doctors.", "Ular shifokor.", ["a", "an", "—"], 2, "Koʻplikda a yoʻq."),
      q("Qaysi gap toʻgʻri?", "U haydovchi.", ["He is driver.", "He is a driver.", "He is an driver."], 1, "Kasb oldidan a."),
      q("I am ___ hour late.", "Men bir soatga kechikdim.", ["a", "an", "—"], 1, "hour dagi h oʻqilmaydi: an hour."),
    ],
    practice: {
      translate: [tr("Bu apelsin.", "It is an orange."), tr("Bu qiziq kitob.", "It is an interesting book."), tr("Men hamshiraman.", "I am a nurse."), tr("Ular dehqonlar.", "They are farmers.")],
      fix: [
        fix("It is a ice cream.", "It is an ice cream.", "ice — unli tovush bilan boshlanadi: an."),
        fix("He is actor.", "He is an actor.", "Kasb oldida artikl: an actor (a — unli tovush oldida an)."),
        fix("We are a pupils.", "We are pupils.", "Koʻplik oldida a / an boʻlmaydi."),
        fix("She is a old woman.", "She is an old woman.", "Artikl keyingi soʻzga qaraydi: old — unli tovush, demak an."),
      ],
      order: [order("Aziz is a very good pupil."), order("Is Malika an actress?"), order("He is a good cook.")],
      speaking: [
        speak("Are you an artist?", "Siz rassommisiz?", "No, I am not. I am a student. / Yes, I am an artist."),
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
      group("the", "the", [ex("[The] shop is small.", "Doʻkon kichkina."), ex("[The] earth is round.", "Yer yumaloq."), ex("[The] teacher is here.", "Oʻqituvchi shu yerda."), ex("[The] shops are open.", "Doʻkonlar ochiq.")]),
      group("athe", "a → the", [ex("It is [a] house. [The] house is old.", "Bu uy. Uy eski."), ex("It is [an] apple. [The] apple is red.", "Bu olma. Olma qizil.")]),
      group("zero", "Artiklsiz", [ex("Samarkand is old.", "Samarqand qadimiy."), ex("Malika is a doctor.", "Malika shifokor."), ex("Apples are sweet.", "Olmalar shirin.")]),
    ],
    quiz: [
      q("___ sun is hot today.", "Bugun quyosh issiq.", ["A", "The", "—"], 1, "Quyosh yagona: the."),
      q("It is a cat. ___ cat is white.", "Bu mushuk. Mushuk oq.", ["A", "An", "The"], 2, "Ikkinchi marta: the."),
      q("___ Fergana is beautiful.", "Fargʻona chiroyli.", ["The", "—", "A"], 1, "Shahar nomi oldidan artikl yoʻq."),
      q("___ kitchen is clean.", "Oshxona toza.", ["The", "A", "An"], 0, "Qaysi oshxona — aniq (bizning uydagi): the."),
      q("Qaysi gap toʻgʻri?", "Quyosh sariq.", ["Sun is yellow.", "The sun is yellow.", "A sun is yellow."], 1, "Quyosh yagona: the."),
      q("___ Aziz is a teacher.", "Aziz — oʻqituvchi.", ["—", "The", "An"], 0, "Ism oldidan artikl yoʻq."),
      q("It is an egg. ___ egg is big.", "Bu tuxum. Tuxum katta.", ["An", "The", "A"], 1, "Ikkinchi marta: the."),
      q("Qaysi gapda xato bor?", undefined, ["The door is open.", "The Bukhara is old.", "The sun is hot."], 1, "Shahar nomi oldidan the yoʻq."),
    ],
    practice: {
      translate: [tr("Bu it. It katta.", "It is a dog. The dog is big."), tr("Derazalar ochiq.", "The windows are open."), tr("Gullar chiroyli.", "Flowers are beautiful.", "~The flowers are beautiful."), tr("Xiva — qadimiy shahar.", "Khiva is an old city.")],
      fix: [
        fix("Sky is grey today.", "The sky is grey today.", "Osmon bitta — the sky."),
        fix("Aziz is at the work.", "Aziz is at work.", "Tayyor ibora: at work (the yoʻq)."),
        fix("It is a phone. A phone is new.", "It is a phone. The phone is new.", "Ikkinchi marta aytilganda — the."),
        fix("Is the Laylo here?", "Is Laylo here?", "Ism oldida artikl yoʻq."),
      ],
      order: [order("The window is not open."), order("Is the shop open today?"), order("The bus is not here.")],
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
      group("hh", "his / her / its", [ex("[His] car is black.", "Uning mashinasi qora."), ex("[Her] mother is a teacher.", "Uning onasi oʻqituvchi."), ex("The cat is small. [Its] tail is long.", "Mushuk kichkina. Uning dumi uzun.")]),
      group("ot", "our / their", [ex("[Our] school is big.", "Maktabimiz katta."), ex("[Their] house is old.", "Ularning uyi eski."), ex("[Our] flat is small.", "Bizning kvartiramiz kichkina.")]),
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
      translate: [tr("Uning (ayol) ukasi uyda.", "Her brother is at home."), tr("Sizning mashinangiz qayerda?", "Where is your car?"), tr("Ularning qizi shifokor.", "Their daughter is a doctor."), tr("Bu it. Uning ismi Reks.", "It is a dog. Its name is Rex.", "~It is a dog. Its name is Reks.")],
      fix: [
        fix("She is my sister. His name is Laylo.", "She is my sister. Her name is Laylo.", "Ayol haqida — her."),
        fix("Ali and Malika are here. They car is new.", "Ali and Malika are here. Their car is new.", "«Ularning» — their (they emas)."),
        fix("The car is old. It's doors are blue.", "The car is old. Its doors are blue.", "«Uning» (narsa) — its; it's = it is."),
        fix("Is you bag black?", "Is your bag black?", "«Sizning» — your (you emas)."),
      ],
      order: [order("Is your sister a nurse?"), order("Our house is not big."), order("Their children are at home.")],
      speaking: [
        speak("What is your name?", "Ismingiz nima?", "My name is …"),
        speak("Is your house big?", "Uyingiz kattami?", "Yes, my house is big. / No, it is small."),
        speak("Is your teacher kind?", "Oʻqituvchingiz mehribonmi?", "Yes, my teacher is very kind."),
      ],
    },
  }),
};
