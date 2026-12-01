import { ex, fix, formula, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";

/** A1 stations 11–15 (group 3). Before them: to be, nouns, articles, possessives, this / that, there is, in / on / at. */
export const g3: Record<string, StationLesson> = {
  // ── A1-11 It: weather, time, day, distance
  "A1-11": lesson({
    intro: "«Sovuq», «Soat besh» — oʻzbekchada ega yoʻq. Inglizchada ega shart, shu joyga it qoʻyiladi.",
    rules: [
      {
        title: "Egasiz gaplar uchun it",
        titleEn: "It's cold. It's five o'clock.",
        text: "Ob-havo, vaqt, kun yoki masofa haqida gapirganda inglizcha gapga baribir ega kerak — [it]: [It is] cold. [It is] five o'clock. Qisqasi: it's.",
        formula: formula("key:It is", "slot:ob-havo / vaqt / kun / masofa"),
        warn: "✗ Is cold today. → ✓ [It is] cold today.",
      },
      {
        title: "Qayerda ishlatiladi",
        titleEn: "weather, time, day, distance",
        text: "Ob-havo: It is hot / sunny / windy. Vaqt: It is six o'clock. It is late. Kun: It is Monday. Masofa: It is far. It is near.",
        examples: [ex("[It is] hot today.", "Bugun issiq."), ex("[It is] seven o'clock.", "Soat yetti."), ex("[It is] Friday today.", "Bugun juma."), ex("[It is] far.", "Uzoq.")],
      },
      {
        title: "Savol",
        titleEn: "Is it cold? What time is it?",
        text: "[Is it] cold? — Yes, it is. / No, it isn't. What time [is it]? — [It is] ten o'clock.",
      },
    ],
    examples: [
      group("w", "Ob-havo", [ex("[It is] sunny today.", "Bugun quyoshli."), ex("[It is] windy in Tashkent.", "Toshkentda havo shamolli."), ex("[Is it] cold? — No, it isn't.", "Sovuqmi? — Yoʻq.")]),
      group("t", "Vaqt va kun", [ex("[It is] eight o'clock.", "Soat sakkiz."), ex("[It is] late.", "Kech boʻldi."), ex("[It is] Sunday.", "Bugun yakshanba.")]),
      group("d", "Masofa", [ex("[It is] far.", "Uzoq."), ex("[It is] not far. It is near.", "Uzoq emas. Yaqin.")]),
    ],
    quiz: [
      q("___ hot today.", "Bugun issiq.", ["Is", "It is", "There is"], 1, "Ob-havoda ega: it."),
      q("What time is it? — ___ seven o'clock.", "Soat yetti.", ["It is", "Is", "There is"], 0, "Vaqt: It is."),
      q("Qaysi gap toʻgʻri?", "Bugun dushanba.", ["Today Monday.", "Is Monday today.", "It is Monday today."], 2, "It is + kun."),
      q("___ cold in Tashkent?", "Toshkentda sovuqmi?", ["It is", "Is it", "Is"], 1, "Savol: Is it…?"),
      q("The school is not near. ___ far.", "Maktab yaqin emas. Uzoq.", ["It is", "There is", "Is"], 0, "Masofa: It is."),
      q("Qaysi gapda xato bor?", undefined, ["It is sunny.", "Is windy today.", "It is eight o'clock."], 1, "Ega tushib qolgan: It is windy."),
      q("Is it hot? — No, ___.", "Issiqmi? — Yoʻq.", ["it isn't", "is not", "there isn't"], 0, "No, it isn't."),
      q("___ late.", "Kech boʻldi.", ["There is", "It is", "Is"], 1, "Vaqt haqida: It is late."),
    ],
    practice: {
      translate: [tr("Bugun sovuq.", "It is cold today.", "Today it is cold."), tr("Soat besh.", "It is five o'clock.", "It is 5 o'clock.", "It is five."), tr("Bugun dushanba.", "It is Monday today.", "Today is Monday."), tr("Issiqmi?", "Is it hot?")],
      fix: [
        fix("Is cold today.", "It is cold today.", "Ega kerak: it."),
        fix("There is hot.", "It is hot.", "Ob-havoda it."),
        fix("Is very late.", "It is very late.", "Ega tushib qolgan."),
        fix("Is it cold? — Yes, is.", "Is it cold? — Yes, it is.", "Qisqa javobda it."),
      ],
      order: [order("It is cold today."), order("It is six o'clock."), order("Is it hot?")],
      speaking: [
        speak("Is it cold today?", "Bugun sovuqmi?", "Yes, it is. / No, it isn't. It is warm."),
        speak("What time is it now?", "Hozir soat nechchi?", "It is … o'clock."),
        speak("What day is it today?", "Bugun qaysi kun?", "It is …"),
      ],
    },
  }),

  // ── A1-12 Have / Have got
  "A1-12": lesson({
    intro: "have / have got — «… bor». Oʻzbekchada «Mening mashinam bor», inglizchada I have a car yoki I have got a car.",
    rules: [
      {
        title: "Menda bor",
        titleEn: "I have got / she has got",
        text: "Egalik, oila, tashqi koʻrinish uchun: I [have got] a car. She [has got] two brothers. he / she / it bilan — has got.",
        formula: formula("Ega", "key:have got / has got", "slot:nima?"),
        table: {
          head: ["Ega", "Shakl", "Qisqasi"],
          rows: [
            ["I / you / we / they", "have got", "'ve got"],
            ["he / she / it", "has got", "'s got"],
          ],
          enCols: [0, 1, 2],
        },
        warn: "✗ She have got a cat. → ✓ She [has got] a cat.",
      },
      {
        title: "Yoʻq",
        titleEn: "haven't got / hasn't got",
        text: "[haven't got] / [hasn't got]: I haven't got a phone. He hasn't got a car.",
      },
      {
        title: "Savol va qisqa javob",
        titleEn: "Have you got…?",
        text: "[Have] you [got] a pen? — Yes, I have. / No, I haven't. [Has] she [got] a car? — Yes, she has.",
        warn: "✗ Yes, I have got. → ✓ Yes, I [have].",
      },
      {
        title: "have — got siz",
        titleEn: "I have a car. = I have got a car.",
        text: "Tasdiq gapda got siz ham aytiladi, maʼnosi bir xil: I [have] a car. She [has] a cat. have bilan savol va inkor (Do you have…? I don't have…) A1-21 va A1-22 bekatlarida keladi.",
        examples: [ex("I [have] a brother.", "Mening akam bor."), ex("Malika [has] a cat.", "Malikaning mushugi bor.")],
      },
    ],
    examples: [
      group("pos", "Bor", [ex("I [have got] a new phone.", "Mening yangi telefonim bor."), ex("Malika [has got] two sisters.", "Malikaning ikkita singlisi bor."), ex("We [have got] a big house.", "Bizning katta uyimiz bor.")]),
      group("neg", "Yoʻq", [ex("I [haven't got] a car.", "Mening mashinam yoʻq."), ex("He [hasn't got] a cat.", "Uning mushugi yoʻq.")]),
      group("q", "Savol", [ex("[Have] you [got] a pen? — Yes, I have.", "Ruchkangiz bormi? — Ha."), ex("[Has] Aziz [got] a bike? — No, he hasn't.", "Azizning velosipedi bormi? — Yoʻq.")]),
    ],
    quiz: [
      q("I ___ a new phone.", "Mening yangi telefonim bor.", ["has got", "have got", "am got"], 1, "I bilan have got."),
      q("Malika ___ two sisters.", "Malikaning ikkita singlisi bor.", ["has got", "have got", "is got"], 0, "she bilan has got."),
      q("We ___ a car.", "Bizning mashinamiz yoʻq.", ["hasn't got", "aren't got", "haven't got"], 2, "we bilan haven't got."),
      q("___ you got a pen?", "Ruchkangiz bormi?", ["Has", "Have", "Are"], 1, "you bilan Have."),
      q("Has he got a bike? — Yes, he ___.", "Ha.", ["has", "has got", "have"], 0, "Qisqa javob: Yes, he has."),
      q("Qaysi gap toʻgʻri?", "Uning mushugi bor.", ["She have got a cat.", "She has got a cat.", "She is got a cat."], 1, "she bilan has got."),
      q("My brother ___ a computer.", "Akamning kompyuteri yoʻq.", ["haven't got", "hasn't got", "isn't got"], 1, "he bilan hasn't got."),
      q("Malika ___ a cat.", "Malikaning mushugi bor.", ["have", "has", "is"], 1, "she bilan has (has got ham toʻgʻri)."),
    ],
    practice: {
      translate: [
        tr("Mening yangi telefonim bor.", "I have got a new phone.", "I've got a new phone.", "I have a new phone."),
        tr("Malikaning ikkita akasi bor.", "Malika has got two brothers.", "Malika has two brothers."),
        tr("Bizning mashinamiz yoʻq.", "We haven't got a car.", "We have not got a car.", "~We don't have a car."),
        tr("Ruchkangiz bormi?", "Have you got a pen?", "~Do you have a pen?"),
      ],
      fix: [
        fix("She have got a cat.", "She has got a cat.", "she bilan has."),
        fix("I has got a pen.", "I have got a pen.", "I bilan have."),
        fix("Have you got a car? — Yes, I have got.", "Have you got a car? — Yes, I have.", "Qisqa javob."),
        fix("Has they got a house?", "Have they got a house?", "they bilan have."),
      ],
      order: [order("I have got a new phone."), order("She has got two brothers."), order("Have you got a pen?")],
      speaking: [
        speak("Have you got a brother?", "Akangiz yoki ukangiz bormi?", "Yes, I have. I have got two brothers. / No, I haven't."),
        speak("Have you got a car?", "Mashinangiz bormi?", "Yes, I have. / No, I haven't."),
        speak("Has your friend got a cat?", "Doʻstingizning mushugi bormi?", "Yes, he has. / No, she hasn't."),
      ],
    },
  }),

  // ── A1-13 Imperatives and Let's
  "A1-13": lesson({
    intro: "Buyruq va iltimos: Sit down. Open the door. Don't run. Taklif: Let's go!",
    rules: [
      {
        title: "Buyruq",
        titleEn: "Open the door.",
        text: "Feʼlning oʻzi, egasiz: [Open] the door. [Sit] down. Muloyim boʻlishi uchun please: Please [close] the window.",
        formula: formula("key:feʼl", "slot:…"),
        warn: "✗ You sit down! (qoʻpol) → ✓ [Sit] down, please.",
      },
      {
        title: "Mumkin emas: Don't",
        titleEn: "Don't run!",
        text: "[Don't] + feʼl: Don't run! Don't open the window. be bilan: [Don't be] late.",
        warn: "✗ Not run! / ✗ No run! → ✓ [Don't] run!",
      },
      {
        title: "Taklif: Let's",
        titleEn: "Let's go!",
        text: "«Keling, …-aylik»: [Let's] go! [Let's] play football. Inkori: [Let's not] go.",
      },
    ],
    examples: [
      group("do", "Buyruq", [ex("[Open] your books.", "Kitoblaringizni oching."), ex("[Sit] down, please.", "Oʻtiring, iltimos."), ex("[Be] quiet, please.", "Iltimos, jim boʻling.")]),
      group("dont", "Don't", [ex("[Don't] run!", "Yugurmang!"), ex("[Don't] be late.", "Kechikmang."), ex("[Don't] open the door.", "Eshikni ochmang.")]),
      group("lets", "Let's", [ex("[Let's] go to the park.", "Keling, parkka boraylik."), ex("[Let's] play football.", "Keling, futbol oʻynaylik."), ex("[Let's] go home.", "Keling, uyga ketaylik.")]),
    ],
    quiz: [
      q("___ the door, please.", "Eshikni oching, iltimos.", ["Open", "Opens", "To open"], 0, "Buyruq — feʼlning oʻzi."),
      q("___ run in the classroom!", "Sinfda yugurmang!", ["Not", "No", "Don't"], 2, "Taqiq: Don't."),
      q("___ go to the park!", "Keling, parkka boraylik!", ["Let's", "Let", "We"], 0, "Taklif: Let's."),
      q("Qaysi gap toʻgʻri?", "Oʻtiring, iltimos.", ["Sit down, please.", "Sits down, please.", "You sitting down, please."], 0, "Feʼlning oʻzi."),
      q("___ late, please.", "Iltimos, kechikmang.", ["Not be", "Don't be", "No be"], 1, "Don't + be."),
      q("Let's ___ football.", "Keling, futbol oʻynaylik.", ["play", "plays", "to play"], 0, "Let's + feʼl."),
      q("Qaysi gapda xato bor?", undefined, ["Close your book.", "Don't touch it.", "Not open the window."], 2, "Taqiq: Don't open."),
      q("___ quiet, please.", "Iltimos, jim boʻling.", ["Are", "Be", "Is"], 1, "Buyruqda be."),
    ],
    practice: {
      translate: [tr("Eshikni oching.", "Open the door.", "Open the door, please."), tr("Yugurmang!", "Don't run!"), tr("Keling, parkka boraylik.", "Let's go to the park."), tr("Kechikmang.", "Don't be late.")],
      fix: [
        fix("Not run!", "Don't run!", "Taqiq: Don't."),
        fix("Opens the book.", "Open the book.", "Feʼlning oʻzi."),
        fix("Let's to go.", "Let's go.", "Let's + feʼl."),
        fix("Don't late.", "Don't be late.", "be kerak."),
      ],
      order: [order("Open the door, please."), order("Don't run!"), order("Let's go home.")],
      speaking: [
        speak("You are the teacher. Say three things to the class.", "Siz oʻqituvchisiz. Sinfga uchta buyruq ayting.", "Open your books. Sit down. Don't talk."),
        speak("Your friend is bored. Say a sentence with Let's.", "Doʻstingiz zerikdi. Let's bilan taklif ayting.", "Let's go to the park! / Let's play football!"),
        speak("A guest is at the door. Say two things.", "Eshikda mehmon. Unga ikki gap ayting.", "Come in, please. Sit down."),
      ],
    },
  }),

  // ── A1-14 Can / Can't
  "A1-14": lesson({
    intro: "can — «… ola olaman». Qobiliyat va ruxsat uchun.",
    rules: [
      {
        title: "Qila olaman",
        titleEn: "I can swim.",
        text: "Qobiliyat uchun: I [can] swim. She [can] speak English. can hamma ega bilan bir xil, -s olmaydi; undan keyin feʼl toʻgʻridan-toʻgʻri (to siz).",
        formula: formula("Ega", "key:can / can't", "feʼl"),
        warn: "✗ He cans swim. / ✗ He can to swim. → ✓ He [can] swim.",
      },
      {
        title: "Inkor va savol",
        titleEn: "can't, Can you…?",
        text: "[can't] = cannot: I can't drive. Savol: [Can] you cook? — Yes, I can. / No, I can't.",
      },
      {
        title: "Ruxsat",
        titleEn: "Can I…?",
        text: "Ruxsat soʻrash: [Can] I open the window? Ruxsat berish: You [can] sit here. Taqiq: You [can't] park here.",
      },
    ],
    examples: [
      group("ab", "Qobiliyat", [ex("I [can] swim.", "Men suza olaman."), ex("My sister [can] cook plov.", "Singlim palov pishira oladi."), ex("He [can't] drive.", "U mashina hayday olmaydi.")]),
      group("q", "Savol", [ex("[Can] you speak English? — Yes, I can.", "Inglizcha gapira olasizmi? — Ha."), ex("[Can] Aziz swim? — No, he can't.", "Aziz suza oladimi? — Yoʻq.")]),
      group("perm", "Ruxsat", [ex("[Can] I come in?", "Kirsam boʻladimi?"), ex("You [can] sit here.", "Shu yerga oʻtirishingiz mumkin."), ex("You [can't] park here.", "Bu yerda mashina qoʻyish mumkin emas.")]),
    ],
    quiz: [
      q("She ___ swim.", "U suza oladi.", ["can", "cans", "can to"], 0, "can oʻzgarmaydi."),
      q("I ___ drive. I am ten.", "Men mashina hayday olmayman. Oʻn yoshdaman.", ["can", "can't", "don't can"], 1, "Inkor: can't."),
      q("___ you speak English?", "Inglizcha gapira olasizmi?", ["Can", "Are", "Is"], 0, "Savol: Can you…?"),
      q("Qaysi gap toʻgʻri?", "U yaxshi ovqat pishira oladi.", ["He can cooks well.", "He can to cook well.", "He can cook well."], 2, "can + feʼl."),
      q("Can your sister read? — Yes, she ___.", "Ha.", ["can", "cans", "is"], 0, "Yes, she can."),
      q("___ I open the window?", "Derazani ochsam boʻladimi?", ["Am", "Can", "Is"], 1, "Ruxsat: Can I…?"),
      q("You ___ park here. It's a hospital.", "Bu yerda mashina qoʻyish mumkin emas.", ["can", "can't", "cans"], 1, "Taqiq: can't."),
      q("Qaysi gapda xato bor?", undefined, ["We can play chess.", "They can't swim.", "Aziz cans read."], 2, "can -s olmaydi."),
    ],
    practice: {
      translate: [tr("Men suza olaman.", "I can swim."), tr("U mashina hayday olmaydi.", "He can't drive.", "She can't drive.", "He cannot drive.", "She cannot drive."), tr("Inglizcha gapira olasizmi?", "Can you speak English?"), tr("Derazani ochsam boʻladimi?", "Can I open the window?")],
      fix: [
        fix("He cans swim.", "He can swim.", "can -s olmaydi."),
        fix("I can to drive.", "I can drive.", "can dan keyin to yoʻq."),
        fix("She can cooks.", "She can cook.", "can + oddiy feʼl."),
        fix("I don't can swim.", "I can't swim.", "Inkor: can't."),
      ],
      order: [order("I can swim."), order("She can't drive."), order("Can you speak English?")],
      speaking: [
        speak("Can you swim?", "Suza olasizmi?", "Yes, I can. / No, I can't."),
        speak("Can you cook plov?", "Palov pishira olasizmi?", "Yes, I can. / No, I can't. My mother can."),
        speak("Can you play football?", "Futbol oʻynay olasizmi?", "Yes, I can. / No, I can't. I can play chess."),
      ],
    },
  }),

  // ── A1-15 Countable and uncountable nouns
  "A1-15": lesson({
    intro: "Baʼzi narsalarni sanab boʻladi (an apple, two apples), baʼzilarini — yoʻq (water, bread, money).",
    rules: [
      {
        title: "Sanaladigan otlar",
        titleEn: "an apple, two apples",
        text: "Birlikda a / an oladi, koʻplikda -s: [an] apple, two [apples]. Birlik — is, koʻplik — are.",
      },
      {
        title: "Sanalmaydigan otlar",
        titleEn: "water, milk, bread, money",
        text: "water, milk, tea, bread, rice, sugar, money, music — ularni sanab boʻlmaydi. Ular a / an olmaydi, -s olmaydi va is bilan keladi: The water [is] cold.",
        table: {
          head: ["Sanaladigan", "Sanalmaydigan"],
          rows: [
            ["an apple, two apples", "water"],
            ["a cup, three cups", "tea"],
            ["a dollar, ten dollars", "money"],
            ["an egg, two eggs", "bread"],
          ],
          enCols: [0, 1],
        },
        warn: "✗ a bread, breads → ✓ bread. ✗ The money are… → ✓ The money [is]…",
      },
      {
        title: "Oʻlchov bilan sanash",
        titleEn: "a cup of tea, a bottle of water",
        text: "Sanalmaydigan narsani idish bilan sanaymiz: [a cup of] tea, [a bottle of] water, [a kilo of] rice, two [cups of] tea.",
      },
    ],
    examples: [
      group("c", "Sanaladigan", [ex("There is [an] egg on the table.", "Stolda tuxum bor."), ex("There are three [apples] in the bag.", "Sumkada uchta olma bor."), ex("I have got two [cups].", "Menda ikkita finjon bor.")]),
      group("u", "Sanalmaydigan", [ex("The water [is] cold.", "Suv sovuq."), ex("The bread [is] fresh.", "Non yangi."), ex("The money [is] in my bag.", "Pul sumkamda.")]),
      group("m", "Oʻlchov", [ex("[a cup of] tea", "bir finjon choy"), ex("two [bottles of] water", "ikki shisha suv"), ex("[a kilo of] rice", "bir kilo guruch")]),
    ],
    quiz: [
      q("The milk ___ cold.", "Sut sovuq.", ["is", "are", "am"], 0, "Sanalmaydi: is."),
      q("Qaysi gap toʻgʻri?", "Non yangi.", ["The bread is fresh.", "The breads are fresh.", "A bread is fresh."], 0, "bread sanalmaydi."),
      q("There are three ___ in the bag.", "Sumkada uchta olma bor.", ["apple", "apples", "an apple"], 1, "Sanaladi: apples."),
      q("Can I have ___ water?", "Bir shisha suv bera olasizmi?", ["a bottle of", "a", "an"], 0, "Sanalmaydi: a bottle of water."),
      q("The money ___ on the table.", "Pul stol ustida.", ["are", "is", "am"], 1, "money — sanalmaydi: is."),
      q("There is ___ egg in the fridge.", "Muzlatgichda tuxum bor.", ["a", "an", "—"], 1, "egg sanaladi, unli: an."),
      q("Qaysi soʻz sanalmaydi?", undefined, ["apple", "rice", "car"], 1, "rice — sanalmaydi."),
      q("Qaysi gapda xato bor?", undefined, ["The tea is hot.", "There are two cups.", "There are three breads."], 2, "bread sanalmaydi."),
    ],
    practice: {
      translate: [tr("Suv sovuq.", "The water is cold."), tr("Sumkada uchta olma bor.", "There are three apples in the bag."), tr("bir finjon choy", "a cup of tea"), tr("Pul sumkamda.", "The money is in my bag.")],
      fix: [
        fix("a bread", "bread", "bread sanalmaydi."),
        fix("The milk are cold.", "The milk is cold.", "Sanalmaydi: is."),
        fix("two waters", "two bottles of water", "Oʻlchov bilan."),
        fix("The money are here.", "The money is here.", "money: is."),
      ],
      order: [order("The water is cold."), order("There are three apples."), order("Can I have a cup of tea?")],
      speaking: [
        speak("Is the tea hot?", "Choy issiqmi?", "Yes, it is. / No, it is cold."),
        speak("Is there bread at home?", "Uyda non bormi?", "Yes, there is. / No, there isn't."),
        speak("Is there milk in your fridge?", "Muzlatgichingizda sut bormi?", "Yes, there is. / No, there isn't."),
      ],
    },
  }),
};
