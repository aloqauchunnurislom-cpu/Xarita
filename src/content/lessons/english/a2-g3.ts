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
      group("too", "too + sifat", [ex("This coffee is [too hot].", "Bu qahva juda issiq."), ex("This jacket is [too small] for him.", "Bu kurtka unga juda kichik."), ex("It's [too late] to call him.", "Unga qoʻngʻiroq qilish uchun juda kech.")]),
      group("much", "too much / too many", [ex("There is [too much] sugar in my tea.", "Choyimda shakar juda koʻp."), ex("There are [too many] cars in the city.", "Shaharda mashina haddan tashqari koʻp.")]),
      group("enough", "enough", [ex("She isn't [tall enough] to play basketball.", "U basketbol oʻynash uchun yetarlicha baland emas."), ex("We haven't got [enough] chairs.", "Stullarimiz yetmaydi."), ex("Is the room [big enough] for six people?", "Xona olti kishiga yetarlicha kattami?")]),
    ],
    quiz: [
      q("I can't drink this tea. It's ___ hot.", "Bu choyni icholmayman. Juda issiq.", ["too", "very", "enough"], 0, "Ichib boʻlmaydi — too."),
      q("He isn't old ___ to drive.", "U mashina haydash uchun yetarlicha katta emas.", ["enough", "too", "much"], 0, "sifat + enough."),
      q("We haven't got ___ money for a taxi.", "Taksi uchun pulimiz yetmaydi.", ["enough", "too", "too much"], 0, "enough + ot."),
      q("There are too ___ people here.", "Bu yerda odam haddan tashqari koʻp.", ["many", "much", "enough"], 0, "people — sanaladigan: too many."),
      q("There's too ___ salt in the soup.", "Shoʻrvada tuz juda koʻp.", ["much", "many", "enough"], 0, "salt — sanalmaydigan: too much."),
      q("This bag isn't ___.", "Bu sumka yetarlicha katta emas.", ["big enough", "enough big", "too big enough"], 0, "sifat + enough."),
      q("It's too cold ___ swim.", "Suzish uchun juda sovuq.", ["to", "for", "that"], 0, "too + sifat + to + feʼl."),
      q("Qaysi gap toʻgʻri?", "Bu shoʻrvani yeb boʻlmaydi — juda shoʻr.", ["This soup is too salty to eat.", "This soup is too much salty to eat.", "This soup is salty enough to eat."], 0, "too + sifat + to + feʼl: too salty to eat."),
    ],
    practice: {
      translate: [
        tr("Bu koʻylak menga juda katta.", "This dress is too big for me.", "This shirt is too big for me."),
        tr("Avtobusda odam juda koʻp.", "There are too many people on the bus.", "There are too many people in the bus."),
        tr("Pulingiz yetarlimi?", "Have you got enough money?", "Do you have enough money?"),
        tr("Daryo suzish uchun juda sovuq.", "The river is too cold to swim in.", "The river is too cold for swimming.", "The river is too cold to swim."),
      ],
      fix: [
        fix("This tea is enough hot.", "This tea is hot enough.", "enough sifatdan keyin: hot enough."),
        fix("There is too many salt.", "There is too much salt.", "salt — sanalmaydi: too much."),
        fix("He is too young for drive.", "He is too young to drive.", "too + sifat + to + feʼl."),
        fix("I haven't got money enough.", "I haven't got enough money.", "enough otdan oldin: enough money."),
      ],
      order: [order("The box is too heavy to carry."), order("Is the water warm enough?"), order("There are too many mistakes in this letter.")],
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
        tr("U (erkak) tez gapiradi.", "He speaks quickly.", "He speaks fast.", "He talks fast.", "He talks quickly."),
        tr("Bolalar jimgina oʻynayapti.", "The children are playing quietly."),
        tr("Imtihonga yaxshi tayyorlandim.", "I prepared well for the exam."),
        tr("Diqqat bilan tinglang!", "Listen carefully!", "Please listen carefully.", "Listen carefully, please."),
      ],
      fix: [
        fix("She sings beautiful.", "She sings beautifully.", "Feʼlni tasvirlaydi — ravish: beautifully."),
        fix("He drives very good.", "He drives very well.", "good → well (ravish)."),
        fix("We worked hardly all day.", "We worked hard all day.", "hard — ravish ham hard (hardly — «deyarli … emas»)."),
        fix("Please speak more quiet.", "Please speak more quietly.", "Feʼl bilan — ravish: quietly."),
      ],
      order: [order("The old man walked home slowly."), order("She answered all the questions correctly."), order("Did you sleep well last night?")],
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
      q("Qaysi gap toʻgʻri?", "Singlim sanʼatga qiziqadi.", ["My sister is interested in art.", "My sister is interesting in art.", "My sister is interest in art."], 0, "interested in."),
    ],
    practice: {
      translate: [
        tr("Zerikdim. Bu kitob zerikarli.", "I'm bored. This book is boring.", "I am bored. This book is boring."),
        tr("Yoʻl juda charchatadigan edi.", "The journey was very tiring.", "The trip was very tiring."),
        tr("Akam futbolga qiziqmaydi.", "My brother isn't interested in football.", "My brother is not interested in football."),
        tr("Natijalar hayratlanarli edi.", "The results were surprising.", "The results were amazing."),
      ],
      fix: [
        fix("I am very interesting in art.", "I am very interested in art.", "Odam his qiladi — -ed: interested."),
        fix("The game was excited.", "The game was exciting.", "Narsa qanday — -ing: exciting."),
        fix("Everybody was surprising.", "Everybody was surprised.", "Odamlar his qildi — -ed: surprised."),
        fix("This film is so bored.", "This film is so boring.", "Film qanday — -ing: boring."),
      ],
      order: [order("We were tired after the long walk."), order("Are you interested in cooking?"), order("The end of the story was surprising.")],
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
      group("had", "had to / have got to", [ex("Yesterday I [had to] wait for an hour.", "Kecha bir soat kutishimga toʻgʻri keldi."), ex("They [didn't have to] wait.", "Ular kutishlari shart boʻlmadi."), ex("Look at the time! I['ve got to] go.", "Vaqtni qarang! Ketishim kerak.")]),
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
        tr("Har kuni avtobusga chiqishim kerak.", "I have to take a bus every day.", "I have to take the bus every day."),
        tr("U (ayol) ertaga ishlashi shart emas.", "She doesn't have to work tomorrow.", "She does not have to work tomorrow."),
        tr("Kecha uyga piyoda qaytishimizga toʻgʻri keldi.", "Yesterday we had to walk home.", "We had to walk home yesterday."),
        tr("Pasportimni koʻrsatishim kerakmi?", "Do I have to show my passport?"),
      ],
      fix: [
        fix("He have to wear glasses.", "He has to wear glasses.", "he bilan has to."),
        fix("You don't must pay. It's free.", "You don't have to pay. It's free.", "Shart emas — don't have to."),
        fix("Did you had to wait?", "Did you have to wait?", "did dan keyin have."),
        fix("We have to went home early.", "We had to go home early.", "Oʻtmishda: had to + feʼlning 1-shakli."),
      ],
      order: [order("Do students have to wear a uniform?"), order("My mother has to work on Saturdays."), order("We didn't have to buy tickets.")],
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
      group("mustnt", "mustn't — taqiq", [ex("You [mustn't] smoke here.", "Bu yerda chekish mumkin emas."), ex("You [mustn't] park here.", "Bu yerda mashina qoʻyish mumkin emas."), ex("Children [mustn't] play with fire.", "Bolalar olov bilan oʻynamasligi kerak.")]),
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
        tr("Bu yerda suratga olish mumkin emas.", "You mustn't take photos here.", "You must not take photos here.", "You mustn't take pictures here."),
        tr("Bugun xonamni yigʻishtirishim kerak.", "I must clean my room today.", "I must tidy my room today."),
        tr("Haydovchilar telefondan foydalanmasligi kerak.", "Drivers mustn't use their phones.", "Drivers must not use their phones."),
        tr("Bu kitobni albatta oʻqing! Juda qiziq.", "You must read this book! It's very interesting.", "You must read this book! It is very interesting."),
      ],
      fix: [
        fix("You must to wear a seat belt.", "You must wear a seat belt.", "must dan keyin to yoʻq."),
        fix("You mustn't come tomorrow. It's a holiday.", "You don't have to come tomorrow. It's a holiday.", "Shart emas — don't have to (mustn't — «mumkin emas»)."),
        fix("She musts go now.", "She must go now.", "must hech qachon -s olmaydi."),
        fix("You don't must run near the pool.", "You mustn't run near the pool.", "Taqiq — mustn't."),
      ],
      order: [order("Passengers must show their tickets."), order("You mustn't touch the paintings."), order("I must buy a present for Malika.")],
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
      group("adv", "Maslahat", [ex("You [should] take a break.", "Biroz dam olishingiz kerak."), ex("You [should] sleep more.", "Koʻproq uxlashingiz kerak."), ex("We [should] go now. It's late.", "Endi ketganimiz maʼqul. Kech boʻldi.")]),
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
        tr("Koʻproq suv ichishingiz kerak.", "You should drink more water."),
        tr("U (erkak) kech yotmasligi kerak.", "He shouldn't go to bed late.", "He should not go to bed late."),
        tr("Nima kiyishim kerak?", "What should I wear?"),
        tr("Menimcha, siz kechirim soʻrashingiz kerak.", "I think you should say sorry.", "I think you should apologise.", "I think you should apologize."),
      ],
      fix: [
        fix("You should to rest.", "You should rest.", "should dan keyin to yoʻq."),
        fix("Should I to call a taxi?", "Should I call a taxi?", "should dan keyin to yoʻq."),
        fix("You don't should eat fast food every day.", "You shouldn't eat fast food every day.", "Inkor: shouldn't."),
        fix("You should eating more vegetables.", "You should eat more vegetables.", "should + feʼlning 1-shakli."),
      ],
      order: [order("Should we bring anything to the party?"), order("You should wear a warm coat today."), order("Children shouldn't watch too much TV.")],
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
        tr("Menga tuzni uzatib yubora olasizmi?", "Could you pass me the salt, please?", "Could you pass the salt, please?", "Could you pass me the salt?"),
        tr("Sizga choy damlab beraymi?", "Shall I make you some tea?", "Shall I make some tea?", "Shall I make tea?"),
        tr("Nega bugun kechqurun kinoga bormaymiz?", "Why don't we go to the cinema tonight?", "Why don't we go to the cinema this evening?"),
        tr("Bugun ertaroq ketsam boʻladimi?", "Could I leave early today?", "Could I leave earlier today?"),
      ],
      fix: [
        fix("Shall I to help you?", "Shall I help you?", "shall dan keyin to yoʻq."),
        fix("Could you to say that again?", "Could you say that again?", "could dan keyin to yoʻq."),
        fix("Why we don't take a taxi?", "Why don't we take a taxi?", "Taklif: Why don't we…?"),
        fix("Let's to have a picnic.", "Let's have a picnic.", "Let's + feʼl (to siz)."),
      ],
      order: [order("Could you call me back later?"), order("Shall we meet at the station?"), order("Why don't we invite your parents?")],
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
      q("The keys might ___ in the car.", "Kalitlar mashinada boʻlishi mumkin.", ["be", "is", "to be"], 0, "might + sodda feʼl: be."),
      q("I might ___ come tomorrow. I'm very busy.", "Ertaga kelmasligim mumkin. Juda bandman.", ["not", "don't", "no"], 0, "Inkor — might not."),
      q("___ I come in? — Yes, of course.", "Kirsam maylimi? — Ha, albatta.", ["May", "Do", "Will"], 0, "Rasmiy ruxsat — May I…?"),
      q("Do you think he'll win? — He ___. I don't know.", "U yutadi deb oʻylaysizmi? — Balki. Bilmayman.", ["might", "might win to", "mights"], 0, "Qisqa javob: He might."),
      q("We ___ go to the sea this summer.", "Bu yoz dengizga borishimiz mumkin.", ["may", "may to", "mays"], 0, "may + sodda feʼl, to siz."),
      q("Qaysi gap toʻgʻri?", "Ertaga qor yogʻishi mumkin.", ["It might snow tomorrow.", "It might to snow tomorrow.", "It might snows tomorrow."], 0, "might + sodda feʼl."),
    ],
    practice: {
      translate: [
        tr("Kechikishimiz mumkin.", "We might be late.", "We may be late."),
        tr("U (erkak) kasal boʻlishi mumkin.", "He might be ill.", "He may be ill.", "He might be sick.", "He may be sick."),
        tr("Bu ishni ololmasligim mumkin.", "I might not get this job.", "I may not get this job."),
        tr("Savol bersam maylimi?", "May I ask a question?", "May I ask you a question?"),
      ],
      fix: [
        fix("She might to come later.", ["She might come later.", "She may come later."], "might dan keyin to yoʻq."),
        fix("I might am at home.", "I might be at home.", "might + be."),
        fix("He mays be at work.", "He may be at work.", "may -s olmaydi."),
        fix("I don't might go.", ["I might not go.", "I may not go."], "Inkor: might not."),
      ],
      order: [order("We might buy a house next year."), order("May I sit next to you?"), order("The shop might be closed now.")],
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
      group("to", "to + feʼl — maqsad", [ex("She went to the bank [to change] money.", "U pul almashtirish uchun bankka bordi."), ex("She is saving money [to buy] a car.", "U mashina olish uchun pul yigʻyapti."), ex("We came here [to learn] English.", "Biz bu yerga ingliz tilini oʻrgangani keldik.")]),
      group("why", "Why? — To…", [ex("Why did you call? — [To ask] about the party.", "Nega qoʻngʻiroq qildingiz? — Ziyofat haqida soʻragani."), ex("Why are you going to Tashkent? — [To see] my sister.", "Nega Toshkentga ketyapsiz? — Opamni koʻrgani.")]),
      group("for", "for + ot", [ex("I went to the shop [for] bread.", "Non uchun doʻkonga bordim."), ex("We stopped [for] lunch.", "Tushlik uchun toʻxtadik.")]),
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
        tr("Kutubxonaga kitob olish uchun bordim.", "I went to the library to get a book.", "I went to the library to borrow a book.", "I went to the library to take a book."),
        tr("Akam ingliz tilini ishi uchun oʻrganyapti.", "My brother is learning English for his job.", "My brother is learning English for work.", "My brother is studying English for his job."),
        tr("Nega bozorga bordingiz? — Meva olish uchun.", "Why did you go to the market? — To buy fruit.", "Why did you go to the market? — To buy some fruit."),
        tr("Biz parkka sayr qilgani bordik.", "We went to the park for a walk.", "We went to the park to walk.", "We went to the park to have a walk."),
      ],
      fix: [
        fix("I went to the post office for send a letter.", "I went to the post office to send a letter.", "Maqsad: to + feʼl."),
        fix("She called for to say thank you.", "She called to say thank you.", "Maqsad: to + feʼl (for siz)."),
        fix("We stopped for buy petrol.", "We stopped to buy petrol.", "Maqsad: to + feʼl."),
        fix("He went to the shop for buying milk.", ["He went to the shop to buy milk.", "He went to the shop for milk."], "to + feʼl yoki for + ot."),
      ],
      order: [order("She opened the window to get some air."), order("We got up early to see the sunrise."), order("He sold his bike to buy a camera.")],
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
      group("end", "Shart gap oxirida", [ex("I['ll come] [if] I [finish] early.", "Ishni erta tugatsam, kelaman."), ex("She['ll be] sad [if] you [don't come].", "Kelmasangiz, u xafa boʻladi.")]),
      group("zero", "Umumiy haqiqat", [ex("[If] you [heat] ice, it [melts].", "Muzni isitsangiz, eriydi."), ex("[If] I [drink] coffee at night, I [can't] sleep.", "Kechasi qahva ichsam, uxlay olmayman.")]),
    ],
    quiz: [
      q("If it ___ tomorrow, we'll stay at home.", "Ertaga yomgʻir yogʻsa, uyda qolamiz.", ["rains", "will rain", "rain"], 0, "if dan keyin Present Simple: rains."),
      q("If you study hard, you ___ the exam.", "Qattiq oʻqisangiz, imtihondan oʻtasiz.", ["'ll pass", "pass will", "passed"], 0, "Natija — will + feʼl."),
      q("We'll go to the beach if the weather ___ nice.", "Havo yaxshi boʻlsa, plyajga boramiz.", ["is", "will be", "was"], 0, "if dan keyin Present Simple: is."),
      q("If we don't hurry, we ___ late.", "Shoshilmasak, kechikamiz.", ["'ll be", "are being", "be"], 0, "Natija — will be."),
      q("What will you do if you ___ the job?", "Ishga olinmasangiz, nima qilasiz?", ["don't get", "won't get", "not get"], 0, "if + Present Simple inkori."),
      q("If you heat water to 100°C, it ___.", "Suvni 100° gacha qizdirsangiz, qaynaydi.", ["boils", "will boils", "boil"], 0, "Umumiy haqiqat — Present Simple: boils."),
      q("She ___ sad if you don't come.", "Kelmasangiz, u xafa boʻladi.", ["'ll be", "is be", "be"], 0, "Natija — will be."),
      q("Qaysi gap toʻgʻri?", "Agar u kelsa, men aytaman.", ["If he comes, I'll tell him.", "If he will come, I'll tell him.", "If he comes, I tell him will."], 0, "if + Present Simple, will + feʼl."),
    ],
    practice: {
      translate: [
        tr("Agar shoshilsangiz, avtobusga ulgurasiz.", "If you hurry, you'll catch the bus.", "If you hurry, you will catch the bus.", "You'll catch the bus if you hurry."),
        tr("Agar havo ochiq boʻlsa, togʻga boramiz.", "If it's sunny, we'll go to the mountains.", "If it is sunny, we will go to the mountains.", "We'll go to the mountains if it's sunny."),
        tr("Agar u (erkak) kelmasa, xafa boʻlaman.", "If he doesn't come, I'll be upset.", "If he doesn't come, I'll be sad.", "I'll be upset if he doesn't come.", "I'll be sad if he doesn't come."),
        tr("Agar ishga olinsam, sizga aytaman.", "If I get the job, I'll tell you.", "If I get the job, I will tell you.", "I'll tell you if I get the job."),
      ],
      fix: [
        fix("If it will rain, we'll stay inside.", "If it rains, we'll stay inside.", "if dan keyin will yoʻq: If it rains."),
        fix("If you will help me, I'll help you.", "If you help me, I'll help you.", "if dan keyin Present Simple."),
        fix("If I see her, I tell her.", ["If I see her, I'll tell her.", "If I see her, I will tell her."], "Natija qismida — will."),
        fix("If you don't eat, you are hungry later.", ["If you don't eat, you'll be hungry later.", "If you don't eat, you will be hungry later."], "Kelajakdagi natija: will be."),
      ],
      order: [order("What will you do if it snows?"), order("If the shop is open, I'll buy bread."), order("You'll miss the train if you don't leave now.")],
      speaking: [
        speak("What will you do if it rains this weekend?", "Dam olish kunlari yomgʻir yogʻsa, nima qilasiz?", "If it rains, I'll … ."),
        speak("What will you do if you pass your exams?", "Imtihonlardan oʻtsangiz, nima qilasiz?", "If I pass, I'll … ."),
        speak("What happens if you don't sleep enough?", "Yetarlicha uxlamasangiz nima boʻladi?", "If I don't sleep enough, I feel tired."),
      ],
    },
  }),
};
