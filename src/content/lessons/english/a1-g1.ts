import { ex, fix, formula, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";

/**
 * A1 stations 02–05 (group 1). Every sentence uses only the grammar of its station and the stations before it
 * (docs/daraja-mezoni.md, order: manba/mavzular-tartibi.md). Rules after manba/testlar-toplam.md, checked 2026-11-30.
 */
export const g1: Record<string, StationLesson> = {
  // ── A1-02 Singular and plural nouns ── before: to be
  "A1-02": lesson({
    intro: "Bitta narsa — birlik, bir nechta — koʻplik. Inglizchada koʻplik deyarli doim soʻz oxiridagi -s bilan bilinadi.",
    rules: [
      {
        title: "Koʻplik: -s",
        titleEn: "one book — two books",
        text: "Bir nechta narsa haqida gapirganda otga -s qoʻshiladi: book → books, car → cars. Oʻzbekchada «ikkita kitob» deymiz va «-lar» shart emas. Inglizchada raqamdan keyin ham -s shart.",
        formula: formula("raqam", "ot", "key:-s"),
        examples: [ex("one [book] — two [books]", "bitta kitob — ikkita kitob"), ex("three [cars]", "uchta mashina"), ex("The [pens] are new.", "Ruchkalar yangi.")],
        warn: "✗ two book → ✓ two [books]. Raqamdan keyin ham koʻplik shakli kerak.",
      },
      {
        title: "-es va -ies",
        titleEn: "boxes, cities",
        text: "Soʻz -s, -sh, -ch, -x bilan tugasa, -es qoʻshiladi: bus → buses, box → boxes, watch → watches. Undosh + y bilan tugasa, y → ies: city → cities, baby → babies. Unli + y — faqat -s: boy → boys, day → days.",
        examples: [ex("two [buses]", "ikkita avtobus"), ex("three [boxes]", "uchta quti"), ex("big [cities]", "katta shaharlar")],
        tip: "Tovushga quloq soling: box-es, bus-es — oxirida qoʻshimcha boʻgʻin eshitiladi.",
      },
      {
        title: "Notoʻgʻri koʻplik",
        titleEn: "men, women, children",
        text: "Baʼzi soʻzlar -s olmaydi, ularni yodlash kerak: man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth.",
        table: {
          head: ["Birlik", "Koʻplik", "Oʻzbekcha"],
          rows: [
            ["man", "men", "erkak — erkaklar"],
            ["woman", "women", "ayol — ayollar"],
            ["child", "children", "bola — bolalar"],
            ["person", "people", "odam — odamlar"],
            ["foot", "feet", "oyoq — oyoqlar"],
            ["tooth", "teeth", "tish — tishlar"],
          ],
          enCols: [0, 1],
        },
        warn: "✗ childs, mans → ✓ [children], [men].",
      },
      {
        title: "is yoki are?",
        titleEn: "The book is… / The books are…",
        text: "Birlik ot bilan is, koʻplik ot bilan are: The book [is] new. The books [are] new.",
        warn: "✗ The children is here. → ✓ The children [are] here. children — koʻplik.",
      },
    ],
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
    rules: [
      {
        title: "a / an nima uchun kerak?",
        titleEn: "a book, an apple",
        text: "Bitta (birlikdagi) sanaladigan narsa oldidan a yoki an qoʻyiladi: [a] book, [an] apple. Kasblar oldidan ham: She is [a] doctor. Oʻzbekchada «U shifokor» deymiz — inglizchada a tushib qolmaydi.",
        formula: formula("key:a / an", "birlik ot"),
        examples: [ex("It is [a] book.", "Bu kitob."), ex("She is [a] teacher.", "U oʻqituvchi."), ex("It is [an] apple.", "Bu olma.")],
        warn: "✗ He is doctor. → ✓ He is [a] doctor.",
      },
      {
        title: "a yoki an?",
        titleEn: "sound, not letter",
        text: "Harfga emas, tovushga qarang. Undosh tovush oldidan — a: a car, a pen, a university (/ju/). Unli tovush oldidan — an: an apple, an egg, an orange, an hour (h oʻqilmaydi).",
        table: {
          head: ["a", "an"],
          rows: [
            ["a book", "an apple"],
            ["a car", "an egg"],
            ["a university", "an hour"],
          ],
          enCols: [0, 1],
        },
        tip: "a e i o u bilan boshlansa odatda an, lekin ovozga quloq soling: a university, an hour.",
      },
      {
        title: "Koʻplikda a yoʻq",
        titleEn: "a book — books",
        text: "a / an faqat bitta narsa bilan: a book, lekin books (a yoʻq). They are students — a yoʻq.",
        warn: "✗ They are a students. → ✓ They are students.",
      },
    ],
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
    rules: [
      {
        title: "the — maʼlum narsa",
        titleEn: "the door, the sun",
        text: "Qaysi narsa haqida gapirayotganimiz aniq boʻlsa — the: [The] door is open. (shu xonadagi eshik). Dunyoda bitta boʻlgan narsalar ham the bilan: [the] sun, [the] moon.",
        examples: [ex("[The] door is open.", "Eshik ochiq."), ex("[The] sun is hot.", "Quyosh issiq."), ex("[The] children are at home.", "Bolalar uyda.")],
        warn: "✗ Sun is hot. → ✓ [The] sun is hot.",
      },
      {
        title: "a → the",
        titleEn: "first a, then the",
        text: "Birinchi marta aytganda — a, ikkinchi marta (endi maʼlum) — the: It is [a] car. [The] car is red.",
        examples: [ex("It is [a] cat. [The] cat is white.", "Bu mushuk. Mushuk oq."), ex("It is [a] book. [The] book is new.", "Bu kitob. Kitob yangi.")],
      },
      {
        title: "Artiklsiz",
        titleEn: "no article",
        text: "Shahar, mamlakat va odam ismlari oldidan artikl yoʻq: Tashkent is big. Aziz is here. Umuman gapirganda koʻplik ham artiklsiz: Cats are nice. Tayyor iboralarda ham artikl yoʻq: at home, at school, at work.",
        warn: "✗ The Tashkent is big. → ✓ Tashkent is big.",
      },
    ],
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
    rules: [
      {
        title: "Kimning?",
        titleEn: "my, your, his, her, its, our, their",
        text: "Narsa kimga tegishli ekanini aytish uchun otdan oldin egalik soʻzi qoʻyiladi. Oʻzbekchada bu qoʻshimcha (kitob-im), inglizchada oldinda alohida soʻz: [my] book.",
        formula: formula("key:my / your / his / her / its / our / their", "slot:ot"),
        table: {
          head: ["Olmosh", "Egalik", "Oʻzbekcha"],
          rows: [
            ["I", "my", "mening"],
            ["you", "your", "sizning"],
            ["he", "his", "uning (erkak)"],
            ["she", "her", "uning (ayol)"],
            ["it", "its", "uning (narsa)"],
            ["we", "our", "bizning"],
            ["they", "their", "ularning"],
          ],
          enCols: [0, 1],
        },
        examples: [ex("[My] name is Aziz.", "Mening ismim Aziz."), ex("[Our] house is big.", "Bizning uyimiz katta."), ex("[Your] bag is red.", "Sumkangiz qizil.")],
      },
      {
        title: "his yoki her?",
        titleEn: "Ali — his, Malika — her",
        text: "Oʻzbekchada «uning» bitta, inglizchada egasiga qarab: erkak — his, ayol — her, narsa — its.",
        examples: [ex("Ali is here. [His] car is new.", "Ali shu yerda. Uning mashinasi yangi."), ex("Malika is a teacher. [Her] bag is red.", "Malika oʻqituvchi. Uning sumkasi qizil.")],
        warn: "✗ Malika and his mother → ✓ Malika and [her] mother.",
      },
      {
        title: "Oʻzgarmaydi",
        titleEn: "my book — my books",
        text: "Egalik soʻzi koʻplikda oʻzgarmaydi va undan keyin a / the qoʻyilmaydi: my books, our children.",
        warn: "✗ my the book / ✗ the my book → ✓ [my] book.",
        tip: "its (uning) va it's (= it is) — boshqa-boshqa soʻz: The house is old. [Its] door is red.",
      },
    ],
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
