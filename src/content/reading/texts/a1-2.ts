import { p, q, w } from "../build.ts";
import type { ReadingText } from "../types.ts";

/**
 * A1 · 2-qism (docs/daraja-mezoni.md §3): 200–300 words, sentences of about ten words, seven questions. Each text uses
 * only the grammar up to its station (A1-20: Present Simple without negatives; A1-24: + questions and me / him / them…).
 */
export const a1Part2: ReadingText[] = [
  {
    id: "laylos-day",
    after: "A1-20",
    title: "Nargizaning bir kuni",
    titleEn: "A day in Nargiza's life",
    topic: "Ish va kun tartibi",
    paragraphs: [
      p(
        "Nargiza is a nurse. She lives in Andijan with her husband Bahodir and their two children, Ziyoda and Sherzod. Ziyoda is nine, and Sherzod is five. Nargiza works at a big children's hospital in the city centre.",
        "Nargiza — hamshira. U eri Bahodir va ikki farzandi — Ziyoda hamda Sherzod bilan Andijonda yashaydi. Ziyoda toʻqqiz yoshda, Sherzod esa besh yoshda. Nargiza shahar markazidagi katta bolalar kasalxonasida ishlaydi.",
      ),
      p(
        "Nargiza always gets up at half past five. The house is quiet at that time. She usually drinks a cup of green tea and eats some bread with honey. Bahodir often makes breakfast for the children. At seven o'clock Nargiza takes the bus to work. The bus journey takes forty minutes.",
        "Nargiza doim soat besh yarimda turadi. Bu paytda uy jimjit boʻladi. U odatda bir piyola koʻk choy ichib, asal bilan non yeydi. Bolalarga nonushtani koʻpincha Bahodir tayyorlaydi. Soat yettida Nargiza ishga avtobusda joʻnaydi. Avtobusda yoʻl qirq daqiqa davom etadi.",
      ),
      p(
        "Her work is hard. There are a lot of sick children in the hospital every day. Nargiza checks their temperature and gives medicine to the little patients. She often sings songs for the small children, and they love her songs. Twice a month she works at night, and then she sleeps in the morning.",
        "Uning ishi ogʻir. Kasalxonada har kuni kasal bolalar koʻp boʻladi. Nargiza kichkina bemorlarning haroratini oʻlchaydi va ularga dori beradi. U koʻpincha kichkintoylarga qoʻshiq aytib beradi, ular esa uning qoʻshiqlarini juda yaxshi koʻradi. Oyiga ikki marta u tunda ishlaydi, keyin ertalab uxlaydi.",
      ),
      p(
        "Nargiza finishes work at four o'clock. In the evening the family has dinner together. The children usually tell funny stories about their day. After dinner Ziyoda sits at her desk with her homework, and Sherzod plays with his toy cars. Bahodir often reads the news on his phone.",
        "Nargiza ishni soat toʻrtda tugatadi. Kechqurun oila birga kechki ovqatlanadi. Bolalar odatda kunlari qanday oʻtgani haqida kulgili voqealarni gapirib berishadi. Kechki ovqatdan keyin Ziyoda uy vazifasini olib stol oldida oʻtiradi, Sherzod esa oʻyinchoq mashinalari bilan oʻynaydi. Bahodir koʻpincha telefonida yangiliklarni oʻqiydi.",
      ),
      p(
        "Nargiza loves her job. She would like a small garden with roses one day. She would also like to visit Istanbul with her family. On Sundays the family sometimes goes to the park, and Nargiza takes a lot of photos.",
        "Nargiza oʻz ishini juda yaxshi koʻradi. U bir kun atirgullar ekilgan kichkina bogʻi boʻlishini istaydi. Yana oilasi bilan Istanbulga borishni xohlaydi. Yakshanba kunlari oila baʼzan parkka sayrga chiqadi, Nargiza esa koʻp suratga oladi.",
      ),
    ],
    glossary: [
      w("nurse", "hamshira"),
      w("husband", "er (turmush oʻrtogʻi)"),
      w("children's hospital", "bolalar kasalxonasi"),
      w("gets up", "(oʻrnidan) turadi"),
      w("honey", "asal"),
      w("journey", "yoʻl, safar"),
      w("hard", "ogʻir, qiyin"),
      w("sick", "kasal"),
      w("checks", "tekshiradi, oʻlchaydi"),
      w("temperature", "harorat"),
      w("medicine", "dori"),
      w("patients", "bemorlar"),
      w("twice a month", "oyiga ikki marta"),
      w("homework", "uy vazifasi"),
      w("roses", "atirgullar"),
    ],
    questions: [
      q("Nargiza works at a…", "Nargiza qayerda ishlaydi?", ["children's hospital.", "school.", "bank."], 0, "«Nargiza works at a big children's hospital in the city centre.»"),
      q("Nargiza always gets up at…", "Nargiza doim soat nechada turadi?", ["half past five.", "seven o'clock.", "four o'clock."], 0, "«Nargiza always gets up at half past five.» Yettida u ishga joʻnaydi, toʻrtda ishni tugatadi."),
      q("___ often makes breakfast for the children.", "Bolalarga nonushtani koʻpincha kim tayyorlaydi?", ["Bahodir", "Nargiza", "Ziyoda"], 0, "«Bahodir often makes breakfast for the children.»"),
      q("The bus journey takes…", "Avtobusda yoʻl qancha vaqt oladi?", ["forty minutes.", "four hours.", "fourteen minutes."], 0, "«The bus journey takes forty minutes.»"),
      q("Twice a month Nargiza…", "Oyiga ikki marta Nargiza nima qiladi?", ["works at night.", "goes to Istanbul.", "cooks dinner."], 0, "«Twice a month she works at night, and then she sleeps in the morning.»"),
      q("After dinner Sherzod…", "Kechki ovqatdan keyin Sherzod nima qiladi?", ["plays with his toy cars.", "sits at his desk.", "reads the news."], 0, "Uy vazifasini Ziyoda qiladi, yangiliklarni Bahodir oʻqiydi, Sherzod esa oʻyinchoq mashinalari bilan oʻynaydi."),
      q("Nargiza would like…", "Nargiza nimani istaydi?", ["a small garden with roses.", "a new job.", "a big car."], 0, "«She would like a small garden with roses one day.»"),
    ],
  },
  {
    id: "my-grandfather",
    after: "A1-24",
    title: "Mening bobom",
    titleEn: "My grandfather",
    topic: "Oila",
    paragraphs: [
      p(
        "My name is Javohir. I live in Namangan with my parents and my grandfather. His name is Karim, and he is seventy-five. In Namangan people call a grandfather 'buva'. I call him Buvajon.",
        "Mening ismim Javohir. Men Namanganda ota-onam va bobom bilan yashayman. Bobomning ismlari Karim, u kishi yetmish besh yoshdalar. Namanganda bobolarni «buva» deyishadi. Men u kishini «Buvajon» deb chaqiraman.",
      ),
      p(
        "Buvajon doesn't work now. He is a retired maths teacher, and he still loves numbers. Every morning he gets up at six and walks in the park with his friends. They sit on the same bench every day. They talk about football, the weather and the prices at the bazaar.",
        "Buvajon hozir ishlamaydilar. U kishi nafaqadagi matematika oʻqituvchisi, raqamlarni hali ham yaxshi koʻradilar. Har kuni ertalab soat oltida turib, doʻstlari bilan parkda sayr qiladilar. Ular har kuni bitta oʻrindiqda oʻtirishadi. Futbol, ob-havo va bozordagi narxlar haqida gaplashishadi.",
      ),
      p(
        "My grandfather loves books. He reads every day, and he has got a lot of old books in his room. He doesn't like TV, and he never watches films. 'A good book is my best friend,' he says. He has got a phone, and he only uses it for calls.",
        "Bobom kitobni juda yaxshi koʻradilar. Har kuni kitob oʻqiydilar, xonalarida eski kitoblar juda koʻp. Televizorni yoqtirmaydilar va hech qachon film koʻrmaydilar. «Yaxshi kitob — eng yaqin doʻstim», — deydilar. Telefonlari bor, lekin undan faqat qoʻngʻiroq qilish uchun foydalanadilar.",
      ),
      p(
        "Does Buvajon cook? Yes, he does! Every Friday he makes plov for the whole family. His plov is famous in our mahalla, and the neighbours often ask him for his recipe.",
        "Buvajon ovqat pishiradilarmi? Ha, pishiradilar! Har juma butun oilaga palov damlaydilar. U kishining palovi mahallamizda mashhur, qoʻshnilar koʻpincha retseptini soʻrashadi.",
      ),
      p(
        "After school I usually sit with him in his room, and we drink tea together. He helps me with my maths homework. He also tells me stories about his village and his school. His stories are funny and sometimes sad. I love him very much. Do you have a grandfather? What do you call him?",
        "Maktabdan keyin odatda u kishining xonasida oʻtiraman va birga choy ichamiz. Bobom matematikadan uy vazifamga yordam beradilar. Yana menga qishloqlari va maktablari haqida hikoyalar aytib beradilar. Hikoyalari kulgili, baʼzan esa gʻamgin boʻladi. Men bobomni juda yaxshi koʻraman. Sizning bobongiz bormi? Siz ularni nima deb chaqirasiz?",
      ),
    ],
    glossary: [
      w("buva", "bobo (Namangan shevasida)"),
      w("retired", "nafaqadagi"),
      w("still", "hali ham"),
      w("bench", "oʻrindiq, skameyka"),
      w("prices", "narxlar"),
      w("never", "hech qachon"),
      w("best friend", "eng yaqin doʻst"),
      w("calls", "qoʻngʻiroqlar"),
      w("whole", "butun"),
      w("famous", "mashhur"),
      w("neighbours", "qoʻshnilar"),
      w("recipe", "retsept (pishirish usuli)"),
      w("stories", "hikoyalar"),
      w("sad", "gʻamgin, qaygʻuli"),
    ],
    questions: [
      q("How old is Karim?", "Karim necha yoshda?", ["Seventy-five.", "Sixty-five.", "Fifty-seven."], 0, "«His name is Karim, and he is seventy-five.»"),
      q("What does Javohir call his grandfather?", "Javohir bobosini nima deb chaqiradi?", ["Buvajon.", "Bobojon.", "Karimjon."], 0, "«I call him Buvajon.»"),
      q("Does Karim work now?", "Karim hozir ishlaydimi?", ["No, he doesn't. He is retired.", "Yes, he does. He is a teacher.", "Yes, he works in the park."], 0, "«Buvajon doesn't work now. He is a retired maths teacher…»"),
      q("What do Karim and his friends talk about?", "Karim doʻstlari bilan nima haqida gaplashadi?", ["Football, the weather and prices.", "Books and films.", "Maths and numbers."], 0, "«They talk about football, the weather and the prices at the bazaar.»"),
      q("What doesn't Karim like?", "Karim nimani yoqtirmaydi?", ["TV.", "Books.", "Tea."], 0, "«He doesn't like TV, and he never watches films.»"),
      q("When does he make plov?", "U qachon palov damlaydi?", ["Every Friday.", "Every morning.", "Every Sunday."], 0, "«Every Friday he makes plov for the whole family.»"),
      q("How does Karim help Javohir?", "Karim Javohirga qanday yordam beradi?", ["He helps him with his maths homework.", "He takes him to school.", "He makes breakfast for him."], 0, "«He helps me with my maths homework.»"),
    ],
  },
  {
    id: "weekend-in-bukhara",
    after: "A1-31",
    title: "Buxoroda dam olish kunlari",
    titleEn: "A weekend in Bukhara",
    topic: "Sayohat",
    paragraphs: [
      p(
        "Last weekend my family and I went to Bukhara. We took the fast train from Tashkent on Saturday morning. The journey was long, but the train was comfortable and clean. My little brother Doniyor slept for two hours, and I read a book.",
        "Oʻtgan dam olish kunlari oilam bilan Buxoroga bordik. Shanba kuni ertalab Toshkentdan tezyurar poyezdga chiqdik. Yoʻl uzoq edi, lekin poyezd qulay va toza edi. Ukam Doniyor ikki soat uxladi, men esa kitob oʻqidim.",
      ),
      p(
        "Bukhara was beautiful! First we visited the Ark, an old fortress in the centre of the city. There were a lot of stairs, and Doniyor couldn't climb them because he was tired. My father carried him on his back! Then we saw the Kalon Minaret. It is very tall, and tourists can't go up it now.",
        "Buxoro juda goʻzal ekan! Avval shahar markazidagi qadimiy qalʼa — Arkni koʻrdik. U yerda zinapoyalar koʻp edi, Doniyor esa charchagani uchun ulardan chiqa olmadi. Dadam uni orqalarida koʻtarib chiqdilar! Keyin Minorai Kalonni koʻrdik. U juda baland, hozir sayyohlar unga chiqa olmaydi.",
      ),
      p(
        "In the afternoon we had lunch in a small café near Lyabi-Hauz. The plov was delicious, and the green tea was hot. Doniyor ate two plates of plov! After lunch we walked in the old streets and looked at carpets, plates and suzani.",
        "Tushdan keyin Labi Hovuz yonidagi kichkina kafeda tushlik qildik. Palov juda mazali, koʻk choy esa issiq edi. Doniyor ikki likopcha palov yedi! Tushlikdan keyin eski koʻchalarda sayr qilib, gilamlar, laganlar va soʻzanalarni tomosha qildik.",
      ),
      p(
        "In the evening there were a lot of tourists near the pool. They were from Italy, Japan and Germany. A girl asked me, 'Excuse me, can you help me? Where is the bus stop?' Her name was Emma, and she was from London. I spoke English with her for ten minutes! I was very happy, and my parents were proud of me.",
        "Kechqurun hovuz atrofida sayyohlar koʻp edi. Ular Italiya, Yaponiya va Germaniyadan kelgan ekan. Bir qiz mendan soʻradi: «Kechirasiz, yordam bera olasizmi? Avtobus bekati qayerda?» Uning ismi Emma ekan, u Londondan kelgan edi. Men u bilan oʻn daqiqa inglizcha gaplashdim! Juda xursand boʻldim, ota-onam esa men bilan faxrlanishdi.",
      ),
      p(
        "On Sunday morning we bought presents for our grandparents: a small suzani for Grandma and a doppi for Grandpa. Then we took the train home. Did we like Bukhara? Yes, very much! Next year I want to see Khiva.",
        "Yakshanba kuni ertalab buvim va bobomga sovgʻalar oldik: buvimga kichkina soʻzana, bobomga doʻppi. Keyin poyezdda uyga qaytdik. Buxoro bizga yoqdimi? Ha, juda! Kelasi yili Xivani koʻrmoqchiman.",
      ),
    ],
    glossary: [
      w("fast train", "tezyurar poyezd"),
      w("journey", "yoʻl, safar"),
      w("comfortable", "qulay"),
      w("fortress", "qalʼa"),
      w("stairs", "zinapoya"),
      w("climb", "chiqmoq (zinadan, togʻga)"),
      w("carried", "koʻtardi (carry — koʻtarmoq)"),
      w("minaret", "minora"),
      w("delicious", "juda mazali"),
      w("carpets", "gilamlar"),
      w("pool", "hovuz"),
      w("tourists", "sayyohlar"),
      w("proud of", "…dan faxrlanmoq"),
      w("presents", "sovgʻalar"),
      w("doppi", "doʻppi"),
    ],
    questions: [
      q("How did the family travel to Bukhara?", "Oila Buxoroga nimada bordi?", ["By fast train.", "By car.", "By plane."], 0, "«We took the fast train from Tashkent on Saturday morning.»"),
      q("Who slept on the train?", "Poyezdda kim uxladi?", ["Doniyor.", "The writer.", "Emma."], 0, "«My little brother Doniyor slept for two hours, and I read a book.»"),
      q("Why couldn't Doniyor climb the stairs?", "Doniyor nega zinadan chiqa olmadi?", ["He was tired.", "He was hungry.", "The gate was closed."], 0, "«…Doniyor couldn't climb them because he was tired.»"),
      q("Can tourists go up the Kalon Minaret now?", "Hozir sayyohlar Minorai Kalonga chiqa oladimi?", ["No, they can't.", "Yes, they can.", "Yes, in the evening."], 0, "«It is very tall, and tourists can't go up it now.»"),
      q("What did Doniyor eat in the café?", "Doniyor kafeda nima yedi?", ["Two plates of plov.", "A big cake.", "Nothing."], 0, "«Doniyor ate two plates of plov!»"),
      q("Who was Emma?", "Emma kim edi?", ["A girl from London.", "A tourist from Italy.", "A waiter in the café."], 0, "«Her name was Emma, and she was from London.»"),
      q("What did they buy for Grandpa?", "Bobosiga nima olishdi?", ["A doppi.", "A suzani.", "A carpet."], 0, "«…a small suzani for Grandma and a doppi for Grandpa.»"),
    ],
  },
  {
    id: "summer-plans",
    after: "A1-35",
    title: "Yozgi rejalar",
    titleEn: "Plans for the summer",
    topic: "Taʼtil",
    paragraphs: [
      p(
        "Hi! I'm Munisa, and I'm fourteen. I live in Tashkent. The summer holidays start next week, and I'm very happy! This summer is going to be busy and exciting. Here are my plans.",
        "Salom! Men Munisaman, oʻn toʻrt yoshdaman. Toshkentda yashayman. Yozgi taʼtil kelasi hafta boshlanadi, men juda xursandman! Bu yoz sermashgʻulot va qiziqarli oʻtadi. Mana mening rejalarim.",
      ),
      p(
        "First, I'm going to visit my aunt in Fergana for two weeks. Fergana is smaller than Tashkent, but it is greener and quieter. My aunt has got a big garden with apple and cherry trees. I love sitting under the trees and reading books. In the evenings we're going to cook together. My aunt makes the best samsa in our family!",
        "Avval Fargʻonaga, xolamnikiga ikki haftaga boraman. Fargʻona Toshkentdan kichikroq, lekin yashilroq va tinchroq. Xolamning olma va olcha daraxtlari oʻsadigan katta bogʻi bor. Daraxtlar tagida oʻtirib kitob oʻqishni juda yaxshi koʻraman. Kechqurunlari birga ovqat pishiramiz. Oilamizda eng mazali somsani xolam yopadi!",
      ),
      p(
        "In July my family is going to travel to Issyk-Kul in Kyrgyzstan. It is the biggest lake in the country, and the mountains around it are very beautiful. My brother Ulugbek loves swimming, but I hate swimming in cold water! I'm not going to swim. I'm going to walk in the mountains with my father and take photos.",
        "Iyulda oilamiz bilan Qirgʻizistondagi Issiqkoʻlga sayohat qilmoqchimiz. Bu mamlakatdagi eng katta koʻl, uning atrofidagi togʻlar esa juda goʻzal. Akam Ulugʻbek suzishni juda yaxshi koʻradi, men esa sovuq suvda suzishni yomon koʻraman! Men suzmayman. Dadam bilan togʻlarda sayr qilib, suratga olaman.",
      ),
      p(
        "In August I'm not going to travel. I'm going to go to an English course near our house. The lessons are three times a week. I want to speak English better, because next year I'm going to take an important exam. My dream is to study at a university in Seoul. It is a big dream, but I'm going to work hard!",
        "Avgustda hech qayerga bormayman. Uyimiz yaqinidagi ingliz tili kursiga qatnayman. Darslar haftasiga uch marta boʻladi. Ingliz tilida yaxshiroq gapirishni xohlayman, chunki kelasi yili muhim imtihon topshiraman. Orzuim — Seuldagi universitetda oʻqish. Bu katta orzu, lekin men astoydil harakat qilaman!",
      ),
      p("What about you? What are you going to do this summer?", "Sizchi? Bu yoz nima qilmoqchisiz?"),
    ],
    glossary: [
      w("holidays", "taʼtil"),
      w("exciting", "qiziqarli, hayajonli"),
      w("aunt", "xola, amma"),
      w("greener", "yashilroq"),
      w("quieter", "tinchroq"),
      w("cherry", "olcha, gilos"),
      w("lake", "koʻl"),
      w("mountains", "togʻlar"),
      w("take photos", "suratga olmoq"),
      w("course", "kurs"),
      w("important", "muhim"),
      w("exam", "imtihon"),
      w("dream", "orzu"),
      w("work hard", "astoydil harakat qilmoq"),
    ],
    questions: [
      q("When do the summer holidays start?", "Yozgi taʼtil qachon boshlanadi?", ["Next week.", "Next month.", "In August."], 0, "«The summer holidays start next week…»"),
      q("How long is Munisa going to stay in Fergana?", "Munisa Fargʻonada qancha qolmoqchi?", ["Two weeks.", "Two days.", "Two months."], 0, "«…visit my aunt in Fergana for two weeks.»"),
      q("Fergana is ___ than Tashkent.", "Fargʻona Toshkentdan qanday?", ["smaller", "bigger", "noisier"], 0, "«Fergana is smaller than Tashkent, but it is greener and quieter.»"),
      q("What does Munisa love doing in her aunt's garden?", "Munisa xolasining bogʻida nima qilishni yaxshi koʻradi?", ["Sitting under the trees and reading.", "Swimming.", "Making samsa."], 0, "«I love sitting under the trees and reading books.» Somsani xolasi yopadi."),
      q("Issyk-Kul is the ___ lake in Kyrgyzstan.", "Issiqkoʻl Qirgʻizistondagi qanday koʻl?", ["biggest", "smallest", "coldest"], 0, "«It is the biggest lake in the country…»"),
      q("Why isn't Munisa going to swim?", "Munisa nega suzmoqchi emas?", ["She hates swimming in cold water.", "She can't swim.", "The lake is closed."], 0, "«…I hate swimming in cold water! I'm not going to swim.»"),
      q("Why is she going to study English in August?", "U nega avgustda ingliz tilini oʻrganmoqchi?", ["She is going to take an important exam.", "She is going to visit London.", "Her aunt is an English teacher."], 0, "«…because next year I'm going to take an important exam.»"),
    ],
  },
];
