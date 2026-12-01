import { ex, formula } from "../../build.ts";
import type { LessonRule } from "../../types.ts";

/** A station that has its rules but no examples or test yet (A2, 2026-12-01). */
export interface RulesOnly {
  intro: string;
  rules: LessonRule[];
}

/**
 * Rules of A2 stations 01–10, written on 2026-12-01 from the coursebooks in `ingliz tili/` (Headway Elementary and
 * Pre-Intermediate grammar reference, Essential Grammar in Use, Grammar Practice for Elementary Students, Round-Up 3).
 * Book text is not copied. Examples use only the grammar of A1 and of the A2 stations up to this one.
 */
export const a2Rules1: Record<string, RulesOnly> = {
  // ── A2-01 Present Simple vs Present Continuous
  "A2-01": {
    intro: "Ikki hozirgi zamon: biri — hayotimizning doimiy manzarasi, ikkinchisi — shu lahzaning surati.",
    rules: [
      {
        title: "Doimiy manzara va shu lahza",
        titleEn: "I work in a bank. I'm working at home today.",
        text:
          "Present Simple hayotimizning odatiy, uzoq vaqt oʻzgarmaydigan tomonini aytadi: qayerda yashaymiz, nima ish qilamiz, nimani yoqtiramiz. Present Continuous esa hozir, shu daqiqada yoki shu kunlarda davom etayotgan, vaqtinchalik ishni koʻrsatadi.\n" +
          "Oʻzbek tilida ham bu farq bor: «Men bankda ishlayman» (doimiy) va «Bugun uyda ishlayapman» (vaqtinchalik). Ingliz tilida: I [work] in a bank. — I['m working] at home today.",
        table: {
          head: ["Present Simple", "Present Continuous"],
          rows: [
            ["I work in a bank.", "I'm working at home today."],
            ["She speaks three languages.", "She's speaking English now."],
            ["We usually walk to school.", "We're taking a bus this week."],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "Vaqt soʻzlari yoʻl koʻrsatadi",
        titleEn: "every day ↔ now",
        text:
          "Qaysi zamonni tanlashni koʻpincha gapdagi vaqt soʻzi aytib turadi. Present Simple ning hamrohlari: every day, usually, often, sometimes, never, on Mondays. Present Continuous ning hamrohlari: now, at the moment, today, this week, Look!, Listen!",
        examples: [ex("He [usually drinks] tea, but today he [is drinking] coffee.", "U odatda choy ichadi, lekin bugun qahva ichyapti."), ex("Listen! Somebody [is singing].", "Quloq soling! Kimdir kuylayapti.")],
      },
      {
        title: "Holat feʼllari -ing olmaydi",
        titleEn: "I know. — not I'm knowing.",
        text:
          "Ayrim feʼllar harakatni emas, holatni — fikr, his-tuygʻu, egalikni bildiradi: know, like, love, hate, want, need, understand, believe, have (egalik maʼnosida). Holat «davom etib turmaydi», u shunchaki bor. Shuning uchun bu feʼllar odatda shu daqiqa haqida gapirganda ham Present Simple da qoladi.\n" +
          "Oʻzbek tilida «Tushunyapman» deymiz, lekin inglizchada — I [understand].",
        examples: [ex("I [understand] you now.", "Hozir sizni tushunyapman."), ex("She [wants] a new phone.", "U yangi telefon xohlayapti."), ex("Do you [know] the answer?", "Javobni bilasizmi?")],
        warn: "✗ I'm knowing. ✗ I'm wanting a tea. ✗ I'm understanding. → ✓ I [know]. I [want] a tea. I [understand].",
      },
    ],
  },

  // ── A2-02 Questions: subject / object, whose
  "A2-02": {
    intro: "Savollar haqida ikki yangi sir: «Kim?» egani soʻraganda do kerak emas, «Kimning?» esa whose bilan.",
    rules: [
      {
        title: "Kim? Ega haqida savol",
        titleEn: "Who lives here?",
        text:
          "Odatda savolga do / does / did qoʻshiladi: Who do you love? — «Siz kimni yaxshi koʻrasiz?». Bu yerda who — harakat yoʻnalgan kishi. Ammo who yoki what gapning egasini, yaʼni harakatni bajaruvchini soʻrasa, savol oddiy gap tartibida qoladi va do kerak boʻlmaydi: [Who lives] here? — «Bu yerda kim yashaydi?».\n" +
          "Bir juft gapni solishtiring: Ali loves Malika. Who loves Malika? — Ali (ega haqida savol). Who does Ali love? — Malika (toʻldiruvchi haqida savol).",
        table: {
          head: ["Nimani soʻrayapmiz", "Savol", "Javob"],
          rows: [
            ["Ega (kim?)", "Who called you?", "Aziz called me."],
            ["Toʻldiruvchi (kimni?)", "Who did you call?", "I called Aziz."],
            ["Ega (nima?)", "What happened?", "My phone broke."],
          ],
          enCols: [1, 2],
        },
        warn: "✗ Who did call you? → ✓ [Who called] you? (ega haqida savolda did yoʻq)",
      },
      {
        title: "Kimning? — whose",
        titleEn: "Whose bag is this?",
        text:
          "Egasini soʻrash uchun [whose] — «kimning» ishlatiladi. U koʻpincha ot bilan birga keladi: [Whose] bag is this? Javob: It's mine. / It's Malika's.\n" +
          "Eʼtibor bering: whose va who's bir xil eshitiladi, lekin maʼnosi boshqa. Who's = who is: [Who's] that man? — «Anavi odam kim?».",
        examples: [ex("[Whose] phone is this? — It's Aziz's.", "Bu kimning telefoni? — Azizniki."), ex("[Whose] are these keys? — They're mine.", "Bu kalitlar kimniki? — Meniki."), ex("[Who's] that girl? — She's my sister.", "Anavi qiz kim? — Mening singlim.")],
        warn: "✗ Who's bag is this? → ✓ [Whose] bag is this?",
      },
      {
        title: "Savol soʻzi + ot yoki sifat",
        titleEn: "What colour? Which bus? How far?",
        text:
          "What, which va how koʻpincha yolgʻiz emas, sherigi bilan keladi. What + ot: [What colour] is it? [What time] is it? Which — tanlov cheklangan boʻlsa: [Which] bus goes to the centre? How + sifat: [How far] is it? [How long] is the film? [How often] do you swim?",
        examples: [ex("[What kind of] music do you like?", "Qanday musiqani yoqtirasiz?"), ex("[Which] bag is yours, the black or the red?", "Qaysi sumka sizniki, qorami yoki qizil?"), ex("[How often] do you go to the gym?", "Sport zaliga qanchalik tez-tez borasiz?")],
      },
    ],
  },

  // ── A2-03 Past Continuous
  "A2-03": {
    intro: "Oʻtmishdagi bir lahzani toʻxtatib qarash: oʻsha payt nima davom etayotgan edi?",
    rules: [
      {
        title: "Oʻtmishdagi lahzaning surati",
        titleEn: "At eight o'clock I was watching TV.",
        text:
          "Present Continuous hozirgi lahzani suratga olsa, Past Continuous oʻtmishdagi bir lahzani suratga oladi: kecha soat sakkizda nima qilayotgan edingiz? Oʻzbek tilida bu «-ayotgan edi» shakli: «Televizor koʻrayotgan edim» — I [was watching] TV.\n" +
          "Yasalishi tanish: was / were + feʼl-ing.",
        formula: formula("Ega", "key:was / were", "key:feʼl + ing"),
        examples: [ex("At eight o'clock I [was watching] TV.", "Soat sakkizda televizor koʻrayotgan edim."), ex("They [were playing] football at five.", "Soat beshda ular futbol oʻynayotgan edi."), ex("It [was raining] all morning.", "Ertalab bilan yomgʻir yogʻayotgan edi.")],
      },
      {
        title: "Inkor va savol",
        titleEn: "I wasn't sleeping. What were you doing?",
        text:
          "Yordamchi — was / were, shuning uchun did kerak emas: I [wasn't] sleeping. [Were] you working? — Yes, I was. / No, I wasn't. Savol soʻzi bilan: [What were] you doing at nine?",
        table: {
          head: ["Ega", "Tasdiq", "Inkor"],
          rows: [
            ["I / he / she / it", "was working", "wasn't working"],
            ["you / we / they", "were working", "weren't working"],
          ],
          enCols: [0, 1, 2],
        },
      },
      {
        title: "Manzara chizish",
        titleEn: "The sun was shining…",
        text:
          "Hikoya boshida Past Continuous fonni, sahnani chizadi: The sun [was shining] and the birds [were singing]. Voqealar esa bu fonda Past Simple bilan sodir boʻladi — buni keyingi bekatda koʻramiz.",
        tip: "Holat feʼllari (know, like, want) bu zamonda ham -ing olmaydi: I knew him. — «I was knowing» emas.",
      },
    ],
  },

  // ── A2-04 Past Simple vs Past Continuous
  "A2-04": {
    intro: "Uzun harakat va uni boʻlgan qisqa voqea: when va while.",
    rules: [
      {
        title: "Uzun fon va qisqa voqea",
        titleEn: "I was having a shower when the phone rang.",
        text:
          "Ikki oʻtgan zamon bir gapda uchrashganda vazifalarni boʻlib oladi. Past Continuous — uzun, davom etayotgan harakat, yaʼni fon. Past Simple — shu fonni kesib oʻtgan qisqa voqea.\n" +
          "I [was having] a shower when the phone [rang]. — «Dush qabul qilayotgan edim, telefon jiringlab qoldi». Dush — uzun chiziq, qoʻngʻiroq — uni kesgan nuqta.",
        formula: formula("key:Past Continuous", "when", "key:Past Simple"),
        examples: [ex("I [was walking] home when I [saw] Aziz.", "Uyga ketayotgan edim, Azizni koʻrib qoldim."), ex("We [were having] dinner when they [came].", "Kechki ovqat qilayotgan edik, ular kelishdi.")],
      },
      {
        title: "when va while",
        titleEn: "when + short, while + long",
        text:
          "[when] — «…ganda», odatda qisqa voqea bilan: when the phone rang. [while] — «…ayotgan paytda», uzun harakat bilan: [while] I was cooking.\n" +
          "Ergash gap gap boshida tursa, undan keyin vergul qoʻyiladi: While I was cooking, Malika called.",
        examples: [ex("[While] I was cooking, Malika called.", "Ovqat pishirayotganimda Malika qoʻngʻiroq qildi."), ex("He fell [when] he was running.", "U yugurayotganda yiqildi.")],
      },
      {
        title: "Ketma-ket voqealar — Past Simple",
        titleEn: "I got up, had a shower and went out.",
        text:
          "Agar voqealar birin-ketin sodir boʻlgan boʻlsa, hammasi Past Simple da turadi — xuddi film kadrlari kabi: I [got up], [had] a shower and [went] out.\n" +
          "Ikkala harakat bir vaqtda uzoq davom etgan boʻlsa — ikkalasi ham Past Continuous: While I [was reading], my brother [was sleeping].",
        warn: "✗ When I was arriving, they were leaving. (qisqa voqea uchun) → ✓ When I [arrived], they [were leaving].",
      },
    ],
  },

  // ── A2-05 Sequencing words
  "A2-05": {
    intro: "Hikoyani bosqichma-bosqich aytish: first, then, after that, finally.",
    rules: [
      {
        title: "Hikoyaning zinapoyalari",
        titleEn: "First… then… after that… finally",
        text:
          "Biror voqeani yoki ish tartibini aytayotganda tinglovchini qoʻlidan ushlab, bosqichma-bosqich olib boramiz. Ingliz tilida bu zinapoyani toʻrt soʻz quradi: [First] — «avval», [Then] / [Next] — «keyin», [After that] — «undan soʻng», [Finally] — «oxirida».\n" +
          "Bu soʻzlar odatda gap boshida turadi, after that va finally dan keyin koʻpincha vergul qoʻyiladi.",
        table: {
          head: ["Bosqich", "Soʻz", "Misol"],
          rows: [
            ["1", "First", "First, I got up at seven."],
            ["2", "Then / Next", "Then I had breakfast."],
            ["3", "After that", "After that, I went to work."],
            ["4", "Finally", "Finally, I came home at six."],
          ],
          enCols: [1, 2],
        },
      },
      {
        title: "Retsept va yoʻriqnomada",
        titleEn: "First, wash the rice.",
        text:
          "Xuddi shu soʻzlar buyruq gaplar bilan ham ishlaydi — retseptda, yoʻriqnomada: [First], wash the rice. [Then] cut the carrots. [After that], put the meat in the pot. [Finally], cook it for an hour.",
        tip: "finally — «nihoyat, oxirida». at last esa «uzoq kutgandan keyin, nihoyat» degan hayajonli maʼno beradi.",
      },
    ],
  },

  // ── A2-06 a few / a little
  "A2-06": {
    intro: "«Bir oz» ham ikki xil: sanaladigan narsa uchun a few, sanalmaydigan uchun a little.",
    rules: [
      {
        title: "a few va a little",
        titleEn: "a few apples, a little milk",
        text:
          "many va much juftligi «koʻp»ni ikkiga boʻlgani kabi, «oz» ham ikkiga boʻlinadi. [a few] — «bir nechta», sanaladigan koʻplikdagi otlar bilan: a few apples, a few days. [a little] — «bir oz», sanalmaydigan otlar bilan: a little milk, a little time.",
        table: {
          head: ["Sanaladigan", "Sanalmaydigan"],
          rows: [
            ["a few books", "a little water"],
            ["a few friends", "a little money"],
            ["a few minutes", "a little time"],
          ],
          enCols: [0, 1],
        },
        examples: [ex("I have got [a few] friends in Tashkent.", "Toshkentda bir nechta doʻstim bor."), ex("Can I have [a little] sugar, please?", "Biroz shakar bera olasizmi?")],
      },
      {
        title: "a bilan va a siz — ikki xil kayfiyat",
        titleEn: "a few friends ≠ few friends",
        text:
          "Kichkina a soʻzi butun maʼnoni oʻzgartiradi. [a few] / [a little] — ijobiy: «oz boʻlsa ham bor, yetarli». [few] / [little] — salbiy: «deyarli yoʻq, yetmaydi».\n" +
          "I've got a few friends — «Bir nechta doʻstim bor» (yolgʻiz emasman). I've got few friends — «Doʻstim deyarli yoʻq» (yolgʻizman).",
        examples: [ex("There is [a little] time. Let's have a tea.", "Bir oz vaqt bor. Choy ichaylik."), ex("There is [little] time. Hurry!", "Vaqt deyarli yoʻq. Shoshiling!")],
      },
      {
        title: "Miqdor soʻzlari bir joyda",
        titleEn: "many, much, a lot of, a few, a little",
        text: "Miqdorni bildiruvchi soʻzlarni bitta jadvalga yigʻib qoʻying — ular ot turiga qarab tanlanadi.",
        table: {
          head: ["Maʼno", "Sanaladigan (books)", "Sanalmaydigan (water)"],
          rows: [
            ["koʻp", "many / a lot of", "much / a lot of"],
            ["bir oz, bir nechta", "a few", "a little"],
            ["deyarli yoʻq", "few", "little"],
            ["Qancha? Nechta?", "How many?", "How much?"],
          ],
          enCols: [1, 2],
        },
      },
    ],
  },

  // ── A2-07 something / anyone / nobody
  "A2-07": {
    intro: "Kimdir, nimadir, qayerdadir — some, any, no va every dan yasalgan soʻzlar.",
    rules: [
      {
        title: "Toʻrt qism — toʻrt maʼno",
        titleEn: "some-, any-, no-, every-",
        text:
          "Bu soʻzlar ikki qismdan quriladi. Birinchi qism — some, any, no, every; ikkinchi qism — -one / -body (odam), -thing (narsa), -where (joy). Natijada lugʻatda butun bir oila paydo boʻladi.\n" +
          "-one va -body bir xil maʼnoni beradi: someone = somebody — «kimdir».",
        table: {
          head: ["", "odam", "narsa", "joy"],
          rows: [
            ["some-", "someone / somebody", "something", "somewhere"],
            ["any-", "anyone / anybody", "anything", "anywhere"],
            ["no-", "no one / nobody", "nothing", "nowhere"],
            ["every-", "everyone / everybody", "everything", "everywhere"],
          ],
          enCols: [1, 2, 3],
        },
      },
      {
        title: "some va any qoidasi bu yerda ham",
        titleEn: "I saw something. I didn't see anything.",
        text:
          "some va any haqidagi qoida bu soʻzlarga ham meros boʻlib oʻtgan. Tasdiq gapda — some-: I saw [something]. Inkor va savolda — any-: I didn't see [anything]. Is there [anybody] here?\n" +
          "Taklifda esa yana some-: Would you like [something] to eat?",
        examples: [ex("[Somebody] is at the door.", "Eshik oldida kimdir bor."), ex("Did you go [anywhere] at the weekend?", "Dam olish kunlari biror joyga bordingizmi?"), ex("I'm hungry. I want [something] to eat.", "Qornim och. Biror narsa yegim kelyapti.")],
      },
      {
        title: "no- oʻzi inkor",
        titleEn: "Nobody came. I saw nothing.",
        text:
          "Oʻzbek tilida «Hech kim kelmadi» — ikki inkor bor: «hech» va «-ma». Ingliz tilida nobody, nothing, nowhere ning oʻzi inkor, feʼl tasdiq shaklda qoladi: [Nobody] came. Yoki: I didn't see [anybody] — bu ham toʻgʻri, lekin ikkalasi birga emas.\n" +
          "everyone / everything birlik hisoblanadi: [Everybody] is here. Everything is fine.",
        warn: "✗ Nobody didn't come. ✗ I didn't see nothing. ✗ Everybody are here. → ✓ [Nobody] came. I didn't see [anything]. [Everybody] is here.",
      },
    ],
  },

  // ── A2-08 Articles review
  "A2-08": {
    intro: "a, the yoki hech narsa — artikllarni bir joyga yigʻamiz.",
    rules: [
      {
        title: "Birinchi marta — a, tanish — the",
        titleEn: "a shop… the shop",
        text:
          "Artikllarning asosiy mantigʻi bitta savolga borib taqaladi: tinglovchi qaysi narsa haqida gapirayotganimizni biladimi? Bilmasa — a / an: There's [a] new shop in our street. Biladi — the: [The] shop sells good bread.\n" +
          "Kasb va «qanday narsa» ekanini aytishda ham a: She's [an] architect. It's [a] nice city.",
        examples: [ex("I bought [a] jacket and [a] shirt. [The] jacket was cheap.", "Kurtka va koʻylak oldim. Kurtka arzon edi."), ex("Can you close [the] door, please?", "Eshikni yopib qoʻya olasizmi?")],
      },
      {
        title: "the qachon kerak?",
        titleEn: "the sun, the station, the best",
        text:
          "the — aniqlik belgisi. U yagona narsalar oldida (the sun, the world), hamma biladigan joylar oldida (the station, the city centre, the post office), orttirma daraja bilan (the best, the tallest), musiqa asboblari bilan (play the piano), shuningdek dengiz, daryo, mehmonxona va muzey nomlari oldida keladi: the Amudarya, the Hilton.",
        examples: [ex("Where is [the] station?", "Vokzal qayerda?"), ex("She plays [the] piano.", "U pianino chaladi."), ex("It is [the] best café in [the] city.", "Bu shahardagi eng yaxshi kafe.")],
      },
      {
        title: "Artiklsiz",
        titleEn: "I like music. at home, by bus",
        text:
          "Umuman, hammasi haqida gapirganda artikl qoʻyilmaydi: I like [music]. [Apples] are good for you. Shuningdek: ismlar, shahar va mamlakatlar (Tashkent, Japan), tillar va fanlar (English, maths), ovqatlar (breakfast, lunch), sport (football).\n" +
          "Ayrim tayyor iboralarni yaxlit eslab qoling: at home, at work, at school, go to bed, go home, by bus, by car, on foot, next week, last year.",
        warn: "✗ I like the music. (umuman) ✗ I go to the home. ✗ by the bus → ✓ I like [music]. I go [home]. [by bus]",
        tip: "the music — aniq bir musiqa: «I like the music in this film» — bu filmdagi musiqani yoqtiraman.",
      },
    ],
  },

  // ── A2-09 Verb + to-infinitive
  "A2-09": {
    intro: "Ikki feʼl yonma-yon: ikkinchisi koʻpincha to bilan keladi — want to go, hope to see.",
    rules: [
      {
        title: "Feʼl + to + feʼl",
        titleEn: "I want to buy a car.",
        text:
          "Ikkita feʼl ketma-ket kelganda ingliz tili ularni koʻprik bilan ulaydi. Koʻp feʼllardan keyin bu koʻprik — [to]: I want [to buy] a car. Oʻzbek tilida bu «-moqchi», «-ishni», «-gani» qoʻshimchalariga mos keladi: «Mashina olmoqchiman».\n" +
          "to dan keyin feʼl doim sodda shaklda keladi: to buy, to go — «to bought», «to goes» emas.",
        formula: formula("Ega", "want / hope / decide…", "key:to", "feʼl"),
        examples: [ex("I [want to] learn English.", "Ingliz tilini oʻrganmoqchiman."), ex("We [decided to] stay at home.", "Uyda qolishga qaror qildik."), ex("She [hopes to] see you soon.", "U sizni tez orada koʻrishga umid qiladi.")],
      },
      {
        title: "Qaysi feʼllar to bilan?",
        titleEn: "want, need, hope, decide, plan…",
        text: "Bu feʼllarning koʻpchiligi istak, reja yoki qaror haqida — ular kelajakka qaragan. Shuning uchun ortidan «nima qilish kerak?» degan to-shakli keladi.",
        table: {
          head: ["Feʼl", "Misol", "Oʻzbekcha"],
          rows: [
            ["want to", "I want to go home.", "uyga ketgim keladi"],
            ["need to", "You need to sleep.", "uxlashingiz kerak"],
            ["hope to", "I hope to win.", "yutishga umid qilaman"],
            ["decide to", "He decided to leave.", "ketishga qaror qildi"],
            ["plan to", "We plan to travel.", "sayohat qilishni rejalashtiryapmiz"],
            ["learn to", "She learnt to swim.", "suzishni oʻrgandi"],
            ["try to", "Try to sleep.", "uxlashga harakat qiling"],
            ["forget to", "I forgot to call.", "qoʻngʻiroq qilishni unutdim"],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "would like to — muloyim istak",
        titleEn: "I'd like to go.",
        text:
          "would like ortidan ham to keladi: I['d like to] see the menu. Would you [like to] come with us? Bu — hozirgi, aniq bir istak. like + -ing esa umumiy yoqtirish: I like swimming ≠ I'd like to swim (now).",
        examples: [ex("I['d like to] visit Samarkand.", "Samarqandga borishni istardim."), ex("[Would you like to] dance?", "Raqsga tushishni istaysizmi?")],
        warn: "✗ I want go. ✗ I'd like going now. → ✓ I want [to go]. I'd like [to go] now.",
      },
    ],
  },

  // ── A2-10 Verb + -ing
  "A2-10": {
    intro: "Ayrim feʼllardan keyin ikkinchi feʼl to emas, -ing oladi: enjoy cooking, finish working.",
    rules: [
      {
        title: "Feʼl + -ing",
        titleEn: "I enjoy cooking.",
        text:
          "A1 da like, love, hate dan keyin -ing kelishini oʻrgandik. Bu oila kattaroq: enjoy (zavqlanmoq), finish (tugatmoq), stop (toʻxtatmoq), don't mind (qarshi emasman), spend time (vaqt oʻtkazmoq) ham ortidan -ing talab qiladi.\n" +
          "Bu feʼllar koʻpincha allaqachon boʻlayotgan yoki odat boʻlgan ish haqida — oʻzbekchadagi «-ish» shakliga yaqin: «Ovqat pishirishdan zavqlanaman» — I enjoy [cooking].",
        formula: formula("Ega", "enjoy / finish / stop…", "key:feʼl + ing"),
        table: {
          head: ["Feʼl", "Misol", "Oʻzbekcha"],
          rows: [
            ["enjoy", "I enjoy reading.", "oʻqishdan zavqlanaman"],
            ["finish", "She finished cooking.", "ovqat pishirishni tugatdi"],
            ["stop", "Stop talking!", "gapirishni bas qiling"],
            ["don't mind", "I don't mind waiting.", "kutishga qarshi emasman"],
            ["spend time", "We spend time playing.", "oʻynab vaqt oʻtkazamiz"],
          ],
          enCols: [0, 1],
        },
        warn: "✗ I enjoy to cook. ✗ She finished to read. → ✓ I enjoy [cooking]. She finished [reading].",
      },
      {
        title: "-ing yoki to? Qisqa xarita",
        titleEn: "want to go / enjoy going",
        text:
          "Qaysi feʼldan keyin nima kelishini yodlash kerak, lekin bitta yordamchi oʻy bor: to-shakli koʻpincha kelajakka, rejaga qaraydi (want, hope, decide, plan), -ing esa jarayonning oʻziga, tajribaga qaraydi (enjoy, finish, stop).\n" +
          "like, love, hate, start, begin dan keyin ikkalasi ham boʻladi: It started [raining] / It started [to rain].",
        table: {
          head: ["+ to", "+ -ing", "ikkalasi ham"],
          rows: [
            ["want, need, hope", "enjoy, finish", "like, love, hate"],
            ["decide, plan, learn", "stop, don't mind", "start, begin"],
          ],
          enCols: [0, 1, 2],
        },
      },
      {
        title: "Predlogdan keyin — -ing",
        titleEn: "good at swimming, thank you for helping",
        text:
          "Predlogdan (at, for, of, about, before, after) keyin feʼl doim -ing shaklida keladi: She's good at [swimming]. Thank you for [helping] me. I'm thinking of [buying] a car.",
        warn: "✗ Thank you for help me. ✗ before to go → ✓ Thank you for [helping] me. before [going].",
      },
    ],
  },
};
