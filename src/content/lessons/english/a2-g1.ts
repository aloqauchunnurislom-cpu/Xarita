import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { introOf, rulesOf } from "./rules/index.ts";

/**
 * A2 stations 01–10: examples, test and practice (plan docs/reja.md §4 T1, 2026-12-01). Rules and intro come from
 * ./rules/a2-1.ts. Every sentence uses only A1 and the A2 stations up to its own (docs/daraja-mezoni.md: A2 — up to
 * 10 words); wrong options are the real mistakes of Uzbek learners (plan §2.3, §2.5). Test types follow the
 * coursebooks' tests (choose the form, question words, a question for the answer); the items are our own.
 */
export const a2g1: Record<string, StationLesson> = {
  // ── A2-01 Present Simple vs Present Continuous
  "A2-01": lesson({
    intro: introOf("A2-01"),
    rules: rulesOf("A2-01"),
    examples: [
      group("simple", "Odatda (Present Simple)", [ex("She [works] in a hospital.", "U kasalxonada ishlaydi."), ex("We [go] to the gym on Mondays.", "Dushanba kunlari sport zaliga boramiz."), ex("My father [doesn't drink] coffee.", "Otam qahva ichmaydi.")]),
      group("now", "Hozir (Present Continuous)", [ex("She['s working] at home today.", "U bugun uyda ishlayapti."), ex("Look! It['s snowing].", "Qarang! Qor yogʻyapti."), ex("What [are] you [reading] now?", "Hozir nima oʻqiyapsiz?")]),
      group("both", "Ikkalasi bir gapda", [ex("I usually [walk], but today I['m taking] a taxi.", "Odatda piyoda yuraman, bugun esa taksida ketyapman."), ex("He [speaks] Russian, but now he['s speaking] English.", "U ruscha gapiradi, lekin hozir inglizcha gapiryapti.")]),
      group("state", "Holat feʼllari", [ex("I [know] his sister.", "Men uning singlisini taniyman."), ex("Do you [understand] me?", "Meni tushunyapsizmi?"), ex("She [wants] a new car.", "U yangi mashina xohlaydi."), ex("I [need] your help now.", "Hozir yordamingiz kerak.")]),
    ],
    quiz: [
      q("Look! The baby ___.", "Qarang! Chaqaloq yigʻlayapti.", ["cries", "is crying", "cry"], 1, "Look! — hozir boʻlayotgan ish: is crying."),
      q("My brother ___ in a bank.", "Akam bankda ishlaydi (doimiy ishi).", ["works", "is working", "work"], 0, "Doimiy holat: Present Simple, he bilan -s."),
      q("I ___ you. Please say it again.", "Sizni tushunmayapman. Yana bir bor ayting.", ["am not understanding", "don't understand", "not understand"], 1, "understand — holat feʼli, -ing olmaydi."),
      q("What ___ now?", "Hozir nima qilyapsiz?", ["do you do", "are you doing", "you are doing"], 1, "now — Present Continuous: are you doing."),
      q("We usually ___ tea, but today we're drinking coffee.", "Odatda choy ichamiz, bugun esa qahva ichyapmiz.", ["drink", "are drinking", "drinks"], 0, "usually — odat: Present Simple."),
      q("___ she speak French?", "U fransuzcha gapiradimi?", ["Is", "Does", "Do"], 1, "Oddiy feʼl, she: Does."),
      q("This week I ___ at my aunt's house.", "Bu hafta xolamnikida turyapman.", ["stay", "am staying", "stays"], 1, "this week — vaqtinchalik: am staying."),
      q("Qaysi gap toʻgʻri?", "Men javobni bilaman.", ["I know the answer.", "I'm knowing the answer.", "I am know the answer."], 0, "know — holat feʼli: I know."),
    ],
    practice: {
      translate: [
        tr("Akam hozir uxlayapti, u kechasi ishlaydi.", "My brother is sleeping now. He works at night.", "My brother is sleeping now because he works at night."),
        tr("Odatda men ovqat pishiraman, bugun esa onam pishiryapti.", "I usually cook, but today my mother is cooking.", "I usually cook, but today my mum is cooking."),
        tr("Men bu soʻzni bilmayman.", "I don't know this word."),
        tr("Qarang! Avtobus kelyapti.", "Look! The bus is coming."),
      ],
      fix: [
        fix("I am liking this song.", "I like this song.", "like — holat feʼli, -ing olmaydi."),
        fix("Listen! Somebody knocks at the door.", "Listen! Somebody is knocking at the door.", "Listen! — hozir: is knocking."),
        fix("Every morning I am running in the park.", "Every morning I run in the park.", "every morning — odat: Present Simple."),
        fix("Why do you laugh now?", "Why are you laughing now?", "now — Present Continuous."),
      ],
      order: [order("The train always leaves on time."), order("We are staying in a hotel this week."), order("Does your cousin still live in Moscow?")],
      speaking: [
        speak("What do you usually do on Sundays?", "Yakshanba kunlari odatda nima qilasiz?", "I usually … . Today I'm … ."),
        speak("What are you doing at the moment?", "Hozir nima qilyapsiz?", "I'm … ."),
        speak("What does your mother do?", "Onangiz nima ish qiladi?", "She's a … . She works in … ."),
      ],
    },
  }),

  // ── A2-02 Subject / object questions, whose
  "A2-02": lesson({
    intro: introOf("A2-02"),
    rules: rulesOf("A2-02"),
    examples: [
      group("subj", "Kim? Nima? (ega)", [ex("[Who lives] next door?", "Qoʻshnida kim yashaydi?"), ex("[What happened]?", "Nima boʻldi?"), ex("[Who broke] the window?", "Derazani kim sindirdi?")]),
      group("obj", "Kimni? Nimani?", [ex("[Who did] you see yesterday?", "Kecha kimni koʻrdingiz?"), ex("[What does] she want?", "U nima xohlaydi?"), ex("[Who do] you live with?", "Kim bilan yashaysiz?")]),
      group("whose", "Whose? / Who's?", [ex("[Whose] car is this?", "Bu kimning mashinasi?"), ex("[Whose] are these shoes?", "Bu tuflilar kimniki?"), ex("[Who's] your teacher?", "Oʻqituvchingiz kim?")]),
      group("wq", "What / Which / How + …", [ex("[What time] is it?", "Soat necha?"), ex("[Which] bag is yours?", "Qaysi sumka sizniki?"), ex("[How often] do you swim?", "Qanchalik tez-tez suzasiz?"), ex("[How far] is the station?", "Vokzal qancha uzoqlikda?")]),
    ],
    quiz: [
      q("___ called you last night? — Aziz did.", "Kecha sizga kim qoʻngʻiroq qildi?", ["Who", "Who did", "Whose"], 0, "Ega haqida savol: Who called (did yoʻq)."),
      q("Who ___ yesterday? — I saw Malika.", "Kecha kimni koʻrdingiz?", ["you saw", "did you see", "saw you"], 1, "Toʻldiruvchi haqida savol: did you see."),
      q("___ bag is this? — It's mine.", "Bu kimning sumkasi?", ["Who's", "Whose", "Who"], 1, "Kimning? — Whose."),
      q("___ that man? — He's my uncle.", "Anavi odam kim?", ["Whose", "Who's", "Who does"], 1, "Kim? — who is, qisqa shaklda."),
      q("What ___? — I fell down.", "Nima boʻldi?", ["happened", "did happen", "does happen"], 0, "What — ega: What happened?"),
      q("___ do you go to the gym? — Three times a week.", "Sport zaliga qanchalik tez-tez borasiz?", ["How often", "How long", "How much"], 0, "Necha marta? — How often."),
      q("Who ___ in this house? — My grandparents.", "Bu uyda kim yashaydi?", ["does live", "lives", "live"], 1, "Ega haqida: Who lives (he kabi -s)."),
      q("What ___ she want? — A new phone.", "U nima xohlaydi?", ["do", "does", "is"], 1, "Toʻldiruvchi haqida, she: does."),
    ],
    practice: {
      translate: [
        tr("Kimning ukasi Londonda yashaydi?", "Whose brother lives in London?"),
        tr("Sizga bu sovgʻani kim berdi?", "Who gave you this present?", "Who gave you this gift?"),
        tr("Siz kimga qoʻngʻiroq qildingiz?", "Who did you call?", "Who did you phone?"),
        tr("Darsda nima boʻldi?", "What happened in the lesson?", "What happened in class?"),
      ],
      fix: [
        fix("Who did tell you?", "Who told you?", "Ega haqida savolda did yoʻq."),
        fix("What did happen yesterday?", "What happened yesterday?", "What — ega: What happened?"),
        fix("Who you visited last week?", "Who did you visit last week?", "Toʻldiruvchi haqida savol: did you visit."),
        fix("Who's coat is on the chair?", "Whose coat is on the chair?", "Kimning? — Whose (who's = who is)."),
      ],
      order: [order("Who wrote this letter?"), order("Which bus goes to the airport?"), order("Who did Malika meet at the station?")],
      speaking: [
        speak("Who do you live with?", "Kim bilan yashaysiz?", "I live with my … ."),
        speak("Who cooks in your family?", "Oilangizda kim ovqat pishiradi?", "My mother cooks. / I cook."),
        speak("How often do you read books?", "Qanchalik tez-tez kitob oʻqiysiz?", "I read … every … ."),
      ],
    },
  }),

  // ── A2-03 Past Continuous
  "A2-03": lesson({
    intro: introOf("A2-03"),
    rules: rulesOf("A2-03"),
    examples: [
      group("pos", "Tasdiq", [ex("At nine I [was reading] a book.", "Soat toʻqqizda kitob oʻqiyotgan edim."), ex("They [were playing] football in the park.", "Ular bogʻda futbol oʻynayotgan edi."), ex("It [was raining] all day.", "Kun boʻyi yomgʻir yogʻayotgan edi.")]),
      group("neg", "Inkor va savol", [ex("I [wasn't sleeping].", "Uxlayotganim yoʻq edi."), ex("[Were] you [working] at six?", "Soat oltida ishlayotgan edingizmi?"), ex("What [were] you [doing] at ten?", "Soat oʻnda nima qilayotgan edingiz?")]),
      group("scene", "Manzara", [ex("The sun [was shining].", "Quyosh charaqlab turardi."), ex("Birds [were singing] in the trees.", "Daraxtlarda qushlar sayrayotgan edi."), ex("People [were walking] in the street.", "Koʻchada odamlar yurgan edi.")]),
    ],
    quiz: [
      q("At midnight I ___ a film.", "Yarim tunda film koʻrayotgan edim.", ["watched", "was watching", "were watching"], 1, "Oʻtmishdagi lahza: was watching."),
      q("They ___ dinner at seven.", "Ular soat yettida kechki ovqat qilayotgan edi.", ["was having", "were having", "are having"], 1, "they bilan were."),
      q("What ___ at ten last night?", "Kecha soat oʻnda nima qilayotgan edingiz?", ["were you doing", "did you doing", "was you doing"], 0, "Savol: were you doing."),
      q("I ___ sleeping. I was reading.", "Uxlayotganim yoʻq edi. Kitob oʻqiyotgan edim.", ["didn't", "wasn't", "weren't"], 1, "I bilan wasn't."),
      q("It ___ heavily at six o'clock.", "Soat oltida kuchli yomgʻir yogʻayotgan edi.", ["was raining", "raining", "were raining"], 0, "it bilan was raining."),
      q("___ you working at five? — Yes, I was.", "Soat beshda ishlayotgan edingizmi?", ["Did", "Were", "Was"], 1, "you bilan Were."),
      q("We ___ in the park at three.", "Soat uchda bogʻda sayr qilayotgan edik.", ["was walking", "were walking", "are walking"], 1, "we bilan were walking."),
      q("Qaysi gap toʻgʻri?", "U kitob oʻqiyotgan edi.", ["She was reading a book.", "She reading a book.", "She were reading a book."], 0, "was + -ing; was tushib qolmaydi."),
    ],
    practice: {
      translate: [
        tr("Soat toʻqqizda xat yozayotgan edim.", "I was writing a letter at nine.", "At nine I was writing a letter.", "I was writing a letter at nine o'clock."),
        tr("Bolalar bogʻda oʻynayotgan edi.", "The children were playing in the garden."),
        tr("U (ayol) nima kiyib olgan edi?", "What was she wearing?"),
        tr("Shamol esayotgan edi.", "The wind was blowing."),
      ],
      fix: [
        fix("We was waiting for the bus.", "We were waiting for the bus.", "we bilan were."),
        fix("He were driving too fast.", "He was driving too fast.", "he bilan was."),
        fix("I was cook dinner at six.", "I was cooking dinner at six.", "was + feʼl + -ing."),
        fix("Was they talking about me?", "Were they talking about me?", "they bilan Were."),
      ],
      order: [order("My father was reading the newspaper."), order("Were you sleeping at midnight?"), order("The children weren't doing their homework.")],
      speaking: [
        speak("What were you doing at eight o'clock yesterday evening?", "Kecha kechqurun soat sakkizda nima qilayotgan edingiz?", "I was … ."),
        speak("What were you doing this time yesterday?", "Kecha shu paytda nima qilayotgan edingiz?", "I was … at … ."),
        speak("Was it raining yesterday morning?", "Kecha ertalab yomgʻir yogʻayotganmidi?", "Yes, it was. / No, it wasn't. The sun was shining."),
      ],
    },
  }),

  // ── A2-04 Past Simple vs Past Continuous
  "A2-04": lesson({
    intro: introOf("A2-04"),
    rules: rulesOf("A2-04"),
    examples: [
      group("when", "Uzun harakat + qisqa voqea", [ex("I [was cooking] when the phone [rang].", "Ovqat pishirayotgan edim, telefon jiringladi."), ex("We [were walking] home when we [saw] Aziz.", "Uyga ketayotgan edik, Azizni koʻrib qoldik."), ex("She [was sleeping] when I [came] in.", "Men kirganimda u uxlayotgan edi.")]),
      group("while", "while", [ex("[While] I was reading, my sister was cooking.", "Men oʻqiyotganimda singlim ovqat pishirayotgan edi."), ex("He called [while] I was having a shower.", "Dush qabul qilayotganimda u qoʻngʻiroq qildi."), ex("[While] we were waiting, it got dark.", "Biz kutayotganimizda qorongʻi tushdi.")]),
      group("seq", "Ketma-ket voqealar", [ex("I [got up], [had] a shower and [left].", "Turdim, dush qabul qildim va chiqib ketdim."), ex("She [opened] the door and [saw] a cat.", "U eshikni ochdi va mushukni koʻrdi.")]),
    ],
    quiz: [
      q("I ___ a shower when the phone rang.", "Dush qabul qilayotgan edim, telefon jiringladi.", ["had", "was having", "were having"], 1, "Uzun harakat: was having."),
      q("When I ___ home, my mother was cooking.", "Uyga kelganimda onam ovqat pishirayotgan edi.", ["arrived", "was arriving", "arrive"], 0, "Qisqa voqea: Past Simple."),
      q("He fell ___ he was running.", "U yugurayotganda yiqildi.", ["while", "during", "for"], 0, "Gap (ega + feʼl) bilan while."),
      q("We were watching TV when the lights ___ off.", "Televizor koʻrayotgan edik, chiroq oʻchib qoldi.", ["were going", "went", "go"], 1, "Qisqa voqea: went."),
      q("What were you doing when I ___?", "Men qoʻngʻiroq qilganimda nima qilayotgan edingiz?", ["called", "was calling", "call"], 0, "when + qisqa voqea: called."),
      q("She got up, ___ breakfast and went to work.", "U turdi, nonushta qildi va ishga ketdi.", ["had", "was having", "has"], 0, "Ketma-ket voqealar: Past Simple."),
      q("I saw Aziz while I ___ to school.", "Maktabga ketayotganimda Azizni koʻrdim.", ["walked", "was walking", "am walking"], 1, "while + uzun harakat: was walking."),
      q("Qaysi gap toʻgʻri?", "Ular uxlayotgan edi, biz keldik.", ["They were sleeping when we came.", "They slept when we were coming.", "They were sleeping when we were come."], 0, "Uzun — Past Continuous, qisqa — Past Simple."),
    ],
    practice: {
      translate: [
        tr("Ovqatlanayotganimizda mehmonlar keldi.", "The guests arrived while we were eating.", "While we were eating, the guests arrived.", "We were eating when the guests arrived.", "The guests came while we were eating.", "While we were eating, the guests came."),
        tr("U (erkak) yugurayotganda telefonini tushirib yubordi.", "He dropped his phone while he was running.", "He dropped his phone when he was running.", "While he was running, he dropped his phone."),
        tr("Men uxlayotganimda Aziz qoʻngʻiroq qildi.", "Aziz called while I was sleeping.", "Aziz called when I was sleeping.", "While I was sleeping, Aziz called.", "When I was sleeping, Aziz called."),
        tr("U (ayol) ovqat pishirayotgan edi, men esa idish yuvayotgan edim.", "She was cooking, and I was washing the dishes.", "While she was cooking, I was washing the dishes."),
      ],
      fix: [
        fix("When I watched TV, the phone was ringing.", ["When I was watching TV, the phone rang.", "While I was watching TV, the phone rang."], "Uzoq ish — was watching, qisqa ish — rang."),
        fix("While I cooked dinner, I cut my finger.", "While I was cooking dinner, I cut my finger.", "while dan keyin uzoq ish: was cooking."),
        fix("When the teacher came in, we talked.", "When the teacher came in, we were talking.", "Oʻqituvchi kirganda gaplashib turgan edik: were talking."),
        fix("It was raining when we were arriving.", "It was raining when we arrived.", "Kelish — qisqa ish: arrived."),
      ],
      order: [order("The phone rang while I was driving."), order("I was crossing the road when I saw her."), order("Malika was reading when the guests came.")],
      speaking: [
        speak("What were you doing when your phone rang last time?", "Oxirgi marta telefoningiz jiringlaganda nima qilayotgan edingiz?", "I was … when my phone rang."),
        speak("What did you see while you were walking home yesterday?", "Kecha uyga ketayotganingizda nimani koʻrdingiz?", "While I was walking home, I saw … ."),
        speak("What were you doing when you met your best friend?", "Eng yaqin doʻstingiz bilan tanishganingizda nima qilayotgan edingiz?", "I was … when I met him / her."),
      ],
    },
  }),

  // ── A2-05 Sequencing words
  "A2-05": lesson({
    intro: introOf("A2-05"),
    rules: rulesOf("A2-05"),
    examples: [
      group("story", "Hikoya", [ex("[First], I got up at seven.", "Avval soat yettida turdim."), ex("[Then] I had breakfast.", "Keyin nonushta qildim."), ex("[After that], I took a bus to work.", "Undan soʻng ishga avtobusda bordim."), ex("[Finally], I came home at six.", "Oxirida oltida uyga keldim.")]),
      group("recipe", "Retsept", [ex("[First], wash the rice.", "Avval guruchni yuving."), ex("[Next], cut the carrots.", "Keyin sabzini toʻgʻrang."), ex("[Then] put the meat in the pot.", "Soʻng goʻshtni qozonga soling."), ex("[Finally], cook it for an hour.", "Oxirida bir soat pishiring.")]),
    ],
    quiz: [
      q("___, I opened the door. Then I went in.", "Avval eshikni ochdim. Keyin ichkariga kirdim.", ["First", "Finally", "After"], 0, "Boshida — First."),
      q("I had lunch. ___ I went back to work.", "Tushlik qildim. Keyin ishga qaytdim.", ["Then", "First", "Before"], 0, "Keyin — Then."),
      q("We waited for two hours. ___, the bus came.", "Ikki soat kutdik. Nihoyat avtobus keldi.", ["Finally", "First", "Next"], 0, "Oxirida, nihoyat — Finally."),
      q("First, wash your hands. ___, cut the bread.", "Avval qoʻlingizni yuving. Keyin nonni kesing.", ["Next", "Finally", "Last"], 0, "Ikkinchi qadam — Next."),
      q("___ that, we watched a film.", "Undan soʻng film koʻrdik.", ["After", "Then", "Next"], 0, "Undan soʻng — After that."),
      q("Hikoya qaysi gap bilan boshlanadi?", "Hikoyaning birinchi gapi", ["First, I got up.", "Finally, I got up.", "After that, I got up."], 0, "Hikoya boshida — First."),
      q("Then I ___ to the shop.", "Keyin doʻkonga bordim.", ["went", "go", "was go"], 0, "Hikoya oʻtmishda: went."),
      q("Qaysi gap toʻgʻri?", "Undan keyin uyga keldim.", ["After that, I came home.", "After, I came home that.", "That after, I came home."], 0, "After that — gap boshida."),
    ],
    practice: {
      translate: [
        tr("Avval chipta sotib oldik, keyin poyezdga chiqdik.", "First, we bought tickets. Then we got on the train.", "First, we bought the tickets. Then we got on the train."),
        tr("Shundan soʻng biz parkka bordik.", "After that, we went to the park."),
        tr("Nihoyat, men uyga yetib keldim.", "Finally, I arrived home.", "Finally, I got home."),
        tr("Keyin suv qoʻshing.", "Then add water.", "Then add the water.", "Next, add water.", "Next, add the water."),
      ],
      fix: [
        fix("At first, cut the onions.", "First, cut the onions.", "Tartib: First, … (at first — «boshida» degani)."),
        fix("After, we had dinner.", ["After that, we had dinner.", "Then we had dinner."], "Yolgʻiz after emas: after that."),
        fix("Final, we arrived in Khiva.", "Finally, we arrived in Khiva.", "Oxirida — Finally."),
        fix("Before, I made tea. Then I sat down.", "First, I made tea. Then I sat down.", "Birinchi ish — First."),
      ],
      order: [order("Then we took a taxi to the hotel."), order("After that, she called her mother."), order("Finally, the guests went home.")],
      speaking: [
        speak("What did you do yesterday? Use first, then, after that, finally.", "Kecha nima qildingiz? first, then, after that, finally bilan ayting.", "First, I … . Then I … . After that, … . Finally, … ."),
        speak("How do you make tea?", "Choyni qanday damlaysiz?", "First, boil the water. Then put the tea in the pot. After that, … ."),
        speak("What do you do in the morning?", "Ertalab nima qilasiz?", "First, I get up. Then I … . After that, … ."),
      ],
    },
  }),

  // ── A2-06 a few / a little
  "A2-06": lesson({
    intro: introOf("A2-06"),
    rules: rulesOf("A2-06"),
    examples: [
      group("few", "a few + sanaladigan", [ex("I've got [a few] friends here.", "Bu yerda bir nechta doʻstim bor."), ex("I bought [a few] postcards.", "Bir nechta otkritka sotib oldim."), ex("There are [a few] apples in the bag.", "Sumkada bir nechta olma bor.")]),
      group("little", "a little + sanalmaydigan", [ex("Can I have [a little] milk?", "Biroz sut bera olasizmi?"), ex("She knows [a little] French.", "U biroz fransuzcha biladi."), ex("We have [a little] time.", "Bir oz vaqtimiz bor.")]),
      group("neg", "few / little — deyarli yoʻq", [ex("There were [few] people at the party.", "Ziyofatda odam deyarli yoʻq edi."), ex("There is [little] water in the bottle.", "Shishada suv deyarli yoʻq.")]),
    ],
    quiz: [
      q("There are ___ eggs in the fridge.", "Muzlatgichda bir nechta tuxum bor.", ["a few", "a little", "much"], 0, "eggs — sanaladigan: a few."),
      q("Put ___ salt in the soup.", "Shoʻrvaga ozgina tuz soling.", ["a few", "a little", "many"], 1, "salt — sanalmaydi: a little."),
      q("I speak ___ English.", "Men biroz inglizcha gapiraman.", ["a few", "a little", "few"], 1, "English — sanalmaydigan: a little."),
      q("Wait ___ minutes, please.", "Bir necha daqiqa kuting.", ["a little", "a few", "much"], 1, "minutes — sanaladigan: a few."),
      q("He is sad. He has ___ friends.", "U xafa. Uning doʻsti deyarli yoʻq.", ["a few", "few", "a little"], 1, "Deyarli yoʻq — few (a siz)."),
      q("How ___ luggage have you got?", "Qancha yukingiz bor?", ["many", "much", "few"], 1, "luggage — sanalmaydi: how much."),
      q("There isn't ___ traffic on Sundays.", "Yakshanba kunlari tirbandlik koʻp boʻlmaydi.", ["many", "much", "a few"], 1, "traffic — sanalmaydi, inkor gap: much."),
      q("Qaysi gap toʻgʻri?", "Bir oz suv bor.", ["There is a little water.", "There is a few water.", "There are a little water."], 0, "water — a little, is."),
    ],
    practice: {
      translate: [
        tr("Menda bir oz pul bor.", "I have got a little money.", "I have a little money."),
        tr("Parkda bir nechta bola oʻynayapti.", "A few children are playing in the park.", "There are a few children playing in the park."),
        tr("Bu koʻchada doʻkonlar kam.", "There are few shops in this street.", "There are few shops on this street."),
        tr("Choyga ozgina asal qoʻshing.", "Put a little honey in the tea.", "Add a little honey to the tea.", "Put a little honey in your tea."),
      ],
      fix: [
        fix("Can you give me a few salt?", "Can you give me a little salt?", "salt — sanalmaydi: a little."),
        fix("There are a little chairs in the room.", "There are a few chairs in the room.", "chairs — sanaladi: a few."),
        fix("We stayed there a few day.", "We stayed there a few days.", "a few dan keyin koʻplik: days."),
        fix("She speaks a few Spanish.", "She speaks a little Spanish.", "Til — sanalmaydi: a little."),
      ],
      order: [order("I need a few more minutes."), order("There is a little cheese on the plate."), order("He knows a few words in Chinese.")],
      speaking: [
        speak("How many languages do you speak?", "Nechta tilda gapirasiz?", "I speak Uzbek, … and a little English."),
        speak("Have you got many friends at school?", "Maktabda doʻstlaringiz koʻpmi?", "I've got a lot of friends. / I've got a few friends."),
        speak("How much free time do you have on Mondays?", "Dushanba kunlari boʻsh vaqtingiz qancha?", "I have a little free time. / I don't have much free time."),
      ],
    },
  }),

  // ── A2-07 something / anybody / nobody
  "A2-07": lesson({
    intro: introOf("A2-07"),
    rules: rulesOf("A2-07"),
    examples: [
      group("some", "some-", [ex("[Somebody] is at the door.", "Eshik oldida kimdir bor."), ex("I want [something] to drink.", "Biror narsa ichgim kelyapti."), ex("Let's go [somewhere] nice.", "Biror yaxshi joyga boraylik.")]),
      group("any", "any-", [ex("Is there [anybody] here?", "Bu yerda biror kishi bormi?"), ex("She didn't eat [anything].", "U hech narsa yemadi."), ex("Did you go [anywhere] last weekend?", "Oʻtgan dam olish kunlari biror joyga bordingizmi?")]),
      group("no", "no- / every-", [ex("[Nobody] called.", "Hech kim qoʻngʻiroq qilmadi."), ex("There is [nothing] in the fridge.", "Muzlatgichda hech narsa yoʻq."), ex("[Everybody] knows Aziz.", "Hamma Azizni taniydi."), ex("I looked [everywhere].", "Hamma joyni qidirdim.")]),
    ],
    quiz: [
      q("There is ___ at the door.", "Eshik oldida kimdir bor.", ["somebody", "anybody", "nobody"], 0, "Tasdiq gap: somebody."),
      q("I didn't see ___.", "Hech kimni koʻrmadim.", ["somebody", "anybody", "nobody"], 1, "Inkor gap (didn't): anybody."),
      q("I'm bored. I want ___ to read.", "Zerikdim. Oʻqishga biror narsa xohlayman.", ["something", "anything", "nothing"], 0, "Tasdiq gap: something."),
      q("___ came to the party. It was terrible.", "Ziyofatga hech kim kelmadi. Dahshat edi.", ["Nobody", "Anybody", "Somebody"], 0, "Feʼl tasdiqda, maʼno inkor: Nobody."),
      q("Did you see ___ at the station?", "Vokzalda biror kishini koʻrdingizmi?", ["anybody", "nobody", "everybody"], 0, "Savolda «biror kishi» — anybody."),
      q("___ is here. We can start.", "Hamma shu yerda. Boshlashimiz mumkin.", ["Everybody", "Anybody", "Nobody"], 0, "Hamma — everybody."),
      q("Everybody ___ happy.", "Hamma xursand.", ["is", "are", "am"], 0, "everybody — birlik: is."),
      q("Qaysi gap toʻgʻri?", "Men hech narsa olmadim.", ["I didn't buy anything.", "I didn't buy nothing.", "I didn't buy something."], 0, "Bitta inkor: didn't + anything."),
    ],
    practice: {
      translate: [
        tr("Men hech narsa demadim.", "I didn't say anything.", "I said nothing."),
        tr("Kimdir kalitlarimni oldi.", "Somebody took my keys.", "Someone took my keys."),
        tr("Hamma yangi oʻqituvchini yoqtiradi.", "Everybody likes the new teacher.", "Everyone likes the new teacher."),
        tr("Bugun biror joyga borasizmi?", "Are you going anywhere today?", "Are you going somewhere today?"),
      ],
      fix: [
        fix("I don't know nobody here.", ["I don't know anybody here.", "I don't know anyone here.", "I know nobody here."], "Bitta inkor: don't + anybody."),
        fix("Everybody are tired.", "Everybody is tired.", "everybody — birlik: is."),
        fix("Anybody called you.", ["Somebody called you.", "Someone called you."], "Tasdiq gapda — somebody."),
        fix("Let's go to anywhere warm.", "Let's go somewhere warm.", "Tasdiq gapda — somewhere (to siz)."),
      ],
      order: [order("Does anybody have a pen?"), order("There is nobody in the classroom."), order("Everything in this shop is cheap.")],
      speaking: [
        speak("Did you buy anything yesterday?", "Kecha biror narsa sotib oldingizmi?", "Yes, I bought … . / No, I didn't buy anything."),
        speak("Does anybody in your family speak English?", "Oilangizda kimdir inglizcha gapiradimi?", "Yes, my … speaks English. / No, nobody speaks English."),
        speak("Did you go anywhere last summer?", "Oʻtgan yozda biror joyga bordingizmi?", "Yes, I went to … . / No, I didn't go anywhere."),
      ],
    },
  }),

  // ── A2-08 Articles review
  "A2-08": lesson({
    intro: introOf("A2-08"),
    rules: rulesOf("A2-08"),
    examples: [
      group("athe", "a → the", [ex("I bought [a] jacket. [The] jacket was cheap.", "Kurtka oldim. Kurtka arzon edi."), ex("There's [a] new café near us. [The] food is good.", "Yaqinimizda yangi kafe bor. Ovqati yaxshi.")]),
      group("the", "the", [ex("Where is [the] station?", "Vokzal qayerda?"), ex("[The] sun is very hot today.", "Bugun quyosh juda issiq."), ex("She plays [the] guitar.", "U gitara chaladi.")]),
      group("zero", "Artiklsiz", [ex("[Children] love sweets.", "Bolalar shirinlikni yaxshi koʻradi."), ex("We go to school by [bus].", "Maktabga avtobusda boramiz."), ex("I had lunch at [home].", "Uyda tushlik qildim."), ex("She speaks [English].", "U inglizcha gapiradi.")]),
    ],
    quiz: [
      q("My sister is ___ engineer.", "Opam muhandis.", ["a", "an", "the"], 1, "Kasb, unli tovush: an engineer."),
      q("I saw a film yesterday. ___ film was funny.", "Kecha film koʻrdim. Film kulgili edi.", ["A", "The", "—"], 1, "Ikkinchi marta — the."),
      q("Can you close ___ window, please?", "Derazani yopib qoʻya olasizmi?", ["a", "the", "—"], 1, "Ikkalamiz biladigan deraza: the."),
      q("I like ___ music.", "Musiqani (umuman) yoqtiraman.", ["the", "a", "—"], 2, "Umuman — artiklsiz."),
      q("We go to work ___ bus.", "Ishga avtobusda boramiz.", ["by", "by the", "with a"], 0, "Transport: by bus (artiklsiz)."),
      q("She plays ___ piano very well.", "U pianinoni juda yaxshi chaladi.", ["a", "the", "—"], 1, "Musiqa asbobi: the piano."),
      q("He is ___ best student in the class.", "U sinfdagi eng yaxshi talaba.", ["a", "the", "—"], 1, "Orttirma daraja: the best."),
      q("Qaysi gap toʻgʻri?", "Men uyga ketdim.", ["I went home.", "I went to home.", "I went to the home."], 0, "go home — to va the siz."),
    ],
    practice: {
      translate: [
        tr("Kecha mushuk koʻrdim. Mushuk juda kichkina edi.", "I saw a cat yesterday. The cat was very small.", "Yesterday I saw a cat. The cat was very small."),
        tr("U (erkak) kechqurun gitara chaladi.", "He plays the guitar in the evening.", "He plays the guitar in the evenings."),
        tr("Biz poyezdda keldik.", "We came by train."),
        tr("Onam hamshira.", "My mother is a nurse.", "My mum is a nurse."),
      ],
      fix: [
        fix("Her uncle is pilot.", "Her uncle is a pilot.", "Kasb oldida — a / an."),
        fix("They travelled by the car.", ["They travelled by car.", "They traveled by car."], "by + transport — artiklsiz."),
        fix("The life is beautiful.", "Life is beautiful.", "Umumiy maʼno — artiklsiz."),
        fix("Moon was very bright last night.", "The moon was very bright last night.", "Yagona narsa — the moon."),
      ],
      order: [order("Can you open the door for me?"), order("I usually have breakfast at home."), order("The museum is closed on Mondays.")],
      speaking: [
        speak("What kind of music do you like?", "Qanday musiqani yoqtirasiz?", "I like … music."),
        speak("How do you go to school or work?", "Maktab yoki ishga qanday borasiz?", "I go by bus. / I walk."),
        speak("Do you play a musical instrument?", "Biror cholgʻu asbobini chalasizmi?", "Yes, I play the … . / No, I don't."),
      ],
    },
  }),

  // ── A2-09 Verb + to-infinitive
  "A2-09": lesson({
    intro: introOf("A2-09"),
    rules: rulesOf("A2-09"),
    examples: [
      group("want", "want / need / hope", [ex("I [want to] learn English.", "Ingliz tilini oʻrganmoqchiman."), ex("You [need to] rest.", "Dam olishingiz kerak."), ex("We [hope to] see you soon.", "Sizni tez orada koʻrishga umid qilamiz.")]),
      group("decide", "decide / plan / learn", [ex("She [decided to] study medicine.", "U tibbiyotni oʻqishga qaror qildi."), ex("They['re planning to] travel.", "Ular sayohat qilishni rejalashtiryapti."), ex("I [learned to] swim at six.", "Olti yoshimda suzishni oʻrgandim.")]),
      group("would", "would like to", [ex("I['d like to] see the menu.", "Menyuni koʻrmoqchi edim."), ex("[Would you like to] see my photos?", "Suratlarimni koʻrishni istaysizmi?")]),
    ],
    quiz: [
      q("I want ___ a new phone.", "Yangi telefon olmoqchiman.", ["buy", "to buy", "buying"], 1, "want + to + feʼl."),
      q("They decided ___ a new car.", "Ular yangi mashina olishga qaror qilishdi.", ["to buy", "buy", "buying"], 0, "decide + to + feʼl."),
      q("Would you like ___ with us?", "Biz bilan borishni istaysizmi?", ["come", "to come", "coming"], 1, "would like + to."),
      q("She hopes ___ a doctor.", "U shifokor boʻlishga umid qiladi.", ["to be", "be", "being"], 0, "hope + to."),
      q("You need ___ more water.", "Koʻproq suv ichishingiz kerak.", ["drink", "to drink", "drinking"], 1, "need + to."),
      q("I forgot ___ my mother.", "Onamga qoʻngʻiroq qilishni unutdim.", ["call", "to call", "to calling"], 1, "forget + to + sodda feʼl."),
      q("He wants to ___ a car.", "U mashina olmoqchi.", ["buy", "buys", "bought"], 0, "to dan keyin sodda feʼl."),
      q("Qaysi gap toʻgʻri?", "Uyga ketgim keladi.", ["I'd like to go home.", "I'd like going home.", "I'd like go home."], 0, "would like + to."),
    ],
    practice: {
      translate: [
        tr("Men yangi ish topmoqchiman.", "I want to find a new job."),
        tr("U (ayol) chet elda oʻqishni rejalashtiryapti.", "She is planning to study abroad.", "She's planning to study abroad."),
        tr("Sumkamni olishni unutibman.", "I forgot to take my bag.", "I forgot to bring my bag."),
        tr("Choy ichishni istaysizmi?", "Would you like to drink some tea?", "Would you like to have some tea?", "Would you like some tea?"),
      ],
      fix: [
        fix("I want go home.", "I want to go home.", "want + to + feʼl."),
        fix("She decided learning French.", "She decided to learn French.", "decide + to + feʼl."),
        fix("They hope visiting London.", "They hope to visit London.", "hope + to + feʼl."),
        fix("He needs to working more.", "He needs to work more.", "to dan keyin feʼlning 1-shakli."),
      ],
      order: [order("I'd like to try the soup."), order("My brother learned to drive last year."), order("We decided to take a taxi.")],
      speaking: [
        speak("What do you want to do this weekend?", "Bu dam olish kunlari nima qilmoqchisiz?", "I want to … ."),
        speak("What would you like to learn?", "Nimani oʻrganishni istardingiz?", "I'd like to learn … ."),
        speak("Where do you hope to travel one day?", "Bir kun qayerga sayohat qilishni orzu qilasiz?", "I hope to travel to … ."),
      ],
    },
  }),

  // ── A2-10 Verb + -ing
  "A2-10": lesson({
    intro: introOf("A2-10"),
    rules: rulesOf("A2-10"),
    examples: [
      group("enjoy", "enjoy / finish / stop", [ex("I [enjoy cooking].", "Ovqat pishirishdan zavqlanaman."), ex("She [finished reading] the book.", "U kitobni oʻqib tugatdi."), ex("[Stop talking], please.", "Iltimos, gapirishni bas qiling.")]),
      group("mind", "don't mind / spend time", [ex("She [doesn't mind cooking].", "U ovqat pishirishga qarshi emas."), ex("We [spend] a lot of time [playing] games.", "Oʻyin oʻynab koʻp vaqt oʻtkazamiz.")]),
      group("prep", "Predlogdan keyin", [ex("She's good at [swimming].", "U yaxshi suzadi."), ex("Thank you for [calling].", "Qoʻngʻiroq qilganingiz uchun rahmat."), ex("I'm thinking of [buying] a bike.", "Velosiped olishni oʻylayapman.")]),
    ],
    quiz: [
      q("I enjoy ___ books.", "Kitob oʻqishdan zavqlanaman.", ["to read", "reading", "read"], 1, "enjoy + -ing."),
      q("She finished ___ at six.", "U ishni oltida tugatdi.", ["working", "to work", "work"], 0, "finish + -ing."),
      q("Please stop ___.", "Iltimos, gapirishni bas qiling.", ["to talk", "talking", "talk"], 1, "«…ishni bas qilmoq» — stop + -ing."),
      q("I don't mind ___.", "Kutishga qarshi emasman.", ["wait", "to wait", "waiting"], 2, "don't mind + -ing."),
      q("Thank you for ___ me.", "Yordam berganingiz uchun rahmat.", ["help", "helping", "to help"], 1, "Predlogdan keyin -ing."),
      q("I want ___ a film tonight.", "Bugun kechqurun film koʻrmoqchiman.", ["watching", "to watch", "watch"], 1, "want — to bilan."),
      q("He's good at ___ football.", "U futbolni yaxshi oʻynaydi.", ["play", "playing", "to play"], 1, "at — predlog: -ing."),
      q("Qaysi gap toʻgʻri?", "Biz sayohat qilishni yoqtiramiz.", ["We enjoy travelling.", "We enjoy to travel.", "We enjoy travel."], 0, "enjoy + -ing."),
    ],
    practice: {
      translate: [
        tr("U (erkak) yugurishni toʻxtatdi.", "He stopped running."),
        tr("Kutishga qarshi emasmisiz?", "Do you mind waiting?"),
        tr("Bolalar multfilm koʻrishni yaxshi koʻradi.", "The children enjoy watching cartoons.", "The children like watching cartoons.", "The children love watching cartoons."),
        tr("U (ayol) rasm chizishga usta.", "She is good at drawing.", "She's good at drawing."),
      ],
      fix: [
        fix("I enjoy to dance.", "I enjoy dancing.", "enjoy + -ing."),
        fix("Did you finish to eat?", "Did you finish eating?", "finish + -ing."),
        fix("Thanks for invite us.", ["Thanks for inviting us.", "Thank you for inviting us."], "Predlogdan keyin -ing: for inviting."),
        fix("He is good at cook.", "He is good at cooking.", "good at + -ing."),
      ],
      order: [order("My father stopped smoking last year."), order("Do you mind opening the window?"), order("We spent the evening playing cards.")],
      speaking: [
        speak("What do you enjoy doing at the weekend?", "Dam olish kunlari nima qilishdan zavqlanasiz?", "I enjoy … ."),
        speak("Do you mind getting up early?", "Erta turish sizga malol kelmaydimi?", "I don't mind getting up early. / I hate getting up early."),
        speak("What are you good at?", "Nimani yaxshi qila olasiz?", "I'm good at … ."),
      ],
    },
  }),
};
