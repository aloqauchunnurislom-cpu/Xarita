import { ex, formula } from "../../build.ts";
import type { LessonRule } from "../../types.ts";

/**
 * Rules of A1 stations 01–08, rewritten on 2026-12-01 from the coursebooks in `ingliz tili/` (Headway Beginner and
 * Elementary grammar reference, Essential Grammar in Use, Grammar Practice for Elementary Students, Round-Up 1–2;
 * Uzbek grammar terms after Gʻapporov & Qosimova). Book text is not copied; no book is named on the site.
 * Examples inside a rule follow docs/daraja-mezoni.md (only this station's grammar and the stations before it).
 */
export const a1Rules1: Record<string, LessonRule[]> = {
  // ── A1-01 To be
  "A1-01": [
    {
      title: "Gapning yuragi — feʼl",
      titleEn: "I am a student.",
      text:
        "Oʻzbek tilida «Men talabaman» deganimizda kim ekanimizni soʻz oxiridagi «-man» qoʻshimchasi aytib qoʻyadi — alohida feʼl kerak boʻlmaydi. Ingliz tili esa qatʼiyroq: unda har bir gapning yuragida albatta feʼl urib turishi shart.\n" +
        "Gapda harakat boʻlmasa — kimligimiz, qandayligimiz yoki qayerdaligimiz haqida gapirsak — yurak vazifasini [to be] feʼli bajaradi. U bitta feʼl, lekin uch xil libosda yuradi: [am], [is], [are]. Qaysi libosni kiyishini ega hal qiladi.",
      formula: formula("Ega", "key:am / is / are", "slot:kim? qanday? qayerda?"),
      switcher: {
        label: "Olmoshni bosing — uning yoʻli koʻrinadi:",
        targets: ["am", "is", "are"],
        options: [
          { key: "I", to: 0, en: "I [am] a student.", uz: "Men talabaman." },
          { key: "he", to: 1, en: "He [is] a teacher.", uz: "U oʻqituvchi." },
          { key: "she", to: 1, en: "She [is] a doctor.", uz: "U shifokor." },
          { key: "it", to: 1, en: "It [is] big.", uz: "U katta." },
          { key: "you", to: 2, en: "You [are] happy.", uz: "Siz xursandsiz." },
          { key: "we", to: 2, en: "We [are] at home.", uz: "Biz uydamiz." },
          { key: "they", to: 2, en: "They [are] at school.", uz: "Ular maktabda." },
        ],
      },
      warn: "✗ I student. ✗ He from Samarkand. → ✓ I [am] a student. He [is] from Samarkand. Oʻzbekchadagi «-man», «-dir» qoʻshimchasi inglizchada alohida soʻzga aylanadi — uni tashlab ketmang.",
      tip: "Oʻzbekcha «u» inglizchada uch xil: [he] — erkak (Ali), [she] — ayol (Malika), [it] — narsa yoki hayvon. Bitta odam yoki narsa — is, bir nechta (Ali and Malika, the books) — are.",
    },
    {
      title: "To be nimalarni aytadi?",
      titleEn: "name, age, home, place, feeling",
      text:
        "To be — tanishuvning feʼli. U bilan ismimizni, yoshimizni, qayerdan ekanimizni, kasbimizni, hozir qayerda turganimizni va oʻzimizni qanday his qilayotganimizni aytamiz.\n" +
        "Eʼtibor bering: oʻzbekchada «Yigirma yoshdaman», «Qornim och» deymiz, inglizchada ham xuddi shunday — to be bilan: I [am] twenty. I [am] hungry. «Menda yigirma yil bor» degan gap ingliz qulogʻiga gʻalati eshitiladi.",
      table: {
        head: ["Nima haqida", "Gap", "Oʻzbekcha"],
        rows: [
          ["Ism", "I am Aziz.", "Men Azizman."],
          ["Yosh", "She is twenty.", "U yigirma yoshda."],
          ["Qayerdan", "We are from Bukhara.", "Biz Buxorodanmiz."],
          ["Kasb", "He is a doctor.", "U shifokor."],
          ["Joy", "They are at school.", "Ular maktabda."],
          ["Holat", "I am hungry.", "Qornim och."],
        ],
        enCols: [1],
      },
      warn: "✗ I have twenty years. → ✓ I [am] twenty. Yosh inglizchada to be bilan aytiladi.",
    },
  ],


  // ── A1-40 Personal pronouns (split from A1-01 on 2026-12-09: the map follows the new A1 order)
  "A1-40": [
    {
      title: "Kim? — olmosh bilan aytamiz",
      titleEn: "I, you, he, she, it, we, they",
      text:
        "Oʻzbek tilida «men, sen, u, biz, siz, ular» deymiz. Ingliz tilida ham xuddi shunday yetti kichik soʻz bor: [I], [you], [he], [she], [it], [we], [they]. Ular otning oʻrniga yuradi: «Malika» deyish oʻrniga she, «Aziz» oʻrniga he.\n" +
        "Inglizcha gapda ega albatta aytiladi. Oʻzbekchada «Talabaman» desak, «men» soʻzi shart emas — «-man» uni aytib turadi. Inglizchada esa [I am a student] deymiz: olmosh tushib qolmaydi.",
      table: {
        head: ["Kim", "Olmosh", "Oʻzbekcha"],
        rows: [
          ["oʻzim", "I", "men"],
          ["suhbatdosh", "you", "sen / siz"],
          ["erkak", "he", "u"],
          ["ayol", "she", "u"],
          ["narsa, hayvon", "it", "u / bu"],
          ["biz", "we", "biz"],
          ["bir nechta kishi yoki narsa", "they", "ular"],
        ],
        enCols: [1],
      },
      warn: "✗ Am a student. ✗ Is a doctor. → ✓ I am a student. She is a doctor. Olmosh tushib qolmaydi.",
    },
    {
      title: "Oʻzbekcha «u» inglizchada uch xil",
      titleEn: "he / she / it",
      text:
        "Oʻzbekcha «u» erkak, ayol va narsaga baravar ishlaydi. Ingliz tili esa farq qiladi: erkak uchun [he], ayol uchun [she], narsa, hayvon va fikr uchun [it].\n" +
        "Bir nechta kishi yoki narsa boʻlsa — jinsidan qatʼi nazar — [they]: Aziz and Ali = they, the books = they.",
      table: {
        head: ["Ot", "Olmosh"],
        rows: [
          ["Aziz, my father, the teacher (erkak)", "he"],
          ["Malika, my sister, the doctor (ayol)", "she"],
          ["the book, the car, the cat", "it"],
          ["Aziz and Malika, my parents", "they"],
          ["the books, the cars", "they"],
        ],
        enCols: [0, 1],
      },
      tip: "Siz bilan gaplashayotgan odam — doim [you]: bitta kishiga ham, bir nechtasiga ham.",
    },
    {
      title: "Olmosh + to be",
      titleEn: "I am, you are, he is…",
      text:
        "Har bir olmosh oʻzining to be shakli bilan yuradi — ular juftlik: [I am], [you are], [he is], [she is], [it is], [we are], [they are]. Bitta kishi yoki narsa — I, he, she, it. Qolganlari — you, we, they — are.",
      table: {
        head: ["Olmosh", "To be", "Gap"],
        rows: [
          ["I", "am", "I am ready."],
          ["he / she / it", "is", "She is at home."],
          ["you / we / they", "are", "They are friends."],
        ],
        enCols: [0, 1, 2],
      },
      warn: "✗ i am happy. ✗ They is at home. → ✓ [I] am happy. They [are] at home. I har doim bosh harf bilan yoziladi.",
    },
  ],

  // ── A1-41 To be: questions and negatives (split from A1-01)
  "A1-41": [
    {
      title: "Inkor: not",
      titleEn: "I am not, he is not",
      text:
        "Oʻzbek tilida inkorni «emas» soʻzi beradi: «U uyda emas». Inglizchada bu vazifani kichkina [not] bajaradi va u doim am / is / are ning ortidan, xuddi soyadek ergashib keladi.\n" +
        "Ogʻzaki nutqda is not → [isn't], are not → [aren't] boʻlib qisqaradi.",
      formula: formula("Ega", "key:am / is / are", "key:not", "slot:…"),
      examples: [ex("I [am not] tired.", "Men charchamadim."), ex("She [is not] at home.", "U uyda emas."), ex("They [aren't] late.", "Ular kechikmadi.")],
      warn: "✗ He not is a teacher. → ✓ He [is not] a teacher. Not feʼldan oldin emas, keyin keladi.",
    },
    {
      title: "Savol va qisqa javob",
      titleEn: "Are you…? — Yes, I am.",
      text:
        "Oʻzbek tilida savolni «-mi» yuklamasi yasaydi: «Siz talabamisiz?». Ingliz tilida esa soʻzlar oʻrin almashadi: am / is / are egadan oldinga chiqib, gapni savolga aylantiradi — goʻyo eshikni ochib, mehmonni oldinga oʻtkazgandek.\n" +
        "Javob qisqa boʻladi: Yes, I am. / No, I'm not. Ijobiy qisqa javobda qisqartma ishlatilmaydi: «Yes, he's» emas, [Yes, he is].",
      formula: formula("key:Am / Is / Are", "Ega", "slot:…", "?"),
      table: {
        head: ["Savol", "Ha", "Yoʻq"],
        rows: [
          ["Are you a student?", "Yes, I am.", "No, I'm not."],
          ["Is he a teacher?", "Yes, he is.", "No, he isn't."],
          ["Are they at home?", "Yes, they are.", "No, they aren't."],
          ["Where are you from?", "I am from Tashkent.", "—"],
          ["How old are you?", "I am twenty.", "—"],
        ],
        enCols: [0, 1, 2],
      },
      warn: "✗ You are a student? → ✓ [Are] you a student? ✗ Yes, I'm. → ✓ Yes, I [am].",
    },
    {
      title: "Qisqa shakllar",
      titleEn: "I'm, he's, we're",
      text:
        "Jonli nutqda inglizlar soʻzlarni bir-biriga ulab, qisqa aytadi: I am → I'm, he is → he's, they are → they're. Apostrof (') — tushib qolgan harfning izi.\n" +
        "Yozuvda ham, gapirishda ham ikkalasi toʻgʻri. Bu bekatda gaplarni toʻliq shaklda yozamiz, qisqa shakllarni esa tanib olishni oʻrganamiz.",
      table: {
        head: ["Toʻliq", "Qisqa", "Qisqa inkor"],
        rows: [
          ["I am", "I'm", "I'm not"],
          ["he is / she is / it is", "he's / she's / it's", "he isn't / she isn't / it isn't"],
          ["you are / we are / they are", "you're / we're / they're", "you aren't / we aren't / they aren't"],
        ],
        enCols: [0, 1, 2],
      },
      tip: "«I amn't» degan shakl yoʻq — faqat [I'm not].",
    },
  ],

  // ── A1-02 Singular and plural nouns
  "A1-02": [
    {
      title: "Bittadan ortiq: -s",
      titleEn: "one book — two books",
      text:
        "Oʻzbek tilida koʻplikni «-lar» qoʻshimchasi bildiradi: kitob — kitoblar. Ingliz tilida bu vazifani soʻz oxiriga ulanadigan bitta harf — [-s] bajaradi: book — books, car — cars. U otning yelkasidagi kichkina bayroqcha: «bu yerda bittadan koʻp narsa bor».\n" +
        "Bir muhim farq bor. Oʻzbekchada son kelsa, «-lar» tushib qoladi: «uchta kitob». Ingliz tili esa sondan keyin ham bayroqchani tushirmaydi: three book[s].",
      formula: formula("son", "ot", "key:-s"),
      examples: [ex("one [book] — two [books]", "bitta kitob — ikkita kitob"), ex("three [cars]", "uchta mashina"), ex("The [pens] are new.", "Ruchkalar yangi.")],
      warn: "✗ two book, five student → ✓ two [books], five [students]. Sondan keyin ham -s kerak.",
    },
    {
      title: "Qoʻshimcha boʻgʻin: -es",
      titleEn: "bus — buses, box — boxes",
      text:
        "Ayrim soʻzlar shunday tovush bilan tugaydiki, ularga quruq -s yopishmaydi — tilga qiyin keladi. Soʻz s, ss, sh, ch yoki x bilan tugasa, [-es] qoʻshiladi va ortiqcha boʻgʻin paydo boʻladi: bus — bus-es, box — box-es, watch — watch-es.\n" +
        "Ayrim o bilan tugaydigan soʻzlar ham -es oladi: tomato — tomatoes, potato — potatoes.",
      table: {
        head: ["Soʻz oxiri", "Koʻplik", "Misol"],
        rows: [
          ["-s, -ss", "-es", "bus — buses, class — classes"],
          ["-sh, -ch", "-es", "dish — dishes, watch — watches"],
          ["-x", "-es", "box — boxes"],
          ["-o (ayrim)", "-es", "tomato — tomatoes, potato — potatoes"],
        ],
        enCols: [2],
      },
      tip: "Tovushga quloq soling: box-es, bus-es — oxirida yangi boʻgʻin eshitiladi. Shuning uchun e harfi kerak.",
    },
    {
      title: "y va f ning oʻzgarishi",
      titleEn: "city — cities, knife — knives",
      text:
        "Soʻz undosh + y bilan tugasa, y oʻrnini [-ies] egallaydi: city — cities, baby — babies, family — families. Agar y dan oldin unli turgan boʻlsa (a, e, o, u), soʻz oʻzgarmaydi, faqat -s oladi: day — days, boy — boys, key — keys.\n" +
        "Ayrim f yoki fe bilan tugaydigan soʻzlar koʻplikda [-ves] ga aylanadi: knife — knives, wife — wives, shelf — shelves, leaf — leaves.",
      table: {
        head: ["Qoida", "Koʻplik", "Yana misol"],
        rows: [
          ["undosh + y", "city — cities", "baby — babies"],
          ["unli + y", "day — days", "boy — boys"],
          ["-f / -fe", "knife — knives", "wife — wives"],
        ],
        enCols: [1, 2],
      },
    },
    {
      title: "Oʻz yoʻlidan yuradigan soʻzlar",
      titleEn: "man — men, child — children",
      text:
        "Baʼzi soʻzlar umumiy qoidaga boʻysunmaydi: ular -s olmaydi, balki butunlay boshqacha shaklga kiradi. Bu soʻzlar qadimgi ingliz tilidan meros boʻlib qolgan, ularni sheʼrdek yodlash kerak. Ayrim hayvon nomlari esa koʻplikda umuman oʻzgarmaydi: one sheep — two sheep, one fish — two fish.",
      table: {
        head: ["Birlik", "Koʻplik", "Oʻzbekcha"],
        rows: [
          ["man", "men", "erkak — erkaklar"],
          ["woman", "women", "ayol — ayollar"],
          ["child", "children", "bola — bolalar"],
          ["person", "people", "odam — odamlar"],
          ["foot", "feet", "oyoq — oyoqlar"],
          ["tooth", "teeth", "tish — tishlar"],
          ["mouse", "mice", "sichqon — sichqonlar"],
          ["sheep", "sheep", "qoʻy — qoʻylar"],
          ["fish", "fish", "baliq — baliqlar"],
        ],
        enCols: [0, 1],
      },
      warn: "✗ childs, mans, peoples → ✓ [children], [men], [people].",
    },
    {
      title: "Koʻplik ot — are",
      titleEn: "The book is… / The books are…",
      text:
        "Ot birlikda boʻlsa — is, koʻplikda boʻlsa — are: The book [is] new. The books [are] new. Ayniqsa -s siz koʻplik soʻzlarda adashmang: people, children, men — bular koʻplik, demak ular bilan doim are keladi.\n" +
        "Yana bir guruh soʻz faqat koʻplikda yashaydi, chunki ular ikki qismdan iborat: jeans (shim), glasses (koʻzoynak), trousers, scissors (qaychi). Ular bilan ham are ishlatiladi.",
      examples: [ex("The children [are] at school.", "Bolalar maktabda."), ex("The people [are] nice.", "Odamlar yoqimli."), ex("The jeans [are] new.", "Jinsi shim yangi.")],
      warn: "✗ The children is here. ✗ People is nice. → ✓ The children [are] here. People [are] nice.",
    },
  ],

  // ── A1-03 a / an
  "A1-03": [
    {
      title: "a / an — «bitta, qandaydir»",
      titleEn: "a book, an apple",
      text:
        "Oʻzbek tilida «Bu — kitob» deymiz va otning oldiga hech narsa qoʻymaymiz. Ingliz tilida esa birlikdagi sanaladigan ot yolgʻiz yurolmaydi: uning oldida doim kichkina hamroh — [a] yoki [an] turadi. Bu soʻz «bitta, qandaydir bir» degan maʼnoni beradi: [a] book — bitta (qandaydir) kitob.\n" +
        "Kasblar haqida gapirganda ham bu hamroh tushib qolmaydi: She is [a] doctor. Oʻzbekcha «U shifokor» gapi inglizchada a siz chala eshitiladi.",
      formula: formula("key:a / an", "birlik ot"),
      examples: [ex("It is [a] book.", "Bu kitob."), ex("She is [a] teacher.", "U oʻqituvchi."), ex("It is [an] apple.", "Bu olma.")],
      warn: "✗ He is doctor. ✗ It is book. → ✓ He is [a] doctor. It is [a] book.",
    },
    {
      title: "a mi, an mi? Quloq hal qiladi",
      titleEn: "sound, not letter",
      text:
        "Tanlovni harf emas, tovush belgilaydi. Keyingi soʻz undosh tovush bilan boshlansa — [a]: a car, a pen. Unli tovush bilan boshlansa — [an]: an apple, an egg, an orange. n harfi ikki unli orasida koʻprik boʻlib, talaffuzni silliq qiladi: «a apple» deyish qiyin, «an apple» esa oʻz-oʻzidan quyiladi.\n" +
        "Shuning uchun yozuvga emas, ovozga quloq soling: [a] university (/ju:/ — undosh «y» tovushi), [an] hour (h oʻqilmaydi, soʻz unli bilan boshlanadi).",
      table: {
        head: ["Undosh tovush", "a", "an", "Unli tovush"],
        rows: [
          ["b, c, d…", "a book", "an apple", "a, e, i, o, u"],
          ["k", "a car", "an egg", ""],
          ["/ju:/", "a university", "an hour", "h oʻqilmaydi"],
        ],
        enCols: [1, 2],
      },
    },
    {
      title: "Sifat kelsa-chi?",
      titleEn: "an old car, a big apple",
      text:
        "a / an otning emas, oʻzidan keyingi birinchi soʻzning tovushiga qaraydi. Ot oldida sifat tursa, tanlovni sifat belgilaydi: [an] old car (old — unli), lekin [a] big apple (big — undosh).",
      examples: [ex("It is [an] old car.", "Bu eski mashina."), ex("It is [a] big apple.", "Bu katta olma."), ex("She is [an] English teacher.", "U ingliz tili oʻqituvchisi.")],
    },
    {
      title: "Qayerda a boʻlmaydi?",
      titleEn: "books, Ali — no a",
      text:
        "a / an «bitta» degani, shuning uchun u koʻplikdagi ot bilan yurmaydi: a book, lekin books. They are students — bu yerda a yoʻq.\n" +
        "Ism, shahar va mamlakat nomlari ham a olmaydi: Ali is a student — «a Ali» emas.",
      warn: "✗ They are a students. → ✓ They are students. ✗ It is a Tashkent. → ✓ It is Tashkent.",
    },
  ],

  // ── A1-04 the and zero article
  "A1-04": [
    {
      title: "the — ikkalamizga tanish narsa",
      titleEn: "a cat… the cat",
      text:
        "a / an «qandaydir bitta» degan boʻlsa, [the] «aynan oʻsha, ikkalamiz biladigan» degani. Oʻzbek tilida bu maʼnoni koʻpincha «haligi», «oʻsha» soʻzlari yoki gap mazmuni bildiradi.\n" +
        "Suhbatda narsa birinchi marta tilga olinganda — a, ikkinchi marta, yaʼni endi tinglovchiga tanish boʻlganda — the: It is [a] cat. [The] cat is black. Ikkinchi gapda «qaysi mushuk?» degan savol tugʻilmaydi — ikkalamiz ham bilamiz.",
      formula: formula("key:the", "slot:tanish narsa"),
      examples: [ex("It is [a] cat. [The] cat is black.", "Bu mushuk. Mushuk qora."), ex("[The] door is open.", "Eshik ochiq."), ex("[The] teacher is here.", "Oʻqituvchi shu yerda.")],
      tip: "the oldidan ikki xil oʻqiladi: undoshdan oldin /ðə/ (the book), unlidan oldin /ði/ (the apple).",
    },
    {
      title: "Dunyoda bitta boʻlgan narsalar",
      titleEn: "the sun, the moon",
      text:
        "Ayrim narsalar dunyoda yagona: quyosh, oy, osmon, dunyoning oʻzi. Ularni hamma biladi, «qaysi quyosh?» deb hech kim soʻramaydi. Shuning uchun ular doim the bilan keladi: [the] sun, [the] moon, [the] sky, [the] world.",
      examples: [ex("[The] sun is hot.", "Quyosh issiq."), ex("[The] sky is blue.", "Osmon moviy."), ex("[The] moon is big.", "Oy katta.")],
    },
    {
      title: "Artiklsiz",
      titleEn: "Tashkent, English, apples",
      text:
        "Ayrim otlar artiklsiz, yaʼni «yalangʻoch» yuradi. Odamlarning ismlari, shahar va mamlakatlar nomlari, tillar: Aziz, Tashkent, Uzbekistan, English.\n" +
        "Biror narsa haqida umuman, hamma turini nazarda tutib gapirganda ham koʻplikdagi ot artiklsiz keladi: Apples are good — «Olmalar foydali» (umuman barcha olmalar).",
      examples: [ex("Tashkent is big.", "Toshkent katta."), ex("Aziz is a student.", "Aziz talaba."), ex("Apples are red.", "Olmalar qizil boʻladi.")],
      warn: "✗ The Tashkent is big. ✗ The Aziz is here. → ✓ Tashkent is big. Aziz is here.",
    },
  ],

  // ── A1-05 Possessive adjectives
  "A1-05": [
    {
      title: "Kimning? — alohida soʻz",
      titleEn: "my book, your bag",
      text:
        "Oʻzbek tilida egalikni soʻz oxiridagi qoʻshimcha bildiradi: kitob-im, kitob-ing, kitob-i. Ingliz tilida esa bu qoʻshimchalar alohida soʻzga aylanib, otning oldiga oʻtib oladi: [my] book — kitobim, [your] book — kitobing.\n" +
        "Bu soʻzlarning har biri bitta olmoshdan tugʻiladi, ularni juft-juft qilib eslab qolish oson.",
      formula: formula("key:my / your / his…", "ot"),
      table: {
        head: ["Kim?", "Kimning?", "Oʻzbekcha"],
        rows: [
          ["I", "my", "mening — kitobim"],
          ["you", "your", "sening / sizning — kitobing"],
          ["he", "his", "uning (erkak) — kitobi"],
          ["she", "her", "uning (ayol) — kitobi"],
          ["it", "its", "uning (narsa, hayvon)"],
          ["we", "our", "bizning — kitobimiz"],
          ["they", "their", "ularning — kitoblari"],
        ],
        enCols: [0, 1],
      },
    },
    {
      title: "his yoki her? Egasiga qarang",
      titleEn: "Ali's sister — his sister",
      text:
        "Oʻzbekchada «uning» hamma uchun bitta. Inglizchada esa tanlov egasiga bogʻliq: ega erkak boʻlsa — [his], ayol boʻlsa — [her], narsa yoki hayvon boʻlsa — [its].\n" +
        "Narsaning oʻzi kimligi ahamiyatsiz: Ali va uning singlisi — [his] sister (ega — Ali, erkak). Malika va uning akasi — [her] brother (ega — Malika, ayol).",
      examples: [ex("Ali is here. [His] sister is a doctor.", "Ali shu yerda. Uning singlisi shifokor."), ex("Malika is a student. [Her] brother is a teacher.", "Malika talaba. Uning akasi oʻqituvchi."), ex("The cat is black. [Its] eyes are green.", "Mushuk qora. Uning koʻzlari yashil.")],
      warn: "✗ Malika and his brother → ✓ Malika and [her] brother.",
    },
    {
      title: "Oʻzgarmaydi va artikl olmaydi",
      titleEn: "my book, my books",
      text:
        "my, your, his… otning soni bilan oʻzgarmaydi: [my] book — [my] books. Ular oʻzi aniqlik beradi, shuning uchun oldiga the yoki a qoʻyilmaydi.\n" +
        "Yana bir tuzoq: [its] (uning) apostrofsiz yoziladi. It's esa butunlay boshqa narsa — it is ning qisqasi.",
      warn: "✗ the my book, ✗ mys books → ✓ [my] book, [my] books. ✗ it's name → ✓ [its] name.",
    },
  ],

  // ── A1-06 this / that / these / those
  "A1-06": [
    {
      title: "Yaqin va uzoq",
      titleEn: "this — that",
      text:
        "Oʻzbek tilida yaqindagi narsani «bu», uzoqdagisini «u», «ana u» deymiz. Ingliz tili ham masofani ajratadi, lekin bundan tashqari sonni ham hisobga oladi. Natijada toʻrtta soʻz chiqadi: qoʻl yetadigan bitta narsa — [this], uzoqdagi bitta narsa — [that], yaqindagi bir nechta — [these], uzoqdagi bir nechta — [those].",
      table: {
        head: ["", "Yaqin (bu)", "Uzoq (u)"],
        rows: [
          ["Bitta", "this book", "that book"],
          ["Bir nechta", "these books", "those books"],
        ],
        enCols: [1, 2],
      },
      examples: [ex("[This] bag is new.", "Bu sumka yangi."), ex("[That] car is red.", "Anavi mashina qizil."), ex("[Those] houses are old.", "Anavi uylar eski.")],
    },
    {
      title: "Son mos kelsin",
      titleEn: "this book is — these books are",
      text:
        "this va that faqat birlikdagi ot bilan, these va those — faqat koʻplikdagi ot bilan yuradi. Ortidan keladigan feʼl ham shunga moslashadi: this / that — [is], these / those — [are].",
      examples: [ex("[This] book [is] new.", "Bu kitob yangi."), ex("[These] books [are] new.", "Bu kitoblar yangi."), ex("[Those] men [are] teachers.", "Anavi erkaklar — oʻqituvchilar.")],
      warn: "✗ this books, ✗ these book → ✓ [these] books, [this] book.",
      tip: "these — yaqin va koʻp: «iiz» choʻziladi, xuddi narsalar koʻpayib ketgandek.",
    },
    {
      title: "Tanishtirish va javob",
      titleEn: "This is Aziz.",
      text:
        "Odamni tanishtirganda inglizlar [This is…] deydi: This is Aziz. This is Malika. Bu oʻzbekchadagi «Bu — Aziz» gapining aynan oʻzi.\n" +
        "this / that haqidagi savolga javob berganda ular takrorlanmaydi: birlikda [it], koʻplikda [they] ishlatiladi. Is this a pen? — Yes, [it] is. Are these apples? — Yes, [they] are.",
      examples: [ex("[This is] Aziz.", "Bu — Aziz."), ex("Is [this] a pen? — Yes, it is.", "Bu ruchkami? — Ha."), ex("Are [those] apples? — No, they aren't.", "Anavilar olmami? — Yoʻq.")],
    },
  ],

  // ── A1-07 Possessive 's
  "A1-07": [
    {
      title: "Ism + 's — kimning narsasi",
      titleEn: "Malika's bag",
      text:
        "Bu yerda ingliz tili oʻzbek tiliga juda oʻxshab ketadi: avval ega, keyin narsa. Oʻzbekchada egaga «-ning» qoʻshiladi: Malika-ning sumkasi. Inglizchada esa apostrof va s: [Malika's] bag.\n" +
        "'s odamlar va hayvonlar bilan ishlatiladi: my brother's car, the cat's milk.",
      formula: formula("Ega", "key:'s", "narsa"),
      examples: [ex("[Malika's] bag is red.", "Malikaning sumkasi qizil."), ex("[Ali's] car is new.", "Alining mashinasi yangi."), ex("My [brother's] name is Aziz.", "Akamning ismi Aziz.")],
      warn: "✗ the bag of Malika, ✗ Malika bag → ✓ [Malika's] bag.",
    },
    {
      title: "Koʻplikda — s'",
      titleEn: "my parents' house",
      text:
        "Ega koʻplikda boʻlib, allaqachon -s bilan tugagan boʻlsa, ikkinchi s qoʻshilmaydi — faqat apostrof qoʻyiladi: my [parents'] house (ota-onamning uyi), the [teachers'] room.\n" +
        "-s siz koʻplik soʻzlar esa odatdagidek 's oladi: the [children's] toys, the [women's] bags.",
      table: {
        head: ["Ega", "Egalik", "Oʻzbekcha"],
        rows: [
          ["my brother (bitta)", "my brother's car", "akamning mashinasi"],
          ["my brothers (koʻp)", "my brothers' car", "akalarimning mashinasi"],
          ["the children", "the children's room", "bolalarning xonasi"],
        ],
        enCols: [0, 1],
      },
    },
    {
      title: "'s ning boshqa maʼnosi",
      titleEn: "Ali's here = Ali is here",
      text:
        "'s baʼzan egalik emas, is ning qisqasi boʻladi: [Ali's] a doctor = Ali is a doctor. Qaysi maʼno ekanini ortidan keladigan soʻz koʻrsatadi: ot kelsa — egalik ([Ali's] car), boshqa soʻz kelsa — is ([Ali's] here).",
      tip: "Narsalar uchun inglizlar koʻpincha of ishlatadi: the name of the street — koʻchaning nomi.",
    },
  ],

  // ── A1-08 mine / yours
  "A1-08": [
    {
      title: "Meniki, sizniki",
      titleEn: "It's mine.",
      text:
        "Oʻzbek tilida «Bu kitob — meniki» deymiz: «-niki» qoʻshimchasi narsaning nomini takrorlamasdan egasini aytadi. Inglizchada bu vazifani alohida soʻzlar bajaradi: [mine], [yours], [hers]… Ular otning oʻrnini oʻzi egallaydi, shuning uchun ortidan ot kelmaydi.",
      table: {
        head: ["Ot bilan", "Otsiz", "Oʻzbekcha"],
        rows: [
          ["my bag", "mine", "meniki"],
          ["your bag", "yours", "seniki / sizniki"],
          ["his bag", "his", "uniki (erkak)"],
          ["her bag", "hers", "uniki (ayol)"],
          ["our bag", "ours", "bizniki"],
          ["their bag", "theirs", "ularniki"],
        ],
        enCols: [0, 1],
      },
    },
    {
      title: "my yoki mine? Ot bormi?",
      titleEn: "my bag — the bag is mine",
      text:
        "Qoidani bitta savol hal qiladi: ortidan ot keladimi? Ot kelsa — my, your, her…: This is [my] bag. Ot kelmasa — mine, yours, hers…: This bag is [mine].\n" +
        "Faqat [his] ikki holatda ham bir xil qoladi: his bag — the bag is his.",
      examples: [ex("This is [my] pen. The pen is [mine].", "Bu mening ruchkam. Ruchka meniki."), ex("Is this bag [yours]?", "Bu sumka siznikimi?"), ex("The house is [theirs].", "Uy ularniki.")],
      warn: "✗ This is mine bag. ✗ The bag is my. → ✓ This is [my] bag. The bag is [mine].",
    },
    {
      title: "Apostrof yoʻq",
      titleEn: "yours, not your's",
      text:
        "yours, hers, ours, theirs oxiridagi s egalikning belgisi, lekin apostrof olmaydi. Apostrof faqat ism va otlarga tegishli: Ali's, my brother's.",
      warn: "✗ your's, her's, our's → ✓ [yours], [hers], [ours].",
      tip: "«Whose bag is this?» (Bu kimning sumkasi?) degan savolga aynan shu soʻzlar bilan javob beriladi: It's [mine].",
    },
  ],
};
