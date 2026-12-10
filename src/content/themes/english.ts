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
  // ── 1-hafta: Food & Cooking (2026-12-06)
  "food-cooking": {
    words: [
      w("meal", "ovqat (nonushta, tushlik, kechki ovqat)", "Dinner is the biggest meal of the day in our family."),
      w("dish", "taom", "Plov is the national dish of Uzbekistan."),
      w("recipe", "retsept, tayyorlash usuli", "Can you send me the recipe for this salad?"),
      w("ingredients", "masalliqlar", "Write all the ingredients on a piece of paper first."),
      w("boil", "qaynatmoq", "Boil the eggs for ten minutes."),
      w("fry", "qovurmoq", "She fries the onions in a little oil."),
      w("bake", "pechda pishirmoq", "We bake a cake for every birthday."),
      w("chop", "toʻgʻramoq", "Chop the carrots into thin pieces."),
      w("add", "qoʻshmoq", "Add some salt at the end."),
      w("taste", "taʼm; tatib koʻrmoq", "This soup tastes a little sweet."),
      w("spicy", "achchiq (ziravorli)", "Indian food is often very spicy."),
      w("fresh", "yangi, sarxil", "We buy fresh herbs at the bazaar."),
      w("delicious", "juda mazali", "Thank you, the soup was delicious!"),
      w("hungry", "och (qorni och)", "I'm always hungry after football."),
      w("vegetarian", "goʻsht yemaydigan", "My cousin is vegetarian, so we cook beans for her."),
      w("leftovers", "ortib qolgan ovqat", "We often eat the leftovers the next day."),
    ],
    reading: {
      titleEn: "Grandma's kitchen on Sunday",
      title: "Yakshanba kuni buvimning oshxonasida",
      paragraphs: [
        p("Every Sunday our whole family meets at my grandmother's house in Chirchik. There are fifteen of us, so the kitchen is always loud and busy. Grandma is the boss there — nobody touches the big pot without her.", "Har yakshanba butun oilamiz Chirchiqdagi buvimning uyida yigʻiladi. Hammamiz oʻn besh kishimiz, shuning uchun oshxona doim shovqinli va gavjum. U yerda buvim boshliq — uning ruxsatisiz hech kim katta qozonga tegmaydi."),
        p("The men usually make the fire in the garden, and the children wash the rice. My job is to chop the carrots. It takes almost an hour, because we need three kilos for one plov!", "Erkaklar odatda bogʻda olov yoqishadi, bolalar esa guruchni yuvishadi. Mening vazifam — sabzi toʻgʻrash. Bu deyarli bir soat oladi, chunki bitta oshga uch kilo sabzi kerak!"),
        p("Grandma never uses a recipe. She just looks, smells and tastes. 'Too much water,' she says, or 'Not enough cumin.' Last year I wrote down everything she did, but my plov still doesn't taste like hers.", "Buvim hech qachon retseptdan foydalanmaydi. U shunchaki qaraydi, hidlaydi va tatib koʻradi. «Suv koʻp», — deydi yoki «Zira kam». Oʻtgan yili u qilgan hamma narsani yozib oldim, lekin mening oshim hali ham unikidek boʻlmaydi."),
        p("After lunch nobody wants to move. We drink green tea, eat grapes and talk for hours. Then my aunts pack the leftovers into boxes, and everybody takes some home.", "Tushlikdan keyin hech kim qimirlagisi kelmaydi. Koʻk choy ichamiz, uzum yeymiz va soatlab gaplashamiz. Keyin xolalarim ortib qolgan ovqatni idishlarga solishadi va har kim uyiga biroz olib ketadi."),
      ],
      glossary: [p("loud", "shovqinli"), p("pot", "qozon"), p("cumin", "zira"), p("write down", "yozib olmoq"), p("pack", "joylamoq, solmoq")],
      questions: [
        { q: "How many people meet at Grandma's house?", a: "Fifteen people — the whole family." },
        { q: "What is the writer's job in the kitchen?", a: "To chop the carrots." },
        { q: "Why doesn't Grandma need a recipe?", a: "She cooks by looking, smelling and tasting." },
      ],
    },
    dialogue: {
      titleEn: "Ordering at a café",
      title: "Kafeda buyurtma berish",
      lines: [
        line("Waiter", "Good evening! Are you ready to order?", "Xayrli kech! Buyurtma berishga tayyormisiz?"),
        line("Nodira", "Almost. What do you recommend?", "Deyarli. Nimani tavsiya qilasiz?"),
        line("Waiter", "Our chicken soup is very popular, and the lamb kebab is fresh today.", "Tovuq shoʻrvamiz juda mashhur, qoʻy kabobi esa bugun yangi."),
        line("Nodira", "Is the soup spicy?", "Shoʻrva achchiqmi?"),
        line("Waiter", "No, not at all. It's quite mild.", "Yoʻq, umuman. Ancha yumshoq."),
        line("Nodira", "Then I'll have the soup, please. And a green salad.", "Unda shoʻrvani olaman, iltimos. Yana koʻk salat."),
        line("Waiter", "Would you like anything to drink?", "Ichishga biror narsa xohlaysizmi?"),
        line("Nodira", "Just a pot of black tea, thanks.", "Bir choynak qora choy, rahmat."),
        line("Waiter", "Anything else?", "Yana biror narsa?"),
        line("Nodira", "No, that's all for now. Oh — can I pay by card?", "Yoʻq, hozircha shu. Ha, aytgancha — karta bilan toʻlasam boʻladimi?"),
        line("Waiter", "Of course. I'll bring your tea in a minute.", "Albatta. Choyingizni hozir olib kelaman."),
      ],
      phrases: [p("Are you ready to order?", "Buyurtma berishga tayyormisiz?"), p("What do you recommend?", "Nimani tavsiya qilasiz?"), p("I'll have …, please.", "…ni olaman, iltimos."), p("That's all for now.", "Hozircha shu."), p("Can I pay by card?", "Karta bilan toʻlasam boʻladimi?")],
    },
    memorize: [
      group("Nima yeyishni yoqtiraman", [
        m("A1", "In June we buy [cherries] every day.", "Iyunda har kuni [gilos] sotib olamiz."),
        m("A1", "Every morning I eat two [eggs] with bread.", "Har ertalab non bilan ikkita [tuxum] yeyman."),
        m("A1", "I don't like [fish] very much.", "[Baliq]ni unchalik yoqtirmayman."),
        m("A1", "My family has soup every evening.", "Oilamiz har kecha shoʻrva ichadi."),
        m("A1", "Sweet food makes me happy.", "Shirin ovqat kayfiyatimni koʻtaradi."),
        m("A2", "I could eat [manti] every day.", "Har kuni [manti] yesam ham zerikmayman."),
        m("A2", "[Dumplings] are my weakness.", "[Chuchvara] — mening zaif tomonim."),
        m("A2", "Home-made bread is better than shop bread.", "Uyda yopilgan non doʻkon nonidan yaxshiroq."),
        m("B1", "This month I'm trying to eat less sugar.", "Bu oy kamroq shakar yeyishga harakat qilyapman."),
        m("B1", "I'm happy to eat almost anything you give me.", "Nima bersangiz ham bajonidil yeyaveraman."),
      ]),
      group("Oshxonada: ovqat tayyorlash", [
        m("A1", "Wash the carrots and the onions well.", "Sabzi va piyozni yaxshilab yuving."),
        m("A1", "Turn on the cooker and wait a minute.", "Plitani yoqib, bir daqiqa kuting."),
        m("A1", "Put the tomatoes in cold water.", "Pomidorlarni sovuq suvga soling."),
        m("A1", "Be careful — the plate is very hot.", "Ehtiyot boʻling — likopcha juda issiq."),
        m("A2", "First, heat some oil in a big pot.", "Avval katta qozonda biroz yogʻ qizdiring."),
        m("A2", "Leave it on a low heat for twenty minutes.", "Yigirma daqiqa past olovda qoldiring."),
        m("A2", "Keep the children away from the hot oven.", "Bolalarni issiq pechdan uzoqroq tuting."),
        m("A2", "It's ready when the rice is soft.", "Guruch yumshaganda tayyor boʻladi."),
        m("B1", "If it's too salty, add a potato and wait.", "Juda shoʻr boʻlsa, bitta kartoshka solib kuting."),
        m("B1", "My dad taught me to cook rice when I was ten.", "Dadam menga oʻn yoshimda guruch damlashni oʻrgatgan."),
      ]),
      group("Kafe va restoranda", [
        m("A1", "A table for [two], please.", "[Ikki] kishilik stol, iltimos."),
        m("A1", "Do you have a menu in English?", "Inglizcha menyungiz bormi?"),
        m("A1", "Some water for the table, please.", "Stolga biroz suv bering, iltimos."),
        m("A1", "Can we have the bill, please?", "Hisobni olib kelsangiz, iltimos."),
        m("A2", "Excuse me, this isn't what I ordered.", "Kechirasiz, men buni buyurtma qilmagandim."),
        m("A2", "Could I have it without onions?", "Piyozsiz qilib bersangiz boʻladimi?"),
        m("A2", "Is the food going to be ready soon?", "Ovqat tez orada tayyor boʻladimi?"),
        m("A2", "Do we pay the waiter or at the desk?", "Pulni ofitsiantga toʻlaymizmi yoki kassagami?"),
        m("B1", "We'd like to book a table for Friday evening.", "Juma oqshomiga stol band qilmoqchi edik."),
        m("B1", "Could you pack the rest for us to take away?", "Qolganini olib ketishimiz uchun joylab bera olasizmi?"),
      ], "Restoranda ham, oddiy oshxonada ham ishlatsa boʻladi."),
      group("Mehmondorchilik", [
        m("A1", "Please come in and sit at the table.", "Marhamat, kiring, dasturxonga oʻtiring."),
        m("A1", "Have some bread with your soup.", "Shoʻrva bilan non oling."),
        m("A1", "It's lovely, but I can't eat any more.", "Juda mazali, lekin boshqa yeya olmayman."),
        m("A2", "Everything on the table looks amazing.", "Dasturxondagi hamma narsa ajoyib koʻrinyapti."),
        m("A2", "Who made this salad? It's lovely.", "Bu salatni kim qildi? Juda yoqimli."),
        m("A2", "Sorry, I can't eat anything with milk in it.", "Kechirasiz, sut qoʻshilgan hech narsa yeya olmayman."),
        m("A2", "Let me help you with the dishes.", "Idishlarni yuvishga yordam beray."),
        m("B1", "You must give me the recipe before I leave.", "Ketishimdan oldin retseptini albatta berasiz."),
        m("B1", "I haven't eaten this well for months.", "Necha oydan beri bunaqa yaxshi ovqatlanmagandim."),
        m("B1", "Thank you for having us — we had a great time.", "Mehmon qilganingiz uchun rahmat — juda yaxshi vaqt oʻtkazdik."),
      ]),
      group("Suhbat uchun: savollar va javoblar", [
        m("A1", "Do you take food to work with you?", "Ishga oʻzingiz bilan ovqat olib borasizmi?"),
        m("A1", "Which person in your home cooks really well?", "Uyingizda kim juda yaxshi ovqat pishiradi?"),
        m("A1", "Can you make plov or soup?", "Osh yoki shoʻrva qila olasizmi?"),
        m("A2", "What do people in your city often cook?", "Shahringizda odamlar koʻpincha nima pishirishadi?"),
        m("A2", "Do you prefer eating out or at home?", "Tashqarida ovqatlanishni yoqtirasizmi yoki uyda?"),
        m("A2", "I usually cook on [Saturdays] when I have more time.", "Koʻproq vaqtim boʻlgani uchun odatda [shanba] kunlari ovqat qilaman."),
        m("B1", "Is there any food you could never give up?", "Hech qachon voz kecha olmaydigan taomingiz bormi?"),
        m("B1", "I think fast food is fine, but not every day.", "Menimcha, fast-fud yomon emas, lekin har kuni emas."),
        m("B1", "In my opinion, cooking together brings a family closer.", "Fikrimcha, birga ovqat qilish oilani yaqinlashtiradi."),
        m("B1", "I'd love to learn how to bake proper bread.", "Haqiqiy non yopishni oʻrganishni juda xohlardim."),
      ]),
    ],
    writing: {
      task: "Oʻzingiz yaxshi biladigan bitta taomning retseptini 80–100 soʻzda yozing: masalliqlar, tayyorlash bosqichlari va qanday dasturxonga tortiladi.",
      sample: {
        en: "My mum's lentil soup\nThis is a cheap, warm soup for cold evenings. It is ready in forty minutes.\nYou need: one cup of red lentils, one onion, two carrots, two tomatoes, some oil, salt, cumin and water.\nFirst, fry the chopped onion and carrots in oil for five minutes. Then add the tomatoes and the washed lentils. Pour in six cups of water and cook on a low heat for half an hour. Add salt and cumin at the end.\nServe it hot with fresh bread and a little lemon. My little brother always asks for a second bowl!",
        uz: "Oyimning yasmiq shoʻrvasi\nBu sovuq oqshomlar uchun arzon, iliq shoʻrva. U qirq daqiqada tayyor boʻladi.\nSizga kerak: bir piyola qizil yasmiq, bitta piyoz, ikkita sabzi, ikkita pomidor, biroz yogʻ, tuz, zira va suv.\nAvval toʻgʻralgan piyoz va sabzini yogʻda besh daqiqa qovuring. Keyin pomidor va yuvilgan yasmiqni qoʻshing. Olti piyola suv quyib, yarim soat past olovda pishiring. Oxirida tuz va zira soling.\nUni issiq holda yangi non va ozgina limon bilan torting. Ukam doim ikkinchi kosani soʻraydi!",
      },
      phrases: ["You need: …", "First, …", "Then …", "Cook it for … minutes.", "Add … at the end.", "Serve it with …"],
      checklist: ["Sarlavha va qisqa kirish bormi?", "Masalliqlar alohida roʻyxat qilinganmi?", "Bosqichlar First / Then / At the end bilan tartiblanganmi?", "Buyruq shaklidagi feʼllar (fry, add, cook) toʻgʻri ishlatildimi?"],
    },
  },

  // ── 2-hafta: Shopping & Money
  "shopping-money": {
    words: [
      w("price", "narx", "The price of bread went up last month."),
      w("cost", "turmoq (narxi)", "How much does this jacket cost?"),
      w("cheap", "arzon", "Fruit is cheap in summer."),
      w("expensive", "qimmat", "That phone is too expensive for me."),
      w("pay", "toʻlamoq", "You can pay at the front desk."),
      w("cash", "naqd pul", "Some small shops only take cash."),
      w("change", "qaytim", "Don't forget your change!"),
      w("receipt", "chek", "Keep the receipt in case you want to return it."),
      w("discount", "chegirma", "Students get a ten per cent discount."),
      w("sale", "arzon sotuv, aksiya", "I bought these boots in the winter sale."),
      w("size", "oʻlcham", "Do you have this shirt in a smaller size?"),
      w("try on", "kiyib koʻrmoq", "Can I try on these trousers?"),
      w("save", "tejamoq, yigʻmoq", "I'm saving for a new laptop."),
      w("spend", "sarflamoq", "We spend too much on taxis."),
      w("bargain", "savdolashmoq; arzon xarid", "At the bazaar everyone bargains."),
      w("budget", "byudjet, rejalashtirilgan xarajat", "Our weekly food budget is quite small."),
    ],
    reading: {
      titleEn: "Two ways to buy a carpet",
      title: "Gilam sotib olishning ikki yoʻli",
      paragraphs: [
        p("Last spring my brother Jamshid and I both needed a carpet for our new flats. We had the same budget, but we chose very different ways to spend it.", "Oʻtgan bahorda akam Jamshid ham, men ham yangi kvartiralarimiz uchun gilam olishimiz kerak edi. Byudjetimiz bir xil edi, lekin uni sarflashning juda boshqa-boshqa yoʻllarini tanladik."),
        p("Jamshid went online. He compared prices on three websites, read the reviews and ordered a carpet with a twenty per cent discount. It arrived in two days, and he paid by card when the driver came.", "Jamshid internetga kirdi. Uchta saytda narxlarni solishtirdi, sharhlarni oʻqidi va yigirma foiz chegirmali gilam buyurtma qildi. Gilam ikki kunda keldi, haydovchi kelganda u karta bilan toʻladi."),
        p("I went to the old bazaar with my mother. The seller asked for a very high price, so my mother started to bargain. It took forty minutes and two cups of tea, but in the end we paid much less. He even gave us a small rug as a present.", "Men oyim bilan eski bozorga bordim. Sotuvchi juda baland narx soʻradi, shuning uchun oyim savdolasha boshladi. Bu qirq daqiqa va ikki piyola choy oldi, lekin oxirida ancha arzon toʻladik. U hatto bizga sovgʻa sifatida kichkina sholcha ham berdi."),
        p("Who won? Jamshid saved time, and I saved money. But I also got a story, and every time I look at my carpet, I remember that funny afternoon.", "Kim yutdi? Jamshid vaqtni tejadi, men esa pulni. Lekin menda yana bir hikoya ham paydo boʻldi: har safar gilamimga qaraganimda, oʻsha kulgili tushdan keyingi vaqtni eslayman."),
      ],
      glossary: [p("compare", "solishtirmoq"), p("review", "sharh, fikr"), p("seller", "sotuvchi"), p("rug", "sholcha"), p("in the end", "oxir-oqibat")],
      questions: [
        { q: "How did Jamshid find a good price?", a: "He compared prices on three websites and got a twenty per cent discount." },
        { q: "Who bargained at the bazaar?", a: "The writer's mother." },
        { q: "What did each person save?", a: "Jamshid saved time, and the writer saved money." },
      ],
    },
    dialogue: {
      titleEn: "In a clothes shop",
      title: "Kiyim doʻkonida",
      lines: [
        line("Assistant", "Hello! Can I help you?", "Assalomu alaykum! Yordam beraymi?"),
        line("Kamola", "Yes, I'm looking for a warm coat for winter.", "Ha, qish uchun issiq palto qidiryapman."),
        line("Assistant", "What size are you?", "Oʻlchamingiz qanaqa?"),
        line("Kamola", "Medium, I think.", "Oʻrtacha, menimcha."),
        line("Assistant", "These are all medium. The grey one is very popular this year.", "Bularning hammasi oʻrtacha. Kulrangi bu yil juda xaridorgir."),
        line("Kamola", "It's nice. Can I try it on?", "Chiroyli ekan. Kiyib koʻrsam boʻladimi?"),
        line("Assistant", "Of course. The changing rooms are over there.", "Albatta. Kiyinish xonalari ana u yerda."),
        line("Kamola", "It fits well, but it's a bit long. How much is it?", "Yaxshi tushdi, lekin biroz uzun. Narxi qancha?"),
        line("Assistant", "It's six hundred thousand, but there's fifteen per cent off this week.", "Olti yuz ming, lekin shu hafta oʻn besh foiz chegirma bor."),
        line("Kamola", "Great, I'll take it. Can I pay by card?", "Zoʻr, olaman. Karta bilan toʻlasam boʻladimi?"),
        line("Assistant", "Sure. Would you like a bag?", "Albatta. Paket kerakmi?"),
        line("Kamola", "No, thanks. I've got one.", "Yoʻq, rahmat. Menda bor."),
      ],
      phrases: [p("I'm looking for …", "Men … qidiryapman."), p("What size are you?", "Oʻlchamingiz qanaqa?"), p("Can I try it on?", "Kiyib koʻrsam boʻladimi?"), p("It fits well.", "Yaxshi tushdi (oʻlchami toʻgʻri)."), p("I'll take it.", "Olaman."), p("… per cent off", "… foiz chegirma")],
    },
    memorize: [
      group("Doʻkonda: nima kerak", [
        m("A1", "Do you sell [black] trainers?", "[Qora] krossovka sotasizmi?"),
        m("A1", "Where can I find the [milk]?", "[Sut]ni qayerdan topsam boʻladi?"),
        m("A1", "Have you got this in [blue]?", "Buning [koʻk] rangi bormi?"),
        m("A1", "This hat is too big for my head.", "Bu shapka boshimga juda katta."),
        m("A2", "Nothing for me today — I'm only looking around.", "Bugun hech narsa kerak emas — shunchaki aylanib koʻryapman."),
        m("A2", "Is there a bigger one in the back?", "Omborda kattarogʻi bormi?"),
        m("A2", "Does this shirt come in other colours?", "Bu koʻylakning boshqa ranglari ham bormi?"),
        m("A2", "This one suits you better.", "Bunisi sizga koʻproq yarashadi."),
        m("B1", "I'll think about it and come back later.", "Oʻylab koʻrib, keyinroq qaytaman."),
        m("B1", "This is exactly what I've been looking for.", "Aynan shuni qidirib yurgandim."),
      ]),
      group("Narx va toʻlov", [
        m("A1", "What's the price of this bag?", "Bu sumkaning narxi qancha?"),
        m("A1", "That's a good price.", "Bu yaxshi narx."),
        m("A1", "Can I pay with my phone?", "Telefonim orqali toʻlasam boʻladimi?"),
        m("A1", "Here's your change.", "Mana qaytimingiz."),
        m("A2", "Do you take cards here?", "Bu yerda karta qabul qilasizmi?"),
        m("A2", "Is there a discount for students?", "Talabalarga chegirma bormi?"),
        m("A2", "Could I have a bag, please?", "Bitta paket bersangiz, iltimos."),
        m("A2", "I think there's a mistake on my receipt.", "Menimcha, chekimda xato bor."),
        m("B1", "I'm afraid I've left my wallet at home.", "Afsuski, hamyonimni uyda qoldirib kelibman."),
        m("B1", "Would you give me a better price if I buy two?", "Ikkitasini olsam, arzonroq berasizmi?"),
      ]),
      group("Bozorda savdolashish", [
        m("A1", "One kilo of [tomatoes], please.", "Bir kilo [pomidor] bering."),
        m("A1", "Are these potatoes from this year?", "Bu kartoshka shu yilgimi?"),
        m("A1", "Can I try one?", "Bittasini tatib koʻrsam boʻladimi?"),
        m("A2", "That's too much. How about [twenty] thousand?", "Bu qimmat. [Yigirma] mingga qalay?"),
        m("A2", "The man next to you sells them cheaper.", "Yoningizdagi kishi arzonroq sotyapti."),
        m("A2", "OK, I'll take two kilos then.", "Xoʻp, unda ikki kilo olaman."),
        m("A2", "I always buy from you because your fruit is fresh.", "Mevangiz yangi boʻlgani uchun doim sizdan olaman."),
        m("B1", "If you give me a discount, I'll take three kilos.", "Chegirma qilsangiz, uch kilo olaman."),
        m("B1", "My family has bought fruit from this man for years.", "Oilamiz yillardan beri shu kishidan meva oladi."),
        m("B1", "Prices here are lower than in the supermarket, aren't they?", "Bu yerda narxlar supermarketdagidan pastroq, shunday emasmi?"),
      ], "Bozorda savdolashish odatiy hol — muloyim ohangda gapiring."),
      group("Qaytarish va almashtirish", [
        m("A2", "I'd like to return these headphones.", "Bu quloqchinlarni qaytarmoqchiman."),
        m("A2", "They stopped working after two days.", "Ular ikki kundan keyin ishlamay qoldi."),
        m("A2", "Can I change it for a bigger size?", "Kattaroq oʻlchamga almashtirsam boʻladimi?"),
        m("A2", "I bought it here on [Monday].", "Buni shu yerdan [dushanba] kuni olgandim."),
        m("A2", "Here's the receipt and the box.", "Mana chek va qutisi."),
        m("B1", "Could I have my money back instead?", "Buning oʻrniga pulimni qaytarib bera olasizmi?"),
        m("B1", "The website said I could return it within two weeks.", "Saytda ikki hafta ichida qaytarish mumkinligi yozilgan edi."),
        m("B1", "I'm not happy with the quality of this jacket.", "Bu kurtkaning sifatidan noroziman."),
        m("B1", "Who should I speak to about this?", "Bu masala boʻyicha kim bilan gaplashsam boʻladi?"),
        m("B1", "Thanks for sorting this out so quickly.", "Buni tez hal qilganingiz uchun rahmat."),
      ]),
      group("Suhbat uchun: pul va xaridlar", [
        m("A1", "Do you often go shopping?", "Xaridga tez-tez borasizmi?"),
        m("A1", "Where do you buy your clothes?", "Kiyimlaringizni qayerdan olasiz?"),
        m("A1", "I don't buy many new clothes.", "Koʻp yangi kiyim olmayman."),
        m("A2", "Do you prefer shopping online or in real shops?", "Internetda xarid qilishni afzal koʻrasizmi yoki oddiy doʻkonlarda?"),
        m("A2", "What was the last thing you bought?", "Oxirgi marta nima sotib oldingiz?"),
        m("A2", "I put a little money in the bank every month.", "Har oy bankka ozgina pul qoʻyaman."),
        m("B1", "I try to make a list so I don't buy things I don't need.", "Keraksiz narsa olmaslik uchun roʻyxat tuzishga harakat qilaman."),
        m("B1", "It's easy to spend too much when you pay by card.", "Karta bilan toʻlaganda ortiqcha sarflab qoʻyish oson."),
        m("B1", "Have you ever bought something and regretted it?", "Biror narsa sotib olib, keyin afsuslanganmisiz?"),
        m("B1", "I think young people should learn how to save.", "Menimcha, yoshlar pul yigʻishni oʻrganishi kerak."),
      ]),
    ],
    writing: {
      task: "Internet-doʻkonga 80–100 soʻzli shikoyat xati yozing: nima sotib oldingiz, qanday muammo chiqdi va nima qilishlarini soʻraysiz.",
      sample: {
        en: "Dear Sir or Madam,\nI am writing about a kettle I ordered from your website on 2 March (order number 4512).\nThe kettle arrived on time, but it doesn't work. When I turn it on, the light comes on for a second and then goes off. I tried two different sockets, but nothing changed.\nI paid 320,000 sum by card. Could you please send me a new kettle or give me my money back? I can send photos of the box and the receipt.\nI look forward to hearing from you.\nYours faithfully,\nDilshod Karimov",
        uz: "Hurmatli janob yoki xonim,\nSaytingizdan 2-mart kuni buyurtma qilgan choynagim (buyurtma raqami 4512) haqida yozyapman.\nChoynak oʻz vaqtida keldi, lekin ishlamayapti. Yoqsam, chiroqcha bir soniya yonadi-yu, keyin oʻchib qoladi. Ikki xil rozetkani sinab koʻrdim, lekin hech narsa oʻzgarmadi.\nKarta orqali 320 000 soʻm toʻladim. Iltimos, menga yangi choynak yuboring yoki pulimni qaytaring. Quti va chekning suratlarini yuborishim mumkin.\nJavobingizni kutaman.\nHurmat bilan,\nDilshod Karimov",
      },
      phrases: ["I am writing about …", "… arrived on time, but …", "I tried …, but …", "Could you please …?", "I look forward to hearing from you.", "Yours faithfully,"],
      checklist: ["Rasmiy murojaat (Dear Sir or Madam) va rasmiy xayrlashuv bormi?", "Buyurtma sanasi va raqami koʻrsatilganmi?", "Muammo aniq tasvirlanganmi?", "Nima qilishlarini aniq soʻradingizmi (Could you please …)?"],
    },
  },

  // ── 3-hafta: Travel & Transport
  "travel-transport": {
    words: [
      w("journey", "yoʻl, safar", "The journey to Khiva takes fourteen hours by train."),
      w("trip", "qisqa sayohat", "We're planning a day trip to the mountains."),
      w("ticket", "chipta", "I bought a return ticket online."),
      w("platform", "perron", "The train leaves from platform three."),
      w("departure", "joʻnash", "Check the departure time on the board."),
      w("arrive", "yetib kelmoq", "We arrived in Bukhara late at night."),
      w("delay", "kechikish", "There's a two-hour delay because of the snow."),
      w("luggage", "yuk, bagaj", "You can leave your luggage at the hotel."),
      w("passport", "pasport", "Keep your passport in a safe place."),
      w("book", "band qilmoq", "Book your hotel early in summer."),
      w("sightseeing", "diqqatga sazovor joylarni koʻrish", "We did a lot of sightseeing in Samarkand."),
      w("guide", "gid, yoʻlboshlovchi", "Our guide spoke three languages."),
      w("abroad", "chet elda, chet elga", "Have you ever travelled abroad?"),
      w("crowded", "gavjum, odam toʻla", "The metro is crowded in the morning."),
      w("get lost", "adashib qolmoq", "We got lost in the old city."),
      w("souvenir", "esdalik sovgʻa", "I bought a small plate as a souvenir."),
    ],
    reading: {
      titleEn: "Our first trip on the fast train",
      title: "Tezyurar poyezddagi ilk safarimiz",
      paragraphs: [
        p("Last October my friend Sevara and I decided to visit Samarkand for the weekend. We booked two tickets on the fast train a month before, because the cheap seats sell out quickly.", "Oʻtgan oktyabrda dugonam Sevara bilan dam olish kunlari Samarqandga borishga qaror qildik. Tezyurar poyezdga ikkita chiptani bir oy oldin band qildik, chunki arzon joylar tez sotilib ketadi."),
        p("On Saturday morning the station was crowded. We almost went to the wrong platform, but a kind man showed us the right one. The train left exactly on time and was very comfortable. In just over two hours we arrived.", "Shanba kuni ertalab vokzal gavjum edi. Biz adashib boshqa perronga borishimizga sal qoldi, lekin bir mehribon kishi toʻgʻrisini koʻrsatib qoʻydi. Poyezd aniq vaqtida joʻnadi va juda qulay edi. Ikki soatdan sal koʻproq vaqtda yetib keldik."),
        p("We left our luggage at a small guesthouse and went sightseeing. The Registan was even more beautiful than in photos. In the evening we got lost in the narrow streets, but the people there were very helpful.", "Yuklarimizni kichkina mehmon uyiga qoldirib, shaharni aylangani chiqdik. Registon suratlardagidan ham goʻzalroq edi. Kechqurun tor koʻchalarda adashib qoldik, lekin u yerdagi odamlar juda koʻp yordam berishdi."),
        p("On Sunday the train back had a one-hour delay, so we sat in a café and wrote postcards. It was a short trip, but we already want to go again — next time to Khiva.", "Yakshanba kuni qaytish poyezdi bir soat kechikdi, shuning uchun kafeda oʻtirib otkritkalar yozdik. Qisqa safar boʻldi, lekin yana borgimiz kelyapti — bu safar Xivaga."),
      ],
      glossary: [p("sell out", "sotilib tugamoq"), p("exactly on time", "aniq vaqtida"), p("guesthouse", "mehmon uyi"), p("narrow", "tor"), p("postcard", "otkritka")],
      questions: [
        { q: "Why did they book the tickets a month before?", a: "Because the cheap seats sell out quickly." },
        { q: "Who helped them at the station?", a: "A kind man showed them the right platform." },
        { q: "What did they do during the delay?", a: "They sat in a café and wrote postcards." },
      ],
    },
    dialogue: {
      titleEn: "At the ticket office",
      title: "Chipta kassasida",
      lines: [
        line("Clerk", "Next, please!", "Navbatdagisi!"),
        line("Ulugʻbek", "Hello. Two tickets to Bukhara for tomorrow, please.", "Salom. Ertaga Buxoroga ikkita chipta, iltimos."),
        line("Clerk", "Morning or afternoon train?", "Ertalabki poyezdmi yoki tushdan keyingisi?"),
        line("Ulugʻbek", "What time does the morning one leave?", "Ertalabkisi soat nechada joʻnaydi?"),
        line("Clerk", "At seven twenty. It arrives at half past eleven.", "Yetti yigirmada. Oʻn bir yarimda yetib boradi."),
        line("Ulugʻbek", "That's fine. Are there any window seats?", "Mayli. Deraza yonida joy bormi?"),
        line("Clerk", "Yes, in carriage four. Single or return?", "Ha, toʻrtinchi vagonda. Bir tomongami yoki borib-qaytishmi?"),
        line("Ulugʻbek", "Return, please. We're coming back on Sunday.", "Borib-qaytish, iltimos. Yakshanba qaytamiz."),
        line("Clerk", "That's eight hundred and forty thousand altogether. Your passports, please.", "Hammasi boʻlib sakkiz yuz qirq ming. Pasportlaringizni bering."),
        line("Ulugʻbek", "Here you are. Which platform does it leave from?", "Marhamat. Qaysi perrondan joʻnaydi?"),
        line("Clerk", "It's on the board half an hour before. Have a good trip!", "Yarim soat oldin tablolda chiqadi. Oq yoʻl!"),
      ],
      phrases: [p("Two tickets to …, please.", "…ga ikkita chipta, iltimos."), p("What time does … leave?", "… soat nechada joʻnaydi?"), p("Single or return?", "Bir tomongami yoki borib-qaytishmi?"), p("Which platform …?", "Qaysi perron…?"), p("Have a good trip!", "Oq yoʻl!")],
    },
    memorize: [
      group("Shaharda yoʻl soʻrash", [
        m("A1", "Excuse me, is the [Hotel Asia] near here?", "Kechirasiz, [Osiyo mehmonxonasi] shu yaqindami?"),
        m("A1", "Can I walk there?", "U yerga piyoda borsa boʻladimi?"),
        m("A1", "Turn right after the old mosque.", "Eski masjiddan keyin oʻngga buriling."),
        m("A1", "It's next to the big mosque.", "U katta masjidning yonida."),
        m("A2", "Can you show me on the map?", "Xaritada koʻrsatib bera olasizmi?"),
        m("A2", "Which number goes to the [zoo]?", "[Hayvonot bogʻi]ga qaysi raqamli avtobus boradi?"),
        m("A2", "How long does it take on foot?", "Piyoda qancha vaqt ketadi?"),
        m("A2", "Sorry, I'm a visitor here too.", "Kechirasiz, men ham bu yerga mehmon boʻlib kelganman."),
        m("B1", "I think I've taken the wrong turn somewhere.", "Menimcha, qayerdadir notoʻgʻri burilib qoʻydim."),
        m("B1", "Could you tell me when we get to my stop?", "Bekatimga yetganimizda aytib yuborasizmi?"),
      ]),
      group("Transportda", [
        m("A1", "[Our school bus] comes at half past seven.", "[Maktab avtobusimiz] yetti yarimda keladi."),
        m("A1", "The next train is in five minutes.", "Keyingi poyezd besh daqiqadan keyin."),
        m("A1", "Is this the right train for [Chirchik]?", "[Chirchiq]qa shu poyezd boradimi?"),
        m("A1", "Please wait for me here.", "Iltimos, meni shu yerda kuting."),
        m("A2", "Where do I change for the [green] line?", "[Yashil] liniyaga qayerda oʻtaman?"),
        m("A2", "How much is a taxi to the centre?", "Markazgacha taksi qancha turadi?"),
        m("A2", "The bus was full, so I waited for the next one.", "Avtobus toʻla edi, shuning uchun keyingisini kutdim."),
        m("A2", "We got home late because the metro was closed.", "Metro yopiq boʻlgani uchun uyga kech qaytdik."),
        m("B1", "There's always a traffic jam on this road at six.", "Bu yoʻlda soat oltida doim tirbandlik boʻladi."),
        m("B1", "I'd rather take the metro — it's faster than a taxi.", "Metroda borganim maʼqul — taksidan tezroq."),
      ]),
      group("Vokzal va aeroportda", [
        m("A1", "We leave at [nine] o'clock tomorrow.", "Ertaga soat [toʻqqiz]da joʻnaymiz."),
        m("A1", "Where can I buy a ticket?", "Chiptani qayerdan olsam boʻladi?"),
        m("A1", "Here's my passport.", "Mana pasportim."),
        m("A2", "Has the train to [Termez] left yet?", "[Termiz] poyezdi joʻnab ketdimi?"),
        m("A2", "I've only got one bag and a backpack.", "Menda bitta sumka va bitta ryukzak bor, xolos."),
        m("A2", "Can I take this bag on the plane?", "Bu sumkani samolyotga olib chiqsam boʻladimi?"),
        m("A2", "We waited at the airport for five hours.", "Aeroportda besh soat kutdik."),
        m("B1", "We have to check in two hours before the flight.", "Reysdan ikki soat oldin roʻyxatdan oʻtishimiz kerak."),
        m("B1", "My suitcase didn't arrive — who should I talk to?", "Chamadonim kelmadi — kim bilan gaplashishim kerak?"),
        m("B1", "I fell asleep and nearly missed my stop.", "Uxlab qolib, bekatimdan oʻtib ketishimga sal qoldi."),
      ]),
      group("Mehmonxonada", [
        m("A1", "I have a room for [three] nights.", "[Uch] kechaga xonam bor."),
        m("A1", "What time is breakfast?", "Nonushta soat nechada?"),
        m("A1", "The room is very clean and quiet.", "Xona juda toza va sokin."),
        m("A2", "I booked a double room on your website.", "Saytingizda ikki kishilik xona band qilgandim."),
        m("A2", "Is there free Wi-Fi in the rooms?", "Xonalarda bepul Wi-Fi bormi?"),
        m("A2", "The shower in my room isn't working.", "Xonamdagi dush ishlamayapti."),
        m("A2", "Could you wake us up at six tomorrow?", "Ertaga bizni oltida uygʻotib qoʻya olasizmi?"),
        m("B1", "Can we leave our bags here after we check out?", "Xonani topshirgandan keyin sumkalarimizni shu yerda qoldirsak boʻladimi?"),
        m("B1", "Is there anything interesting to see near the hotel?", "Mehmonxona yaqinida koʻrishga arziydigan biror narsa bormi?"),
        m("B1", "We'll definitely recommend this place to our friends.", "Bu joyni doʻstlarimizga albatta tavsiya qilamiz."),
      ]),
      group("Suhbat uchun: sayohat haqida", [
        m("A1", "Is there a train station in your town?", "Shaharchangizda temir yoʻl vokzali bormi?"),
        m("A1", "Do you walk or take the bus to work?", "Ishga piyoda borasizmi yoki avtobusdami?"),
        m("A1", "I want to visit [Khiva] one day.", "Bir kun [Xiva]ga borishni xohlayman."),
        m("A2", "Which city surprised you the most?", "Qaysi shahar sizni eng koʻp hayron qoldirgan?"),
        m("A2", "Do you prefer the mountains or the sea?", "Togʻlarni afzal koʻrasizmi yoki dengizni?"),
        m("A2", "I usually travel with [my family].", "Odatda [oilam] bilan sayohat qilaman."),
        m("B1", "Which country would you visit first and why?", "Birinchi boʻlib qaysi mamlakatga borardingiz va nega?"),
        m("B1", "Travelling alone teaches you to solve problems.", "Yolgʻiz sayohat qilish muammolarni hal qilishga oʻrgatadi."),
        m("B1", "If I had more money, I'd travel around Asia.", "Pulim koʻproq boʻlganida, Osiyo boʻylab sayohat qilardim."),
        m("B1", "The best trips are often the ones you don't plan.", "Eng yaxshi safarlar koʻpincha rejalashtirilmaganlari boʻladi."),
      ]),
    ],
    writing: {
      task: "Doʻstingizga 80–100 soʻzli xat yozing: yaqinda qilgan safaringiz haqida — qayerga, nima bilan bordingiz, nimalarni koʻrdingiz va nima yoqdi.",
      sample: {
        en: "Hi Sam,\nI've just come back from Nurata, a small town in the desert. We went there by shared taxi, and the trip took four hours.\nWe stayed in a yurt camp near a lake. During the day we rode camels, and at night we sat around the fire and sang songs. The sky was full of stars — I've never seen so many!\nThe only problem was the cold. The nights in the desert are freezing, so take a warm jacket if you go.\nWhere are you going this summer?\nSee you soon,\nAkmal",
        uz: "Salom, Sem!\nHozirgina choʻldagi kichik shaharcha — Nuratadan qaytdim. U yerga sherikchilik taksisida bordik, yoʻl toʻrt soat davom etdi.\nKoʻl yaqinidagi oʻtovlar oromgohida turdik. Kunduzi tuyada yurdik, kechasi esa gulxan atrofida oʻtirib qoʻshiq aytdik. Osmon yulduzlarga toʻla edi — hech qachon bunchalik koʻpini koʻrmaganman!\nYagona muammo — sovuq boʻldi. Choʻlda tunlar juda sovuq, shuning uchun borsang, issiq kurtka ol.\nBu yoz qayerga borasan?\nTez orada koʻrishguncha,\nAkmal",
      },
      phrases: ["I've just come back from …", "We went there by …", "We stayed in …", "During the day … / At night …", "The only problem was …", "See you soon,"],
      checklist: ["Qayerga va nima bilan borganingiz aytilganmi?", "Oʻtgan zamon feʼllari (went, stayed, rode) toʻgʻri ishlatildimi?", "Kamida bitta his-tuygʻu yoki baho bormi?", "Oxirida doʻstingizga savol berdingizmi?"],
    },
  },

  // ── 4-hafta: Health & Body
  "health-body": {
    words: [
      w("head", "bosh", "My head hurts when I don't sleep enough."),
      w("stomach", "oshqozon, qorin", "Don't swim on a full stomach."),
      w("throat", "tomoq", "Drink warm milk for a sore throat."),
      w("back", "bel, orqa", "Sitting all day is bad for your back."),
      w("ill / sick", "kasal", "Tom is ill, so he can't come today."),
      w("cold", "shamollash", "I've got a cold and a runny nose."),
      w("temperature", "harorat, isitma", "The nurse checked my temperature."),
      w("cough", "yoʻtal; yoʻtalmoq", "This cough keeps me awake at night."),
      w("hurt", "ogʻrimoq", "Does your leg still hurt?"),
      w("medicine", "dori", "Take this medicine after meals."),
      w("appointment", "qabulga yozilish", "I've got a dentist's appointment at four."),
      w("pharmacy", "dorixona", "There's a pharmacy on the corner."),
      w("rest", "dam olmoq; dam", "The doctor told me to rest for three days."),
      w("exercise", "jismoniy mashq", "Thirty minutes of exercise a day is enough."),
      w("fit", "baquvvat, chiniqqan", "My grandfather is still very fit."),
      w("get better", "tuzalmoq", "I hope you get better soon."),
    ],
    reading: {
      titleEn: "How I started walking",
      title: "Qanday qilib yurishni boshladim",
      paragraphs: [
        p("Two years ago I worked at a computer for ten hours a day. I drove to the office, took the lift and ate lunch at my desk. I often had headaches, and my back hurt all the time.", "Ikki yil oldin kuniga oʻn soat kompyuterda ishlardim. Ofisga mashinada borardim, liftda chiqardim va tushlikni stolimda yerdim. Boshim tez-tez ogʻrirdi, belim esa doim ogʻrib yurardi."),
        p("One day my doctor looked at my test results and said, 'You don't need medicine. You need to move.' She told me to walk for thirty minutes every day.", "Bir kuni shifokorim tahlil natijalarimga qarab: «Sizga dori kerak emas. Sizga harakat kerak», — dedi. U menga har kuni oʻttiz daqiqa piyoda yurishni buyurdi."),
        p("At first it was boring, and I found lots of excuses: the rain, the cold, my work. Then my neighbour Bahodir joined me. Now we walk around the park every evening and talk about our day.", "Avvaliga zerikarli edi va koʻp bahonalar topardim: yomgʻir, sovuq, ishim. Keyin qoʻshnim Bahodir menga qoʻshildi. Endi har oqshom bogʻ atrofida yuramiz va kunimiz haqida gaplashamiz."),
        p("I don't have headaches any more, I sleep better and I've lost six kilos. Last month we even climbed Chimgan together. Small steps really do change your life.", "Endi boshim ogʻrimaydi, yaxshiroq uxlayman va olti kilo ozdim. Oʻtgan oy hatto birga Chimyonga chiqdik. Kichik qadamlar haqiqatan ham hayotni oʻzgartiradi."),
      ],
      glossary: [p("lift", "lift"), p("test results", "tahlil natijalari"), p("excuse", "bahona"), p("join", "qoʻshilmoq"), p("lose weight / lose six kilos", "ozmoq / olti kilo ozmoq")],
      questions: [
        { q: "What problems did the writer have two years ago?", a: "Headaches and back pain." },
        { q: "What did the doctor tell him to do?", a: "To walk for thirty minutes every day." },
        { q: "How did his life change?", a: "He has no headaches, sleeps better and has lost six kilos." },
      ],
    },
    dialogue: {
      titleEn: "At the doctor's",
      title: "Shifokor qabulida",
      lines: [
        line("Doctor", "Good morning. What seems to be the problem?", "Xayrli tong. Nima bezovta qilyapti?"),
        line("Feruza", "I've had a sore throat and a cough for four days.", "Toʻrt kundan beri tomogʻim ogʻriyapti va yoʻtalyapman."),
        line("Doctor", "Have you got a temperature?", "Isitmangiz bormi?"),
        line("Feruza", "Yes, it was thirty-eight last night.", "Ha, kecha kechqurun oʻttiz sakkiz edi."),
        line("Doctor", "Let me have a look. Open your mouth, please… Your throat is very red.", "Bir koʻray-chi. Ogʻzingizni oching, iltimos… Tomogʻingiz juda qizarib ketgan."),
        line("Feruza", "Is it serious?", "Jiddiymi?"),
        line("Doctor", "No, it's a bad cold. Drink a lot of warm water and stay in bed for two or three days.", "Yoʻq, kuchli shamollash. Koʻp iliq suv iching va ikki-uch kun yotib dam oling."),
        line("Feruza", "Do I need any medicine?", "Biror dori kerakmi?"),
        line("Doctor", "Take these tablets three times a day after meals. You can get them at any pharmacy.", "Bu tabletkalarni kuniga uch mahal ovqatdan keyin iching. Ularni istalgan dorixonadan topasiz."),
        line("Feruza", "Can I go to work tomorrow?", "Ertaga ishga borsam boʻladimi?"),
        line("Doctor", "Not yet. Come back on Friday if you don't feel better.", "Hozircha yoʻq. Yaxshi boʻlmasangiz, juma kuni yana keling."),
      ],
      phrases: [p("What seems to be the problem?", "Nima bezovta qilyapti?"), p("I've had … for … days.", "… kundan beri …"), p("Let me have a look.", "Bir koʻray-chi."), p("… three times a day", "kuniga uch mahal"), p("Get well soon!", "Tezroq tuzalib keting!")],
    },
    memorize: [
      group("Oʻzimni qanday his qilyapman", [
        m("A1", "I'm very tired this morning.", "Bugun ertalab juda charchaganman."),
        m("A1", "My [stomach] hurts.", "[Qornim] ogʻriyapti."),
        m("A1", "At night I can't sleep well.", "Kechasi yaxshi uxlay olmayman."),
        m("A1", "I'm cold. I want to stay in bed.", "Sovqotyapman. Yotgim kelyapti."),
        m("A2", "I've got a terrible headache.", "Boshim qattiq ogʻriyapti."),
        m("A2", "I think I've caught a cold.", "Menimcha, shamollab qoldim."),
        m("A2", "I hurt my [leg] playing football.", "Futbol oʻynab [oyogʻim]ni lat yedirdim."),
        m("A2", "I feel much better than yesterday.", "Kechagidan ancha yaxshiman."),
        m("B1", "My eyes have been hurting all day.", "Kun boʻyi koʻzlarim ogʻriyapti."),
        m("B1", "I don't know what's wrong, but I just don't feel right.", "Nima boʻlganini bilmayman, lekin oʻzimni yaxshi his qilmayapman."),
      ]),
      group("Shifokorda va dorixonada", [
        m("A1", "Is the doctor here today?", "Shifokor bugun shu yerdami?"),
        m("A1", "How many times a day do I take it?", "Buni kuniga necha mahal ichaman?"),
        m("A1", "Do I need to come again?", "Yana kelishim kerakmi?"),
        m("A2", "Can I make an appointment for [tomorrow morning]?", "[Ertaga ertalab]ga qabulga yozilsam boʻladimi?"),
        m("A2", "It started [three days] ago.", "[Uch kun] oldin boshlandi."),
        m("A2", "Have you got anything for a headache?", "Bosh ogʻrigʻiga biror narsangiz bormi?"),
        m("A2", "Should I take it before or after meals?", "Ovqatdan oldin ichaymi yoki keyinmi?"),
        m("B1", "These pills made me feel sleepy last time.", "Oʻtgan safar bu dorilar uyqumni keltirgandi."),
        m("B1", "Is it possible to buy these tablets without a prescription?", "Bu tabletkalarni retseptsiz olish mumkinmi?"),
        m("B1", "The pain gets worse when I climb the stairs.", "Zinadan chiqqanimda ogʻriq kuchayadi."),
      ], "Dorini doim shifokor yoki farmatsevt aytgandek iching."),
      group("Maslahat berish", [
        m("A1", "Drink a lot of water.", "Koʻp suv iching."),
        m("A1", "Go to bed early tonight.", "Bugun erta yoting."),
        m("A2", "You need to rest for a few days.", "Bir necha kun dam olishingiz kerak."),
        m("A2", "Why don't you take a day off?", "Bir kun dam olsangiz-chi?"),
        m("A2", "Don't lift anything heavy for a week.", "Bir hafta ogʻir narsa koʻtarmang."),
        m("A2", "Put some ice on it.", "Ustiga muz qoʻying."),
        m("B1", "If I were you, I'd stop drinking so much coffee.", "Men sizning oʻrningizda boʻlsam, buncha koʻp qahva ichmasdim."),
        m("B1", "It might help to switch off your phone before bed.", "Yotishdan oldin telefonni oʻchirish yordam berishi mumkin."),
        m("B1", "You'd better stay at home until your temperature goes down.", "Isitmangiz tushmaguncha uyda qolganingiz maʼqul."),
        m("B1", "Have you tried doing some exercise in the morning?", "Ertalab biroz badantarbiya qilib koʻrganmisiz?"),
      ]),
      group("Sogʻlom odatlar", [
        m("A1", "I walk to work every day.", "Har kuni ishga piyoda boraman."),
        m("A1", "I eat fruit, not sweets.", "Shirinlik emas, meva yeyman."),
        m("A1", "We go swimming on [Thursdays].", "[Payshanba] kunlari suzishga boramiz."),
        m("A2", "I try to sleep at least seven hours.", "Kamida yetti soat uxlashga harakat qilaman."),
        m("A2", "I've stopped drinking cola.", "Kola ichishni tashladim."),
        m("A2", "I take the stairs instead of the lift.", "Lift oʻrniga zinadan chiqaman."),
        m("B1", "Since I started running, I've had more energy.", "Yugurishni boshlaganimdan beri kuchim koʻpaydi."),
        m("B1", "I'm trying to go to bed before midnight.", "Yarim tundan oldin yotishga harakat qilyapman."),
        m("B1", "Doing sport with friends keeps me going.", "Doʻstlar bilan sport qilish meni toʻxtatmaydi."),
        m("B1", "Staying healthy is cheaper than paying for doctors.", "Sogʻlom boʻlish shifokorlarga pul toʻlashdan arzonroq."),
      ]),
      group("Suhbat uchun: sogʻliq haqida", [
        m("A1", "How are you feeling today?", "Bugun oʻzingizni qanday his qilyapsiz?"),
        m("A1", "Do you do any sport?", "Biror sport bilan shugʻullanasizmi?"),
        m("A1", "What time do you usually go to sleep?", "Odatda soat nechada uxlaysiz?"),
        m("A2", "When did you last visit the dentist?", "Tish shifokoriga oxirgi marta qachon borgansiz?"),
        m("A2", "What do you do when you have a cold?", "Shamollaganda nima qilasiz?"),
        m("A2", "I'm not very fit, but I'm trying.", "Unchalik chiniqqan emasman, lekin harakat qilyapman."),
        m("B1", "Do you think people today are healthier than before?", "Sizningcha, bugungi odamlar avvalgilardan sogʻlomroqmi?"),
        m("B1", "What's one healthy habit you'd like to start?", "Qaysi bitta sogʻlom odatni boshlamoqchisiz?"),
        m("B1", "Stress can make you ill just like bad food.", "Stress ham yomon ovqat singari kasal qilishi mumkin."),
        m("B1", "I wish I had more time for sport.", "Koshki sportga koʻproq vaqtim boʻlsa."),
      ]),
    ],
    writing: {
      task: "Ustozingiz yoki rahbaringizga 60–80 soʻzli qisqa xabar (email) yozing: kasal boʻlib qolganingiz, nima boʻlgani, qancha vaqt kelolmasligingiz va topshiriqlarni qanday bajarishingiz haqida.",
      sample: {
        en: "Dear Mrs Rahimova,\nI'm sorry, but I can't come to class today. I've had a high temperature since last night, and the doctor told me to stay in bed for two days.\nI'll ask Sherzod to send me today's homework, and I'll do it at home. I hope to be back on Thursday.\nIf there is a test this week, could I take it next Monday?\nThank you for understanding.\nBest regards,\nMadina",
        uz: "Hurmatli Rahimova opa,\nKechirasiz, bugun darsga kela olmayman. Kecha kechqurundan beri isitmam baland, shifokor ikki kun yotib dam olishimni aytdi.\nSherzoddan bugungi uy vazifasini yuborib qoʻyishini soʻrayman va uni uyda bajaraman. Payshanba kuni qaytaman deb umid qilaman.\nAgar bu hafta test boʻlsa, uni kelasi dushanba topshirsam boʻladimi?\nTushunganingiz uchun rahmat.\nHurmat bilan,\nMadina",
      },
      phrases: ["I'm sorry, but I can't …", "I've had … since …", "The doctor told me to …", "I hope to be back on …", "Could I … ?", "Thank you for understanding."],
      checklist: ["Murojaat va xayrlashuv xushmuomala ohangdami?", "Sabab qisqa va aniq aytilganmi?", "Qachon qaytishingizni yozdingizmi?", "Topshiriqlar boʻyicha taklif yoki savol bormi?"],
    },
  },
};
