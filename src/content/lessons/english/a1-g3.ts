import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/** A1 stations 11–15 (group 3). Before them: to be, nouns, articles, possessives, this / that, there is, in / on / at. */
export const g3: Record<string, StationLesson> = {
  // ── A1-11 It: weather, time, day, distance
  "A1-11": lesson({
    intro: "«Sovuq», «Soat besh» — oʻzbekchada ega yoʻq. Inglizchada ega shart, shu joyga it qoʻyiladi.",
    rules: rulesOf("A1-11"),
    examples: [
      group("w", "Ob-havo", [ex("[It is] sunny today.", "Bugun quyoshli."), ex("[It is] windy in Tashkent.", "Toshkentda havo shamolli."), ex("[Is it] cold? — No, it isn't.", "Sovuqmi? — Yoʻq.")]),
      group("t", "Vaqt va kun", [ex("[It is] eight o'clock.", "Soat sakkiz."), ex("[It is] early.", "Hali erta."), ex("[It is] Sunday.", "Bugun yakshanba.")]),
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
      translate: [tr("Bugun bulutli.", "It is cloudy today.", "Today it is cloudy."), tr("Soat oʻn.", "It is ten o'clock.", "It is 10 o'clock.", "It is ten."), tr("Bugun juma emas.", "It is not Friday today.", "Today it is not Friday."), tr("Bozorgacha uzoqmi?", "Is it far to the market?")],
      fix: [
        fix("Is snowy in the mountains.", "It is snowy in the mountains.", "Ob-havo gapida ega — it."),
        fix("Now is nine o'clock.", "It is nine o'clock now.", "Vaqt: It is … o'clock."),
        fix("Today is cold.", ["It is cold today.", "Today it is cold."], "Ob-havo: It is cold."),
        fix("What time it is?", "What time is it?", "Savolda is egadan oldin: What time is it?"),
      ],
      order: [order("It is very windy today."), order("Is it eleven o'clock?"), order("It is not far from here.")],
      speaking: [
        speak("Is it sunny today?", "Bugun havo quyoshlimi?", "Yes, it is. / No, it isn't. It is cloudy."),
        speak("What time is it now?", "Hozir soat nechchi?", "It is … o'clock."),
        speak("What day is it today?", "Bugun qaysi kun?", "It is …"),
      ],
    },
  }),

  // ── A1-12 Have / Have got
  "A1-12": lesson({
    intro: "have / have got — «… bor». Oʻzbekchada «Mening mashinam bor», inglizchada I have a car yoki I have got a car.",
    rules: rulesOf("A1-12"),
    examples: [
      group("pos", "Bor", [ex("I [have got] a big family.", "Mening katta oilam bor."), ex("Malika [has got] a red bike.", "Malikaning qizil velosipedi bor."), ex("We [have got] a big house.", "Bizning katta uyimiz bor.")]),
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
      translate: [tr("Mening ikkita akam bor.", "I have got two brothers.", "I have two brothers."), tr("Alining telefoni yoʻq.", "Ali hasn't got a phone.", "~Ali doesn't have a phone."), tr("Sizda katta sumka bormi?", "Have you got a big bag?", "~Do you have a big bag?"), tr("Ularning bogʻi katta.", "They have got a big garden.", "They have a big garden.")],
      fix: [
        fix("My aunt have got a small shop.", ["My aunt has got a small shop.", "My aunt has a small shop."], "my aunt = she: has."),
        fix("Has they got a car?", "Have they got a car?", "they bilan have."),
        fix("We not have got time.", "We haven't got time.", "Inkor: haven't got."),
        fix("Aziz is have a sister.", ["Aziz has a sister.", "Aziz has got a sister."], "have oldida is kerak emas."),
      ],
      order: [order("Has your cat got blue eyes?"), order("We have got three children."), order("My uncle has a big farm.")],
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
    rules: rulesOf("A1-13"),
    examples: [
      group("do", "Buyruq", [ex("[Open] your books.", "Kitoblaringizni oching."), ex("[Stand] up, please.", "Turing, iltimos."), ex("[Be] careful!", "Ehtiyot boʻling!")]),
      group("dont", "Don't", [ex("[Don't] run!", "Yugurmang!"), ex("[Don't] be late.", "Kechikmang."), ex("[Don't] open the door.", "Eshikni ochmang.")]),
      group("lets", "Let's", [ex("[Let's] go to the zoo.", "Keling, hayvonot bogʻiga boraylik."), ex("[Let's] watch a film.", "Keling, film koʻraylik."), ex("[Let's] go home.", "Keling, uyga ketaylik.")]),
    ],
    quiz: [
      q("___ the door, please.", "Eshikni oching, iltimos.", ["Open", "Opens", "To open"], 0, "Buyruq — feʼlning oʻzi."),
      q("___ run in the classroom!", "Sinfda yugurmang!", ["Not", "No", "Don't"], 2, "Taqiq: Don't."),
      q("___ go to the park!", "Keling, parkka boraylik!", ["Let's", "Let", "We"], 0, "Taklif: Let's."),
      q("Qaysi gap toʻgʻri?", "Oʻtiring, iltimos.", ["Sit down, please.", "Sits down, please.", "You sitting down, please."], 0, "Feʼlning oʻzi."),
      q("___ late, please.", "Iltimos, kechikmang.", ["Not be", "Don't be", "No be"], 1, "Don't + be."),
      q("Let's ___ football.", "Keling, futbol oʻynaylik.", ["play", "plays", "to play"], 0, "Let's + feʼl."),
      q("Qaysi gapda xato bor?", undefined, ["Close your book.", "Don't touch it.", "Not open the window."], 2, "Taqiq: Don't open."),
      q("___ nice to your sister.", "Singlingizga mehribon boʻling.", ["Are", "Be", "Is"], 1, "Buyruqda be."),
    ],
    practice: {
      translate: [tr("Derazani yoping.", "Close the window.", "Close the window, please.", "Please close the window."), tr("Darsda gaplashmang.", "Don't talk in class.", "Don't talk in the lesson."), tr("Choy ichaylik.", "Let's drink tea.", "Let's have tea."), tr("Shu yerda kuting.", "Wait here.", "Wait here, please.", "Please wait here.")],
      fix: [
        fix("No eat in the room!", "Don't eat in the room!", "Taqiq: Don't + feʼl."),
        fix("Let's playing tennis.", "Let's play tennis.", "Let's + feʼl (-ing siz)."),
        fix("Not be angry.", "Don't be angry.", "Taqiq: Don't be…"),
        fix("Lets swim in the river.", "Let's swim in the river.", "Let's — apostrof bilan (let us)."),
      ],
      order: [order("Don't eat ice cream now."), order("Let's have lunch at home."), order("Please write your name here.")],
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
    rules: rulesOf("A1-14"),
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
      translate: [tr("Men gitara chala olaman.", "I can play the guitar.", "I can play guitar."), tr("U (ayol) mashina hayday olmaydi.", "She can't drive a car.", "She can't drive."), tr("Qalamingizni olsam boʻladimi?", "Can I take your pencil?", "Can I have your pencil?", "~Can I borrow your pencil?"), tr("Biz ruscha gapira olamiz.", "We can speak Russian.")],
      fix: [
        fix("He can to play chess.", "He can play chess.", "can dan keyin to yoʻq."),
        fix("Can he speaks French?", "Can he speak French?", "can dan keyin feʼl oʻzgarmaydi (-s yoʻq)."),
        fix("My grandmother not can read.", "My grandmother can't read.", "Inkor: can't (cannot)."),
        fix("Your brother can cook?", "Can your brother cook?", "Savolda can oldinga chiqadi."),
      ],
      order: [order("Can you write your name?"), order("My friends can't swim well."), order("Can I close the door?")],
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
    rules: rulesOf("A1-15"),
    examples: [
      group("c", "Sanaladigan", [ex("There is [an] egg on the table.", "Stolda tuxum bor."), ex("There are two [bananas] on the plate.", "Likopchada ikkita banan bor."), ex("I have got two [cups].", "Menda ikkita finjon bor.")]),
      group("u", "Sanalmaydigan", [ex("The water [is] cold.", "Suv sovuq."), ex("The rice [is] hot.", "Guruch issiq."), ex("The money [is] in my bag.", "Pul sumkamda.")]),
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
      translate: [tr("Guruch arzon.", "Rice is cheap.", "The rice is cheap."), tr("bir stakan sharbat", "a glass of juice"), tr("uch piyola choy", "three cups of tea"), tr("Muzlatgichda pishloq bor.", "There is cheese in the fridge.", "~There is some cheese in the fridge.")],
      fix: [
        fix("The juice are sweet.", "The juice is sweet.", "juice — sanalmaydi: is."),
        fix("two glass of milk", "two glasses of milk", "Sanaladigani — glass: two glasses."),
        fix("There is a sugar in the tea.", "There is sugar in the tea.", "sugar — sanalmaydi: a yoʻq."),
        fix("Can I have a bread?", ["Can I have a piece of bread?", "Can I have bread?"], "bread — sanalmaydi: a piece of bread."),
      ],
      order: [order("The milk is very fresh."), order("Is there juice in the bottle?"), order("I have got a bag of flour.")],
      speaking: [
        speak("Is the tea hot?", "Choy issiqmi?", "Yes, it is. / No, it is cold."),
        speak("Is there bread at home?", "Uyda non bormi?", "Yes, there is. / No, there isn't."),
        speak("Is there milk in your fridge?", "Muzlatgichingizda sut bormi?", "Yes, there is. / No, there isn't."),
      ],
    },
  }),
};
