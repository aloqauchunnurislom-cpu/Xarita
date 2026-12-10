import { ex, formula } from "../../build.ts";
import type { LessonRule } from "../../types.ts";

/**
 * Rules of the A1 roadmap (user request 2026-12-10: «A1 ichiga grammatikani yozib chiq»). The roadmap of 2026-12-09 split several
 * topics (to be: negative; Present Simple; have / has; there is / are; don't / doesn't), so these stations had no rules or
 * rules that used a later station's grammar. They override the older entries of a1-1…a1-5 (see ./index.ts).
 * Sources: Headway Beginner / Elementary, Essential Grammar in Use, Round-Up 1–2, Grammarway 1, Gʻapporov & Qosimova — retold,
 * never copied. Examples use only the station's grammar and the stations before it (docs/daraja-mezoni.md §1):
 * no my / your before A1-05, no don't before A1-21.
 */
export const a1Rules6: Record<string, LessonRule[]> = {
  // ── A1-01 To be: positive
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
    },
    {
      title: "Kim? — yetti olmosh",
      titleEn: "I, you, he, she, it, we, they",
      text:
        "Inglizcha gapda ega albatta aytiladi. Oʻzbekchada «Talabaman» desak, «men» soʻzi shart emas — «-man» uni aytib turadi. Inglizchada esa olmosh tushib qolmaydi: [I] am a student.\n" +
        "Oʻzbekcha «u» inglizchada uch xil boʻladi: erkak uchun [he], ayol uchun [she], narsa va hayvon uchun [it]. Ism ham shu qoidaga boʻysunadi: Aziz — he, Malika — she, Aziz va Malika — they.",
      table: {
        head: ["Kim", "Olmosh", "To be", "Oʻzbekcha"],
        rows: [
          ["oʻzim", "I", "am", "men"],
          ["suhbatdosh (bitta yoki koʻp)", "you", "are", "sen / siz"],
          ["bitta erkak", "he", "is", "u"],
          ["bitta ayol", "she", "is", "u"],
          ["bitta narsa, hayvon", "it", "is", "u / bu"],
          ["men va boshqalar", "we", "are", "biz"],
          ["bir nechta kishi yoki narsa", "they", "are", "ular"],
        ],
        enCols: [1, 2],
      },
      warn: "✗ Am happy. ✗ i am Aziz. → ✓ [I] am happy. [I] am Aziz. Ega tushib qolmaydi, I esa gap oʻrtasida ham doim bosh harf bilan yoziladi.",
    },
    {
      title: "To be nimalarni aytadi?",
      titleEn: "name, age, home, place, feeling",
      text:
        "To be — tanishuvning feʼli. U bilan ismimizni, yoshimizni, qayerdan ekanimizni, kasbimizni, hozir qayerda turganimizni va oʻzimizni qanday his qilayotganimizni aytamiz.\n" +
        "Eʼtibor bering: oʻzbekchada «Yigirma yoshdaman», «Qornim och» deymiz, inglizchada ham xuddi shunday — to be bilan: I [am] twenty. I [am] hungry.",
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
    {
      title: "Qisqa shakl — gapirganda",
      titleEn: "I'm, he's, they're",
      text:
        "Jonli suhbatda inglizlar to be ni egaga yopishtirib aytadi: yutilgan harf oʻrniga tutuq belgisi — apostrof qoʻyiladi. Yozuvda ham, suhbatda ham ikkala shakl toʻgʻri; rasmiy xatda toʻliq shakl yaxshiroq.",
      table: {
        head: ["Toʻliq", "Qisqa", "Misol"],
        rows: [
          ["I am", "I'm", "I'm ready."],
          ["he is / she is / it is", "he's / she's / it's", "She's at home."],
          ["you are / we are / they are", "you're / we're / they're", "They're tired."],
        ],
        enCols: [0, 1, 2],
      },
      tip: "Uch savol yordam beradi: Ega oʻzimmi? — am. Bitta odam yoki narsami? — is. Siz, biz yoki koʻpchilikmi? — are.",
    },
  ],

  // ── A1-42 To be: negative
  "A1-42": [
    {
      title: "«Emas» — not",
      titleEn: "I am not tired.",
      text:
        "Oʻzbek tilida bunday gaplarning inkorini «emas» soʻzi yasaydi: «U shifokor emas». Ingliz tilida bu vazifani kichkina [not] bajaradi. Uning oʻrni qatʼiy: u doim [am], [is], [are] ning ortidan, xuddi soyadek ergashib yuradi.\n" +
        "Feʼlning oʻzi oʻzgarmaydi: ega qaysi feʼl bilan yurgan boʻlsa, inkorda ham oʻsha qoladi. I am → I am [not], he is → he is [not], they are → they are [not].",
      formula: formula("Ega", "am / is / are", "key:not", "slot:kim? qanday? qayerda?"),
      switcher: {
        label: "Egani tanlang — inkor gap chiqadi:",
        targets: ["am not", "is not", "are not"],
        options: [
          { key: "I", to: 0, en: "I [am not] a doctor.", uz: "Men shifokor emasman." },
          { key: "he", to: 1, en: "He [is not] at school.", uz: "U maktabda emas." },
          { key: "she", to: 1, en: "She [is not] tired.", uz: "U charchamagan." },
          { key: "it", to: 1, en: "It [is not] cold.", uz: "Sovuq emas." },
          { key: "you", to: 2, en: "You [are not] late.", uz: "Siz kechikmadingiz." },
          { key: "we", to: 2, en: "We [are not] hungry.", uz: "Qornimiz och emas." },
          { key: "they", to: 2, en: "They [are not] from Khiva.", uz: "Ular Xivadan emas." },
        ],
      },
      warn: "✗ He not is a teacher. ✗ I not tired. → ✓ He [is not] a teacher. I [am not] tired. Not feʼldan oldin emas, keyin keladi va feʼlning oʻrnini bosmaydi.",
    },
    {
      title: "Qisqa shakllar",
      titleEn: "isn't, aren't, I'm not",
      text:
        "Suhbatda toʻliq is not va are not kam eshitiladi: ular [isn't] va [aren't] boʻlib qisqaradi. Not ichidagi «o» harfi yutiladi, oʻrniga apostrof qoladi.\n" +
        "Faqat I bilan ehtiyot boʻling: am va not bir-biriga qoʻshilmaydi. «amn't» degan soʻz yoʻq — oʻrniga ega qisqaradi: [I'm not].",
      table: {
        head: ["Toʻliq", "Qisqa", "Misol"],
        rows: [
          ["I am not", "I'm not", "I'm not ready."],
          ["he / she / it is not", "he / she / it isn't", "She isn't here."],
          ["you / we / they are not", "you / we / they aren't", "They aren't busy."],
        ],
        enCols: [0, 1, 2],
      },
      warn: "✗ I amn't ready. ✗ They isn't here. → ✓ I'[m not] ready. They [aren't] here.",
    },
    {
      title: "Oʻzbekcha gapda «emas» koʻrinmasligi mumkin",
      titleEn: "We are not late.",
      text:
        "Oʻzbek tilida inkor har doim ham «emas» bilan kelmaydi: «Biz kechikmadik», «U charchamagan» — bu yerda inkor feʼl ichidagi «-ma-» da yashiringan. Inglizchada esa kechikkan (late), charchagan (tired), tayyor (ready) — bular sifat, yaʼni holat. Shuning uchun ular baribir to be + not bilan aytiladi.",
      table: {
        head: ["Oʻzbekcha", "Inglizcha"],
        rows: [
          ["Men charchamadim.", "I am not tired."],
          ["Biz kechikmadik.", "We are not late."],
          ["Ular adashmagan.", "They are not wrong."],
          ["U uyda emas.", "She is not at home."],
        ],
        enCols: [1],
      },
      examples: [ex("The shop [is not] open.", "Doʻkon ochiq emas."), ex("Aziz [is not] a driver.", "Aziz haydovchi emas."), ex("Malika and Ali [are not] here.", "Malika bilan Ali bu yerda emas.")],
      tip: "Avval tasdiq gapni tuzing (She is at home), keyin feʼldan keyin not qoʻshing (She is not at home). Ikki qadam — xatosiz gap.",
    },
  ],

  // ── A1-41 To be: questions and short answers
  "A1-41": [
    {
      title: "Savol: feʼl oldinga chiqadi",
      titleEn: "Are you a student?",
      text:
        "Oʻzbek tilida savolni «-mi» yuklamasi yasaydi: «Siz talabamisiz?». Ingliz tilida bunday qoʻshimcha yoʻq — savolni soʻzlarning oʻrni yasaydi. Am / is / are egadan oldinga chiqadi, goʻyo eshikni ochib, mehmonni ichkariga boshlagandek: You [are] a student. → [Are] you a student?\n" +
        "Ohangni koʻtarish yetarli emas: soʻzlar almashmasa, ingliz uchun bu oddiy darak gap boʻlib qoladi.",
      formula: formula("key:Am / Is / Are", "Ega", "slot:…", "?"),
      table: {
        head: ["Darak gap", "Savol", "Oʻzbekcha"],
        rows: [
          ["You are ready.", "Are you ready?", "Siz tayyormisiz?"],
          ["He is a driver.", "Is he a driver?", "U haydovchimi?"],
          ["The shop is open.", "Is the shop open?", "Doʻkon ochiqmi?"],
          ["They are at home.", "Are they at home?", "Ular uydami?"],
        ],
        enCols: [0, 1],
      },
      warn: "✗ You are a student? ✗ Is ready she? → ✓ [Are] you a student? [Is] she ready? Avval feʼl, keyin darhol ega.",
    },
    {
      title: "Qisqa javob",
      titleEn: "Yes, I am. / No, he isn't.",
      text:
        "Oʻzbekchada «Ha» yoki «Yoʻq» deyishning oʻzi kifoya. Inglizchada yolgʻiz Yes yoki No quruqroq eshitiladi, shuning uchun unga ega va feʼl qoʻshiladi: Yes, I [am]. No, she [isn't].\n" +
        "Savolda you (siz) boʻlsa, javobda I (men) keladi. Ism oʻrnini esa olmosh egallaydi: Is Malika at home? — Yes, [she] is.",
      table: {
        head: ["Savol", "Ha", "Yoʻq"],
        rows: [
          ["Are you tired?", "Yes, I am.", "No, I'm not."],
          ["Is Aziz a doctor?", "Yes, he is.", "No, he isn't."],
          ["Is the book new?", "Yes, it is.", "No, it isn't."],
          ["Are they here?", "Yes, they are.", "No, they aren't."],
        ],
        enCols: [0, 1, 2],
      },
      warn: "✗ Yes, I'm. ✗ Yes, he's. → ✓ Yes, I [am]. Yes, he [is]. «Ha» javobida qisqartma ishlatilmaydi, «Yoʻq» javobida — bemalol.",
    },
    {
      title: "Savol soʻzi bilan: qayerda? kim? necha yosh?",
      titleEn: "Where are you? Who is she?",
      text:
        "Maʼlumot soʻralganda savol soʻzi gapning eng boshida turadi, uning ketidan am / is / are, soʻng ega keladi. Oʻzbekchada savol soʻzi gap ichida yuradi («Siz qayerdasiz?»), inglizchada esa u karvonboshi: doim birinchi.",
      formula: formula("key:Where / Who / What / How", "am / is / are", "Ega", "?"),
      table: {
        head: ["Savol soʻzi", "Savol", "Javob"],
        rows: [
          ["what — nima", "What is it?", "It is a book."],
          ["who — kim", "Who is she?", "She is Malika."],
          ["where — qayerda", "Where are they?", "They are at school."],
          ["where … from — qayerdan", "Where are you from?", "I am from Tashkent."],
          ["how old — necha yosh", "How old is he?", "He is twenty."],
          ["how — qanday", "How are you?", "I am fine."],
        ],
        enCols: [1, 2],
      },
      warn: "✗ Where you are? ✗ How old you are? → ✓ Where [are] you? How old [are] you?",
      tip: "Savolni tuzishda eslang: savol soʻzi → am / is / are → ega.",
    },
  ],

  // ── A1-18 Present Simple: I / you / we / they
  "A1-18": [
    {
      title: "Present Simple nima uchun kerak?",
      titleEn: "I live in Tashkent.",
      text:
        "Present Simple — hayotimizning odatiy, takrorlanib turadigan manzarasi: har kuni nima qilamiz, qayerda yashaymiz, nimani yoqtiramiz. Oʻzbek tilidagi «-aman, -asan, -ymiz» qoʻshimchali zamon koʻpincha shunga mos keladi: «Men Toshkentda yashayman» — I [live] in Tashkent.\n" +
        "Muhim jihat: bu zamon hozir, shu daqiqada boʻlayotgan ishni («oʻqiyapman») emas, umuman, doim boʻladigan ishni («oʻqiyman») aytadi.",
      table: {
        head: ["Qachon ishlatiladi", "Misol", "Oʻzbekcha"],
        rows: [
          ["Odat, takror boʻladigan ish", "I get up at seven.", "Men yettida turaman."],
          ["Doimiy holat", "They live in Bukhara.", "Ular Buxoroda yashaydi."],
          ["Hammaga maʼlum haqiqat", "Cows eat grass.", "Sigirlar oʻt yeydi."],
          ["Yoqtirish, xohish, bilish", "We like music.", "Biz musiqani yoqtiramiz."],
        ],
        enCols: [1],
      },
    },
    {
      title: "Yasalishi — feʼlning oʻzi",
      titleEn: "I / you / we / they + verb",
      text:
        "Bu — ingliz tilining eng oson zamoni: [I], [you], [we], [they] bilan feʼl hech oʻzgarmaydi, lugʻatda qanday yozilgan boʻlsa, gapga shunday kiradi. Oʻzbekchada har shaxsga alohida qoʻshimcha bor (ishlay-man, ishlay-siz, ishlay-miz), inglizchada esa bitta [work] hammasiga yetadi — kim haqida gap ketayotganini ega aytib turadi.\n" +
        "Shuning uchun egani tushirib qoldirib boʻlmaydi: «Ishlayman» — yolgʻiz work emas, [I work].",
      formula: formula("I / you / we / they", "key:feʼl", "slot:…"),
      switcher: {
        label: "Egani tanlang — feʼl oʻzgarmasligini koʻring:",
        options: [
          { key: "I", en: "I [work] in a bank.", uz: "Men bankda ishlayman." },
          { key: "you", en: "You [work] in a bank.", uz: "Siz bankda ishlaysiz." },
          { key: "we", en: "We [work] in a bank.", uz: "Biz bankda ishlaymiz." },
          { key: "they", en: "They [work] in a bank.", uz: "Ular bankda ishlaydi." },
          { key: "Ali and Aziz", en: "Ali and Aziz [work] in a bank.", uz: "Ali bilan Aziz bankda ishlaydi." },
        ],
      },
      tip: "Ali and Aziz, the children, people — bir nechta kishi, yaʼni they. Ular bilan ham feʼl oʻzgarmaydi.",
    },
    {
      title: "Eng koʻp uchraydigan xato: ortiqcha am / is / are",
      titleEn: "I live — not “I am live”",
      text:
        "«Yashayman» soʻzidagi «-man» koʻpchilikni chalgʻitadi: goʻyo bu yerda ham am kerakdek. Lekin bitta gapda bitta asosiy feʼl boʻladi. Gapda harakat bormi (live, work, drink)? Unda am / is / are ga joy yoʻq. Harakat yoʻqmi (ism, kasb, holat, joy)? Shundagina am / is / are kerak.",
      table: {
        head: ["Harakat yoʻq → am / is / are", "Harakat bor → feʼlning oʻzi"],
        rows: [
          ["I am a student.", "I study at a university."],
          ["We are tired.", "We work every day."],
          ["They are in Tashkent.", "They live in Tashkent."],
          ["You are a good cook.", "You cook very well."],
        ],
        enCols: [0, 1],
        keyCol: -1,
      },
      warn: "✗ I am live in Tashkent. ✗ They are work here. → ✓ I [live] in Tashkent. They [work] here.",
    },
    {
      title: "Soʻz tartibi",
      titleEn: "Who — does — what — where — when",
      text:
        "Oʻzbek gapida feʼl oxirida turadi: «Men har kuni ertalab oshxonada choy ichaman». Ingliz gapida esa feʼl egadan keyin darhol keladi, qolgan soʻzlar uning ortidan navbat bilan saflanadi: nimani → qayerda → qachon.",
      formula: formula("Kim?", "key:feʼl", "nimani?", "slot:qayerda?", "slot:qachon?"),
      table: {
        head: ["Kim?", "Feʼl", "Nimani?", "Qayerda?", "Qachon?"],
        rows: [
          ["I", "drink", "tea", "in the kitchen", "every morning"],
          ["We", "play", "football", "in the park", "on Sunday"],
          ["They", "watch", "films", "at home", "in the evening"],
        ],
        enCols: [0, 1, 2, 3, 4],
      },
      warn: "✗ I every day tea drink. ✗ I drink every day tea. → ✓ I [drink] tea every day. Feʼl bilan «nimani?» orasiga hech narsa kirmaydi.",
    },
    {
      title: "Qachon? — vaqt soʻzlari",
      titleEn: "at seven, on Monday, in the morning",
      text:
        "Odat haqida gapirganda vaqtni ham aytamiz. Oʻzbekchada hammasiga bitta «-da» yetadi: yettida, dushanbada, yozda. Inglizchada esa uchta kichkina soʻz navbat bilan ishlaydi: aniq soat — [at], kun — [on], kattaroq vaqt (tong, oy, fasl) — [in].",
      table: {
        head: ["Soʻz", "Nima bilan", "Misol"],
        rows: [
          ["at", "soat; night", "at seven, at night"],
          ["on", "hafta kuni", "on Monday, on Sunday"],
          ["in", "kun qismi, oy, fasl", "in the morning, in May, in summer"],
          ["every", "«har» — oldidan hech narsa kelmaydi", "every day, every evening"],
        ],
        enCols: [0, 2],
        keyCol: 0,
      },
      warn: "✗ in Monday ✗ on seven ✗ on every day → ✓ [on] Monday, [at] seven, [every] day.",
    },
    {
      title: "Birinchi oʻrganiladigan feʼllar",
      titleEn: "live, work, go, like…",
      text: "Kundalik suhbatning yarmidan koʻpi mana shu feʼllarga tayanadi. Har birini misoli bilan yodlang: yolgʻiz soʻz tez unutiladi, gap esa esda qoladi.",
      table: {
        head: ["Feʼl", "Oʻzbekcha", "Misol"],
        rows: [
          ["live", "yashamoq", "I live in a village."],
          ["work", "ishlamoq", "They work at night."],
          ["go to", "bormoq", "We go to school by bus."],
          ["get up", "uyqudan turmoq", "I get up at six."],
          ["eat / drink", "yemoq / ichmoq", "We eat bread and drink tea."],
          ["like / love", "yoqtirmoq / sevmoq", "Children like ice cream."],
          ["want / need", "xohlamoq / kerak boʻlmoq", "I want a new phone."],
          ["speak", "(tilda) gapirmoq", "You speak English well."],
          ["read / write", "oʻqimoq / yozmoq", "They read and write in class."],
          ["study / learn", "oʻqimoq / oʻrganmoq", "We learn ten words every day."],
          ["watch / listen to", "koʻrmoq / tinglamoq", "I listen to music at home."],
        ],
        enCols: [0, 2],
        keyCol: 0,
      },
      warn: "✗ I go school. ✗ I listen music. → ✓ I go [to] school. I listen [to] music. Lekin «uyga» — go home (to kerak emas).",
    },
  ],

  // ── A1-19 Present Simple: he / she / it
  "A1-19": [
    {
      title: "Uchinchi shaxsning belgisi: -s",
      titleEn: "She works in a bank.",
      text:
        "Present Simple da feʼl faqat bitta holatda oʻzgaradi — ega [he], [she] yoki [it] boʻlganda. Shunda uning oxiriga [-s] qoʻshiladi: I work — she work[s], we live — he live[s].\n" +
        "Oʻzbek tilida ham «u» uchun alohida qoʻshimcha bor: ishlay-[di]. Inglizcha -s xuddi shu «-di» ning ishini qiladi. Uni tushirib qoldirish — oʻquvchilarning eng koʻp takrorlaydigan xatosi.",
      formula: formula("he / she / it", "key:feʼl + s", "slot:…"),
      switcher: {
        label: "Egani tanlang — -s qachon paydo boʻlishini kuzating:",
        targets: ["work", "works"],
        options: [
          { key: "I", to: 0, en: "I [work] here.", uz: "Men shu yerda ishlayman." },
          { key: "you", to: 0, en: "You [work] here.", uz: "Siz shu yerda ishlaysiz." },
          { key: "we", to: 0, en: "We [work] here.", uz: "Biz shu yerda ishlaymiz." },
          { key: "they", to: 0, en: "They [work] here.", uz: "Ular shu yerda ishlaydi." },
          { key: "he", to: 1, en: "He [works] here.", uz: "U shu yerda ishlaydi." },
          { key: "she", to: 1, en: "She [works] here.", uz: "U shu yerda ishlaydi." },
          { key: "Malika", to: 1, en: "Malika [works] here.", uz: "Malika shu yerda ishlaydi." },
        ],
      },
      warn: "✗ She work here. ✗ Aziz live in Tashkent. → ✓ She [works] here. Aziz [lives] in Tashkent.",
    },
    {
      title: "Kim «he / she / it» hisoblanadi?",
      titleEn: "Malika, the bus, the weather = he / she / it",
      text:
        "Gapda koʻpincha olmosh emas, ism yoki ot turadi. -s kerakmi-yoʻqmi bilish uchun uni olmoshga almashtirib koʻring: he, she, it chiqsa — -s kerak; they chiqsa — kerak emas.",
      table: {
        head: ["Ega", "Olmoshi", "Gap"],
        rows: [
          ["Malika", "she", "Malika speaks English."],
          ["The teacher", "he / she", "The teacher comes at eight."],
          ["The bus", "it", "The bus stops here."],
          ["Malika and Aziz", "they", "Malika and Aziz speak English."],
          ["The children", "they", "The children play in the garden."],
          ["People", "they", "People like plov."],
        ],
        enCols: [0, 1, 2],
        keyCol: 1,
      },
      warn: "Chalgʻitmasin: otdagi -s — koʻplik belgisi, feʼldagi -s — birlik belgisi. The boy run[s]. — The boy[s] run. -s odatda ikkovidan bittasida boʻladi.",
    },
    {
      title: "Yozilishi: -s, -es yoki -ies?",
      titleEn: "reads, watches, studies",
      text:
        "Koʻp feʼllarga shunchaki -s qoʻshiladi. Lekin feʼl s, sh, ch, x yoki o bilan tugasa, talaffuz qilish oson boʻlishi uchun [-es] qoʻshiladi. Undosh + y bilan tugasa, y harfi oʻrnini [-ies] egallaydi; unli + y esa oʻzgarmaydi.",
      table: {
        head: ["Feʼl oxiri", "Qoida", "Misollar"],
        rows: [
          ["koʻpchilik feʼllar", "+ s", "read — reads, live — lives"],
          ["s, sh, ch, x, o", "+ es", "wash — washes, watch — watches, go — goes, do — does"],
          ["undosh + y", "y → ies", "study — studies, fly — flies, cry — cries"],
          ["unli + y", "+ s", "play — plays, buy — buys"],
          ["have", "boshqacha", "have — has"],
        ],
        enCols: [2],
      },
      examples: [ex("She [goes] to work by bus.", "U ishga avtobusda boradi."), ex("Aziz [studies] at night.", "Aziz kechasi oʻqiydi."), ex("The baby [cries] in the morning.", "Chaqaloq ertalab yigʻlaydi.")],
      warn: "✗ He gos. ✗ She studys. ✗ He plaies. → ✓ He go[es]. She stud[ies]. He play[s].",
    },
    {
      title: "Oʻqilishi: uch xil eshitiladi",
      titleEn: "/s/, /z/, /ɪz/",
      text:
        "-s hamisha bir xil oʻqilmaydi. Jarangsiz tovushdan keyin «s», jarangli tovush va unlidan keyin «z» eshitiladi. s, sh, ch, x kabi sirgʻaluvchi tovushlardan keyin esa alohida boʻgʻin paydo boʻladi — «iz».",
      table: {
        head: ["Oʻqilishi", "Qachon", "Misollar"],
        rows: [
          ["s", "p, t, k, f dan keyin", "stops, eats, likes"],
          ["z", "unli va jarangli undoshdan keyin", "plays, lives, reads, goes"],
          ["iz", "s, sh, ch, x, z dan keyin", "washes, watches, finishes"],
        ],
        enCols: [0, 2],
        keyCol: 0,
      },
      tip: "does «daz» deb oʻqiladi, says esa «sez» — bu ikkisini alohida yodlang.",
    },
  ],

  // ── A1-43 Have / has
  "A1-43": [
    {
      title: "«Menda … bor» — I have",
      titleEn: "I have a car.",
      text:
        "Oʻzbek tilida narsaning egasini qaratqich bilan, borligini «bor» bilan aytamiz: «Mening mashinam bor», «Menda savol bor». Ingliz tili bu fikrni boshqacha quradi: ega gapning boshiga chiqib, narsani goʻyo qoʻlida ushlab turadi — [I have] a car, soʻzma-soʻz: «Men mashinaga egaman».\n" +
        "Shuning uchun «bor» soʻziga tarjima qidirmang: «mening … bor» yoki «menda … bor» koʻrindimi — darhol I have deb boshlang.",
      formula: formula("Ega", "key:have / has", "slot:nima?"),
      table: {
        head: ["Oʻzbekcha", "Inglizcha"],
        rows: [
          ["Mening akam bor.", "I have a brother."],
          ["Menda ikkita chipta bor.", "I have two tickets."],
          ["Bizning katta uyimiz bor.", "We have a big house."],
          ["Alining iti bor.", "Ali has a dog."],
        ],
        enCols: [1],
      },
      warn: "✗ My car is. ✗ At me is a car. ✗ I am have a car. → ✓ I [have] a car.",
    },
    {
      title: "have yoki has?",
      titleEn: "I have — she has",
      text:
        "I, you, we, they bilan — [have]. He, she, it bilan feʼlga -s qoʻshilishi kerak edi, lekin have «haves» boʻlmaydi: u qisqarib [has] ga aylanadi.",
      formula: formula("he / she / it", "key:has", "slot:nima?"),
      switcher: {
        label: "Egani tanlang:",
        targets: ["have", "has"],
        options: [
          { key: "I", to: 0, en: "I [have] a sister.", uz: "Mening singlim bor." },
          { key: "you", to: 0, en: "You [have] a nice phone.", uz: "Sizning telefoningiz yaxshi." },
          { key: "we", to: 0, en: "We [have] a lesson today.", uz: "Bugun darsimiz bor." },
          { key: "they", to: 0, en: "They [have] two children.", uz: "Ularning ikkita bolasi bor." },
          { key: "he", to: 1, en: "He [has] a bike.", uz: "Uning velosipedi bor." },
          { key: "she", to: 1, en: "She [has] long hair.", uz: "Uning sochi uzun." },
          { key: "it", to: 1, en: "It [has] four legs.", uz: "Uning toʻrtta oyogʻi bor." },
        ],
      },
      warn: "✗ She have a cat. ✗ He haves a car. → ✓ She [has] a cat. He [has] a car.",
    },
    {
      title: "Have bilan tayyor iboralar",
      titleEn: "have breakfast, have a shower",
      text:
        "Have faqat egalik emas. U bilan oʻzbekchada boshqa feʼl bilan aytiladigan koʻp kundalik ishlar ham aytiladi: nonushta qilmoq, dush qabul qilmoq, boshi ogʻrimoq. Bularni soʻzma-soʻz tarjima qilmang — butun holicha yodlang.",
      table: {
        head: ["Ibora", "Oʻzbekcha", "Misol"],
        rows: [
          ["have breakfast / lunch / dinner", "nonushta / tushlik / kechki ovqat qilmoq", "We have lunch at one."],
          ["have a shower / a bath", "dush / vanna qabul qilmoq", "He has a shower every morning."],
          ["have a headache / a cold", "boshi ogʻrimoq / shamollamoq", "I have a headache."],
          ["have a lesson / an exam", "darsi / imtihoni bor", "They have an exam on Monday."],
          ["have a good time", "vaqtni yaxshi oʻtkazmoq", "We have a good time in summer."],
          ["have a question", "savoli bor", "I have a question."],
        ],
        enCols: [0, 2],
        keyCol: 0,
      },
      warn: "✗ have a breakfast → ✓ have breakfast. Nonushta, tushlik, kechki ovqat oldiga a qoʻyilmaydi.",
    },
    {
      title: "have emas, to be boʻladigan joylar",
      titleEn: "I am twenty. I am hungry.",
      text:
        "Yosh, ochlik, tashnalik, sovqotish — inglizchada ega boʻlinadigan narsa emas, holat. Shuning uchun ular have bilan emas, am / is / are bilan aytiladi.",
      table: {
        head: ["Holat → to be", "Egalik → have"],
        rows: [
          ["I am twenty.", "I have a birthday in May."],
          ["She is hungry.", "She has an apple."],
          ["We are cold.", "We have warm coats."],
          ["He is ill.", "He has a cold."],
        ],
        enCols: [0, 1],
        keyCol: -1,
      },
      warn: "✗ I have twenty years. ✗ She has hungry. → ✓ I [am] twenty. She [is] hungry.",
      tip: "Have dan keyin ot keladi (a car, a cold), am / is / are dan keyin — sifat yoki son (hungry, twenty).",
    },
  ],

  // ── A1-09 There is / There are: positive
  "A1-09": [
    {
      title: "«Bor» — gap boshida",
      titleEn: "There is a table in the room.",
      text:
        "Oʻzbek tilida biror narsaning mavjudligini «bor» soʻzi bilan, gap oxirida aytamiz: «Xonada stol bor». Ingliz tili esa bu xabarni gapning eng boshiga qoʻyadi: [There is] a table in the room. Tartib deyarli teskari: avval «bor», keyin nima, oxirida qayerda.\n" +
        "There bu yerda «u yerda» degan maʼnoni bermaydi — u shunchaki gapni boshlab beruvchi soʻz, oʻzbekchaga tarjima qilinmaydi.",
      formula: formula("key:There is / There are", "nima?", "slot:qayerda?"),
      examples: [ex("[There is] a bank in the street.", "Koʻchada bank bor."), ex("[There are] two cats in the house.", "Uyda ikkita mushuk bor."), ex("[There is] a pen in the bag.", "Sumkada ruchka bor.")],
      warn: "✗ In the room is a table. ✗ In the room there a table. → ✓ [There is] a table in the room.",
    },
    {
      title: "is yoki are — keyingi otga qarang",
      titleEn: "there is a… / there are two…",
      text:
        "Tanlovni there dan keyin keladigan ot hal qiladi: bitta narsa — [there is], bir nechta narsa — [there are]. Suv, sut, non kabi sanalmaydigan narsalar ham bitta hisoblanadi: there is.\n" +
        "Bir necha narsa sanab oʻtilsa, birinchi soʻzga qaraladi: [There is] a pen and two books in the bag. Suhbatda there is qisqarib [there's] boʻladi, there are esa qisqarmaydi.",
      table: {
        head: ["Nima bor?", "Gap", "Oʻzbekcha"],
        rows: [
          ["Bitta", "There is a book.", "Kitob bor."],
          ["Sanalmaydigan", "There is milk in the glass.", "Stakanda sut bor."],
          ["Bir nechta", "There are three books.", "Uchta kitob bor."],
          ["-s siz koʻplik", "There are children.", "Bolalar bor."],
        ],
        enCols: [1],
      },
      warn: "✗ There is two pens. ✗ There are a man. → ✓ There [are] two pens. There [is] a man.",
    },
    {
      title: "Qayerda? — joy soʻzlari",
      titleEn: "in, on, under, near, behind",
      text:
        "Oʻzbekchada joyni soʻz oxiridagi «-da» yoki otdan keyingi «ustida, tagida, yonida» bildiradi. Inglizchada esa bu kichkina soʻzlar otdan oldin turadi: stol ustida — [on] the table, stol tagida — [under] the table.",
      table: {
        head: ["Soʻz", "Oʻzbekcha", "Misol"],
        rows: [
          ["in", "ichida, -da", "There is a pen in the bag."],
          ["on", "ustida", "There is a cup on the table."],
          ["under", "tagida", "There is a cat under the bed."],
          ["near / next to", "yaqinida / yonida", "There is a shop near the school."],
          ["behind", "orqasida", "There is a garden behind the house."],
          ["in front of", "oldida", "There is a car in front of the bank."],
          ["opposite", "roʻparasida", "There is a park opposite the hotel."],
          ["between", "orasida", "There is a chair between the desks."],
        ],
        enCols: [0, 2],
        keyCol: 0,
      },
      warn: "✗ the table on ✗ the bag in → ✓ [on] the table, [in] the bag. Joy soʻzi doim otdan oldin.",
    },
    {
      title: "There is yoki have?",
      titleEn: "There is a car. — I have a car.",
      text:
        "Ikkalasi ham oʻzbekchaga «bor» deb tarjima qilinadi, shuning uchun chalkashadi. Farqi sodda: narsa qayerdadir bor — [there is], kimgadir tegishli — [have]. Narsa bor ekanini aytgach, uni tasvirlashga oʻtsak, endi [it is] yoki [they are] deymiz.",
      table: {
        head: ["Oʻzbekcha", "Inglizcha", "Nega?"],
        rows: [
          ["Koʻchada mashina bor.", "There is a car in the street.", "qayerda? — joy"],
          ["Mening mashinam bor.", "I have a car.", "kimning? — egalik"],
          ["Bu yerda kafe bor. U yaxshi.", "There is a café here. It is nice.", "avval borligi, keyin qandayligi"],
        ],
        enCols: [1],
      },
      tip: "«-da … bor» — There is / are. «-ning … bor» — have / has.",
    },
  ],

  // ── A1-44 There is / are: negative and questions
  "A1-44": [
    {
      title: "«Yoʻq» — there isn't / there aren't",
      titleEn: "There isn't a bank here.",
      text:
        "Oʻzbekchada «bor»ning ziddi alohida soʻz — «yoʻq». Inglizchada esa is yoki are ga not qoʻshiladi, xolos: There [isn't] a bank here — «Bu yerda bank yoʻq». There [aren't] two schools.\n" +
        "Qaysi birini tanlash yana oʻsha otga bogʻliq: bitta narsa — isn't, bir nechta narsa — aren't.",
      formula: formula("There", "key:isn't / aren't", "nima?", "slot:qayerda?"),
      examples: [ex("There [isn't] a lamp in the room.", "Xonada chiroq yoʻq."), ex("There [aren't] trees in this street.", "Bu koʻchada daraxt yoʻq."), ex("There [isn't] milk in the fridge.", "Muzlatgichda sut yoʻq.")],
      warn: "✗ In the room not a lamp. ✗ There not is a lamp. → ✓ There [isn't] a lamp in the room.",
    },
    {
      title: "Ikkinchi yoʻl: there is no…",
      titleEn: "There is no bus today.",
      text:
        "Xuddi shu maʼnoni [no] soʻzi bilan ham aytish mumkin. Bunda feʼl inkor qilinmaydi (is / are oʻz holicha qoladi), [no] esa otning oldiga qoʻyiladi va a / an ning oʻrnini egallaydi: There [isn't a] bus. = There is [no] bus.\n" +
        "Ikkala usulni bir gapda qoʻshib yubormang — inglizchada bitta inkor kifoya.",
      table: {
        head: ["isn't / aren't", "no", "Oʻzbekcha"],
        rows: [
          ["There isn't a shop here.", "There is no shop here.", "Bu yerda doʻkon yoʻq."],
          ["There isn't water in the glass.", "There is no water in the glass.", "Stakanda suv yoʻq."],
          ["There aren't cars today.", "There are no cars today.", "Bugun mashinalar yoʻq."],
        ],
        enCols: [0, 1],
      },
      warn: "✗ There isn't no bus. ✗ There is no a bus. → ✓ There [isn't a] bus. / There is [no] bus.",
    },
    {
      title: "Savol: Is there…? Are there…?",
      titleEn: "Is there a bank near here?",
      text:
        "«Bormi?» deb soʻrash uchun is yoki are there dan oldinga oʻtadi — to be savolidagi oʻsha sehrli almashinuv: There is a bank. → [Is there] a bank? There are two rooms. → [Are there] two rooms?\n" +
        "Javobda there takrorlanadi, narsaning nomi esa aytilmaydi.",
      formula: formula("key:Is there / Are there", "nima?", "slot:qayerda?", "?"),
      table: {
        head: ["Savol", "Ha, bor", "Yoʻq"],
        rows: [
          ["Is there a café here?", "Yes, there is.", "No, there isn't."],
          ["Is there water in the bottle?", "Yes, there is.", "No, there isn't."],
          ["Are there children in the park?", "Yes, there are.", "No, there aren't."],
        ],
        enCols: [0, 1, 2],
      },
      warn: "✗ There is a café here? ✗ Yes, it is. → ✓ [Is there] a café here? — Yes, [there is].",
    },
    {
      title: "Inkorning ikki xili: yoʻq va emas",
      titleEn: "There isn't… / It isn't…",
      text:
        "Oʻzbek tilida «yoʻq» va «emas» — ikki xil soʻz, inglizchada ham ular ikki xil quriladi. Narsaning oʻzi mavjud boʻlmasa — [there isn't]. Narsa bor, lekin biz aytganday emas — [it isn't].",
      table: {
        head: ["Oʻzbekcha", "Inglizcha"],
        rows: [
          ["Bu yerda mehmonxona yoʻq.", "There isn't a hotel here."],
          ["Bu mehmonxona emas.", "It isn't a hotel."],
          ["Sumkada kitoblar yoʻq.", "There aren't books in the bag."],
          ["Kitoblar yangi emas.", "The books aren't new."],
        ],
        enCols: [1],
      },
      tip: "«Yoʻq» desangiz — there bilan boshlang, «emas» desangiz — it / they bilan.",
    },
  ],

  // ── A1-21 Present Simple: negative with don't
  "A1-21": [
    {
      title: "don't + feʼl",
      titleEn: "I don't like fish.",
      text:
        "Oʻzbek tilida inkorni feʼlning ichiga kiradigan «-ma-» yasaydi: ishla-[ma]-yman. Ingliz tilida esa feʼlning oʻzi oʻzgarmaydi — uning oldiga yordamchi [do] keladi va not ni oʻziga oladi: do not → [don't].\n" +
        "Bu shakl [I], [you], [we], [they] uchun bir xil. Asosiy feʼl esa don't dan keyin sof holida turadi.",
      formula: formula("I / you / we / they", "key:don't", "feʼl", "slot:…"),
      table: {
        head: ["Tasdiq", "Inkor", "Oʻzbekcha"],
        rows: [
          ["I eat meat.", "I don't eat meat.", "Men goʻsht yemayman."],
          ["You work on Sunday.", "You don't work on Sunday.", "Siz yakshanbada ishlamaysiz."],
          ["We speak Russian.", "We don't speak Russian.", "Biz ruscha gapirmaymiz."],
          ["They live here.", "They don't live here.", "Ular bu yerda yashamaydi."],
        ],
        enCols: [0, 1],
      },
      warn: "✗ I not like fish. ✗ I no like fish. ✗ I don't to like fish. → ✓ I [don't] like fish.",
    },
    {
      title: "am not yoki don't?",
      titleEn: "I'm not tired. — I don't work.",
      text:
        "Ikkalasi ham «inkor», lekin ularning har biri oʻz yoʻlidan yuradi. Gapda am / is / are boʻlsa, not oʻshaning oʻziga qoʻshiladi va do kerak emas. Gapda harakat feʼli boʻlsa — don't kerak. Ikkalasi bir gapda uchrashmaydi.",
      table: {
        head: ["Gap", "Inkor", "Nima uchun"],
        rows: [
          ["I am hungry.", "I'm not hungry.", "am bor — not yetadi"],
          ["I eat a lot.", "I don't eat a lot.", "eat — harakat: don't"],
          ["We are at school.", "We aren't at school.", "are bor"],
          ["We go to school.", "We don't go to school.", "go — harakat"],
        ],
        enCols: [0, 1],
      },
      warn: "✗ I don't tired. ✗ I am not work. ✗ We aren't like tea. → ✓ I'[m not] tired. I [don't] work. We [don't] like tea.",
    },
    {
      title: "have va do ham don't oladi",
      titleEn: "I don't have a car.",
      text:
        "«Menda mashina yoʻq» degan gap — have ning inkori: I [don't have] a car. «Yoʻq» soʻzi bu yerda alohida tarjima qilinmaydi.\n" +
        "Do feʼlining oʻzi ham «qilmoq» maʼnosida kelganda don't oladi. Shunda gapda ikkita do uchrashadi: birinchisi yordamchi, ikkinchisi — «qilmoq». I [don't do] sport — «Men sport bilan shugʻullanmayman».",
      examples: [ex("We [don't have] a garden.", "Bogʻimiz yoʻq."), ex("They [don't have] lessons today.", "Bugun ularning darsi yoʻq."), ex("I [don't do] homework at night.", "Men kechasi uy vazifasi qilmayman.")],
      warn: "✗ I haven't a car. ✗ I not have a car. → ✓ I [don't have] a car.",
      tip: "Inkor gap uch qadamda: ega → don't → lugʻatdagi feʼl. I + don't + know = «Bilmayman».",
    },
  ],

  // ── A1-45 Present Simple: negative with doesn't
  "A1-45": [
    {
      title: "doesn't + feʼl",
      titleEn: "She doesn't work.",
      text:
        "He, she, it bilan yordamchi do ham oʻzgaradi: u [does] boʻladi. Not bilan qoʻshilib esa [doesn't] shaklini oladi: He [doesn't] drink coffee — «U qahva ichmaydi».\n" +
        "Ism va bitta narsa ham shu qoidaga boʻysunadi: Malika [doesn't] live here. The bus [doesn't] stop here.",
      formula: formula("he / she / it", "key:doesn't", "feʼl", "slot:…"),
      examples: [ex("She [doesn't] work on Monday.", "U dushanba kuni ishlamaydi."), ex("My brother [doesn't] eat fish.", "Akam baliq yemaydi."), ex("It [doesn't] snow here.", "Bu yerda qor yogʻmaydi.")],
      warn: "✗ He don't drink coffee. ✗ She not works. → ✓ He [doesn't] drink coffee. She [doesn't] work.",
    },
    {
      title: "Sir: -s bir marta yashaydi",
      titleEn: "She works → She doesn't work",
      text:
        "Tasdiq gapda uchinchi shaxsning -s belgisi feʼlda turadi: She work[s]. Inkorda esa uni doesn't oʻziga olib qoʻyadi (do → do[es]), asosiy feʼl yengillashib, lugʻatdagi shakliga qaytadi: She doe[s]n't work.\n" +
        "Bitta gapda -s ikki marta kelmaydi: yo feʼlda, yo yordamchida.",
      table: {
        head: ["Tasdiq", "Inkor"],
        rows: [
          ["He likes tea.", "He doesn't like tea."],
          ["She goes to work.", "She doesn't go to work."],
          ["Aziz studies at home.", "Aziz doesn't study at home."],
          ["It has a tail.", "It doesn't have a tail."],
        ],
        enCols: [0, 1],
      },
      warn: "✗ She doesn't works. ✗ He doesn't has a car. ✗ He doesn't goes. → ✓ She doesn't [work]. He doesn't [have] a car. He doesn't [go].",
    },
    {
      title: "don't yoki doesn't? — tanlash jadvali",
      titleEn: "my parents don't, my father doesn't",
      text:
        "Egani olmoshga almashtiring: he / she / it chiqsa — doesn't, boshqa hammasi — don't. Ikki kishining nomi «and» bilan bogʻlangan boʻlsa, bu allaqachon they.",
      table: {
        head: ["Ega", "Olmoshi", "Inkor"],
        rows: [
          ["My father", "he", "My father doesn't drive."],
          ["My parents", "they", "My parents don't drive."],
          ["My father and I", "we", "My father and I don't drive."],
          ["The shop", "it", "The shop doesn't open on Sunday."],
          ["The shops", "they", "The shops don't open on Sunday."],
        ],
        enCols: [0, 1, 2],
        keyCol: 1,
      },
    },
    {
      title: "isn't yoki doesn't?",
      titleEn: "She isn't ill. — She doesn't feel well.",
      text:
        "Holat, kasb yoki joy haqida gap ketsa — isn't, harakat yoki odat haqida ketsa — doesn't. Tekshirish oson: tasdiq gapda is bormidi? Bor boʻlsa — isn't, boʻlmasa — doesn't.",
      table: {
        head: ["Tasdiq", "Inkor"],
        rows: [
          ["She is a teacher.", "She isn't a teacher."],
          ["She teaches maths.", "She doesn't teach maths."],
          ["He is at home.", "He isn't at home."],
          ["He lives at home.", "He doesn't live at home."],
        ],
        enCols: [0, 1],
      },
      warn: "✗ She doesn't happy. ✗ He isn't like tea. → ✓ She [isn't] happy. He [doesn't] like tea.",
      tip: "Uch ayri yoʻl: am / is / are → not; I, you, we, they → don't; he, she, it → doesn't.",
    },
  ],
};
