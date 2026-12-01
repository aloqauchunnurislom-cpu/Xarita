import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/**
 * A1 stations 16–20 (group 4). Before them: to be, nouns, articles, possessives, this / that, there is, prepositions
 * of place, it, have got, imperatives, can, countable / uncountable. Present Simple starts at A1-18.
 */
export const g4: Record<string, StationLesson> = {
  // ── A1-16 Some / Any  (no Present Simple yet: there is / have got / can)
  "A1-16": lesson({
    intro: "some — «bir nechta, biroz» (tasdiqda), any — «hech qanday / biror» (inkor va savolda).",
    rules: rulesOf("A1-16"),
    examples: [
      group("some", "some", [ex("There are [some] books on the table.", "Stolda bir nechta kitob bor."), ex("I have got [some] friends in Bukhara.", "Buxoroda bir nechta doʻstim bor."), ex("Can I have [some] water?", "Biroz suv bera olasizmi?")]),
      group("any", "any", [ex("There aren't [any] trees here.", "Bu yerda daraxt yoʻq."), ex("I haven't got [any] money.", "Menda umuman pul yoʻq."), ex("Have you got [any] coffee?", "Qahvangiz bormi?")]),
    ],
    quiz: [
      q("There are ___ apples in my bag.", "Sumkamda bir nechta olma bor.", ["any", "some", "a"], 1, "Tasdiq: some."),
      q("There isn't ___ milk.", "Umuman sut yoʻq.", ["some", "any", "a"], 1, "Inkor: any."),
      q("Have you got ___ bread?", "Noningiz bormi?", ["any", "some", "an"], 0, "Savol: any."),
      q("Can I have ___ tea, please?", "Biroz choy bera olasizmi?", ["any", "a", "some"], 2, "Iltimos: some."),
      q("I haven't got ___ brothers.", "Mening umuman akam yoʻq.", ["some", "any", "a"], 1, "Inkor: any."),
      q("There is ___ water in the bottle.", "Shishada biroz suv bor.", ["some", "any", "a"], 0, "Tasdiq: some."),
      q("Qaysi gap toʻgʻri?", "Bu yerda doʻkon yoʻq.", ["There aren't some shops here.", "There aren't any shops here.", "There are any shops here."], 1, "Inkor: any."),
      q("Are there ___ children in the park?", "Parkda bolalar bormi?", ["any", "some", "a"], 0, "Savol: any."),
    ],
    practice: {
      translate: [tr("Bolalarda bir nechta oʻyinchoq bor.", "The children have got some toys.", "The children have some toys."), tr("Shaharda mehmonxonalar yoʻq.", "There aren't any hotels in the town.", "There aren't any hotels in the city.", "There are no hotels in the town.", "There are no hotels in the city."), tr("Pishloq bormi?", "Is there any cheese?", "~Have you got any cheese?"), tr("Kitobda rasmlar yoʻq.", "There aren't any pictures in the book.", "There are no pictures in the book.")],
      fix: [
        fix("There is any milk in the fridge.", "There is some milk in the fridge.", "Tasdiq gapda — some."),
        fix("We haven't got some homework today.", ["We haven't got any homework today.", "We have no homework today."], "Inkor gapda — any."),
        fix("We have got any oranges.", "We have got some oranges.", "Tasdiq gapda — some."),
        fix("She hasn't got some friends here.", "She hasn't got any friends here.", "Inkor gapda — any."),
      ],
      order: [order("Are there any eggs in the box?"), order("There is some juice in my glass."), order("I'd like some cake, please.")],
      speaking: [
        speak("Have you got any sisters?", "Opa-singillaringiz bormi?", "Yes, I have got two sisters. / No, I haven't got any sisters."),
        speak("Is there any bread at home?", "Uyda non bormi?", "Yes, there is some bread. / No, there isn't any."),
        speak("Are there any parks near your house?", "Uyingiz yaqinida park bormi?", "Yes, there are some parks. / No, there aren't any."),
      ],
    },
  }),

  // ── A1-17 Much / Many / A lot of
  "A1-17": lesson({
    intro: "many — koʻp (sanaladigan), much — koʻp (sanalmaydigan), a lot of — ikkalasi bilan.",
    rules: rulesOf("A1-17"),
    examples: [
      group("many", "many", [ex("[How many] pens have you got?", "Nechta ruchkangiz bor?"), ex("There aren't [many] shops in my street.", "Koʻchamda doʻkon koʻp emas.")]),
      group("much", "much", [ex("[How much] sugar is there?", "Qancha shakar bor?"), ex("There isn't [much] water.", "Suv koʻp emas.")]),
      group("lot", "a lot of", [ex("We have got [a lot of] books.", "Kitoblarimiz koʻp."), ex("My grandmother has got [a lot of] flowers.", "Buvimning gullari koʻp."), ex("There is [a lot of] snow.", "Qor koʻp.")]),
    ],
    quiz: [
      q("How ___ children have they got?", "Ularning nechta farzandi bor?", ["much", "many", "lot"], 1, "Sanaladigan: many."),
      q("How ___ money have you got?", "Qancha pulingiz bor?", ["many", "much", "lot of"], 1, "Sanalmaydigan: much."),
      q("There are ___ people in the park.", "Parkda odam koʻp.", ["a lot of", "much", "any"], 0, "Tasdiq: a lot of."),
      q("There isn't ___ milk.", "Sut koʻp emas.", ["many", "much", "a lot"], 1, "Sanalmaydigan, inkor: much."),
      q("There aren't ___ cars here.", "Bu yerda mashina koʻp emas.", ["much", "many", "a lot"], 1, "Sanaladigan, inkor: many."),
      q("How ___ water is there?", "Qancha suv bor?", ["much", "many", "a lot"], 0, "water — much."),
      q("Qaysi gap toʻgʻri?", "Nechta olma bor?", ["How much apples are there?", "How many apples are there?", "How many apple are there?"], 1, "apples — many."),
      q("I have got ___ friends.", "Doʻstlarim koʻp.", ["a lot of", "much", "many of"], 0, "Tasdiq: a lot of."),
    ],
    practice: {
      translate: [tr("Sinfda nechta talaba bor?", "How many students are there in the class?"), tr("Bu tuflilar qancha turadi?", "How much are these shoes?", "~How much do these shoes cost?"), tr("Shaharda koʻp park bor.", "There are a lot of parks in the city.", "There are many parks in the city.", "There are lots of parks in the city."), tr("Choynakda koʻp choy yoʻq.", "There isn't much tea in the pot.", "There isn't much tea in the teapot.")],
      fix: [
        fix("How much eggs have we got?", "How many eggs have we got?", "eggs — sanaladi: how many."),
        fix("There isn't many sugar.", "There isn't much sugar.", "sugar — sanalmaydi: much."),
        fix("She has got much books.", ["She has got a lot of books.", "She has got many books.", "She has got lots of books."], "Tasdiq gapda odatda a lot of."),
        fix("How many is the ticket?", "How much is the ticket?", "Narx: How much…?"),
      ],
      order: [order("How many rooms has your flat got?"), order("There is a lot of rain here."), order("We haven't got many chairs.")],
      speaking: [
        speak("How many rooms are there in your house?", "Uyingizda nechta xona bor?", "There are … rooms."),
        speak("Have you got a lot of friends?", "Doʻstlaringiz koʻpmi?", "Yes, I have got a lot of friends. / No, I haven't got many friends."),
        speak("How many people are there in your family?", "Oilangizda necha kishi bor?", "There are … people in my family."),
      ],
    },
  }),

  // ── A1-18 Present Simple: affirmative (I / you / we / they)
  "A1-18": lesson({
    intro: "Present Simple — doim, odatda yoki muntazam boʻladigan ishlar: I work, we live, they play.",
    rules: rulesOf("A1-18"),
    examples: [
      group("i", "I / you", [ex("I [get up] at seven.", "Yettida turaman."), ex("I [like] apples.", "Men olmani yaxshi koʻraman."), ex("You [cook] very well.", "Siz juda yaxshi ovqat pishirasiz.")]),
      group("we", "we / they", [ex("We [go] to school every day.", "Biz har kuni maktabga boramiz."), ex("They [work] in a hospital.", "Ular kasalxonada ishlashadi."), ex("My parents [live] in a village.", "Ota-onam qishloqda yashaydi.")]),
    ],
    quiz: [
      q("I ___ in Tashkent.", "Men Toshkentda yashayman.", ["live", "am live", "living"], 0, "Feʼlning oʻzi."),
      q("We ___ tea every morning.", "Biz har ertalab choy ichamiz.", ["are drink", "drink", "drinks"], 1, "we bilan feʼlning oʻzi."),
      q("They ___ football on Sunday.", "Ular yakshanba kuni futbol oʻynashadi.", ["play", "plays", "are play"], 0, "they bilan feʼlning oʻzi."),
      q("Qaysi gap toʻgʻri?", "Kechasi oʻqiymiz.", ["We are study at night.", "We study at night.", "We studying at night."], 1, "am kerak emas."),
      q("My parents ___ in Bukhara.", "Ota-onam Buxoroda yashaydi.", ["live", "lives", "are live"], 0, "parents = they: live."),
      q("You ___ English well.", "Siz inglizchani yaxshi gapirasiz.", ["speaks", "speak", "are speak"], 1, "you bilan feʼlning oʻzi."),
      q("I go to school ___.", "Har kuni maktabga boraman.", ["every day", "now", "yesterday"], 0, "Odat: every day."),
      q("Qaysi gapda xato bor?", undefined, ["We like music.", "They are work here.", "I read every day."], 1, "are ortiqcha: They work here."),
    ],
    practice: {
      translate: [tr("Biz shanba kuni bozorga boramiz.", "We go to the market on Saturday.", "We go to the market on Saturdays."), tr("Ular ingliz tilini oʻrganadi.", "They learn English.", "They study English."), tr("Men har kuni non yeyman.", "I eat bread every day.", "Every day I eat bread."), tr("Siz yaxshi kuylaysiz.", "You sing well.")],
      fix: [
        fix("We bread buy here.", "We buy bread here.", "Tartib: kim + feʼl + nima (feʼl oxirida emas)."),
        fix("I goes to work by bus.", "I go to work by bus.", "I bilan feʼl -s siz: go."),
        fix("My friends plays chess.", "My friends play chess.", "Koʻplik (they) bilan -s yoʻq."),
        fix("You speaks very fast.", "You speak very fast.", "you bilan -s yoʻq."),
      ],
      order: [order("We have dinner at eight."), order("My parents get up early."), order("I walk to the park every evening.")],
      speaking: [
        speak("Say where you live.", "Qayerda yashashingizni ayting.", "I live in …"),
        speak("Say what you drink in the morning.", "Ertalab nima ichishingizni ayting.", "I drink tea in the morning."),
        speak("Talk about your day: 3 sentences with I.", "Kuningiz haqida 3 gap ayting.", "I get up at seven. I eat breakfast. I go to work."),
      ],
    },
  }),

  // ── A1-19 Present Simple: he / she / it + -s
  "A1-19": lesson({
    intro: "he, she, it bilan feʼlga -s qoʻshiladi: she works, he lives. Bu — oʻzbeklar eng koʻp unutadigan qoida.",
    rules: rulesOf("A1-19"),
    examples: [
      group("s", "-s", [ex("My mother [works] in a school.", "Onam maktabda ishlaydi."), ex("Aziz [lives] in Bukhara.", "Aziz Buxoroda yashaydi."), ex("She [likes] music.", "U musiqani yoqtiradi.")]),
      group("es", "-es / -ies / has", [ex("Aziz [goes] to bed at ten.", "Aziz soat oʻnda yotadi."), ex("My mother [watches] the news.", "Onam yangiliklarni koʻradi."), ex("She [studies] English.", "U ingliz tilini oʻrganadi."), ex("Malika [has] a cat.", "Malikaning mushugi bor.")]),
    ],
    quiz: [
      q("She ___ in a hospital.", "U kasalxonada ishlaydi.", ["work", "works", "working"], 1, "she bilan -s."),
      q("My brother ___ TV every evening.", "Akam har kech televizor koʻradi.", ["watchs", "watch", "watches"], 2, "ch bilan tugasa -es."),
      q("He ___ to work by bus.", "U ishga avtobusda boradi.", ["gos", "goes", "go"], 1, "go → goes."),
      q("Malika ___ English.", "Malika ingliz tilini oʻrganadi.", ["studies", "studys", "study"], 0, "y → ies."),
      q("Aziz ___ a car.", "Azizning mashinasi bor.", ["have", "haves", "has"], 2, "have → has."),
      q("I ___ coffee. My sister ___ tea.", "Men qahva ichaman. Singlim choy ichadi.", ["drink / drinks", "drinks / drink", "drink / drink"], 0, "I — drink, she — drinks."),
      q("Qaysi gap toʻgʻri?", "U Toshkentda yashaydi.", ["He live in Tashkent.", "He lives in Tashkent.", "He is live in Tashkent."], 1, "he bilan -s."),
      q("Qaysi gapda xato bor?", undefined, ["She likes music.", "My father work in a bank.", "It rains a lot here."], 1, "father = he: works."),
    ],
    practice: {
      translate: [tr("Akam futbol oʻynaydi.", "My brother plays football."), tr("Malika ertalab qahva ichadi.", "Malika drinks coffee in the morning."), tr("Doʻkon soat oʻnda yopiladi.", "The shop closes at ten.", "The shop closes at ten o'clock.", "The shop closes at 10."), tr("Otam gazeta oʻqiydi.", "My father reads the newspaper.", "My father reads a newspaper.", "My dad reads the newspaper.")],
      fix: [
        fix("She go to the gym.", "She goes to the gym.", "she bilan -es: goes."),
        fix("He watchs films.", "He watches films.", "-ch bilan tugasa — -es: watches."),
        fix("My sister studys at university.", "My sister studies at university.", "Undosh + y → -ies: studies."),
        fix("The baby haves blue eyes.", ["The baby has blue eyes.", "The baby has got blue eyes."], "have → has."),
      ],
      order: [order("The bus leaves at seven."), order("My uncle teaches maths."), order("Aziz washes his car on Sunday.")],
      speaking: [
        speak("Say where your mother works.", "Onangiz qayerda ishlashini ayting.", "My mother works in …"),
        speak("Say what your friend likes.", "Doʻstingiz nimani yoqtirishini ayting.", "My friend likes …"),
        speak("Talk about one person: 3 sentences.", "Bitta odam haqida 3 gap.", "My brother lives in Tashkent. He works in a bank. He likes football."),
      ],
    },
  }),

  // ── A1-20 Adverbs of frequency
  "A1-20": lesson({
    intro: "always, usually, often, sometimes, never — «qanchalik tez-tez?» Ularning gapdagi oʻrni muhim.",
    rules: rulesOf("A1-20"),
    examples: [
      group("v", "Feʼldan oldin", [ex("I [usually] have lunch at one.", "Odatda soat birda tushlik qilaman."), ex("He [often] goes to the park.", "U tez-tez parkka boradi."), ex("We [never] eat meat.", "Biz hech qachon goʻsht yemaymiz.")]),
      group("be", "be dan keyin", [ex("She is [always] happy.", "U doim xursand."), ex("They are [sometimes] late.", "Ular baʼzan kechikishadi."), ex("I am [never] tired in the morning.", "Ertalab hech qachon charchamayman.")]),
    ],
    quiz: [
      q("I ___ get up at seven.", "Men doim yettida turaman.", ["always", "never", "am always"], 0, "Doim: always, feʼldan oldin."),
      q("Qaysi gap toʻgʻri?", "U doim kechikadi.", ["She always is late.", "She is always late.", "Always she is late."], 1, "be dan keyin always."),
      q("He ___ eats meat.", "U hech qachon goʻsht yemaydi.", ["often", "never", "always"], 1, "Hech qachon: never."),
      q("Qaysi gap toʻgʻri?", "Men odatda choy ichaman.", ["I drink usually tea.", "I usually drink tea.", "Usually I tea drink."], 1, "Feʼldan oldin."),
      q("We are ___ tired in the evening.", "Kechqurun baʼzan charchaymiz.", ["sometimes", "never", "always"], 0, "Baʼzan: sometimes."),
      q("My father ___ reads the news.", "Dadam tez-tez yangilik oʻqiydi.", ["often", "always is", "is often"], 0, "Feʼldan oldin: often reads."),
      q("Qaysi gapda xato bor?", undefined, ["I never drink coffee.", "She is usually happy.", "They go often to the park."], 2, "often feʼldan oldin: They often go."),
      q("always — oʻzbekcha?", undefined, ["baʼzan", "doim", "hech qachon"], 1, "always = doim."),
    ],
    practice: {
      translate: [tr("Men hech qachon qahva ichmayman.", "I never drink coffee."), tr("U (erkak) baʼzan avtobusda boradi.", "He sometimes goes by bus.", "Sometimes he goes by bus."), tr("Biz odatda soat toʻqqizda uxlaymiz.", "We usually sleep at nine.", "We usually go to bed at nine.", "We usually go to bed at nine o'clock.", "We usually sleep at nine o'clock."), tr("Mushugim doim och.", "My cat is always hungry.")],
      fix: [
        fix("She drinks always milk.", "She always drinks milk.", "always feʼldan oldin turadi."),
        fix("He never doesn't eat fish.", "He never eats fish.", "never oʻzi inkor — doesn't kerak emas."),
        fix("We are late often.", "We are often late.", "to be dan keyin: are often late."),
        fix("My father always is busy.", "My father is always busy.", "to be bilan: is always."),
      ],
      order: [order("I often visit my grandmother."), order("She is never late for work."), order("We sometimes eat plov on Friday.")],
      speaking: [
        speak("Talk about your morning. Use always.", "Ertalab doim nima qilishingizni ayting.", "I always drink tea in the morning."),
        speak("Say what you never eat.", "Nimani hech qachon yemasligingizni ayting.", "I never eat …"),
        speak("Are you often late?", "Tez-tez kechikasizmi?", "No, I am never late. / Yes, I am sometimes late."),
      ],
    },
  }),
};
