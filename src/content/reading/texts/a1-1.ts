import { p, q, w } from "../build.ts";
import type { ReadingText } from "../types.ts";

/**
 * A1 · 1-qism (docs/daraja-mezoni.md §3): 120–200 words, short sentences, six questions. The English uses only the
 * grammar up to the text's station; every word above the A1 word list is in the glossary.
 */
export const a1Part1: ReadingText[] = [
  {
    id: "my-family",
    after: "A1-05",
    title: "Mening oilam",
    titleEn: "My family",
    topic: "Oila",
    paragraphs: [
      p(
        "Hello! My name is Sanjar. I am eleven, and I am a pupil. We are from Termez. Termez is an old and beautiful city. My family is big and very friendly.",
        "Salom! Mening ismim Sanjar. Men oʻn bir yoshdaman va maktab oʻquvchisiman. Biz Termizdanmiz. Termiz — qadimiy va goʻzal shahar. Oilamiz katta va juda ahil.",
      ),
      p(
        "My father is a taxi driver. His name is Farhod. He is tall, and his hair is black. My mother is a nurse. Her name is Feruza. She is very kind and very busy.",
        "Dadam taksi haydovchisi. Ularning ismi Farhod. Dadam baland boʻyli, sochlari qora. Oyim hamshira. Ularning ismi Feruza. Oyim juda mehribon va juda band.",
      ),
      p(
        "My grandmother is sixty-eight. She is a great cook, and her plov is famous! My grandfather is seventy. He is a quiet man. His garden is small and beautiful.",
        "Buvim oltmish sakkiz yoshdalar. U kishi juda usta oshpaz, palovlari esa mashhur! Bobom yetmish yoshdalar. U kishi kamgap odam. Bogʻlari kichkina va chiroyli.",
      ),
      p(
        "My brothers are Hasan and Husan. They are twins! They are seven, and they are very funny. Their eyes are brown, and their hair is short. My sister is Mohira. She is nineteen. She is a student at a university in Tashkent.",
        "Ukalarimning ismi Hasan va Husan. Ular egizak! Ular yetti yoshda va juda quvnoq. Koʻzlari jigarrang, sochlari kalta. Opamning ismi Mohira. U oʻn toʻqqiz yoshda. U Toshkentdagi universitetda oʻqiydi.",
      ),
      p(
        "Our cat is small and grey. Its name is Mosh. Mosh is very lazy! We are a big and happy family. Is your family big too?",
        "Mushugimiz kichkina va kulrang. Uning ismi Mosh. Mosh juda dangasa! Biz katta va baxtli oilamiz. Sizning oilangiz ham kattami?",
      ),
    ],
    glossary: [
      w("pupil", "maktab oʻquvchisi"),
      w("beautiful", "goʻzal, chiroyli"),
      w("friendly", "ahil, samimiy"),
      w("taxi driver", "taksi haydovchisi"),
      w("nurse", "hamshira"),
      w("kind", "mehribon"),
      w("busy", "band"),
      w("cook", "oshpaz"),
      w("famous", "mashhur"),
      w("quiet", "kamgap, jim"),
      w("twins", "egizaklar"),
      w("lazy", "dangasa"),
    ],
    questions: [
      q("How old is Sanjar?", "Sanjar necha yoshda?", ["He is eleven.", "He is seven.", "He is nineteen."], 0, "Matnda: «I am eleven.» Yetti yoshda — egizaklar, oʻn toʻqqiz yoshda — Mohira."),
      q("Where is the family from?", "Oila qayerdan?", ["From Termez.", "From Tashkent.", "From Samarkand."], 0, "«We are from Termez.» Toshkentda — Mohiraning universiteti."),
      q("Is his father a doctor?", "Sanjarning dadasi shifokormi?", ["No, he is a taxi driver.", "Yes, he is.", "No, he is a nurse."], 0, "«My father is a taxi driver.» Hamshira — onasi."),
      q("Who is a great cook?", "Kim usta oshpaz?", ["His grandmother.", "His mother.", "His sister."], 0, "«My grandmother … is a great cook, and her plov is famous!»"),
      q("Who are Hasan and Husan?", "Hasan va Husan kim?", ["His brothers. They are twins.", "His friends from school.", "His cousins from Tashkent."], 0, "«My brothers are Hasan and Husan. They are twins!»"),
      q("Mosh is…", "Mosh kim?", ["a cat.", "a brother.", "a city."], 0, "«Our cat is small and grey. Its name is Mosh.»"),
    ],
  },
  {
    id: "our-flat",
    after: "A1-10",
    title: "Bizning kvartiramiz",
    titleEn: "Welcome to our flat",
    topic: "Uy",
    paragraphs: [
      p(
        "Welcome to our flat! My name is Zarina, and I am ten. Our flat is on the fourth floor of a tall building in Chilanzar. There are four rooms: a living room, a kitchen and two bedrooms.",
        "Kvartiramizga xush kelibsiz! Mening ismim Zarina, oʻn yoshdaman. Kvartiramiz Chilonzordagi baland binoning toʻrtinchi qavatida. Unda toʻrtta xona bor: mehmonxona, oshxona va ikkita yotoqxona.",
      ),
      p(
        "This is the living room. It is big and sunny. There is a long sofa in front of the window, and the TV is on the wall. That old chair near the door is Grandma's. It is her favourite chair.",
        "Bu — mehmonxona. U katta va yorugʻ. Deraza oldida uzun divan turibdi, televizor esa devorda. Eshik yonidagi anavi eski kursi — buvimniki. Bu buvimning eng sevimli kursilari.",
      ),
      p(
        "The kitchen is small and very clean. The fridge is next to the window, and the table is in the middle. The big blue teapot on the table is Dad's.",
        "Oshxona kichkina va juda toza. Muzlatgich deraza yonida, stol esa oʻrtada. Stol ustidagi katta koʻk choynak — dadamniki.",
      ),
      p(
        "This is my room. It is small, and it is mine! My bed is under the window, and my desk is next to the bed. These books on the desk are mine too. My brother Temur's room is opposite my room. That big guitar behind the door is his.",
        "Bu — mening xonam. Kichkina boʻlsa ham, oʻzimniki! Karavotim deraza tagida, yozuv stolim esa karavot yonida. Stol ustidagi bu kitoblar ham meniki. Akam Temurning xonasi mening xonam roʻparasida. Eshik ortidagi anavi katta gitara — uniki.",
      ),
      p(
        "And where is our cat, Pishak? She is not under the sofa. She is on my bed, of course! My bed is her favourite place.",
        "Mushugimiz Pishak qayerda? U divan tagida emas. U, albatta, mening karavotimda! Karavotim — uning eng sevimli joyi.",
      ),
    ],
    glossary: [
      w("flat", "kvartira"),
      w("floor", "qavat"),
      w("building", "bino"),
      w("living room", "mehmonxona"),
      w("bedroom", "yotoqxona"),
      w("sunny", "quyosh tushadigan, yorugʻ"),
      w("sofa", "divan"),
      w("wall", "devor"),
      w("favourite", "eng sevimli"),
      w("fridge", "muzlatgich"),
      w("in the middle", "oʻrtada"),
      w("teapot", "choynak"),
      w("desk", "yozuv stoli"),
      w("opposite", "roʻparasida"),
      w("of course", "albatta"),
    ],
    questions: [
      q("Where is the flat?", "Kvartira qayerda?", ["On the fourth floor.", "On the first floor.", "In a small house."], 0, "«Our flat is on the fourth floor of a tall building…»"),
      q("There are two ___ in the flat.", "Kvartirada qaysi xonadan ikkita bor?", ["bedrooms", "kitchens", "living rooms"], 0, "«…a living room, a kitchen and two bedrooms.»"),
      q("Where is the TV?", "Televizor qayerda?", ["On the wall.", "In the kitchen.", "Next to the door."], 0, "«…the TV is on the wall.»"),
      q("The old chair near the door is…", "Eshik yonidagi eski kursi kimniki?", ["Grandma's.", "Dad's.", "Temur's."], 0, "«That old chair near the door is Grandma's.» Dadamniki — choynak, Temurniki — gitara."),
      q("Where is Zarina's desk?", "Zarinaning yozuv stoli qayerda?", ["Next to the bed.", "Under the window.", "Behind the door."], 0, "«…my desk is next to the bed.» Deraza tagida — karavot."),
      q("Where is the cat?", "Mushuk qayerda?", ["On Zarina's bed.", "Under the sofa.", "In the kitchen."], 0, "«She is on my bed, of course!»"),
    ],
  },
  {
    id: "malikas-bag",
    after: "A1-12",
    title: "Madinaning katta sumkasi",
    titleEn: "Madina's big bag",
    topic: "Kundalik hayot",
    paragraphs: [
      p(
        "It is Monday morning. It is eight o'clock, and it is cold and windy. Madina is at the bus stop. She is a student at a university in Tashkent. It is ten kilometres from her home to the university.",
        "Dushanba, ertalab. Soat sakkiz, havo sovuq va shamol. Madina avtobus bekatida turibdi. U Toshkentdagi universitet talabasi. Uyidan universitetgacha oʻn kilometr.",
      ),
      p(
        "Madina has got a big brown bag. What is in it? There is a phone, a purse and three notebooks. There are two pens and a pencil. There is a big dictionary too. And there is a red umbrella, a bottle of water and an apple.",
        "Madinaning katta jigarrang sumkasi bor. Uning ichida nima bor? Telefon, hamyon va uchta daftar. Ikkita ruchka va bitta qalam. Katta lugʻat ham bor. Yana qizil soyabon, bir shisha suv va bitta olma.",
      ),
      p(
        "Her bag is very heavy! Madina hasn't got a car, and her bike is at home. Her friend Sevara is at the bus stop too. Sevara has got a very small bag. What is in Sevara's bag? A phone and a key! Her books are in her hands.",
        "Sumkasi juda ogʻir! Madinaning mashinasi yoʻq, velosipedi esa uyda. Dugonasi Sevara ham bekatda. Sevaraning juda kichkina sumkasi bor. Sevaraning sumkasida nima bor? Telefon va kalit! Kitoblari esa qoʻlida.",
      ),
      p(
        "'Have you got an umbrella, Sevara?'\n'No, I haven't.'\nIt is cloudy now. Oh no — rain! Madina's umbrella is big — big for two girls!",
        "— Soyaboning bormi, Sevara?\n— Yoʻq.\nEndi osmon bulut. Voy — yomgʻir! Madinaning soyaboni katta — ikkalasiga ham yetadi!",
      ),
    ],
    glossary: [
      w("bus stop", "avtobus bekati"),
      w("windy", "shamolli"),
      w("kilometres", "kilometr"),
      w("brown", "jigarrang"),
      w("purse", "hamyon"),
      w("notebooks", "daftarlar"),
      w("dictionary", "lugʻat (kitob)"),
      w("umbrella", "soyabon"),
      w("a bottle of", "bir shisha"),
      w("heavy", "ogʻir"),
      w("key", "kalit"),
      w("cloudy", "bulutli"),
    ],
    questions: [
      q("What day is it?", "Qaysi kun?", ["Monday.", "Sunday.", "Friday."], 0, "«It is Monday morning.»"),
      q("It is cold and ___.", "Havo qanday?", ["windy", "sunny", "hot"], 0, "«…it is cold and windy.»"),
      q("How far is the university from her home?", "Universitet uyidan qancha uzoqda?", ["Ten kilometres.", "Two kilometres.", "Twenty kilometres."], 0, "«It is ten kilometres from her home to the university.»"),
      q("Has Madina got a car?", "Madinaning mashinasi bormi?", ["No, she hasn't.", "Yes, she has.", "Yes, a red car."], 0, "«Madina hasn't got a car, and her bike is at home.»"),
      q("What is in Sevara's bag?", "Sevaraning sumkasida nima bor?", ["A phone and a key.", "Three notebooks.", "A red umbrella."], 0, "«What is in Sevara's bag? A phone and a key!»"),
      q("Sevara hasn't got…", "Sevarada nima yoʻq?", ["an umbrella.", "a phone.", "a key."], 0, "«Have you got an umbrella, Sevara?» — «No, I haven't.» Shuning uchun Madinaning katta soyaboni ikkalasiga kerak boʻldi."),
    ],
  },
  {
    id: "at-the-market",
    after: "A1-15",
    title: "Chorsu bozorida",
    titleEn: "At Chorsu bazaar",
    topic: "Xarid",
    paragraphs: [
      p(
        "It is Saturday morning. Ozod and his mother are at Chorsu bazaar in Tashkent. The bazaar is big, old and very busy. There is fruit, bread, rice and meat. There are spices in big bags. Everything is fresh!",
        "Shanba, ertalab. Ozod va onasi Toshkentdagi Chorsu bozorida. Bozor katta, qadimiy va juda gavjum. Bu yerda meva, non, guruch va goʻsht bor. Katta qoplarda ziravorlar turibdi. Hamma narsa yangi!",
      ),
      p(
        "Mother: Let's buy apples first. Ozod, take the bag, please.\nSeller: Good morning! Apples? These apples are from Fergana. They are very sweet. Try one!\nMother: Mmm, yes, they are sweet. Can I have two kilos, please?\nSeller: Of course. Here you are.",
        "Ona: Avval olma olaylik. Ozod, sumkani olib tur.\nSotuvchi: Assalomu alaykum! Olma kerakmi? Bu olmalar Fargʻonaniki. Juda shirin. Bittasini tatib koʻring!\nOna: Mm, ha, shirin ekan. Ikki kilo torting.\nSotuvchi: Albatta. Marhamat.",
      ),
      p(
        "Ozod: Mum, look! Melons! Can I have a melon, please?\nMother: Not today, Ozod. The bag is heavy. Let's buy bread and a bottle of water.\nOzod: Can I carry the bread?\nMother: Yes, you can. Don't run, Ozod! The bazaar is very busy.",
        "Ozod: Oyi, qarang! Qovun! Bitta qovun olsak boʻladimi?\nOna: Bugun emas, Ozod. Sumka ogʻir. Non va bir shisha suv olaylik.\nOzod: Nonni men koʻtarsam boʻladimi?\nOna: Ha, boʻladi. Yugurma, Ozod! Bozor juda gavjum.",
      ),
      p(
        "Seller: Hot bread! Fresh bread!\nMother: Two loaves, please.\nOzod: Mum, can I eat a piece now?\nMother: Yes, you can. Here you are — a small piece!",
        "Sotuvchi: Issiq non! Yangi non!\nOna: Ikkita non bering.\nOzod: Oyi, hozir bir burda yesam boʻladimi?\nOna: Mayli. Mana — kichkina bir burda!",
      ),
    ],
    glossary: [
      w("bazaar", "bozor"),
      w("busy", "gavjum; band"),
      w("fruit", "meva"),
      w("spices", "ziravorlar"),
      w("fresh", "yangi (yangi uzilgan, yangi yopilgan)"),
      w("seller", "sotuvchi"),
      w("sweet", "shirin"),
      w("Try one!", "Bittasini tatib koʻring!"),
      w("Here you are.", "Marhamat. (biror narsa uzatganda)"),
      w("melon", "qovun"),
      w("heavy", "ogʻir"),
      w("loaves", "nonlar (bir dona non — a loaf)"),
      w("piece", "boʻlak, burda"),
    ],
    questions: [
      q("Where are Ozod and his mother?", "Ozod va onasi qayerda?", ["At Chorsu bazaar.", "At school.", "At home."], 0, "«Ozod and his mother are at Chorsu bazaar in Tashkent.»"),
      q("The apples are from…", "Olmalar qayerniki?", ["Fergana.", "Tashkent.", "Samarkand."], 0, "Sotuvchi: «These apples are from Fergana.»"),
      q("Can I have two ___, please?", "Onasi olmadan qancha soʻradi?", ["kilos", "loaves", "bottles"], 0, "«Can I have two kilos, please?»"),
      q("Can Ozod have a melon today?", "Ozod bugun qovun olsa boʻladimi?", ["No, he can't. The bag is heavy.", "Yes, he can.", "Yes, two melons."], 0, "Onasi: «Not today, Ozod. The bag is heavy.»"),
      q("Don't ___, Ozod! The bazaar is very busy.", "Onasi Ozodga nima qilmaslikni aytdi?", ["run", "eat", "sing"], 0, "«Don't run, Ozod!»"),
      q("The bread is…", "Non qanday?", ["hot and fresh.", "old and cold.", "sweet and red."], 0, "Sotuvchi: «Hot bread! Fresh bread!»"),
    ],
  },
];
