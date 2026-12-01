import { ex, formula } from "../../build.ts";
import type { RulesOnly } from "./a2-1.ts";

/** Rules of A2 stations 11–23. Sources and level rules: see ./a2-1.ts. */
export const a2Rules2: Record<string, RulesOnly> = {
  // ── A2-11 will
  "A2-11": {
    intro: "will — shu daqiqada tugʻilgan qaror, taklif, vaʼda va kelajak haqidagi taxmin.",
    rules: [
      {
        title: "Shu daqiqadagi qaror",
        titleEn: "I'll have a tea, please.",
        text:
          "going to oldindan oʻylangan rejani aytsa, [will] gapirayotgan paytda tugʻilgan qarorni bildiradi. Ofitsiant soʻraydi, siz oʻylab: «Unda choy olaman» — I['ll] have a tea. Telefon jiringladi: «Men olaman!» — I['ll] get it!\n" +
          "will hamma ega bilan bir xil, undan keyin feʼl sodda shaklda keladi. Ogʻzaki nutqda will → 'll, will not → [won't].",
        formula: formula("Ega", "key:will / 'll", "feʼl"),
        examples: [ex("It's cold. I['ll] close the window.", "Sovuq. Derazani yopaman."), ex("I['ll] have the chicken, please.", "Tovuq goʻshtini olaman."), ex("The phone is ringing. I['ll] answer it.", "Telefon jiringlayapti. Men olaman.")],
      },
      {
        title: "Taklif va vaʼda",
        titleEn: "I'll help you. I won't be late.",
        text:
          "will bilan yordam taklif qilamiz va vaʼda beramiz: Your bag is heavy — I['ll] carry it. — «Sumkangiz ogʻir, men koʻtaraman». I [won't] be late, I promise. — «Kechikmayman, vaʼda beraman».",
        examples: [ex("I['ll] help you with your homework.", "Uy vazifangizga yordam beraman."), ex("I [won't] tell anybody.", "Hech kimga aytmayman.")],
      },
      {
        title: "Kelajak haqida fikr va fakt",
        titleEn: "It will be sunny tomorrow.",
        text:
          "will kelajak haqidagi taxmin va oddiy faktni ham aytadi: It [will] be sunny tomorrow. I [will] be twenty next year. Fikr bildirishda koʻpincha I think bilan keladi: I think she['ll] win. Inkor fikr — I don't think + will: I don't think it['ll] rain.\n" +
          "Savol: [Will] you be at home tonight? — Yes, I will. / No, I won't.",
        examples: [ex("I think you['ll] like this film.", "Menimcha, bu film sizga yoqadi."), ex("[Will] you be at home tonight?", "Bugun kechqurun uyda boʻlasizmi?")],
        warn: "✗ I will to go. ✗ She wills come. → ✓ I [will] go. She [will] come.",
      },
    ],
  },

  // ── A2-12 going to vs will
  "A2-12": {
    intro: "Ikki kelajak: oldindan tuzilgan reja (going to) va shu daqiqadagi qaror (will).",
    rules: [
      {
        title: "Reja yoki shu zahotiyoq qaror?",
        titleEn: "I'm going to make plov. / I'll make plov!",
        text:
          "Ikki shaklning farqi — qaror qachon qabul qilinganida. Ertalab bozorga borib, goʻsht va guruch oldingiz: kechqurun palov qilasiz. Bu — reja: I['m going to] make plov tonight.\n" +
          "Mehmonlar kutilmaganda keldi, siz bir zum oʻylab: «Palov qilaman!» Bu — shu daqiqadagi qaror: I['ll] make plov!",
        table: {
          head: ["", "going to", "will"],
          rows: [
            ["Qaror qachon?", "oldin, rejalashtirilgan", "hozir, gapirayotganda"],
            ["Misol", "I'm going to visit my aunt.", "OK, I'll call her now."],
            ["Kelajak haqida", "koʻrinib turgan belgi: It's going to rain.", "fikr: I think it'll rain."],
          ],
          enCols: [1, 2],
        },
      },
      {
        title: "Belgi bor — going to, fikr — will",
        titleEn: "Look at the clouds! It's going to rain.",
        text:
          "Koʻz oldimizda dalil boʻlsa (qora bulutlar, qiyshayib turgan stakan), going to: Look! It['s going to] rain. Dalil yoʻq, shunchaki fikr yoki bashorat boʻlsa, will: I think it [will] rain tomorrow.",
        examples: [ex("Be careful! You['re going to] fall.", "Ehtiyot boʻling! Yiqilasiz."), ex("I think Aziz [will] be a good doctor.", "Menimcha, Aziz yaxshi shifokor boʻladi.")],
      },
    ],
  },

  // ── A2-13 Present tenses for the future
  "A2-13": {
    intro: "Hozirgi zamonlar ham kelajak haqida gapira oladi: kelishilgan uchrashuv va jadval.",
    rules: [
      {
        title: "Kelishilgan uchrashuv — Present Continuous",
        titleEn: "I'm meeting Aziz tomorrow.",
        text:
          "Kundaligingizga yozib qoʻyilgan, vaqti va joyi aniq kelishilgan ish uchun inglizlar Present Continuous ishlatadi: I['m meeting] Aziz at six tomorrow. We['re flying] to Istanbul on Friday.\n" +
          "Oʻzbek tilida ham «Ertaga Aziz bilan uchrashyapman» deymiz — xuddi shunday hozirgi davomli shakl kelajak maʼnosida. Gapda kelajak vaqti (tomorrow, on Friday) albatta boʻladi.",
        examples: [ex("I['m seeing] the doctor at ten tomorrow.", "Ertaga soat oʻnda shifokor qabulidaman."), ex("What [are] you [doing] this weekend?", "Dam olish kunlari nima qilyapsiz?"), ex("They['re coming] for dinner on Sunday.", "Ular yakshanba kuni kechki ovqatga kelishyapti.")],
      },
      {
        title: "Jadval — Present Simple",
        titleEn: "The train leaves at 9.",
        text:
          "Poyezd, samolyot, dars, film kabi jadvalga bogʻliq ishlar uchun Present Simple ishlatiladi — chunki jadval har doim shunday, u bizning xohishimizga bogʻliq emas: The train [leaves] at nine. The film [starts] at seven. School [finishes] on 25 May.",
        examples: [ex("The bus [leaves] at 8.15.", "Avtobus 8:15 da joʻnaydi."), ex("What time [does] the film [start]?", "Film soat nechada boshlanadi?")],
        tip: "go va come bilan koʻpincha going to emas, Present Continuous aytiladi: I'm going to Samarkand next week. (I'm going to go… ham toʻgʻri, lekin ogʻir.)",
      },
    ],
  },

  // ── A2-14 Phrasal verbs
  "A2-14": {
    intro: "Feʼl + kichik soʻz = yangi maʼno: get up, turn on, look for.",
    rules: [
      {
        title: "Ikki soʻz — bitta maʼno",
        titleEn: "get up, sit down, turn on",
        text:
          "Ingliz tilida feʼlga up, down, on, off, in, out kabi kichik soʻz qoʻshilib, butunlay yangi maʼno tugʻiladi. Bunday juftliklar frazali feʼllar deyiladi. Ularni bitta soʻz kabi, yaxlit yodlash kerak: get — «olmoq», get up — «(uyqudan) turmoq».\n" +
          "Baʼzan maʼnoni taxmin qilish oson (sit down — «oʻtirmoq», stand up — «turmoq»), baʼzan esa yoʻq (give up — «tashlamoq, voz kechmoq»).",
        table: {
          head: ["Frazali feʼl", "Misol", "Oʻzbekcha"],
          rows: [
            ["get up", "I get up at seven.", "uyqudan turmoq"],
            ["sit down / stand up", "Please sit down.", "oʻtirmoq / turmoq"],
            ["turn on / turn off", "Turn off the TV.", "yoqmoq / oʻchirmoq"],
            ["put on / take off", "Put on your coat.", "kiymoq / yechmoq"],
            ["look for", "I'm looking for my keys.", "qidirmoq"],
            ["look after", "She looks after her son.", "qaramoq, gʻamxoʻrlik qilmoq"],
            ["come back", "Come back soon!", "qaytib kelmoq"],
            ["give up", "Don't give up!", "taslim boʻlmoq, tashlamoq"],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "Toʻldiruvchi qayerda?",
        titleEn: "Turn the TV off. Turn it off.",
        text:
          "Koʻp frazali feʼllarda toʻldiruvchi ikki joyda tura oladi: Turn [off] the TV. / Turn the TV [off]. Ammo toʻldiruvchi olmosh (it, them, him) boʻlsa, u doim oʻrtaga kiradi: Turn [it off]. Put [them on].",
        warn: "✗ Turn off it. ✗ Put on them. → ✓ Turn [it off]. Put [them on].",
        tip: "look for, look after kabilarda toʻldiruvchi doim oxirida: I'm looking for it.",
      },
    ],
  },

  // ── A2-15 Present Perfect: ever / never
  "A2-15": {
    intro: "Hayotiy tajriba: «Hech … boʻlganmisiz?» — Have you ever…?",
    rules: [
      {
        title: "Hayotim davomida",
        titleEn: "I have been to Samarkand.",
        text:
          "Present Perfect — oʻtmish bilan hozirni bogʻlaydigan koʻprik. Uning eng oddiy vazifasi — hayotiy tajriba: hayotim davomida, hozirgacha nimalarni koʻrdim, qilib koʻrdim. Qachon boʻlgani muhim emas — muhimi, tajriba bor.\n" +
          "Yasalishi: have / has + feʼlning uchinchi shakli (Past Participle). Toʻgʻri feʼllarda u -ed bilan tugaydi (visited, played), notoʻgʻri feʼllarda jadvaldagi uchinchi ustundan olinadi (seen, been, eaten).",
        formula: formula("Ega", "key:have / has", "key:V3"),
        table: {
          head: ["Ega", "Tasdiq", "Inkor"],
          rows: [
            ["I / you / we / they", "have ('ve) visited", "haven't visited"],
            ["he / she / it", "has ('s) visited", "hasn't visited"],
          ],
          enCols: [0, 1, 2],
        },
        examples: [ex("I [have been] to Samarkand.", "Men Samarqandda boʻlganman."), ex("She [has seen] this film three times.", "U bu filmni uch marta koʻrgan.")],
      },
      {
        title: "Have you ever…? — I've never…",
        titleEn: "Have you ever eaten sushi?",
        text:
          "Tajriba haqida soʻraganda [ever] — «hech, biror marta» qoʻshiladi: [Have] you [ever] eaten sushi? Javob: Yes, I have. / No, I haven't. «Hech qachon» deyish uchun [never]: I've [never] been to London. never oʻzi inkor, gapga not qoʻshilmaydi.\n" +
          "ever va never have / has bilan V3 orasida turadi.",
        examples: [ex("[Have] you [ever been] to Bukhara? — Yes, I have.", "Hech Buxoroda boʻlganmisiz? — Ha."), ex("I['ve never seen] the sea.", "Men hech qachon dengizni koʻrmaganman."), ex("[Has] he [ever ridden] a horse?", "U hech ot minganmi?")],
        warn: "✗ I haven't never been… ✗ Did you ever be…? → ✓ I['ve never been]… [Have] you [ever been]…?",
      },
      {
        title: "been va gone",
        titleEn: "She's been to Paris. / She's gone to Paris.",
        text:
          "go feʼlining ikki uchinchi shakli bor. [been] — borib, qaytib kelgan: She's been to Paris (u yerda boʻlgan, hozir qaytgan). [gone] — ketgan va hali oʻsha yerda: She's gone to Paris (hozir Parijda).",
      },
    ],
  },

  // ── A2-16 Present Perfect: just / already / yet
  "A2-16": {
    intro: "Hozirgina, allaqachon, hali — natijasi hozir koʻrinib turgan ishlar.",
    rules: [
      {
        title: "Natijasi hozir koʻrinib turibdi",
        titleEn: "I've lost my keys.",
        text:
          "Present Perfect ning ikkinchi vazifasi — oʻtmishdagi ishning hozirgi natijasi. I've lost my keys — kalitlarni qachon yoʻqotganim muhim emas, muhimi — hozir ular yoʻq, uyga kira olmayman. Oʻzbek tilida koʻpincha «-ib qoʻydim, -ib qoldim» deymiz: «Kalitimni yoʻqotib qoʻydim».",
        examples: [ex("I['ve lost] my phone.", "Telefonimni yoʻqotib qoʻydim."), ex("Aziz [has broken] his arm.", "Aziz qoʻlini sindirib oldi.")],
      },
      {
        title: "just, already, yet",
        titleEn: "I've just eaten. Have you finished yet?",
        text:
          "Bu uch soʻz Present Perfect ning eng yaqin doʻstlari. [just] — «hozirgina»: I've [just] eaten. [already] — «allaqachon» (kutilganidan oldin): She's [already] finished. Ikkalasi have / has bilan V3 orasida turadi.\n" +
          "[yet] — «hali, allaqachon» — faqat inkor va savolda, gapning oxirida: I haven't finished [yet]. — «Hali tugatmadim». Have you finished [yet]? — «Tugatdingizmi?».",
        table: {
          head: ["Soʻz", "Misol", "Oʻzbekcha"],
          rows: [
            ["just", "I've just had lunch.", "Hozirgina tushlik qildim."],
            ["already", "He's already gone.", "U allaqachon ketdi."],
            ["yet (inkor)", "I haven't read it yet.", "Hali oʻqimadim."],
            ["yet (savol)", "Have you done it yet?", "Qilib boʻldingizmi?"],
          ],
          enCols: [0, 1],
        },
        warn: "✗ I have yet finished. ✗ I haven't finished already. → ✓ I haven't finished [yet].",
      },
    ],
  },

  // ── A2-17 Present Perfect: for / since
  "A2-17": {
    intro: "Oʻtmishda boshlanib, hali davom etayotgan ish: for ten years, since 2015.",
    rules: [
      {
        title: "Hali davom etayapti",
        titleEn: "I've lived here for ten years.",
        text:
          "Oʻzbek tilida «Bu yerda oʻn yildan beri yashayman» deymiz — hozirgi zamon bilan. Ingliz tili esa bunday holatni Present Perfect bilan aytadi, chunki u oʻtmishda boshlangan va hozir ham davom etayotgan ishni bitta koʻprik bilan bogʻlaydi: I['ve lived] here for ten years.\n" +
          "Bu — oʻzbek oʻquvchilarining eng koʻp xatolaridan biri.",
        examples: [ex("I['ve known] Aziz for five years.", "Azizni besh yildan beri taniyman."), ex("She [has worked] here since 2020.", "U bu yerda 2020-yildan beri ishlaydi.")],
        warn: "✗ I live here for ten years. ✗ I am here since Monday. → ✓ I['ve lived] here for ten years. I['ve been] here since Monday.",
      },
      {
        title: "for — davomiylik, since — boshlanish nuqtasi",
        titleEn: "for two years / since 2023",
        text:
          "[for] — qancha vaqtdan beri, yaʼni davomiylik: for two hours, for a week, for ten years. [since] — qachondan beri, yaʼni boshlanish nuqtasi: since Monday, since 2015, since I was a child.",
        table: {
          head: ["for (qancha vaqt)", "since (qachondan beri)"],
          rows: [
            ["for three days", "since Monday"],
            ["for a month", "since May"],
            ["for ten years", "since 2015"],
            ["for a long time", "since I was a child"],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "How long…?",
        titleEn: "How long have you lived here?",
        text:
          "Davomiylik haqidagi savol [How long] bilan boshlanadi va Present Perfect da turadi: [How long have] you [lived] here? — For six years. / Since 2019.",
        warn: "✗ How long do you live here? → ✓ [How long have] you [lived] here?",
      },
    ],
  },

  // ── A2-18 Present Perfect vs Past Simple
  "A2-18": {
    intro: "Qachon? degan savol bor joyda — Past Simple; hayot, hozirgacha — Present Perfect.",
    rules: [
      {
        title: "Qachon? — Past Simple",
        titleEn: "I've been to Rome. I went there in 2019.",
        text:
          "Ikki zamon orasidagi chegara bitta savol bilan aniqlanadi: «Qachon?». Agar aniq oʻtgan vaqt aytilsa yoki nazarda tutilsa (yesterday, last year, in 2019, two days ago, when I was a child) — faqat Past Simple.\n" +
          "Vaqt aytilmagan, gap hayotiy tajriba yoki hozirgi natija haqida boʻlsa — Present Perfect. Koʻpincha suhbat Present Perfect bilan boshlanadi, tafsilotlarga oʻtganda esa Past Simple ga koʻchadi: Have you ever been to Rome? — Yes, I have. I [went] there in 2019.",
        table: {
          head: ["Present Perfect", "Past Simple"],
          rows: [
            ["ever, never, just, already, yet", "yesterday, last week, ago"],
            ["for (hali davom etsa), since", "in 2019, when I was a child"],
            ["I've lost my keys.", "I lost my keys yesterday."],
            ["She's lived here since 2020.", "She lived here for two years (endi yashamaydi)."],
          ],
          enCols: [0, 1],
        },
        warn: "✗ I have seen him yesterday. ✗ When have you arrived? → ✓ I [saw] him yesterday. When [did] you [arrive]?",
      },
      {
        title: "Tugagan va tugamagan vaqt",
        titleEn: "this week / last week",
        text:
          "Vaqt tugagan boʻlsa (last week, yesterday) — Past Simple. Hali tugamagan boʻlsa (today, this week, this year) — Present Perfect ham mumkin: I've drunk three cups of coffee today (kun hali tugamagan). I drank three cups yesterday.",
        examples: [ex("I['ve seen] Aziz three times this week.", "Bu hafta Azizni uch marta koʻrdim."), ex("I [saw] him last week.", "Uni oʻtgan hafta koʻrdim.")],
      },
    ],
  },

  // ── A2-19 What's it like?
  "A2-19": {
    intro: "«U qanday?» — tasvirlab berishni soʻrash: What's it like? What does he look like?",
    rules: [
      {
        title: "What … like? — tasvirlab bering",
        titleEn: "What's your new teacher like?",
        text:
          "Biror odam yoki narsa haqida «qanday?» deb soʻraganda inglizlar [What … like?] deydi: What's your new teacher [like]? — «Yangi oʻqituvchingiz qanday?». What was the weather [like]? — «Ob-havo qanday edi?».\n" +
          "Bu yerdagi like — «yoqtirmoq» feʼli emas, «oʻxshash» degan maʼnodagi predlog. Shuning uchun javobda like takrorlanmaydi: She's very kind.",
        formula: formula("key:What", "is / are / was…", "ega", "key:like?"),
        examples: [ex("[What's] Tashkent [like]? — It's big and green.", "Toshkent qanday shahar? — Katta va yashil."), ex("[What was] the film [like]? — Boring.", "Film qanday edi? — Zerikarli.")],
        warn: "✗ She's like kind. → ✓ She's kind. ✗ How is your teacher like? → ✓ [What]'s your teacher [like]?",
      },
      {
        title: "Uch xil savol, uch xil maʼno",
        titleEn: "What's he like? / What does he look like? / What does he like?",
        text: "Bu uch savol bir-biriga oʻxshaydi, lekin har biri boshqa narsani soʻraydi. Ularni chalkashtirmang.",
        table: {
          head: ["Savol", "Nimani soʻraydi", "Javob"],
          rows: [
            ["What's he like?", "feʼl-atvori, qandayligi", "He's friendly and funny."],
            ["What does he look like?", "tashqi koʻrinishi", "He's tall with dark hair."],
            ["What does he like?", "nimani yoqtiradi", "He likes football."],
            ["How is he?", "sogʻligʻi, kayfiyati", "He's fine, thanks."],
          ],
          enCols: [0, 2],
        },
      },
    ],
  },

  // ── A2-20 Comparatives and superlatives, as … as
  "A2-20": {
    intro: "Solishtirishni chuqurlashtiramiz: much bigger, as tall as, not as old as.",
    rules: [
      {
        title: "Farqni kuchaytirish",
        titleEn: "much bigger, a bit cheaper",
        text:
          "Qiyosiy darajadagi farq katta yoki kichik ekanini aytish mumkin. Katta farq — [much] yoki [a lot]: Tashkent is [much bigger] than my town. Kichik farq — [a bit], [a little]: This bag is [a bit cheaper].",
        examples: [ex("My brother is [much taller] than me.", "Akam mendan ancha baland."), ex("The red car is [a bit more expensive].", "Qizil mashina biroz qimmatroq.")],
        warn: "✗ very bigger → ✓ [much] bigger. very faqat oddiy sifat bilan: very big.",
      },
      {
        title: "Teng: as … as",
        titleEn: "Aziz is as tall as Ali.",
        text:
          "Ikki narsa bir xil boʻlsa, sifat ikki as orasiga olinadi: Aziz is [as tall as] Ali. — «Aziz Ali bilan bir xil balandlikda». Teng emas — [not as … as]: My phone is [not as new as] yours. — «Mening telefonim siznikidek yangi emas».\n" +
          "as … as ichida sifat oddiy shaklda turadi — -er yoki more qoʻshilmaydi.",
        formula: formula("A", "is (not)", "key:as", "sifat", "key:as", "B"),
        examples: [ex("Malika is [as clever as] her sister.", "Malika opasi kabi aqlli."), ex("This film is[n't as good as] the book.", "Bu film kitobdek yaxshi emas.")],
        warn: "✗ as taller as → ✓ [as tall as].",
      },
      {
        title: "Uch daraja bir jadvalda",
        titleEn: "big — bigger — the biggest",
        text: "Sifat darajalarini bir joyga yigʻib, takrorlab oling: oddiy, qiyosiy va orttirma daraja.",
        table: {
          head: ["Sifat", "Qiyosiy (+ than)", "Orttirma (the …)"],
          rows: [
            ["cheap", "cheaper", "the cheapest"],
            ["big", "bigger", "the biggest"],
            ["funny", "funnier", "the funniest"],
            ["interesting", "more interesting", "the most interesting"],
            ["good", "better", "the best"],
            ["bad", "worse", "the worst"],
          ],
          enCols: [0, 1, 2],
        },
      },
    ],
  },

  // ── A2-21 too / enough
  "A2-21": {
    intro: "Haddan ortiq yoki yetarli emas: too big, not big enough.",
    rules: [
      {
        title: "too — haddan ortiq",
        titleEn: "This coffee is too hot.",
        text:
          "[too] + sifat — «haddan ortiq, keragidan ortiq». Bu soʻz doim noqulaylikni, muammoni bildiradi: This coffee is [too hot] — «Qahva juda issiq (ichib boʻlmaydi)». too va very farqi shu: very hot — shunchaki juda issiq, too hot — shu qadar issiqki, ichib boʻlmaydi.\n" +
          "Ot bilan: [too much] (sanalmaydigan) va [too many] (sanaladigan): too much sugar, too many people.",
        examples: [ex("These shoes are [too small] for me.", "Bu tufli menga juda kichik."), ex("There are [too many] cars in the city.", "Shaharda mashina haddan tashqari koʻp.")],
      },
      {
        title: "enough — yetarli",
        titleEn: "big enough, enough money",
        text:
          "[enough] — «yetarli». Uning oʻrni soʻz turiga bogʻliq: sifatdan keyin — big [enough], old [enough]; otdan oldin — [enough] money, [enough] time. Inkorda: The room isn't big enough. — «Xona yetarlicha katta emas».",
        table: {
          head: ["", "Tartib", "Misol"],
          rows: [
            ["sifat bilan", "sifat + enough", "He isn't old enough."],
            ["ot bilan", "enough + ot", "We haven't got enough chairs."],
          ],
          enCols: [1, 2],
        },
        warn: "✗ enough big, ✗ money enough → ✓ big [enough], [enough] money.",
      },
      {
        title: "for va to bilan",
        titleEn: "too cold to swim, big enough for us",
        text:
          "Kimga yoki nima uchun ekanini qoʻshish mumkin: for + odam, to + feʼl. It's [too cold to] swim. — «Suzish uchun juda sovuq». The car is [big enough for] six people.",
      },
    ],
  },

  // ── A2-22 Adjectives and adverbs
  "A2-22": {
    intro: "Sifat — otni, ravish — feʼlni tasvirlaydi: a slow driver — he drives slowly.",
    rules: [
      {
        title: "Kim qanday? — Qanday qiladi?",
        titleEn: "a careful driver — he drives carefully",
        text:
          "Sifat otni tasvirlaydi: a [careful] driver — «ehtiyotkor haydovchi». Ravish esa harakatni, yaʼni feʼlni tasvirlaydi: He drives [carefully] — «U ehtiyotkorlik bilan haydaydi».\n" +
          "Oʻzbek tilida ravishni koʻpincha «-cha», «-ib», «bilan» bildiradi: tez-tez, ehtiyotkorlik bilan. Ingliz tilida esa koʻpincha sifatga [-ly] qoʻshiladi: quick — quickly, slow — slowly, careful — carefully.",
        formula: formula("feʼl", "key:sifat + ly"),
        examples: [ex("She speaks English [well].", "U inglizcha yaxshi gapiradi."), ex("Please drive [slowly].", "Iltimos, sekin haydang."), ex("He opened the door [quietly].", "U eshikni sekingina ochdi.")],
        warn: "✗ He drives careful. ✗ She sings beautiful. → ✓ He drives [carefully]. She sings [beautifully].",
      },
      {
        title: "Imlo va notoʻgʻrilar",
        titleEn: "easy — easily, good — well, fast — fast",
        text:
          "-y bilan tugagan sifatda y → -ily: easy — easily, happy — happily. Ayrim ravishlar oʻz yoʻlidan yuradi: good — [well]. Baʼzilari esa sifat bilan bir xil: fast — fast, hard — hard, early — early, late — late.",
        table: {
          head: ["Sifat", "Ravish", "Misol"],
          rows: [
            ["quick", "quickly", "He walks quickly."],
            ["easy", "easily", "She won easily."],
            ["good", "well", "You play well."],
            ["fast", "fast", "He runs fast."],
            ["hard", "hard", "They work hard."],
            ["early / late", "early / late", "I got up early."],
          ],
          enCols: [0, 1, 2],
        },
        warn: "✗ He plays good. ✗ She runs fastly. → ✓ He plays [well]. She runs [fast].",
      },
      {
        title: "Ravishning oʻrni",
        titleEn: "She speaks English well.",
        text:
          "Tarz ravishi odatda feʼldan keyin yoki toʻldiruvchidan keyin turadi — feʼl va toʻldiruvchi orasiga kirmaydi: She speaks English [well]. — «She speaks well English» emas.",
        warn: "✗ He speaks very well English. → ✓ He speaks English very [well].",
      },
    ],
  },

  // ── A2-23 -ed / -ing adjectives
  "A2-23": {
    intro: "bored va boring: biri — his-tuygʻu, ikkinchisi — uni uygʻotgan narsa.",
    rules: [
      {
        title: "-ed — men his qilaman, -ing — u sabab boʻladi",
        titleEn: "I'm bored. The film is boring.",
        text:
          "Bu juft sifatlar bir xil ildizdan oʻsadi, lekin ikki tomonga qaraydi. [-ed] — odamning his-tuygʻusi: I'm [bored] — «Zerikdim». [-ing] — shu tuygʻuni uygʻotayotgan narsa yoki odam: The film is [boring] — «Film zerikarli».\n" +
          "Qoida oddiy: odam haqida «qanday his qilyapti?» — -ed; narsa haqida «qanday taassurot qoldiradi?» — -ing.",
        table: {
          head: ["His (-ed)", "Sabab (-ing)", "Oʻzbekcha"],
          rows: [
            ["bored", "boring", "zerikkan — zerikarli"],
            ["interested", "interesting", "qiziqqan — qiziqarli"],
            ["tired", "tiring", "charchagan — charchatadigan"],
            ["excited", "exciting", "hayajonlangan — hayajonli"],
            ["surprised", "surprising", "hayron — hayratlanarli"],
            ["frightened", "frightening", "qoʻrqqan — qoʻrqinchli"],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "Kulgili xato",
        titleEn: "I'm boring ≠ I'm bored",
        text:
          "Bu farqni bilmaslik kulgili vaziyatga olib keladi: I'm [boring] degani «Men zerikarli odamman» boʻlib chiqadi. Siz esa «Zerikdim» demoqchi edingiz — I'm [bored].",
        examples: [ex("I'm [interested] in history.", "Men tarixga qiziqaman."), ex("The lesson was [interesting].", "Dars qiziqarli edi."), ex("I was [tired] after a [tiring] day.", "Charchatadigan kundan keyin charchagan edim.")],
        warn: "✗ I'm interesting in music. → ✓ I'm [interested] in music.",
      },
    ],
  },
};
