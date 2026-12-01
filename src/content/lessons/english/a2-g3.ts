import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { introOf, rulesOf } from "./rules/index.ts";

/** A2 stations 21–30: examples, test and practice (plan docs/reja.md §4 T3). Level rules: see ./a2-g1.ts. */
export const a2g3: Record<string, StationLesson> = {
  // ── A2-21 too / enough
  "A2-21": lesson({
    intro: introOf("A2-21"),
    rules: rulesOf("A2-21"),
    examples: [
      group("too", "too + sifat", [ex("This coffee is [too hot].", "Bu qahva juda issiq."), ex("These shoes are [too small] for me.", "Bu tufli menga juda kichik."), ex("It's [too cold] to swim.", "Suzish uchun juda sovuq.")]),
      group("much", "too much / too many", [ex("There is [too much] sugar in my tea.", "Choyimda shakar juda koʻp."), ex("There are [too many] cars in the city.", "Shaharda mashina haddan tashqari koʻp.")]),
      group("enough", "enough", [ex("He isn't [old enough] to drive.", "U mashina haydash uchun hali yosh."), ex("We haven't got [enough] chairs.", "Stullarimiz yetmaydi."), ex("Is the room [big enough] for six people?", "Xona olti kishiga yetarlicha kattami?")]),
    ],
    quiz: [
      q("I can't drink this tea. It's ___ hot.", "Bu choyni icholmayman. Juda issiq.", ["too", "very", "enough"], 0, "Ichib boʻlmaydi — too."),
      q("He isn't old ___ to drive.", "U mashina haydash uchun yetarlicha katta emas.", ["enough", "too", "much"], 0, "sifat + enough."),
      q("We haven't got ___ money for a taxi.", "Taksi uchun pulimiz yetmaydi.", ["enough", "too", "too much"], 0, "enough + ot."),
      q("There are too ___ people here.", "Bu yerda odam haddan tashqari koʻp.", ["many", "much", "enough"], 0, "people — sanaladigan: too many."),
      q("There's too ___ salt in the soup.", "Shoʻrvada tuz juda koʻp.", ["much", "many", "enough"], 0, "salt — sanalmaydigan: too much."),
      q("This bag isn't ___.", "Bu sumka yetarlicha katta emas.", ["big enough", "enough big", "too big enough"], 0, "sifat + enough."),
      q("It's too cold ___ swim.", "Suzish uchun juda sovuq.", ["to", "for", "that"], 0, "too + sifat + to + feʼl."),
      q("Qaysi gap toʻgʻri?", "Bu tufli menga juda kichik.", ["These shoes are too small for me.", "These shoes are too much small for me.", "These shoes are small enough for me."], 0, "too + sifat + for me."),
    ],
    practice: {
      translate: [
        tr("Bu juda qimmat.", "It's too expensive.", "This is too expensive."),
        tr("Vaqtim yetarli emas.", "I haven't got enough time.", "I don't have enough time."),
        tr("U yetarlicha baland emas.", "He isn't tall enough.", "She isn't tall enough."),
        tr("Bu yerda mashina juda koʻp.", "There are too many cars here."),
      ],
      fix: [
        fix("He is enough old.", "He is old enough.", "enough sifatdan keyin."),
        fix("There is too many sugar.", "There is too much sugar.", "sugar — too much."),
        fix("I haven't got money enough.", "I haven't got enough money.", "enough otdan oldin."),
        fix("It's too cold for swim.", "It's too cold to swim.", "Feʼl bilan — to."),
      ],
      order: [order("This coffee is too hot."), order("He isn't old enough to drive."), order("We haven't got enough chairs.")],
      speaking: [
        speak("Is your room big enough for you?", "Xonangiz sizga yetarlicha kattami?", "Yes, it's big enough. / No, it's too small."),
        speak("Is it too cold to swim today?", "Bugun suzish uchun juda sovuqmi?", "Yes, it's too cold. / No, it's warm enough."),
        speak("Do you have enough free time?", "Boʻsh vaqtingiz yetarlimi?", "Yes, I have enough. / No, I'm too busy."),
      ],
    },
  }),

  // ── A2-22 Adjectives and adverbs
  "A2-22": lesson({
    intro: introOf("A2-22"),
    rules: rulesOf("A2-22"),
    examples: [
      group("adv", "Sifat → ravish", [ex("He is a [careful] driver. He drives [carefully].", "U ehtiyotkor haydovchi. U ehtiyotkorlik bilan haydaydi."), ex("She is a [quick] runner. She runs [quickly].", "U tez yuguruvchi. U tez yuguradi."), ex("Please speak [slowly].", "Iltimos, sekin gapiring.")]),
      group("irr", "well, fast, hard, early", [ex("You speak English very [well].", "Siz inglizcha juda yaxshi gapirasiz."), ex("He runs [fast].", "U tez yuguradi."), ex("They work [hard].", "Ular qattiq mehnat qiladi."), ex("I got up [early].", "Erta turdim.")]),
      group("pos", "Ravishning oʻrni", [ex("She speaks English [well].", "U inglizcha yaxshi gapiradi."), ex("He opened the door [quietly].", "U eshikni sekingina ochdi.")]),
    ],
    quiz: [
      q("He drives ___.", "U ehtiyotkorlik bilan haydaydi.", ["carefully", "careful", "carefull"], 0, "Feʼlni tasvirlaydi — ravish: carefully."),
      q("She speaks English very ___.", "U inglizcha juda yaxshi gapiradi.", ["well", "good", "goodly"], 0, "good → well."),
      q("He is a ___ driver.", "U ehtiyotkor haydovchi.", ["careful", "carefully", "care"], 0, "Otni tasvirlaydi — sifat: careful."),
      q("Please speak ___. I can't understand.", "Iltimos, sekin gapiring. Tushunmayapman.", ["slowly", "slow", "slowlly"], 0, "slow → slowly."),
      q("He runs very ___.", "U juda tez yuguradi.", ["fast", "fastly", "quick"], 0, "fast — ravish ham fast."),
      q("She answered the question ___.", "U savolga oson javob berdi.", ["easily", "easy", "easyly"], 0, "easy → easily."),
      q("They work ___ every day.", "Ular har kuni qattiq mehnat qiladi.", ["hard", "hardly", "hardy"], 0, "hard — ravish ham hard."),
      q("Qaysi gap toʻgʻri?", "U inglizchani yaxshi gapiradi.", ["He speaks English well.", "He speaks well English.", "He speaks English good."], 0, "Ravish toʻldiruvchidan keyin: English well."),
    ],
    practice: {
      translate: [
        tr("Sekin gapiring.", "Speak slowly.", "Speak slowly, please.", "Please speak slowly."),
        tr("U juda yaxshi kuylaydi.", "She sings very well.", "He sings very well."),
        tr("U tez yuguradi.", "He runs fast.", "She runs fast.", "He runs quickly.", "She runs quickly."),
        tr("Men erta turdim.", "I got up early."),
      ],
      fix: [
        fix("He drives very careful.", "He drives very carefully.", "Feʼl bilan ravish: carefully."),
        fix("She plays tennis very good.", "She plays tennis very well.", "good → well."),
        fix("He runs fastly.", "He runs fast.", "fast — -ly olmaydi."),
        fix("She speaks very well English.", "She speaks English very well.", "Ravish toʻldiruvchidan keyin."),
      ],
      order: [order("She speaks English very well."), order("Please drive slowly."), order("He opened the door quietly.")],
      speaking: [
        speak("Do you speak English well?", "Inglizchani yaxshi gapirasizmi?", "I speak it quite well. / Not very well, but I'm learning."),
        speak("Who drives carefully in your family?", "Oilangizda kim ehtiyotkorlik bilan haydaydi?", "My father drives carefully."),
        speak("Can you run fast?", "Tez yugura olasizmi?", "Yes, I can run fast. / No, I run slowly."),
      ],
    },
  }),

  // ── A2-23 -ed / -ing adjectives
  "A2-23": lesson({
    intro: introOf("A2-23"),
    rules: rulesOf("A2-23"),
    examples: [
      group("ed", "-ed — his-tuygʻu", [ex("I'm [bored].", "Zerikdim."), ex("She was [tired] after work.", "U ishdan keyin charchagan edi."), ex("We're [interested] in history.", "Biz tarixga qiziqamiz.")]),
      group("ing", "-ing — uni uygʻotgan narsa", [ex("The film was [boring].", "Film zerikarli edi."), ex("It was a [tiring] day.", "Charchatadigan kun boʻldi."), ex("History is [interesting].", "Tarix qiziqarli.")]),
      group("pair", "Juftlikda", [ex("The match was [exciting]. We were [excited].", "Oʻyin hayajonli edi. Biz hayajonlandik."), ex("The news was [surprising]. I was [surprised].", "Yangilik hayratlanarli edi. Hayron boʻldim.")]),
    ],
    quiz: [
      q("The lesson was very ___.", "Dars juda zerikarli edi.", ["boring", "bored", "bore"], 0, "Narsa (dars) — -ing."),
      q("I'm ___. Let's go out.", "Zerikdim. Tashqariga chiqaylik.", ["bored", "boring", "bore"], 0, "Mening tuygʻum — -ed."),
      q("She is ___ in music.", "U musiqaga qiziqadi.", ["interested", "interesting", "interest"], 0, "Odam qiziqadi — interested."),
      q("It was a ___ day. I want to sleep.", "Charchatadigan kun boʻldi. Uxlagim kelyapti.", ["tiring", "tired", "tire"], 0, "Kun (sabab) — tiring."),
      q("We were very ___ about the trip.", "Sayohat haqida juda hayajonlangan edik.", ["excited", "exciting", "excite"], 0, "Odamlar his qiladi — excited."),
      q("The film was ___. I couldn't sleep.", "Film qoʻrqinchli edi. Uxlay olmadim.", ["frightening", "frightened", "fright"], 0, "Film (sabab) — frightening."),
      q("I was ___ when I saw him.", "Uni koʻrib hayron boʻldim.", ["surprised", "surprising", "surprise"], 0, "Mening tuygʻum — surprised."),
      q("Qaysi gap toʻgʻri?", "Men tarixga qiziqaman.", ["I'm interested in history.", "I'm interesting in history.", "I'm interest in history."], 0, "interested in."),
    ],
    practice: {
      translate: [
        tr("Men charchadim.", "I'm tired."),
        tr("Kitob qiziqarli edi.", "The book was interesting."),
        tr("Ular zerikkan edi.", "They were bored."),
        tr("Bu hayajonli oʻyin edi.", "It was an exciting game.", "It was an exciting match."),
      ],
      fix: [
        fix("I'm boring. Let's play a game.", "I'm bored. Let's play a game.", "Tuygʻu — bored."),
        fix("The film was very bored.", "The film was very boring.", "Film — boring."),
        fix("She is interesting in art.", "She is interested in art.", "Odam qiziqadi — interested."),
        fix("It was a tired day.", "It was a tiring day.", "Kun — tiring."),
      ],
      order: [order("I was tired after work."), order("The film was very boring."), order("She is interested in history.")],
      speaking: [
        speak("What are you interested in?", "Nimaga qiziqasiz?", "I'm interested in … ."),
        speak("What do you do when you are bored?", "Zerikkaningizda nima qilasiz?", "When I'm bored, I … ."),
        speak("What was the most exciting day of your life?", "Hayotingizdagi eng hayajonli kun qaysi edi?", "The most exciting day was … ."),
      ],
    },
  }),

  // ── A2-24 have to / don't have to
  "A2-24": lesson({
    intro: introOf("A2-24"),
    rules: rulesOf("A2-24"),
    examples: [
      group("have", "have to / has to", [ex("I [have to] get up at six.", "Oltida turishim kerak."), ex("She [has to] wear a uniform.", "U forma kiyishi kerak."), ex("Doctors [have to] work at night.", "Shifokorlar kechasi ham ishlashi kerak.")]),
      group("dont", "don't have to / savol", [ex("You [don't have to] come.", "Kelishingiz shart emas."), ex("He [doesn't have to] work on Sunday.", "U yakshanba kuni ishlashi shart emas."), ex("[Do] you [have to] study today?", "Bugun oʻqishingiz kerakmi?")]),
      group("had", "had to / have got to", [ex("Yesterday I [had to] wait for an hour.", "Kecha bir soat kutishimga toʻgʻri keldi."), ex("We [didn't have to] pay.", "Pul toʻlashimiz shart boʻlmadi."), ex("Look at the time! I['ve got to] go.", "Vaqtni qarang! Ketishim kerak.")]),
    ],
    quiz: [
      q("I ___ get up at six every day.", "Har kuni oltida turishim kerak.", ["have to", "has to", "having to"], 0, "I bilan have to."),
      q("She ___ wear a uniform at school.", "U maktabda forma kiyishi kerak.", ["has to", "have to", "haves to"], 0, "she bilan has to."),
      q("You ___ come. It's not important.", "Kelishingiz shart emas. Muhim emas.", ["don't have to", "haven't to", "not have to"], 0, "Shart emas — don't have to."),
      q("___ you have to work on Saturday?", "Shanba kuni ishlashingiz kerakmi?", ["Do", "Have", "Are"], 0, "Savol: Do you have to…?"),
      q("Yesterday I ___ wait for two hours.", "Kecha ikki soat kutishimga toʻgʻri keldi.", ["had to", "have to", "has to"], 0, "Oʻtmish — had to."),
      q("He ___ have to cook. His wife cooks.", "U ovqat pishirishi shart emas. Xotini pishiradi.", ["doesn't", "don't", "isn't"], 0, "he bilan doesn't have to."),
      q("Does she have ___ go now? — Yes, she does.", "U hozir ketishi kerakmi? — Ha.", ["to", "—", "for"], 0, "have to — to tushib qolmaydi."),
      q("Qaysi gap toʻgʻri?", "Biz pul toʻlashimiz shart emas edi.", ["We didn't have to pay.", "We hadn't to pay.", "We didn't had to pay."], 0, "Oʻtmish inkori: didn't have to."),
    ],
    practice: {
      translate: [
        tr("Men ishga borishim kerak.", "I have to go to work."),
        tr("Kelishingiz shart emas.", "You don't have to come."),
        tr("U ingliz tilini oʻrganishi kerak.", "She has to learn English.", "He has to learn English.", "She has to study English.", "He has to study English."),
        tr("Kecha erta turishimga toʻgʻri keldi.", "I had to get up early yesterday.", "Yesterday I had to get up early."),
      ],
      fix: [
        fix("He have to work today.", "He has to work today.", "he bilan has to."),
        fix("I haven't to go.", "I don't have to go.", "Inkor: don't have to."),
        fix("Do she have to come?", "Does she have to come?", "she bilan Does."),
        fix("I must went yesterday.", "I had to go yesterday.", "Oʻtmishda — had to."),
      ],
      order: [order("I have to get up at six."), order("You don't have to come."), order("Does she have to work today?")],
      speaking: [
        speak("What do you have to do every morning?", "Har kuni ertalab nima qilishingiz kerak?", "I have to … ."),
        speak("Do you have to wear a uniform?", "Forma kiyishingiz kerakmi?", "Yes, I do. / No, I don't have to."),
        speak("What did you have to do yesterday?", "Kecha nima qilishingiz kerak boʻldi?", "I had to … ."),
      ],
    },
  }),

  // ── A2-25 must / mustn't
  "A2-25": lesson({
    intro: introOf("A2-25"),
    rules: rulesOf("A2-25"),
    examples: [
      group("must", "must", [ex("I [must] call my mother.", "Onamga qoʻngʻiroq qilishim kerak."), ex("You [must] see this film. It's great!", "Bu filmni albatta koʻring. Ajoyib!"), ex("We [must] go now.", "Endi ketishimiz kerak.")]),
      group("mustnt", "mustn't — taqiq", [ex("You [mustn't] smoke here.", "Bu yerda chekish mumkin emas."), ex("You [mustn't] be late for the exam.", "Imtihonga kechikmasligingiz kerak."), ex("Children [mustn't] play with fire.", "Bolalar olov bilan oʻynamasligi kerak.")]),
      group("compare", "mustn't ≠ don't have to", [ex("You [mustn't] tell anyone. It's a secret.", "Hech kimga aytmang. Bu sir."), ex("You [don't have to] come. It's OK.", "Kelishingiz shart emas. Hechqisi yoʻq.")]),
    ],
    quiz: [
      q("You ___ smoke in the hospital.", "Kasalxonada chekish mumkin emas.", ["mustn't", "don't have to", "must"], 0, "Taqiq — mustn't."),
      q("I ___ call my mother. It's her birthday.", "Onamga qoʻngʻiroq qilishim kerak. Bugun uning tugʻilgan kuni.", ["must", "mustn't", "musts"], 0, "Ichki majburiyat — must."),
      q("You ___ come tomorrow. We can do it without you.", "Ertaga kelishingiz shart emas.", ["don't have to", "mustn't", "must"], 0, "Shart emas — don't have to."),
      q("She ___ study harder.", "U koʻproq oʻqishi kerak.", ["must", "musts", "must to"], 0, "must hamma ega bilan bir xil, to siz."),
      q("You ___ be late for the exam.", "Imtihonga kechikmasligingiz kerak (qatʼiyan).", ["mustn't", "don't have to", "not must"], 0, "Qatʼiy taqiq — mustn't."),
      q("Yesterday I ___ work late.", "Kecha kech ishlashimga toʻgʻri keldi.", ["had to", "must", "musted"], 0, "must ning oʻtmishi yoʻq — had to."),
      q("It's a secret. You ___ tell anybody.", "Bu sir. Hech kimga aytmasligingiz kerak.", ["mustn't", "don't have to", "must"], 0, "Taqiq — mustn't."),
      q("Qaysi gap toʻgʻri?", "Men ketishim kerak.", ["I must go.", "I must to go.", "I must going."], 0, "must + sodda feʼl."),
    ],
    practice: {
      translate: [
        tr("Siz bu filmni albatta koʻrishingiz kerak.", "You must see this film."),
        tr("Bu yerda chekish mumkin emas.", "You mustn't smoke here.", "You can't smoke here."),
        tr("Men koʻproq oʻqishim kerak.", "I must study more.", "I must study harder."),
        tr("Kechikmasligingiz kerak.", "You mustn't be late."),
      ],
      fix: [
        fix("You must to stop.", "You must stop.", "must dan keyin to yoʻq."),
        fix("She musts go.", "She must go.", "must -s olmaydi."),
        fix("I musted work yesterday.", "I had to work yesterday.", "Oʻtmishda — had to."),
        fix("You don't must smoke here.", "You mustn't smoke here.", "Inkor — mustn't."),
      ],
      order: [order("You mustn't smoke here."), order("I must call my mother."), order("You must see this film.")],
      speaking: [
        speak("What must you do before an exam?", "Imtihondan oldin nima qilishingiz kerak?", "I must … ."),
        speak("What mustn't you do in a library?", "Kutubxonada nima qilish mumkin emas?", "You mustn't talk loudly. You mustn't eat."),
        speak("What must a good student do?", "Yaxshi talaba nima qilishi kerak?", "A good student must … ."),
      ],
    },
  }),

  // ── A2-26 should / shouldn't
  "A2-26": lesson({
    intro: introOf("A2-26"),
    rules: rulesOf("A2-26"),
    examples: [
      group("adv", "Maslahat", [ex("You [should] see a doctor.", "Shifokorga borishingiz kerak."), ex("You [should] sleep more.", "Koʻproq uxlashingiz kerak."), ex("We [should] go now. It's late.", "Endi ketganimiz maʼqul. Kech boʻldi.")]),
      group("neg", "shouldn't", [ex("You [shouldn't] drink coffee at night.", "Kechasi qahva ichmaganingiz maʼqul."), ex("He [shouldn't] work so much.", "U bunchalik koʻp ishlamasligi kerak.")]),
      group("ask", "Maslahat soʻrash va fikr", [ex("[Should] I buy this phone?", "Shu telefonni olaymi?"), ex("Do you think I [should] call him?", "Unga qoʻngʻiroq qilishim kerak deb oʻylaysizmi?"), ex("I think you [should] try.", "Menimcha, urinib koʻrishingiz kerak.")]),
    ],
    quiz: [
      q("You look tired. You ___ go to bed.", "Charchagan koʻrinasiz. Yotganingiz maʼqul.", ["should", "shoulds", "should to"], 0, "Maslahat — should + sodda feʼl."),
      q("You ___ eat so much sugar.", "Bunchalik koʻp shakar yemaganingiz maʼqul.", ["shouldn't", "don't should", "not should"], 0, "Inkor — shouldn't."),
      q("___ I buy this jacket?", "Shu kurtkani olaymi? (maslahat soʻrash)", ["Should", "Do", "Am"], 0, "Maslahat soʻrash — Should I…?"),
      q("I think you ___ talk to your teacher.", "Menimcha, oʻqituvchingiz bilan gaplashishingiz kerak.", ["should", "should to", "shoulding"], 0, "I think you should…"),
      q("I don't think you ___ go out tonight.", "Menimcha, bugun kechqurun chiqmaganingiz maʼqul.", ["should", "shouldn't", "don't"], 0, "Inkor think da: I don't think you should."),
      q("He ___ study more.", "U koʻproq oʻqishi kerak.", ["should", "shoulds", "is should"], 0, "should -s olmaydi."),
      q("Should I call him? — Yes, you ___.", "Ha, qoʻngʻiroq qiling.", ["should", "do", "are"], 0, "Qisqa javob: Yes, you should."),
      q("Qaysi gap toʻgʻri?", "Shifokorga borishingiz kerak.", ["You should see a doctor.", "You should to see a doctor.", "You should seeing a doctor."], 0, "should + sodda feʼl."),
    ],
    practice: {
      translate: [
        tr("Siz koʻproq uxlashingiz kerak.", "You should sleep more."),
        tr("Kechasi qahva ichmaganingiz maʼqul.", "You shouldn't drink coffee at night."),
        tr("Nima qilishim kerak?", "What should I do?"),
        tr("Menimcha, siz unga qoʻngʻiroq qilishingiz kerak.", "I think you should call him.", "I think you should call her."),
      ],
      fix: [
        fix("You should to rest.", "You should rest.", "should dan keyin to yoʻq."),
        fix("He shoulds work less.", "He should work less.", "should -s olmaydi."),
        fix("Do I should buy it?", "Should I buy it?", "Savol: Should I…?"),
        fix("She should goes home.", "She should go home.", "should + sodda feʼl."),
      ],
      order: [order("You should see a doctor."), order("What should I do?"), order("You shouldn't drink coffee at night.")],
      speaking: [
        speak("I want to learn English quickly. What should I do?", "Ingliz tilini tez oʻrganmoqchiman. Nima qilishim kerak?", "You should … every day."),
        speak("Your friend has a cold. What should he do?", "Doʻstingiz shamollagan. U nima qilishi kerak?", "He should … . He shouldn't … ."),
        speak("What shouldn't you do before an exam?", "Imtihondan oldin nima qilmaslik kerak?", "You shouldn't … ."),
      ],
    },
  }),

  // ── A2-27 Requests, offers, suggestions
  "A2-27": lesson({
    intro: introOf("A2-27"),
    rules: rulesOf("A2-27"),
    examples: [
      group("req", "Iltimos: Could you…?", [ex("[Could you] help me, please?", "Menga yordam bera olasizmi?"), ex("[Could you] open the window, please?", "Derazani ochib bera olasizmi?"), ex("[Could I] have the bill, please?", "Hisobni bera olasizmi?")]),
      group("offer", "Yordam taklifi: Shall I…?", [ex("[Shall I] carry your bag?", "Sumkangizni koʻtarib beraymi?"), ex("It's dark. [Shall I] turn on the light?", "Qorongʻi. Chiroqni yoqaymi?"), ex("I['ll] do it for you.", "Men siz uchun qilib beraman.")]),
      group("sugg", "Birgalikda taklif", [ex("[Let's] go to the cinema.", "Kinoga boraylik."), ex("[Shall we] have a break?", "Tanaffus qilaylikmi?"), ex("[Why don't we] eat out tonight?", "Bugun kechqurun tashqarida ovqatlansak-chi?")]),
    ],
    quiz: [
      q("___ you help me with my homework, please?", "Uy vazifamga yordam bera olasizmi?", ["Could", "Shall", "Should"], 0, "Muloyim iltimos — Could you…?"),
      q("It's hot. ___ I open the window?", "Issiq. Derazani ochaymi?", ["Shall", "Will", "Do"], 0, "Yordam taklifi — Shall I…?"),
      q("___ go to the park. — Good idea!", "Bogʻga boraylik. — Yaxshi fikr!", ["Let's", "Let", "Shall"], 0, "Birgalikda taklif — Let's + feʼl."),
      q("Why don't we ___ a pizza?", "Pitsa buyurtma qilsak-chi?", ["order", "to order", "ordering"], 0, "Why don't we + sodda feʼl."),
      q("Could I ___ the menu, please?", "Menyuni bera olasizmi?", ["have", "to have", "having"], 0, "Could I have…?"),
      q("Shall we ___ a taxi?", "Taksi olaylikmi?", ["take", "to take", "taking"], 0, "Shall we + sodda feʼl."),
      q("Your bag looks heavy. I ___ carry it.", "Sumkangiz ogʻir koʻrinadi. Men koʻtaraman.", ["'ll", "'m", "do"], 0, "Yordam taklifi — I'll."),
      q("Qaysi gap toʻgʻri?", "Iltimos, eshikni yopib qoʻya olasizmi?", ["Could you close the door, please?", "Could you to close the door, please?", "You could close the door, please?"], 0, "Could you + sodda feʼl?"),
    ],
    practice: {
      translate: [
        tr("Menga yordam bera olasizmi?", "Could you help me?", "Could you help me, please?", "Can you help me?", "Can you help me, please?"),
        tr("Derazani ochaymi?", "Shall I open the window?"),
        tr("Kinoga boraylik.", "Let's go to the cinema."),
        tr("Hisobni bera olasizmi?", "Could I have the bill, please?", "Can I have the bill, please?", "Could I have the bill?", "Can I have the bill?"),
      ],
      fix: [
        fix("Could you to help me?", "Could you help me?", "Could you + sodda feʼl."),
        fix("Let's to go home.", "Let's go home.", "Let's + sodda feʼl."),
        fix("Shall I to open the door?", "Shall I open the door?", "Shall I + sodda feʼl."),
        fix("Why don't we going out?", "Why don't we go out?", "Why don't we + sodda feʼl."),
      ],
      order: [order("Could you help me, please?"), order("Shall I carry your bag?"), order("Why don't we eat out tonight?")],
      speaking: [
        speak("Ask a stranger to take your photo.", "Notanish odamdan suratingizni olib berishni soʻrang.", "Excuse me, could you take a photo of us, please?"),
        speak("Your friend is bored. Make a suggestion.", "Doʻstingiz zerikdi. Taklif bering.", "Let's … ! / Why don't we … ?"),
        speak("Your teacher is carrying a lot of books. What do you say?", "Oʻqituvchingiz koʻp kitob koʻtarib ketyapti. Nima deysiz?", "Shall I help you? / I'll carry them for you."),
      ],
    },
  }),

  // ── A2-28 may / might
  "A2-28": lesson({
    intro: introOf("A2-28"),
    rules: rulesOf("A2-28"),
    examples: [
      group("might", "might / may — ehtimol", [ex("It [might] rain tomorrow.", "Ertaga yomgʻir yogʻishi mumkin."), ex("I [might] go to the party.", "Balki ziyofatga borarman."), ex("Take an umbrella. It [may] rain.", "Soyabon oling. Yomgʻir yogʻishi mumkin.")]),
      group("neg", "might not", [ex("I [might not] come tomorrow.", "Ertaga kelmasligim mumkin."), ex("She [may not] be at home.", "U uyda boʻlmasligi mumkin.")]),
      group("q", "Savol va ruxsat", [ex("Do you think it'll rain? — It [might].", "Yomgʻir yogʻadi deb oʻylaysizmi? — Balki."), ex("[May] I come in?", "Kirsam maylimi?")]),
    ],
    quiz: [
      q("Take an umbrella. It ___ rain.", "Soyabon oling. Yomgʻir yogʻishi mumkin.", ["might", "must", "is"], 0, "Ehtimol — might."),
      q("I ___ go to the party. I'm not sure.", "Balki ziyofatga borarman. Aniq emas.", ["might", "will", "going"], 0, "Aniq emas — might."),
      q("She might ___ at home now.", "U hozir uyda boʻlishi mumkin.", ["be", "is", "to be"], 0, "might + sodda feʼl: be."),
      q("I might ___ come tomorrow. I'm very busy.", "Ertaga kelmasligim mumkin. Juda bandman.", ["not", "don't", "no"], 0, "Inkor — might not."),
      q("___ I come in? — Yes, of course.", "Kirsam maylimi? — Ha, albatta.", ["May", "Do", "Will"], 0, "Rasmiy ruxsat — May I…?"),
      q("Do you think he'll win? — He ___. I don't know.", "U yutadi deb oʻylaysizmi? — Balki. Bilmayman.", ["might", "might win to", "mights"], 0, "Qisqa javob: He might."),
      q("We ___ go to the sea this summer.", "Bu yoz dengizga borishimiz mumkin.", ["may", "may to", "mays"], 0, "may + sodda feʼl, to siz."),
      q("Qaysi gap toʻgʻri?", "Ertaga qor yogʻishi mumkin.", ["It might snow tomorrow.", "It might to snow tomorrow.", "It might snows tomorrow."], 0, "might + sodda feʼl."),
    ],
    practice: {
      translate: [
        tr("Ertaga yomgʻir yogʻishi mumkin.", "It might rain tomorrow.", "It may rain tomorrow."),
        tr("Balki men kech qolarman.", "I might be late.", "I may be late."),
        tr("U kelmasligi mumkin.", "He might not come.", "She might not come.", "He may not come.", "She may not come."),
        tr("Kirsam maylimi?", "May I come in?", "Can I come in?"),
      ],
      fix: [
        fix("It might to rain.", "It might rain.", "might dan keyin to yoʻq."),
        fix("She mights come.", "She might come.", "might -s olmaydi."),
        fix("I might don't come.", "I might not come.", "Inkor — might not."),
        fix("He may is at home.", "He may be at home.", "may + sodda feʼl: be."),
      ],
      order: [order("It might rain tomorrow."), order("I might not come today."), order("May I come in?")],
      speaking: [
        speak("What might you do this weekend?", "Bu dam olish kunlari nima qilishingiz mumkin?", "I might … . I'm not sure."),
        speak("Do you think it will snow this winter?", "Bu qish qor yogʻadi deb oʻylaysizmi?", "It might. / I think it will."),
        speak("Where might you go next summer?", "Kelasi yozda qayerga borishingiz mumkin?", "I might go to … ."),
      ],
    },
  }),

  // ── A2-29 Infinitive of purpose
  "A2-29": lesson({
    intro: introOf("A2-29"),
    rules: rulesOf("A2-29"),
    examples: [
      group("to", "to + feʼl — maqsad", [ex("I went to the shop [to buy] bread.", "Non olgani doʻkonga bordim."), ex("She is saving money [to buy] a car.", "U mashina olish uchun pul yigʻyapti."), ex("We came here [to learn] English.", "Biz bu yerga ingliz tilini oʻrgangani keldik.")]),
      group("why", "Why? — To…", [ex("Why did you call? — [To ask] about the party.", "Nega qoʻngʻiroq qildingiz? — Ziyofat haqida soʻragani."), ex("Why are you going to Tashkent? — [To see] my sister.", "Nega Toshkentga ketyapsiz? — Opamni koʻrgani.")]),
      group("for", "for + ot", [ex("I went to the shop [for] bread.", "Non uchun doʻkonga bordim."), ex("Let's go out [for] a walk.", "Sayr qilgani chiqaylik.")]),
    ],
    quiz: [
      q("I went to the bank ___ some money.", "Pul olish uchun bankka bordim.", ["to get", "for get", "for to get"], 0, "Maqsad — to + feʼl."),
      q("She's studying hard ___ the exam.", "U imtihondan oʻtish uchun qattiq oʻqiyapti.", ["to pass", "for pass", "for passing to"], 0, "Maqsad — to + feʼl."),
      q("Why did you go to London? — ___ English.", "Nega Londonga bordingiz? — Ingliz tilini oʻrganish uchun.", ["To study", "For study", "Study"], 0, "Why? — To + feʼl."),
      q("We went to the café ___ a coffee.", "Qahva ichish uchun kafega bordik.", ["for", "to", "to have for"], 0, "Ot bilan — for."),
      q("I'm saving money ___ a new phone.", "Yangi telefon olish uchun pul yigʻyapman.", ["to buy", "for buy", "for buying to"], 0, "Feʼl bilan — to."),
      q("He called me ___ say sorry.", "U kechirim soʻrash uchun qoʻngʻiroq qildi.", ["to", "for", "for to"], 0, "Maqsad — to + feʼl."),
      q("Let's go out ___ a walk.", "Sayr qilgani chiqaylik.", ["for", "to", "to the"], 0, "Ot bilan — for a walk."),
      q("Qaysi gap toʻgʻri?", "Men non olgani doʻkonga bordim.", ["I went to the shop to buy bread.", "I went to the shop for buy bread.", "I went to the shop for to buy bread."], 0, "Feʼl oldidan for emas, to."),
    ],
    practice: {
      translate: [
        tr("Non olgani doʻkonga bordim.", "I went to the shop to buy bread.", "I went to the shop to get bread."),
        tr("Men ingliz tilini oʻrganish uchun keldim.", "I came to learn English.", "I came here to learn English.", "I came to study English.", "I came here to study English."),
        tr("U mashina olish uchun pul yigʻyapti.", "He is saving money to buy a car.", "She is saving money to buy a car."),
        tr("Sayr qilgani chiqaylik.", "Let's go out for a walk.", "Let's go for a walk."),
      ],
      fix: [
        fix("I went there for buy a book.", "I went there to buy a book.", "Feʼl bilan — to."),
        fix("She came for to help me.", "She came to help me.", "for ortiqcha."),
        fix("We went to the shop to bread.", ["We went to the shop for bread.", "We went to the shop to buy bread."], "Ot bilan for, feʼl bilan to."),
        fix("He went out for walking the dog.", "He went out to walk the dog.", "Maqsad — to + feʼl."),
      ],
      order: [order("I went to the shop to buy bread."), order("We came here to learn English."), order("Let's go out for a walk.")],
      speaking: [
        speak("Why are you learning English?", "Nega ingliz tilini oʻrganyapsiz?", "I'm learning English to … ."),
        speak("Why do people go to the market?", "Odamlar bozorga nega boradi?", "They go to the market to buy … ."),
        speak("Why do you use your phone?", "Telefoningizdan nima uchun foydalanasiz?", "I use it to call my friends and to … ."),
      ],
    },
  }),

  // ── A2-30 First Conditional
  "A2-30": lesson({
    intro: introOf("A2-30"),
    rules: rulesOf("A2-30"),
    examples: [
      group("if", "If + Present Simple, will", [ex("[If] it [rains], I['ll stay] at home.", "Yomgʻir yogʻsa, uyda qolaman."), ex("[If] you [study], you['ll pass].", "Oʻqisangiz, oʻtasiz."), ex("[If] we [don't hurry], we['ll be] late.", "Shoshilmasak, kechikamiz.")]),
      group("end", "Shart gap oxirida", [ex("I['ll call] you [if] I [have] time.", "Vaqtim boʻlsa, sizga qoʻngʻiroq qilaman."), ex("She['ll be] sad [if] you [don't come].", "Kelmasangiz, u xafa boʻladi.")]),
      group("zero", "Umumiy haqiqat", [ex("[If] you [heat] ice, it [melts].", "Muzni isitsangiz, eriydi."), ex("[If] I [drink] coffee at night, I [can't] sleep.", "Kechasi qahva ichsam, uxlay olmayman.")]),
    ],
    quiz: [
      q("If it ___ tomorrow, we'll stay at home.", "Ertaga yomgʻir yogʻsa, uyda qolamiz.", ["rains", "will rain", "rain"], 0, "if dan keyin Present Simple: rains."),
      q("If you study hard, you ___ the exam.", "Qattiq oʻqisangiz, imtihondan oʻtasiz.", ["'ll pass", "pass will", "passed"], 0, "Natija — will + feʼl."),
      q("I'll call you if I ___ time.", "Vaqtim boʻlsa, qoʻngʻiroq qilaman.", ["have", "will have", "had"], 0, "if dan keyin will yoʻq."),
      q("If we don't hurry, we ___ late.", "Shoshilmasak, kechikamiz.", ["'ll be", "are being", "be"], 0, "Natija — will be."),
      q("What will you do if you ___ the job?", "Ishga olinmasangiz, nima qilasiz?", ["don't get", "won't get", "not get"], 0, "if + Present Simple inkori."),
      q("If you heat water to 100°C, it ___.", "Suvni 100° gacha qizdirsangiz, qaynaydi.", ["boils", "will boils", "boil"], 0, "Umumiy haqiqat — Present Simple: boils."),
      q("She ___ sad if you don't come.", "Kelmasangiz, u xafa boʻladi.", ["'ll be", "is be", "be"], 0, "Natija — will be."),
      q("Qaysi gap toʻgʻri?", "Agar u kelsa, men aytaman.", ["If he comes, I'll tell him.", "If he will come, I'll tell him.", "If he comes, I tell him will."], 0, "if + Present Simple, will + feʼl."),
    ],
    practice: {
      translate: [
        tr("Yomgʻir yogʻsa, uyda qolaman.", "If it rains, I'll stay at home.", "I'll stay at home if it rains.", "If it rains, I'll stay home.", "I'll stay home if it rains."),
        tr("Vaqtim boʻlsa, qoʻngʻiroq qilaman.", "If I have time, I'll call you.", "I'll call you if I have time.", "If I have time, I'll call.", "I'll call if I have time."),
        tr("Shoshilmasak, kechikamiz.", "If we don't hurry, we'll be late.", "We'll be late if we don't hurry."),
        tr("Oʻqisangiz, oʻtasiz.", "If you study, you'll pass.", "You'll pass if you study."),
      ],
      fix: [
        fix("If it will rain, I'll stay at home.", "If it rains, I'll stay at home.", "if dan keyin will yoʻq."),
        fix("If you study, you pass will.", "If you study, you'll pass.", "will feʼldan oldin."),
        fix("I'll tell him if I will see him.", "I'll tell him if I see him.", "if dan keyin Present Simple."),
        fix("If she come, we'll start.", "If she comes, we'll start.", "she bilan -s."),
      ],
      order: [order("If it rains, I'll stay at home."), order("I'll call you if I have time."), order("What will you do if you win?")],
      speaking: [
        speak("What will you do if it rains this weekend?", "Dam olish kunlari yomgʻir yogʻsa, nima qilasiz?", "If it rains, I'll … ."),
        speak("What will you do if you pass your exams?", "Imtihonlardan oʻtsangiz, nima qilasiz?", "If I pass, I'll … ."),
        speak("What happens if you don't sleep enough?", "Yetarlicha uxlamasangiz nima boʻladi?", "If I don't sleep enough, I feel tired."),
      ],
    },
  }),
};
