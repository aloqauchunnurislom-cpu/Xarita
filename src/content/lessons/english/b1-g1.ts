import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { introOf, rulesOf } from "./rules/index.ts";

/**
 * B1 stations 01–10: examples, test and practice (plan docs/reja.md §4 U1, 2026-12-01). Rules and intro come from
 * ./rules/b1-1.ts. Every sentence uses only A1, A2 and the B1 stations up to its own (docs/daraja-mezoni.md: B1 — up to
 * 12 words, word order up to 9); wrong options and fix items are the real mistakes of Uzbek learners. No practice
 * sentence repeats a sentence of the rules, examples or test (plan §4 V, checked by `npm run validate:lessons`).
 */
export const b1g1: Record<string, StationLesson> = {
  // ── B1-01 Tenses review and auxiliary verbs
  "B1-01": lesson({
    intro: introOf("B1-01"),
    rules: rulesOf("B1-01"),
    examples: [
      group("q", "Savol: yordamchi oldinga", [ex("[Does] your brother live in Tashkent?", "Akangiz Toshkentda yashaydimi?"), ex("[Were] you sleeping when I called?", "Qoʻngʻiroq qilganimda uxlayotgan edingizmi?"), ex("[Has] the post arrived yet?", "Pochta keldimi?")]),
      group("neg", "Inkor", [ex("I [don't] eat meat on Mondays.", "Dushanba kunlari goʻsht yemayman."), ex("We [didn't] see the beginning of the film.", "Filmning boshini koʻrmadik."), ex("She [won't] be at work tomorrow.", "U ertaga ishda boʻlmaydi.")]),
      group("short", "Qisqa javob", [ex("Can you swim? — Yes, I [can].", "Suza olasizmi? — Ha."), ex("Is it raining? — No, it [isn't].", "Yomgʻir yogʻyaptimi? — Yoʻq."), ex("Have they finished? — No, they [haven't].", "Ular tugatishdimi? — Yoʻq.")]),
    ],
    quiz: [
      q("___ your parents live near you?", "Ota-onangiz sizga yaqin yashaydimi?", ["Do", "Are", "Does"], 0, "Present Simple, koʻplik (they): Do."),
      q("Where ___ you go on holiday last year?", "Oʻtgan yili taʼtilda qayerga bordingiz?", ["did", "were", "have"], 0, "Past Simple savoli: did."),
      q("___ she ever eaten sushi? — No, she hasn't.", "U hech sushi yeganmi? — Yoʻq.", ["Did", "Has", "Was"], 1, "eaten — V3: Present Perfect, yordamchi has."),
      q("Are you tired? — Yes, I ___.", "Charchadingizmi? — Ha.", ["do", "am", "are"], 1, "Savolda are you — javobda I am."),
      q("Qaysi gap toʻgʻri?", "U qayerda ishlaydi?", ["Where does she work?", "Where does she works?", "Where she works?"], 0, "does dan keyin feʼl sodda: work."),
      q("They ___ watching TV when I came in.", "Men kirganimda ular televizor koʻrayotgan edi.", ["were", "did", "had"], 0, "Past Continuous: were + -ing."),
      q("Will you help me? — Of course I ___.", "Menga yordam berasizmi? — Albatta.", ["do", "will", "am"], 1, "Will you…? — I will."),
      q("Has he called you? — No, he ___.", "U sizga qoʻngʻiroq qildimi? — Yoʻq.", ["didn't", "hasn't", "isn't"], 1, "Has he…? — he hasn't."),
    ],
    practice: {
      translate: [
        tr("Siz qayerda tugʻilgansiz?", "Where were you born?"),
        tr("Ular kecha kelishmadi.", "They didn't come yesterday.", "They did not come yesterday."),
        tr("Ertaga ishlaysizmi?", "Will you work tomorrow?", "Are you working tomorrow?"),
        tr("Akam hozir uxlamayapti.", "My brother isn't sleeping now.", "My brother is not sleeping now."),
      ],
      fix: [
        fix("Does he likes football?", "Does he like football?", "does dan keyin feʼl -s siz."),
        fix("Where you did go?", "Where did you go?", "Savol: savol soʻzi + did + ega + feʼl."),
        fix("She don't eat sugar.", "She doesn't eat sugar.", "she bilan doesn't."),
        fix("Have you seen the film? — Yes, I did.", "Have you seen the film? — Yes, I have.", "Have you…? — I have."),
      ],
      order: [order("Why didn't you answer my message?"), order("How long have they lived here?"), order("Which bus does your sister take?")],
      speaking: [
        speak("What do you usually do at the weekend? What did you do last weekend?", "Dam olish kunlari odatda nima qilasiz? Oʻtgan dam olish kuni nima qildingiz?", "I usually … . Last weekend I … ."),
        speak("Have you ever been abroad?", "Hech chet elda boʻlganmisiz?", "Yes, I have. I went to … in … . / No, I haven't, but I'd like to go to … ."),
        speak("What will you do after the lesson?", "Darsdan keyin nima qilasiz?", "I'll probably … . Then I'm going to … ."),
      ],
    },
  }),

  // ── B1-02 Past Perfect
  "B1-02": lesson({
    intro: introOf("B1-02"),
    rules: rulesOf("B1-02"),
    examples: [
      group("pp", "had + V3", [ex("By nine o'clock everybody [had gone] home.", "Soat toʻqqizga kelib hamma uyiga ketib boʻlgan edi."), ex("I [had] never [eaten] mango before.", "Ilgari hech qachon mango yemagan edim."), ex("They [had sold] the house before we called.", "Biz qoʻngʻiroq qilgunimizcha ular uyni sotib boʻlgan edi.")]),
      group("two", "Ikki voqea", [ex("When I got home, my sister [had cooked] dinner.", "Uyga kelganimda singlim kechki ovqatni pishirib qoʻygan edi."), ex("The shop [had closed], so we went home.", "Doʻkon yopilgan edi, shuning uchun uyga qaytdik."), ex("He was nervous because he [hadn't flown] before.", "U hayajonda edi, chunki ilgari samolyotda uchmagan edi.")]),
      group("q", "Savol va inkor", [ex("[Had] you [met] him before the party?", "Uni bazmdan oldin uchratganmidingiz?"), ex("We [hadn't booked] a table.", "Biz stol band qilmagan edik.")]),
    ],
    quiz: [
      q("When we got to the cinema, the film ___.", "Kinoteatrga yetib borganimizda film boshlangan edi.", ["had started", "has started", "starts"], 0, "Biz kelishimizdan oldin boshlangan: had started."),
      q("She ___ the book before, so she knew the end.", "U kitobni avval oʻqigan edi, shuning uchun oxirini bilardi.", ["has read", "had read", "reads"], 1, "Oʻtmishdagi oldingi voqea: had read."),
      q("I couldn't open the door because I ___ my key.", "Eshikni ocholmadim, chunki kalitimni yoʻqotib qoʻygan edim.", ["had lost", "have lost", "was losing"], 0, "Ochishdan oldin yoʻqotilgan: had lost."),
      q("___ you ever flown before that trip?", "Oʻsha safardan oldin hech samolyotda uchganmidingiz?", ["Have", "Had", "Did"], 1, "Oʻtmishdagi lahzagacha: Had you ever…?"),
      q("They ___ eaten, so they weren't hungry.", "Ular ovqatlanib boʻlgan edi, shuning uchun och emas edi.", ["had already", "have already", "were already"], 0, "already + had + V3."),
      q("Qaysi gap toʻgʻri?", "Men kelganimda u ketib boʻlgan edi.", ["When I arrived, she had left.", "When I arrived, she has left.", "When I arrived, she had leave."], 0, "had + V3 (left)."),
      q("By the time the police came, the thief ___.", "Politsiya kelgunicha oʻgʻri qochib ketgan edi.", ["had escaped", "escapes", "has escaped"], 0, "by the time — undan oldin: had escaped."),
      q("I ___ him before, so I didn't know him.", "Uni avval koʻrmagan edim, shuning uchun tanimadim.", ["hadn't seen", "haven't seen", "didn't saw"], 0, "Inkor: hadn't + V3."),
    ],
    practice: {
      translate: [
        tr("Biz kelganimizda mehmonlar ketib boʻlgan edi.", "When we arrived, the guests had left.", "The guests had left when we arrived.", "When we came, the guests had gone.", "When we arrived, the guests had gone."),
        tr("U (erkak) ilgari hech qachon dengizni koʻrmagan edi.", "He had never seen the sea before."),
        tr("Avtobus ketib qolgan edi, shuning uchun taksi oldim.", "The bus had left, so I took a taxi.", "The bus had gone, so I took a taxi."),
        tr("Kitobni oʻqib boʻlgan edingizmi?", "Had you finished the book?", "Had you read the book?"),
      ],
      fix: [
        fix("When I woke up, my parents have gone to work.", "When I woke up, my parents had gone to work.", "Oʻtmishdagi oldingi voqea: had gone."),
        fix("She had wrote the letter before lunch.", "She had written the letter before lunch.", "had + V3: written."),
        fix("I was hungry because I didn't eat anything all day.", "I was hungry because I hadn't eaten anything all day.", "Ochlikdan oldingi holat: hadn't eaten."),
        fix("Had they arrive when you called?", "Had they arrived when you called?", "had + V3: arrived."),
      ],
      order: [order("The lesson had already started."), order("Had you ever met her before?"), order("We hadn't seen each other for years.")],
      speaking: [
        speak("Think of a day when you were late. What had happened before you arrived?", "Kechikkan kuningizni eslang. Siz kelgunicha nima boʻlgan edi?", "When I arrived, the … had already … ."),
        speak("What had you learned before you started school?", "Maktabga borishdan oldin nimani oʻrgangan edingiz?", "Before I started school, I had learned to … ."),
        speak("Had you ever been on a plane before you were ten?", "Oʻn yoshgacha samolyotda uchganmidingiz?", "Yes, I had. / No, I hadn't. My first flight was … ."),
      ],
    },
  }),

  // ── B1-03 Narrative tenses
  "B1-03": lesson({
    intro: introOf("B1-03"),
    rules: rulesOf("B1-03"),
    examples: [
      group("bg", "Fon (Past Continuous)", [ex("It [was getting] dark and people [were hurrying] home.", "Qorongʻi tushayotgan, odamlar uyga shoshilayotgan edi."), ex("The children [were playing] in the snow.", "Bolalar qorda oʻynayotgan edi.")]),
      group("ev", "Voqealar (Past Simple)", [ex("Suddenly a dog [ran] into the road.", "Birdan yoʻlga it yugurib chiqdi."), ex("I [stopped] the car and [got] out.", "Mashinani toʻxtatdim va tushdim.")]),
      group("before", "Oldingi voqea (Past Perfect)", [ex("Somebody [had left] the gate open.", "Kimdir darvozani ochiq qoldirgan edi."), ex("I [had] never [driven] in snow before.", "Ilgari qorda mashina haydamagan edim.")]),
      group("words", "Hikoya soʻzlari", [ex("[At first] nobody noticed the fire.", "Avvaliga hech kim yongʻinni sezmadi."), ex("[In the end] we found the right street.", "Oxiri toʻgʻri koʻchani topdik.")]),
    ],
    quiz: [
      q("The sun ___ and the birds were singing.", "Quyosh charaqlab, qushlar sayrayotgan edi.", ["was shining", "shone", "had shone"], 0, "Fon: Past Continuous."),
      q("While we were having dinner, someone ___ at the door.", "Kechki ovqat qilayotganimizda kimdir eshikni taqillatdi.", ["knocked", "was knocking", "had knocked"], 0, "Fon ichidagi qisqa voqea: Past Simple."),
      q("When I got to the bus stop, the bus ___.", "Bekatga yetganimda avtobus ketib boʻlgan edi.", ["had already left", "already left", "was already leaving"], 0, "Undan oldin: had left."),
      q("___ I didn't like him, but now we're good friends.", "Avvaliga uni yoqtirmasdim, hozir esa yaqin doʻstmiz.", ["At first", "At the end", "Firstly"], 0, "Avvaliga (keyin oʻzgardi) — At first."),
      q("I was reading when I ___ a strange noise.", "Kitob oʻqiyotganimda gʻalati shovqin eshitdim.", ["heard", "had heard", "was hearing"], 0, "Voqea: Past Simple."),
      q("She was upset because she ___ her purse.", "U xafa edi, chunki hamyonini yoʻqotib qoʻygan edi.", ["had lost", "was losing", "loses"], 0, "Xafalikdan oldin yoʻqotgan: had lost."),
      q("We waited for hours and ___ the plane took off.", "Soatlab kutdik, oxiri samolyot uchdi.", ["in the end", "at first", "suddenly"], 0, "Oxir-oqibat — in the end."),
      q("Qaysi gap toʻgʻri?", "Uygʻonganimda tashqarida qor yogʻayotgan edi.", ["When I woke up, it was snowing outside.", "When I woke up, it is snowing outside.", "When I was waking up, it snowed outside."], 0, "Fon — was snowing, voqea — woke up."),
    ],
    practice: {
      translate: [
        tr("Yomgʻir yogʻayotgan edi, biz esa soyabon olmagan edik.", "It was raining, and we hadn't taken an umbrella.", "It was raining, and we hadn't brought an umbrella."),
        tr("Birdan chiroq oʻchdi.", "Suddenly the light went out.", "Suddenly the lights went out.", "Suddenly the light went off."),
        tr("Uyga kelganimda hamma uxlayotgan edi.", "When I came home, everybody was sleeping.", "When I got home, everyone was sleeping.", "When I came home, everyone was asleep.", "When I got home, everybody was sleeping."),
        tr("Oxir-oqibat biz kalitni topdik.", "In the end, we found the key.", "Finally, we found the key."),
      ],
      fix: [
        fix("When I arrived, they already ate.", "When I arrived, they had already eaten.", "Kelishimdan oldin: had eaten."),
        fix("I walked in the park when I saw an old friend.", "I was walking in the park when I saw an old friend.", "Fon (davom etayotgan ish): was walking."),
        fix("At the end we decided to stay at home.", "In the end, we decided to stay at home.", "Oxir-oqibat — in the end."),
        fix("The phone was ringing three times while I had a shower.", "The phone rang three times while I was having a shower.", "Qisqa voqea — rang, fon — was having."),
      ],
      order: [order("Somebody had broken the window."), order("It started raining while we were walking."), order("At first nobody believed her story.")],
      speaking: [
        speak("Tell a short story about a bad day. Use three past tenses.", "Yomon kun haqida qisqa hikoya qiling. Uchta oʻtgan zamonni ishlating.", "It was raining and I was … . Suddenly … . I had forgotten … ."),
        speak("What were you doing when you heard some good news?", "Yaxshi xabar eshitganingizda nima qilayotgan edingiz?", "I was … when my … called. It was great news: … ."),
        speak("Describe your first day at school.", "Maktabdagi birinchi kuningizni tasvirlab bering.", "At first I was … . The teacher … . In the end … ."),
      ],
    },
  }),

  // ── B1-04 Present Perfect Continuous
  "B1-04": lesson({
    intro: introOf("B1-04"),
    rules: rulesOf("B1-04"),
    examples: [
      group("for", "for / since", [ex("I['ve been waiting] for you for twenty minutes.", "Sizni yigirma daqiqadan beri kutyapman."), ex("They['ve been building] that bridge since 2022.", "Ular u koʻprikni 2022-yildan beri qurishyapti."), ex("My father [has been working] there for thirty years.", "Dadam u yerda oʻttiz yildan beri ishlaydi.")]),
      group("how", "How long…?", [ex("[How long have] you [been playing] the piano?", "Pianinoni qancha vaqtdan beri chalasiz?"), ex("[How long has] she [been feeling] ill?", "U qancha vaqtdan beri oʻzini yomon his qilyapti?")]),
      group("result", "Izi koʻrinib turibdi", [ex("You look hot. [Have] you [been running]?", "Isib ketibsiz. Yugurdingizmi?"), ex("The ground is wet. It['s been raining].", "Yer hoʻl. Yomgʻir yogʻibdi."), ex("Sorry I'm late. [Have] you [been waiting] long?", "Kechirasiz, kechikdim. Uzoq kutdingizmi?")]),
    ],
    quiz: [
      q("I ___ English for three years.", "Uch yildan beri ingliz tilini oʻrganyapman.", ["have been learning", "am learning", "learn"], 0, "…dan beri davom etyapti: have been learning."),
      q("How long ___ you been living in this flat?", "Bu kvartirada qancha vaqtdan beri yashayapsiz?", ["have", "are", "did"], 0, "How long have you been…?"),
      q("She's tired because she ___ all day.", "U charchagan, chunki kun boʻyi ishlagan.", ["has been working", "is working", "works"], 0, "Izi koʻrinib turgan jarayon: has been working."),
      q("It has been snowing ___ Monday.", "Dushanbadan beri qor yogʻyapti.", ["since", "for", "from"], 0, "Boshlangan payt — since."),
      q("We've been waiting ___ two hours.", "Ikki soatdan beri kutyapmiz.", ["for", "since", "during"], 0, "Davomiylik — for."),
      q("Qaysi gap toʻgʻri?", "Uni koʻp yillardan beri taniyman.", ["I've known him for years.", "I've been knowing him for years.", "I know him since years."], 0, "know — holat feʼli: have known."),
      q("Your eyes are red. ___ you been crying?", "Koʻzlaringiz qizarib ketibdi. Yigʻladingizmi?", ["Have", "Are", "Did"], 0, "Have you been + -ing?"),
      q("He ___ been sleeping well recently.", "U soʻnggi paytlarda yaxshi uxlamayapti.", ["hasn't", "haven't", "isn't"], 0, "he bilan hasn't been."),
    ],
    practice: {
      translate: [
        tr("Ertalabdan beri sizga qoʻngʻiroq qilyapman.", "I've been calling you since the morning.", "I have been calling you since morning.", "I've been phoning you since the morning.", "I have been calling you since the morning."),
        tr("Ular qancha vaqtdan beri gaplashyapti?", "How long have they been talking?"),
        tr("Singlim bir soatdan beri pianino chalyapti.", "My sister has been playing the piano for an hour."),
        tr("Qoʻllaringiz iflos. Bogʻda ishladingizmi?", "Your hands are dirty. Have you been working in the garden?"),
      ],
      fix: [
        fix("I am living here since 2019.", ["I have been living here since 2019.", "I've been living here since 2019.", "I have lived here since 2019."], "…dan beri — Present Perfect (Continuous)."),
        fix("How long are you waiting?", "How long have you been waiting?", "How long + have been + -ing."),
        fix("She has been study all night.", "She has been studying all night.", "been + feʼl + -ing."),
        fix("We have been knowing them for ages.", "We have known them for ages.", "know — holat feʼli: have known."),
      ],
      order: [order("How long have you been learning English?"), order("It has been raining all week."), order("They have been arguing since breakfast.")],
      speaking: [
        speak("How long have you been learning English?", "Qancha vaqtdan beri ingliz tilini oʻrganyapsiz?", "I've been learning English for … / since … ."),
        speak("What have you been doing lately?", "Soʻnggi paytlarda nima bilan bandsiz?", "Lately I've been … . I've also been … ."),
        speak("Where do you live? How long have you been living there?", "Qayerda yashaysiz? U yerda qancha vaqtdan beri yashayapsiz?", "I live in … . I've been living there since … ."),
      ],
    },
  }),

  // ── B1-05 Present Perfect Simple vs Continuous
  "B1-05": lesson({
    intro: introOf("B1-05"),
    rules: rulesOf("B1-05"),
    examples: [
      group("res", "Natija: nechta, qancha", [ex("I['ve read] fifty pages today.", "Bugun ellik bet oʻqidim."), ex("She['s visited] her grandmother three times this month.", "U bu oy buvisinikiga uch marta borgan."), ex("We['ve finished] the project at last.", "Nihoyat loyihani tugatdik.")]),
      group("proc", "Jarayon: qancha vaqt", [ex("I['ve been reading] this novel all week.", "Bu romanni butun hafta oʻqiyapman."), ex("She['s been cleaning] the house since breakfast.", "U nonushtadan beri uy tozalayapti."), ex("How long [have] you [been studying] today?", "Bugun qancha vaqtdan beri dars qilyapsiz?")]),
      group("both", "Ikkalasi bir gapda", [ex("I['ve been cooking] all day and I['ve made] three dishes.", "Kun boʻyi ovqat pishiryapman va uchta taom tayyorladim."), ex("He['s been running], but he [hasn't run] far.", "U yugurdi, lekin uzoqqa yugurmadi.")]),
    ],
    quiz: [
      q("I ___ three emails this morning.", "Bugun ertalab uchta elektron xat yozdim.", ["have written", "have been writing", "am writing"], 0, "Son bor — natija: have written."),
      q("She ___ the house all afternoon, and she still hasn't finished.", "U tushdan beri uy yigʻishtiryapti va hali tugatmadi.", ["has been tidying", "has tidied", "tidies"], 0, "Ish hali tugamagan, jarayon — has been tidying."),
      q("How many cups of coffee ___ today?", "Bugun necha piyola qahva ichdingiz?", ["have you drunk", "have you been drinking", "are you drinking"], 0, "How many — natija: have you drunk."),
      q("How long ___ for the bus?", "Avtobusni qancha vaqtdan beri kutyapsiz?", ["have you been waiting", "have you waited", "did you wait"], 0, "How long + jarayon: have you been waiting."),
      q("I ___ my homework. Can I go out now?", "Uy vazifamni qilib boʻldim. Endi koʻchaga chiqsam boʻladimi?", ["have done", "have been doing", "am doing"], 0, "Ish tugadi — natija: have done."),
      q("He's out of breath because he ___.", "U hansirab qolgan, chunki yugurgan.", ["has been running", "has run", "runs"], 0, "Izi koʻrinib turgan jarayon: has been running."),
      q("Qaysi gap toʻgʻri?", "Bu kitobni ikki marta oʻqiganman.", ["I've read this book twice.", "I've been reading this book twice.", "I'm reading this book twice."], 0, "Necha marta — natija: have read."),
      q("We ___ each other since we were children.", "Bolaligimizdan beri bir-birimizni taniymiz.", ["have known", "have been knowing", "know"], 0, "know — holat feʼli: have known."),
    ],
    practice: {
      translate: [
        tr("Bugun oʻn kilometr yurdim.", "I've walked ten kilometres today.", "I have walked ten kilometres today.", "I've walked ten kilometers today."),
        tr("Ertalabdan beri xat yozyapman.", "I've been writing letters since the morning.", "I have been writing letters since morning.", "I have been writing letters since the morning."),
        tr("U (ayol) kalitlarini topdi.", "She has found her keys.", "She's found her keys."),
        tr("Qancha vaqtdan beri shu loyiha ustida ishlayapsiz?", "How long have you been working on this project?"),
      ],
      fix: [
        fix("I've been drinking four cups of tea today.", "I've drunk four cups of tea today.", "Son bor (four cups) — natija: have drunk."),
        fix("She has painted the fence all morning.", "She has been painting the fence all morning.", "all morning — jarayon: has been painting."),
        fix("How many pages have you been reading?", "How many pages have you read?", "How many — natija: have read."),
        fix("I've been owning this car for five years.", ["I've had this car for five years.", "I have owned this car for five years.", "I've owned this car for five years."], "own / have (egalik) — holat feʼli."),
      ],
      order: [order("He has been fixing the car all day."), order("How many photos have you taken?"), order("I've lost my glasses again.")],
      speaking: [
        speak("What have you done today? What have you been doing?", "Bugun nimalar qildingiz? Nima bilan band boʻldingiz?", "Today I've … . I've been … since … ."),
        speak("How many books have you read this year?", "Bu yil nechta kitob oʻqidingiz?", "I've read … books. I've been reading … recently."),
        speak("Have you been doing any sport recently?", "Soʻnggi paytlarda sport bilan shugʻullanyapsizmi?", "Yes, I've been … . / No, I haven't, but I've … ."),
      ],
    },
  }),

  // ── B1-06 Passive: Present and Past Simple
  "B1-06": lesson({
    intro: introOf("B1-06"),
    rules: rulesOf("B1-06"),
    examples: [
      group("pres", "Hozirgi: is / are + V3", [ex("Cotton [is grown] in many parts of Uzbekistan.", "Oʻzbekistonning koʻp joylarida paxta yetishtiriladi."), ex("These cars [are made] in Asaka.", "Bu mashinalar Asakada ishlab chiqariladi."), ex("The museum [is visited] by thousands of tourists.", "Muzeyga minglab sayyohlar tashrif buyuradi.")]),
      group("past", "Oʻtgan: was / were + V3", [ex("The Registan [was built] many centuries ago.", "Registon koʻp asrlar oldin qurilgan."), ex("We [were invited] to a wedding.", "Bizni toʻyga taklif qilishdi."), ex("My phone [was stolen] on the bus.", "Telefonim avtobusda oʻgʻirlandi.")]),
      group("neg", "Inkor va savol", [ex("The letter [wasn't sent] yesterday.", "Xat kecha yuborilmadi."), ex("[Was] the window [broken] by the wind?", "Deraza shamoldan sindimi?"), ex("Where [are] these shoes [made]?", "Bu tuflilar qayerda ishlab chiqariladi?")]),
    ],
    quiz: [
      q("English ___ all over the world.", "Ingliz tilida butun dunyoda gapiriladi.", ["is spoken", "speaks", "is speaking"], 0, "Passiv: is + V3 (spoken)."),
      q("This film ___ in 2015.", "Bu film 2015-yilda suratga olingan.", ["was made", "made", "is made"], 0, "Oʻtmishda, passiv: was made."),
      q("The rooms ___ every morning.", "Xonalar har kuni ertalab tozalanadi.", ["are cleaned", "clean", "is cleaned"], 0, "Koʻplik + odat: are cleaned."),
      q("The telephone was invented ___ Alexander Graham Bell.", "Telefonni Aleksandr Grem Bell ixtiro qilgan.", ["by", "from", "with"], 0, "Bajaruvchi — by."),
      q("Qaysi gap toʻgʻri?", "Uy 1990-yilda qurilgan.", ["The house was built in 1990.", "The house built in 1990.", "The house was build in 1990."], 0, "was + V3 (built)."),
      q("Our car ___ last night.", "Mashinamiz kecha kechasi oʻgʻirlandi.", ["was stolen", "stole", "was stealing"], 0, "Kim oʻgʻirlagani nomaʼlum: was stolen."),
      q("Where ___ the tickets sold?", "Chiptalar qayerda sotiladi?", ["are", "do", "is"], 0, "Savol: are + ega + V3."),
      q("The guests ___ with plov and tea.", "Mehmonlarga osh va choy tortildi.", ["were served", "served", "was served"], 0, "Koʻplik, oʻtmish: were served."),
    ],
    practice: {
      translate: [
        tr("Bu kitob koʻp tillarga tarjima qilingan.", "This book was translated into many languages.", "~This book has been translated into many languages."),
        tr("Non har kuni ertalab yopiladi.", "Bread is baked every morning.", "The bread is baked every morning."),
        tr("Bizni bazmga taklif qilishmadi.", "We weren't invited to the party.", "We were not invited to the party."),
        tr("Bu soat Shveytsariyada ishlab chiqariladimi?", "Is this watch made in Switzerland?"),
      ],
      fix: [
        fix("The museum built in 1920.", "The museum was built in 1920.", "Passiv: was + V3."),
        fix("Uzbek is speak in Kazakhstan too.", "Uzbek is spoken in Kazakhstan too.", "is + V3: spoken."),
        fix("The cakes was eaten by the children.", "The cakes were eaten by the children.", "Koʻplik (the cakes) — were."),
        fix("This picture painted by my grandfather.", "This picture was painted by my grandfather.", "was tushib qolgan."),
      ],
      order: [order("When was this mosque built?"), order("Rice is grown near the river."), order("The thief was caught by the police.")],
      speaking: [
        speak("What is grown or made in your region?", "Hududingizda nima yetishtiriladi yoki ishlab chiqariladi?", "In my region … is grown and … is made."),
        speak("When was your school built?", "Maktabingiz qachon qurilgan?", "It was built in … . It was painted … ."),
        speak("Have you ever lost something? Was it found?", "Hech narsa yoʻqotganmisiz? U topildimi?", "Yes, my … was lost in … . It was (never) found."),
      ],
    },
  }),

  // ── B1-07 Passive: other tenses and modals
  "B1-07": lesson({
    intro: introOf("B1-07"),
    rules: rulesOf("B1-07"),
    examples: [
      group("will", "will be + V3", [ex("The results [will be announced] on Monday.", "Natijalar dushanba kuni eʼlon qilinadi."), ex("Your order [will be delivered] tomorrow.", "Buyurtmangiz ertaga yetkaziladi.")]),
      group("perf", "has / have been + V3", [ex("The bridge [has been closed] for repairs.", "Koʻprik taʼmir uchun yopilgan."), ex("Three new parks [have been opened] this year.", "Bu yil uchta yangi park ochildi.")]),
      group("cont", "is being + V3", [ex("The road [is being repaired] at the moment.", "Yoʻl hozir taʼmirlanyapti."), ex("I felt I [was being watched].", "Meni kuzatishayotgandek tuyuldi.")]),
      group("modal", "can / must / should be + V3", [ex("This homework [must be done] by Friday.", "Bu uy vazifasi jumagacha bajarilishi shart."), ex("Mobile phones [can't be used] in the exam.", "Imtihonda telefondan foydalanib boʻlmaydi."), ex("Plastic [should be recycled].", "Plastmassa qayta ishlanishi kerak.")]),
    ],
    quiz: [
      q("The winners ___ tomorrow.", "Gʻoliblar ertaga eʼlon qilinadi.", ["will be announced", "will announce", "are announcing"], 0, "Kelajak passiv: will be + V3."),
      q("My bike ___. I can't find it anywhere.", "Velosipedim oʻgʻirlangan. Uni hech qayerdan topolmayapman.", ["has been stolen", "has stolen", "is stealing"], 0, "Natija hozir: has been stolen."),
      q("The kitchen ___ at the moment, so we're eating outside.", "Oshxona hozir taʼmirlanyapti, shuning uchun tashqarida ovqatlanyapmiz.", ["is being repaired", "is repairing", "has repaired"], 0, "Hozir davom etayotgan passiv: is being repaired."),
      q("This medicine must ___ after meals.", "Bu dori ovqatdan keyin ichilishi shart.", ["be taken", "take", "taken"], 0, "Modal + be + V3."),
      q("Qaysi gap toʻgʻri?", "Xatlar allaqachon yuborilgan.", ["The letters have already been sent.", "The letters have already sent.", "The letters has already been sent."], 0, "have been + V3, koʻplik: have."),
      q("The problem can ___ easily.", "Muammoni oson hal qilsa boʻladi.", ["be solved", "solve", "been solved"], 0, "can + be + V3."),
      q("When I came back, the car ___.", "Qaytib kelganimda mashina yuvilayotgan edi.", ["was being washed", "was washing", "has been washed"], 0, "Oʻtmishda davom etayotgan passiv: was being washed."),
      q("All the tickets ___ already ___.", "Hamma chiptalar allaqachon sotilgan.", ["have / been sold", "have / sold", "are / sell"], 0, "have been + V3 — passiv."),
    ],
    practice: {
      translate: [
        tr("Uy vazifasi ertaga tekshiriladi.", "The homework will be checked tomorrow."),
        tr("Bu koʻcha hozir taʼmirlanyapti.", "This street is being repaired now.", "This street is being repaired at the moment."),
        tr("Muammo hali hal qilinmagan.", "The problem hasn't been solved yet.", "The problem has not been solved yet."),
        tr("Bu ishni bugun tugatish kerak.", "This work must be finished today.", "This work should be finished today.", "This job must be finished today."),
      ],
      fix: [
        fix("The windows will cleaned tomorrow.", "The windows will be cleaned tomorrow.", "will + be + V3."),
        fix("A new hospital has built in our town.", "A new hospital has been built in our town.", "has + been + V3."),
        fix("The patient is examining by the doctor now.", "The patient is being examined by the doctor now.", "Hozir davom etayotgan passiv: is being + V3."),
        fix("Bags must not leave here.", ["Bags must not be left here.", "Bags mustn't be left here."], "Modal + be + V3."),
      ],
      order: [order("The letter will be sent tomorrow."), order("Has the room been cleaned yet?"), order("Food mustn't be eaten in class.")],
      speaking: [
        speak("What is being built or changed in your town now?", "Shahringizda hozir nima qurilyapti yoki oʻzgaryapti?", "A new … is being built near … . The old … has been closed."),
        speak("What should be done to keep our city clean?", "Shahrimizni toza saqlash uchun nima qilinishi kerak?", "Rubbish should be … . More trees must be planted in … ."),
        speak("What has been done in your home this year?", "Bu yil uyingizda nima ishlar qilindi?", "The kitchen has been … . A new … has been bought."),
      ],
    },
  }),

  // ── B1-08 Future forms; may / might / could
  "B1-08": lesson({
    intro: introOf("B1-08"),
    rules: rulesOf("B1-08"),
    examples: [
      group("plan", "Reja va kelishuv", [ex("We['re going to] redecorate the living room.", "Mehmonxonani qayta taʼmirlamoqchimiz."), ex("I['m having] lunch with my boss on Friday.", "Juma kuni rahbarim bilan tushlik qilaman."), ex("The concert [starts] at half past seven.", "Konsert soat yetti yarimda boshlanadi.")]),
      group("dec", "Qaror, vaʼda, bashorat", [ex("It's hot in here. I['ll open] the window.", "Bu yer issiq ekan. Derazani ochaman."), ex("I promise I [won't tell] anyone.", "Vaʼda beraman, hech kimga aytmayman."), ex("I think prices [will go] up again.", "Menimcha, narxlar yana oshadi.")]),
      group("may", "Ehtimol", [ex("I [might] change my job next year.", "Kelasi yili ishimni almashtirishim mumkin."), ex("Don't wait for me. I [may] be late.", "Meni kutmang. Kechikishim mumkin."), ex("It [could] snow in the mountains tonight.", "Bugun kechasi togʻlarda qor yogʻishi mumkin.")]),
    ],
    quiz: [
      q("We bought the paint yesterday. We ___ the kitchen this weekend.", "Kecha boʻyoq sotib oldik. Shu dam olish kunlari oshxonani boʻyamoqchimiz.", ["'re going to paint", "'ll painting", "paint"], 0, "Oldindan reja: going to."),
      q("The train ___ at 6.40 tomorrow morning.", "Poyezd ertaga ertalab soat 6:40 da joʻnaydi.", ["leaves", "is leave", "will leaving"], 0, "Jadval — Present Simple."),
      q("The phone's ringing. — I ___ it.", "Telefon jiringlayapti. — Men olaman.", ["'ll answer", "'m going to answer", "answer"], 0, "Shu zahoti qaror — will."),
      q("Take your umbrella. It ___ rain later.", "Soyaboningizni oling. Keyinroq yomgʻir yogʻishi mumkin.", ["might", "must", "is"], 0, "Ehtimol — might."),
      q("I'm not sure, but we ___ go to the coast in August.", "Aniq emas, lekin avgustda dengiz boʻyiga borishimiz mumkin.", ["may", "are going to", "will"], 0, "Aniq emas — may."),
      q("What ___ on Saturday evening? — I'm going to a concert.", "Shanba kuni kechqurun nima qilyapsiz? — Konsertga boraman.", ["are you doing", "do you do", "will you doing"], 0, "Kelishilgan reja: are you doing."),
      q("Qaysi gap toʻgʻri?", "U bugun kelmasligi mumkin.", ["She might not come today.", "She might not to come today.", "She mights not come today."], 0, "might not + feʼl."),
      q("Don't touch that cup! It ___ be hot.", "Piyolaga tegmang! U issiq boʻlishi mumkin.", ["could", "can't", "won't"], 0, "Ehtimol — could."),
    ],
    practice: {
      translate: [
        tr("Kelasi oy uyimizni sotmoqchimiz.", "We're going to sell our house next month.", "We are going to sell our house next month."),
        tr("Ertaga soat uchda shifokorga boraman (kelishilgan).", "I'm seeing the doctor at three tomorrow.", "I am seeing the doctor at three tomorrow.", "I'm seeing the doctor tomorrow at three."),
        tr("Bu imtihondan oʻtolmasligim mumkin.", "I might not pass this exam.", "I may not pass this exam."),
        tr("Kino soat sakkizda tugaydi.", "The film finishes at eight.", "The film ends at eight.", "The film finishes at 8."),
      ],
      fix: [
        fix("I'm sure you are liking this book.", ["I'm sure you'll like this book.", "I'm sure you will like this book."], "Bashorat — will; like -ing olmaydi."),
        fix("It's cold. I'm going to close the window. (shu zahoti qaror)", "It's cold. I'll close the window.", "Shu zahoti qaror — will."),
        fix("We could to visit Bukhara this summer.", "We could visit Bukhara this summer.", "could dan keyin to yoʻq."),
        fix("What time does the meeting starts tomorrow?", "What time does the meeting start tomorrow?", "does dan keyin feʼl -s siz."),
      ],
      order: [order("Are you going to apply for the job?"), order("The bus leaves in ten minutes."), order("I may not have time tomorrow.")],
      speaking: [
        speak("What are your plans for the next holiday?", "Keyingi bayramga qanday rejalaringiz bor?", "I'm going to … . I might also … ."),
        speak("What are you going to do next year?", "Kelasi yili nima qilmoqchisiz?", "I'm going to … . I may also … ."),
        speak("What do you think the world will be like in fifty years?", "Sizningcha, ellik yildan keyin dunyo qanday boʻladi?", "I think people will … . Cars might … ."),
      ],
    },
  }),

  // ── B1-09 Future Continuous
  "B1-09": lesson({
    intro: introOf("B1-09"),
    rules: rulesOf("B1-09"),
    examples: [
      group("moment", "Kelajakdagi lahzada", [ex("At noon tomorrow I['ll be sitting] an exam.", "Ertaga tushda imtihon topshirayotgan boʻlaman."), ex("This time next year we['ll be living] in Tashkent.", "Kelasi yil shu paytda Toshkentda yashayotgan boʻlamiz."), ex("Don't phone at eight. We['ll be having] dinner.", "Soat sakkizda qoʻngʻiroq qilmang. Kechki ovqat qilayotgan boʻlamiz.")]),
      group("neg", "Inkor", [ex("I [won't be working] on Saturday.", "Shanba kuni ishlamayotgan boʻlaman."), ex("She [won't be using] her laptop tonight.", "U bugun kechqurun noutbukidan foydalanmaydi.")]),
      group("q", "Muloyim savol", [ex("[Will] you [be passing] a shop on your way home?", "Uyga ketayotganda biror doʻkon yonidan oʻtasizmi?"), ex("[Will] you [be staying] for dinner?", "Kechki ovqatga qolasizmi?")]),
    ],
    quiz: [
      q("At ten tomorrow I ___ to Samarkand.", "Ertaga soat oʻnda Samarqandga ketayotgan boʻlaman.", ["'ll be driving", "'ll driving", "drive"], 0, "Kelajakdagi lahzada davom etadi: will be + -ing."),
      q("This time next week we ___ on the beach.", "Kelasi hafta shu paytda plyajda yotgan boʻlamiz.", ["'ll be lying", "are lie", "'ll lie being"], 0, "will be lying."),
      q("Don't call me at seven. I ___ my favourite programme.", "Yettida qoʻngʻiroq qilmang. Sevimli koʻrsatuvimni koʻrayotgan boʻlaman.", ["'ll be watching", "watch", "'m watched"], 0, "will be watching."),
      q("___ you be using the printer this afternoon?", "Tushdan keyin printerdan foydalanasizmi?", ["Will", "Are", "Do"], 0, "Muloyim savol: Will you be using…?"),
      q("I won't ___ at home tomorrow evening.", "Ertaga kechqurun uyda boʻlmayman.", ["be", "being", "to be"], 0, "won't + be."),
      q("Qaysi gap toʻgʻri?", "Soat oltida biz poyezdda ketayotgan boʻlamiz.", ["At six we'll be travelling by train.", "At six we'll travelling by train.", "At six we be travelling by train."], 0, "will be + -ing."),
      q("In an hour she ___ her speech.", "Bir soatdan keyin u nutq soʻzlayotgan boʻladi.", ["will be giving", "is give", "will gives"], 0, "Kelajakdagi lahza: will be giving."),
      q("Will you be ___ the car tonight?", "Bugun kechqurun mashinadan foydalanasizmi?", ["using", "use", "used"], 0, "will be + -ing."),
    ],
    practice: {
      translate: [
        tr("Ertaga shu paytda samolyotda uchayotgan boʻlaman.", "This time tomorrow I'll be flying.", "This time tomorrow I will be flying."),
        tr("Soat toʻqqizda dars qilayotgan boʻlaman.", "I'll be studying at nine.", "At nine I'll be studying.", "I will be studying at nine."),
        tr("Bugun kechqurun bizni kutib olasizmi? (muloyim)", "Will you be meeting us this evening?", "Will you be meeting us tonight?"),
        tr("Kelasi oy u (erkak) Londonda ishlayotgan boʻladi.", "Next month he'll be working in London.", "He'll be working in London next month.", "He will be working in London next month."),
      ],
      fix: [
        fix("Tomorrow at five I will work in the garden.", ["Tomorrow at five I'll be working in the garden.", "Tomorrow at five I will be working in the garden."], "Aniq lahzada davom etadi: will be working."),
        fix("We'll be stay at a hotel.", "We'll be staying at a hotel.", "will be + -ing."),
        fix("Will you be come to the meeting?", "Will you be coming to the meeting?", "will be + -ing."),
        fix("She won't working tonight.", "She won't be working tonight.", "won't + be + -ing."),
      ],
      order: [order("What will you be doing at midnight?"), order("I'll be waiting for you outside."), order("They won't be playing tomorrow.")],
      speaking: [
        speak("What will you be doing at this time tomorrow?", "Ertaga shu paytda nima qilayotgan boʻlasiz?", "This time tomorrow I'll be … ."),
        speak("Where will you be living in ten years?", "Oʻn yildan keyin qayerda yashayotgan boʻlasiz?", "I think I'll be living in … . I'll be working as … ."),
        speak("Will you be using your phone this evening? Why?", "Bugun kechqurun telefoningizdan foydalanasizmi? Nima uchun?", "Yes, I'll be … . / No, I won't be using it because … ."),
      ],
    },
  }),

  // ── B1-10 Second Conditional
  "B1-10": lesson({
    intro: introOf("B1-10"),
    rules: rulesOf("B1-10"),
    examples: [
      group("dream", "Xayol", [ex("If I [knew] her number, I [would call] her.", "Uning raqamini bilganimda, qoʻngʻiroq qilardim."), ex("If we [had] a garden, we [would grow] vegetables.", "Bogʻimiz boʻlganida, sabzavot yetishtirardik."), ex("I [would buy] a boat if I [lived] by the sea.", "Dengiz boʻyida yashaganimda, qayiq sotib olardim.")]),
      group("were", "If I were…", [ex("If I [were] you, I [would apologise].", "Men sizning oʻrningizda boʻlsam, uzr soʻrardim."), ex("If she [were] taller, she [could] be a model.", "U balandroq boʻlganida, model boʻla olardi.")]),
      group("q", "Savol", [ex("What [would] you [do] if you [lost] your passport?", "Pasportingizni yoʻqotib qoʻysangiz, nima qilardingiz?"), ex("Where [would] you [live] if you [could] choose?", "Tanlash imkoni boʻlsa, qayerda yashardingiz?")]),
    ],
    quiz: [
      q("If I ___ rich, I would travel around the world.", "Boy boʻlganimda, dunyo boʻylab sayohat qilardim.", ["were", "am", "will be"], 0, "Xayoliy shart: If I were."),
      q("If he studied harder, he ___ the exam.", "Koʻproq oʻqiganida, imtihondan oʻtardi.", ["would pass", "will pass", "passes"], 0, "Natija: would + feʼl."),
      q("What would you do if you ___ a million dollars?", "Million dollar yutib olsangiz, nima qilardingiz?", ["won", "win", "would win"], 0, "if qismida Past Simple: won."),
      q("If I were you, I ___ that job.", "Sizning oʻrningizda boʻlsam, u ishni olardim.", ["'d take", "'ll take", "take"], 0, "Maslahat: If I were you, I'd…"),
      q("Qaysi gap toʻgʻri?", "Mashinam boʻlganida, sizni olib ketardim.", ["If I had a car, I would drive you.", "If I would have a car, I would drive you.", "If I have a car, I would drive you."], 0, "if + Past Simple (had), natija — would."),
      q("She ___ happier if she lived nearer her family.", "Oilasiga yaqinroq yashaganida, baxtliroq boʻlardi.", ["would be", "will be", "is"], 0, "would be."),
      q("If they ___ English, they could get better jobs.", "Ingliz tilini bilishganida, yaxshiroq ish topa olishardi.", ["spoke", "speak", "would speak"], 0, "if qismida Past Simple."),
      q("If it rains tomorrow, we ___ at home.", "Ertaga yomgʻir yogʻsa, uyda qolamiz.", ["'ll stay", "'d stay", "stayed"], 0, "Bu real shart (ehtimoli bor): First Conditional — will."),
    ],
    practice: {
      translate: [
        tr("Vaqtim boʻlganida, sizga yordam berardim.", "If I had time, I would help you.", "If I had time, I'd help you.", "I would help you if I had time.", "I'd help you if I had time."),
        tr("Sizning oʻrningizda boʻlsam, shifokorga borardim.", "If I were you, I'd see a doctor.", "If I were you, I would see a doctor.", "If I were you, I would go to the doctor.", "If I were you, I'd go to the doctor."),
        tr("Ucha olganingizda, qayerga borardingiz?", "If you could fly, where would you go?", "Where would you go if you could fly?"),
        tr("U (erkak) bu yerda yashaganida, uni har kuni koʻrardik.", "If he lived here, we would see him every day.", "If he lived here, we'd see him every day.", "We would see him every day if he lived here."),
      ],
      fix: [
        fix("If I would know the answer, I would tell you.", ["If I knew the answer, I would tell you.", "If I knew the answer, I'd tell you."], "if qismida would yoʻq: If I knew."),
        fix("If I was you, I'll buy it.", ["If I were you, I'd buy it.", "If I were you, I would buy it."], "If I were you, I'd…"),
        fix("If we have more money, we would buy a bigger flat.", ["If we had more money, we would buy a bigger flat.", "If we had more money, we'd buy a bigger flat."], "Xayoliy shart: if + Past Simple."),
        fix("What you would do if you saw a ghost?", "What would you do if you saw a ghost?", "Savol: What would you do…?"),
      ],
      order: [order("If I were taller, I'd play basketball."), order("What would you change if you could?"), order("She would be angry if she knew.")],
      speaking: [
        speak("What would you do if you had a free day tomorrow?", "Ertaga boʻsh kuningiz boʻlsa, nima qilardingiz?", "If I had a free day, I would … ."),
        speak("If you could live in any country, which would you choose?", "Istalgan mamlakatda yashay olganingizda, qaysi birini tanlardingiz?", "If I could live anywhere, I'd choose … because … ."),
        speak("Your friend is always tired. Give advice with 'If I were you'.", "Doʻstingiz doim charchagan. «If I were you» bilan maslahat bering.", "If I were you, I'd … . I wouldn't … ."),
      ],
    },
  }),

  // ── B1-31 Unless and in case (2026-12-08, learner-side audit; on the map after B1-10)
  "B1-31": lesson({
    intro: introOf("B1-31"),
    rules: rulesOf("B1-31"),
    examples: [
      group("unless", "unless", [ex("[Unless] we leave now, we'll be late.", "Hozir chiqmasak, kechikamiz."), ex("You can't park here [unless] you live in this street.", "Shu koʻchada yashamasangiz, bu yerda mashina qoʻya olmaysiz."), ex("I'll be at home all day [unless] my boss calls me.", "Rahbarim chaqirmasa, kun boʻyi uydaman.")]),
      group("incase", "in case", [ex("Take some money [in case] you need a taxi.", "Taksi kerak boʻlib qolsa deb, biroz pul oling."), ex("I'll give you my address [in case] you want to visit.", "Kelmoqchi boʻlib qolsangiz deb, manzilimni beraman."), ex("Save your work often [in case] the computer crashes.", "Kompyuter ishdan chiqib qolsa deb, ishingizni tez-tez saqlang.")]),
      group("ifcase", "if yoki in case?", [ex("I'll buy a cake [if] Aziz comes.", "Aziz kelsa, tort olaman (kelgandan keyin)."), ex("I'll buy a cake [in case] Aziz comes.", "Aziz kelib qolsa deb, tort olib qoʻyaman (oldindan)."), ex("Call me [if] you have a problem.", "Muammo boʻlsa, qoʻngʻiroq qiling.")]),
    ],
    quiz: [
      q("___ you set an alarm, you won't wake up in time.", "Budilnik qoʻymasangiz, vaqtida uygʻonmaysiz.", ["Unless", "If", "In case"], 0, "«…masangiz» — unless (= if … not)."),
      q("I won't call you unless there ___ a problem.", "Muammo boʻlmasa, qoʻngʻiroq qilmayman.", ["is", "isn't", "will be"], 0, "unless dan keyin tasdiq va Present Simple."),
      q("Take a map ___ your phone stops working.", "Telefoningiz ishlamay qolsa deb, xarita oling.", ["in case", "unless", "until"], 0, "Ehtiyot uchun, oldindan — in case."),
      q("We'll eat outside ___ it rains.", "Yomgʻir yogʻmasa, tashqarida ovqatlanamiz.", ["unless", "in case", "if"], 0, "«…masa» — unless."),
      q("I'll write the address down in case I ___ it.", "Unutib qoʻysam deb, manzilni yozib qoʻyaman.", ["forget", "will forget", "forgot"], 0, "in case + Present Simple (kelajak uchun)."),
      q("Qaysi gap toʻgʻri?", "Mashq qilmasangiz, gʻalaba qozonmaysiz.", ["Unless you practise, you won't win.", "Unless you don't practise, you won't win.", "Unless you will practise, you won't win."], 0, "unless ning oʻzi inkor; undan keyin Present Simple."),
      q("You can't get in ___ you have a ticket.", "Chiptangiz boʻlmasa, kira olmaysiz.", ["unless", "in case", "if"], 0, "«…masa» — unless; if bilan: if you don't have a ticket."),
      q("Buy some extra water ___ it's very hot tomorrow.", "Ertaga juda issiq boʻlib qolsa deb, qoʻshimcha suv oling.", ["in case", "unless", "until"], 0, "Oldindan, ehtiyot uchun — in case."),
    ],
    practice: {
      translate: [
        tr("Yomgʻir yogʻmasa, biz piyoda boramiz.", "We'll walk unless it rains.", "Unless it rains, we'll walk.", "We'll go on foot unless it rains.", "Unless it rains, we'll go on foot."),
        tr("Och qolsam deb, sumkamga olma solaman.", "I'll put an apple in my bag in case I get hungry.", "I'm putting an apple in my bag in case I get hungry."),
        tr("Siz rozi boʻlmasangiz, men bu ishni olmayman.", "I won't take this job unless you agree.", "Unless you agree, I won't take this job."),
        tr("Uyda boʻlmay qolsam deb, kalitni qoʻshniga beraman.", "I'll give the key to my neighbour in case I'm not at home.", "I'll give my neighbour the key in case I'm not at home.", "I'll leave the key with my neighbour in case I'm not at home."),
      ],
      fix: [
        fix("Unless you don't study, you'll fail.", ["Unless you study, you'll fail.", "If you don't study, you'll fail."], "unless ning oʻzi inkor — ikkinchi not kerak emas."),
        fix("Take a coat in case it will be cold.", "Take a coat in case it is cold.", "in case + Present Simple."),
        fix("We'll start at nine unless the teacher will be late.", "We'll start at nine unless the teacher is late.", "unless + Present Simple."),
        fix("Keep some cash unless the card doesn't work.", "Keep some cash in case the card doesn't work.", "Ehtiyot uchun — in case; unless «…masa» degani."),
      ],
      order: [order("Let's buy more bread in case guests come."), order("Unless you hurry, we'll miss the start."), order("Don't open the door unless you know the person.")],
      speaking: [
        speak("What do you always carry in case you need it?", "Kerak boʻlib qolsa deb, doim yoningizda nima olib yurasiz?", "I always carry … in case … ."),
        speak("What will you do this weekend unless the weather is bad?", "Havo yomon boʻlmasa, dam olish kunlari nima qilasiz?", "Unless the weather is bad, I'll … ."),
        speak("What can't you do unless you have a passport?", "Pasportingiz boʻlmasa, nima qila olmaysiz?", "You can't … unless you have a passport."),
      ],
    },
  }),
};
