import { ex, fix, formula, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";

/**
 * A1 stations 16–20 (group 4). Before them: to be, nouns, articles, possessives, this / that, there is, prepositions
 * of place, it, have got, imperatives, can, countable / uncountable. Present Simple starts at A1-18.
 */
export const g4: Record<string, StationLesson> = {
  // ── A1-16 Some / Any  (no Present Simple yet: there is / have got / can)
  "A1-16": lesson({
    intro: "some — «bir nechta, biroz» (tasdiqda), any — «hech qanday / biror» (inkor va savolda).",
    rules: [
      {
        title: "some — tasdiq gapda",
        titleEn: "There are some apples.",
        text: "Aniq sonini aytmasdan «bir nechta / biroz» deyish uchun: There are [some] apples. I have got [some] money. Koʻplik va sanalmaydigan otlar bilan ishlatiladi.",
        examples: [ex("There are [some] eggs in the fridge.", "Muzlatgichda bir nechta tuxum bor."), ex("I have got [some] money.", "Menda biroz pul bor.")],
      },
      {
        title: "any — odatda inkor va savolda",
        titleEn: "There isn't any milk. Have you got any…?",
        text: "Inkor: There isn't [any] milk. Savol: Have you got [any] bread? Is there [any] water?",
        formula: formula("isn't / aren't / haven't got", "key:any", "slot:ot"),
        warn: "✗ There isn't some milk. → ✓ There isn't [any] milk.",
      },
      {
        title: "Taklif va iltimosda — some",
        titleEn: "Can I have some water?",
        text: "Iltimos va takliflarda savol boʻlsa ham some: Can I have [some] tea? Bu — «bera olasizmi» degan iltimos.",
        tip: "Muloyim iltimos — tayyor ibora: [I'd like] some water, please. (I'd like = I would like — «… istardim»)",
      },
    ],
    examples: [
      group("some", "some", [ex("There are [some] books on the table.", "Stolda bir nechta kitob bor."), ex("I have got [some] friends in Bukhara.", "Buxoroda bir nechta doʻstim bor."), ex("Can I have [some] water?", "Biroz suv bera olasizmi?")]),
      group("any", "any", [ex("There aren't [any] shops here.", "Bu yerda hech qanday doʻkon yoʻq."), ex("I haven't got [any] money.", "Menda umuman pul yoʻq."), ex("Have you got [any] bread?", "Noningiz bormi?")]),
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
      translate: [tr("Muzlatgichda bir nechta tuxum bor.", "There are some eggs in the fridge."), tr("Umuman sut yoʻq.", "There isn't any milk.", "There is not any milk.", "There is no milk."), tr("Noningiz bormi?", "Have you got any bread?"), tr("Biroz suv bera olasizmi?", "Can I have some water?")],
      fix: [
        fix("There isn't some milk.", "There isn't any milk.", "Inkor: any."),
        fix("There are any apples on the table.", "There are some apples on the table.", "Tasdiq: some."),
        fix("I haven't got some money.", "I haven't got any money.", "Inkor: any."),
        fix("Have you got some bread? (oddiy savol)", "Have you got any bread?", "Savol: any."),
      ],
      order: [order("There are some apples."), order("There isn't any milk."), order("Have you got any bread?")],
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
    rules: [
      {
        title: "many — sanaladigan otlar bilan",
        titleEn: "many books, How many…?",
        text: "Koʻplikdagi sanaladigan otlar bilan: [many] books, [many] friends. Savol: [How many] brothers have you got?",
        examples: [ex("There aren't [many] cars here.", "Bu yerda mashina koʻp emas."), ex("[How many] rooms are there?", "Nechta xona bor?")],
      },
      {
        title: "much — sanalmaydigan otlar bilan",
        titleEn: "much water, How much…?",
        text: "Sanalmaydigan otlar bilan: [much] water, [much] money. Asosan inkor va savolda: I haven't got [much] money. [How much] water is there?",
        warn: "✗ How much apples? → ✓ [How many] apples? (apple sanaladi)",
        tip: "Narx soʻrash: [How much] is it? — It is ten dollars.",
      },
      {
        title: "a lot of — ikkalasi bilan",
        titleEn: "a lot of books, a lot of water",
        text: "Tasdiq gapda koʻpincha [a lot of]: There are [a lot of] people. There is [a lot of] water.",
        table: {
          head: ["", "Sanaladigan", "Sanalmaydigan"],
          rows: [
            ["tasdiq", "a lot of books", "a lot of water"],
            ["inkor", "not many books", "not much water"],
            ["savol", "How many books?", "How much water?"],
          ],
          enCols: [1, 2],
        },
      },
    ],
    examples: [
      group("many", "many", [ex("[How many] brothers have you got?", "Nechta akangiz bor?"), ex("There aren't [many] shops in my street.", "Koʻchamda doʻkon koʻp emas.")]),
      group("much", "much", [ex("[How much] money have you got?", "Qancha pulingiz bor?"), ex("There isn't [much] milk.", "Sut koʻp emas.")]),
      group("lot", "a lot of", [ex("There are [a lot of] people in the park.", "Parkda odam koʻp."), ex("I have got [a lot of] friends.", "Doʻstlarim koʻp."), ex("There is [a lot of] snow.", "Qor koʻp.")]),
    ],
    quiz: [
      q("How ___ brothers have you got?", "Nechta akangiz bor?", ["much", "many", "lot"], 1, "Sanaladigan: many."),
      q("How ___ money have you got?", "Qancha pulingiz bor?", ["many", "much", "lot of"], 1, "Sanalmaydigan: much."),
      q("There are ___ people in the park.", "Parkda odam koʻp.", ["a lot of", "much", "any"], 0, "Tasdiq: a lot of."),
      q("There isn't ___ milk.", "Sut koʻp emas.", ["many", "much", "a lot"], 1, "Sanalmaydigan, inkor: much."),
      q("There aren't ___ cars here.", "Bu yerda mashina koʻp emas.", ["much", "many", "a lot"], 1, "Sanaladigan, inkor: many."),
      q("How ___ water is there?", "Qancha suv bor?", ["much", "many", "a lot"], 0, "water — much."),
      q("Qaysi gap toʻgʻri?", "Nechta olma bor?", ["How much apples are there?", "How many apples are there?", "How many apple are there?"], 1, "apples — many."),
      q("I have got ___ friends.", "Doʻstlarim koʻp.", ["a lot of", "much", "many of"], 0, "Tasdiq: a lot of."),
    ],
    practice: {
      translate: [tr("Nechta akangiz bor?", "How many brothers have you got?", "~How many brothers do you have?"), tr("Qancha pulingiz bor?", "How much money have you got?"), tr("Parkda odam koʻp.", "There are a lot of people in the park."), tr("Sut koʻp emas.", "There isn't much milk.", "There is not much milk.")],
      fix: [
        fix("How much apples are there?", "How many apples are there?", "Sanaladigan: many."),
        fix("How many water is there?", "How much water is there?", "Sanalmaydigan: much."),
        fix("There are much people here.", "There are a lot of people here.", "Tasdiqda a lot of."),
        fix("I have got a lot friends.", "I have got a lot of friends.", "a lot of."),
      ],
      order: [order("How many brothers have you got?"), order("There isn't much milk."), order("There are a lot of people.")],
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
    rules: [
      {
        title: "Odat va doimiy narsalar",
        titleEn: "I work in a bank.",
        text: "Har kuni, odatda yoki doim boʻladigan ish uchun feʼlning oʻzi ishlatiladi: I [work] in a bank. We [live] in Tashkent. Oʻzbekchadagi «ishlayman, yashaymiz» ga mos.",
        formula: formula("I / you / we / they", "key:feʼl"),
        examples: [ex("I [drink] tea in the morning.", "Ertalab choy ichaman."), ex("We [live] in Samarkand.", "Biz Samarqandda yashaymiz."), ex("They [play] football on Sunday.", "Ular yakshanba kuni futbol oʻynashadi.")],
        warn: "✗ I am work in a bank. → ✓ I [work] in a bank. am / is / are kerak emas.",
      },
      {
        title: "Vaqt soʻzlari",
        titleEn: "every day, in the morning, on Sunday",
        text: "Present Simple bilan koʻpincha: every day (har kuni), every week, in the morning, on Monday. Ular gap oxirida turadi: I read [every day].",
      },
      {
        title: "Asosiy feʼllar",
        titleEn: "work, live, like, go, eat, drink…",
        text: "Eng koʻp kerak boʻladiganlari: work (ishlamoq), live (yashamoq), like (yoqtirmoq), go (bormoq), eat (yemoq), drink (ichmoq), read (oʻqimoq), speak (gapirmoq), get up (turmoq).",
        warn: "✗ I tea drink. → ✓ I [drink] tea. Oʻzbekchada feʼl oxirida, inglizchada egadan keyin darhol: kim + nima qiladi + nimani.",
      },
    ],
    examples: [
      group("i", "I / you", [ex("I [get up] at seven.", "Yettida turaman."), ex("I [like] apples.", "Men olmani yaxshi koʻraman."), ex("You [speak] English well.", "Siz inglizchani yaxshi gapirasiz.")]),
      group("we", "we / they", [ex("We [go] to school every day.", "Biz har kuni maktabga boramiz."), ex("They [work] in a hospital.", "Ular kasalxonada ishlashadi."), ex("My parents [live] in Bukhara.", "Ota-onam Buxoroda yashaydi.")]),
    ],
    quiz: [
      q("I ___ in Tashkent.", "Men Toshkentda yashayman.", ["live", "am live", "living"], 0, "Feʼlning oʻzi."),
      q("We ___ tea every morning.", "Biz har ertalab choy ichamiz.", ["are drink", "drink", "drinks"], 1, "we bilan feʼlning oʻzi."),
      q("They ___ football on Sunday.", "Ular yakshanba kuni futbol oʻynashadi.", ["play", "plays", "are play"], 0, "they bilan feʼlning oʻzi."),
      q("Qaysi gap toʻgʻri?", "Men bankda ishlayman.", ["I am work in a bank.", "I work in a bank.", "I working in a bank."], 1, "am kerak emas."),
      q("My parents ___ in Bukhara.", "Ota-onam Buxoroda yashaydi.", ["live", "lives", "are live"], 0, "parents = they: live."),
      q("You ___ English well.", "Siz inglizchani yaxshi gapirasiz.", ["speaks", "speak", "are speak"], 1, "you bilan feʼlning oʻzi."),
      q("I go to school ___.", "Har kuni maktabga boraman.", ["every day", "now", "yesterday"], 0, "Odat: every day."),
      q("Qaysi gapda xato bor?", undefined, ["We like music.", "They are work here.", "I read every day."], 1, "are ortiqcha: They work here."),
    ],
    practice: {
      translate: [tr("Men Toshkentda yashayman.", "I live in Tashkent."), tr("Biz har kuni maktabga boramiz.", "We go to school every day."), tr("Ular kasalxonada ishlashadi.", "They work in a hospital."), tr("Men olmani yaxshi koʻraman.", "I like apples.", "I love apples.")],
      fix: [
        fix("I am work in a bank.", "I work in a bank.", "am ortiqcha."),
        fix("We are live in Tashkent.", "We live in Tashkent.", "are ortiqcha."),
        fix("They plays football.", "They play football.", "they bilan -s yoʻq."),
        fix("I every day read.", "I read every day.", "every day gap oxirida."),
      ],
      order: [order("I live in Tashkent."), order("We go to school every day."), order("They work in a hospital.")],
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
    rules: [
      {
        title: "he / she / it → -s",
        titleEn: "she works, he lives",
        text: "Ega he, she, it (yoki bitta odam: Ali, my mother) boʻlsa, feʼlga -s qoʻshiladi: She [works]. Ali [lives] in Tashkent.",
        formula: formula("he / she / it", "feʼl", "key:-s"),
        warn: "✗ She work in a school. → ✓ She [works] in a school.",
      },
      {
        title: "-es, -ies, has",
        titleEn: "goes, watches, studies, has",
        text: "-s, -sh, -ch, -x, -o bilan tugasa — -es: go → [goes], do → [does], watch → [watches]. Undosh + y — -ies: study → [studies]. have → [has].",
        table: {
          head: ["I / you / we / they", "he / she / it"],
          rows: [
            ["work", "works"],
            ["go", "goes"],
            ["do", "does"],
            ["watch", "watches"],
            ["study", "studies"],
            ["have", "has"],
          ],
          enCols: [0, 1],
        },
        tip: "-s uch xil oʻqiladi: works /s/, lives /z/, watches /ɪz/.",
      },
    ],
    examples: [
      group("s", "-s", [ex("My mother [works] in a school.", "Onam maktabda ishlaydi."), ex("Aziz [lives] in Bukhara.", "Aziz Buxoroda yashaydi."), ex("She [likes] music.", "U musiqani yoqtiradi.")]),
      group("es", "-es / -ies / has", [ex("He [goes] to work by bus.", "U ishga avtobusda boradi."), ex("My brother [watches] TV every evening.", "Akam har kech televizor koʻradi."), ex("She [studies] English.", "U ingliz tilini oʻrganadi."), ex("Malika [has] a cat.", "Malikaning mushugi bor.")]),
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
      translate: [tr("Onam maktabda ishlaydi.", "My mother works in a school.", "My mother works at a school."), tr("U (erkak) ishga avtobusda boradi.", "He goes to work by bus."), tr("Malikaning mushugi bor.", "Malika has a cat.", "Malika has got a cat."), tr("U (ayol) ingliz tilini oʻrganadi.", "She studies English.")],
      fix: [
        fix("She work in a school.", "She works in a school.", "she bilan -s."),
        fix("He gos to work.", "He goes to work.", "go → goes."),
        fix("Aziz have a car.", "Aziz has a car.", "have → has."),
        fix("My sister studys English.", "My sister studies English.", "y → ies."),
      ],
      order: [order("She works in a school."), order("He goes to work by bus."), order("My brother watches TV.")],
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
    rules: [
      {
        title: "Qanchalik tez-tez?",
        titleEn: "always → never",
        text: "always (doim, 100%), usually (odatda), often (tez-tez), sometimes (baʼzan), never (hech qachon, 0%).",
        table: {
          head: ["Soʻz", "Oʻzbekcha"],
          rows: [
            ["always", "doim"],
            ["usually", "odatda"],
            ["often", "tez-tez"],
            ["sometimes", "baʼzan"],
            ["never", "hech qachon"],
          ],
          enCols: [0],
        },
        warn: "✗ I never don't eat meat. → ✓ I [never] eat meat. never oʻzi inkor — feʼl tasdiq shaklida qoladi.",
      },
      {
        title: "Feʼldan oldin",
        titleEn: "I always get up at 7.",
        text: "Oddiy feʼldan oldin turadi: I [always] get up at seven. She [often] reads.",
        formula: formula("Ega", "key:always / usually / often…", "feʼl"),
        warn: "✗ I get up always at seven. → ✓ I [always] get up at seven.",
        tip: "sometimes gap boshida ham kela oladi: [Sometimes] I walk to work.",
      },
      {
        title: "to be dan keyin",
        titleEn: "She is always late.",
        text: "am / is / are dan keyin turadi: She is [always] late. We are [never] tired.",
        warn: "✗ She always is late. → ✓ She is [always] late.",
      },
    ],
    examples: [
      group("v", "Feʼldan oldin", [ex("I [usually] drink tea.", "Odatda choy ichaman."), ex("He [often] goes to the park.", "U tez-tez parkka boradi."), ex("We [never] eat meat.", "Biz hech qachon goʻsht yemaymiz.")]),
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
      translate: [tr("Men doim yettida turaman.", "I always get up at seven.", "I always get up at 7."), tr("U (ayol) doim xursand.", "She is always happy."), tr("Biz hech qachon goʻsht yemaymiz.", "We never eat meat."), tr("U (erkak) tez-tez parkka boradi.", "He often goes to the park.")],
      fix: [
        fix("She always is late.", "She is always late.", "be dan keyin."),
        fix("I get up always at seven.", "I always get up at seven.", "Feʼldan oldin."),
        fix("They go often to the park.", "They often go to the park.", "Feʼldan oldin."),
        fix("He never eat meat.", "He never eats meat.", "he bilan -s."),
      ],
      order: [order("I always get up at seven."), order("She is always happy."), order("We never eat meat.")],
      speaking: [
        speak("Talk about your morning. Use always.", "Ertalab doim nima qilishingizni ayting.", "I always drink tea in the morning."),
        speak("Say what you never eat.", "Nimani hech qachon yemasligingizni ayting.", "I never eat …"),
        speak("Are you often late?", "Tez-tez kechikasizmi?", "No, I am never late. / Yes, I am sometimes late."),
      ],
    },
  }),
};
