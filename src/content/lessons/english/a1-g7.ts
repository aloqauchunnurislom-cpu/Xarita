import { ex, fix, formula, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";

/** A1 stations 31–35 (group 7). Before them: all of A1 up to Past Simple affirmative. */
export const g7: Record<string, StationLesson> = {
  // ── A1-31 Past Simple: negatives and questions
  "A1-31": lesson({
    intro: "Oʻtgan zamonda inkor va savol uchun did kerak: I didn't go. Did you go? Feʼl oddiy shaklga qaytadi.",
    rules: [
      {
        title: "Inkor: didn't + feʼl",
        titleEn: "I didn't go.",
        text: "[didn't] (= did not) + feʼlning oddiy shakli. Oʻtgan zamon belgisi didn't da, feʼlda emas: I [didn't] go. She [didn't] see him.",
        formula: formula("Ega", "key:didn't", "feʼl (oddiy)"),
        warn: "✗ I didn't went. → ✓ I [didn't] go.",
      },
      {
        title: "Savol: Did + ega + feʼl",
        titleEn: "Did you call her?",
        text: "[Did] you call her? — Yes, I did. / No, I didn't. Savol soʻzi bilan: Where [did] you go? What [did] she buy?",
        formula: formula("key:(Savol soʻzi) Did", "Ega", "feʼl (oddiy)", "slot:?"),
        warn: "✗ Did you saw him? → ✓ [Did] you see him?",
      },
      {
        title: "was / were bilan did yoʻq",
        titleEn: "Were you tired?",
        text: "to be ning oʻtgan zamoni oʻzi savol va inkor yasaydi: Were you tired? I wasn't at home. did ishlatilmaydi.",
        warn: "✗ Did you were tired? → ✓ Were you tired?",
      },
    ],
    examples: [
      group("neg", "Inkor", [ex("I [didn't go] to school yesterday.", "Kecha maktabga bormadim."), ex("She [didn't like] the film.", "Unga film yoqmadi."), ex("We [didn't eat] meat.", "Biz goʻsht yemadik.")]),
      group("q", "Savol", [ex("[Did] you call your mother? — Yes, I did.", "Onangizga qoʻngʻiroq qildingizmi? — Ha."), ex("Where [did] you go last summer?", "Oʻtgan yoz qayerga bordingiz?"), ex("What [did] she buy?", "U nima sotib oldi?")]),
    ],
    quiz: [
      q("I didn't ___ the film.", "Men filmni koʻrmadim.", ["saw", "see", "seen"], 1, "didn't + oddiy shakl."),
      q("___ you call your mother yesterday?", "Kecha onangizga qoʻngʻiroq qildingizmi?", ["Do", "Were", "Did"], 2, "Savol: Did."),
      q("Did they come? — No, they ___.", "Yoʻq.", ["don't", "didn't", "weren't"], 1, "No, they didn't."),
      q("She didn't ___ to work.", "U ishga bormadi.", ["went", "go", "goes"], 1, "didn't + go."),
      q("Where ___ you go last summer?", "Oʻtgan yoz qayerga bordingiz?", ["did", "were", "do"], 0, "Oʻtgan zamon savoli: did."),
      q("___ you tired yesterday?", "Kecha charchadingizmi?", ["Did", "Were", "Was"], 1, "to be: Were you…?"),
      q("Qaysi gap toʻgʻri?", "U nima sotib oldi?", ["What did she buy?", "What did she bought?", "What she bought?"], 0, "did + oddiy feʼl."),
      q("Qaysi gapda xato bor?", undefined, ["I didn't eat breakfast.", "Did you saw Aziz?", "We didn't go out."], 1, "Did you see."),
    ],
    practice: {
      translate: [tr("Kecha maktabga bormadim.", "I didn't go to school yesterday.", "I did not go to school yesterday.", "Yesterday I didn't go to school."), tr("Onangizga qoʻngʻiroq qildingizmi?", "Did you call your mother?"), tr("Oʻtgan yoz qayerga bordingiz?", "Where did you go last summer?"), tr("Unga film yoqmadi.", "She didn't like the film.", "He didn't like the film.")],
      fix: [
        fix("I didn't went.", "I didn't go.", "didn't + oddiy shakl."),
        fix("Did you saw him?", "Did you see him?", "Did + oddiy shakl."),
        fix("Where you went?", "Where did you go?", "did kerak."),
        fix("Did you were tired?", "Were you tired?", "to be bilan did yoʻq."),
      ],
      order: [order("I didn't go to school."), order("Did you call your mother?"), order("Where did you go?")],
      speaking: [
        speak("What did you do yesterday?", "Kecha nima qildingiz?", "I went to work. I didn't watch TV."),
        speak("Did you go out last weekend?", "Oʻtgan dam olish kuni tashqariga chiqdingizmi?", "Yes, I did. I went to the park. / No, I didn't."),
        speak("Where did you go last summer?", "Oʻtgan yoz qayerga bordingiz?", "I went to …"),
      ],
    },
  }),

  // ── A1-32 Comparative adjectives
  "A1-32": lesson({
    intro: "«…-roq» — taller, bigger, more expensive. Ikki narsani solishtirish.",
    rules: [
      {
        title: "Qisqa sifat + -er + than",
        titleEn: "taller than",
        text: "Qisqa sifat (bir boʻgʻin): + -er + than: tall → [taller than], old → [older than]. Oʻzbekchadagi «Validan baland-roq».",
        formula: formula("A", "is", "key:sifat + -er", "key:than", "B"),
        examples: [ex("Ali is [taller than] Vali.", "Ali Validan baland."), ex("My bag is [older than] yours.", "Sumkam siznikidan eskiroq.")],
      },
      {
        title: "Imlo",
        titleEn: "bigger, easier, nicer",
        text: "big → [bigger] (oxirgi undosh ikkilanadi), hot → hotter; easy → [easier] (y → ier); nice → [nicer] (faqat -r).",
      },
      {
        title: "Uzun sifat: more",
        titleEn: "more expensive",
        text: "Ikki va undan koʻp boʻgʻinli sifat oldidan more: [more expensive], [more beautiful]. Lekin -y bilan tugasa — -ier: easy → easier, happy → happier. Notoʻgʻri: good → [better], bad → [worse].",
        warn: "✗ more tall / ✗ gooder → ✓ [taller], [better].",
      },
    ],
    examples: [
      group("er", "-er", [ex("Tashkent is [bigger than] Samarkand.", "Toshkent Samarqanddan katta."), ex("Today is [hotter than] yesterday.", "Bugun kechagidan issiq.")]),
      group("more", "more", [ex("This phone is [more expensive than] that one.", "Bu telefon anavisidan qimmatroq."), ex("Russian is [more difficult than] English for me.", "Men uchun rus tili ingliz tilidan qiyinroq.")]),
      group("irr", "better / worse", [ex("Today is [better than] yesterday.", "Bugun kechagidan yaxshiroq."), ex("The weather is [worse] today.", "Bugun havo yomonroq.")]),
    ],
    quiz: [
      q("My brother is ___ than me.", "Akam mendan baland.", ["tall", "taller", "more tall"], 1, "Qisqa sifat + -er."),
      q("This phone is ___ than that one.", "Bu telefon qimmatroq.", ["more expensive", "expensiver", "most expensive"], 0, "Uzun sifat: more."),
      q("Today is ___ than yesterday.", "Bugun kechagidan yaxshiroq.", ["gooder", "better", "more good"], 1, "good → better."),
      q("Tashkent is ___ than Bukhara.", "Toshkent Buxorodan katta.", ["biger", "bigger", "more big"], 1, "big → bigger."),
      q("English is ___ than Russian for me.", "Men uchun ingliz tili osonroq.", ["easyer", "easier", "more easy"], 1, "y → ier."),
      q("She is older ___ her sister.", "U singlisidan katta.", ["than", "that", "then"], 0, "Solishtirish: than."),
      q("The weather is ___ today.", "Bugun havo yomonroq.", ["badder", "worse", "more bad"], 1, "bad → worse."),
      q("Qaysi gapda xato bor?", undefined, ["My bag is heavier than yours.", "This road is more long.", "Ali is younger than me."], 1, "long → longer."),
    ],
    practice: {
      translate: [tr("Akam mendan baland.", "My brother is taller than me."), tr("Bu telefon anavisidan qimmatroq.", "This phone is more expensive than that one."), tr("Bugun kechagidan yaxshiroq.", "Today is better than yesterday."), tr("Toshkent Samarqanddan katta.", "Tashkent is bigger than Samarkand.")],
      fix: [
        fix("He is more tall than me.", "He is taller than me.", "Qisqa sifat: -er."),
        fix("Today is gooder.", "Today is better.", "good → better."),
        fix("She is taller then me.", "She is taller than me.", "than."),
        fix("Tashkent is biger than Bukhara.", "Tashkent is bigger than Bukhara.", "big → bigger."),
      ],
      order: [order("My brother is taller than me."), order("Today is better than yesterday."), order("This phone is more expensive.")],
      speaking: [
        speak("Who is taller: you or your friend?", "Kim baland: siz yoki doʻstingiz?", "My friend is taller than me."),
        speak("Is Tashkent bigger than your city?", "Toshkent shahringizdan kattami?", "Yes, it is much bigger."),
        speak("Is English easier than Russian for you?", "Siz uchun ingliz tili rus tilidan osonmi?", "Yes, it is easier. / No, it is more difficult."),
      ],
    },
  }),

  // ── A1-33 Superlative adjectives
  "A1-33": lesson({
    intro: "«eng …» — the tallest, the biggest, the most beautiful.",
    rules: [
      {
        title: "the + sifat + -est",
        titleEn: "the tallest",
        text: "Qisqa sifat: [the] + -est: tall → [the tallest], big → [the biggest], easy → [the easiest]. Oʻzbekchadagi «eng».",
        formula: formula("key:the", "key:sifat + -est", "slot:in … / of …"),
        examples: [ex("Ali is [the tallest] in the class.", "Ali sinfda eng baland."), ex("Tashkent is [the biggest] city in Uzbekistan.", "Toshkent — Oʻzbekistondagi eng katta shahar.")],
        warn: "✗ the tallest of the class → ✓ the tallest [in] the class. Joy yoki guruh bilan — in.",
      },
      {
        title: "Uzun sifat: the most",
        titleEn: "the most beautiful",
        text: "[the most] + uzun sifat: the most expensive, the most beautiful. Notoʻgʻri: good → [the best], bad → [the worst].",
        table: {
          head: ["Sifat", "-roq", "eng"],
          rows: [
            ["tall", "taller", "the tallest"],
            ["big", "bigger", "the biggest"],
            ["beautiful", "more beautiful", "the most beautiful"],
            ["good", "better", "the best"],
            ["bad", "worse", "the worst"],
          ],
          enCols: [0, 1, 2],
        },
        warn: "✗ the most big / ✗ the goodest → ✓ [the biggest], [the best]. the tushib qolmaydi.",
      },
    ],
    examples: [
      group("est", "-est", [ex("This is [the cheapest] cafe here.", "Bu yerdagi eng arzon kafe."), ex("July is [the hottest] month.", "Iyul — eng issiq oy.")]),
      group("most", "the most / the best", [ex("Samarkand is [the most beautiful] city.", "Samarqand — eng chiroyli shahar."), ex("She is [the best] student in our group.", "U guruhimizdagi eng yaxshi talaba."), ex("It was [the worst] day.", "Bu eng yomon kun edi.")]),
    ],
    quiz: [
      q("Tashkent is ___ city in Uzbekistan.", "Toshkent — eng katta shahar.", ["the bigger", "the most big", "the biggest"], 2, "Qisqa sifat: the -est."),
      q("It is ___ film of the year.", "Bu yilning eng yomon filmi.", ["the worst", "the baddest", "worse"], 0, "bad → the worst."),
      q("She is ___ student in the group.", "U guruhdagi eng yaxshi talaba.", ["the goodest", "the best", "better"], 1, "good → the best."),
      q("Samarkand is ___ city.", "Samarqand — eng chiroyli shahar.", ["the most beautiful", "the beautifulest", "most beautiful"], 0, "Uzun sifat: the most."),
      q("July is ___ month.", "Iyul — eng issiq oy.", ["the hotest", "the hottest", "hottest"], 1, "hot → the hottest."),
      q("Ali is ___ in our family.", "Ali oilamizda eng baland.", ["tallest", "the tallest", "the most tall"], 1, "the + tallest."),
      q("This is ___ question.", "Bu eng oson savol.", ["the easiest", "the easyest", "the most easy"], 0, "y → iest."),
      q("Qaysi gapda xato bor?", undefined, ["It is the oldest house.", "She is most clever girl.", "This is the best day."], 1, "the kerak: the most clever / the cleverest."),
    ],
    practice: {
      translate: [tr("Toshkent — Oʻzbekistondagi eng katta shahar.", "Tashkent is the biggest city in Uzbekistan."), tr("U guruhimizdagi eng yaxshi talaba.", "She is the best student in our group.", "He is the best student in our group."), tr("Iyul — eng issiq oy.", "July is the hottest month."), tr("Samarqand — eng chiroyli shahar.", "Samarkand is the most beautiful city.")],
      fix: [
        fix("the most big", "the biggest", "Qisqa sifat: -est."),
        fix("the goodest", "the best", "good → the best."),
        fix("She is tallest girl.", "She is the tallest girl.", "the kerak."),
        fix("the hotest month", "the hottest month", "t ikkilanadi."),
      ],
      order: [order("Tashkent is the biggest city."), order("She is the best student."), order("July is the hottest month.")],
      speaking: [
        speak("Who is the oldest in your family?", "Oilangizda eng katta kim?", "My grandfather is the oldest."),
        speak("What is the most beautiful city in Uzbekistan?", "Oʻzbekistondagi eng chiroyli shahar qaysi?", "I think Samarkand is the most beautiful city."),
        speak("What is the best day of the week for you?", "Siz uchun haftaning eng yaxshi kuni qaysi?", "Sunday is the best day for me."),
      ],
    },
  }),

  // ── A1-34 Be going to
  "A1-34": lesson({
    intro: "be going to — «…-moqchiman». Oldindan qilingan reja va niyat.",
    rules: [
      {
        title: "Reja va niyat",
        titleEn: "I'm going to visit my grandmother.",
        text: "Allaqachon qaror qilingan ish: I [am going to] visit my grandmother on Sunday. She [is going to] buy a car.",
        formula: formula("Ega", "key:am / is / are going to", "feʼl"),
        warn: "✗ I going to buy a car. → ✓ I [am going to] buy a car.",
      },
      {
        title: "Koʻrinib turgan belgi",
        titleEn: "Look at the clouds! It's going to rain.",
        text: "Hozir koʻrib turgan narsaga qarab: Look at those clouds! It [is going to] rain.",
      },
      {
        title: "Inkor va savol",
        titleEn: "I'm not going to… / Are you going to…?",
        text: "Inkor: I'm [not going to] watch TV. Savol: [Are] you [going to] study tonight? — Yes, I am. What [are] you [going to] do?",
        warn: "✗ I am going to visited. → ✓ I am going to [visit]. going to dan keyin feʼl oddiy shaklda.",
      },
    ],
    examples: [
      group("plan", "Reja", [ex("We [are going to] visit Khiva next summer.", "Kelasi yoz Xivaga bormoqchimiz."), ex("I [am going to] learn English.", "Ingliz tilini oʻrganmoqchiman."), ex("They [are going to] buy a new house.", "Ular yangi uy olmoqchi.")]),
      group("sign", "Belgi", [ex("Look! It [is going to] rain.", "Qarang! Yomgʻir yogʻadi."), ex("Be careful! You [are going to] fall.", "Ehtiyot boʻling! Yiqilasiz.")]),
      group("q", "Savol / inkor", [ex("What [are] you [going to] do tonight?", "Bugun kechqurun nima qilmoqchisiz?"), ex("I [am not going to] watch TV.", "Televizor koʻrmoqchi emasman.")]),
    ],
    quiz: [
      q("We ___ visit Khiva next summer.", "Kelasi yoz Xivaga bormoqchimiz.", ["is going to", "are going to", "going to"], 1, "we bilan are going to."),
      q("Look at those clouds! It ___ rain.", "Bulutlarga qarang! Yomgʻir yogʻadi.", ["is going to", "are going to", "goes to"], 0, "it bilan is going to."),
      q("Qaysi gap toʻgʻri?", "U yangi telefon olmoqchi.", ["She going to buy a new phone.", "She is going to buy a new phone.", "She is going buy a new phone."], 1, "is going to + feʼl."),
      q("___ you going to study tonight?", "Bugun kechqurun oʻqimoqchimisiz?", ["Do", "Are", "Is"], 1, "Savol: Are you going to…?"),
      q("I'm going to ___ my grandmother.", "Buvimnikiga bormoqchiman.", ["visit", "visited", "visits"], 0, "going to + oddiy feʼl."),
      q("I ___ going to watch TV tonight.", "Bugun televizor koʻrmoqchi emasman.", ["don't", "am not", "isn't"], 1, "Inkor: am not going to."),
      q("What ___ he going to do?", "U nima qilmoqchi?", ["is", "does", "are"], 0, "he bilan is."),
      q("Qaysi gapda xato bor?", undefined, ["They are going to cook.", "I going to call you.", "It is going to snow."], 1, "am kerak: I am going to call you."),
    ],
    practice: {
      translate: [tr("Kelasi yoz Xivaga bormoqchimiz.", "We are going to visit Khiva next summer.", "We're going to visit Khiva next summer.", "We are going to go to Khiva next summer."), tr("U (ayol) yangi telefon olmoqchi.", "She is going to buy a new phone.", "She's going to buy a new phone."), tr("Qarang! Yomgʻir yogʻadi.", "Look! It is going to rain.", "Look! It's going to rain."), tr("Bugun kechqurun nima qilmoqchisiz?", "What are you going to do tonight?")],
      fix: [
        fix("I going to buy a car.", "I am going to buy a car.", "am kerak."),
        fix("We are going visit Khiva.", "We are going to visit Khiva.", "to kerak."),
        fix("She is going to visited us.", "She is going to visit us.", "Oddiy feʼl."),
        fix("Do you going to study?", "Are you going to study?", "Savol: Are you…"),
      ],
      order: [order("We are going to visit Khiva."), order("It is going to rain."), order("What are you going to do?")],
      speaking: [
        speak("What are you going to do this weekend?", "Bu dam olish kunlari nima qilmoqchisiz?", "I am going to visit my parents."),
        speak("What are you going to do next summer?", "Kelasi yoz nima qilmoqchisiz?", "I am going to …"),
        speak("Are you going to learn English every day?", "Har kuni ingliz tilini oʻrganmoqchimisiz?", "Yes, I am. I am going to study for 20 minutes every day."),
      ],
    },
  }),

  // ── A1-35 Like / love / hate + -ing
  "A1-35": lesson({
    intro: "I like reading. — «… -ishni yaxshi koʻraman». like, love, hate dan keyin feʼl -ing oladi.",
    rules: [
      {
        title: "like / love / hate + -ing",
        titleEn: "I like swimming.",
        text: "Nimani yoqtirishingizni aytish uchun: I [like reading]. She [loves cooking]. They [hate waiting]. Oʻzbekchadagi «oʻqishni yoqtiraman».",
        formula: formula("Ega", "like / love / hate", "key:feʼl-ing"),
        warn: "✗ I like swim. → ✓ I like [swimming].",
        tip: "I like to swim ham toʻgʻri (ayniqsa Amerikada). [I'd like] esa boshqa: «… istardim» — I'd like a cup of tea, please.",
      },
      {
        title: "Darajalar",
        titleEn: "love → like → don't like → hate",
        text: "love — juda yaxshi koʻrmoq, like — yoqtirmoq, don't like — yoqtirmaslik, hate — umuman yoqtirmaslik. -ing imlosi Present Continuous dagidek: swim → swimming, dance → dancing.",
        table: {
          head: ["Soʻz", "Oʻzbekcha"],
          rows: [
            ["I love dancing.", "Raqsga tushishni juda yaxshi koʻraman."],
            ["I like reading.", "Kitob oʻqishni yoqtiraman."],
            ["I don't like running.", "Yugurishni yoqtirmayman."],
            ["I hate waiting.", "Kutishni umuman yoqtirmayman."],
          ],
          enCols: [0],
        },
      },
      {
        title: "Savol",
        titleEn: "Do you like cooking?",
        text: "[Do] you like [cooking]? — Yes, I do. [Does] she like [dancing]? — No, she doesn't.",
      },
    ],
    examples: [
      group("like", "like / love", [ex("I [like reading] books.", "Kitob oʻqishni yoqtiraman."), ex("My mother [loves cooking].", "Onam ovqat pishirishni juda yaxshi koʻradi."), ex("We [like playing] football.", "Futbol oʻynashni yoqtiramiz.")]),
      group("hate", "hate / don't like", [ex("I [hate getting up] early.", "Erta turishni umuman yoqtirmayman."), ex("He [doesn't like swimming].", "U suzishni yoqtirmaydi.")]),
      group("q", "Savol", [ex("Do you [like dancing]? — Yes, I do.", "Raqsga tushishni yoqtirasizmi? — Ha."), ex("What do you [like doing] on Sunday?", "Yakshanba kuni nima qilishni yoqtirasiz?")]),
    ],
    quiz: [
      q("I like ___ books.", "Kitob oʻqishni yoqtiraman.", ["read", "reading", "reads"], 1, "like + -ing."),
      q("She loves ___.", "U ovqat pishirishni yaxshi koʻradi.", ["cooking", "cook", "cooks"], 0, "love + -ing."),
      q("They hate ___.", "Ular kutishni yoqtirmaydi.", ["wait", "waiting", "waits"], 1, "hate + -ing."),
      q("I love ___ in the sea.", "Dengizda suzishni yaxshi koʻraman.", ["swiming", "swimming", "swim"], 1, "m ikkilanadi."),
      q("Does he like ___?", "U raqsga tushishni yoqtiradimi?", ["dancing", "danceing", "dance"], 0, "-e tushadi: dancing."),
      q("He ___ like running.", "U yugurishni yoqtirmaydi.", ["don't", "doesn't", "isn't"], 1, "he bilan doesn't."),
      q("Qaysi gap toʻgʻri?", "Men futbol oʻynashni yoqtiraman.", ["I like play football.", "I like playing football.", "I am like playing football."], 1, "like + -ing."),
      q("Qaysi gapda xato bor?", undefined, ["We love travelling.", "I hate get up early.", "She likes singing."], 1, "hate + getting up."),
    ],
    practice: {
      translate: [tr("Kitob oʻqishni yoqtiraman.", "I like reading books.", "I like reading."), tr("Onam ovqat pishirishni juda yaxshi koʻradi.", "My mother loves cooking."), tr("Erta turishni yoqtirmayman.", "I don't like getting up early.", "I do not like getting up early."), tr("U (erkak) suzishni yoqtiradimi?", "Does he like swimming?")],
      fix: [
        fix("I like swim.", "I like swimming.", "like + -ing."),
        fix("She loves cook.", "She loves cooking.", "love + -ing."),
        fix("I hate get up early.", "I hate getting up early.", "hate + -ing."),
        fix("He like dancing.", "He likes dancing.", "he bilan likes."),
      ],
      order: [order("I like reading books."), order("My mother loves cooking."), order("Do you like dancing?")],
      speaking: [
        speak("What do you like doing at the weekend?", "Dam olish kunlari nima qilishni yoqtirasiz?", "I like reading and playing football."),
        speak("What do you hate doing?", "Nimani qilishni umuman yoqtirmaysiz?", "I hate getting up early."),
        speak("Does your friend like cooking?", "Doʻstingiz ovqat pishirishni yoqtiradimi?", "Yes, she loves cooking. / No, he doesn't."),
      ],
    },
  }),
};
