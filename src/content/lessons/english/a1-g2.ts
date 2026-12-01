import { ex, fix, formula, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";

/** A1 stations 06–10 (group 2). Before them: to be, plurals, a / an, the, my / your … */
export const g2: Record<string, StationLesson> = {
  // ── A1-06 this / that / these / those
  "A1-06": lesson({
    intro: "this — bu (yaqinda), that — anavi (uzoqda). Koʻplikda: these, those.",
    rules: [
      {
        title: "Yaqin va uzoq",
        titleEn: "this, that, these, those",
        text: "Yaqindagi narsa: [this] (bitta), [these] (bir nechta). Uzoqdagi narsa: [that] (bitta), [those] (bir nechta).",
        table: {
          head: ["", "Bitta", "Bir nechta"],
          rows: [
            ["yaqinda", "this", "these"],
            ["uzoqda", "that", "those"],
          ],
          enCols: [1, 2],
        },
        examples: [ex("[This] is my bag.", "Bu mening sumkam."), ex("[These] books are new.", "Bu kitoblar yangi."), ex("[That] car is red.", "Anavi mashina qizil.")],
      },
      {
        title: "Son mos boʻlsin",
        titleEn: "this book is — these books are",
        text: "this / that + birlik + is; these / those + koʻplik + are.",
        formula: formula("key:these / those", "koʻplik ot", "are"),
        warn: "✗ This books are new. → ✓ [These] books are new.",
      },
      {
        title: "Tanishtirish",
        titleEn: "This is my brother.",
        text: "Odamni tanishtirishda this: [This] is my brother. [This] is Malika.",
      },
    ],
    examples: [
      group("near", "Yaqinda", [ex("[This] is my pen.", "Bu mening ruchkam."), ex("[These] apples are sweet.", "Bu olmalar shirin."), ex("[This] is my sister.", "Bu mening singlim.")]),
      group("far", "Uzoqda", [ex("[That] house is big.", "Anavi uy katta."), ex("[Those] children are my students.", "Anavi bolalar — mening oʻquvchilarim."), ex("Is [that] your car?", "Anavi sizning mashinangizmi?")]),
    ],
    quiz: [
      q("___ is my brother. (yonimda)", "Bu mening akam.", ["This", "These", "Those"], 0, "Bitta, yaqin: this."),
      q("___ books are new. (qoʻlimda)", "Bu kitoblar yangi.", ["This", "These", "That"], 1, "Koʻplik, yaqin: these."),
      q("___ car is red. (uzoqda)", "Anavi mashina qizil.", ["Those", "This", "That"], 2, "Bitta, uzoq: that."),
      q("___ houses are big. (uzoqda)", "Anavi uylar katta.", ["That", "Those", "These"], 1, "Koʻplik, uzoq: those."),
      q("These ___ my friends.", "Bular mening doʻstlarim.", ["is", "am", "are"], 2, "these bilan are."),
      q("That ___ my school.", "Anavi mening maktabim.", ["is", "are", "am"], 0, "that bilan is."),
      q("Qaysi gap toʻgʻri?", "Bu olmalar shirin.", ["This apples are sweet.", "These apples are sweet.", "These apple is sweet."], 1, "these + koʻplik + are."),
      q("Qaysi gapda xato bor?", undefined, ["This is my bag.", "Those are my pens.", "These is my book."], 2, "Bitta kitob: this is."),
    ],
    practice: {
      translate: [tr("Bu mening akam.", "This is my brother."), tr("Bu kitoblar yangi.", "These books are new."), tr("Anavi mashina qizil.", "That car is red."), tr("Anavi uylar katta.", "Those houses are big.")],
      fix: [
        fix("This books are new.", "These books are new.", "Koʻplik: these."),
        fix("These is my pen.", "This is my pen.", "Bitta: this."),
        fix("That are my friends.", "Those are my friends.", "Koʻplik, uzoq: those."),
        fix("Those car is red.", "That car is red.", "Bitta, uzoq: that."),
      ],
      order: [order("This is my brother."), order("These books are new."), order("That car is red.")],
      speaking: [
        speak("Is this your phone?", "Bu sizning telefoningizmi?", "Yes, it is. / No, it is not."),
        speak("Are these your books?", "Bular sizning kitoblaringizmi?", "Yes, they are. / No, they are not."),
        speak("Who is that?", "Anavi kim?", "That is my friend."),
      ],
    },
  }),

  // ── A1-07 Possessive 's and s'
  "A1-07": lesson({
    intro: "Ali's book — Alining kitobi. Ismga ’s qoʻshilsa, «-ning» maʼnosi chiqadi.",
    rules: [
      {
        title: "Ism + ’s",
        titleEn: "Ali's book",
        text: "Odam yoki hayvonga tegishli narsa uchun otga ’s qoʻshiladi: [Ali's] book — Alining kitobi. Oʻzbekchadagi «-ning» ga oʻxshaydi.",
        formula: formula("ism / ot", "key:'s", "slot:narsa"),
        examples: [ex("This is [Ali's] car.", "Bu Alining mashinasi."), ex("[Malika's] bag is red.", "Malikaning sumkasi qizil."), ex("My [brother's] name is Aziz.", "Akamning ismi Aziz.")],
        warn: "✗ Ali book → ✓ [Ali's] book. ’s tushib qolmaydi.",
      },
      {
        title: "Koʻplik: s'",
        titleEn: "the boys' room",
        text: "-s bilan tugaydigan koʻplikka faqat apostrof: my [parents'] house, the [students'] room. -s siz koʻplikka ’s: the [children's] room.",
        table: {
          head: ["Kim", "Egalik", "Oʻzbekcha"],
          rows: [
            ["my brother", "my brother's car", "akamning mashinasi"],
            ["my parents", "my parents' house", "ota-onamning uyi"],
            ["the children", "the children's room", "bolalarning xonasi"],
          ],
          enCols: [0, 1],
        },
      },
    ],
    examples: [
      group("one", "Bitta odam", [ex("[Aziz's] phone is new.", "Azizning telefoni yangi."), ex("This is [Malika's] pen.", "Bu Malikaning ruchkasi."), ex("My [sister's] name is Laylo.", "Singlimning ismi Laylo.")]),
      group("many", "Koʻplik", [ex("My [parents'] house is old.", "Ota-onamning uyi eski."), ex("The [teachers'] room is big.", "Oʻqituvchilar xonasi katta."), ex("The [children's] room is small.", "Bolalar xonasi kichik.")]),
    ],
    quiz: [
      q("This is ___ bag.", "Bu Malikaning sumkasi.", ["Malika", "Malika's", "Malikas"], 1, "Egalik: ’s."),
      q("Qaysi gap toʻgʻri?", "Bu Alining mashinasi.", ["This is Ali car.", "This is Ali's car.", "This is car Ali's."], 1, "ism + ’s + narsa."),
      q("My ___ name is Aziz.", "Akamning ismi Aziz.", ["brother's", "brothers", "brother"], 0, "Bitta aka: brother's."),
      q("The ___ room is big.", "Bolalarning xonasi katta.", ["childrens'", "children's", "childs'"], 1, "children + ’s."),
      q("My ___ house is old.", "Ota-onamning uyi eski.", ["parent's", "parents'", "parents"], 1, "Koʻplik -s + '."),
      q("___ cat is white.", "Dilshodning mushugi oq.", ["Dilshod's", "Dilshods", "Dilshod"], 0, "ism + ’s."),
      q("These are the ___ bags.", "Bular oʻqituvchilarning sumkalari.", ["teacher's", "teachers'", "teachers"], 1, "Koʻp oʻqituvchi: teachers'."),
      q("Qaysi gapda xato bor?", undefined, ["This is Aziz's pen.", "Malika bag is new.", "Ali's car is red."], 1, "’s tushib qolgan: Malika's bag."),
    ],
    practice: {
      translate: [tr("Bu Alining kitobi.", "This is Ali's book."), tr("Malikaning sumkasi qizil.", "Malika's bag is red."), tr("Akamning ismi Aziz.", "My brother's name is Aziz."), tr("Ota-onamning uyi eski.", "My parents' house is old.")],
      fix: [
        fix("This is Ali book.", "This is Ali's book.", "Egalik: ’s."),
        fix("Malikas bag is red.", "Malika's bag is red.", "Apostrof kerak."),
        fix("the childrens' room", "the children's room", "children + ’s."),
        fix("my parent's house (ikkalasi)", "my parents' house", "Koʻplik: s'."),
      ],
      order: [order("This is Ali's book."), order("Malika's bag is red."), order("My brother's name is Aziz.")],
      speaking: [
        speak("What is your mother's name?", "Onangizning ismi nima?", "My mother's name is …"),
        speak("Is your brother's car new?", "Akangizning mashinasi yangimi?", "Yes, it is. / No, it is old."),
        speak("What is your friend's name?", "Doʻstingizning ismi nima?", "My friend's name is …"),
      ],
    },
  }),

  // ── A1-08 Possessive pronouns
  "A1-08": lesson({
    intro: "mine, yours, his, hers… — «meniki, sizniki». Ulardan keyin ot kelmaydi.",
    rules: [
      {
        title: "Meniki, sizniki",
        titleEn: "mine, yours, hers, ours, theirs",
        text: "Otni takrorlamaslik uchun: This is my book → This book is [mine]. Oʻzbekchadagi «meniki» ga mos.",
        table: {
          head: ["Otdan oldin", "Otsiz", "Oʻzbekcha"],
          rows: [
            ["my", "mine", "meniki"],
            ["your", "yours", "sizniki"],
            ["his", "his", "uniki (erkak)"],
            ["her", "hers", "uniki (ayol)"],
            ["our", "ours", "bizniki"],
            ["their", "theirs", "ularniki"],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "my yoki mine?",
        titleEn: "my bag — the bag is mine",
        text: "Ot bor boʻlsa — my, your…: [my] bag. Ot yoʻq boʻlsa — mine, yours…: The bag is [mine].",
        warn: "✗ This is mine book. → ✓ This is [my] book. / This book is [mine].",
        tip: "Apostrof yoʻq: yours, hers, ours (✗ your's, her's).",
      },
    ],
    examples: [
      group("m", "mine / yours", [ex("This pen is [mine].", "Bu ruchka meniki."), ex("Is this bag [yours]?", "Bu sumka siznikimi?"), ex("The car is [ours].", "Mashina bizniki.")]),
      group("h", "his / hers / theirs", [ex("The phone is [his].", "Telefon uniki (erkak)."), ex("The red bag is [hers].", "Qizil sumka uniki (ayol)."), ex("The house is [theirs].", "Uy ularniki.")]),
    ],
    quiz: [
      q("This book is ___.", "Bu kitob meniki.", ["my", "mine", "I"], 1, "Ot yoʻq: mine."),
      q("Is this pen ___?", "Bu ruchka siznikimi?", ["your", "yours", "your's"], 1, "Otsiz: yours."),
      q("This is ___ car.", "Bu mening mashinam.", ["mine", "my", "I"], 1, "Ot bor: my."),
      q("The bag is ___. (Malika)", "Sumka uniki.", ["her", "hers", "her's"], 1, "Ayol, otsiz: hers."),
      q("The house is ___. (biz)", "Uy bizniki.", ["our", "ours", "we"], 1, "Otsiz: ours."),
      q("The phone is ___. (Ali)", "Telefon uniki.", ["his", "hers", "he"], 0, "Ali — erkak: his (otsiz ham his)."),
      q("Qaysi gap toʻgʻri?", "Bu kitob ularniki.", ["The book is their.", "The book is theirs.", "The book is their's."], 1, "Otsiz: theirs."),
      q("Qaysi gapda xato bor?", undefined, ["This pen is mine.", "Is this yours?", "This is mine bag."], 2, "Ot bor: my bag."),
    ],
    practice: {
      translate: [tr("Bu ruchka meniki.", "This pen is mine."), tr("Bu sumka siznikimi?", "Is this bag yours?"), tr("Mashina bizniki.", "The car is ours."), tr("Qizil sumka uniki (ayol).", "The red bag is hers.")],
      fix: [
        fix("This book is my.", "This book is mine.", "Otsiz: mine."),
        fix("This is mine pen.", "This is my pen.", "Ot bor: my."),
        fix("Is this your's?", "Is this yours?", "Apostrof yoʻq."),
        fix("The car is our.", "The car is ours.", "Otsiz: ours."),
      ],
      order: [order("This pen is mine."), order("Is this bag yours?"), order("The car is ours.")],
      speaking: [
        speak("Is this phone yours?", "Bu telefon siznikimi?", "Yes, it is mine. / No, it is not mine."),
        speak("Is the red car yours?", "Qizil mashina siznikimi?", "No, it is not mine. It is my brother's."),
        speak("Is the black bag yours?", "Qora sumka siznikimi?", "No, it is not mine. It is Malika's."),
      ],
    },
  }),

  // ── A1-09 There is / There are
  "A1-09": lesson({
    intro: "There is / there are — «… bor». Oʻzbekchada «bor» oxirida, inglizchada boshida.",
    rules: [
      {
        title: "Bor",
        titleEn: "There is a… / There are…",
        text: "Biror joyda nimadir borligini aytish uchun: [There is] + birlik, [There are] + koʻplik. Oʻzbekcha «Stolda kitob bor» → There is a book on the table.",
        formula: formula("key:There is / There are", "nima?", "slot:qayerda?"),
        examples: [ex("[There is] a cat in the room.", "Xonada mushuk bor."), ex("[There are] two pens on the table.", "Stolda ikkita ruchka bor.")],
        warn: "✗ Is a book on the table. → ✓ [There is] a book on the table.",
        tip: "Ogʻzaki nutqda: There is → There's. [There's] a cat in the room.",
      },
      {
        title: "Yoʻq va savol",
        titleEn: "There isn't… / Is there…?",
        text: "Inkor: [There isn't] a… / [There aren't]… Savol: [Is there] a…? — Yes, there is. / No, there isn't. [Are there]…? — Yes, there are.",
        examples: [ex("[There isn't] a bank here.", "Bu yerda bank yoʻq."), ex("[Is there] a park near here?", "Yaqinda park bormi?"), ex("[Are there] children in the park?", "Parkda bolalar bormi?")],
      },
    ],
    examples: [
      group("pos", "Bor", [ex("[There is] a bank in my street.", "Koʻchamda bank bor."), ex("[There are] three rooms in our house.", "Uyimizda uchta xona bor."), ex("[There is] a cat in the car.", "Mashinada mushuk bor.")]),
      group("neg", "Yoʻq", [ex("[There isn't] a park here.", "Bu yerda park yoʻq."), ex("[There aren't] cars in the street.", "Koʻchada mashina yoʻq.")]),
      group("q", "Savol", [ex("[Is there] a shop near here? — Yes, there is.", "Yaqinda doʻkon bormi? — Ha."), ex("[Are there] two beds in the room? — No, there aren't.", "Xonada ikkita karavot bormi? — Yoʻq.")]),
    ],
    quiz: [
      q("___ a cat in the room.", "Xonada mushuk bor.", ["There is", "There are", "It is"], 0, "Bitta: there is."),
      q("___ two pens on the table.", "Stolda ikkita ruchka bor.", ["There is", "There are", "They are"], 1, "Koʻplik: there are."),
      q("Qaysi gap toʻgʻri?", "Sumkada kitob bor.", ["In the bag a book.", "There is a book in the bag.", "There are a book in the bag."], 1, "there is + birlik."),
      q("___ a bank near here?", "Yaqinda bank bormi?", ["Are there", "There is", "Is there"], 2, "Savol: Is there…?"),
      q("Is there a park here? — No, there ___.", "Yoʻq.", ["isn't", "aren't", "is"], 0, "Birlik: isn't."),
      q("There ___ three children in the car.", "Mashinada uchta bola bor.", ["is", "are", "am"], 1, "children — koʻplik."),
      q("___ there five rooms in your house?", "Uyingizda beshta xona bormi?", ["Is", "Are", "Am"], 1, "Koʻplik: Are there."),
      q("There ___ a shop in my street.", "Koʻchamda doʻkon bor.", ["are", "is", "am"], 1, "Bitta: is."),
    ],
    practice: {
      translate: [tr("Xonada mushuk bor.", "There is a cat in the room."), tr("Stolda ikkita ruchka bor.", "There are two pens on the table."), tr("Bu yerda bank yoʻq.", "There isn't a bank here.", "There is not a bank here.", "There is no bank here."), tr("Yaqinda park bormi?", "Is there a park near here?")],
      fix: [
        fix("Is a book on the table.", "There is a book on the table.", "there is kerak."),
        fix("There is two cats.", "There are two cats.", "Koʻplik: there are."),
        fix("There are a park here.", "There is a park here.", "Bitta: there is."),
        fix("Is there two rooms?", "Are there two rooms?", "Koʻplik: Are there."),
      ],
      order: [order("There is a cat in the room."), order("There are two pens."), order("Is there a bank here?")],
      speaking: [
        speak("Is there a park near your house?", "Uyingiz yaqinida park bormi?", "Yes, there is. / No, there isn't."),
        speak("Is there a shop in your street?", "Koʻchangizda doʻkon bormi?", "Yes, there is a shop in my street. / No, there isn't."),
        speak("Is there a cat in your house?", "Uyingizda mushuk bormi?", "No, there isn't. / Yes, there is."),
      ],
    },
  }),

  // ── A1-10 Prepositions of place
  "A1-10": lesson({
    intro: "in, on, under, next to, behind — narsa qayerda? Oʻzbekchada qoʻshimcha («stol-da») yoki keyin keladigan soʻz («stol ustida»), inglizchada — oldinda.",
    rules: [
      {
        title: "in, on, under",
        titleEn: "in the box, on the table, under the bed",
        text: "[in] — ichida: in the box, in Tashkent. [on] — ustida: on the table. [under] — ostida: under the bed.",
        examples: [ex("The keys are [in] the bag.", "Kalitlar sumkada."), ex("The book is [on] the table.", "Kitob stol ustida."), ex("The cat is [under] the bed.", "Mushuk karavot ostida.")],
        warn: "✗ The cat is the bed under. → ✓ The cat is [under] the bed. Joy soʻzi otdan oldin keladi.",
      },
      {
        title: "next to, behind, in front of, between",
        titleEn: "next to, behind…",
        text: "[next to] — yonida, [behind] — orqasida, [in front of] — oldida, [between] — orasida (ikki narsa).",
        table: {
          head: ["Inglizcha", "Oʻzbekcha"],
          rows: [
            ["next to the bank", "bankning yonida"],
            ["behind the house", "uyning orqasida"],
            ["in front of the school", "maktabning oldida"],
            ["between the shop and the bank", "doʻkon bilan bank orasida"],
          ],
          enCols: [0],
        },
      },
      {
        title: "at",
        titleEn: "at home, at school",
        text: "Joy nuqta yoki vazifa sifatida: [at] home, [at] school, [at] work, [at] the bus stop.",
        warn: "✗ I am in home. → ✓ I am [at] home.",
      },
    ],
    examples: [
      group("in", "in / on / under", [ex("The milk is [in] the fridge.", "Sut muzlatgichda."), ex("My phone is [on] the bed.", "Telefonim karavot ustida."), ex("The shoes are [under] the chair.", "Tuflilar stul ostida.")]),
      group("next", "next to / behind / between", [ex("The bank is [next to] the shop.", "Bank doʻkonning yonida."), ex("The park is [behind] our school.", "Park maktabimiz orqasida."), ex("The cafe is [between] the bank and the shop.", "Kafe bank bilan doʻkon orasida.")]),
      group("at", "at", [ex("My father is [at] work.", "Dadam ishda."), ex("The children are [at] school.", "Bolalar maktabda."), ex("We are [at] home.", "Biz uydamiz.")]),
    ],
    quiz: [
      q("The keys are ___ the table.", "Kalitlar stol ustida.", ["on", "at", "in"], 0, "Ustida: on."),
      q("The cat is ___ the bed.", "Mushuk karavot ostida.", ["under", "between", "on"], 0, "Ostida: under."),
      q("The milk is ___ the fridge.", "Sut muzlatgichda.", ["on", "in", "at"], 1, "Ichida: in."),
      q("My father is ___ work.", "Dadam ishda.", ["on", "in", "at"], 2, "at work."),
      q("The bank is ___ the shop and the school.", "Bank doʻkon bilan maktab orasida.", ["next to", "behind", "between"], 2, "Ikki narsa orasida: between."),
      q("The park is ___ the house.", "Park uyning orqasida.", ["behind", "in front of", "under"], 0, "Orqasida: behind."),
      q("Qaysi gap toʻgʻri?", "Men uydaman.", ["I am in home.", "I am at home.", "I am on home."], 1, "at home."),
      q("Qaysi gapda xato bor?", undefined, ["The cat is under the bed.", "The book is the table on.", "We are at school."], 1, "on otdan oldin: on the table."),
    ],
    practice: {
      translate: [tr("Kitob stol ustida.", "The book is on the table."), tr("Mushuk karavot ostida.", "The cat is under the bed."), tr("Bank doʻkonning yonida.", "The bank is next to the shop."), tr("Bolalar maktabda.", "The children are at school.")],
      fix: [
        fix("I am in home.", "I am at home.", "at home."),
        fix("The cat is the bed under.", "The cat is under the bed.", "under otdan oldin."),
        fix("The book is in the table. (ustida)", "The book is on the table.", "Ustida: on."),
        fix("The park is behind of the school.", "The park is behind the school.", "behind dan keyin of yoʻq."),
      ],
      order: [order("The book is on the table."), order("The cat is under the bed."), order("The bank is next to the shop.")],
      speaking: [
        speak("Where is your phone now?", "Telefoningiz hozir qayerda?", "It is on the table. / It is in my bag."),
        speak("What is next to your house?", "Uyingiz yonida nima bor?", "There is a shop next to my house."),
        speak("Where are you now?", "Hozir qayerdasiz?", "I am at home. / I am at work."),
      ],
    },
  }),
};
