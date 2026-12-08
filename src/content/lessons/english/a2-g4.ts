import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { introOf, rulesOf } from "./rules/index.ts";

/** A2 stations 31–38 (the end of A2): examples, test and practice (plan docs/reja.md §4 T4). Level rules: see ./a2-g1.ts. */
export const a2g4: Record<string, StationLesson> = {
  // ── A2-31 Future time clauses
  "A2-31": lesson({
    intro: introOf("A2-31"),
    rules: rulesOf("A2-31"),
    examples: [
      group("when", "when / as soon as", [ex("We'll eat [when] Dad [comes] home.", "Dadam kelganda ovqatlanamiz."), ex("I'll pay [as soon as] I [get] my salary.", "Maoshimni olishim bilanoq toʻlayman."), ex("[When] she [comes], we'll start.", "U kelganda boshlaymiz.")]),
      group("until", "until / before / after", [ex("Don't start [until] everybody [is] here.", "Hamma kelmaguncha boshlamang."), ex("[Before] you [go], close the window.", "Ketishdan oldin derazani yoping."), ex("[After] I [finish] work, I'll go to the gym.", "Ishni tugatgach, sport zaliga boraman.")]),
    ],
    quiz: [
      q("I'll call you when I ___ home.", "Uyga yetganimda qoʻngʻiroq qilaman.", ["get", "will get", "got"], 0, "when dan keyin Present Simple."),
      q("Stay in bed ___ you feel better.", "Oʻzingizni yaxshi his qilmaguningizcha yotib turing.", ["until", "as soon as", "before"], 0, "…gunicha — until."),
      q("As soon as she ___, we'll have dinner.", "U kelishi bilanoq kechki ovqatni yeymiz.", ["arrives", "will arrive", "arrive"], 0, "as soon as + Present Simple, she bilan -s."),
      q("___ you go to bed, brush your teeth.", "Yotishdan oldin tishingizni yuving.", ["Before", "After", "Until"], 0, "…dan oldin — before."),
      q("I'll go to the gym after I ___ work.", "Ishni tugatgach, sport zaliga boraman.", ["finish", "will finish", "finished"], 0, "after dan keyin Present Simple."),
      q("When I see Aziz, I ___ him.", "Azizni koʻrganimda unga aytaman.", ["'ll tell", "tell will", "told"], 0, "Natija qismida will."),
      q("We'll stay here ___ the rain stops.", "Yomgʻir toʻxtaguncha shu yerda qolamiz.", ["until", "when", "after"], 0, "…guncha — until."),
      q("Qaysi gap toʻgʻri?", "Qoʻnishim bilanoq sizga xabar yuboraman.", ["I'll send you a message as soon as I land.", "I'll send you a message as soon as I will land.", "I send you a message as soon as I'll land."], 0, "as soon as dan keyin will yoʻq."),
    ],
    practice: {
      translate: [
        tr("Uyga yetishim bilan sizga xabar yozaman.", "I'll text you as soon as I get home.", "I'll write to you as soon as I get home.", "As soon as I get home, I'll text you."),
        tr("Avtobus kelguncha kutamiz.", "We'll wait until the bus comes.", "We will wait until the bus comes."),
        tr("Ketishdan oldin chiroqni oʻchiring.", "Turn off the light before you leave.", "Before you leave, turn off the light.", "Switch off the light before you leave."),
        tr("Darslarim tugagach, bozorga boraman.", "When my lessons finish, I'll go to the market.", "After my lessons finish, I'll go to the market.", "I'll go to the market after my lessons finish.", "I'll go to the market when my lessons finish."),
      ],
      fix: [
        fix("I'll call you when I will arrive.", "I'll call you when I arrive.", "when dan keyin Present Simple."),
        fix("Wait until I will finish.", "Wait until I finish.", "until dan keyin Present Simple."),
        fix("As soon as she will see you, she'll be happy.", "As soon as she sees you, she'll be happy.", "as soon as dan keyin Present Simple."),
        fix("Before you will cross the road, look left.", "Before you cross the road, look left.", "before dan keyin Present Simple."),
      ],
      order: [order("I'll make tea when the guests arrive."), order("Don't open the door until I say."), order("She'll tell us as soon as she knows.")],
      speaking: [
        speak("What will you do when you get home today?", "Bugun uyga yetgach nima qilasiz?", "When I get home, I'll … ."),
        speak("What will you do as soon as this lesson finishes?", "Bu dars tugashi bilanoq nima qilasiz?", "As soon as it finishes, I'll … ."),
        speak("What will you do after you finish school?", "Maktabni bitirgach nima qilasiz?", "After I finish school, I'll … ."),
      ],
    },
  }),

  // ── A2-32 used to
  "A2-32": lesson({
    intro: introOf("A2-32"),
    rules: rulesOf("A2-32"),
    examples: [
      group("pos", "Avval shunday edi", [ex("I [used to] live in Samarkand.", "Ilgari Samarqandda yashar edim."), ex("My grandfather [used to] work in a factory.", "Bobom ilgari zavodda ishlar edi."), ex("There [used to] be a cinema here.", "Bu yerda ilgari kinoteatr bor edi.")]),
      group("neg", "Inkor va savol", [ex("I [didn't use to] like fish.", "Ilgari baliqni yoqtirmas edim."), ex("[Did] you [use to] walk to school?", "Ilgari maktabga piyoda borarmidingiz?"), ex("She [didn't use to] wear glasses.", "U ilgari koʻzoynak taqmas edi.")]),
      group("now", "Oʻtmish va hozir", [ex("I [used to] play football. Now I play tennis.", "Ilgari futbol oʻynar edim. Endi tennis oʻynayman."), ex("We usually [go] to the sea in summer.", "Yozda odatda dengizga boramiz.")]),
    ],
    quiz: [
      q("I ___ live in Bukhara. Now I live in Tashkent.", "Ilgari Buxoroda yashar edim. Endi Toshkentda yashayman.", ["used to", "use to", "used"], 0, "Oʻtmishdagi holat — used to (to tushib qolmaydi)."),
      q("She didn't ___ like coffee.", "U ilgari qahvani yoqtirmas edi.", ["use to", "used to", "using to"], 0, "didn't bilan — use to (d siz)."),
      q("___ you use to play football?", "Ilgari futbol oʻynarmidingiz?", ["Did", "Do", "Were"], 0, "Savol — Did you use to…?"),
      q("There ___ to be a park here.", "Bu yerda ilgari bogʻ bor edi.", ["used", "use", "was"], 0, "There used to be…"),
      q("My father used to ___ a lot.", "Otam ilgari koʻp chekar edi.", ["smoke", "smoking", "smoked"], 0, "used to + sodda feʼl."),
      q("When I was a child, I ___ to bed at nine.", "Bolaligimda toʻqqizda yotar edim.", ["used to go", "use to go", "used to going"], 0, "used to + sodda feʼl."),
      q("I ___ tea every morning. (hozir)", "Men har kuni ertalab choy ichaman (hozirgi odat).", ["drink", "used to drink", "use to drink"], 0, "Hozirgi odat — Present Simple."),
      q("Qaysi gap toʻgʻri?", "Men ilgari uzun soch qoʻyar edim.", ["I used to have long hair.", "I use to have long hair.", "I used to having long hair."], 0, "used to + sodda feʼl."),
    ],
    practice: {
      translate: [
        tr("Bolaligimda multfilm koʻrardim.", "I used to watch cartoons when I was a child.", "When I was a child, I used to watch cartoons."),
        tr("Shahrimizda tramvay boʻlardi.", "There used to be a tram in our city.", "There used to be a tram in our town."),
        tr("Ilgari sport bilan shugʻullanarmidingiz?", "Did you use to do sport?", "Did you use to do sports?", "Did you use to play sport?", "Did you use to play sports?"),
        tr("Otam ilgari moʻylov qoʻyardi.", "My father used to have a moustache.", "My father used to have a mustache.", "My dad used to have a moustache."),
      ],
      fix: [
        fix("My uncle use to drive a taxi.", "My uncle used to drive a taxi.", "Tasdiqda — used to."),
        fix("Did she used to work here?", "Did she use to work here?", "did dan keyin — use to."),
        fix("We didn't used to have a car.", "We didn't use to have a car.", "didn't dan keyin — use to."),
        fix("I am used to play the piano when I was young.", "I used to play the piano when I was young.", "Oʻtmishdagi odat — used to (am kerak emas)."),
      ],
      order: [order("My grandmother used to tell us stories."), order("Where did you use to live?"), order("This street used to be very quiet.")],
      speaking: [
        speak("What did you use to do when you were a child?", "Bolaligingizda nima qilar edingiz?", "I used to … ."),
        speak("Did you use to like school?", "Ilgari maktabni yoqtirarmidingiz?", "Yes, I did. / No, I didn't use to like it."),
        speak("What was different in your town ten years ago?", "Oʻn yil oldin shahringizda nima boshqacha edi?", "There used to be … . Now there is … ."),
      ],
    },
  }),

  // ── A2-33 Defining relative clauses
  "A2-33": lesson({
    intro: introOf("A2-33"),
    rules: rulesOf("A2-33"),
    examples: [
      group("who", "who — odam", [ex("That's the girl [who] won the race.", "Bu poygada gʻolib chiqqan qiz."), ex("I have a friend [who] speaks French.", "Fransuzcha gapiradigan doʻstim bor."), ex("The woman [who] works here is very kind.", "Bu yerda ishlaydigan ayol juda mehribon.")]),
      group("which", "which / that — narsa", [ex("This is the phone [which] I bought yesterday.", "Bu men kecha olgan telefon."), ex("I like films [that] make me laugh.", "Meni kuldiradigan filmlarni yoqtiraman."), ex("I need a bag [that] has two pockets.", "Menga ikki choʻntakli sumka kerak.")]),
      group("where", "where — joy", [ex("This is the school [where] I studied.", "Bu men oʻqigan maktab."), ex("That's the café [where] we met.", "Bu biz tanishgan kafe.")]),
    ],
    quiz: [
      q("That's the man ___ lives next door.", "Bu qoʻshnida yashaydigan odam.", ["who", "which", "where"], 0, "Odam — who."),
      q("This is the bus ___ goes to the centre.", "Bu markazga boradigan avtobus.", ["which", "who", "where"], 0, "Narsa — which."),
      q("This is the house ___ I was born.", "Bu men tugʻilgan uy.", ["where", "which", "who"], 0, "Joy — where."),
      q("I have a friend ___ plays the guitar.", "Gitara chaladigan doʻstim bor.", ["who", "which", "where"], 0, "Odam — who."),
      q("Where is the book ___ was on the table?", "Stol ustidagi kitob qayerda?", ["that", "who", "where"], 0, "Narsa — that / which."),
      q("The woman ___ works here is my aunt.", "Bu yerda ishlaydigan ayol — mening xolam.", ["who", "which", "she"], 0, "Odam — who; she qoʻshilmaydi."),
      q("That's the man who ___ my car.", "Bu mening mashinamni sotib olgan odam.", ["bought", "he bought", "buy"], 0, "who egani almashtiradi: he yoʻq."),
      q("Qaysi gap toʻgʻri?", "Inglizcha gapiradigan oʻqituvchi bor.", ["There's a teacher who speaks English.", "There's a teacher who he speaks English.", "There's a teacher which speaks English."], 0, "Odam — who, he takrorlanmaydi."),
    ],
    practice: {
      translate: [
        tr("Bu men ishlaydigan kafe.", "This is the café where I work.", "This is the cafe where I work."),
        tr("Menga ingliz tilini oʻrgatgan oʻqituvchi juda mehribon edi.", "The teacher who taught me English was very kind.", "The teacher that taught me English was very kind."),
        tr("Siz bergan kitob juda qiziq.", "The book which you gave me is very interesting.", "The book that you gave me is very interesting.", "The book you gave me is very interesting."),
        tr("Ruscha gapiradigan qoʻshnim bor.", "I have a neighbour who speaks Russian.", "I have a neighbor who speaks Russian.", "I have got a neighbour who speaks Russian."),
      ],
      fix: [
        fix("The man which lives here is a doctor.", ["The man who lives here is a doctor.", "The man that lives here is a doctor."], "Odam — who."),
        fix("Samarkand is the city which my mother was born.", "Samarkand is the city where my mother was born.", "Joy — where."),
        fix("I lost the umbrella who you gave me.", ["I lost the umbrella which you gave me.", "I lost the umbrella that you gave me.", "I lost the umbrella you gave me."], "Narsa — which / that."),
        fix("The girl who she sits next to me is Laylo.", "The girl who sits next to me is Laylo.", "who — ega, she ortiqcha."),
      ],
      order: [order("Do you know the boy who won?"), order("This is the shop where I buy bread."), order("I like people who are honest.")],
      speaking: [
        speak("Describe a person who is important to you.", "Siz uchun muhim boʻlgan odamni tasvirlang.", "My … is a person who … ."),
        speak("What's the name of the town where you were born?", "Siz tugʻilgan shaharning nomi nima?", "The town where I was born is … ."),
        speak("Do you like films that make you laugh?", "Sizni kuldiradigan filmlarni yoqtirasizmi?", "Yes, I like films that … ."),
      ],
    },
  }),

  // ── A2-34 Verb + two objects
  "A2-34": lesson({
    intro: introOf("A2-34"),
    rules: rulesOf("A2-34"),
    examples: [
      group("io", "kimga + nimani", [ex("I gave [Malika] [a book].", "Malikaga kitob berdim."), ex("Can you show [me] [your photos]?", "Suratlaringizni menga koʻrsata olasizmi?"), ex("She sent [her mother] [a letter].", "U onasiga xat yubordi.")]),
      group("to", "nimani + to / for + kimga", [ex("I gave [a book] [to Malika].", "Malikaga kitob berdim."), ex("Give [it to me], please.", "Uni menga bering, iltimos."), ex("I bought some flowers [for] my mother.", "Onamga gul sotib oldim.")]),
    ],
    quiz: [
      q("I gave ___ a present.", "Malikaga sovgʻa berdim.", ["Malika", "to Malika", "for Malika"], 0, "kimga + nimani: gave Malika a present."),
      q("Can you give ___, please?", "Uni menga bera olasizmi?", ["it to me", "it for me", "to me it"], 0, "it boʻlsa — give it to me."),
      q("She sent a letter ___ her friend.", "U doʻstiga xat yubordi.", ["to", "for", "at"], 0, "send … to."),
      q("I bought a toy ___ my son.", "Oʻgʻlimga oʻyinchoq oldim.", ["for", "to", "at"], 0, "buy … for."),
      q("Show ___ your new phone!", "Yangi telefoningizni menga koʻrsating!", ["me", "to me", "for me"], 0, "kimga + nimani: show me your phone."),
      q("Can you lend ___ some money?", "Menga biroz qarz bera olasizmi?", ["me", "to me", "I"], 0, "lend me + nimani."),
      q("Here are the keys. Give ___ your father.", "Mana kalitlar. Ularni otangizga bering.", ["them to", "to them", "them for"], 0, "them boʻlsa — give them to …"),
      q("Qaysi gap toʻgʻri?", "Men unga kitob berdim.", ["I gave him a book.", "I gave to him a book.", "I gave a book him."], 0, "gave + kimga + nimani."),
    ],
    practice: {
      translate: [
        tr("Akamga koʻylak sotib oldim.", "I bought my brother a shirt.", "I bought a shirt for my brother."),
        tr("U (ayol) bizga yangi uyini koʻrsatdi.", "She showed us her new house.", "She showed her new house to us."),
        tr("Menga suv bering, iltimos.", "Give me some water, please.", "Please give me some water.", "Give me water, please."),
        tr("Oʻqituvchi bizga uy vazifasi berdi.", "The teacher gave us homework.", "The teacher gave us some homework.", "The teacher gave homework to us."),
      ],
      fix: [
        fix("Can you give to me the bag?", ["Can you give me the bag?", "Can you give the bag to me?"], "give + kimga + nima (to siz) yoki nima + to + kimga."),
        fix("She sent to her friend a postcard.", ["She sent her friend a postcard.", "She sent a postcard to her friend."], "to faqat narsadan keyin."),
        fix("Show me them, please.", "Show them to me, please.", "it / them bilan: show them to me."),
        fix("I bought for my sister a book.", ["I bought my sister a book.", "I bought a book for my sister."], "for faqat narsadan keyin."),
      ],
      order: [order("Could you lend me your pen?"), order("My aunt sent us a big box."), order("He told the children a story.")],
      speaking: [
        speak("What did you give your friend for his or her birthday?", "Doʻstingizga tugʻilgan kunida nima sovgʻa qildingiz?", "I gave him / her … ."),
        speak("Who do you often send messages to?", "Kimga tez-tez xabar yuborasiz?", "I often send messages to my … ."),
        speak("What would you like to buy for your mother?", "Onangizga nima sotib olishni istardingiz?", "I'd like to buy her … ."),
      ],
    },
  }),

  // ── A2-35 Adjective + preposition
  "A2-35": lesson({
    intro: introOf("A2-35"),
    rules: rulesOf("A2-35"),
    examples: [
      group("at", "good at / bad at", [ex("She's [good at] maths.", "U matematikani yaxshi biladi."), ex("I'm [bad at] singing.", "Qoʻshiq aytishga noʻnoqman."), ex("He's very [good at] football.", "U futbolni juda yaxshi oʻynaydi.")]),
      group("in", "interested in / afraid of / proud of", [ex("I'm [interested in] history.", "Tarixga qiziqaman."), ex("My sister is [afraid of] dogs.", "Singlim itlardan qoʻrqadi."), ex("We're [proud of] you.", "Siz bilan faxrlanamiz.")]),
      group("other", "Boshqalari", [ex("Is she [angry with] her brother?", "U akasidan jahli chiqdimi?"), ex("This city is [different from] my town.", "Bu shahar mening shahrimdan farq qiladi."), ex("The room was [full of] people.", "Xona odamga toʻla edi.")]),
    ],
    quiz: [
      q("She's very good ___ maths.", "U matematikani juda yaxshi biladi.", ["at", "in", "on"], 0, "good at."),
      q("I'm interested ___ music.", "Musiqaga qiziqaman.", ["in", "on", "to"], 0, "interested in."),
      q("My brother is afraid ___ dogs.", "Akam itlardan qoʻrqadi.", ["of", "from", "at"], 0, "afraid of."),
      q("We are proud ___ our son.", "Oʻgʻlimiz bilan faxrlanamiz.", ["of", "with", "for"], 0, "proud of."),
      q("Is your town different ___ Tashkent?", "Shahringiz Toshkentdan farq qiladimi?", ["from", "of", "at"], 0, "different from."),
      q("The bus was full ___ people.", "Avtobus odamga toʻla edi.", ["of", "with", "in"], 0, "full of."),
      q("She's good at ___.", "U yaxshi raqs tushadi.", ["dancing", "dance", "to dance"], 0, "Predlogdan keyin -ing."),
      q("Qaysi gap toʻgʻri?", "Mendan jahlingiz chiqdimi?", ["Are you angry with me?", "Are you angry on me?", "Are you angry to me?"], 0, "angry with."),
    ],
    practice: {
      translate: [
        tr("U (ayol) oʻgʻlidan juda faxrlanadi.", "She is very proud of her son.", "She's very proud of her son."),
        tr("Ilonlardan qoʻrqasizmi?", "Are you afraid of snakes?"),
        tr("Men sizdan xafa emasman.", "I'm not angry with you.", "I am not angry with you.", "I'm not upset with you."),
        tr("Shisha suvga toʻla.", "The bottle is full of water."),
      ],
      fix: [
        fix("He is good in English.", "He is good at English.", "good at."),
        fix("I'm interested about films.", "I'm interested in films.", "interested in."),
        fix("She is afraid from the dark.", "She is afraid of the dark.", "afraid of."),
        fix("My life is different of yours.", "My life is different from yours.", "different from."),
      ],
      order: [order("Is your sister good at cooking?"), order("I'm tired of this weather."), order("The streets were full of tourists.")],
      speaking: [
        speak("What are you bad at?", "Qaysi ishga unchalik usta emassiz?", "I'm bad at … , but I'm good at … ."),
        speak("What are you afraid of?", "Nimadan qoʻrqasiz?", "I'm afraid of … ."),
        speak("Who are you proud of? Why?", "Kim bilan faxrlanasiz? Nega?", "I'm proud of my … because … ."),
      ],
    },
  }),

  // ── A2-36 Verb + preposition
  "A2-36": lesson({
    intro: introOf("A2-36"),
    rules: rulesOf("A2-36"),
    examples: [
      group("to", "listen to / talk to / belong to", [ex("I [listen to] music every day.", "Har kuni musiqa tinglayman."), ex("Can I [talk to] you?", "Siz bilan gaplashsam boʻladimi?"), ex("This bag [belongs to] me.", "Bu sumka meniki.")]),
      group("for", "wait for / look for / ask for", [ex("They're [waiting for] a taxi.", "Ular taksi kutyapti."), ex("I'm [looking for] a cheap hotel.", "Arzon mehmonxona qidiryapman."), ex("He [asked for] some water.", "U biroz suv soʻradi.")]),
      group("at", "look at / think about / depend on", [ex("[Look at] this photo!", "Bu suratga qarang!"), ex("I'm [thinking about] my exam.", "Imtihonim haqida oʻylayapman."), ex("It [depends on] the weather.", "Bu ob-havoga bogʻliq.")]),
      group("none", "Predlogsiz", [ex("[Phone] your grandmother tonight.", "Bugun kechqurun buvingizga qoʻngʻiroq qiling."), ex("I [phoned] my mother.", "Onamga qoʻngʻiroq qildim.")]),
    ],
    quiz: [
      q("I'm waiting ___ the bus.", "Avtobus kutyapman.", ["for", "to", "—"], 0, "wait for."),
      q("Listen ___ me, please.", "Iltimos, meni tinglang.", ["to", "at", "—"], 0, "listen to."),
      q("Look ___ this picture!", "Bu suratga qarang!", ["at", "to", "on"], 0, "look at."),
      q("Who does this bag belong ___?", "Bu sumka kimniki?", ["to", "for", "at"], 0, "belong to."),
      q("Call ___ tomorrow.", "Ertaga menga qoʻngʻiroq qiling.", ["me", "to me", "for me"], 0, "call — predlogsiz."),
      q("I'm thinking ___ my holiday.", "Taʼtilim haqida oʻylayapman.", ["about", "on", "to"], 0, "think about."),
      q("It depends ___ the price.", "Bu narxga bogʻliq.", ["on", "of", "from"], 0, "depend on."),
      q("Qaysi gap toʻgʻri?", "U kalitlarini qidiryapti.", ["She's looking for her keys.", "She's looking her keys.", "She's looking at her keys for."], 0, "Qidirmoq — look for."),
    ],
    practice: {
      translate: [
        tr("Biz poyezdni kutyapmiz.", "We are waiting for the train.", "We're waiting for the train."),
        tr("Men koʻpincha radio tinglayman.", "I often listen to the radio."),
        tr("Bu mashina akamga tegishli.", "This car belongs to my brother."),
        tr("Ofitsiantdan hisobni soʻradim.", "I asked the waiter for the bill.", "I asked the waiter for the check."),
      ],
      fix: [
        fix("Are you listening the teacher?", "Are you listening to the teacher?", "listen to."),
        fix("She is waiting her friend.", "She is waiting for her friend.", "wait for."),
        fix("I phoned to my aunt.", ["I phoned my aunt.", "I called my aunt."], "phone / call — to siz."),
        fix("Don't look to the sun.", "Don't look at the sun.", "look at."),
      ],
      order: [order("What are you thinking about?"), order("Can I speak to the manager?"), order("Our plans depend on the weather.")],
      speaking: [
        speak("What kind of music do you listen to?", "Qanday musiqa tinglaysiz?", "I listen to … ."),
        speak("Who do you talk to when you have a problem?", "Muammo boʻlsa, kim bilan gaplashasiz?", "I talk to my … ."),
        speak("What are you thinking about now?", "Hozir nima haqida oʻylayapsiz?", "I'm thinking about … ."),
      ],
    },
  }),

  // ── A2-37 Reflexive pronouns
  "A2-37": lesson({
    intro: introOf("A2-37"),
    rules: rulesOf("A2-37"),
    examples: [
      group("ref", "Harakat oʻziga qaytadi", [ex("I cut [myself].", "Oʻzimni kesib oldim."), ex("She looked at [herself] in the mirror.", "U oynada oʻziga qaradi."), ex("Don't cut [yourself]! The knife is sharp.", "Kesib olmang! Pichoq oʻtkir.")]),
      group("emph", "Oʻzim qildim", [ex("I made this cake [myself].", "Bu tortni oʻzim pishirdim."), ex("The children made the cake [themselves].", "Bolalar tortni oʻzlari tayyorlashdi."), ex("Do it [yourself]!", "Oʻzingiz qiling!")]),
      group("by", "by myself / Help yourself!", [ex("I live [by myself].", "Men yolgʻiz yashayman."), ex("Help [yourselves] to some fruit!", "Mevadan olinglar!"), ex("Help [yourself]!", "Oling, tortinmang!")]),
    ],
    quiz: [
      q("I cut ___ with a knife.", "Pichoq bilan oʻzimni kesib oldim.", ["myself", "me", "my"], 0, "I → myself."),
      q("She made this dress ___.", "Bu koʻylakni u oʻzi tikdi.", ["herself", "her", "hers"], 0, "she → herself."),
      q("The students cleaned the classroom ___.", "Talabalar sinfni oʻzlari tozalashdi.", ["themselves", "theirselves", "themself"], 0, "the students = they → themselves."),
      q("He lives by ___.", "U yolgʻiz yashaydi.", ["himself", "hisself", "him"], 0, "he → himself."),
      q("Enjoy ___! (koʻpchilikka)", "Maza qilinglar!", ["yourselves", "yourself", "you"], 0, "Koʻpchilikka — yourselves."),
      q("Be careful! Don't hurt ___.", "Ehtiyot boʻling! Oʻzingizga zarar yetkazmang.", ["yourself", "you", "your"], 0, "you (bitta) → yourself."),
      q("We cooked dinner ___.", "Kechki ovqatni oʻzimiz pishirdik.", ["ourselves", "ourself", "us"], 0, "we → ourselves."),
      q("Qaysi gap toʻgʻri?", "Ular bir-birini yaxshi koʻradi.", ["They love each other.", "They love themselves each other.", "They love theirselves."], 0, "Bir-birini — each other."),
    ],
    practice: {
      translate: [
        tr("Buni oʻzim pishirdim.", "I cooked it myself.", "I made it myself."),
        tr("Bayramda maza qildik.", "We enjoyed ourselves at the party.", "We enjoyed ourselves at the celebration."),
        tr("Buni oʻzingiz qildingizmi?", "Did you do it yourself?", "Did you make it yourself?"),
        tr("Ular bir-biriga yordam beradi.", "They help each other.", "They help one another."),
      ],
      fix: [
        fix("He hurt hisself.", "He hurt himself.", "he — himself."),
        fix("We painted the room ourself.", "We painted the room ourselves.", "we — ourselves."),
        fix("They taught theirselves to swim.", "They taught themselves to swim.", "they — themselves."),
        fix("I feel myself happy.", "I feel happy.", "feel bilan myself kerak emas."),
      ],
      order: [order("Did she make the cake herself?"), order("Please help yourself to tea."), order("My little son can dress himself.")],
      speaking: [
        speak("Do you cook for yourself?", "Oʻzingiz uchun ovqat pishirasizmi?", "Yes, I cook for myself. / No, my mother cooks."),
        speak("What did you make yourself?", "Nimani oʻzingiz yasadingiz?", "I made … myself."),
        speak("Do you like being by yourself?", "Yolgʻiz qolishni yoqtirasizmi?", "Yes, I like being by myself. / No, I don't."),
      ],
    },
  }),

  // ── A2-38 before, during, after, until
  "A2-38": lesson({
    intro: introOf("A2-38"),
    rules: rulesOf("A2-38"),
    examples: [
      group("ba", "before / after + ot", [ex("Wash your hands [before] lunch.", "Tushlikdan oldin qoʻlingizni yuving."), ex("Let's meet [after] work.", "Ishdan keyin uchrashaylik."), ex("I always read [before] bed.", "Yotishdan oldin doim kitob oʻqiyman.")]),
      group("dur", "during / while / for", [ex("It rained [during] the night.", "Kechasi yomgʻir yogʻdi."), ex("He called [while] I was cooking.", "Men ovqat pishirayotganimda u qoʻngʻiroq qildi."), ex("We played tennis [for] two hours.", "Ikki soat tennis oʻynadik.")]),
      group("ing", "before / after + -ing, until", [ex("[Before leaving], check the windows.", "Ketishdan oldin derazalarni tekshiring."), ex("[After finishing] work, she went home.", "Ishni tugatgach, u uyga ketdi."), ex("I worked [until] six.", "Oltigacha ishladim.")]),
    ],
    quiz: [
      q("Wash your hands ___ dinner.", "Kechki ovqatdan oldin qoʻlingizni yuving.", ["before", "during", "until"], 0, "…dan oldin — before."),
      q("My phone rang ___ the meeting.", "Yigʻilish paytida telefonim jiringladi.", ["during", "while", "for"], 0, "Ot (the meeting) bilan — during."),
      q("We played chess ___ two hours.", "Ikki soat shaxmat oʻynadik.", ["for", "during", "while"], 0, "Davomiylik — for."),
      q("She called ___ I was having a shower.", "Men dush qabul qilayotganimda u qoʻngʻiroq qildi.", ["while", "during", "for"], 0, "Gap bilan — while."),
      q("After ___ lunch, we went for a walk.", "Tushlikdan keyin sayrga chiqdik.", ["having", "to have", "have"], 0, "after + -ing."),
      q("I worked ___ six o'clock.", "Soat oltigacha ishladim.", ["until", "during", "while"], 0, "…gacha — until."),
      q("Before ___ to bed, I read a book.", "Yotishdan oldin kitob oʻqidim.", ["going", "to go", "go"], 0, "before + -ing."),
      q("Qaysi gap toʻgʻri?", "Dars paytida gapirmang.", ["Don't talk during the lesson.", "Don't talk while the lesson.", "Don't talk for the lesson."], 0, "Ot bilan — during."),
    ],
    practice: {
      translate: [
        tr("Men nonushtadan oldin yuguraman.", "I run before breakfast.", "I go running before breakfast."),
        tr("Darsdan keyin uchrashaylik.", "Let's meet after the lesson.", "Let's meet after class.", "Let's meet after the class."),
        tr("Konsert paytida telefoningizni oʻchiring.", "Turn off your phone during the concert.", "Switch off your phone during the concert."),
        tr("Men yarim tungacha oʻqidim.", "I read until midnight.", "I studied until midnight."),
      ],
      fix: [
        fix("Nobody spoke while the meal.", "Nobody spoke during the meal.", "Ot bilan — during."),
        fix("During I was cooking, the phone rang.", "While I was cooking, the phone rang.", "Gap bilan — while."),
        fix("After to eat, we washed the dishes.", ["After eating, we washed the dishes.", "After we ate, we washed the dishes."], "after + -ing yoki after + gap."),
        fix("We waited during two hours.", "We waited for two hours.", "Qancha vaqt — for."),
      ],
      order: [order("Don't use your phone during the exam."), order("We stayed at the beach until sunset."), order("Brush your teeth after eating sweets.")],
      speaking: [
        speak("What do you do before going to bed?", "Yotishdan oldin nima qilasiz?", "Before going to bed, I … ."),
        speak("What do you usually do after school or work?", "Odatda maktab yoki ishdan keyin nima qilasiz?", "After work, I … ."),
        speak("Do you sleep during long journeys?", "Uzoq safarlar paytida uxlaysizmi?", "Yes, I sleep during long journeys. / No, I read."),
      ],
    },
  }),

  // ── A2-39 Be able to (2026-12-08, learner-side audit)
  "A2-39": lesson({
    intro: introOf("A2-39"),
    rules: rulesOf("A2-39"),
    examples: [
      group("fut", "Kelajakda: will be able to", [ex("You'll [be able to] read this book in a month.", "Bir oydan keyin bu kitobni oʻqiy olasiz."), ex("I [won't be able to] meet you on Friday.", "Juma kuni siz bilan uchrasha olmayman."), ex("[Will] you [be able to] carry this box?", "Bu qutini koʻtara olasizmi?")]),
      group("past", "Oʻtmishda: was able to", [ex("The shop was busy, but I [was able to] buy everything.", "Doʻkon gavjum edi, lekin hammasini sotib ola oldim."), ex("They [weren't able to] open the door.", "Ular eshikni ocha olishmadi."), ex("[Were] you [able to] sleep on the plane?", "Samolyotda uxlay oldingizmi?")]),
      group("other", "Boshqa shakllar", [ex("I'd like to [be able to] cook plov.", "Palov pishira olishni xohlardim."), ex("You might [be able to] see the mountains from here.", "Bu yerdan togʻlarni koʻra olishingiz mumkin."), ex("She [hasn't been able to] visit her parents.", "U ota-onasining oldiga bora olmadi.")]),
    ],
    quiz: [
      q("I ___ come on Saturday. I'm working.", "Shanba kuni kela olmayman. Ishlayman.", ["won't be able to", "can't to", "won't can"], 0, "Kelajak: won't be able to."),
      q("Next year my son will be able ___ swim.", "Kelasi yil oʻgʻlim suza oladi.", ["to", "—", "for"], 0, "be able + to + feʼl."),
      q("The bus was full, but we ___ get on.", "Avtobus toʻla edi, lekin chiqib ola oldik.", ["were able to", "could", "can"], 0, "Bir martalik natija (uddaladik) — were able to; could — umumiy qobiliyat."),
      q("I'd love to ___ play the guitar.", "Gitara chala olishni juda xohlardim.", ["be able to", "can", "could"], 0, "to dan keyin can boʻlmaydi — be able to."),
      q("___ you be able to finish the report by Monday?", "Hisobotni dushanbagacha tugata olasizmi?", ["Will", "Can", "Are"], 0, "Kelajak savoli: Will you be able to…?"),
      q("I haven't ___ able to sleep well this week.", "Bu hafta yaxshi uxlay olmadim.", ["been", "be", "being"], 0, "Present Perfect: have been able to."),
      q("Qaysi gap toʻgʻri?", "Ertaga ishga kela olmayman.", ["I won't be able to come to work tomorrow.", "I won't can come to work tomorrow.", "I can't to come to work tomorrow."], 0, "will dan keyin — be able to."),
      q("As a child, Aziz ___ run very fast.", "Bolaligida Aziz juda tez yugura olardi.", ["could", "was able", "can be able"], 0, "Oʻtmishdagi umumiy qobiliyat — could."),
    ],
    practice: {
      translate: [
        tr("Ertaga sizga qoʻngʻiroq qila olmayman.", "I won't be able to call you tomorrow.", "I won't be able to phone you tomorrow."),
        tr("Bir yildan keyin inglizcha yaxshi gapira olasiz.", "You'll be able to speak English well in a year.", "In a year, you'll be able to speak English well."),
        tr("Biz poyezdga ulgura oldik.", "We were able to catch the train."),
        tr("Men hali u bilan gaplasha olmadim.", "I haven't been able to talk to him yet.", "I haven't been able to talk to her yet.", "I haven't been able to speak to him yet.", "I haven't been able to speak to her yet."),
      ],
      fix: [
        fix("I will can help you next week.", "I will be able to help you next week.", "will dan keyin can emas — be able to."),
        fix("She wants to can drive.", "She wants to be able to drive.", "to dan keyin — be able to."),
        fix("We haven't could find the keys.", "We haven't been able to find the keys.", "have dan keyin — been able to."),
        fix("Will you able to come?", "Will you be able to come?", "be tushib qolmaydi: will you be able to."),
      ],
      order: [order("I won't be able to see you tonight."), order("Were you able to find the hotel?"), order("We might be able to help you.")],
      speaking: [
        speak("What will you be able to do in English next year?", "Kelasi yil ingliz tilida nima qila olasiz?", "Next year I'll be able to … ."),
        speak("What would you like to be able to do?", "Nimani qila olishni xohlardingiz?", "I'd like to be able to … ."),
        speak("Were you able to do everything you planned last week?", "Oʻtgan hafta rejalashtirgan hamma ishni qila oldingizmi?", "Yes, I was able to … . / No, I wasn't able to … ."),
      ],
    },
  }),
};
