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
      group("when", "when / as soon as", [ex("I'll call you [when] I [get] home.", "Uyga yetganimda sizga qoʻngʻiroq qilaman."), ex("I'll phone you [as soon as] I [arrive].", "Yetib borishim bilanoq sizga qoʻngʻiroq qilaman."), ex("[When] she [comes], we'll start.", "U kelganda boshlaymiz.")]),
      group("until", "until / before / after", [ex("Wait here [until] I [come] back.", "Men qaytib kelgunimcha shu yerda kuting."), ex("[Before] you [go], close the window.", "Ketishdan oldin derazani yoping."), ex("[After] I [finish] work, I'll go to the gym.", "Ishni tugatgach, sport zaliga boraman.")]),
    ],
    quiz: [
      q("I'll call you when I ___ home.", "Uyga yetganimda qoʻngʻiroq qilaman.", ["get", "will get", "got"], 0, "when dan keyin Present Simple."),
      q("Wait here ___ I come back.", "Men qaytib kelgunimcha shu yerda kuting.", ["until", "as soon as", "before"], 0, "…gunicha — until."),
      q("As soon as she ___, we'll have dinner.", "U kelishi bilanoq kechki ovqatni yeymiz.", ["arrives", "will arrive", "arrive"], 0, "as soon as + Present Simple, she bilan -s."),
      q("___ you go to bed, brush your teeth.", "Yotishdan oldin tishingizni yuving.", ["Before", "After", "Until"], 0, "…dan oldin — before."),
      q("I'll go to the gym after I ___ work.", "Ishni tugatgach, sport zaliga boraman.", ["finish", "will finish", "finished"], 0, "after dan keyin Present Simple."),
      q("When I see Aziz, I ___ him.", "Azizni koʻrganimda unga aytaman.", ["'ll tell", "tell will", "told"], 0, "Natija qismida will."),
      q("We'll stay here ___ the rain stops.", "Yomgʻir toʻxtaguncha shu yerda qolamiz.", ["until", "when", "after"], 0, "…guncha — until."),
      q("Qaysi gap toʻgʻri?", "Yetib borishim bilanoq qoʻngʻiroq qilaman.", ["I'll phone you as soon as I arrive.", "I'll phone you as soon as I will arrive.", "I phone you as soon as I'll arrive."], 0, "as soon as dan keyin will yoʻq."),
    ],
    practice: {
      translate: [
        tr("Uyga yetganimda qoʻngʻiroq qilaman.", "I'll call you when I get home.", "When I get home, I'll call you.", "I'll phone you when I get home.", "When I get home, I'll phone you."),
        tr("Men qaytib kelgunimcha kuting.", "Wait until I come back.", "Wait here until I come back."),
        tr("Ketishdan oldin derazani yoping.", "Close the window before you go.", "Before you go, close the window.", "Close the window before you leave.", "Before you leave, close the window."),
        tr("U kelishi bilanoq boshlaymiz.", "We'll start as soon as she comes.", "As soon as she comes, we'll start.", "We'll start as soon as he comes.", "As soon as he comes, we'll start."),
      ],
      fix: [
        fix("I'll call you when I will get home.", "I'll call you when I get home.", "when dan keyin will yoʻq."),
        fix("Wait here until I will come back.", "Wait here until I come back.", "until dan keyin Present Simple."),
        fix("As soon as she arrive, we'll eat.", "As soon as she arrives, we'll eat.", "she bilan -s."),
        fix("Before you will go, close the door.", "Before you go, close the door.", "before dan keyin will yoʻq."),
      ],
      order: [order("I'll call you when I get home."), order("Wait here until I come back."), order("As soon as she arrives, we'll start.")],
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
        tr("Men ilgari Samarqandda yashar edim.", "I used to live in Samarkand."),
        tr("U ilgari koʻzoynak taqmas edi.", "She didn't use to wear glasses.", "He didn't use to wear glasses."),
        tr("Ilgari futbol oʻynarmidingiz?", "Did you use to play football?"),
        tr("Bu yerda ilgari doʻkon bor edi.", "There used to be a shop here."),
      ],
      fix: [
        fix("I use to live here.", "I used to live here.", "Tasdiqda — used to."),
        fix("Did you used to swim?", "Did you use to swim?", "did bilan — use to."),
        fix("She used to playing tennis.", "She used to play tennis.", "used to + sodda feʼl."),
        fix("He didn't used to like cats.", "He didn't use to like cats.", "didn't bilan — use to."),
      ],
      order: [order("I used to live in Samarkand."), order("Did you use to play football?"), order("There used to be a cinema here.")],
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
      group("who", "who — odam", [ex("That's the man [who] lives next door.", "Bu qoʻshnimizda yashaydigan odam."), ex("I have a friend [who] speaks French.", "Fransuzcha gapiradigan doʻstim bor."), ex("The woman [who] works here is very kind.", "Bu yerda ishlaydigan ayol juda mehribon.")]),
      group("which", "which / that — narsa", [ex("This is the phone [which] I bought yesterday.", "Bu men kecha olgan telefon."), ex("I like films [that] make me laugh.", "Meni kuldiradigan filmlarni yoqtiraman."), ex("Where is the book [that] was on the table?", "Stol ustidagi kitob qayerda?")]),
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
        tr("Fransuzcha gapiradigan doʻstim bor.", "I have a friend who speaks French.", "I've got a friend who speaks French.", "I have a friend that speaks French."),
        tr("Bu men oʻqigan maktab.", "This is the school where I studied."),
        tr("Kecha olgan telefonim qayerda?", "Where is the phone that I bought yesterday?", "Where is the phone which I bought yesterday?", "Where is the phone I bought yesterday?"),
        tr("Bu yerda ishlaydigan ayol mehribon.", "The woman who works here is kind.", "The woman that works here is kind."),
      ],
      fix: [
        fix("That's the man who he lives here.", "That's the man who lives here.", "who egani almashtiradi."),
        fix("I have a friend which plays football.", ["I have a friend who plays football.", "I have a friend that plays football."], "Odam — who."),
        fix("This is the city which I was born.", "This is the city where I was born.", "Joy — where."),
        fix("The book who is on the table is mine.", ["The book which is on the table is mine.", "The book that is on the table is mine."], "Narsa — which / that."),
      ],
      order: [order("That's the man who lives next door."), order("This is the school where I studied."), order("I like films that make me laugh.")],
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
      q("Can you give ___, please?", "Uni menga bera olasizmi?", ["it to me", "me it", "to me it"], 0, "it boʻlsa — give it to me."),
      q("She sent a letter ___ her friend.", "U doʻstiga xat yubordi.", ["to", "for", "at"], 0, "send … to."),
      q("I bought a toy ___ my son.", "Oʻgʻlimga oʻyinchoq oldim.", ["for", "to", "at"], 0, "buy … for."),
      q("Show ___ your new phone!", "Yangi telefoningizni menga koʻrsating!", ["me", "to me", "for me"], 0, "kimga + nimani: show me your phone."),
      q("Can you lend ___ some money?", "Menga biroz qarz bera olasizmi?", ["me", "to me", "I"], 0, "lend me + nimani."),
      q("Here are the keys. Give ___ your father.", "Mana kalitlar. Ularni otangizga bering.", ["them to", "to them", "them for"], 0, "them boʻlsa — give them to …"),
      q("Qaysi gap toʻgʻri?", "Men unga kitob berdim.", ["I gave him a book.", "I gave to him a book.", "I gave a book him."], 0, "gave + kimga + nimani."),
    ],
    practice: {
      translate: [
        tr("Malikaga kitob berdim.", "I gave Malika a book.", "I gave a book to Malika."),
        tr("Uni menga bering.", "Give it to me."),
        tr("Onamga gul oldim.", "I bought my mother some flowers.", "I bought some flowers for my mother.", "I bought flowers for my mother.", "I bought my mother flowers."),
        tr("Suratlaringizni menga koʻrsating.", "Show me your photos.", "Show your photos to me.", "Show me your pictures.", "Show your pictures to me."),
      ],
      fix: [
        fix("I gave to Malika the book.", ["I gave Malika the book.", "I gave the book to Malika."], "to faqat narsadan keyin."),
        fix("Give me it.", "Give it to me.", "it boʻlsa — it to me."),
        fix("She bought a present to me.", ["She bought a present for me.", "She bought me a present."], "buy bilan — for."),
        fix("He sent a letter his mother.", ["He sent his mother a letter.", "He sent a letter to his mother."], "Narsadan keyin — to."),
      ],
      order: [order("I gave Malika a book."), order("Give it to me, please."), order("She bought some flowers for her mother.")],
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
      group("other", "Boshqalari", [ex("Are you [angry with] me?", "Mendan jahlingiz chiqdimi?"), ex("This city is [different from] my town.", "Bu shahar mening shahrimdan farq qiladi."), ex("The room was [full of] people.", "Xona odamga toʻla edi.")]),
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
        tr("Men tarixga qiziqaman.", "I'm interested in history."),
        tr("U itlardan qoʻrqadi.", "She is afraid of dogs.", "He is afraid of dogs."),
        tr("U matematikani yaxshi biladi.", "She is good at maths.", "He is good at maths."),
        tr("Biz siz bilan faxrlanamiz.", "We are proud of you."),
      ],
      fix: [
        fix("I'm interested about films.", "I'm interested in films.", "interested in."),
        fix("She is good in English.", "She is good at English.", "good at."),
        fix("He is afraid from cats.", "He is afraid of cats.", "afraid of."),
        fix("I'm good at swim.", "I'm good at swimming.", "Predlogdan keyin -ing."),
      ],
      order: [order("She is good at maths."), order("I'm interested in history."), order("My sister is afraid of dogs.")],
      speaking: [
        speak("What are you good at?", "Nimani yaxshi qila olasiz?", "I'm good at … . I'm bad at … ."),
        speak("What are you afraid of?", "Nimadan qoʻrqasiz?", "I'm afraid of … ."),
        speak("What are you interested in?", "Nimaga qiziqasiz?", "I'm interested in … ."),
      ],
    },
  }),

  // ── A2-36 Verb + preposition
  "A2-36": lesson({
    intro: introOf("A2-36"),
    rules: rulesOf("A2-36"),
    examples: [
      group("to", "listen to / talk to / belong to", [ex("I [listen to] music every day.", "Har kuni musiqa tinglayman."), ex("Can I [talk to] you?", "Siz bilan gaplashsam boʻladimi?"), ex("This bag [belongs to] me.", "Bu sumka meniki.")]),
      group("for", "wait for / look for / ask for", [ex("I'm [waiting for] the bus.", "Avtobus kutyapman."), ex("She's [looking for] her keys.", "U kalitlarini qidiryapti."), ex("He [asked for] some water.", "U biroz suv soʻradi.")]),
      group("at", "look at / think about / depend on", [ex("[Look at] this photo!", "Bu suratga qarang!"), ex("I'm [thinking about] my exam.", "Imtihonim haqida oʻylayapman."), ex("It [depends on] the weather.", "Bu ob-havoga bogʻliq.")]),
      group("none", "Predlogsiz", [ex("[Call] me tomorrow.", "Ertaga menga qoʻngʻiroq qiling."), ex("I [phoned] my mother.", "Onamga qoʻngʻiroq qildim.")]),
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
        tr("Men musiqa tinglayapman.", "I'm listening to music."),
        tr("Sizni kutyapman.", "I'm waiting for you."),
        tr("Menga qarang.", "Look at me."),
        tr("Ertaga menga qoʻngʻiroq qiling.", "Call me tomorrow.", "Phone me tomorrow."),
      ],
      fix: [
        fix("I listen music every day.", "I listen to music every day.", "listen to."),
        fix("We're waiting the bus.", "We're waiting for the bus.", "wait for."),
        fix("Call to me later.", "Call me later.", "call — predlogsiz."),
        fix("This book belongs me.", "This book belongs to me.", "belong to."),
      ],
      order: [order("I'm waiting for the bus."), order("Listen to me, please."), order("It depends on the weather.")],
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
      group("ref", "Harakat oʻziga qaytadi", [ex("I cut [myself].", "Oʻzimni kesib oldim."), ex("She looked at [herself] in the mirror.", "U oynada oʻziga qaradi."), ex("Be careful! Don't hurt [yourself].", "Ehtiyot boʻling! Oʻzingizga zarar yetkazmang.")]),
      group("emph", "Oʻzim qildim", [ex("I made this cake [myself].", "Bu tortni oʻzim pishirdim."), ex("They built the house [themselves].", "Ular uyni oʻzlari qurishdi."), ex("Do it [yourself]!", "Oʻzingiz qiling!")]),
      group("by", "by myself / Help yourself!", [ex("I live [by myself].", "Men yolgʻiz yashayman."), ex("Enjoy [yourselves]!", "Maza qilinglar!"), ex("Help [yourself]!", "Oling, tortinmang!")]),
    ],
    quiz: [
      q("I cut ___ with a knife.", "Pichoq bilan oʻzimni kesib oldim.", ["myself", "me", "my"], 0, "I → myself."),
      q("She made this dress ___.", "Bu koʻylakni u oʻzi tikdi.", ["herself", "her", "hers"], 0, "she → herself."),
      q("They built the house ___.", "Ular uyni oʻzlari qurishdi.", ["themselves", "theirselves", "themself"], 0, "they → themselves."),
      q("He lives by ___.", "U yolgʻiz yashaydi.", ["himself", "hisself", "him"], 0, "he → himself."),
      q("Enjoy ___! (koʻpchilikka)", "Maza qilinglar!", ["yourselves", "yourself", "you"], 0, "Koʻpchilikka — yourselves."),
      q("Be careful! Don't hurt ___.", "Ehtiyot boʻling! Oʻzingizga zarar yetkazmang.", ["yourself", "you", "your"], 0, "you (bitta) → yourself."),
      q("We cooked dinner ___.", "Kechki ovqatni oʻzimiz pishirdik.", ["ourselves", "ourself", "us"], 0, "we → ourselves."),
      q("Qaysi gap toʻgʻri?", "Ular bir-birini yaxshi koʻradi.", ["They love each other.", "They love themselves each other.", "They love theirselves."], 0, "Bir-birini — each other."),
    ],
    practice: {
      translate: [
        tr("Men buni oʻzim qildim.", "I did it myself.", "I made it myself."),
        tr("U yolgʻiz yashaydi.", "She lives by herself.", "He lives by himself.", "She lives alone.", "He lives alone."),
        tr("Olinglar, tortinmanglar!", "Help yourselves!"),
        tr("U oynada oʻziga qaradi.", "She looked at herself in the mirror.", "He looked at himself in the mirror."),
      ],
      fix: [
        fix("He did it hisself.", "He did it himself.", "he → himself."),
        fix("They made it theirselves.", "They made it themselves.", "they → themselves."),
        fix("I hurt me.", "I hurt myself.", "Harakat oʻziga — myself."),
        fix("She lives by her.", "She lives by herself.", "by herself — yolgʻiz."),
      ],
      order: [order("I made this cake myself."), order("She looked at herself in the mirror."), order("Help yourselves!")],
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
      group("dur", "during / while / for", [ex("I fell asleep [during] the film.", "Film paytida uxlab qoldim."), ex("He called [while] I was cooking.", "Men ovqat pishirayotganimda u qoʻngʻiroq qildi."), ex("We played tennis [for] two hours.", "Ikki soat tennis oʻynadik.")]),
      group("ing", "before / after + -ing, until", [ex("[Before going] to bed, I read a book.", "Yotishdan oldin kitob oʻqidim."), ex("[After finishing] work, she went home.", "Ishni tugatgach, u uyga ketdi."), ex("I worked [until] six.", "Oltigacha ishladim.")]),
    ],
    quiz: [
      q("Wash your hands ___ dinner.", "Kechki ovqatdan oldin qoʻlingizni yuving.", ["before", "during", "until"], 0, "…dan oldin — before."),
      q("I fell asleep ___ the film.", "Film paytida uxlab qoldim.", ["during", "while", "for"], 0, "Ot bilan — during."),
      q("We played chess ___ two hours.", "Ikki soat shaxmat oʻynadik.", ["for", "during", "while"], 0, "Davomiylik — for."),
      q("She called ___ I was having a shower.", "Men dush qabul qilayotganimda u qoʻngʻiroq qildi.", ["while", "during", "for"], 0, "Gap bilan — while."),
      q("After ___ lunch, we went for a walk.", "Tushlikdan keyin sayrga chiqdik.", ["having", "to have", "have"], 0, "after + -ing."),
      q("I worked ___ six o'clock.", "Soat oltigacha ishladim.", ["until", "during", "while"], 0, "…gacha — until."),
      q("Before ___ to bed, I read a book.", "Yotishdan oldin kitob oʻqidim.", ["going", "to go", "go"], 0, "before + -ing."),
      q("Qaysi gap toʻgʻri?", "Dars paytida gapirmang.", ["Don't talk during the lesson.", "Don't talk while the lesson.", "Don't talk for the lesson."], 0, "Ot bilan — during."),
    ],
    practice: {
      translate: [
        tr("Ishdan keyin uchrashaylik.", "Let's meet after work."),
        tr("Film paytida uxlab qoldim.", "I fell asleep during the film."),
        tr("Ikki soat kutdik.", "We waited for two hours."),
        tr("Yotishdan oldin tishingizni yuving.", "Brush your teeth before bed.", "Brush your teeth before going to bed.", "Brush your teeth before you go to bed.", "Before going to bed, brush your teeth.", "Before you go to bed, brush your teeth."),
      ],
      fix: [
        fix("I slept during two hours.", "I slept for two hours.", "Davomiylik — for."),
        fix("During I was eating, he called.", "While I was eating, he called.", "Gap bilan — while."),
        fix("Before to go, close the window.", ["Before going, close the window.", "Before you go, close the window."], "before + -ing yoki gap."),
        fix("After eat, I washed the dishes.", "After eating, I washed the dishes.", "after + -ing."),
      ],
      order: [order("Let's meet after work."), order("I fell asleep during the film."), order("Before going to bed, I read a book.")],
      speaking: [
        speak("What do you do before going to bed?", "Yotishdan oldin nima qilasiz?", "Before going to bed, I … ."),
        speak("What do you usually do after school or work?", "Odatda maktab yoki ishdan keyin nima qilasiz?", "After work, I … ."),
        speak("Do you sleep during long journeys?", "Uzoq safarlar paytida uxlaysizmi?", "Yes, I sleep during long journeys. / No, I read."),
      ],
    },
  }),
};
