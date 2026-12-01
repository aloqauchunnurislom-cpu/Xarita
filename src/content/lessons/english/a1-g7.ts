import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/** A1 stations 31–35 (group 7). Before them: all of A1 up to Past Simple affirmative. */
export const g7: Record<string, StationLesson> = {
  // ── A1-31 Past Simple: negatives and questions
  "A1-31": lesson({
    intro: "Oʻtgan zamonda inkor va savol uchun did kerak: I didn't go. Did you go? Feʼl oddiy shaklga qaytadi.",
    rules: rulesOf("A1-31"),
    examples: [
      group("neg", "Inkor", [ex("I [didn't go] to school yesterday.", "Kecha maktabga bormadim."), ex("She [didn't like] the film.", "Unga film yoqmadi."), ex("We [didn't eat] meat.", "Biz goʻsht yemadik.")]),
      group("q", "Savol", [ex("[Did] you call your mother? — Yes, I did.", "Onangizga qoʻngʻiroq qildingizmi? — Ha."), ex("Where [did] you buy this bag?", "Bu sumkani qayerdan oldingiz?"), ex("What [did] he say?", "U nima dedi?")]),
    ],
    quiz: [
      q("I didn't ___ the film.", "Men filmni koʻrmadim.", ["saw", "see", "seen"], 1, "didn't + oddiy shakl."),
      q("___ you call your mother yesterday?", "Kecha onangizga qoʻngʻiroq qildingizmi?", ["Do", "Were", "Did"], 2, "Savol: Did."),
      q("Did they come? — No, they ___.", "Yoʻq.", ["don't", "didn't", "weren't"], 1, "No, they didn't."),
      q("She didn't ___ to work.", "U ishga bormadi.", ["went", "go", "goes"], 1, "didn't + go."),
      q("Where ___ you have lunch yesterday?", "Kecha qayerda tushlik qildingiz?", ["did", "were", "do"], 0, "Oʻtgan zamon savoli: did."),
      q("___ you tired yesterday?", "Kecha charchadingizmi?", ["Did", "Were", "Was"], 1, "to be: Were you…?"),
      q("Qaysi gap toʻgʻri?", "U nima sotib oldi?", ["What did she buy?", "What did she bought?", "What she bought?"], 0, "did + oddiy feʼl."),
      q("Qaysi gapda xato bor?", undefined, ["I didn't eat breakfast.", "Did you saw Aziz?", "We didn't go out."], 1, "Did you see."),
    ],
    practice: {
      translate: [tr("Men nonushta qilmadim.", "I didn't have breakfast.", "I didn't eat breakfast."), tr("Kecha televizor koʻrdingizmi?", "Did you watch TV yesterday?"), tr("Kim bilan bordingiz?", "Who did you go with?"), tr("U (erkak) uy vazifasini qilmadi.", "He didn't do his homework.", "He didn't do the homework.")],
      fix: [
        fix("I didn't went to the party.", "I didn't go to the party.", "didn't dan keyin feʼlning 1-shakli."),
        fix("Did she finished the book?", "Did she finish the book?", "did dan keyin feʼlning 1-shakli."),
        fix("Where you went yesterday?", "Where did you go yesterday?", "Savol: Where + did + ega + feʼl."),
        fix("They not came to school.", "They didn't come to school.", "Inkor: didn't + feʼl."),
      ],
      order: [order("Did your team win the game?"), order("What time did the train arrive?"), order("We didn't see the sea.")],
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
    rules: rulesOf("A1-32"),
    examples: [
      group("er", "-er", [ex("Tashkent is [bigger than] Samarkand.", "Toshkent Samarqanddan katta."), ex("Today is [hotter than] yesterday.", "Bugun kechagidan issiq.")]),
      group("more", "more", [ex("This dress is [more expensive than] that one.", "Bu koʻylak anavisidan qimmatroq."), ex("Russian is [more difficult than] English for me.", "Men uchun rus tili ingliz tilidan qiyinroq.")]),
      group("irr", "better / worse", [ex("Your English is [better than] mine.", "Ingliz tilingiz menikidan yaxshiroq."), ex("My cold is [worse] today.", "Bugun shamollashim yomonroq.")]),
    ],
    quiz: [
      q("My brother is ___ than me.", "Akam mendan baland.", ["tall", "taller", "more tall"], 1, "Qisqa sifat + -er."),
      q("This phone is ___ than that one.", "Bu telefon qimmatroq.", ["more expensive", "expensiver", "most expensive"], 0, "Uzun sifat: more."),
      q("Today is ___ than yesterday.", "Bugun kechagidan yaxshiroq.", ["gooder", "better", "more good"], 1, "good → better."),
      q("Our garden is ___ than theirs.", "Bizning bogʻimiz ularnikidan kattaroq.", ["biger", "bigger", "more big"], 1, "big → bigger."),
      q("English is ___ than Russian for me.", "Men uchun ingliz tili osonroq.", ["easyer", "easier", "more easy"], 1, "y → ier."),
      q("She is older ___ her sister.", "U singlisidan katta.", ["than", "that", "then"], 0, "Solishtirish: than."),
      q("The weather is ___ today.", "Bugun havo yomonroq.", ["badder", "worse", "more bad"], 1, "bad → worse."),
      q("Qaysi gapda xato bor?", undefined, ["My bag is heavier than yours.", "This road is more long.", "Ali is younger than me."], 1, "long → longer."),
    ],
    practice: {
      translate: [tr("Poyezd avtobusdan tezroq.", "The train is faster than the bus.", "A train is faster than a bus.", "Trains are faster than buses."), tr("Mening xonam sizning xonangizdan kattaroq.", "My room is bigger than your room.", "My room is bigger than yours."), tr("Kitob filmdan yaxshiroq.", "The book is better than the film."), tr("Bu koʻcha anavisidan tinchroq.", "This street is quieter than that one.", "This street is quieter than that street.")],
      fix: [
        fix("My sister is more young than me.", ["My sister is younger than me.", "My sister is younger than I am."], "Qisqa sifat: young → younger."),
        fix("This test is more easy.", "This test is easier.", "-y bilan tugasa: easy → easier."),
        fix("Termez is hoter than Nukus.", "Termez is hotter than Nukus.", "hot → hotter (t ikkilanadi)."),
        fix("My car is gooder than his car.", ["My car is better than his car.", "My car is better than his."], "good → better."),
      ],
      order: [order("Is Samarkand older than Bukhara?"), order("My father is stronger than me."), order("Apples are cheaper than bananas here.")],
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
    rules: rulesOf("A1-33"),
    examples: [
      group("est", "-est", [ex("This is [the cheapest] cafe here.", "Bu yerdagi eng arzon kafe."), ex("This is [the cheapest] shop.", "Bu eng arzon doʻkon.")]),
      group("most", "the most / the best", [ex("Khiva is [the most interesting] city.", "Xiva — eng qiziqarli shahar."), ex("She is [the best] student in our group.", "U guruhimizdagi eng yaxshi talaba."), ex("It was [the worst] day.", "Bu eng yomon kun edi.")]),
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
      translate: [tr("Malika — sinfdagi eng yosh qiz.", "Malika is the youngest girl in the class.", "Malika is the youngest girl in her class."), tr("Bu shahardagi eng qimmat mehmonxona.", "This is the most expensive hotel in the city.", "It is the most expensive hotel in the city.", "This is the most expensive hotel in town."), tr("Dekabr eng sovuq oymi?", "Is December the coldest month?"), tr("U (erkak) jamoadagi eng yaxshi futbolchi.", "He is the best player in the team.", "He is the best football player in the team.", "He is the best player on the team.")],
      fix: [
        fix("It is the bigest room.", "It is the biggest room.", "big → biggest (g ikkilanadi)."),
        fix("My grandfather is the most old in the family.", "My grandfather is the oldest in the family.", "Qisqa sifat: old → the oldest."),
        fix("This is the goodest restaurant.", "This is the best restaurant.", "good → the best."),
        fix("Everest is the highest mountain of the world.", "Everest is the highest mountain in the world.", "Joy bilan — in the world."),
      ],
      order: [order("Who is the funniest person here?"), order("This is the worst coffee in town."), order("Friday is the busiest day for me.")],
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
    rules: rulesOf("A1-34"),
    examples: [
      group("plan", "Reja", [ex("We [are going to] travel to Fergana in May.", "Mayda Fargʻonaga sayohat qilmoqchimiz."), ex("I [am going to] learn English.", "Ingliz tilini oʻrganmoqchiman."), ex("They [are going to] buy a new house.", "Ular yangi uy olmoqchi.")]),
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
      translate: [tr("Ertaga piknik qilmoqchimiz.", "We are going to have a picnic tomorrow.", "Tomorrow we are going to have a picnic."), tr("U (ayol) shifokor boʻlmoqchi.", "She is going to be a doctor.", "She is going to become a doctor."), tr("Nima sotib olmoqchisiz?", "What are you going to buy?"), tr("Bu yil mashina sotib olmoqchi emasman.", "I am not going to buy a car this year.", "This year I am not going to buy a car.")],
      fix: [
        fix("He is going to plays football.", "He is going to play football.", "going to + feʼlning 1-shakli."),
        fix("They are going cook dinner.", "They are going to cook dinner.", "going dan keyin to kerak."),
        fix("Look at the sky! It going to snow.", "Look at the sky! It is going to snow.", "is tushib qolgan: It is going to…"),
        fix("Are you going to visiting your aunt?", "Are you going to visit your aunt?", "to dan keyin -ing yoʻq."),
      ],
      order: [order("My brother is going to sell his car."), order("We are going to paint the kitchen."), order("Where are you going to stay?")],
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
    rules: rulesOf("A1-35"),
    examples: [
      group("like", "like / love", [ex("I [like walking] in the rain.", "Yomgʻirda yurishni yoqtiraman."), ex("My mother [loves cooking].", "Onam ovqat pishirishni juda yaxshi koʻradi."), ex("We [like playing] football.", "Futbol oʻynashni yoqtiramiz.")]),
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
      translate: [tr("Men rasm chizishni yaxshi koʻraman.", "I love drawing.", "I like drawing.", "I like to draw.", "I love to draw."), tr("U (erkak) idish yuvishni yomon koʻradi.", "He hates washing the dishes.", "He hates washing dishes."), tr("Sayohat qilishni yoqtirasizmi?", "Do you like travelling?", "Do you like traveling?", "Do you like to travel?"), tr("Biz piyoda yurishni yoqtirmaymiz.", "We don't like walking.", "We don't like to walk.")],
      fix: [
        fix("She likes cook.", ["She likes cooking.", "She likes to cook."], "like + -ing."),
        fix("I love swiming.", ["I love swimming.", "I love to swim."], "swim → swimming (m ikkilanadi)."),
        fix("Do you like to watching films?", ["Do you like watching films?", "Do you like to watch films?"], "like + -ing (yoki to + feʼl)."),
        fix("My father hates to driving.", ["My father hates driving.", "My father hates to drive."], "hate + -ing."),
      ],
      order: [order("They love playing tennis."), order("Does your mother like gardening?"), order("I don't like getting up early.")],
      speaking: [
        speak("What do you like doing at the weekend?", "Dam olish kunlari nima qilishni yoqtirasiz?", "I like reading and playing football."),
        speak("What do you hate doing?", "Nimani qilishni umuman yoqtirmaysiz?", "I hate getting up early."),
        speak("Does your friend like cooking?", "Doʻstingiz ovqat pishirishni yoqtiradimi?", "Yes, she loves cooking. / No, he doesn't."),
      ],
    },
  }),
};
