/**
 * The workbook of each thematic topic (2026-12-01): words with a translation and an example, a reading text, a dialogue
 * with useful phrases, sentences to learn by heart and a model piece of writing. Keyed by the theme id of
 * data/xarita_themes.json. Level A2 (a few A2+ words, always translated); our own texts. No sentence is used twice inside a
 * theme (`npm run validate:lessons`); the sentences to learn also pass the practice checks (`npm run validate:practice`).
 */
/** A sentence to learn by heart. `[ ]` marks the part learners change to fit their own life — in en and uz alike. */
export interface MemorizeItem {
  en: string;
  uz: string;
  /** the level of its words and grammar (docs/daraja-mezoni.md §4) */
  level: "A1" | "A2" | "B1";
}
/** One situation of a theme: ten sentences, from the simplest to the hardest. */
export interface MemorizeGroup {
  /** Uzbek */
  title: string;
  /** Uzbek, optional: how to use the group */
  hint?: string;
  items: MemorizeItem[];
}

export interface ThemeWork {
  words: { en: string; uz: string; example: string }[];
  reading: {
    titleEn: string;
    title: string;
    paragraphs: { en: string; uz: string }[];
    glossary: { en: string; uz: string }[];
    questions: { q: string; a: string }[];
  };
  dialogue: {
    titleEn: string;
    title: string;
    lines: { who: string; en: string; uz: string }[];
    phrases: { en: string; uz: string }[];
  };
  /** five situations × ten sentences (docs/daraja-mezoni.md §4) */
  memorize: MemorizeGroup[];
  writing: {
    /** Uzbek: what to write */
    task: string;
    sample: { en: string; uz: string };
    phrases: string[];
    /** Uzbek: check before you finish */
    checklist: string[];
  };
}

const w = (en: string, uz: string, example: string) => ({ en, uz, example });
const p = (en: string, uz: string) => ({ en, uz });
const line = (who: string, en: string, uz: string) => ({ who, en, uz });
const m = (level: MemorizeItem["level"], en: string, uz: string): MemorizeItem => ({ level, en, uz });
const group = (title: string, items: MemorizeItem[], hint?: string): MemorizeGroup => (hint ? { title, hint, items } : { title, items });

export const englishThemeWork: Record<string, ThemeWork> = {
  // ── 1-hafta: About Myself & Personality
  "about-myself": {
    words: [
      w("name", "ism", "Write your full name at the top of the page."),
      w("age", "yosh", "We are the same age."),
      w("hometown", "tugʻilib oʻsgan shahar", "My hometown is Kokand."),
      w("family", "oila", "I come from a big family."),
      w("friendly", "samimiy, xushmuomala", "Our neighbours are very friendly."),
      w("shy", "uyatchan", "I was shy when I was a child."),
      w("hard-working", "mehnatkash", "My mother is the most hard-working person I know."),
      w("honest", "rostgoʻy, halol", "An honest friend tells you the truth."),
      w("patient", "sabrli", "Teachers need to be patient."),
      w("curious", "qiziquvchan", "Children are curious about everything."),
      w("kind", "mehribon", "It was kind of you to help me."),
      w("funny", "kulgili, quvnoq", "My brother is funny — he always makes us laugh."),
      w("calm", "xotirjam, vazmin", "She stays calm in difficult situations."),
      w("confident", "oʻziga ishongan", "Speaking every day makes you more confident."),
      w("lazy", "dangasa", "I'm a bit lazy on Sundays."),
      w("describe", "tasvirlamoq", "How would you describe yourself?"),
    ],
    reading: {
      titleEn: "Malika and her best friend",
      title: "Malika va uning eng yaqin dugonasi",
      paragraphs: [
        p("My name is Malika and I'm nineteen. I'm from Kokand, a small city in the Fergana Valley, but now I study at a university in Tashkent. I live in a student flat with two other girls.", "Mening ismim Malika, oʻn toʻqqiz yoshdaman. Fargʻona vodiysidagi kichik shahar — Qoʻqondanman, lekin hozir Toshkentdagi universitetda oʻqiyman. Ikki qiz bilan talabalar kvartirasida yashayman."),
        p("People say I'm friendly and hard-working. I think that's true: I like meeting new people, and I never go to bed before I finish my homework. But I'm also a little shy. When I speak English in class, my face goes red!", "Odamlar meni samimiy va mehnatkash deyishadi. Menimcha, bu toʻgʻri: yangi odamlar bilan tanishishni yaxshi koʻraman va uy vazifamni tugatmay turib hech qachon yotmayman. Lekin biroz uyatchanman ham. Darsda inglizcha gapirsam, yuzim qizarib ketadi!"),
        p("My best friend, Dilnoza, is very different from me. She is confident and funny, and she can talk to anyone. She isn't very patient, though — she hates waiting for buses.", "Eng yaqin dugonam Dilnoza mendan juda farq qiladi. U oʻziga ishongan va quvnoq, istalgan odam bilan gaplasha oladi. Ammo unchalik sabrli emas — avtobus kutishni yomon koʻradi."),
        p("We have one thing in common: we are both curious. We love visiting new places and asking questions. Next summer we're going to travel to Khiva together.", "Bizda bitta umumiy jihat bor: ikkalamiz ham qiziquvchanmiz. Yangi joylarga borish va savol berishni yaxshi koʻramiz. Kelasi yoz birga Xivaga sayohat qilmoqchimiz."),
      ],
      glossary: [p("valley", "vodiy"), p("student flat", "talabalar kvartirasi"), p("my face goes red", "yuzim qizarib ketadi"), p("though", "ammo, lekin (gap oxirida)"), p("in common", "umumiy")],
      questions: [
        { q: "Where is Malika from?", a: "She is from Kokand, a small city in the Fergana Valley." },
        { q: "Why does her face go red in class?", a: "Because she is a little shy when she speaks English." },
        { q: "What do Malika and Dilnoza have in common?", a: "They are both curious: they love visiting new places and asking questions." },
      ],
    },
    dialogue: {
      titleEn: "At the English club",
      title: "Ingliz tili klubida tanishuv",
      lines: [
        line("Aziz", "Hi! Is this seat free?", "Salom! Bu joy boʻshmi?"),
        line("Laylo", "Yes, sure. Sit down.", "Ha, albatta. Oʻtiring."),
        line("Aziz", "Thanks. I'm Aziz, by the way. Is this your first time at the club?", "Rahmat. Aytgancha, men Azizman. Klubga birinchi marta keldingizmi?"),
        line("Laylo", "No, it's my third time. I'm Laylo. Nice to meet you.", "Yoʻq, uchinchi marta. Men Laylo. Tanishganimdan xursandman."),
        line("Aziz", "Nice to meet you too. Where are you from, Laylo?", "Men ham xursandman. Qayerdansiz, Laylo?"),
        line("Laylo", "I'm from Samarkand, but I live in Tashkent now. What about you?", "Samarqanddanman, lekin hozir Toshkentda yashayman. Sizchi?"),
        line("Aziz", "I was born here. So, what do you do?", "Men shu yerda tugʻilganman. Xoʻsh, nima ish qilasiz?"),
        line("Laylo", "I'm a nurse. And you?", "Hamshiraman. Siz-chi?"),
        line("Aziz", "I'm studying computer science. What do you like doing in your free time?", "Informatika boʻyicha oʻqiyapman. Boʻsh vaqtingizda nima qilishni yoqtirasiz?"),
        line("Laylo", "I love cooking and reading. And I'm a bit of a film fan.", "Ovqat pishirish va kitob oʻqishni yaxshi koʻraman. Yana biroz kino ishqibozi ham."),
        line("Aziz", "Me too! What kind of films do you like?", "Men ham! Qanday filmlarni yoqtirasiz?"),
        line("Laylo", "Comedies, mostly. I like people who make me laugh.", "Asosan komediyalarni. Meni kuldiradigan odamlarni yoqtiraman."),
      ],
      phrases: [p("By the way, …", "Aytgancha, …"), p("Nice to meet you.", "Tanishganimdan xursandman."), p("What about you?", "Sizchi?"), p("What do you do?", "Nima ish qilasiz?"), p("I'm a bit of a … fan.", "Men biroz … ishqibozi ham hisoblanaman.")],
    },
    memorize: [
      group("Asosiy maʼlumot: ism, yosh, oila", [
        m("A1", "I'm [Dilnoza], but everyone calls me [Dilya].", "Men [Dilnoza]man, lekin hamma meni [Dilya] deb chaqiradi."),
        m("A1", "I'm [twenty-two], and I'm from [Namangan].", "[Yigirma ikki] yoshdaman, [Namangan]danman."),
        m("A1", "I'm the [youngest] child in our family.", "Oilamizda eng [kichik] farzand menman."),
        m("A1", "My parents work at the same [hospital].", "Ota-onam bitta [kasalxona]da ishlashadi."),
        m("A1", "I work in a [shop] near my house.", "Uyim yaqinidagi [doʻkon]da ishlayman."),
        m("A2", "I was born in [Namangan], but I grew up in [Tashkent].", "[Namangan]da tugʻilganman, lekin [Toshkent]da voyaga yetganman."),
        m("A2", "We've lived in this part of the city for [ten years].", "Shaharning shu qismida yashayotganimizga [oʻn yil] boʻldi."),
        m("A2", "I'm very close to my grandmother.", "Buvim bilan juda yaqinman."),
        m("B1", "Since [last summer] I've been working at the [shop].", "[Oʻtgan yoz]dan beri [doʻkon]da ishlayapman."),
        m("B1", "I'm proud of where I come from.", "Qayerdan ekanimdan faxrlanaman."),
      ]),
      group("Xarakterim: kuchli tomonlarim", [
        m("A1", "I'm a happy person — I laugh a lot.", "Men quvnoq odamman — koʻp kulaman."),
        m("A1", "I like meeting people from other countries.", "Boshqa mamlakatlardan kelgan odamlar bilan tanishishni yoqtiraman."),
        m("A1", "I love helping people.", "Odamlarga yordam berishni yaxshi koʻraman."),
        m("A2", "People often say I'm a good listener.", "Odamlar koʻpincha meni yaxshi tinglovchi deyishadi."),
        m("A2", "I make friends easily.", "Oson doʻst orttiraman."),
        m("A2", "I'm a fast learner.", "Yangi narsalarni tez oʻrganaman."),
        m("B1", "I always keep my promises.", "Doim vaʼdamning ustidan chiqaman."),
        m("B1", "I'm the kind of person who likes to plan everything.", "Men hamma narsani oldindan rejalashtirishni yaxshi koʻradigan odamman."),
        m("B1", "My friends can always count on me.", "Doʻstlarim doim menga suyana oladi."),
        m("B1", "I never give up, even when things get difficult.", "Ishlar qiyinlashganda ham hech qachon taslim boʻlmayman."),
      ]),
      group("Ojiz tomonlarim", [
        m("A2", "Saying no is hard for me.", "Men uchun «yoʻq» deyish qiyin."),
        m("A2", "Sometimes I'm too serious.", "Baʼzan haddan tashqari jiddiy boʻlib ketaman."),
        m("A2", "I often forget people's birthdays.", "Odamlarning tugʻilgan kunini tez-tez unutib qoʻyaman."),
        m("A2", "I worry too much about small things.", "Mayda narsalar uchun haddan tashqari xavotirlanaman."),
        m("A2", "My room is never tidy.", "Xonam hech qachon saranjom boʻlmaydi."),
        m("B1", "I get angry quickly, but I calm down quickly too.", "Jahlim tez chiqadi, lekin tez tushadi ham."),
        m("B1", "I should be more patient with my little brother.", "Ukamga nisbatan sabrliroq boʻlishim kerak."),
        m("B1", "I'm not as confident as I look.", "Tashqaridan koʻringanimdek oʻzimga ishongan emasman."),
        m("B1", "I find it hard to talk about my feelings.", "Hissiyotlarim haqida gapirish menga qiyin."),
        m("B1", "I know I'm not perfect, but I'm working on it.", "Mukammal emasligimni bilaman, lekin ustimda ishlayapman."),
      ]),
      group("Didim, odatlarim va oʻzgarishlarim", [
        m("A1", "I hate being late.", "Kechikishni yomon koʻraman."),
        m("A1", "I'm happiest when I'm with my family.", "Oilam bilan birga boʻlganimda oʻzimni eng baxtli his qilaman."),
        m("A1", "I love quiet evenings with a good book.", "Yaxshi kitob bilan oʻtadigan sokin oqshomlarni yaxshi koʻraman."),
        m("A2", "I prefer small groups to big parties.", "Katta bazmlardan koʻra kichik davralarni afzal koʻraman."),
        m("A2", "I'm not a big fan of surprises.", "Kutilmagan syurprizlarni unchalik xushlamayman."),
        m("A2", "I used to be very quiet as a child.", "Bolaligimda juda kamgap edim."),
        m("A2", "I've changed a lot since school.", "Maktabdan keyin ancha oʻzgardim."),
        m("B1", "I take after my mother: we both love talking.", "Oyimga tortganman: ikkalamiz ham gaplashishni yaxshi koʻramiz."),
        m("B1", "I like to try things before I give my opinion.", "Fikr bildirishdan oldin narsani oʻzim sinab koʻrishni yoqtiraman."),
        m("B1", "This year I've been trying to be more organised.", "Bu yil tartibliroq boʻlishga harakat qilyapman."),
      ]),
      group("Tanishuvda: savol va javoblar", [
        m("A1", "Sorry, can you say your name again?", "Kechirasiz, ismingizni yana bir bor ayta olasizmi?"),
        m("A1", "Can you spell that for me, please?", "Buni harflab aytib bera olasizmi?"),
        m("A1", "Do you come from a big family?", "Katta oiladanmisiz?"),
        m("A1", "Is your house far from here?", "Uyingiz bu yerdan uzoqmi?"),
        m("A2", "What do you do for a living?", "Nima ish bilan shugʻullanasiz?"),
        m("A2", "Which city did you grow up in?", "Qaysi shaharda voyaga yetgansiz?"),
        m("A2", "Tell me a bit about yourself.", "Oʻzingiz haqingizda biroz gapirib bering."),
        m("B1", "How would your friends describe you?", "Doʻstlaringiz sizni qanday taʼriflashardi?"),
        m("B1", "I'd describe myself as honest and curious.", "Oʻzimni rostgoʻy va qiziquvchan odam deb taʼriflagan boʻlardim."),
        m("B1", "Nice to meet you — I've heard a lot about you.", "Tanishganimdan xursandman — siz haqingizda koʻp eshitganman."),
      ]),
    ],
    writing: {
      task: "Yangi xorijlik doʻstingizga (pen friend) oʻzingiz haqingizda 80–100 soʻzli xat yozing: ism, yosh, qayerdansiz, oilangiz, xarakteringiz va qiziqishlaringiz.",
      sample: {
        en: "Hi Emma,\nMy name is Jasur and I'm eighteen years old. I live in Namangan, a green city in the east of Uzbekistan, with my parents and two younger sisters.\nI'm a student at a technical college. People say I'm calm and hard-working, but my sisters think I'm too serious! In my free time I play volleyball and read books about history.\nI'd like to improve my English, so I'm looking for a pen friend. Can you tell me about yourself? What do you like doing?\nBest wishes,\nJasur",
        uz: "Salom, Emma!\nMening ismim Jasur, oʻn sakkiz yoshdaman. Oʻzbekiston sharqidagi yashil shahar — Namanganda ota-onam va ikki singlim bilan yashayman.\nTexnikumda oʻqiyman. Odamlar meni vazmin va mehnatkash deyishadi, singillarim esa haddan tashqari jiddiyman deb oʻylashadi! Boʻsh vaqtimda voleybol oʻynayman va tarixga oid kitoblar oʻqiyman.\nIngliz tilimni yaxshilamoqchiman, shuning uchun yozishma doʻsti qidiryapman. Oʻzingiz haqingizda aytib bera olasizmi? Nimani yoqtirasiz?\nEzgu tilaklar bilan,\nJasur",
      },
      phrases: ["I'm … years old.", "I live in … with …", "People say I'm …", "In my free time I …", "I'd like to …", "Best wishes,"],
      checklist: ["Salomlashish (Hi …,) va xayrlashish (Best wishes,) bormi?", "Har bir abzats bitta fikr haqidami (oʻzim — xarakterim — xat maqsadi)?", "Kamida uchta sifat ishlatdingizmi (calm, friendly…)?", "he / she bilan Present Simple feʼliga -s qoʻshdingizmi?"],
    },
  },

  // ── 2-hafta: Daily Routine & Lifestyle
  "daily-routine": {
    words: [
      w("wake up", "uygʻonmoq", "I usually wake up before my alarm."),
      w("get up", "(oʻrnidan) turmoq", "On Sundays I get up late."),
      w("get dressed", "kiyinmoq", "It takes me five minutes to get dressed."),
      w("have breakfast", "nonushta qilmoq", "We have breakfast together at seven."),
      w("commute", "ishga (oʻqishga) qatnov", "My commute takes forty minutes by metro."),
      w("rush hour", "tirbandlik payti", "The buses are full in rush hour."),
      w("do the housework", "uy ishlarini qilmoq", "We share the housework at home."),
      w("cook dinner", "kechki ovqat pishirmoq", "My father cooks dinner on Fridays."),
      w("take a nap", "mizgʻib olmoq", "My grandfather takes a nap after lunch."),
      w("go to bed", "yotmoq", "I try to go to bed before eleven."),
      w("usually", "odatda", "I usually walk to work."),
      w("sometimes", "baʼzan", "I sometimes skip breakfast."),
      w("never", "hech qachon", "I never drink coffee after six."),
      w("healthy", "sogʻlom", "A healthy breakfast gives you energy."),
      w("habit", "odat", "Drinking water in the morning is a good habit."),
      w("routine", "kun tartibi", "I feel better when I have a routine."),
    ],
    reading: {
      titleEn: "A day in the life of a baker",
      title: "Novvoyning bir kuni",
      paragraphs: [
        p("Rustam is a baker in the old part of Bukhara. His day starts when most people are still sleeping. He wakes up at three o'clock, gets dressed quickly and walks to his bakery. There is no rush hour at that time — the streets are empty and quiet.", "Rustam — Buxoroning eski qismidagi novvoy. Uning kuni koʻpchilik hali uxlab yotganda boshlanadi. U soat uchda uygʻonadi, tezda kiyinadi va novvoyxonasiga piyoda boradi. Bu paytda tirbandlik yoʻq — koʻchalar boʻm-boʻsh va jim."),
        p("By four o'clock the tandoor is hot. Rustam and his son make the dough and bake about five hundred round loaves every morning. At seven the first customers arrive. Some of them have bought bread here for twenty years.", "Soat toʻrtga kelib tandir qiziydi. Rustam oʻgʻli bilan xamir qorib, har kuni ertalab besh yuzga yaqin dumaloq non yopadi. Yettida birinchi xaridorlar keladi. Ulardan baʼzilari bu yerdan yigirma yildan beri non oladi."),
        p("Rustam finishes work at one o'clock. After lunch he usually takes a nap, and in the evening he plays chess with his neighbours. He never stays up late. 'My routine is hard,' he says, 'but I love the smell of fresh bread. It's the best start to any day.'", "Rustam ishni soat birda tugatadi. Tushlikdan keyin odatda mizgʻib oladi, kechqurun esa qoʻshnilari bilan shaxmat oʻynaydi. U hech qachon kechgacha bedor oʻtirmaydi. «Kun tartibim ogʻir, — deydi u, — lekin yangi non hidini yaxshi koʻraman. Bu har qanday kunning eng yaxshi boshlanishi»."),
      ],
      glossary: [p("baker / bakery", "novvoy / novvoyxona"), p("dough", "xamir"), p("loaf (loaves)", "non (dona)"), p("customer", "xaridor"), p("stay up late", "kechgacha uxlamay oʻtirmoq"), p("smell", "hid")],
      questions: [
        { q: "What time does Rustam wake up?", a: "At three o'clock." },
        { q: "How many loaves do they bake every morning?", a: "About five hundred." },
        { q: "What does he do in the evening?", a: "He plays chess with his neighbours." },
      ],
    },
    dialogue: {
      titleEn: "Morning in a student flat",
      title: "Talabalar kvartirasida tong",
      lines: [
        line("Sardor", "Morning! You're up early.", "Xayrli tong! Erta turibsan-ku."),
        line("Bobur", "Yeah, I've got an exam at nine. Is there any coffee?", "Ha, soat toʻqqizda imtihonim bor. Qahva bormi?"),
        line("Sardor", "There's some in the kitchen. Do you always get up this early?", "Oshxonada bor. Doim shunday erta turasanmi?"),
        line("Bobur", "No way! I usually sleep until eight. What about you?", "Qayoqda! Odatda sakkizgacha uxlayman. Sen-chi?"),
        line("Sardor", "I get up at six every day. I go for a run before work.", "Men har kuni oltida turaman. Ishdan oldin yugurib kelaman."),
        line("Bobur", "Every day? Even in winter?", "Har kunimi? Qishda ham-a?"),
        line("Sardor", "Even in winter. It wakes me up better than coffee.", "Qishda ham. Bu meni qahvadan yaxshiroq uygʻotadi."),
        line("Bobur", "I don't know how you do it. I need two cups just to open my eyes.", "Buni qanday eplashingni bilmayman. Menga koʻzimni ochish uchun ikki piyola kerak."),
        line("Sardor", "It's a habit. After two weeks, it gets easy.", "Bu odat. Ikki haftadan keyin osonlashadi."),
        line("Bobur", "Maybe I'll try it… after my exams.", "Balki sinab koʻrarman… imtihonlardan keyin."),
        line("Sardor", "That's what you said last month!", "Oʻtgan oy ham shunday degan eding!"),
      ],
      phrases: [p("You're up early.", "Erta turibsiz-ku."), p("No way!", "Qayoqda! / Yoʻgʻ-e!"), p("I go for a run.", "Yugurib kelaman."), p("I don't know how you do it.", "Buni qanday eplashingizni bilmayman."), p("That's what you said last …!", "Oʻtgan … ham shunday degan edingiz!")],
    },
    memorize: [
      group("Ertalab", [
        m("A1", "Mornings are the busiest time in our house.", "Uyimizda eng qizgʻin payt — ertalab."),
        m("A1", "I have a quick shower and get dressed.", "Tezgina dush qabul qilib, kiyinaman."),
        m("A1", "I always have tea with breakfast.", "Nonushtada doim choy ichaman."),
        m("A2", "The first thing I do is look at my phone.", "Ertalab birinchi qiladigan ishim — telefonimga qarash."),
        m("A2", "My alarm goes off at [half past six].", "Budilnigim [olti yarim]da jiringlaydi."),
        m("A2", "I usually get up at [seven] on weekdays.", "Ish kunlari odatda soat [yetti]da turaman."),
        m("A2", "I'm not a morning person.", "Men erta turishni yoqtiradiganlardan emasman."),
        m("A2", "I always make my bed before I leave.", "Uydan chiqishdan oldin doim oʻrnimni yigʻishtiraman."),
        m("B1", "I like to get everything ready the night before.", "Hamma narsani bir kun oldin, kechqurun tayyorlab qoʻyishni yoqtiraman."),
        m("B1", "If I didn't have an alarm, I'd sleep until lunch.", "Budilnik boʻlmaganida, tushgacha uxlagan boʻlardim."),
      ]),
      group("Kun davomida: yoʻl va ish", [
        m("A1", "I have lunch at my desk most days.", "Koʻp kunlari tushlikni ish stolimda qilaman."),
        m("A2", "I catch the bus at the end of our street.", "Avtobusga koʻchamiz oxiridagi bekatdan chiqaman."),
        m("A2", "It takes me [half an hour] to get to work.", "Ishga yetib borishim uchun [yarim soat] ketadi."),
        m("A2", "The traffic is terrible in the morning.", "Ertalab tirbandlik dahshatli boʻladi."),
        m("A2", "On weekdays I'm always in a hurry.", "Ish kunlari doim shoshib yuraman."),
        m("A2", "I take a short break every two hours.", "Har ikki soatda qisqa tanaffus qilaman."),
        m("A2", "I'm running late — I'll be there in ten minutes.", "Kechikyapman — oʻn daqiqada yetib boraman."),
        m("B1", "If I leave after eight, I get stuck in traffic.", "Sakkizdan keyin chiqsam, tirbandlikda qolib ketaman."),
        m("B1", "I'd rather walk than wait for a crowded bus.", "Odam tiqilib ketgan avtobusni kutgandan koʻra piyoda yurganim maʼqul."),
        m("B1", "My boss doesn't mind if I come in a bit late.", "Biroz kechroq kelsam, rahbarim qarshilik qilmaydi."),
      ]),
      group("Kechqurun va dam olish kunlari", [
        m("A1", "I'm usually home by [seven].", "Odatda soat [yetti]gacha uyga qaytaman."),
        m("A1", "After dinner we drink tea and talk.", "Kechki ovqatdan keyin choy ichib, suhbatlashamiz."),
        m("A1", "Sunday is cleaning day in our house.", "Bizning uyda yakshanba — tozalash kuni."),
        m("A2", "Dinner is the only time we're all at home.", "Kechki ovqat — hammamiz uyda boʻladigan yagona payt."),
        m("A2", "Every Saturday the whole family meets at my grandma's.", "Har shanba butun oila buvimnikida yigʻiladi."),
        m("A2", "At weekends I like to sleep in.", "Dam olish kunlari uzoqroq uxlashni yaxshi koʻraman."),
        m("A2", "Weekends go by so fast.", "Dam olish kunlari juda tez oʻtib ketadi."),
        m("A2", "I usually do the shopping on Saturday morning.", "Odatda xaridni shanba kuni ertalab qilaman."),
        m("B1", "By the time I get home, I'm too tired to cook.", "Uyga yetib kelgunimcha shunchalik charchaymanki, ovqat qilishga holim qolmaydi."),
        m("B1", "I wish I had more time for my family.", "Qani endi oilam uchun koʻproq vaqtim boʻlsa."),
      ]),
      group("Odatlar va sogʻlom turmush", [
        m("A1", "I eat a lot of fruit and vegetables.", "Koʻp meva va sabzavot yeyman."),
        m("A1", "I try to go for a walk every evening.", "Har kech sayr qilishga harakat qilaman."),
        m("A2", "I'd like to spend less time on my phone.", "Telefonda kamroq vaqt oʻtkazishni istardim."),
        m("A2", "I hardly ever eat fast food.", "Fast-fudni deyarli hech qachon yemayman."),
        m("A2", "I drink at least two litres of water a day.", "Kuniga kamida ikki litr suv ichaman."),
        m("A2", "I cook at home to save money.", "Pul tejash uchun uyda ovqat qilaman."),
        m("B1", "Without eight hours of sleep, I'm in a bad mood.", "Sakkiz soat uxlamasam, kayfiyatim yomon boʻladi."),
        m("B1", "I've got into the habit of reading before bed.", "Yotishdan oldin kitob oʻqishni odat qilib oldim."),
        m("B1", "I've given up sugar in my tea.", "Choyga shakar solishni tashladim."),
        m("B1", "Since [January] I've been going to bed earlier.", "[Yanvar]dan beri ertaroq yotyapman."),
      ]),
      group("Suhbatda: savol va javoblar", [
        m("A1", "What time do you finish work?", "Ishni soat nechada tugatasiz?"),
        m("A1", "Do you walk to work or take the bus?", "Ishga piyoda borasizmi yoki avtobusdami?"),
        m("A1", "Do you have breakfast every day?", "Har kuni nonushta qilasizmi?"),
        m("A1", "Where do you usually have lunch?", "Odatda qayerda tushlik qilasiz?"),
        m("A1", "What's your busiest day of the week?", "Haftaning qaysi kuni eng band boʻlasiz?"),
        m("A2", "How long is your journey to work?", "Ishga yoʻlingiz qancha vaqt oladi?"),
        m("A2", "What do you do to stay healthy?", "Sogʻlom boʻlish uchun nima qilasiz?"),
        m("B1", "Tell me about a typical day in your life.", "Odatiy bir kuningiz haqida gapirib bering."),
        m("B1", "Have you always been a morning person?", "Doim erta turadigan odam boʻlganmisiz?"),
        m("B1", "Is there anything you'd like to change about your routine?", "Kun tartibingizda biror narsani oʻzgartirishni istarmidingiz?"),
      ]),
    ],
    writing: {
      task: "Kundalik hayotingiz haqida 100–120 soʻzli matn yozing: ish (oʻqish) kuni va dam olish kuni qanday oʻtadi, bitta yaxshi va bitta yomon odatingiz.",
      sample: {
        en: "My weekdays are busy. I get up at half past six, have a quick breakfast and take the metro to university. My first lesson starts at eight, and I usually stay there until three. In the afternoon I do my homework and help my mother with the housework.\nWeekends are different. I sleep in until nine, then I meet my friends or visit my grandparents in the village. On Sunday evening I plan the next week.\nI have one good habit: I go for a walk every evening. But I also have a bad one — I spend too much time on my phone before bed. I'd like to change that.",
        uz: "Ish kunlarim band oʻtadi. Olti yarimda turaman, tezda nonushta qilib, metroda universitetga boraman. Birinchi darsim sakkizda boshlanadi va odatda u yerda uchgacha qolaman. Tushdan keyin uy vazifamni qilaman va onamga uy ishlarida yordam beraman.\nDam olish kunlari boshqacha. Toʻqqizgacha uxlayman, keyin doʻstlarim bilan uchrashaman yoki qishloqdagi buvim va bobomni koʻrgani boraman. Yakshanba kechqurun kelasi haftani rejalashtiraman.\nBitta yaxshi odatim bor: har kech sayr qilaman. Lekin yomon odatim ham bor — yotishdan oldin telefonda juda koʻp vaqt oʻtkazaman. Buni oʻzgartirmoqchiman.",
      },
      phrases: ["On weekdays I …", "At weekends …", "I usually / sometimes / never …", "In the afternoon / evening …", "One good habit I have is …", "I'd like to change …"],
      checklist: ["Odat va kun tartibi — Present Simple bilanmi?", "usually, sometimes, never feʼldan oldin turibdimi (I usually walk)?", "Vaqt predloglari toʻgʻrimi: at seven, on Sunday, in the evening?", "Gaplar bogʻlanganmi: then, after that, but?"],
    },
  },

  // ── 3-hafta: Education & Future Plans
  "education-future": {
    words: [
      w("subject", "fan (oʻquv)", "My favourite subject is biology."),
      w("exam", "imtihon", "I've got three exams next week."),
      w("pass an exam", "imtihondan oʻtmoq", "She passed her driving test the first time."),
      w("fail", "(imtihondan) yiqilmoq", "Don't worry if you fail — try again."),
      w("degree", "oliy maʼlumot diplomi", "He has a degree in economics."),
      w("graduate", "oʻqishni bitirmoq", "I'm going to graduate next summer."),
      w("scholarship", "grant, stipendiya", "She won a scholarship to study in Korea."),
      w("career", "kasb yoʻli, martaba", "Teaching is a good career for patient people."),
      w("goal", "maqsad", "My goal is to speak English fluently."),
      w("plan", "reja", "Have you got any plans for the summer?"),
      w("dream", "orzu", "Her dream is to open a small café."),
      w("improve", "yaxshilamoq", "Reading every day will improve your vocabulary."),
      w("skill", "koʻnikma", "Computer skills are important in every job."),
      w("apply for", "(ish, oʻqish uchun) hujjat topshirmoq", "I'm going to apply for a job at a bank."),
      w("timetable", "dars jadvali", "Our timetable changes every term."),
      w("homework", "uy vazifasi", "We get a lot of homework on Fridays."),
    ],
    reading: {
      titleEn: "Choosing a future",
      title: "Kelajakni tanlash",
      paragraphs: [
        p("When Kamola finished school, she didn't know what to study. Her parents wanted her to become a doctor, but she was more interested in languages. 'I was good at biology,' she remembers, 'but I loved English lessons much more.'", "Kamola maktabni bitirganda nima oʻqishni bilmasdi. Ota-onasi uning shifokor boʻlishini xohlardi, lekin u koʻproq tillarga qiziqardi. «Biologiyani yaxshi bilardim, — deb eslaydi u, — lekin ingliz tili darslarini ancha koʻproq yaxshi koʻrardim»."),
        p("In the end, she decided to apply to a university in Tashkent to study English and translation. The entrance exam was difficult, and she studied for months. She passed, and she even won a scholarship.", "Oxiri u Toshkentdagi universitetga ingliz tili va tarjimonlik boʻyicha hujjat topshirishga qaror qildi. Kirish imtihoni qiyin edi, u oylab tayyorlandi. Imtihondan oʻtdi va hatto grant ham yutdi."),
        p("Now Kamola is in her third year. She translates documents for a travel company at weekends to get experience. Her goal is to become a conference interpreter.", "Hozir Kamola uchinchi kursda. Tajriba orttirish uchun dam olish kunlari bir sayyohlik kompaniyasiga hujjatlar tarjima qiladi. Uning maqsadi — konferensiya tarjimoni boʻlish."),
        p("'My advice is simple,' she says. 'Choose something you enjoy. If you love your subject, you won't mind working hard. And don't be afraid to change your plans — mine changed three times!'", "«Maslahatim oddiy, — deydi u. — Yoqtirgan narsangizni tanlang. Faningizni sevsangiz, qattiq ishlashga ham qarshi boʻlmaysiz. Rejalaringizni oʻzgartirishdan qoʻrqmang — meniki uch marta oʻzgargan!»"),
      ],
      glossary: [p("translation", "tarjima, tarjimonlik"), p("entrance exam", "kirish imtihoni"), p("experience", "tajriba"), p("interpreter", "ogʻzaki tarjimon"), p("advice", "maslahat"), p("be afraid", "qoʻrqmoq")],
      questions: [
        { q: "What did Kamola's parents want her to be?", a: "A doctor." },
        { q: "What did she win after the entrance exam?", a: "A scholarship." },
        { q: "What does she do at weekends?", a: "She translates documents for a travel company." },
      ],
    },
    dialogue: {
      titleEn: "After the exam",
      title: "Imtihondan keyin",
      lines: [
        line("Nodir", "So, how was the exam?", "Xoʻsh, imtihon qanday oʻtdi?"),
        line("Zarina", "Better than I expected! I think I've passed. How about you?", "Kutganimdan yaxshi! Menimcha, oʻtdim. Sizda-chi?"),
        line("Nodir", "Not bad. The last question was really hard, though.", "Yomon emas. Lekin oxirgi savol juda qiyin edi."),
        line("Zarina", "Yes, I didn't finish it either. Anyway, it's over! What are you going to do in the summer?", "Ha, men ham uni tugatolmadim. Nima boʻlsa ham, tugadi! Yozda nima qilmoqchisiz?"),
        line("Nodir", "I'm going to work in my uncle's shop. I want to save some money for a laptop.", "Amakimning doʻkonida ishlayman. Noutbukka pul yigʻmoqchiman."),
        line("Zarina", "That's a good idea. I'm thinking of doing an English course in Tashkent.", "Yaxshi fikr. Men Toshkentda ingliz tili kursiga borishni oʻylayapman."),
        line("Nodir", "Really? What do you want to do after university?", "Rostdanmi? Universitetdan keyin nima qilmoqchisiz?"),
        line("Zarina", "I'd love to work for an international company. What about you?", "Xalqaro kompaniyada ishlashni juda xohlardim. Sizchi?"),
        line("Nodir", "I'm not sure yet. Maybe I'll be a teacher, like my mother.", "Hali aniq bilmayman. Balki onam kabi oʻqituvchi boʻlarman."),
        line("Zarina", "You'd be a great teacher. You're so patient!", "Siz ajoyib oʻqituvchi boʻlardingiz. Juda sabrlisiz!"),
        line("Nodir", "Thanks! Let's see what happens.", "Rahmat! Koʻramiz-da, nima boʻlarkin."),
      ],
      phrases: [p("Better than I expected!", "Kutganimdan yaxshi!"), p("How about you?", "Sizda-chi?"), p("Anyway, …", "Nima boʻlsa ham, …"), p("I'm thinking of …ing.", "…ni oʻylayapman."), p("Let's see what happens.", "Koʻramiz-da, nima boʻlarkin.")],
    },
    memorize: [
      group(
        "Qayerda va nimani oʻqiyman",
        [
          m("A1", "I go to school number [110] in [Chilanzar].", "[Chilonzor]dagi [110]-maktabda oʻqiyman."),
          m("A1", "At school I love [history] lessons.", "Maktabda [tarix] darslarini juda yaxshi koʻraman."),
          m("A1", "I finish school in [May].", "Maktabni [may]da bitiraman."),
          m("A2", "I'm in the [eleventh] grade.", "[Oʻn birinchi] sinfda oʻqiyman."),
          m("A2", "I'm in my [second] year at university.", "Universitetning [ikkinchi] kursida oʻqiyman."),
          m("A2", "I'm studying to become an [engineer].", "[Muhandis] boʻlish uchun oʻqiyapman."),
          m("B1", "I graduated from university [last year].", "[Oʻtgan yili] universitetni tamomladim."),
          m("B1", "I'm the first in my family to go to university.", "Oilamizda universitetga birinchi boʻlib kirgan — men."),
          m("B1", "It's [two years] since I started studying [economics].", "[Iqtisodiyot]ni oʻrgana boshlaganimga [ikki yil] boʻldi."),
          m("B1", "If I could choose again, I'd study [medicine].", "Qaytadan tanlash imkonim boʻlganida, [tibbiyot]ni tanlagan boʻlardim."),
        ],
        "Maktab oʻquvchisi, talaba yoki bitiruvchi — oʻzingizga mos gaplarni oling.",
      ),
      group("Darslar va imtihonlar", [
        m("A1", "We have a test every Friday.", "Har juma test yozamiz."),
        m("A1", "Our teacher makes every lesson interesting.", "Ustozimiz har bir darsni qiziqarli oʻtadi."),
        m("A1", "I study in the library because it's quiet.", "Kutubxonada oʻqiyman, chunki u yer jimjit."),
        m("A2", "I've got an exam tomorrow, so I can't come.", "Ertaga imtihonim bor, shuning uchun kela olmayman."),
        m("A2", "I need to get a good score in the exam.", "Imtihondan yuqori ball olishim kerak."),
        m("A2", "We have to hand in our project on Monday.", "Loyihamizni dushanba kuni topshirishimiz kerak."),
        m("A2", "I passed all my exams this term!", "Bu semestrda hamma imtihonlardan oʻtdim!"),
        m("B1", "I stayed up all night studying.", "Tun boʻyi uxlamay dars tayyorladim."),
        m("B1", "Maths has never been my strong point.", "Matematika hech qachon kuchli tomonim boʻlmagan."),
        m("B1", "Our exams are marked by teachers from another school.", "Imtihonlarimizni boshqa maktab oʻqituvchilari tekshiradi."),
      ]),
      group("Til oʻrganish", [
        m("A1", "I learn ten new words every day.", "Har kuni oʻnta yangi soʻz yodlayman."),
        m("A2", "Speaking is harder for me than reading.", "Men uchun gapirish oʻqishdan koʻra qiyinroq."),
        m("A2", "I listen to English songs and write down new words.", "Inglizcha qoʻshiqlar tinglab, yangi soʻzlarni yozib boraman."),
        m("A2", "I'm taking extra lessons in English.", "Ingliz tilidan qoʻshimcha darslarga qatnayapman."),
        m("A2", "My teacher says I need more practice.", "Ustozim menga koʻproq mashq kerakligini aytadi."),
        m("A2", "I learn better with pictures than with long texts.", "Uzun matnlardan koʻra rasmlar bilan yaxshiroq oʻrganaman."),
        m("A2", "The university asks for at least [6.5] in IELTS.", "Universitet IELTSdan kamida [6.5] ball talab qiladi."),
        m("B1", "Dates and names just don't stay in my head.", "Sanalar va ismlar boshimda qolmaydi."),
        m("B1", "Learning English opens a lot of doors.", "Ingliz tilini bilish koʻp eshiklarni ochadi."),
        m("B1", "Since [September] I've been preparing for IELTS.", "[Sentabr]dan beri IELTSga tayyorlanyapman."),
      ]),
      group(
        "Kelajak rejalari va orzular",
        [
          m("A1", "I want to work in [IT].", "[IT] sohasida ishlamoqchiman."),
          m("A1", "I'd like to teach children one day.", "Bir kun kelib bolalarga dars berishni istardim."),
          m("A2", "In [June] I'm taking the IELTS exam.", "[Iyun]da IELTS imtihonini topshiraman."),
          m("A2", "I haven't decided what to do after school.", "Maktabdan keyin nima qilishimni hali hal qilmadim."),
          m("A2", "My parents hope I'll become a [lawyer].", "Ota-onam [yurist] boʻlishimni umid qilishadi."),
          m("A2", "I might work for a year before I start university.", "Universitetga kirishdan oldin bir yil ishlashim ham mumkin."),
          m("B1", "I dream of studying abroad.", "Chet elda oʻqishni orzu qilaman."),
          m("B1", "In five years' time I'd like to have my own business.", "Besh yildan keyin oʻz biznesimga ega boʻlishni istardim."),
          m("B1", "My aim is to find a job where I can use my English.", "Maqsadim — ingliz tilimni ishlata oladigan ish topish."),
          m("B1", "If I got a free place at university, my parents would be so happy.", "Universitetga grant asosida kirsam, ota-onam juda xursand boʻlishardi."),
        ],
        "Orzu va rejalar har kimda har xil — oʻzingiznikiga yaqinini tanlang.",
      ),
      group("Darsda va suhbatda: savollar", [
        m("A1", "What does this word mean?", "Bu soʻz nimani anglatadi?"),
        m("A1", "What's this called in English?", "Bu inglizcha nima deyiladi?"),
        m("A1", "Sorry, I don't understand this part.", "Kechirasiz, bu qismini tushunmadim."),
        m("A2", "Can I borrow your pen for a minute?", "Ruchkangizni bir daqiqaga olib tursam boʻladimi?"),
        m("A2", "Can you explain that again, please?", "Buni yana bir bor tushuntirib bera olasizmi?"),
        m("A2", "Will this be in the exam?", "Bu imtihonda chiqadimi?"),
        m("A2", "Which university are you going to apply to?", "Qaysi universitetga hujjat topshirmoqchisiz?"),
        m("B1", "Why did you decide to study [law]?", "Nega aynan [huquqshunoslik]ni oʻqishga qaror qildingiz?"),
        m("B1", "Do you know when the results will come out?", "Natijalar qachon chiqishini bilasizmi?"),
        m("B1", "Where do you see yourself in five years?", "Besh yildan keyin oʻzingizni qayerda koʻrasiz?"),
      ]),
    ],
    writing: {
      task: "«Mening kelajak rejalarim» mavzusida 100–120 soʻzli insho yozing: hozir nima oʻqiyapsiz va nima uchun, bir yildan va besh yildan keyingi rejalaringiz.",
      sample: {
        en: "At the moment I'm in my last year at school. My favourite subjects are maths and physics, so I'm going to apply to a technical university in Tashkent. The entrance exams are in July, and I'm studying hard every day.\nAfter university I'd like to work as an engineer. I'm interested in green energy, especially solar power, because Uzbekistan has a lot of sunny days.\nIn five years' time I hope to have a good job and maybe study for a master's degree abroad. That's why I'm learning English now. It won't be easy, but I'm sure it will be worth it.",
        uz: "Hozir maktabning oxirgi sinfidaman. Eng sevimli fanlarim — matematika va fizika, shuning uchun Toshkentdagi texnika universitetiga hujjat topshirmoqchiman. Kirish imtihonlari iyulda, har kuni astoydil tayyorlanyapman.\nUniversitetdan keyin muhandis boʻlib ishlashni istardim. Yashil energetikaga, ayniqsa quyosh energiyasiga qiziqaman, chunki Oʻzbekistonda quyoshli kunlar koʻp.\nBesh yildan keyin yaxshi ishim boʻlishini va balki chet elda magistraturada oʻqishni umid qilaman. Shuning uchun hozir ingliz tilini oʻrganyapman. Oson boʻlmaydi, lekin bunga arziydi, deb ishonaman.",
      },
      phrases: ["At the moment I'm …", "I'm going to …", "I'd like to work as …", "I hope to …", "In five years' time …", "That's why …"],
      checklist: ["Kelajak shakllari oʻz joyidami: going to — reja, would like / hope — orzu, will — bashorat?", "Har abzats — bitta vaqt: hozir, yaqin kelajak, uzoq kelajak?", "Sababni aytdingizmi: because, so, that's why?", "Insho oxirida xulosa gap bormi?"],
    },
  },

  // ── 4-hafta: Hobbies, Interests & Entertainment
  hobbies: {
    words: [
      w("hobby", "sevimli mashgʻulot", "Photography has been my hobby since I was twelve."),
      w("free time", "boʻsh vaqt", "What do you do in your free time?"),
      w("enjoy", "zavq olmoq, yoqtirmoq", "I really enjoy cooking for my friends."),
      w("be interested in", "…ga qiziqmoq", "My brother is interested in old cars."),
      w("be into", "…ga berilgan boʻlmoq (ogʻzaki)", "I'm really into Korean dramas at the moment."),
      w("collect", "yigʻmoq, kolleksiya qilmoq", "My grandfather collects old coins."),
      w("join a club", "toʻgarakka yozilmoq", "I joined a chess club last month."),
      w("series", "serial", "We watched the whole series in one weekend."),
      w("concert", "konsert", "The concert was cancelled because of the rain."),
      w("exhibition", "koʻrgazma", "There's a photo exhibition at the museum."),
      w("relax", "dam olmoq, hordiq chiqarmoq", "Music helps me relax after work."),
      w("exciting", "hayajonli", "The last match was really exciting."),
      w("boring", "zerikarli", "I find shopping boring."),
      w("prefer", "afzal koʻrmoq", "I prefer books to films."),
      w("team", "jamoa", "Which team do you support?"),
      w("instrument", "cholgʻu asbobi", "Do you play an instrument?"),
    ],
    reading: {
      titleEn: "The dutar club",
      title: "Dutor toʻgaragi",
      paragraphs: [
        p("Every Thursday evening, a small room at the Youth Centre in Fergana fills with music. This is the dutar club, and its members are aged from ten to sixty-five.", "Har payshanba kuni kechqurun Fargʻonadagi Yoshlar markazining kichik xonasi musiqaga toʻladi. Bu — dutor toʻgaragi, uning aʼzolari oʻn yoshdan oltmish besh yoshgacha."),
        p("Jahongir, a 23-year-old programmer, joined the club last year. 'I spend all day in front of a screen,' he explains. 'I wanted a hobby that was completely different. When I play, I forget about work.'", "Yigirma uch yoshli dasturchi Jahongir toʻgarakka oʻtgan yili yozildi. «Kun boʻyi ekran qarshisida oʻtiraman, — tushuntiradi u. — Butunlay boshqacha mashgʻulot istadim. Chalayotganimda ishni unutaman»."),
        p("The club's teacher, Ustoz Hakim, has played the dutar for more than forty years. He believes anyone can learn. 'You don't need talent,' he says with a smile. 'You need patience and twenty minutes a day.'", "Toʻgarak ustozi Hakim aka qirq yildan ortiq dutor chaladi. U har kim oʻrgana oladi, deb hisoblaydi. «Isteʼdod shart emas, — deydi u jilmayib. — Sabr va kuniga yigirma daqiqa kerak»."),
        p("The members don't only practise. Twice a year they give a concert for their families, and last spring they played at a festival in Tashkent. 'It was the most exciting day of my life,' says Jahongir. 'I was so nervous, but the audience loved it.'", "Aʼzolar faqat mashq qilish bilan cheklanmaydi. Yiliga ikki marta oilalari uchun konsert berishadi, oʻtgan bahorda esa Toshkentdagi festivalda chalishdi. «Bu hayotimdagi eng hayajonli kun edi, — deydi Jahongir. — Juda hayajonlandim, lekin tomoshabinlarga yoqdi»."),
      ],
      glossary: [p("dutar", "dutor (ikki torli cholgʻu)"), p("member", "aʼzo"), p("screen", "ekran"), p("completely", "butunlay"), p("talent", "isteʼdod"), p("audience", "tomoshabinlar")],
      questions: [
        { q: "When does the club meet?", a: "Every Thursday evening." },
        { q: "Why did Jahongir join the club?", a: "He wanted a hobby that was completely different from his work." },
        { q: "What do you need to learn the dutar, according to the teacher?", a: "Patience and twenty minutes a day." },
      ],
    },
    dialogue: {
      titleEn: "Plans for Saturday",
      title: "Shanba kuni uchun reja",
      lines: [
        line("Shahzod", "Are you doing anything on Saturday?", "Shanba kuni biror ishing bormi?"),
        line("Madina", "Not really. Why?", "Unchalik emas. Nimaydi?"),
        line("Shahzod", "There's a new exhibition at the art gallery. Do you fancy going?", "Rasmlar galereyasida yangi koʻrgazma bor. Borishni xohlaysanmi?"),
        line("Madina", "Hmm, I'm not really into art. Is there anything else on?", "Hmm, sanʼatga unchalik qiziqmayman. Yana biror narsa boʻladimi?"),
        line("Shahzod", "Well, there's a football match in the evening. Pakhtakor are playing.", "Kechqurun futbol oʻyini bor. «Paxtakor» oʻynaydi."),
        line("Madina", "That sounds more fun! What time does it start?", "Bu qiziqroq ekan! Soat nechada boshlanadi?"),
        line("Shahzod", "At seven. We could get something to eat first.", "Yettida. Avval biror narsa yeb olsak boʻladi."),
        line("Madina", "Good idea. How about that new burger place near the stadium?", "Yaxshi fikr. Stadion yonidagi yangi burgerxonaga-chi?"),
        line("Shahzod", "Perfect. Shall I buy the tickets online?", "Zoʻr. Chiptalarni internetdan olaymi?"),
        line("Madina", "Yes, please. I'll pay you back on Saturday.", "Ha, iltimos. Pulini shanba kuni qaytaraman."),
        line("Shahzod", "No problem. Let's meet at the metro at five.", "Hechqisi yoʻq. Beshda metroda uchrashamiz."),
      ],
      phrases: [p("Are you doing anything on …?", "…kuni biror ishingiz bormi?"), p("Do you fancy …ing?", "…ni xohlaysizmi?"), p("I'm not really into …", "…ga unchalik qiziqmayman."), p("That sounds more fun!", "Bu qiziqroq ekan!"), p("I'll pay you back.", "Pulingizni qaytaraman.")],
    },
    memorize: [
      group("Boʻsh vaqtimda", [
        m("A1", "In my free time I like to draw.", "Boʻsh vaqtimda rasm chizishni yaxshi koʻraman."),
        m("A1", "We often play board games in the evenings.", "Kechqurunlari tez-tez stol oʻyinlari oʻynaymiz."),
        m("A1", "My sister reads books about [animals] for hours.", "Singlim [hayvonlar] haqidagi kitoblarni soatlab oʻqiydi."),
        m("A2", "I can't live without music.", "Musiqasiz yashay olmayman."),
        m("A2", "I usually listen to music while I'm cooking.", "Ovqat pishirayotganimda odatda musiqa tinglayman."),
        m("A2", "Cooking is my way of relaxing.", "Ovqat pishirish — mening dam olish usulim."),
        m("A2", "I go to the cinema at least once a month.", "Oyiga kamida bir marta kinoga boraman."),
        m("A2", "I spend too much time on computer games.", "Kompyuter oʻyinlariga juda koʻp vaqt sarflayman."),
        m("B1", "I'm not much of a reader.", "Men unchalik kitobxon emasman."),
        m("B1", "This week I've been watching a Korean series every night.", "Shu hafta har kecha bitta koreys serialini koʻryapman."),
      ]),
      group("Sport va ochiq havo", [
        m("A1", "I run [five kilometres] every morning.", "Har kuni ertalab [besh kilometr] yuguraman."),
        m("A1", "I go to the swimming pool on Thursdays.", "Payshanba kunlari basseynga boraman."),
        m("A2", "In winter we go skiing in [Chimgan].", "Qishda [Chimyon]ga changʻi uchgani boramiz."),
        m("A2", "Our team trains twice a week.", "Jamoamiz haftasiga ikki marta mashgʻulot oʻtkazadi."),
        m("A2", "I never miss a match of my favourite team.", "Sevimli jamoamning birorta ham oʻyinini qoldirmayman."),
        m("A2", "We sometimes sleep in a tent by the lake.", "Baʼzan koʻl boʻyida chodirda tunaymiz."),
        m("A2", "I prefer outdoor activities.", "Ochiq havodagi mashgʻulotlarni afzal koʻraman."),
        m("B1", "We go hiking in the mountains whenever we can.", "Imkon boʻldi deguncha togʻlarga piyoda sayrga chiqamiz."),
        m("B1", "I took up swimming last year.", "Oʻtgan yili suzish bilan shugʻullana boshladim."),
        m("B1", "My sister and I have been doing yoga for [six months].", "Singlim bilan [olti oy]dan beri yoga bilan shugʻullanyapmiz."),
      ]),
      group("Sanʼat, musiqa va hunar", [
        m("A1", "I take photos of everything!", "Hamma narsani suratga olaman!"),
        m("A2", "I collect stamps from different countries.", "Turli mamlakatlarning markalarini yigʻaman."),
        m("A2", "I'm good at drawing, but I'm terrible at singing.", "Rasm chizishni eplayman, lekin qoʻshiq aytishim dahshatli."),
        m("A2", "I make videos for my YouTube channel.", "YouTube kanalim uchun videolar tayyorlayman."),
        m("A2", "My mum is in a book club.", "Oyim kitobxonlar klubiga aʼzo."),
        m("A2", "My grandfather taught me how to fish.", "Bobom menga baliq tutishni oʻrgatganlar."),
        m("A2", "This year I've seen my favourite band live twice.", "Bu yil sevimli guruhimning jonli ijrosini ikki marta koʻrdim."),
        m("B1", "Since I was ten, I've been playing the guitar.", "Oʻn yoshimdan beri gitara chalaman."),
        m("B1", "I gave up the piano when I was twelve.", "Oʻn ikki yoshimda pianinoni tashlab qoʻydim."),
        m("B1", "If our town had an art school, I'd go there every week.", "Shahrimizda sanʼat maktabi boʻlganida, har hafta u yerga qatnardim."),
      ]),
      group("Nega yoqadi va nimani sinab koʻrmoqchiman", [
        m("A1", "I love travelling and seeing new places.", "Sayohat qilish va yangi joylarni koʻrishni yaxshi koʻraman."),
        m("A1", "I have lots of hobbies, but no time!", "Qiziqishlarim koʻp, lekin vaqtim yoʻq!"),
        m("A1", "Chess helps me think better.", "Shaxmat yaxshiroq fikrlashimga yordam beradi."),
        m("A2", "It's a great way to meet new people.", "Bu yangi odamlar bilan tanishishning ajoyib usuli."),
        m("A2", "It's relaxing, and it doesn't cost anything.", "Bu dam beradi, yana tekin."),
        m("A2", "I've just started learning chess.", "Shaxmatni endigina oʻrgana boshladim."),
        m("A2", "I'd love to learn how to dance.", "Raqs tushishni oʻrganishni juda xohlardim."),
        m("B1", "I got bored of it after a month.", "Bir oydan keyin undan zerikib qoldim."),
        m("B1", "I'm thinking of joining a gym near my house.", "Uyim yaqinidagi sport zaliga yozilishni oʻylayapman."),
        m("B1", "Rock climbing is next on my list.", "Navbatdagi rejam — qoyaga tirmashib chiqish."),
      ]),
      group("Taklif va savollar", [
        m("A1", "Who's your favourite singer?", "Sevimli qoʻshiqchingiz kim?"),
        m("A1", "Let's go for a bike ride on Saturday.", "Shanba kuni velosipedda aylanib kelaylik."),
        m("A1", "Are you free this weekend?", "Shu dam olish kunlari boʻshmisiz?"),
        m("A2", "Do you want to join us on Sunday?", "Yakshanba kuni bizga qoʻshilasizmi?"),
        m("A2", "How about going to the cinema tonight?", "Bugun kechqurun kinoga borsak-chi?"),
        m("A2", "Have you seen any good films lately?", "Yaqinda biror yaxshi film koʻrdingizmi?"),
        m("A2", "Are you a member of any clubs?", "Biror klub yoki toʻgarakka aʼzomisiz?"),
        m("B1", "How long have you been doing it?", "Bu bilan qachondan beri shugʻullanasiz?"),
        m("B1", "What got you into [photography]?", "Sizni [fotografiya]ga nima qiziqtirib qoʻydi?"),
        m("B1", "If you could learn any new skill, what would it be?", "Istalgan yangi koʻnikmani oʻrgana olsangiz, qaysi birini tanlardingiz?"),
      ]),
    ],
    writing: {
      task: "Sevimli mashgʻulotingiz haqida blog uchun 100–120 soʻzli post yozing: bu nima, qachondan beri shugʻullanasiz, nimasi yoqadi va boshqalarga qanday maslahat berasiz.",
      sample: {
        en: "Why I love photography\nI've been taking photos since I was fourteen, when my uncle gave me his old camera. At first I only took pictures of my cat, but soon I started photographing the streets of my city.\nWhat I love most is that photography makes me look at the world more carefully. I notice the light in the morning, the colours of the market and the faces of people.\nNow I'm a member of a photo club, and last month two of my pictures were shown at a small exhibition.\nIf you want to try it, you don't need an expensive camera — your phone is enough. Just go out and look around!",
        uz: "Nega men fotografiyani yaxshi koʻraman\nOʻn toʻrt yoshimdan beri suratga olaman — oʻshanda amakim menga eski fotoapparatini bergan edi. Avvaliga faqat mushugimni suratga olardim, keyin tez orada shahrim koʻchalarini suratga ola boshladim.\nMenga eng yoqadigani — fotografiya dunyoga diqqat bilan qarashga oʻrgatadi. Ertalabki yorugʻlikni, bozorning ranglarini va odamlarning yuzlarini payqayman.\nHozir fotoklub aʼzosiman, oʻtgan oy ikkita suratim kichik koʻrgazmada namoyish etildi.\nSinab koʻrmoqchi boʻlsangiz, qimmat fotoapparat shart emas — telefoningiz yetarli. Shunchaki tashqariga chiqing va atrofga qarang!",
      },
      phrases: ["I've been …ing since …", "At first … but soon …", "What I love most is …", "Now I'm a member of …", "If you want to try it, …"],
      checklist: ["Sarlavha bormi?", "since / for bilan Present Perfect (Continuous) toʻgʻri ishlatildimi?", "Nima uchun yoqishini kamida bitta misol bilan tushuntirdingizmi?", "Oxirida oʻquvchiga maslahat yoki taklif bormi?"],
    },
  },
};
