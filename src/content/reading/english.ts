import { q } from "../lessons/build.ts";
import type { ReadingText } from "./types.ts";

/**
 * Reading texts of the English map (plan docs/reja.md §4 R, 2026-12-01). Our own texts: each one uses only the grammar up
 * to its `after` station and the words of its level (docs/daraja-mezoni.md); facts about Uzbekistan were checked. A1 texts
 * 60–120 words, A2 130–200, B1 180–260. Questions are about the text only, three options each.
 */
const p = (en: string, uz: string) => ({ en, uz });
const w = (en: string, uz: string) => ({ en, uz });
const TFN = (answer: "True" | "False" | "Not given") => ({ options: ["True", "False", "Not given"], answer: ["True", "False", "Not given"].indexOf(answer) });
const tf = (prompt: string, uz: string, answer: "True" | "False" | "Not given", explain: string) => {
  const o = TFN(answer);
  return q(prompt, uz, o.options, o.answer, explain);
};

export const englishReading: ReadingText[] = [
  // ── A1 · 1-qism
  {
    id: "my-family",
    after: "A1-05",
    title: "Mening oilam",
    titleEn: "My family",
    topic: "Oila",
    paragraphs: [
      p("Hello! My name is Aziz. I am twelve. I am a pupil. We are from Samarkand. Samarkand is an old and beautiful city.", "Salom! Mening ismim Aziz. Men oʻn ikki yoshdaman. Men oʻquvchiman. Biz Samarqanddanmiz. Samarqand — qadimiy va goʻzal shahar."),
      p("My father is a doctor. His hospital is big and new. My mother is a teacher. Her pupils are very good. My parents are kind.", "Dadam shifokor. Uning kasalxonasi katta va yangi. Onam oʻqituvchi. Uning oʻquvchilari juda yaxshi. Ota-onam mehribon."),
      p("My sister is Laylo. She is eight. Her eyes are black and her hair is long. Our cat is small and white. Its name is Snow. We are a happy family.", "Singlimning ismi Laylo. U sakkiz yoshda. Uning koʻzlari qora, sochi uzun. Mushugimiz kichkina va oq. Uning ismi Snow (Qor). Biz baxtli oilamiz."),
    ],
    glossary: [w("pupil", "oʻquvchi"), w("old", "qadimiy, eski"), w("beautiful", "goʻzal, chiroyli"), w("hospital", "kasalxona"), w("kind", "mehribon"), w("eyes", "koʻzlar"), w("hair", "soch"), w("long", "uzun"), w("happy", "baxtli")],
    questions: [
      q("How old is Aziz?", "Aziz necha yoshda?", ["He is twelve.", "He is eight.", "He is ten."], 0, "Matnda: «I am twelve.»"),
      q("Where are they from?", "Ular qayerdan?", ["From Samarkand.", "From Tashkent.", "From Bukhara."], 0, "«We are from Samarkand.»"),
      q("Is his mother a doctor?", "Onasi shifokormi?", ["No, she is a teacher.", "Yes, she is.", "No, she is a pupil."], 0, "«My mother is a teacher.» Shifokor — dadasi."),
      q("Who is Laylo?", "Laylo kim?", ["His sister.", "His mother.", "His cat."], 0, "«My sister is Laylo.»"),
      q("What is the name of the cat?", "Mushukning ismi nima?", ["Snow", "Laylo", "Aziz"], 0, "«Its name is Snow.»"),
    ],
  },
  {
    id: "our-flat",
    after: "A1-10",
    title: "Bizning kvartiramiz",
    titleEn: "Our flat",
    topic: "Uy",
    paragraphs: [
      p("This is our flat. It is on the third floor of a tall building. There are five rooms in our flat: a living room, a kitchen, a bathroom and two bedrooms.", "Bu bizning kvartiramiz. U baland binoning uchinchi qavatida. Kvartiramizda beshta xona bor: mehmonxona, oshxona, hammom va ikkita yotoqxona."),
      p("The living room is big. There is a sofa in front of the window and there is a TV on the wall. My grandfather's chair is next to the sofa. It is old, and it is his favourite chair.", "Mehmonxona katta. Deraza oldida divan, devorda televizor bor. Bobomning kursisi divan yonida. U eski, va bu uning eng sevimli kursisi."),
      p("My room is small and nice. There is a bed under the window and a desk next to the door. My books are on the desk and my bag is under the bed. That picture on the wall is my sister's.", "Mening xonam kichkina va shinam. Deraza tagida karavot, eshik yonida yozuv stoli bor. Kitoblarim stol ustida, sumkam karavot tagida. Devordagi anavi surat — singlimniki."),
    ],
    glossary: [w("flat", "kvartira"), w("floor", "qavat"), w("building", "bino"), w("living room", "mehmonxona"), w("bedroom", "yotoqxona"), w("sofa", "divan"), w("wall", "devor"), w("favourite", "eng sevimli"), w("desk", "yozuv stoli"), w("picture", "rasm, surat")],
    questions: [
      q("Where is the flat?", "Kvartira qayerda?", ["On the third floor.", "On the first floor.", "In a small house."], 0, "«It is on the third floor of a tall building.»"),
      q("Where is the sofa?", "Divan qayerda?", ["In front of the window.", "Under the window.", "Next to the door."], 0, "«There is a sofa in front of the window.»"),
      q("Is the chair next to the sofa new?", "Divan yonidagi kursi yangimi?", ["No, it is old.", "Yes, it is new.", "There isn't a chair."], 0, "«It is old, and it is his favourite chair.»"),
      q("Where is the bed?", "Karavot qayerda?", ["Under the window.", "Next to the door.", "In the kitchen."], 0, "«There is a bed under the window.»"),
      q("Is the picture on the wall the sister's?", "Devordagi surat singlisinikimi?", ["Yes, it is.", "No, it is the grandfather's.", "No, it is mine."], 0, "«That picture on the wall is my sister's.»"),
    ],
  },
  {
    id: "malikas-bag",
    after: "A1-12",
    title: "Malikaning sumkasi",
    titleEn: "What is in Malika's bag?",
    topic: "Kundalik hayot",
    paragraphs: [
      p("Malika is a student at a university in Tashkent. It is Monday morning and it is cold. It is eight o'clock and Malika is at the bus stop.", "Malika Toshkentdagi universitet talabasi. Dushanba, ertalab, havo sovuq. Soat sakkiz, Malika avtobus bekatida."),
      p("Malika has got a big brown bag. What is in it? There is a phone, a pen and two notebooks. There is a red umbrella in the bag too. It is cloudy today.", "Malikaning katta jigarrang sumkasi bor. Unda nima bor? Telefon, ruchka va ikkita daftar. Sumkada qizil soyabon ham bor. Bugun havo bulutli."),
      p("Malika hasn't got a car. Her bike is at home. Her friend Dilnoza is at the bus stop too. Dilnoza has got a small bag. Her books are in her hand!", "Malikaning mashinasi yoʻq. Velosipedi uyda. Dugonasi Dilnoza ham bekatda. Dilnozaning kichkina sumkasi bor. Kitoblari esa qoʻlida!"),
    ],
    glossary: [w("university", "universitet"), w("bus stop", "avtobus bekati"), w("brown", "jigarrang"), w("notebook", "daftar"), w("umbrella", "soyabon"), w("cloudy", "bulutli"), w("bike", "velosiped"), w("hand", "qoʻl")],
    questions: [
      q("What day is it?", "Bugun qaysi kun?", ["Monday.", "Sunday.", "Friday."], 0, "«It is Monday morning.»"),
      q("What time is it?", "Soat necha?", ["Eight o'clock.", "Nine o'clock.", "Seven o'clock."], 0, "«It is eight o'clock.»"),
      q("Has Malika got a car?", "Malikaning mashinasi bormi?", ["No, she hasn't.", "Yes, she has.", "Yes, a red car."], 0, "«Malika hasn't got a car.»"),
      q("What colour is the umbrella?", "Soyabon qanday rangda?", ["Red.", "Brown.", "Black."], 0, "«There is a red umbrella in the bag too.»"),
      q("Has Dilnoza got a big bag?", "Dilnozaning sumkasi kattami?", ["No, she has got a small bag.", "Yes, she has.", "No, she hasn't got a bag."], 0, "«Dilnoza has got a small bag.»"),
    ],
  },
  {
    id: "at-the-market",
    after: "A1-15",
    title: "Bozorda",
    titleEn: "At the Chorsu market",
    topic: "Xarid",
    paragraphs: [
      p("It is Saturday. Aziz and his mother are at the Chorsu market. The market is big and old. There are fruit, vegetables, bread, rice and spices.", "Shanba. Aziz va onasi Chorsu bozorida. Bozor katta va qadimiy. U yerda meva, sabzavot, non, guruch va ziravorlar bor."),
      p("Mother: Let's buy apples first.\nSeller: Good morning! Can I help you?\nMother: Yes, please. Can I have a kilo of apples and two kilos of tomatoes?\nSeller: Here you are. The apples are very sweet today.", "Ona: Avval olma olaylik.\nSotuvchi: Xayrli tong! Sizga yordam bera olamanmi?\nOna: Ha, iltimos. Bir kilo olma va ikki kilo pomidor bera olasizmi?\nSotuvchi: Mana, oling. Olmalar bugun juda shirin."),
      p("Aziz: Mum, can I have a bottle of water?\nMother: Yes, you can. Let's buy bread too. The bread here is hot and fresh.\nAziz: Look! Honey!\nMother: Don't run, Aziz! The market is very busy.", "Aziz: Oyi, bir shisha suv olsam boʻladimi?\nOna: Ha, boʻladi. Non ham olaylik. Bu yerning noni issiq va yangi.\nAziz: Qarang! Asal!\nOna: Yugurma, Aziz! Bozor juda gavjum."),
    ],
    glossary: [w("market", "bozor"), w("fruit", "meva"), w("vegetables", "sabzavotlar"), w("spices", "ziravorlar"), w("seller", "sotuvchi"), w("a kilo of", "bir kilo"), w("a bottle of", "bir shisha"), w("fresh", "yangi (uzilgan, yopilgan)"), w("honey", "asal"), w("busy", "gavjum; band")],
    questions: [
      q("Where are Aziz and his mother?", "Aziz va onasi qayerda?", ["At the market.", "At school.", "At home."], 0, "«Aziz and his mother are at the Chorsu market.»"),
      q("Can I have a kilo of ___ and two kilos of tomatoes?", "Onasi birinchi nimani soʻradi?", ["apples", "rice", "honey"], 0, "«Can I have a kilo of apples and two kilos of tomatoes?»"),
      q("Can Aziz have a bottle of water?", "Aziz bir shisha suv olsa boʻladimi?", ["Yes, he can.", "No, he can't.", "No, only juice."], 0, "Onasi: «Yes, you can.»"),
      q("The bread at the market is…", "Bozordagi non qanday?", ["hot and fresh.", "old and cold.", "sweet."], 0, "«The bread here is hot and fresh.»"),
      q("Don't ___, Aziz! The market is very busy.", "Onasi Azizga nima qilmaslikni aytdi?", ["run", "sit", "eat"], 0, "«Don't run, Aziz!»"),
    ],
  },

  // ── A1 · 2-qism
  {
    id: "laylos-day",
    after: "A1-20",
    title: "Laylo hayotidan bir kun",
    titleEn: "A day in Laylo's life",
    topic: "Ish va kun tartibi",
    paragraphs: [
      p("Laylo is a nurse. She lives in Andijan with her husband and their two children. She works in a big hospital in the city centre.", "Laylo hamshira. U eri va ikki farzandi bilan Andijonda yashaydi. U shahar markazidagi katta kasalxonada ishlaydi."),
      p("Laylo always gets up at six o'clock. She usually drinks a cup of tea and eats some bread with cheese. Her husband Jasur often cooks eggs for the children. At seven o'clock Laylo takes the bus to work.", "Laylo doim soat oltida turadi. U odatda bir piyola choy ichib, pishloqli non yeydi. Eri Jasur koʻpincha bolalarga tuxum pishiradi. Soat yettida Laylo ishga avtobusda ketadi."),
      p("Laylo works hard. There are a lot of sick people in the hospital every day. She sometimes works at night. Then she sleeps in the morning.", "Laylo astoydil ishlaydi. Kasalxonada har kuni bemorlar koʻp. U baʼzan tunda ishlaydi. Shunda ertalab uxlaydi."),
      p("In the evening the family has dinner together. The children usually do their homework, and Jasur reads the news. Laylo likes her job very much. She would like a big garden one day.", "Kechqurun oila birga kechki ovqatlanadi. Bolalar odatda uy vazifasini qiladi, Jasur esa yangiliklarni oʻqiydi. Laylo ishini juda yaxshi koʻradi. Bir kun katta bogʻi boʻlishini istaydi."),
    ],
    glossary: [w("nurse", "hamshira"), w("husband", "er"), w("city centre", "shahar markazi"), w("gets up", "turadi (uygʻonib)"), w("cheese", "pishloq"), w("works hard", "astoydil ishlaydi"), w("sick", "kasal, bemor"), w("together", "birga"), w("homework", "uy vazifasi"), w("one day", "bir kun (kelajakda)")],
    questions: [
      q("Laylo is a ___.", "Laylo kim boʻlib ishlaydi?", ["nurse", "teacher", "doctor"], 0, "«Laylo is a nurse.»"),
      q("Laylo always gets up at ___.", "Laylo doim soat nechada turadi?", ["six o'clock", "seven o'clock", "eight o'clock"], 0, "«Laylo always gets up at six o'clock.»"),
      q("___ often cooks eggs for the children.", "Bolalarga kim koʻpincha tuxum pishiradi?", ["Jasur", "Laylo", "The children"], 0, "«Her husband Jasur often cooks eggs for the children.»"),
      q("At night Laylo sometimes…", "Laylo baʼzan tunda nima qiladi?", ["works.", "cooks.", "reads the news."], 0, "«She sometimes works at night.»"),
      q("Laylo would like…", "Laylo nimani istaydi?", ["a big garden.", "a new job.", "a big car."], 0, "«She would like a big garden one day.»"),
    ],
  },
  {
    id: "my-grandfather",
    after: "A1-24",
    title: "Mening bobom",
    titleEn: "My grandfather",
    topic: "Oila",
    paragraphs: [
      p("My grandfather's name is Karim. He is seventy-five, and he lives with us in Namangan. He doesn't work now. Every morning he walks in the park with his friends. They talk about football and the weather.", "Bobomning ismi Karim. U yetmish besh yoshda va biz bilan Namanganda yashaydi. U hozir ishlamaydi. Har kuni ertalab doʻstlari bilan parkda sayr qiladi. Ular futbol va ob-havo haqida gaplashishadi."),
      p("My grandfather loves books. He reads every day. He doesn't like TV, and he never watches films. He often tells us stories about his life.", "Bobom kitoblarni juda yaxshi koʻradi. U har kuni kitob oʻqiydi. Televizorni yoqtirmaydi va hech qachon film koʻrmaydi. U bizga koʻpincha hayoti haqida hikoyalar aytib beradi."),
      p("I love him very much. When do I see him? Every day! After school I visit him in his room, and we drink tea together. He helps me with my homework. Do you have a grandfather? What does he like?", "Men uni juda yaxshi koʻraman. Uni qachon koʻraman? Har kuni! Maktabdan keyin xonasiga kiraman va birga choy ichamiz. U uy vazifamga yordam beradi. Sizning bobongiz bormi? U nimani yoqtiradi?"),
    ],
    glossary: [w("seventy-five", "yetmish besh"), w("walks", "sayr qiladi, yuradi"), w("talk about", "…haqida gaplashmoq"), w("weather", "ob-havo"), w("never", "hech qachon"), w("stories", "hikoyalar"), w("life", "hayot"), w("visit", "koʻrgani kirmoq, bormoq"), w("together", "birga")],
    questions: [
      q("How old is Karim?", "Karim necha yoshda?", ["Seventy-five.", "Sixty-five.", "Fifty."], 0, "«He is seventy-five.»"),
      q("Does he work now?", "U hozir ishlaydimi?", ["No, he doesn't.", "Yes, he does.", "Yes, in the park."], 0, "«He doesn't work now.»"),
      q("Where does he walk every morning?", "U har kuni ertalab qayerda sayr qiladi?", ["In the park.", "In the hospital.", "At school."], 0, "«Every morning he walks in the park with his friends.»"),
      q("What doesn't he like?", "U nimani yoqtirmaydi?", ["TV.", "Books.", "Football."], 0, "«He doesn't like TV.»"),
      q("What does he help the writer with?", "U hikoyachiga nima bilan yordam beradi?", ["Homework.", "Football.", "Films."], 0, "«He helps me with my homework.»"),
    ],
  },
  {
    id: "weekend-in-bukhara",
    after: "A1-31",
    title: "Buxoroda dam olish kunlari",
    titleEn: "A weekend in Bukhara",
    topic: "Sayohat",
    paragraphs: [
      p("Last weekend my family and I went to Bukhara. We went by train on Saturday morning. The journey was long, but it was comfortable.", "Oʻtgan dam olish kunlari oilam bilan Buxoroga bordik. Shanba kuni ertalab poyezdda yoʻlga chiqdik. Yoʻl uzoq edi, lekin qulay edi."),
      p("Bukhara was beautiful! First we visited the old city. We saw the Ark and the Kalon Minaret. There were a lot of stairs in the Ark, and my little brother couldn't climb them, because he was tired. In the afternoon we had lunch in a small café. The plov was delicious.", "Buxoro juda goʻzal edi! Avval eski shaharni aylandik. Ark va Minorai Kalonni koʻrdik. Arkda zinapoyalar koʻp edi, ukam ulardan chiqa olmadi, chunki charchagan edi. Tushdan keyin kichkina kafeda tushlik qildik. Palov juda mazali edi."),
      p("In the evening we walked near Lyabi-Hauz. There were a lot of tourists there. They were from Italy, Japan and Germany. I spoke English with a girl from London! Her name was Emma.", "Kechqurun Labi Hovuz atrofida sayr qildik. U yerda sayyohlar koʻp edi. Ular Italiya, Yaponiya va Germaniyadan edi. Men Londonlik bir qiz bilan inglizcha gaplashdim! Uning ismi Emma edi."),
      p("On Sunday we bought presents for our friends, and then we came home. Did we like Bukhara? Yes, very much!", "Yakshanba kuni doʻstlarimizga sovgʻalar sotib oldik, keyin uyga qaytdik. Buxoro bizga yoqdimi? Ha, juda!"),
    ],
    glossary: [w("journey", "yoʻl, safar"), w("comfortable", "qulay"), w("old city", "eski shahar"), w("minaret", "minora"), w("climb", "chiqmoq, tirmashmoq"), w("stairs", "zinapoya"), w("delicious", "juda mazali"), w("tourists", "sayyohlar"), w("presents", "sovgʻalar")],
    questions: [
      q("How did they go to Bukhara?", "Ular Buxoroga nimada borishdi?", ["By train.", "By car.", "By plane."], 0, "«We went by train on Saturday morning.»"),
      q("Why couldn't the little brother climb the stairs?", "Ukasi nega zinadan chiqa olmadi?", ["He was tired.", "He was hungry.", "The stairs were closed."], 0, "«…because he was tired.»"),
      q("Where did they have lunch?", "Ular qayerda tushlik qilishdi?", ["In a small café.", "At home.", "On the train."], 0, "«In the afternoon we had lunch in a small café.»"),
      q("Who did the writer speak English with?", "Hikoyachi kim bilan inglizcha gaplashdi?", ["A girl from London.", "A boy from Italy.", "His brother."], 0, "«I spoke English with a girl from London!»"),
      q("What did they do on Sunday?", "Yakshanba kuni nima qilishdi?", ["They bought presents.", "They visited the Ark.", "They went to London."], 0, "«On Sunday we bought presents for our friends.»"),
    ],
  },
  {
    id: "summer-plans",
    after: "A1-35",
    title: "Yozgi rejalar",
    titleEn: "Plans for the summer",
    topic: "Taʼtil",
    paragraphs: [
      p("Hi, I'm Dilnoza. The summer holidays start next week, and I'm very happy! This summer is going to be the best summer of my life.", "Salom, men Dilnozaman. Yozgi taʼtil kelasi hafta boshlanadi va men juda xursandman! Bu yoz hayotimdagi eng yaxshi yoz boʻladi."),
      p("First, I'm going to visit my aunt in Fergana. Fergana is smaller than Tashkent, but it is greener and quieter. My aunt has got a big garden with apple trees. I love sitting in her garden and reading books.", "Avval Fargʻonadagi xolamnikiga boraman. Fargʻona Toshkentdan kichikroq, lekin yashilroq va tinchroq. Xolamning olma daraxtlari bor katta bogʻi bor. Uning bogʻida oʻtirib kitob oʻqishni juda yaxshi koʻraman."),
      p("In July my family is going to travel to Issyk-Kul. It is the biggest lake in Kyrgyzstan. My brother likes swimming, but I hate swimming in cold water! I'm going to walk in the mountains.", "Iyulda oilam bilan Issiqkoʻlga sayohat qilmoqchimiz. U Qirgʻizistondagi eng katta koʻl. Akam suzishni yaxshi koʻradi, men esa sovuq suvda suzishni yomon koʻraman! Men togʻlarda sayr qilaman."),
      p("In August I'm not going to travel. I'm going to learn English every day, because next year I'm going to take an important exam.", "Avgustda sayohat qilmayman. Har kuni ingliz tili oʻrganaman, chunki kelasi yili muhim imtihon topshirmoqchiman."),
    ],
    glossary: [w("holidays", "taʼtil"), w("aunt", "xola, amma"), w("greener", "yashilroq"), w("quieter", "tinchroq"), w("apple trees", "olma daraxtlari"), w("travel", "sayohat qilmoq"), w("lake", "koʻl"), w("mountains", "togʻlar"), w("important", "muhim"), w("exam", "imtihon")],
    questions: [
      q("When do the summer holidays start?", "Yozgi taʼtil qachon boshlanadi?", ["Next week.", "Next month.", "In August."], 0, "«The summer holidays start next week.»"),
      q("Fergana is ___ than Tashkent.", "Fargʻona Toshkentga nisbatan qanday?", ["smaller", "bigger", "noisier"], 0, "«Fergana is smaller than Tashkent.»"),
      q("What does Dilnoza love doing in her aunt's garden?", "Dilnoza xolasining bogʻida nima qilishni yaxshi koʻradi?", ["Reading books.", "Swimming.", "Cooking."], 0, "«I love sitting in her garden and reading books.»"),
      q("Issyk-Kul is the ___ lake in Kyrgyzstan.", "Issiqkoʻl qanday koʻl?", ["biggest", "smallest", "warmest"], 0, "«It is the biggest lake in Kyrgyzstan.»"),
      q("What is she going to do in August?", "Avgustda u nima qilmoqchi?", ["Learn English.", "Travel to Issyk-Kul.", "Visit her aunt."], 0, "«I'm going to learn English every day.»"),
    ],
  },

  // ── A2
  {
    id: "the-lights-went-out",
    after: "A2-04",
    title: "Chiroq oʻchgan oqshom",
    titleEn: "The night the lights went out",
    topic: "Hikoya",
    paragraphs: [
      p("Last Tuesday was a strange evening. At about eight o'clock, my parents were watching the news, my sister was doing her homework, and I was cooking dinner. It was raining hard outside.", "Oʻtgan seshanba gʻalati oqshom boʻldi. Soat sakkizlarda ota-onam yangiliklarni koʻrayotgan, singlim uy vazifasini qilayotgan, men esa kechki ovqat pishirayotgan edim. Tashqarida kuchli yomgʻir yogʻayotgan edi."),
      p("Suddenly, all the lights went out. The TV stopped and the kitchen was completely dark. 'What happened?' my sister shouted. 'I can't see my book!'", "Birdan hamma chiroqlar oʻchdi. Televizor toʻxtadi, oshxona butunlay qorongʻi boʻldi. «Nima boʻldi?» — deb qichqirdi singlim. «Kitobimni koʻrolmayapman!»"),
      p("My father found a torch while my mother was looking for candles. We put the candles on the kitchen table and sat together. We weren't watching TV and we weren't looking at our phones.", "Onam sham qidirayotganda dadam fonar topdi. Shamlarni oshxona stoliga qoʻyib, birga oʻtirdik. Televizor ham koʻrmayotgan edik, telefonlarimizga ham qaramayotgan edik."),
      p("My grandfather was staying with us that week, and he told us stories about his childhood. When he was a boy, his village didn't have electricity. Children did their homework by candlelight. We listened to him for two hours. While he was talking, the rain stopped. At ten o'clock the lights came back on. We all laughed — it was the best evening of the month.", "Oʻsha hafta bobom biznikida turgan edi, u bizga bolaligi haqida hikoya qilib berdi. U bolaligida qishlogʻida elektr yoʻq edi. Bolalar uy vazifasini sham yorugʻida qilishardi. Biz uni ikki soat tingladik. U gapirayotganda yomgʻir tindi. Soat oʻnda chiroqlar qaytib yondi. Hammamiz kulib yubordik — bu oyning eng yaxshi oqshomi edi."),
    ],
    glossary: [w("strange", "gʻalati"), w("suddenly", "birdan"), w("went out (lights)", "oʻchdi (chiroq)"), w("completely", "butunlay"), w("shout", "qichqirmoq"), w("torch", "fonar (qoʻl chirogʻi)"), w("candle", "sham"), w("childhood", "bolalik"), w("electricity", "elektr"), w("came back on", "qaytib yondi")],
    questions: [
      q("What was the writer doing when the lights went out?", "Chiroq oʻchganda hikoyachi nima qilayotgan edi?", ["Cooking dinner.", "Watching the news.", "Doing homework."], 0, "«…and I was cooking dinner.»"),
      q("Who found a torch?", "Fonarni kim topdi?", ["The father.", "The mother.", "The grandfather."], 0, "«My father found a torch.»"),
      tf("The grandfather's village had electricity when he was a boy.", "Bobosining qishlogʻida u bolaligida elektr bor edi.", "False", "«…his village didn't have electricity.»"),
      q("What happened while the grandfather was talking?", "Bobosi gapirayotganda nima boʻldi?", ["The rain stopped.", "The lights came back on.", "The TV started."], 0, "«While he was talking, the rain stopped.» Chiroq esa soat oʻnda yondi."),
      tf("The family bought a new TV the next day.", "Oila ertasi kuni yangi televizor sotib oldi.", "Not given", "Matnda bu haqda hech narsa yoʻq."),
    ],
  },
  {
    id: "a-new-job",
    after: "A2-13",
    title: "Yangi ish",
    titleEn: "A new job",
    topic: "Ish",
    paragraphs: [
      p("Hi Malika,\nGreat news — I got the job at the travel agency! I start on Monday. The office opens at nine, so I'm meeting my new boss at a quarter to nine. I'm a bit nervous, but I'm sure it will be fine.", "Salom, Malika!\nAjoyib yangilik — sayyohlik agentligidagi ishga qabul qilindim! Dushanba kuni boshlayman. Ofis soat toʻqqizda ochiladi, shuning uchun yangi rahbarim bilan sakkizdan qirq besh daqiqa oʻtganda uchrashaman. Biroz hayajondaman, lekin hammasi yaxshi boʻlishiga ishonaman."),
      p("I'm going to work with tourists from Europe, so I need to practise my English every day. My manager says I'll travel to Istanbul and Dubai next year. I can't wait!", "Yevropalik sayyohlar bilan ishlayman, shuning uchun har kuni ingliz tilimni mashq qilishim kerak. Rahbarimning aytishicha, kelasi yili Istanbul va Dubayga safar qilarkanman. Toqatim yoʻq!"),
      p("This weekend I'm going to buy some new clothes. I decided to buy a grey suit and a few white shirts. On Saturday evening I'm having dinner with my family to celebrate. Would you like to come? We're meeting at the Navruz restaurant at seven. I'll send you the address.\nWrite soon!\nKamola", "Shu dam olish kunlari yangi kiyimlar sotib olaman. Kulrang kostyum va bir nechta oq koʻylak olishga qaror qildim. Shanba kuni kechqurun buni nishonlash uchun oilam bilan kechki ovqat qilamiz. Kelishni istaysizmi? Soat yettida «Navruz» restoranida uchrashamiz. Manzilni yuboraman.\nTezroq javob yozing!\nKamola"),
    ],
    glossary: [w("travel agency", "sayyohlik agentligi"), w("boss", "rahbar, xoʻjayin"), w("a quarter to nine", "toʻqqizga chorak bor (8:45)"), w("nervous", "hayajonlangan, xavotirli"), w("practise", "mashq qilmoq"), w("manager", "boshqaruvchi, menejer"), w("I can't wait!", "Sabrim chidamayapti!"), w("suit", "kostyum"), w("celebrate", "nishonlamoq"), w("address", "manzil")],
    questions: [
      q("Where is Kamola's new job?", "Kamolaning yangi ishi qayerda?", ["At a travel agency.", "At a restaurant.", "At a hotel."], 0, "«I got the job at the travel agency!»"),
      q("What time is she meeting her new boss?", "U yangi rahbari bilan soat nechada uchrashadi?", ["At a quarter to nine.", "At nine.", "At seven."], 0, "«…I'm meeting my new boss at a quarter to nine.»"),
      q("Why does she need to practise English?", "Nega u ingliz tilini mashq qilishi kerak?", ["She is going to work with tourists from Europe.", "Her boss is from London.", "She is going to study in Dubai."], 0, "«I'm going to work with tourists from Europe…»"),
      q("What is she going to buy this weekend?", "Shu dam olish kunlari u nima sotib oladi?", ["A suit and some shirts.", "A ticket to Istanbul.", "A new phone."], 0, "«…a grey suit and a few white shirts.»"),
      tf("Kamola's family is having dinner at home on Saturday.", "Shanba kuni Kamolaning oilasi uyda kechki ovqat qiladi.", "False", "Ular «Navruz» restoranida uchrashadi."),
    ],
  },
  {
    id: "khiva-blog",
    after: "A2-18",
    title: "Xiva haqida blog",
    titleEn: "Have you ever been to Khiva?",
    topic: "Sayohat",
    paragraphs: [
      p("I have travelled a lot in my life. I have been to Turkey, Egypt and Georgia, and I've visited most cities in Uzbekistan. But I've never seen a city like Khiva.", "Hayotimda koʻp sayohat qilganman. Turkiya, Misr va Gruziyada boʻlganman, Oʻzbekistonning aksar shaharlarini koʻrganman. Lekin Xivaga oʻxshagan shaharni hech qachon koʻrmaganman."),
      p("I arrived in Khiva last Friday. I've just come back to my hotel after a long day, and I want to write about it before I forget.", "Xivaga oʻtgan juma kuni yetib keldim. Uzoq kundan soʻng hozirgina mehmonxonaga qaytdim va unutmasdan oldin bu haqda yozmoqchiman."),
      p("Khiva is very old. People have lived here for more than two thousand years. The old part of the city, Ichan-Kala, has been on the UNESCO World Heritage list since 1990. Inside its walls there are mosques, palaces and minarets. Yesterday I climbed the Islam Khoja Minaret. It was hard, but the view was amazing!", "Xiva juda qadimiy. Bu yerda odamlar ikki ming yildan ortiq vaqtdan beri yashaydi. Shaharning eski qismi Ichan-qalʼa 1990-yildan beri YuNESKOning Butunjahon merosi roʻyxatida. Uning devorlari ichida masjidlar, saroylar va minoralar bor. Kecha Islomxoʻja minorasiga chiqdim. Qiyin boʻldi, lekin manzara hayratlanarli edi!"),
      p("Have I tried the local food yet? Yes, I have! I've already eaten shivit oshi — green noodles with dill. I've never seen green noodles before! I haven't bought any presents yet. Tomorrow I'm going to look for a carpet in the market.", "Mahalliy taomlarni tatib koʻrdimmi? Ha! Shivit oshini — shivitli yashil ugrani allaqachon yedim. Ilgari hech qachon yashil ugra koʻrmagan edim! Hali sovgʻa sotib olmadim. Ertaga bozordan gilam qidiraman."),
    ],
    glossary: [w("most", "aksar, koʻpchilik"), w("arrive", "yetib kelmoq"), w("more than", "…dan ortiq"), w("World Heritage list", "Butunjahon merosi roʻyxati"), w("walls", "devorlar"), w("palace", "saroy"), w("view", "manzara"), w("amazing", "hayratlanarli"), w("local", "mahalliy"), w("noodles", "ugra"), w("dill", "shivit (ukrop)"), w("carpet", "gilam")],
    questions: [
      q("The writer has been to…", "Muallif qaysi mamlakatlarda boʻlgan?", ["Turkey and Egypt.", "Italy and Spain.", "China and Japan."], 0, "«I have been to Turkey, Egypt and Georgia.»"),
      q("When did the writer arrive in Khiva?", "Muallif Xivaga qachon keldi?", ["Last Friday.", "Yesterday.", "Last month."], 0, "«I arrived in Khiva last Friday.»"),
      q("How long has Ichan-Kala been on the UNESCO list?", "Ichan-qalʼa qachondan beri YuNESKO roʻyxatida?", ["Since 1990.", "For ten years.", "Since 2000."], 0, "«…since 1990.»"),
      q("What has the writer already eaten?", "Muallif allaqachon nima yedi?", ["Green noodles.", "Fish soup.", "Nothing yet."], 0, "«I've already eaten shivit oshi — green noodles with dill.»"),
      q("Has the writer bought presents?", "Muallif sovgʻa sotib oldimi?", ["No, not yet.", "Yes, a carpet.", "Yes, some noodles."], 0, "«I haven't bought any presents yet.»"),
    ],
  },
  {
    id: "mountain-camp",
    after: "A2-28",
    title: "Togʻ lageri qoidalari",
    titleEn: "Welcome to the mountain camp",
    topic: "Qoidalar",
    paragraphs: [
      p("Welcome to Chimgan Mountain Camp! We hope you'll have an exciting week with us. Please read these rules carefully.", "Chimyon togʻ lageriga xush kelibsiz! Umid qilamizki, biz bilan qiziqarli hafta oʻtkazasiz. Iltimos, bu qoidalarni diqqat bilan oʻqing."),
      p("Every morning you have to get up at seven. Breakfast is at half past seven, and it isn't as big as dinner, so don't be late!", "Har kuni ertalab soat yettida turishingiz kerak. Nonushta yetti yarimda, u kechki ovqatchalik katta emas, shuning uchun kechikmang!"),
      p("You mustn't go into the mountains alone. The paths are steep, and the weather can change quickly. You should always walk with a group and a guide. It might be warm in the valley, but it's much colder at the top, so you should take a warm jacket.", "Togʻga yolgʻiz chiqish mumkin emas. Soʻqmoqlar tik, ob-havo esa tez oʻzgarishi mumkin. Doim guruh va yoʻlboshchi bilan yurishingiz kerak. Vodiyda iliq boʻlishi mumkin, lekin choʻqqida ancha sovuqroq, shuning uchun issiq kurtka oling."),
      p("You don't have to bring sheets or towels — we give them to every guest. You must keep your room clean and tidy. You mustn't play loud music after ten o'clock, because people are tired after a long walk. Have you got a question? Our guides are friendly and they speak English, Russian and Uzbek.", "Choyshab yoki sochiq olib kelishingiz shart emas — ularni har bir mehmonga beramiz. Xonangizni toza va tartibli saqlashingiz shart. Soat oʻndan keyin baland musiqa qoʻyish mumkin emas, chunki odamlar uzoq yurishdan keyin charchagan boʻladi. Savolingiz bormi? Yoʻlboshchilarimiz samimiy, ular ingliz, rus va oʻzbek tillarida gapiradi."),
    ],
    glossary: [w("exciting", "qiziqarli, hayajonli"), w("carefully", "diqqat bilan"), w("alone", "yolgʻiz"), w("path", "soʻqmoq, yoʻlak"), w("steep", "tik"), w("guide", "yoʻlboshchi, gid"), w("valley", "vodiy"), w("top", "choʻqqi"), w("sheets", "choyshablar"), w("towel", "sochiq"), w("tidy", "tartibli"), w("loud", "baland (ovoz)")],
    questions: [
      q("What time do you have to get up?", "Soat nechada turish kerak?", ["At seven.", "At half past seven.", "At ten."], 0, "«Every morning you have to get up at seven.» Yetti yarimda — nonushta."),
      tf("You can go into the mountains alone.", "Togʻga yolgʻiz chiqish mumkin.", "False", "«You mustn't go into the mountains alone.»"),
      q("Why should you take a warm jacket?", "Nega issiq kurtka olish kerak?", ["It's much colder at the top.", "Breakfast is late.", "The rooms are cold."], 0, "«…it's much colder at the top…»"),
      q("You don't have to bring…", "Nimani olib kelish shart emas?", ["towels.", "a jacket.", "a question."], 0, "«You don't have to bring sheets or towels.»"),
      q("How many languages do the guides speak?", "Yoʻlboshchilar nechta tilda gapiradi?", ["Three.", "Two.", "Four."], 0, "Ingliz, rus va oʻzbek — uchta."),
    ],
  },
  {
    id: "grandmothers-village",
    after: "A2-38",
    title: "Buvimning qishlogʻi",
    titleEn: "My grandmother's village",
    topic: "Xotira",
    paragraphs: [
      p("When I was a child, I used to spend every summer in my grandmother's village near Urgut. It was a quiet place where everybody knew each other.", "Bolaligimda har yozni Urgut yaqinidagi buvimning qishlogʻida oʻtkazardim. U hamma bir-birini taniydigan sokin joy edi."),
      p("My grandmother had a big garden which was full of apricot and walnut trees. Every morning she used to wake me up early to help her. We picked apricots and dried them in the sun. During the hot afternoons we sat under the trees and she told me old stories. She was very good at telling stories, and I was never bored.", "Buvimning oʻrik va yongʻoq daraxtlariga toʻla katta bogʻi bor edi. Har kuni ertalab u menga yordam berishim uchun meni erta uygʻotardi. Biz oʻrik terib, ularni quyoshda quritardik. Jazirama tushlikdan keyingi paytlarda daraxtlar tagida oʻtirardik va u menga eski ertaklarni aytib berardi. U ertak aytishga juda usta edi, men hech qachon zerikmasdim."),
      p("My grandmother didn't use to buy bread from a shop. She baked it herself in a tandoor — a round clay oven in the yard. The smell of hot bread was the best thing in the world!", "Buvim nonni doʻkondan sotib olmasdi. U nonni oʻzi tandirda — hovlidagi dumaloq loy oʻchoqda yopardi. Issiq non hidi dunyodagi eng yaxshi narsa edi!"),
      p("Now I live in Tashkent and I'm interested in cooking. Last year my grandmother gave me her old recipe book. When I finish university, I'll visit her village again. If I have time, I'll learn to bake bread in her tandoor.", "Hozir Toshkentda yashayman va oshpazlikka qiziqaman. Oʻtgan yili buvim menga eski retseptlar daftarini berdi. Universitetni tugatganimda, uning qishlogʻiga yana boraman. Vaqtim boʻlsa, uning tandirida non yopishni oʻrganaman."),
    ],
    glossary: [w("used to spend", "oʻtkazardim (odat)"), w("quiet", "sokin, tinch"), w("apricot", "oʻrik"), w("walnut", "yongʻoq"), w("pick", "termoq"), w("dry", "quritmoq"), w("be good at", "…ga usta boʻlmoq"), w("bake", "yopmoq, pishirmoq (non)"), w("clay oven", "loy oʻchoq (tandir)"), w("yard", "hovli"), w("smell", "hid"), w("recipe", "retsept")],
    questions: [
      q("Where was the grandmother's village?", "Buvisining qishlogʻi qayerda edi?", ["Near Urgut.", "Near Tashkent.", "In Khiva."], 0, "«…my grandmother's village near Urgut.»"),
      q("What did they do with the apricots?", "Oʻriklarni nima qilishardi?", ["They dried them in the sun.", "They sold them at the market.", "They gave them to the neighbours."], 0, "«We picked apricots and dried them in the sun.»"),
      tf("The writer was often bored in the village.", "Muallif qishloqda tez-tez zerikardi.", "False", "«…and I was never bored.»"),
      q("What is a tandoor?", "Tandir nima?", ["A round clay oven.", "A kind of tree.", "A recipe book."], 0, "«…a tandoor — a round clay oven in the yard.»"),
      q("What did the grandmother give the writer last year?", "Buvisi oʻtgan yili muallifga nima berdi?", ["Her recipe book.", "A tandoor.", "Some apricots."], 0, "«Last year my grandmother gave me her old recipe book.»"),
    ],
  },

  // ── B1
  {
    id: "the-lost-suitcase",
    after: "B1-05",
    title: "Yoʻqolgan chamadon",
    titleEn: "The lost suitcase",
    topic: "Hikoya",
    paragraphs: [
      p("Last spring Bekzod flew to London for a job interview. It was his first trip abroad, and he had prepared for it for weeks. He had practised his answers, he had bought a new suit, and he had packed everything carefully the night before.", "Oʻtgan bahorda Bekzod ish suhbati uchun Londonga uchib bordi. Bu uning chet elga birinchi safari edi va u bunga haftalar davomida tayyorlangan edi. Javoblarini mashq qilgan, yangi kostyum sotib olgan va bir kecha oldin hamma narsani ehtiyotkorlik bilan joylab qoʻygan edi."),
      p("The flight was long but calm. When the plane landed at Heathrow, Bekzod was feeling excited. He walked to the baggage hall and waited for his suitcase. Other passengers were taking their bags and leaving, one by one. Twenty minutes later, the belt stopped. His suitcase wasn't there.", "Parvoz uzoq, lekin tinch oʻtdi. Samolyot Xitrouga qoʻnganda Bekzod hayajonda edi. U bagaj zaliga borib, chamadonini kuta boshladi. Boshqa yoʻlovchilar sumkalarini olib, birin-ketin ketishayotgan edi. Yigirma daqiqadan soʻng lenta toʻxtadi. Uning chamadoni yoʻq edi."),
      p("At first Bekzod didn't know what to do. Then he went to the airline desk. 'Someone has put your bag on the wrong plane,' the woman said. 'It's in Paris.' His interview was the next morning, and his suit was in the suitcase! Bekzod had to buy a shirt and a tie at the airport. In the end, he went to the interview in his jeans and his new tie.", "Avvaliga Bekzod nima qilishni bilmadi. Keyin aviakompaniya peshtaxtasiga bordi. «Kimdir sumkangizni boshqa samolyotga qoʻyib yuboribdi, — dedi ayol. — U Parijda». Suhbat ertasi kuni ertalab edi, kostyumi esa chamadonda! Bekzod aeroportdan koʻylak va galstuk sotib olishga majbur boʻldi. Oxir-oqibat suhbatga jinsi shim va yangi galstukda bordi."),
      p("'I've been waiting for this interview for months,' he told the manager, 'and I'm sorry about my clothes.' The manager laughed. 'Don't worry. We're interested in your ideas, not your jeans.' Bekzod got the job. His suitcase arrived three days later.", "«Bu suhbatni oylar davomida kutganman, — dedi u rahbarga, — kiyimim uchun uzr». Rahbar kulib yubordi: «Xavotir olmang. Bizni jinsi shimingiz emas, gʻoyalaringiz qiziqtiradi». Bekzod ishga qabul qilindi. Chamadoni esa uch kundan keyin keldi."),
    ],
    glossary: [w("job interview", "ish suhbati"), w("abroad", "chet elda, chet elga"), w("prepare", "tayyorlanmoq"), w("pack", "joylamoq (sumkaga)"), w("land", "qoʻnmoq"), w("baggage hall", "bagaj zali"), w("passenger", "yoʻlovchi"), w("belt", "lenta (bagaj)"), w("airline", "aviakompaniya"), w("wrong", "notoʻgʻri, boshqa"), w("tie", "galstuk"), w("in the end", "oxir-oqibat")],
    questions: [
      q("Why had Bekzod bought a new suit?", "Bekzod nega yangi kostyum sotib olgan edi?", ["For a job interview.", "For a wedding.", "For his trip to Paris."], 0, "U London safariga — ish suhbatiga tayyorlangan edi."),
      q("Where was his suitcase?", "Chamadoni qayerda edi?", ["In Paris.", "At home.", "In the hotel."], 0, "«It's in Paris.»"),
      q("What did he wear to the interview?", "Suhbatga nima kiyib bordi?", ["His jeans and a new tie.", "His new suit.", "A shirt from Paris."], 0, "«…he went to the interview in his jeans and his new tie.»"),
      tf("The manager was angry about his clothes.", "Rahbar uning kiyimidan jahli chiqdi.", "False", "«The manager laughed. 'Don't worry.'»"),
      q("When did the suitcase arrive?", "Chamadon qachon keldi?", ["Three days later.", "The next morning.", "Before the interview."], 0, "«His suitcase arrived three days later.»"),
    ],
  },
  {
    id: "silk-road-cities",
    after: "B1-10",
    title: "Buyuk Ipak yoʻli shaharlari",
    titleEn: "The cities of the Silk Road",
    topic: "Tarix va madaniyat",
    paragraphs: [
      p("For more than a thousand years, the Silk Road connected China with Europe. Silk, paper and spices were carried by camel across deserts and mountains, and ideas travelled with them. Samarkand, Bukhara and Khiva were built at the crossroads of these routes, and they became rich and famous.", "Ming yildan ortiq vaqt davomida Buyuk Ipak yoʻli Xitoyni Yevropa bilan bogʻlab turdi. Ipak, qogʻoz va ziravorlar tuyalarda choʻl va togʻlar osha tashilgan, ular bilan birga gʻoyalar ham sayohat qilgan. Samarqand, Buxoro va Xiva bu yoʻllarning chorrahasida qurilgan va boy hamda mashhur boʻlgan."),
      p("Today these cities are visited by millions of tourists. In Samarkand, the Registan square is surrounded by three madrasas, which were built in the fifteenth and seventeenth centuries. Their blue tiles are known all over the world.", "Bugun bu shaharlarga millionlab sayyohlar tashrif buyuradi. Samarqanddagi Registon maydonini XV va XVII asrlarda qurilgan uchta madrasa oʻrab turadi. Ularning moviy koshinlari butun dunyoga mashhur."),
      p("The cities are changing fast. New hotels are being built, a fast train line has been opened, and more flights will be added next year. Experts say that tourism will keep growing.", "Shaharlar tez oʻzgaryapti. Yangi mehmonxonalar qurilyapti, tezyurar poyezd yoʻli ochildi, kelasi yili esa qoʻshimcha reyslar qoʻshiladi. Mutaxassislarning aytishicha, turizm oʻsishda davom etadi."),
      p("If you visited Uzbekistan, which city would you choose? If I had only one week, I would spend three days in Samarkand and two in Bukhara. I would take the fast train, because it's comfortable and cheap. This time next year, thousands of tourists will be walking through the same old streets — maybe you will be one of them!", "Agar Oʻzbekistonga kelsangiz, qaysi shaharni tanlardingiz? Faqat bir haftam boʻlganida, uch kunni Samarqandda, ikki kunni Buxoroda oʻtkazardim. Tezyurar poyezdda borardim, chunki u qulay va arzon. Kelasi yil shu paytda minglab sayyohlar oʻsha qadimiy koʻchalar boʻylab yurgan boʻladi — balki ulardan biri siz boʻlarsiz!"),
    ],
    glossary: [w("connect", "bogʻlamoq"), w("silk", "ipak"), w("camel", "tuya"), w("desert", "choʻl"), w("crossroads", "chorraha"), w("route", "yoʻl, yoʻnalish"), w("surrounded by", "…bilan oʻralgan"), w("century", "asr"), w("tiles", "koshinlar"), w("flight", "reys, parvoz"), w("expert", "mutaxassis"), w("keep growing", "oʻsishda davom etmoq")],
    questions: [
      q("What was carried along the Silk Road?", "Ipak yoʻli orqali nimalar tashilgan?", ["Silk, paper and spices.", "Cars and trains.", "Only carpets."], 0, "«Silk, paper and spices were carried by camel…»"),
      q("When were the madrasas of the Registan built?", "Registon madrasalari qachon qurilgan?", ["In the 15th and 17th centuries.", "In the 10th century.", "In 1990."], 0, "«…built in the fifteenth and seventeenth centuries.»"),
      q("What will happen next year?", "Kelasi yili nima boʻladi?", ["More flights will be added.", "The train line will be closed.", "A new madrasa will be built."], 0, "«…more flights will be added next year.»"),
      q("How long would the writer stay in Samarkand?", "Muallif Samarqandda qancha qolardi?", ["Three days.", "Two days.", "One week."], 0, "«…I would spend three days in Samarkand and two in Bukhara.»"),
      q("Why would the writer take the fast train?", "Muallif nega tezyurar poyezdni tanlardi?", ["It's comfortable and cheap.", "It's the only way.", "It goes to China."], 0, "«…because it's comfortable and cheap.»"),
    ],
  },
  {
    id: "working-from-home",
    after: "B1-20",
    title: "Uydan ishlash",
    titleEn: "Working from home",
    topic: "Ish va hayot",
    paragraphs: [
      p("Three years ago Nodira, a graphic designer from Tashkent, decided to stop working in an office. 'I used to spend two hours a day on buses,' she says. 'Now my office is a corner of my living room.'", "Uch yil oldin toshkentlik grafik dizayner Nodira ofisda ishlashni toʻxtatishga qaror qildi. «Ilgari kuniga ikki soatni avtobusda oʻtkazardim, — deydi u. — Endi ofisim — mehmonxonamning bir burchagi»."),
      p("At first, it wasn't easy. 'I wasn't used to working alone. I missed my colleagues, and I didn't know when to stop. Sometimes I worked until midnight. I should have made a timetable from the beginning.'", "Avvaliga oson boʻlmadi. «Yolgʻiz ishlashga oʻrganmagan edim. Hamkasblarimni sogʻindim, qachon toʻxtashni bilmasdim. Baʼzan yarim tungacha ishlardim. Boshidanoq kun tartibi tuzishim kerak edi»."),
      p("Now she has got used to her new life. She starts work at nine, she has lunch with her mother, and she isn't allowed to read work emails after seven — that's her own rule. 'My boss doesn't mind where I work,' she explains, 'if I finish my projects on time.'", "Endi u yangi hayotiga koʻnikib qoldi. Ishni toʻqqizda boshlaydi, onasi bilan tushlik qiladi, soat yettidan keyin esa ish xatlarini oʻqishga ruxsat yoʻq — bu uning oʻz qoidasi. «Loyihalarimni oʻz vaqtida tugatsam, rahbarim qayerda ishlashimga qarshi emas», — tushuntiradi u."),
      p("Not everyone agrees with Nodira's choice. Her friend Sardor, whose company lets people work from home on Fridays, prefers the office. 'At home I can't concentrate. There's the fridge, the TV, my cat… I need people around me.' So is working from home better? 'It must be the best way to work for some people,' Nodira says, 'but it can't be right for everyone. You should try it before you decide, shouldn't you?'", "Hamma ham Nodiraning tanlovi bilan rozi emas. Kompaniyasi juma kunlari uydan ishlashga ruxsat beradigan doʻsti Sardor ofisni afzal koʻradi: «Uyda diqqatimni jamlay olmayman. Muzlatgich, televizor, mushugim… Menga atrofimda odamlar kerak». Xoʻsh, uydan ishlash yaxshiroqmi? «Baʼzilar uchun bu eng yaxshi usul boʻlsa kerak, — deydi Nodira, — lekin hamma uchun toʻgʻri boʻlishi mumkin emas. Qaror qilishdan oldin sinab koʻrish kerak, shunday emasmi?»"),
    ],
    glossary: [w("graphic designer", "grafik dizayner"), w("corner", "burchak"), w("alone", "yolgʻiz"), w("miss", "sogʻinmoq"), w("colleague", "hamkasb"), w("timetable", "jadval, kun tartibi"), w("rule", "qoida"), w("on time", "oʻz vaqtida"), w("choice", "tanlov"), w("prefer", "afzal koʻrmoq"), w("concentrate", "diqqatni jamlamoq"), w("decide", "qaror qilmoq")],
    questions: [
      q("How long did Nodira use to spend on buses?", "Nodira ilgari avtobusda qancha vaqt oʻtkazardi?", ["Two hours a day.", "One hour a day.", "Three hours a day."], 0, "«I used to spend two hours a day on buses.»"),
      q("What was difficult at first?", "Avvaliga nima qiyin edi?", ["Working alone.", "Finding a corner.", "Using the computer."], 0, "«I wasn't used to working alone.»"),
      q("What should Nodira have done from the beginning?", "Nodira boshidanoq nima qilishi kerak edi?", ["Made a timetable.", "Bought a new desk.", "Found a new boss."], 0, "«I should have made a timetable from the beginning.»"),
      q("Sardor prefers working…", "Sardor qayerda ishlashni afzal koʻradi?", ["in the office.", "at home.", "in a café."], 0, "«…prefers the office.»"),
      tf("Nodira thinks working from home is right for everyone.", "Nodira uydan ishlash hamma uchun toʻgʻri deb hisoblaydi.", "False", "«…it can't be right for everyone.»"),
    ],
  },
  {
    id: "letter-from-london",
    after: "B1-30",
    title: "Londondan xat",
    titleEn: "A letter from London",
    topic: "Xat",
    paragraphs: [
      p("Dear Aunt Gulnora,\nI've been in London for a month now, and I wanted to tell you how I'm getting on. Although the weather is grey and rainy, I love the city. It's such an exciting place!", "Aziz Gulnora xola!\nLondonda bir oydan beri yashayapman, ishlarim qanday ketayotganini aytmoqchi edim. Havo kulrang va yomgʻirli boʻlsa ham, shaharni juda yaxshi koʻrib qoldim. Bu shunday qiziqarli joy!"),
      p("On my first day I got lost in the Underground. I asked a man which train went to Camden, and he told me to change at King's Cross. He was so kind that he walked with me to the platform. If I hadn't met him, I would have been late for my first lecture.", "Birinchi kunim metroda adashib qoldim. Bir kishidan qaysi poyezd Kamdenga borishini soʻradim, u menga King's Crossda almashishimni aytdi. U shunchalik mehribon ediki, meni perronigacha kuzatib qoʻydi. Agar u bilan uchrashmaganimda, birinchi maʼruzamga kechikkan boʻlardim."),
      p("My flatmates are from Brazil, Korea and Poland. Each of us cooks a dinner from home on Sundays. Last week I made plov for everyone. They said it was the best rice they had ever eaten! I wish you were here to taste it — mine isn't as good as yours.", "Xonadoshlarim Braziliya, Koreya va Polshadan. Yakshanba kunlari har birimiz oʻz yurtimizning taomini pishiramiz. Oʻtgan hafta hammaga palov qildim. Ular bu umrlarida yegan eng mazali guruch ekanini aytishdi! Qani endi shu yerda boʻlsangiz va tatib koʻrsangiz — meniki siznikichalik mazali emas."),
      p("I'm getting used to the British way of life. I've had my hair cut in a funny little shop near the university, and I've joined the English club, so my English is improving quickly. Mum asked me whether I was eating well. Please tell her not to worry! I'm looking forward to seeing you all in the summer.\nWith love,\nShahzoda", "Britaniyacha turmush tarziga koʻnikyapman. Universitet yaqinidagi kichkina, qiziq sartaroshxonada sochimni oldirdim va ingliz tili klubiga qoʻshildim, shuning uchun ingliz tilim tez yaxshilanyapti. Oyim yaxshi ovqatlanayotganimni soʻradi. Iltimos, unga xavotir olmasligini ayting! Yozda hammangizni koʻrishni intiqib kutyapman.\nMehr bilan,\nShahzoda"),
    ],
    glossary: [w("get on", "ishlari ketmoq (yaxshi / yomon)"), w("get lost", "adashib qolmoq"), w("the Underground", "London metrosi"), w("change (trains)", "(poyezd) almashmoq"), w("platform", "perron"), w("lecture", "maʼruza"), w("flatmate", "xonadosh"), w("taste", "tatib koʻrmoq"), w("way of life", "turmush tarzi"), w("join", "aʼzo boʻlmoq, qoʻshilmoq"), w("improve", "yaxshilanmoq"), w("look forward to", "intiqib kutmoq")],
    questions: [
      q("What does Shahzoda think of London?", "Shahzoda London haqida nima deb oʻylaydi?", ["She loves it despite the weather.", "She hates the rain and the city.", "She wants to go home."], 0, "«Although the weather is grey and rainy, I love the city.»"),
      q("Why wasn't she late for her first lecture?", "Nega u birinchi maʼruzaga kechikmadi?", ["A kind man helped her.", "She took a taxi.", "Her flatmate showed her the way."], 0, "«If I hadn't met him, I would have been late…»"),
      q("What do the flatmates do on Sundays?", "Xonadoshlar yakshanba kunlari nima qilishadi?", ["Each of them cooks a dinner from home.", "They go to the English club.", "They visit King's Cross."], 0, "«Each of us cooks a dinner from home on Sundays.»"),
      tf("Shahzoda thinks her plov is better than her aunt's.", "Shahzoda oʻz palovi xolasinikidan yaxshiroq deb hisoblaydi.", "False", "«…mine isn't as good as yours.»"),
      q("What did her mother ask?", "Onasi nima soʻradi?", ["Whether she was eating well.", "When she was coming home.", "If she had cut her hair."], 0, "«Mum asked me whether I was eating well.»"),
    ],
  },
];
