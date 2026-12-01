/**
 * Irregular verbs of the English map (plan docs/reja.md §4 N, 2026-12-01): the forms and Uzbek meanings follow the A1-30
 * rules table (60 verbs) and add the A2 / B1 verbs of the coursebooks' irregular verb lists. Level = when a learner meets
 * the verb (Cambridge A2 Key / B1 Preliminary word lists). Forms with two spellings are written "learnt / learned".
 * Context sentences are our own; each uses only grammar of its level and has one right answer.
 */
export type VerbLevel = "A1" | "A2" | "B1";

export interface IrregularVerb {
  v1: string;
  v2: string;
  v3: string;
  uz: string;
  level: VerbLevel;
}

/** A gap sentence: the learner writes the right form of `verb`. */
export interface VerbSentence {
  en: string;
  uz: string;
  verb: string;
  /** every accepted answer */
  answer: string[];
  level: VerbLevel;
}

const v = (v1: string, v2: string, v3: string, uz: string, level: VerbLevel): IrregularVerb => ({ v1, v2, v3, uz, level });

export const irregularVerbs: IrregularVerb[] = [
  // A1 — the most frequent verbs
  v("be", "was / were", "been", "boʻlmoq", "A1"),
  v("buy", "bought", "bought", "sotib olmoq", "A1"),
  v("come", "came", "come", "kelmoq", "A1"),
  v("do", "did", "done", "qilmoq", "A1"),
  v("drink", "drank", "drunk", "ichmoq", "A1"),
  v("eat", "ate", "eaten", "yemoq", "A1"),
  v("find", "found", "found", "topmoq", "A1"),
  v("fly", "flew", "flown", "uchmoq", "A1"),
  v("get", "got", "got", "olmoq; boʻlmoq", "A1"),
  v("give", "gave", "given", "bermoq", "A1"),
  v("go", "went", "gone", "bormoq", "A1"),
  v("have", "had", "had", "ega boʻlmoq", "A1"),
  v("know", "knew", "known", "bilmoq", "A1"),
  v("make", "made", "made", "yasamoq, tayyorlamoq", "A1"),
  v("meet", "met", "met", "uchrashmoq, tanishmoq", "A1"),
  v("put", "put", "put", "qoʻymoq", "A1"),
  v("read", "read", "read", "oʻqimoq", "A1"),
  v("ride", "rode", "ridden", "minmoq (velosiped, ot)", "A1"),
  v("run", "ran", "run", "yugurmoq", "A1"),
  v("say", "said", "said", "aytmoq", "A1"),
  v("see", "saw", "seen", "koʻrmoq", "A1"),
  v("sing", "sang", "sung", "kuylamoq", "A1"),
  v("sit", "sat", "sat", "oʻtirmoq", "A1"),
  v("sleep", "slept", "slept", "uxlamoq", "A1"),
  v("speak", "spoke", "spoken", "gapirmoq", "A1"),
  v("stand", "stood", "stood", "turmoq (oyoqda)", "A1"),
  v("swim", "swam", "swum", "suzmoq", "A1"),
  v("take", "took", "taken", "olmoq; olib bormoq", "A1"),
  v("tell", "told", "told", "aytib bermoq", "A1"),
  v("think", "thought", "thought", "oʻylamoq", "A1"),
  v("wear", "wore", "worn", "kiymoq, kiyib yurmoq", "A1"),
  v("write", "wrote", "written", "yozmoq", "A1"),
  v("draw", "drew", "drawn", "chizmoq", "A1"),
  v("leave", "left", "left", "ketmoq; qoldirmoq", "A1"),
  v("wake", "woke", "woken", "uygʻonmoq", "A1"),

  // A2
  v("become", "became", "become", "boʻlib qolmoq", "A2"),
  v("begin", "began", "begun", "boshlamoq", "A2"),
  v("break", "broke", "broken", "sindirmoq", "A2"),
  v("bring", "brought", "brought", "olib kelmoq", "A2"),
  v("build", "built", "built", "qurmoq", "A2"),
  v("catch", "caught", "caught", "tutmoq, ushlamoq", "A2"),
  v("choose", "chose", "chosen", "tanlamoq", "A2"),
  v("cost", "cost", "cost", "(narxi) turmoq", "A2"),
  v("cut", "cut", "cut", "kesmoq", "A2"),
  v("drive", "drove", "driven", "(mashina) haydamoq", "A2"),
  v("fall", "fell", "fallen", "yiqilmoq", "A2"),
  v("feel", "felt", "felt", "his qilmoq", "A2"),
  v("forget", "forgot", "forgotten", "unutmoq", "A2"),
  v("grow", "grew", "grown", "oʻsmoq; oʻstirmoq", "A2"),
  v("hear", "heard", "heard", "eshitmoq", "A2"),
  v("hide", "hid", "hidden", "yashirmoq, yashirinmoq", "A2"),
  v("hit", "hit", "hit", "urmoq", "A2"),
  v("hold", "held", "held", "ushlab turmoq", "A2"),
  v("hurt", "hurt", "hurt", "ogʻritmoq, jarohatlamoq", "A2"),
  v("keep", "kept", "kept", "saqlamoq", "A2"),
  v("learn", "learnt / learned", "learnt / learned", "oʻrganmoq", "A2"),
  v("lend", "lent", "lent", "qarzga bermoq", "A2"),
  v("let", "let", "let", "ruxsat bermoq", "A2"),
  v("lose", "lost", "lost", "yoʻqotmoq", "A2"),
  v("mean", "meant", "meant", "anglatmoq", "A2"),
  v("pay", "paid", "paid", "toʻlamoq", "A2"),
  v("ring", "rang", "rung", "jiringlamoq; qoʻngʻiroq qilmoq", "A2"),
  v("sell", "sold", "sold", "sotmoq", "A2"),
  v("send", "sent", "sent", "yubormoq", "A2"),
  v("show", "showed", "shown", "koʻrsatmoq", "A2"),
  v("shut", "shut", "shut", "yopmoq", "A2"),
  v("spend", "spent", "spent", "sarflamoq; oʻtkazmoq", "A2"),
  v("steal", "stole", "stolen", "oʻgʻirlamoq", "A2"),
  v("teach", "taught", "taught", "oʻrgatmoq", "A2"),
  v("throw", "threw", "thrown", "otmoq, uloqtirmoq", "A2"),
  v("understand", "understood", "understood", "tushunmoq", "A2"),
  v("win", "won", "won", "yutmoq, gʻolib boʻlmoq", "A2"),
  v("set", "set", "set", "oʻrnatmoq, qoʻymoq", "A2"),
  v("dream", "dreamt / dreamed", "dreamt / dreamed", "tush koʻrmoq; orzu qilmoq", "A2"),
  v("burn", "burnt / burned", "burnt / burned", "yonmoq; kuydirmoq", "A2"),
  v("fight", "fought", "fought", "urushmoq, kurashmoq", "A2"),
  v("forgive", "forgave", "forgiven", "kechirmoq", "A2"),
  v("light", "lit", "lit", "yoqmoq (olov, chiroq)", "A2"),
  v("shine", "shone", "shone", "porlamoq", "A2"),

  // B1
  v("bend", "bent", "bent", "egmoq, bukmoq", "B1"),
  v("lie", "lay", "lain", "yotmoq", "B1"),
  v("bet", "bet", "bet", "garov oʻynamoq", "B1"),
  v("bite", "bit", "bitten", "tishlamoq", "B1"),
  v("bleed", "bled", "bled", "qon ketmoq", "B1"),
  v("blow", "blew", "blown", "esmoq; puflamoq", "B1"),
  v("deal", "dealt", "dealt", "shugʻullanmoq, hal qilmoq", "B1"),
  v("dig", "dug", "dug", "qazimoq", "B1"),
  v("feed", "fed", "fed", "ovqatlantirmoq, boqmoq", "B1"),
  v("forbid", "forbade", "forbidden", "taqiqlamoq", "B1"),
  v("freeze", "froze", "frozen", "muzlamoq", "B1"),
  v("hang", "hung", "hung", "osmoq, ilmoq", "B1"),
  v("lay", "laid", "laid", "yotqizmoq, qoʻymoq", "B1"),
  v("lead", "led", "led", "boshqarmoq, yetaklamoq", "B1"),
  v("rise", "rose", "risen", "koʻtarilmoq, chiqmoq (quyosh)", "B1"),
  v("seek", "sought", "sought", "izlamoq", "B1"),
  v("shake", "shook", "shaken", "silkitmoq", "B1"),
  v("shoot", "shot", "shot", "otmoq (quroldan); suratga olmoq", "B1"),
  v("shrink", "shrank", "shrunk", "kichraymoq, kirishmoq", "B1"),
  v("sink", "sank", "sunk", "choʻkmoq", "B1"),
  v("slide", "slid", "slid", "sirpanmoq", "B1"),
  v("smell", "smelt / smelled", "smelt / smelled", "hidlamoq; hid taratmoq", "B1"),
  v("spell", "spelt / spelled", "spelt / spelled", "harflab aytmoq", "B1"),
  v("spill", "spilt / spilled", "spilt / spilled", "toʻkib yubormoq", "B1"),
  v("split", "split", "split", "boʻlmoq, ajratmoq", "B1"),
  v("spread", "spread", "spread", "yoymoq, tarqatmoq", "B1"),
  v("stick", "stuck", "stuck", "yopishtirmoq; tiqilib qolmoq", "B1"),
  v("sting", "stung", "stung", "chaqmoq (ari)", "B1"),
  v("strike", "struck", "struck", "urmoq; (soat) zarb qilmoq", "B1"),
  v("swear", "swore", "sworn", "qasam ichmoq; soʻkinmoq", "B1"),
  v("sweep", "swept", "swept", "supurmoq", "B1"),
  v("swing", "swung", "swung", "tebranmoq", "B1"),
  v("tear", "tore", "torn", "yirtmoq", "B1"),
  v("upset", "upset", "upset", "xafa qilmoq", "B1"),
  v("wind", "wound", "wound", "buramoq, oʻramoq", "B1"),
  v("withdraw", "withdrew", "withdrawn", "(pul) yechib olmoq", "B1"),
  v("overcome", "overcame", "overcome", "yengib oʻtmoq", "B1"),
  v("undertake", "undertook", "undertaken", "zimmasiga olmoq", "B1"),
  v("broadcast", "broadcast", "broadcast", "efirga uzatmoq", "B1"),
  v("quit", "quit", "quit", "tashlamoq (ish, odat)", "B1"),
  v("arise", "arose", "arisen", "paydo boʻlmoq, kelib chiqmoq", "B1"),
];

const s = (en: string, uz: string, verb: string, answer: string | string[], level: VerbLevel): VerbSentence => ({ en, uz, verb, answer: Array.isArray(answer) ? answer : [answer], level });

/** Past Simple (V2) and Present Perfect / passive (V3) in context; the verb in brackets is the one to change. */
export const verbSentences: VerbSentence[] = [
  // A1 — Past Simple
  s("Last summer we ___ to Samarkand by train. (go)", "Oʻtgan yozda Samarqandga poyezdda bordik.", "go", "went", "A1"),
  s("I ___ a strange dream last night. (have)", "Kecha kechasi gʻalati tush koʻrdim.", "have", "had", "A1"),
  s("She ___ three cups of tea at breakfast. (drink)", "U nonushtada uch piyola choy ichdi.", "drink", "drank", "A1"),
  s("My father ___ me a new bike for my birthday. (buy)", "Dadam tugʻilgan kunimga yangi velosiped olib berdi.", "buy", "bought", "A1"),
  s("We ___ our teacher at the market yesterday. (see)", "Kecha oʻqituvchimizni bozorda koʻrdik.", "see", "saw", "A1"),
  s("The children ___ a long letter to their grandmother. (write)", "Bolalar buvisiga uzun xat yozishdi.", "write", "wrote", "A1"),
  s("I ___ my keys under the sofa. (find)", "Kalitlarimni divan tagidan topdim.", "find", "found", "A1"),
  s("Aziz ___ home late on Friday. (come)", "Aziz juma kuni uyga kech keldi.", "come", "came", "A1"),
  s("They ___ in a small hotel near the sea. (sleep)", "Ular dengiz yaqinidagi kichik mehmonxonada uxlashdi.", "sleep", "slept", "A1"),
  s("My sister ___ a beautiful song at the party. (sing)", "Singlim bazmda chiroyli qoʻshiq aytdi.", "sing", "sang", "A1"),
  s("We ___ a cake for Mum's birthday. (make)", "Oyimning tugʻilgan kuniga tort tayyorladik.", "make", "made", "A1"),
  s("The bus ___ at seven o'clock. (leave)", "Avtobus soat yettida joʻnab ketdi.", "leave", "left", "A1"),
  // A2 — Past Simple and Present Perfect
  s("I have never ___ in a hot-air balloon. (fly)", "Hech qachon havo sharida uchmaganman.", "fly", "flown", "A2"),
  s("Have you ever ___ a famous person? (meet)", "Hech mashhur odam bilan uchrashganmisiz?", "meet", "met", "A2"),
  s("Somebody has ___ my umbrella! (take)", "Kimdir soyabonimni olib ketibdi!", "take", "taken", "A2"),
  s("He ___ his arm when he was playing football. (break)", "U futbol oʻynayotganda qoʻlini sindirdi.", "break", "broke", "A2"),
  s("I've ___ my passport. I can't find it anywhere. (lose)", "Pasportimni yoʻqotib qoʻydim. Hech qayerdan topolmayapman.", "lose", "lost", "A2"),
  s("The film ___ at eight and finished at ten. (begin)", "Film sakkizda boshlanib, oʻnda tugadi.", "begin", "began", "A2"),
  s("We have already ___ the tickets. (buy)", "Chiptalarni allaqachon sotib oldik.", "buy", "bought", "A2"),
  s("She ___ the window because it was cold. (shut)", "Sovuq boʻlgani uchun u derazani yopdi.", "shut", "shut", "A2"),
  s("Have you ___ the news? (hear)", "Yangilikni eshitdingizmi?", "hear", "heard", "A2"),
  s("My grandfather ___ this house in 1975. (build)", "Bobom bu uyni 1975-yilda qurgan.", "build", "built", "A2"),
  s("I've ___ all my money on books this month. (spend)", "Bu oy hamma pulimni kitobga sarfladim.", "spend", "spent", "A2"),
  s("Our team ___ the match 3–1. (win)", "Jamoamiz oʻyinni 3:1 hisobida yutdi.", "win", "won", "A2"),
  // B1 — Past Perfect and passive
  s("When we arrived, the guests had already ___. (eat)", "Biz kelganimizda mehmonlar ovqatlanib boʻlgan edi.", "eat", "eaten", "B1"),
  s("The thief was ___ near the station. (catch)", "Oʻgʻri vokzal yaqinida qoʻlga olindi.", "catch", "caught", "B1"),
  s("My phone was ___ on the metro. (steal)", "Telefonim metroda oʻgʻirlandi.", "steal", "stolen", "B1"),
  s("The lake had ___ , so we went skating. (freeze)", "Koʻl muzlab qolgan edi, shuning uchun konkida uchgani bordik.", "freeze", "frozen", "B1"),
  s("A dog ___ my brother on the leg. (bite)", "It akamning oyogʻini tishlab oldi.", "bite", "bit", "B1"),
  s("The wind has ___ all the leaves off the trees. (blow)", "Shamol daraxtlardagi hamma barglarni uchirib ketdi.", "blow", "blown", "B1"),
  s("My favourite T-shirt ___ in the wash. (shrink)", "Sevimli futbolkam yuvilganda kirishib qoldi.", "shrink", "shrank", "B1"),
  s("The sun had ___ before we reached the top. (rise)", "Choʻqqiga yetgunimizcha quyosh chiqib boʻlgan edi.", "rise", "risen", "B1"),
  s("Smoking is ___ in all public buildings. (forbid)", "Barcha jamoat binolarida chekish taqiqlangan.", "forbid", "forbidden", "B1"),
  s("Who ___ the class when the teacher was ill? (lead)", "Oʻqituvchi kasal boʻlganda sinfni kim boshqardi?", "lead", "led", "B1"),
  s("The news was ___ on every channel. (broadcast)", "Yangilik hamma kanalda efirga uzatildi.", "broadcast", "broadcast", "B1"),
  s("I've ___ coffee on my homework! (spill)", "Uy vazifamga qahva toʻkib yubordim!", "spill", ["spilt", "spilled"], "B1"),
];
