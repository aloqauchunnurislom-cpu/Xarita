import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/**
 * Lessons of the A1 roadmap (2026-12-10, user request: the Present Simple stations had no grammar). New: A1-42, A1-43, A1-44,
 * A1-45; rewritten for their place on the roadmap: A1-18, A1-19 (no my / your yet), A1-09 (positive only), A1-21 (don't only).
 * They replace the older lessons with the same ids (see ./index.ts).
 */
export const g10: Record<string, StationLesson> = {
  // ── A1-42 To be: negative
  "A1-42": lesson({
    intro: "«Emas» — am / is / are + not: I am not, he isn't, they aren't.",
    rules: rulesOf("A1-42"),
    examples: [
      group("full", "Toʻliq shakl", [
        ex("I [am not] a driver.", "Men haydovchi emasman."),
        ex("Laylo [is not] at work.", "Laylo ishda emas."),
        ex("We [are not] from Nukus.", "Biz Nukusdan emasmiz."),
      ]),
      group("short", "Qisqa shakl", [
        ex("He [isn't] old.", "U qari emas."),
        ex("The door [isn't] open.", "Eshik ochiq emas."),
        ex("Ali and Laylo [aren't] busy.", "Ali bilan Laylo band emas."),
        ex("I['m not] sad.", "Men xafa emasman."),
      ]),
    ],
    quiz: [
      q("I ___ a nurse.", "Men hamshira emasman.", ["am not", "is not", "not am"], 0, "I bilan am not; not feʼldan keyin keladi."),
      q("She ___ from England.", "U Angliyadan emas.", ["aren't", "isn't", "am not"], 1, "She bilan is → isn't."),
      q("We ___ at the park.", "Biz parkda emasmiz.", ["isn't", "am not", "aren't"], 2, "We bilan are → aren't."),
      q("The coffee ___ hot.", "Qahva issiq emas.", ["isn't", "aren't", "not"], 0, "Bitta narsa (it): isn't."),
      q("Qaysi gap toʻgʻri?", "Men kasal emasman.", ["I not ill.", "I amn't ill.", "I'm not ill."], 2, "am + not qisqarmaydi, ega qisqaradi: I'm not."),
      q("Ali and Umid ___ here today.", "Ali bilan Umid bugun bu yerda emas.", ["aren't", "isn't", "am not"], 0, "Ikki kishi = they: aren't."),
      q("Qaysi gapda xato bor?", undefined, ["You are not late.", "He not is a cook.", "It isn't cheap."], 1, "Not feʼldan keyin: He is not a cook."),
      q("You ___ young.", "Siz yosh emassiz.", ["isn't", "aren't", "am not"], 1, "You bilan are → aren't."),
    ],
    practice: {
      translate: [
        tr("Nodira oʻquvchi emas.", "Nodira is not a pupil.", "Nodira is not a student."),
        tr("Biz tayyor emasmiz.", "We are not ready."),
        tr("Mashina toza emas.", "The car is not clean."),
        tr("Aka-ukalar hozir bogʻda emas.", "The brothers are not in the garden now.", "~My brothers are not in the garden now."),
      ],
      fix: [
        fix("She not is happy.", ["She is not happy.", "She isn't happy."], "Not feʼldan keyin keladi."),
        fix("We isn't tired.", "We aren't tired.", "We bilan are → aren't."),
        fix("I not angry today.", "I am not angry today.", "am tushib qolgan."),
        fix("The phone aren't new.", "The phone isn't new.", "Bitta narsa: isn't."),
      ],
      order: [order("The weather is not good today."), order("Aziz and I are not doctors."), order("It isn't a small town.")],
      speaking: [
        speak("You: two things you are not.", "Siz kim yoki qanday emassiz? Ikki gap ayting.", "I am not a doctor. I am not tired."),
        speak("The weather today: what is it not?", "Bugun havo qanday emas?", "It isn't cold. It isn't hot."),
        speak("A friend: where is he or she not now?", "Doʻstingiz hozir qayerda emas?", "Ali isn't at school. He isn't at home."),
      ],
    },
  }),

  // ── A1-18 Present Simple: I / you / we / they
  "A1-18": lesson({
    intro: "Present Simple — odat va doimiy holat: I work, we live, they play. Feʼl oʻzgarmaydi, am / is / are kerak emas.",
    rules: rulesOf("A1-18"),
    examples: [
      group("habits", "Odatlar", [
        ex("I [get up] at seven.", "Men yettida turaman."),
        ex("We [go] to school every day.", "Biz har kuni maktabga boramiz."),
        ex("They [play] tennis on Sunday.", "Ular yakshanba kuni tennis oʻynaydi."),
        ex("You [cook] very well.", "Siz juda yaxshi ovqat pishirasiz."),
      ]),
      group("facts", "Doimiy holat va haqiqat", [
        ex("I [live] in Fergana.", "Men Fargʻonada yashayman."),
        ex("Ali and Laylo [speak] English.", "Ali bilan Laylo inglizcha gapiradi."),
        ex("Cats [drink] milk.", "Mushuklar sut ichadi."),
      ]),
      group("feelings", "Yoqtirish, xohish, bilish", [
        ex("I [like] apples.", "Men olmani yaxshi koʻraman."),
        ex("We [want] a big house.", "Biz katta uy xohlaymiz."),
        ex("They [know] the answer.", "Ular javobni biladi."),
      ]),
    ],
    quiz: [
      q("I ___ in Tashkent.", "Men Toshkentda yashayman.", ["live", "am live", "living"], 0, "Feʼlning oʻzi: I live."),
      q("We ___ tea every morning.", "Biz har ertalab choy ichamiz.", ["are drink", "drink", "are"], 1, "We bilan feʼlning oʻzi."),
      q("They ___ good singers.", "Ular yaxshi qoʻshiqchi.", ["sing", "are", "do"], 1, "Harakat yoʻq, kasb — to be: They are good singers."),
      q("Qaysi gap toʻgʻri?", "Biz kechasi oʻqiymiz.", ["We are study at night.", "We study at night.", "We at night study."], 1, "are ortiqcha, feʼl egadan keyin turadi."),
      q("The children ___ football in the park.", "Bolalar parkda futbol oʻynaydi.", ["play", "are play", "is play"], 0, "The children = they: play."),
      q("I get up ___ six.", "Men oltida turaman.", ["in", "on", "at"], 2, "Soat bilan — at."),
      q("We work ___ Saturday.", "Biz shanba kuni ishlaymiz.", ["on", "at", "in"], 0, "Hafta kuni bilan — on."),
      q("They listen ___ music.", "Ular musiqa tinglaydi.", ["—", "to", "at"], 1, "listen to."),
      q("Qaysi gapda xato bor?", undefined, ["We like music.", "They are work here.", "I read every day."], 1, "are ortiqcha: They work here."),
      q("You ___ very tired today.", "Siz bugun juda charchagansiz.", ["look are", "are", "work"], 1, "Holat (tired) — to be."),
    ],
    practice: {
      translate: [
        tr("Biz shanba kuni bozorga boramiz.", "We go to the market on Saturday.", "We go to the market on Saturdays."),
        tr("Ular ingliz tilini oʻrganadi.", "They learn English.", "They study English."),
        tr("Men har kuni non yeyman.", "I eat bread every day.", "Every day I eat bread."),
        tr("Siz yaxshi kuylaysiz.", "You sing well."),
      ],
      fix: [
        fix("We bread buy here.", "We buy bread here.", "Tartib: kim + feʼl + nima."),
        fix("I am go to work by bus.", "I go to work by bus.", "Feʼl bor — am kerak emas."),
        fix("The children chess play.", "The children play chess.", "Feʼl egadan keyin turadi."),
        fix("They get up in eight.", "They get up at eight.", "Soat bilan at."),
      ],
      order: [order("They have dinner at eight."), order("The girls get up early."), order("I walk to the park every evening.")],
      speaking: [
        speak("Say where you live.", "Qayerda yashashingizni ayting.", "I live in Tashkent."),
        speak("Say what you drink in the morning.", "Ertalab nima ichishingizni ayting.", "I drink tea in the morning."),
        speak("Talk about a day: 3 sentences with I.", "Kuningiz haqida 3 gap ayting.", "I get up at seven. I eat breakfast. I go to work."),
      ],
    },
  }),

  // ── A1-19 Present Simple: he / she / it
  "A1-19": lesson({
    intro: "he, she, it bilan feʼlga -s qoʻshiladi: she works, he lives. Eng koʻp unutiladigan qoida shu.",
    rules: rulesOf("A1-19"),
    examples: [
      group("s", "-s", [
        ex("Nodira [works] in a school.", "Nodira maktabda ishlaydi."),
        ex("Aziz [lives] in Bukhara.", "Aziz Buxoroda yashaydi."),
        ex("The bus [stops] near the bank.", "Avtobus bank yonida toʻxtaydi."),
      ]),
      group("es", "-es / -ies", [
        ex("Aziz [goes] to bed at ten.", "Aziz soat oʻnda yotadi."),
        ex("She [watches] films in the evening.", "U kechqurun film koʻradi."),
        ex("Laylo [studies] English.", "Laylo ingliz tilini oʻrganadi."),
      ]),
      group("compare", "Solishtiring", [
        ex("I [like] tea. She [likes] coffee.", "Men choyni yoqtiraman. U qahvani yoqtiradi."),
        ex("They [go] by car. He [goes] by metro.", "Ular mashinada boradi. U metroda boradi."),
        ex("The boys [play] chess. Ali [plays] football.", "Bolalar shaxmat oʻynaydi. Ali futbol oʻynaydi."),
      ]),
    ],
    quiz: [
      q("She ___ in a hospital.", "U kasalxonada ishlaydi.", ["work", "works", "working"], 1, "she bilan -s."),
      q("Umid ___ TV every evening.", "Umid har kech televizor koʻradi.", ["watchs", "watch", "watches"], 2, "ch bilan tugasa -es."),
      q("He ___ to work by bus.", "U ishga avtobusda boradi.", ["gos", "goes", "go"], 1, "go → goes."),
      q("Malika ___ English.", "Malika ingliz tilini oʻrganadi.", ["studies", "studys", "study"], 0, "Undosh + y → ies."),
      q("The boy ___ the guitar.", "Bola gitara chaladi.", ["plaies", "play", "plays"], 2, "Unli + y: faqat -s."),
      q("I ___ coffee. Laylo ___ tea.", "Men qahva ichaman. Laylo choy ichadi.", ["drink / drinks", "drinks / drink", "drink / drink"], 0, "I — drink, Laylo (she) — drinks."),
      q("Qaysi gap toʻgʻri?", "U Toshkentda yashaydi.", ["He live in Tashkent.", "He lives in Tashkent.", "He is live in Tashkent."], 1, "he bilan -s, is kerak emas."),
      q("Aziz and Laylo ___ here.", "Aziz bilan Laylo shu yerda ishlaydi.", ["works", "work", "are work"], 1, "Ikki kishi = they: -s yoʻq."),
      q("The lesson ___ at nine.", "Dars toʻqqizda tugaydi.", ["finish", "finishs", "finishes"], 2, "sh bilan tugasa -es."),
      q("Qaysi gapda xato bor?", undefined, ["She likes music.", "The teacher come at eight.", "It rains in spring."], 1, "The teacher (he / she): comes."),
    ],
    practice: {
      translate: [
        tr("Aziz futbol oʻynaydi.", "Aziz plays football."),
        tr("Malika ertalab qahva ichadi.", "Malika drinks coffee in the morning."),
        tr("Doʻkon soat oʻnda yopiladi.", "The shop closes at ten.", "The shop closes at 10."),
        tr("Oʻqituvchi koʻp kitob oʻqiydi.", "The teacher reads a lot.", "The teacher reads a lot of books."),
      ],
      fix: [
        fix("She go to the park.", "She goes to the park.", "she bilan -es: goes."),
        fix("He watchs films.", "He watches films.", "-ch bilan tugasa — -es: watches."),
        fix("Dilnoza studys at university.", "Dilnoza studies at university.", "Undosh + y → -ies: studies."),
        fix("The children plays in the garden.", "The children play in the garden.", "The children = they: -s yoʻq."),
      ],
      order: [order("The bus goes to the station."), order("Anvar teaches maths."), order("Aziz washes the car on Sunday.")],
      speaking: [
        speak("A friend: home and work.", "Doʻstingiz qayerda yashaydi va ishlaydi?", "Aziz lives in Tashkent. He works in a bank."),
        speak("A friend: two good foods.", "Doʻstingiz qanday ovqatni yoqtiradi?", "Malika likes plov and tea."),
        speak("One person's day: 3 sentences.", "Bitta odamning kuni haqida 3 gap.", "Ali gets up at six. He goes to school by bus. He plays football in the evening."),
      ],
    },
  }),

  // ── A1-43 Have / has
  "A1-43": lesson({
    intro: "«Menda … bor», «Mening … bor» — I have / she has.",
    rules: rulesOf("A1-43"),
    examples: [
      group("own", "Egalik", [
        ex("I [have] a new phone.", "Mening yangi telefonim bor."),
        ex("Malika [has] two cats.", "Malikaning ikkita mushugi bor."),
        ex("They [have] a small shop.", "Ularning kichkina doʻkoni bor."),
        ex("The house [has] a big garden.", "Uyning katta bogʻi bor."),
      ]),
      group("look", "Oila va tashqi koʻrinish", [
        ex("We [have] three children.", "Bizning uchta bolamiz bor."),
        ex("He [has] brown eyes.", "Uning koʻzlari jigarrang."),
      ]),
      group("phrases", "Tayyor iboralar", [
        ex("I [have] breakfast at eight.", "Men sakkizda nonushta qilaman."),
        ex("She [has] a cold.", "U shamollagan."),
        ex("We [have] an English lesson on Monday.", "Dushanba kuni ingliz tili darsimiz bor."),
      ]),
    ],
    quiz: [
      q("I ___ two brothers.", "Mening ikkita akam bor.", ["have", "has", "am"], 0, "I bilan have."),
      q("Aziz ___ a red bike.", "Azizning qizil velosipedi bor.", ["have", "haves", "has"], 2, "he bilan has."),
      q("The room ___ one window.", "Xonaning bitta derazasi bor.", ["has", "have", "is"], 0, "it bilan has."),
      q("She ___ hungry.", "Uning qorni och.", ["has", "is", "have"], 1, "Ochlik — holat: is."),
      q("They ___ lunch at two.", "Ular soat ikkida tushlik qiladi.", ["has", "are", "have"], 2, "have lunch — tushlik qilmoq."),
      q("I ___ fifteen.", "Men oʻn besh yoshdaman.", ["have", "am", "has"], 1, "Yosh to be bilan aytiladi."),
      q("Qaysi gap toʻgʻri?", "Boshim ogʻriyapti.", ["I have a headache.", "I am a headache.", "I has a headache."], 0, "have a headache."),
      q("Qaysi gapda xato bor?", undefined, ["We have a dog.", "Laylo have a car.", "It has a long tail."], 1, "Laylo (she): has."),
    ],
    practice: {
      translate: [
        tr("Menda uchta kalit bor.", "I have three keys."),
        tr("Nodiraning bitta singlisi bor.", "Nodira has one sister.", "Nodira has a sister."),
        tr("Ularning eski mashinasi bor.", "They have an old car."),
        tr("Biz yettida kechki ovqat yeymiz.", "We have dinner at seven.", "We eat dinner at seven."),
      ],
      fix: [
        fix("He have a big family.", "He has a big family.", "he bilan has."),
        fix("I am have a question.", "I have a question.", "have — feʼlning oʻzi, am kerak emas."),
        fix("She has twenty.", "She is twenty.", "Yosh — to be bilan."),
        fix("We have a breakfast at home.", "We have breakfast at home.", "have breakfast — a kerak emas."),
      ],
      order: [order("Ali has a very good job."), order("The children have dinner at six."), order("I have a shower every evening.")],
      speaking: [
        speak("Family: brothers and sisters?", "Nechta aka-uka, opa-singlingiz bor?", "I have one brother and two sisters."),
        speak("A bag: three things you have.", "Sumkangizdagi uch narsani ayting.", "I have a book, a pen and a phone."),
        speak("A friend: eyes and hair.", "Doʻstingizning koʻzi va sochi qanday?", "She has green eyes. She has long hair."),
      ],
    },
  }),

  // ── A1-09 There is / There are: positive
  "A1-09": lesson({
    intro: "There is / there are — «… bor». Oʻzbekchada «bor» oxirida, inglizchada boshida.",
    rules: rulesOf("A1-09"),
    examples: [
      group("one", "There is — bitta", [
        ex("[There is] a bank in my street.", "Koʻchamda bank bor."),
        ex("[There is] a cat in the car.", "Mashinada mushuk bor."),
        ex("[There is] water in the glass.", "Stakanda suv bor."),
      ]),
      group("many", "There are — bir nechta", [
        ex("[There are] three rooms in our house.", "Uyimizda uchta xona bor."),
        ex("[There are] five chairs near the table.", "Stol yonida beshta stul bor."),
        ex("[There are] people in the shop.", "Doʻkonda odamlar bor."),
      ]),
    ],
    quiz: [
      q("___ a cat in the room.", "Xonada mushuk bor.", ["There is", "There are", "It is"], 0, "Bitta: there is."),
      q("___ two pens on the table.", "Stolda ikkita ruchka bor.", ["There is", "There are", "They are"], 1, "Koʻplik: there are."),
      q("Qaysi gap toʻgʻri?", "Sumkada kitob bor.", ["In the bag a book.", "There is a book in the bag.", "There are a book in the bag."], 1, "there is + birlik."),
      q("There ___ milk in the cup.", "Piyolada sut bor.", ["are", "is", "have"], 1, "Sut sanalmaydi: there is."),
      q("The bag is ___ the chair.", "Sumka stul tagida.", ["under", "on", "behind"], 0, "tagida — under."),
      q("There ___ three children in the car.", "Mashinada uchta bola bor.", ["is", "are", "has"], 1, "children — koʻplik."),
      q("Aziz ___ a car.", "Azizning mashinasi bor.", ["there is", "has", "is"], 1, "«-ning … bor» — has."),
      q("There ___ a shop in my street.", "Koʻchamda doʻkon bor.", ["are", "is", "have"], 1, "Bitta: is."),
    ],
    practice: {
      translate: [
        tr("Xonada ikkita deraza bor.", "There are two windows in the room."),
        tr("Shaharda katta bozor bor.", "There is a big market in the city.", "There is a big market in the town."),
        tr("Uy orqasida bogʻ bor.", "There is a garden behind the house."),
        tr("Avtobusda talabalar bor.", "There are students on the bus."),
      ],
      fix: [
        fix("There is three apples on the table.", "There are three apples on the table.", "Koʻplik (three apples) — there are."),
        fix("In the kitchen is a fridge.", "There is a fridge in the kitchen.", "«Bor» — There is…, joy oxirida."),
        fix("There are a dog in the garden.", "There is a dog in the garden.", "Bitta (a dog) — there is."),
        fix("There have a school in our street.", "There is a school in our street.", "Joyda bor narsa: there is."),
      ],
      order: [order("There are four chairs in the kitchen."), order("There is a hotel opposite the station."), order("There is a big tree near the house.")],
      speaking: [
        speak("Your street: three places.", "Koʻchangizda nimalar bor?", "There is a shop and a school in my street."),
        speak("Your room: three things.", "Xonangizda nimalar bor?", "There is a bed in my room. There are two chairs."),
        speak("Your town: two good places.", "Shahringizda nimalar bor?", "There is a big park. There are good cafés."),
      ],
    },
  }),

  // ── A1-44 There is / are: negative and questions
  "A1-44": lesson({
    intro: "«… yoʻq» va «… bormi?» — there isn't / aren't, Is there…? Are there…?",
    rules: rulesOf("A1-44"),
    examples: [
      group("neg", "Yoʻq", [
        ex("[There isn't] a park here.", "Bu yerda park yoʻq."),
        ex("[There aren't] cars in the street.", "Koʻchada mashinalar yoʻq."),
        ex("[There is no] bread at home.", "Uyda non yoʻq."),
      ]),
      group("q", "Bormi?", [
        ex("[Is there] a shop near here? — Yes, there is.", "Yaqinda doʻkon bormi? — Ha."),
        ex("[Are there] two beds in the room? — No, there aren't.", "Xonada ikkita karavot bormi? — Yoʻq."),
        ex("[Is there] sugar in this coffee? — No, there isn't.", "Bu qahvada shakar bormi? — Yoʻq."),
      ]),
    ],
    quiz: [
      q("___ a bank near here?", "Yaqinda bank bormi?", ["Are there", "There is", "Is there"], 2, "Savol: Is there…?"),
      q("Is there a park here? — No, there ___.", "Yoʻq.", ["isn't", "aren't", "is"], 0, "Birlik: isn't."),
      q("___ there five rooms in your house?", "Uyingizda beshta xona bormi?", ["Is", "Are", "Have"], 1, "Koʻplik: Are there."),
      q("There ___ a chair in this room.", "Bu xonada stul yoʻq.", ["aren't", "no", "isn't"], 2, "Bitta: isn't."),
      q("There is ___ milk in the cup.", "Piyolada sut yoʻq.", ["not a", "no", "isn't"], 1, "There is no + ot."),
      q("Are there girls in the team? — Yes, ___.", "Jamoada qizlar bormi? — Ha.", ["there are", "they are", "there is"], 0, "Javobda there takrorlanadi."),
      q("It ___ a hospital. It is a school.", "Bu kasalxona emas.", ["there isn't", "isn't", "no"], 1, "«Emas» — it isn't."),
      q("Qaysi gapda xato bor?", undefined, ["There aren't trees here.", "There isn't no bus.", "Is there a lift?"], 1, "Ikki inkor boʻlmaydi: There is no bus."),
    ],
    practice: {
      translate: [
        tr("Bu koʻchada maktab yoʻq.", "There isn't a school in this street.", "There is no school in this street."),
        tr("Bogʻda gullar bormi?", "Are there flowers in the garden?", "~Are there any flowers in the garden?"),
        tr("Stol ustida soat bormi?", "Is there a clock on the table?", "Is there a watch on the table?"),
        tr("Qutida kalitlar yoʻq.", "There are no keys in the box.", "There aren't keys in the box.", "~There aren't any keys in the box."),
      ],
      fix: [
        fix("Is a hotel here?", "Is there a hotel here?", "Savol: Is there…?"),
        fix("There aren't a garden behind the house.", ["There isn't a garden behind the house.", "There is no garden behind the house."], "Bitta: isn't."),
        fix("Is there six eggs in the box?", "Are there six eggs in the box?", "Koʻplik: Are there…?"),
        fix("There is no a bus today.", ["There is no bus today.", "There isn't a bus today."], "no dan keyin a kelmaydi."),
      ],
      order: [order("Is there a cinema in your town?"), order("There isn't a station near our house."), order("Are there ten people on the bus?")],
      speaking: [
        speak("Is there a park near your house?", "Uyingiz yaqinida park bormi?", "Yes, there is. / No, there isn't."),
        speak("Are there shops in your street?", "Koʻchangizda doʻkonlar bormi?", "Yes, there are. / No, there aren't."),
        speak("Your town: what isn't there?", "Shahringizda nima yoʻq?", "There isn't a metro in my town. There isn't an airport."),
      ],
    },
  }),

  // ── A1-21 Present Simple: negative with don't
  "A1-21": lesson({
    intro: "«… -mayman» — don't + feʼl: I don't know, we don't work, they don't live here.",
    rules: rulesOf("A1-21"),
    examples: [
      group("dont", "don't + feʼl", [
        ex("I [don't] drink coffee.", "Men qahva ichmayman."),
        ex("We [don't] live in Tashkent.", "Biz Toshkentda yashamaymiz."),
        ex("They [don't] speak English.", "Ular inglizcha gapirmaydi."),
        ex("You [don't] eat a lot.", "Siz koʻp ovqat yemaysiz."),
      ]),
      group("have", "don't have — yoʻq", [
        ex("I [don't have] a brother.", "Mening akam yoʻq."),
        ex("My parents [don't have] a car.", "Ota-onamning mashinasi yoʻq."),
      ]),
    ],
    quiz: [
      q("We ___ like coffee.", "Biz qahvani yoqtirmaymiz.", ["not", "don't", "aren't"], 1, "Harakat feʼli: don't."),
      q("I ___ tired.", "Men charchagan emasman.", ["don't", "am not", "not"], 1, "tired — holat: am not."),
      q("I ___ milk.", "Men sut ichmayman.", ["am not drink", "don't drink", "not drink"], 1, "don't + drink."),
      q("They ___ at home now.", "Ular hozir uyda emas.", ["don't", "aren't", "don't are"], 1, "Joy — to be: aren't."),
      q("My friends ___ chess.", "Doʻstlarim shaxmat oʻynamaydi.", ["don't play", "aren't play", "don't to play"], 0, "My friends = they: don't play."),
      q("You ___ a dog.", "Sizda it yoʻq.", ["haven't", "don't have", "aren't have"], 1, "have ning inkori: don't have."),
      q("Qaysi gap toʻgʻri?", "Biz juma kuni ishlamaymiz.", ["We no work on Friday.", "We aren't work on Friday.", "We don't work on Friday."], 2, "don't + work."),
      q("Qaysi gapda xato bor?", undefined, ["They don't work here.", "I am not like fish.", "We don't have time."], 1, "I don't like fish."),
    ],
    practice: {
      translate: [
        tr("Men goʻsht yemayman.", "I don't eat meat."),
        tr("Biz shahar markazida yashamaymiz.", "We don't live in the city centre.", "We don't live in the centre."),
        tr("Ular bizning uyimizni bilmaydi.", "They don't know our house."),
        tr("Ularning farzandlari yoʻq.", "They don't have children."),
      ],
      fix: [
        fix("I not work on Saturday.", ["I don't work on Saturday.", "I don't work on Saturdays."], "Inkor: don't + feʼl."),
        fix("They aren't eat fish.", "They don't eat fish.", "Harakat feʼli: don't."),
        fix("We don't busy.", "We aren't busy.", "busy — holat: to be."),
        fix("My cousins no have lessons today.", "My cousins don't have lessons today.", "don't have."),
      ],
      order: [order("My friends don't watch TV."), order("We don't go to school on Sunday."), order("I don't have homework today.")],
      speaking: [
        speak("Say two things you don't like.", "Yoqtirmaydigan ikki narsangizni ayting.", "I don't like coffee. I don't like cold weather."),
        speak("Say two things you don't have.", "Sizda yoʻq ikki narsani ayting.", "I don't have a car. I don't have a cat."),
        speak("Talk about your Sunday: two sentences with don't.", "Yakshanba kuni nima qilmasligingizni ayting.", "I don't get up early. I don't work."),
      ],
    },
  }),

  // ── A1-45 Present Simple: negative with doesn't
  "A1-45": lesson({
    intro: "he, she, it bilan inkor — doesn't + feʼl. Feʼl -s ni yoʻqotadi: She doesn't work.",
    rules: rulesOf("A1-45"),
    examples: [
      group("doesnt", "doesn't + feʼl", [
        ex("She [doesn't] like milk.", "U sutni yoqtirmaydi."),
        ex("My father [doesn't] work on Sunday.", "Dadam yakshanba kuni ishlamaydi."),
        ex("It [doesn't] rain here in summer.", "Bu yerda yozda yomgʻir yogʻmaydi."),
        ex("Aziz [doesn't] have a bike.", "Azizning velosipedi yoʻq."),
      ]),
      group("both", "don't va doesn't", [
        ex("I [don't] dance. My sister [doesn't] sing.", "Men raqsga tushmayman. Opam qoʻshiq aytmaydi."),
        ex("My parents [don't] drive. My uncle [doesn't] fly.", "Ota-onam mashina haydamaydi. Amakim samolyotda uchmaydi."),
      ]),
    ],
    quiz: [
      q("He ___ in Samarkand.", "U Samarqandda yashamaydi.", ["doesn't live", "doesn't lives", "don't live"], 0, "doesn't + feʼl (-s siz)."),
      q("She ___ work on Sunday.", "U yakshanba kuni ishlamaydi.", ["don't", "doesn't", "isn't"], 1, "she bilan doesn't."),
      q("My brother ___ football.", "Akam futbol oʻynamaydi.", ["doesn't play", "don't play", "doesn't plays"], 0, "he bilan doesn't + play."),
      q("Qaysi gap toʻgʻri?", "U choy ichmaydi.", ["She doesn't drinks tea.", "She doesn't drink tea.", "She don't drink tea."], 1, "doesn't + drink."),
      q("Laylo ___ ill.", "Laylo kasal emas.", ["doesn't", "isn't", "don't"], 1, "ill — holat: isn't."),
      q("The cat ___ a name.", "Mushukning ismi yoʻq.", ["doesn't has", "don't have", "doesn't have"], 2, "doesn't + have."),
      q("My parents ___ early.", "Ota-onam erta turmaydi.", ["don't get up", "doesn't get up", "aren't get up"], 0, "My parents = they: don't."),
      q("Qaysi gapda xato bor?", undefined, ["He doesn't eat meat.", "The train doesn't leaves at ten.", "She isn't a nurse."], 1, "doesn't dan keyin -s yoʻq: leave."),
    ],
    practice: {
      translate: [
        tr("U (ayol) ruscha gapirmaydi.", "She doesn't speak Russian."),
        tr("Avtobus bu yerda toʻxtamaydi.", "The bus doesn't stop here."),
        tr("Amakim shahrimizda yashamaydi.", "My uncle doesn't live in our city.", "My uncle doesn't live in our town."),
        tr("Uning (yigit) telefoni yoʻq.", "He doesn't have a phone."),
      ],
      fix: [
        fix("He don't like rice.", "He doesn't like rice.", "he bilan doesn't."),
        fix("She doesn't plays tennis.", "She doesn't play tennis.", "doesn't dan keyin feʼl -s siz."),
        fix("My mother isn't drink coffee.", "My mother doesn't drink coffee.", "Harakat feʼli: doesn't."),
        fix("Anvar doesn't has a job.", "Anvar doesn't have a job.", "doesn't + have."),
      ],
      order: [order("My friend doesn't watch football."), order("It doesn't snow in Termez."), order("The shop doesn't open on Monday.")],
      speaking: [
        speak("Say what your friend doesn't eat.", "Doʻstingiz nimani yemasligini ayting.", "My friend doesn't eat fish."),
        speak("Your mother or father: two things he or she doesn't do.", "Onangiz yoki dadangiz nima qilmaydi?", "My father doesn't drive. He doesn't speak English."),
        speak("The weather in your town: summer or winter, two sentences.", "Shahringizda yozda havo qanday boʻlmaydi?", "It doesn't snow in summer. It doesn't rain."),
      ],
    },
  }),
};
