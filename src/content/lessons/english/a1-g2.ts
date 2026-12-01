import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/** A1 stations 06–10 (group 2). Before them: to be, plurals, a / an, the, my / your … */
export const g2: Record<string, StationLesson> = {
  // ── A1-06 this / that / these / those
  "A1-06": lesson({
    intro: "this — bu (yaqinda), that — anavi (uzoqda). Koʻplikda: these, those.",
    rules: rulesOf("A1-06"),
    examples: [
      group("near", "Yaqinda", [ex("[This] is my pen.", "Bu mening ruchkam."), ex("[These] grapes are sweet.", "Bu uzumlar shirin."), ex("[This] is my sister.", "Bu mening singlim.")]),
      group("far", "Uzoqda", [ex("[That] house is big.", "Anavi uy katta."), ex("[Those] children are my students.", "Anavi bolalar — mening oʻquvchilarim."), ex("Is [that] your car?", "Anavi sizning mashinangizmi?")]),
    ],
    quiz: [
      q("___ is my brother. (yonimda)", "Bu mening akam.", ["This", "These", "Those"], 0, "Bitta, yaqin: this."),
      q("___ pencils are blue. (qoʻlimda)", "Bu qalamlar koʻk.", ["This", "These", "That"], 1, "Koʻplik, yaqin: these."),
      q("___ tree is very tall. (uzoqda)", "Anavi daraxt juda baland.", ["Those", "This", "That"], 2, "Bitta, uzoq: that."),
      q("___ houses are big. (uzoqda)", "Anavi uylar katta.", ["That", "Those", "These"], 1, "Koʻplik, uzoq: those."),
      q("These ___ my friends.", "Bular mening doʻstlarim.", ["is", "am", "are"], 2, "these bilan are."),
      q("That ___ my school.", "Anavi mening maktabim.", ["is", "are", "am"], 0, "that bilan is."),
      q("Qaysi gap toʻgʻri?", "Bu olmalar shirin.", ["This apples are sweet.", "These apples are sweet.", "These apple is sweet."], 1, "these + koʻplik + are."),
      q("Qaysi gapda xato bor?", undefined, ["This is my bag.", "Those are my pens.", "These is my book."], 2, "Bitta kitob: this is."),
    ],
    practice: {
      translate: [tr("Bu gullar chiroyli.", "These flowers are beautiful."), tr("Anavi qiz — mening singlim.", "That girl is my sister."), tr("Bu nima?", "What is this?"), tr("Anavi doʻkonlar yopiq.", "Those shops are closed.")],
      fix: [
        fix("This shoes are small.", "These shoes are small.", "Koʻplik (shoes) — these."),
        fix("Those is my car.", "That is my car.", "Bitta narsa (uzoqda) — that."),
        fix("These is a good film.", "This is a good film.", "Bitta narsa (yaqinda) — this."),
        fix("That girls are students.", "Those girls are students.", "Koʻplik (girls), uzoqda — those."),
      ],
      order: [order("Are these bags new?"), order("That man is my uncle."), order("These are my new shoes.")],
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
    rules: rulesOf("A1-07"),
    examples: [
      group("one", "Bitta odam", [ex("[Aziz's] phone is new.", "Azizning telefoni yangi."), ex("This is [Malika's] pen.", "Bu Malikaning ruchkasi."), ex("My [sister's] name is Laylo.", "Singlimning ismi Laylo.")]),
      group("many", "Koʻplik", [ex("My [parents'] garden is big.", "Ota-onamning bogʻi katta."), ex("The [teachers'] room is big.", "Oʻqituvchilar xonasi katta."), ex("The [children's] room is small.", "Bolalar xonasi kichik.")]),
    ],
    quiz: [
      q("This is ___ bag.", "Bu Malikaning sumkasi.", ["Malika", "Malika's", "Malikas"], 1, "Egalik: ’s."),
      q("Qaysi gap toʻgʻri?", "Bu Alining mashinasi.", ["This is Ali car.", "This is Ali's car.", "This is car Ali's."], 1, "ism + ’s + narsa."),
      q("My ___ car is very fast.", "Akamning mashinasi juda tez.", ["brother's", "brothers", "brother"], 0, "Bitta akaning mashinasi: brother's."),
      q("The ___ room is big.", "Bolalarning xonasi katta.", ["childrens'", "children's", "childs'"], 1, "children + ’s."),
      q("My ___ house is old.", "Ota-onamning uyi eski.", ["parent's", "parents'", "parents"], 1, "Koʻplik -s + '."),
      q("___ cat is white.", "Dilshodning mushugi oq.", ["Dilshod's", "Dilshods", "Dilshod"], 0, "ism + ’s."),
      q("These are the ___ bags.", "Bular oʻqituvchilarning sumkalari.", ["teacher's", "teachers'", "teachers"], 1, "Koʻp oʻqituvchi: teachers'."),
      q("Qaysi gapda xato bor?", undefined, ["This is Aziz's pen.", "Malika bag is new.", "Ali's car is red."], 1, "’s tushib qolgan: Malika's bag."),
    ],
    practice: {
      translate: [tr("Azizning onasi shifokor.", "Aziz's mother is a doctor."), tr("Bu Lolaning velosipedi.", "This is Lola's bike.", "This is Lola's bicycle."), tr("Opamning mashinasi oq.", "My sister's car is white."), tr("Qizlarning sumkalari qizil.", "The girls' bags are red.")],
      fix: [
        fix("Malikas phone is new.", "Malika's phone is new.", "Egalik: ism + ’s."),
        fix("The name of my father is Karim.", "My father's name is Karim.", "Odam bilan ’s: my father's name."),
        fix("My parent's car is new.", "My parents' car is new.", "Ikki ota-ona — parents' (apostrof s dan keyin)."),
        fix("The childrens' toys are here.", "The children's toys are here.", "children — -s siz koʻplik: children's."),
      ],
      order: [order("Is this Aziz's book?"), order("My brother's room is small."), order("Laylo's cat is very old.")],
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
    rules: rulesOf("A1-08"),
    examples: [
      group("m", "mine / yours", [ex("This pen is [mine].", "Bu ruchka meniki."), ex("Is this bag [yours]?", "Bu sumka siznikimi?"), ex("The car is [ours].", "Mashina bizniki.")]),
      group("h", "his / hers / theirs", [ex("The bike is [his].", "Velosiped uniki (erkak)."), ex("The red bag is [hers].", "Qizil sumka uniki (ayol)."), ex("The house is [theirs].", "Uy ularniki.")]),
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
      translate: [tr("Bu kalitlar meniki.", "These keys are mine."), tr("Koʻk mashina sizniki.", "The blue car is yours."), tr("Bu kitoblar ularniki.", "These books are theirs."), tr("Bu qahva uniki (erkak).", "This coffee is his.")],
      fix: [
        fix("The black shoes are my.", "The black shoes are mine.", "Otsiz — mine."),
        fix("Are these chairs your?", "Are these chairs yours?", "Otsiz — yours."),
        fix("The flat is our.", "The flat is ours.", "Otsiz — ours."),
        fix("These bags are her.", "These bags are hers.", "Otsiz — hers."),
      ],
      order: [order("The green bike is mine."), order("Are these pens yours?"), order("The small room is his.")],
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
    rules: rulesOf("A1-09"),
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
      translate: [tr("Xonada ikkita deraza bor.", "There are two windows in the room."), tr("Shaharda katta bozor bor.", "There is a big market in the city."), tr("Bu koʻchada maktab yoʻq.", "There isn't a school in this street.", "There is no school in this street."), tr("Bogʻda gullar bormi?", "Are there flowers in the garden?")],
      fix: [
        fix("There is three apples on the table.", "There are three apples on the table.", "Koʻplik (three apples) — there are."),
        fix("In the kitchen is a fridge.", "There is a fridge in the kitchen.", "«Bor» — There is…, joy oxirida."),
        fix("There are a dog in the garden.", "There is a dog in the garden.", "Bitta (a dog) — there is."),
        fix("Is a hotel here?", "Is there a hotel here?", "Savol: Is there…?"),
      ],
      order: [order("There are four chairs in the kitchen."), order("Is there a cinema in your town?"), order("There is a big tree near the house.")],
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
    rules: rulesOf("A1-10"),
    examples: [
      group("in", "in / on / under", [ex("The keys are [in] my bag.", "Kalitlar sumkamda."), ex("My phone is [on] the bed.", "Telefonim karavot ustida."), ex("The shoes are [under] the chair.", "Tuflilar stul ostida.")]),
      group("next", "next to / behind / between", [ex("The bank is [next to] the shop.", "Bank doʻkonning yonida."), ex("The park is [behind] our school.", "Park maktabimiz orqasida."), ex("The cafe is [between] the bank and the shop.", "Kafe bank bilan doʻkon orasida.")]),
      group("at", "at", [ex("My sister is [at] school.", "Singlim maktabda."), ex("The children are [at] school.", "Bolalar maktabda."), ex("We are [at] home.", "Biz uydamiz.")]),
    ],
    quiz: [
      q("The keys are ___ the table.", "Kalitlar stol ustida.", ["on", "at", "in"], 0, "Ustida: on."),
      q("The dog is ___ the car.", "It mashina tagida.", ["under", "between", "on"], 0, "Ostida: under."),
      q("The milk is ___ the fridge.", "Sut muzlatgichda.", ["on", "in", "at"], 1, "Ichida: in."),
      q("Is your brother ___ work now?", "Akangiz hozir ishdami?", ["on", "in", "at"], 2, "at work."),
      q("The bank is ___ the shop and the school.", "Bank doʻkon bilan maktab orasida.", ["next to", "behind", "between"], 2, "Ikki narsa orasida: between."),
      q("The park is ___ the house.", "Park uyning orqasida.", ["behind", "in front of", "under"], 0, "Orqasida: behind."),
      q("Qaysi gap toʻgʻri?", "Men uydaman.", ["I am in home.", "I am at home.", "I am on home."], 1, "at home."),
      q("Qaysi gapda xato bor?", undefined, ["The cat is under the bed.", "The book is the table on.", "We are at school."], 1, "on otdan oldin: on the table."),
    ],
    practice: {
      translate: [tr("Ruchka daftar ustida.", "The pen is on the notebook."), tr("Kitoblar sumkada.", "The books are in the bag."), tr("Mashina uy oldida.", "The car is in front of the house."), tr("Akam universitetda.", "My brother is at university.", "My brother is at the university.")],
      fix: [
        fix("He is in home.", "He is at home.", "Tayyor ibora: at home."),
        fix("The ball is under of the table.", "The ball is under the table.", "under — of siz."),
        fix("My house is next the school.", "My house is next to the school.", "next to — to bilan."),
        fix("The picture is in the wall.", "The picture is on the wall.", "Devor sirtida — on."),
      ],
      order: [order("My bag is under the chair."), order("Is the station near here?"), order("The dog is behind the door.")],
      speaking: [
        speak("Where is your phone now?", "Telefoningiz hozir qayerda?", "It is on the table. / It is in my bag."),
        speak("What is next to your house?", "Uyingiz yonida nima bor?", "There is a shop next to my house."),
        speak("Where are you now?", "Hozir qayerdasiz?", "I am at home. / I am at work."),
      ],
    },
  }),
};
