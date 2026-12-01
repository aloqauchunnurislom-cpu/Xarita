import { ex, formula } from "../../build.ts";
import type { LessonRule } from "../../types.ts";

/** Rules of A1 stations 09–15 (the end of line 1). Sources and level rules: see ./a1-1.ts. */
export const a1Rules2: Record<string, LessonRule[]> = {
  // ── A1-09 There is / there are
  "A1-09": [
    {
      title: "«Bor» — gap boshida",
      titleEn: "There is a table in the room.",
      text:
        "Oʻzbek tilida biror narsaning mavjudligini «bor» soʻzi bilan, gap oxirida aytamiz: «Xonada stol bor». Ingliz tili esa bu xabarni gapning eng boshiga qoʻyadi: [There is] a table in the room. Soʻzlar tartibi deyarli teskari: avval «bor», keyin nima bor, oxirida qayerda.\n" +
        "There bu yerda «u yerda» degan maʼnoni bermaydi — u shunchaki gapni boshlab beruvchi soʻz, oʻzbekchaga tarjima qilinmaydi.",
      formula: formula("key:There is / There are", "nima?", "slot:qayerda?"),
      examples: [ex("[There is] a bank in the street.", "Koʻchada bank bor."), ex("[There are] two cats in the house.", "Uyda ikkita mushuk bor."), ex("[There is] a pen in the bag.", "Sumkada ruchka bor.")],
      warn: "✗ In the room is a table. ✗ A table is in the room bor. → ✓ [There is] a table in the room.",
    },
    {
      title: "is yoki are — keyingi otga qarang",
      titleEn: "there is a… / there are two…",
      text:
        "Tanlovni there dan keyin keladigan ot belgilaydi: bitta narsa — [there is], bir nechta narsa — [there are]. Ogʻzaki nutqda there is koʻpincha qisqarib [there's] boʻladi; there are esa qisqarmaydi.",
      table: {
        head: ["Nima bor?", "Gap", "Oʻzbekcha"],
        rows: [
          ["Bitta", "There is a book.", "Kitob bor."],
          ["Bir nechta", "There are three books.", "Uchta kitob bor."],
          ["Koʻplik (-s siz)", "There are children.", "Bolalar bor."],
        ],
        enCols: [1],
      },
    },
    {
      title: "Yoʻq va savol",
      titleEn: "There isn't… / Is there…?",
      text:
        "«Yoʻq» deyish uchun is / are ga not qoʻshiladi: There [isn't] a bank here. There [aren't] two schools. Savolda esa is / are there dan oldinga chiqadi: [Is there] a café here? [Are there] two rooms?\n" +
        "Qisqa javobda there takrorlanadi: Yes, there is. / No, there isn't. Yes, there are. / No, there aren't.",
      table: {
        head: ["Savol", "Ha", "Yoʻq"],
        rows: [
          ["Is there a bank here?", "Yes, there is.", "No, there isn't."],
          ["Are there two rooms?", "Yes, there are.", "No, there aren't."],
        ],
        enCols: [0, 1, 2],
      },
      tip: "There is — biror narsa borligini aytadi. Oʻsha narsaning qanday ekanini esa it is bilan aytamiz: There is a café here. It is nice.",
    },
  ],

  // ── A1-10 Prepositions of place
  "A1-10": [
    {
      title: "Qoʻshimcha emas, oldingi soʻz",
      titleEn: "on the table",
      text:
        "Oʻzbek tilida joyni otning oxiriga ulanadigan «-da» qoʻshimchasi bildiradi: stol-da, quti-da. Ingliz tilida esa bu vazifani alohida kichik soʻzlar — predloglar bajaradi va ular otning oldida turadi: [on] the table, [in] the box.\n" +
        "Yaʼni oʻzbekchada joy soʻzning dumida boʻlsa, inglizchada boshida. Shu sababli tarjimada tartibni almashtirish kerak: «stol ustida» → on the table.",
      formula: formula("key:predlog", "the", "ot"),
      warn: "✗ the table on → ✓ [on] the table.",
    },
    {
      title: "in, on, under",
      titleEn: "ichida, ustida, ostida",
      text:
        "Uchta eng muhim predlog: [in] — biror narsaning ichida (qutida, xonada, sumkada, shaharda); [on] — sirtida, ustida (stol ustida, devorda, polda); [under] — ostida, tagida.\n" +
        "Devordagi rasm ham [on] the wall boʻladi — u devorning sirtida turibdi.",
      table: {
        head: ["Oʻzbekcha", "Predlog", "Misol"],
        rows: [
          ["ichida", "in", "in the box, in the room"],
          ["ustida, sirtida", "on", "on the table, on the wall"],
          ["ostida, tagida", "under", "under the bed"],
        ],
        enCols: [1, 2],
      },
      examples: [ex("The phone is [in] the bag.", "Telefon sumkada."), ex("The book is [on] the table.", "Kitob stol ustida."), ex("The cat is [under] the bed.", "Mushuk karavot tagida.")],
    },
    {
      title: "Yonida, orqasida, oldida, orasida",
      titleEn: "next to, behind, in front of, between",
      text:
        "Bu predloglarning ayrimlari bitta soʻzdan, ayrimlari bir necha soʻzdan iborat — ularni butunligicha eslab qoling. next to — «yonida» (to bilan), in front of — «oldida» (of bilan), behind — «orqasida» (yolgʻiz, of siz), between — «orasida» (ikki narsa: between the bank and the school).\n" +
        "Yana ikkitasi: near — «yaqinida», opposite — «roʻparasida».",
      table: {
        head: ["Oʻzbekcha", "Predlog", "Misol"],
        rows: [
          ["yonida", "next to", "next to the door"],
          ["orqasida", "behind", "behind the house"],
          ["oldida", "in front of", "in front of the school"],
          ["orasida", "between", "between the bank and the café"],
          ["yaqinida", "near", "near the park"],
          ["roʻparasida", "opposite", "opposite the shop"],
        ],
        enCols: [1, 2],
      },
      warn: "✗ behind of the house → ✓ [behind] the house. ✗ next the door → ✓ [next to] the door.",
    },
    {
      title: "at — nuqta boʻlgan joy",
      titleEn: "at home, at school, at work",
      text:
        "[at] joyni xaritadagi bitta nuqta deb koʻrsatadi: odam qaysi ichki xonada ekani muhim emas, muhimi — qayerda: [at] home, [at] school, [at] work, [at] the bus stop, [at] the door.\n" +
        "Eʼtibor bering: at home, at school, at work iboralarida the yoʻq.",
      examples: [ex("Malika is [at] home.", "Malika uyda."), ex("My father is [at] work.", "Otam ishda."), ex("Aziz is [at] the door.", "Aziz eshik oldida.")],
      warn: "✗ in home, ✗ at the home → ✓ [at] home.",
    },
  ],

  // ── A1-11 Introductory it
  "A1-11": [
    {
      title: "Egasiz gaplar uchun it",
      titleEn: "It is cold.",
      text:
        "Oʻzbek tilida «Sovuq», «Soat besh», «Bugun dushanba» deganda egani izlamaymiz — gap egasiz ham toʻla. Ingliz tilida esa gapda ega boʻlishi shart. Ega topilmagan joyda uning oʻrnini [it] egallaydi: [It] is cold. [It] is five o'clock.\n" +
        "Bu it hech narsani anglatmaydi, tarjima ham qilinmaydi — u gapning boʻsh turgan joyini toʻldirib turadigan «grammatik ega».",
      formula: formula("key:It", "is", "slot:ob-havo / vaqt / kun / masofa"),
      warn: "✗ Is cold. ✗ Is Monday. → ✓ [It] is cold. [It] is Monday.",
    },
    {
      title: "Qayerda ishlatiladi?",
      titleEn: "weather, time, day, distance",
      text: "Toʻrt asosiy holatni eslab qoling: ob-havo, vaqt, kun va sana, masofa. Bularning hammasida gap [It is…] bilan boshlanadi.",
      table: {
        head: ["Nima haqida", "Gap", "Oʻzbekcha"],
        rows: [
          ["Ob-havo", "It is hot.", "Issiq."],
          ["Vaqt", "It is six o'clock.", "Soat olti."],
          ["Kun", "It is Monday.", "Bugun dushanba."],
          ["Masofa", "It is five kilometres.", "Besh kilometr."],
          ["Kech / erta", "It is late.", "Kech boʻldi."],
        ],
        enCols: [1],
      },
    },
    {
      title: "Savol va inkor",
      titleEn: "Is it cold? — No, it isn't.",
      text:
        "it ham boshqa egalar kabi ishlaydi: savolda is oldinga chiqadi — [Is it] cold? Inkorda not qoʻshiladi — [It isn't] late. Qisqa javobda it takrorlanadi: Yes, it is. / No, it isn't.",
      examples: [ex("[Is it] cold? — Yes, it is.", "Sovuqmi? — Ha."), ex("[It isn't] late.", "Hali kech emas."), ex("[Is it] Monday? — No, it isn't.", "Bugun dushanbami? — Yoʻq.")],
      tip: "«Soat necha?» — What time is it? Bu tayyor ibora, uni yaxlit eslab qoling.",
    },
  ],

  // ── A1-12 have got / have
  "A1-12": [
    {
      title: "Menda bor",
      titleEn: "I have got a car.",
      text:
        "Oʻzbek tilida «Mening mashinam bor» deganimizda gapning egasi — mashina, «bor» esa uning borligini aytadi. Ingliz tili esa gapni egasidan boshlaydi: [I have got] a car — soʻzma-soʻz «Men mashinaga egaman».\n" +
        "Ogʻzaki nutqda have got qisqaradi: I've got, you've got, they've got.",
      formula: formula("Ega", "key:have got / has got", "narsa"),
      examples: [ex("I [have got] a sister.", "Mening singlim bor."), ex("We [have got] a big house.", "Bizning katta uyimiz bor."), ex("They [have got] two cats.", "Ularning ikkita mushugi bor.")],
      warn: "✗ My car is have. ✗ I am have a car. → ✓ I [have got] a car.",
    },
    {
      title: "he / she / it — has got",
      titleEn: "She has got blue eyes.",
      text:
        "Uchinchi shaxsda (he, she, it va bitta odamning ismi) have oʻrniga [has] keladi: She [has got] a bike. Qisqasi — she's got. Bu yerdagi 's «is» emas, «has» ekanini got soʻzi koʻrsatib turadi.\n" +
        "have got bilan nafaqat narsalarni, balki oilani, tashqi koʻrinishni va kasallikni ham aytamiz: I've got a brother. She's got blue eyes. I've got a cold.",
      table: {
        head: ["Ega", "Shakl", "Qisqasi"],
        rows: [
          ["I / you / we / they", "have got", "I've got, they've got"],
          ["he / she / it", "has got", "he's got, she's got"],
        ],
        enCols: [0, 1, 2],
      },
    },
    {
      title: "Yoʻq va savol",
      titleEn: "I haven't got… / Have you got…?",
      text:
        "Inkorda have / has ga not qoʻshiladi: I [haven't got] a car. He [hasn't got] a phone. Savolda have / has egadan oldinga chiqadi, got esa joyida qoladi: [Have] you got a pen? [Has] she got a brother?\n" +
        "Qisqa javobda got tushib qoladi: Yes, I have. / No, I haven't. Yes, she has. / No, she hasn't.",
      table: {
        head: ["Savol", "Ha", "Yoʻq"],
        rows: [
          ["Have you got a car?", "Yes, I have.", "No, I haven't."],
          ["Has he got a sister?", "Yes, he has.", "No, he hasn't."],
        ],
        enCols: [0, 1, 2],
      },
      warn: "✗ Yes, I have got. ✗ Yes, I've. → ✓ Yes, I [have].",
    },
    {
      title: "got siz have",
      titleEn: "I have a sister.",
      text:
        "Xuddi shu maʼnoni got siz, faqat have / has bilan ham aytish mumkin: I [have] a sister. She [has] a cat. Bu shakl Amerikada koʻproq, have got esa Britaniyada, ogʻzaki nutqda keng tarqalgan. Ikkalasi ham toʻgʻri.\n" +
        "got siz have ning inkori va savoli boshqacha yasaladi — buni Present Simple bekatlarida oʻrganamiz.",
      examples: [ex("I [have] a brother.", "Mening akam bor."), ex("She [has] a new phone.", "Uning yangi telefoni bor.")],
      warn: "Yoshni have bilan aytmang: ✗ I have got twenty years. → ✓ I am twenty.",
    },
  ],

  // ── A1-13 Imperatives and Let's
  "A1-13": [
    {
      title: "Buyruq — feʼlning oʻzi",
      titleEn: "Sit down, please.",
      text:
        "Oʻzbek tilida buyruqni maxsus qoʻshimchalar yasaydi: «Oʻtir!», «Oʻtiring!», «Kel!». Ingliz tilida esa buyruq — feʼlning eng sodda, hech narsa qoʻshilmagan shakli: [Sit] down. [Open] the door. [Come] here. Ega yoʻq — kimga aytilayotgani oʻz-oʻzidan tushunarli.\n" +
        "Muloyim boʻlish uchun gapning boshiga yoki oxiriga [please] qoʻshiladi: Please sit down. / Sit down, please.",
      formula: formula("key:feʼl", "slot:…", "please"),
      examples: [ex("[Open] the window, please.", "Derazani oching, iltimos."), ex("[Come] here.", "Bu yerga keling."), ex("Please [sit] down.", "Iltimos, oʻtiring.")],
    },
    {
      title: "Mumkin emas: Don't",
      titleEn: "Don't touch!",
      text:
        "Taqiq, yaʼni «…ma!» deyish uchun feʼl oldiga [Don't] qoʻyiladi: [Don't] open the door. [Don't] run. Bu shakl hamma uchun bir xil — bitta odamga ham, koʻpchilikka ham.\n" +
        "to be ham buyruqda sodda shaklda keladi: [Be] quiet! — Jim boʻling! [Don't be] late. — Kechikmang.",
      formula: formula("key:Don't", "feʼl", "slot:…"),
      examples: [ex("[Don't] open the door.", "Eshikni ochmang."), ex("[Don't be] sad.", "Xafa boʻlmang."), ex("[Be] quiet, please.", "Jim boʻling, iltimos.")],
      warn: "✗ Not open the door. ✗ Don't late. → ✓ [Don't] open the door. [Don't be] late.",
    },
    {
      title: "Taklif: Let's",
      titleEn: "Let's go!",
      text:
        "Oʻzbek tilida «Ketdik!», «Oʻynaylik!» deganimizda oʻzimizni ham qoʻshib taklif qilamiz. Ingliz tilida buning uchun [Let's] + feʼl ishlatiladi: [Let's] go. [Let's] play football. Let's = let us — «keling, biz…».\n" +
        "Taklifga rozilik: Yes, let's! / Good idea!",
      formula: formula("key:Let's", "feʼl", "slot:…"),
      examples: [ex("[Let's] go home.", "Uyga ketdik."), ex("[Let's] play chess.", "Shaxmat oʻynaylik."), ex("[Let's] go to the park. — Good idea!", "Bogʻga boraylik. — Yaxshi fikr!")],
      warn: "✗ Let's to go. ✗ Let's going. → ✓ [Let's] go.",
    },
  ],

  // ── A1-14 Can / can't
  "A1-14": [
    {
      title: "Qila olaman",
      titleEn: "I can swim.",
      text:
        "Oʻzbek tilida qobiliyatni feʼlga «-a olmoq» qoʻshib aytamiz: «Suza olaman». Ingliz tilida bu maʼnoni bitta soʻz — [can] beradi va u asosiy feʼlning oldida turadi: I [can] swim.\n" +
        "can ning uchta oltin qoidasi bor: hamma ega bilan bir xil (he can, not he cans), undan keyin to kelmaydi (can swim, not can to swim), va undan keyingi feʼl doim sodda shaklda boʻladi (she can cook, not she can cooks).",
      formula: formula("Ega", "key:can / can't", "feʼl"),
      examples: [ex("I [can] swim.", "Men suza olaman."), ex("My sister [can] cook plov.", "Singlim palov pishira oladi."), ex("They [can] speak English.", "Ular inglizcha gapira oladi.")],
      warn: "✗ He cans swim. ✗ He can to swim. ✗ She can cooks. → ✓ He [can] swim. She [can] cook.",
    },
    {
      title: "Inkor va savol",
      titleEn: "can't, Can you…?",
      text:
        "Inkor — [can't] (toʻliq yozuvi cannot, bitta soʻz boʻlib yoziladi): I can't drive. Savolda can egadan oldinga chiqadi, yordamchi soʻz kerak emas: [Can] you cook? — Yes, I can. / No, I can't.",
      table: {
        head: ["Savol", "Ha", "Yoʻq"],
        rows: [
          ["Can you swim?", "Yes, I can.", "No, I can't."],
          ["Can she drive?", "Yes, she can.", "No, she can't."],
        ],
        enCols: [0, 1, 2],
      },
      tip: "Quloq uchun sir: gapda can qisqa va kuchsiz oʻqiladi (/kən/), can't esa choʻziq va urgʻuli (/kɑ:nt/). Farqni ovozdagi kuch beradi.",
      warn: "✗ I don't can swim. ✗ Do you can…? → ✓ I [can't] swim. [Can] you…?",
    },
    {
      title: "Ruxsat va taqiq",
      titleEn: "Can I…? You can't…",
      text:
        "can bilan ruxsat ham soʻraladi va beriladi. Ruxsat soʻrash: [Can I] open the window? — «Derazani ochsam boʻladimi?». Ruxsat berish: You [can] sit here. Taqiq: You [can't] park here — «Bu yerda mashina qoʻyish mumkin emas».",
      examples: [ex("[Can I] come in?", "Kirsam boʻladimi?"), ex("You [can] sit here.", "Shu yerga oʻtirishingiz mumkin."), ex("You [can't] swim here.", "Bu yerda suzish mumkin emas.")],
    },
  ],

  // ── A1-15 Countable and uncountable nouns
  "A1-15": [
    {
      title: "Sanaladigan otlar",
      titleEn: "an apple, two apples",
      text:
        "Ingliz tili otlarni ikki oilaga ajratadi. Birinchi oila — sanab boʻladigan narsalar: olma, kitob, odam, mashina. Ularni bittalab sanash mumkin: one apple, two apples. Birlikda ular oldida a / an turadi, koʻplikda -s oladi.",
      examples: [ex("[an] apple — three [apples]", "bitta olma — uchta olma"), ex("[a] book — two [books]", "bitta kitob — ikkita kitob"), ex("There are five [eggs].", "Beshta tuxum bor.")],
    },
    {
      title: "Sanalmaydigan otlar",
      titleEn: "water, bread, money",
      text:
        "Ikkinchi oila — bir butun massa sifatida koʻriladigan narsalar: suv, sut, non, guruch, shakar, pul, musiqa. Ular a / an olmaydi, -s ham olmaydi va doim birlikda turadi: The water [is] cold.\n" +
        "Oʻzbek tilidan kelgan ikki tuzoq bor. Birinchisi — non: oʻzbekchada «ikkita non» deymiz, inglizchada bread sanalmaydi. Ikkinchisi — pul: «pullar» deymiz, inglizchada money doim birlik: The money [is] on the table.",
      table: {
        head: ["Sanaladigan", "Sanalmaydigan"],
        rows: [
          ["an apple, two apples", "water"],
          ["a book, three books", "milk, tea, coffee"],
          ["an egg, six eggs", "bread, rice, sugar"],
          ["a car, two cars", "money, music"],
        ],
        enCols: [0, 1],
      },
      warn: "✗ a bread, ✗ two breads, ✗ The money are… → ✓ bread, a piece of bread; The money [is]…",
    },
    {
      title: "Oʻlchov bilan sanash",
      titleEn: "a bottle of water",
      text:
        "Sanalmaydigan narsani sanash kerak boʻlsa, uni idish yoki boʻlak bilan sanaymiz: suvni — shishalab, choyni — piyolalab, nonni — boʻlaklab. Shunda sanaladigan soʻz idish boʻladi: a [bottle of] water, two [cups of] tea.",
      table: {
        head: ["Oʻlchov", "Misol", "Oʻzbekcha"],
        rows: [
          ["a bottle of", "a bottle of water", "bir shisha suv"],
          ["a cup of", "a cup of tea", "bir piyola choy"],
          ["a glass of", "a glass of milk", "bir stakan sut"],
          ["a piece of", "a piece of bread", "bir boʻlak non"],
          ["a kilo of", "a kilo of rice", "bir kilo guruch"],
          ["a loaf of", "a loaf of bread", "bitta (butun) non"],
        ],
        enCols: [0, 1],
      },
      tip: "Kafeda «a coffee», «two teas» ham deyiladi — bu «bir piyola qahva» degani, qisqa aytilgan.",
    },
  ],
};
