import { ex, fix, formula, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";

/** A1 stations 26–30 (group 6). Before them: to be, nouns, possessives, there is, have got, can, Present Simple (all forms), and / but / or. */
export const g6: Record<string, StationLesson> = {
  // ── A1-26 Because and so
  "A1-26": lesson({
    intro: "because — chunki (sabab), so — shuning uchun (natija).",
    rules: [
      {
        title: "because — sabab",
        titleEn: "I'm tired because I work a lot.",
        text: "Nega? degan savolga javob: I am tired [because] I work a lot. because dan keyin sabab keladi.",
        formula: formula("natija", "key:because", "sabab"),
      },
      {
        title: "so — natija",
        titleEn: "I work a lot, so I'm tired.",
        text: "Shuning uchun: I work a lot, [so] I am tired. so dan keyin natija keladi, oldidan vergul.",
        formula: formula("sabab", "key:, so", "natija"),
      },
      {
        title: "Ikkalasi birga emas",
        titleEn: "because… so ✗",
        text: "Oʻzbekchada «chunki … shuning uchun» birga aytilishi mumkin, inglizchada bittasini tanlang.",
        warn: "✗ Because I am tired, so I sleep. → ✓ I am tired, [so] I sleep. / I sleep [because] I am tired.",
      },
    ],
    examples: [
      group("because", "because", [ex("I don't drink coffee [because] I don't like it.", "Qahva ichmayman, chunki yoqtirmayman."), ex("She is happy [because] it is her birthday.", "U xursand, chunki bugun uning tugʻilgan kuni.")]),
      group("so", "so", [ex("It is cold, [so] I wear a coat.", "Sovuq, shuning uchun palto kiyaman."), ex("I am hungry, [so] I eat an apple.", "Ochman, shuning uchun olma yeyman.")]),
    ],
    quiz: [
      q("I drink a lot of water ___ it is very hot.", "Koʻp suv ichaman, chunki juda issiq.", ["so", "because", "but"], 1, "Sabab: because."),
      q("It's cold, ___ I wear a coat.", "Sovuq, shuning uchun palto kiyaman.", ["so", "because", "or"], 0, "Natija: so."),
      q("She is tired ___ she works a lot.", "U charchagan, chunki koʻp ishlaydi.", ["so", "because", "and"], 1, "Sabab: because."),
      q("He lives near the school, ___ he walks there.", "U maktab yaqinida yashaydi, shuning uchun u yerga piyoda boradi.", ["because", "so", "or"], 1, "Natija: so."),
      q("Qaysi gap toʻgʻri?", "Charchadim, shuning uchun uxlayman.", ["Because I am tired, so I sleep.", "I am tired, so I sleep.", "I am tired because so I sleep."], 1, "Bitta bogʻlovchi."),
      q("I like this cafe ___ the tea is good.", "Bu kafeni yoqtiraman, chunki choyi yaxshi.", ["because", "so", "but"], 0, "Sabab: because."),
      q("It's late, ___ let's go home.", "Kech boʻldi, shuning uchun uyga ketaylik.", ["because", "so", "or"], 1, "Natija: so."),
      q("Qaysi gapda xato bor?", undefined, ["I am happy because I have a new phone.", "It rains, so I take an umbrella.", "Because I am ill, so I stay at home."], 2, "because va so birga emas."),
    ],
    practice: {
      translate: [tr("Charchadim, chunki koʻp ishlayman.", "I am tired because I work a lot.", "I'm tired because I work a lot."), tr("Sovuq, shuning uchun palto kiyaman.", "It is cold, so I wear a coat.", "It's cold, so I wear a coat."), tr("Qahva ichmayman, chunki yoqtirmayman.", "I don't drink coffee because I don't like it."), tr("Ochman, shuning uchun olma yeyman.", "I am hungry, so I eat an apple.")],
      fix: [
        fix("Because I am tired, so I sleep.", "I am tired, so I sleep.", "because va so birga emas."),
        fix("I am happy so I have a new phone. (sabab)", "I am happy because I have a new phone.", "Sabab: because."),
        fix("It is cold because I wear a coat. (natija)", "It is cold, so I wear a coat.", "Natija: so."),
        fix("I sleep so I am tired. (sabab)", "I sleep because I am tired.", "Sabab: because."),
      ],
      order: [order("I am tired because I work a lot."), order("It is cold, so I wear a coat."), order("She is happy because it is her birthday.")],
      speaking: [
        speak("Why do you learn English?", "Nega ingliz tilini oʻrganasiz?", "I learn English because I need it for work."),
        speak("It is cold today. What do you do?", "Bugun sovuq. Nima qilasiz?", "It is cold, so I wear a warm coat."),
        speak("Why do you like your city?", "Shahringizni nega yoqtirasiz?", "I like my city because it is beautiful."),
      ],
    },
  }),

  // ── A1-27 Prepositions of time
  "A1-27": lesson({
    intro: "at — soat, on — kun, in — oy, yil, fasl. Oʻzbekchada hammasi «-da».",
    rules: [
      {
        title: "at — soat",
        titleEn: "at 7 o'clock",
        text: "Aniq vaqt: [at] seven o'clock, [at] noon, [at] night, [at] the weekend.",
      },
      {
        title: "on — kun va sana",
        titleEn: "on Monday, on 5 May",
        text: "Hafta kunlari va sanalar: [on] Monday, [on] Sunday, [on] 5 May, [on] my birthday.",
        warn: "✗ in Monday → ✓ [on] Monday.",
        tip: "next, last, every, this va today, tomorrow, yesterday bilan predlog qoʻyilmaydi: ✗ on next Monday → ✓ [next Monday].",
      },
      {
        title: "in — oy, yil, fasl, kun qismi",
        titleEn: "in June, in 2025, in winter, in the morning",
        text: "[in] June, [in] 2025, [in] winter, [in] the morning, [in] the evening.",
        table: {
          head: ["at", "on", "in"],
          rows: [
            ["at 7 o'clock", "on Monday", "in June"],
            ["at night", "on 5 May", "in 2025"],
            ["at the weekend", "on my birthday", "in the morning"],
          ],
          enCols: [0, 1, 2],
        },
      },
    ],
    examples: [
      group("at", "at", [ex("The lesson starts [at] nine.", "Dars toʻqqizda boshlanadi."), ex("I sleep [at] eleven.", "Oʻn birda uxlayman.")]),
      group("on", "on", [ex("I play football [on] Sunday.", "Yakshanba kuni futbol oʻynayman."), ex("My birthday is [on] 3 March.", "Tugʻilgan kunim 3-martda.")]),
      group("in", "in", [ex("It is hot [in] July.", "Iyulda issiq."), ex("I drink tea [in] the morning.", "Ertalab choy ichaman."), ex("It snows [in] winter.", "Qishda qor yogʻadi.")]),
    ],
    quiz: [
      q("The lesson starts ___ 9 o'clock.", "Dars soat toʻqqizda boshlanadi.", ["in", "on", "at"], 2, "Soat: at."),
      q("I play football ___ Sunday.", "Yakshanba kuni futbol oʻynayman.", ["on", "in", "at"], 0, "Kun: on."),
      q("It's very hot here ___ July.", "Bu yerda iyulda juda issiq.", ["at", "in", "on"], 1, "Oy: in."),
      q("I drink tea ___ the morning.", "Ertalab choy ichaman.", ["in", "at", "on"], 0, "Kun qismi: in the morning."),
      q("My birthday is ___ 5 May.", "Tugʻilgan kunim 5-mayda.", ["in", "at", "on"], 2, "Sana: on."),
      q("It snows ___ winter.", "Qishda qor yogʻadi.", ["on", "in", "at"], 1, "Fasl: in."),
      q("I sleep ___ night.", "Kechasi uxlayman.", ["at", "in", "on"], 0, "at night."),
      q("Qaysi gapda xato bor?", undefined, ["I get up at 7.", "We have English in Monday.", "It is cold in winter."], 1, "Kun: on Monday."),
    ],
    practice: {
      translate: [tr("Dars soat toʻqqizda boshlanadi.", "The lesson starts at nine o'clock.", "The lesson starts at nine.", "The lesson starts at 9 o'clock."), tr("Yakshanba kuni futbol oʻynayman.", "I play football on Sunday."), tr("Iyulda issiq.", "It is hot in July.", "It's hot in July."), tr("Ertalab choy ichaman.", "I drink tea in the morning.")],
      fix: [
        fix("in Monday", "on Monday", "Kun: on."),
        fix("on 7 o'clock", "at 7 o'clock", "Soat: at."),
        fix("at July", "in July", "Oy: in."),
        fix("in night", "at night", "at night."),
      ],
      order: [order("I get up at seven."), order("I play football on Sunday."), order("It is hot in July.")],
      speaking: [
        speak("What time do you get up?", "Soat nechada turasiz?", "I get up at …"),
        speak("When is your birthday?", "Tugʻilgan kuningiz qachon?", "My birthday is on … / in …"),
        speak("What do you do on Sunday?", "Yakshanba kuni nima qilasiz?", "On Sunday I …"),
      ],
    },
  }),

  // ── A1-28 Present Continuous
  "A1-28": lesson({
    intro: "Hozir boʻlayotgan ish: I am reading now. Oʻzbekchadagi «-yapman».",
    rules: [
      {
        title: "am / is / are + -ing",
        titleEn: "I am reading now.",
        text: "Ayni paytda davom etayotgan ish: I [am reading]. She [is cooking]. They [are playing]. Belgilar: now, right now, at the moment, Look!, Listen!",
        formula: formula("Ega", "key:am / is / are", "key:feʼl-ing"),
        warn: "✗ I reading now. → ✓ I [am reading] now. am / is / are tushib qolmaydi.",
        tip: "like, love, want, know odatda -ing olmaydi: I [like] it (✗ I am liking it).",
      },
      {
        title: "-ing imlosi",
        titleEn: "writing, running",
        text: "Oddiy: read → reading. -e tushadi: write → [writing], make → [making]. Qisqa soʻz undosh-unli-undosh: oxirgi harf ikkilanadi: run → [running], sit → [sitting], swim → [swimming].",
      },
      {
        title: "Inkor va savol",
        titleEn: "isn't sleeping, Are you working?",
        text: "Inkor: [isn't / aren't / am not] + -ing: He isn't sleeping. Savol: [Are] you [working]? — Yes, I am. / No, I'm not.",
      },
    ],
    examples: [
      group("pos", "Hozir", [ex("I [am reading] a book now.", "Hozir kitob oʻqiyapman."), ex("Look! It [is raining].", "Qarang! Yomgʻir yogʻyapti."), ex("The children [are playing] in the park.", "Bolalar parkda oʻynashyapti.")]),
      group("neg", "Inkor", [ex("He [isn't sleeping]. He is reading.", "U uxlamayapti. Kitob oʻqiyapti."), ex("We [aren't watching] TV.", "Biz televizor koʻrmayapmiz.")]),
      group("q", "Savol", [ex("[Are] you [listening]? — Yes, I am.", "Tinglayapsizmi? — Ha."), ex("What [are] you [doing]?", "Nima qilyapsiz?")]),
    ],
    quiz: [
      q("Look! The baby ___.", "Qarang! Chaqaloq uxlayapti.", ["sleeps", "is sleeping", "sleeping"], 1, "Hozir: is + -ing."),
      q("I ___ a book now.", "Hozir kitob oʻqiyapman.", ["am reading", "reading", "read"], 0, "am + -ing."),
      q("They ___ football right now.", "Ular hozir futbol oʻynashyapti.", ["is playing", "are playing", "playing"], 1, "they bilan are."),
      q("She is ___ a letter.", "U xat yozyapti.", ["writeing", "writting", "writing"], 2, "-e tushadi."),
      q("The children are ___ in the park.", "Bolalar parkda yugurishyapti.", ["runing", "running", "runs"], 1, "n ikkilanadi."),
      q("___ you listening to me?", "Meni tinglayapsizmi?", ["Are", "Do", "Is"], 0, "Savol: Are you + -ing."),
      q("He ___ TV now. He is reading.", "U hozir televizor koʻrmayapti.", ["doesn't watch", "isn't watching", "not watching"], 1, "Inkor: isn't + -ing."),
      q("Qaysi gapda xato bor?", undefined, ["We are cooking dinner.", "I sitting in the car.", "It is raining."], 1, "am tushib qolgan: I am sitting."),
    ],
    practice: {
      translate: [tr("Hozir kitob oʻqiyapman.", "I am reading a book now.", "I'm reading a book now."), tr("Ular futbol oʻynashyapti.", "They are playing football.", "They're playing football."), tr("U (ayol) xat yozyapti.", "She is writing a letter.", "She's writing a letter."), tr("Nima qilyapsiz?", "What are you doing?")],
      fix: [
        fix("I reading now.", "I am reading now.", "am kerak."),
        fix("She is writeing.", "She is writing.", "-e tushadi."),
        fix("They are runing.", "They are running.", "n ikkilanadi."),
        fix("You are listening? (savol)", "Are you listening?", "Savolda are oldinga."),
      ],
      order: [order("I am reading a book."), order("They are playing football."), order("What are you doing?")],
      speaking: [
        speak("What are you doing now?", "Hozir nima qilyapsiz?", "I am learning English."),
        speak("What is your mother doing now?", "Onangiz hozir nima qilyapti?", "She is cooking. / She is working."),
        speak("Is it raining now?", "Hozir yomgʻir yogʻyaptimi?", "Yes, it is. / No, it isn't."),
      ],
    },
  }),

  // ── A1-29 was / were
  "A1-29": lesson({
    intro: "am / is → was, are → were. Oʻtgan zamondagi to be: «edim, edi».",
    rules: [
      {
        title: "was / were",
        titleEn: "I was at home yesterday.",
        text: "Oʻtgan zamonda: I / he / she / it — [was]; you / we / they — [were]. Belgilar: yesterday, last week, in 2020, two days ago.",
        formula: formula("Ega", "key:was / were", "slot:…"),
        table: {
          head: ["Hozir", "Oʻtgan"],
          rows: [
            ["I am", "I was"],
            ["he / she / it is", "he / she / it was"],
            ["you / we / they are", "you / we / they were"],
          ],
          enCols: [0, 1],
        },
        warn: "✗ I were tired. → ✓ I [was] tired.",
      },
      {
        title: "Inkor va savol",
        titleEn: "wasn't, Were you…?",
        text: "Inkor: [wasn't] / [weren't]: She wasn't at school. Savol: [Were] you at home? — Yes, I was. / No, I wasn't.",
      },
      {
        title: "There was / were",
        titleEn: "There was a cinema here.",
        text: "Oʻtmishda bor edi: [There was] a cinema here. [There were] a lot of people.",
      },
    ],
    examples: [
      group("pos", "was / were", [ex("I [was] at home yesterday.", "Kecha uyda edim."), ex("They [were] in Bukhara last week.", "Ular oʻtgan hafta Buxoroda edi."), ex("It [was] cold yesterday.", "Kecha sovuq edi.")]),
      group("neg", "Inkor", [ex("She [wasn't] at school.", "U maktabda emasdi."), ex("We [weren't] tired.", "Biz charchamagan edik.")]),
      group("q", "Savol", [ex("[Were] you at work yesterday? — Yes, I was.", "Kecha ishda edingizmi? — Ha."), ex("[Was] the film good? — No, it wasn't.", "Film yaxshimidi? — Yoʻq.")]),
    ],
    quiz: [
      q("I ___ at home yesterday.", "Kecha uyda edim.", ["was", "were", "am"], 0, "I bilan was."),
      q("They ___ in Bukhara last week.", "Ular oʻtgan hafta Buxoroda edi.", ["was", "were", "are"], 1, "they bilan were."),
      q("She ___ at school yesterday. She was ill.", "U kecha maktabda emasdi.", ["wasn't", "weren't", "isn't"], 0, "she bilan wasn't."),
      q("___ you tired last night?", "Kecha kechqurun charchadingizmi?", ["Was", "Are", "Were"], 2, "you bilan Were."),
      q("Was the film good? — Yes, it ___.", "Ha.", ["were", "was", "is"], 1, "it bilan was."),
      q("There ___ a lot of people at the party.", "Bazmda odam koʻp edi.", ["was", "were", "is"], 1, "Koʻplik: there were."),
      q("Qaysi gap toʻgʻri?", "Biz kecha band edik.", ["We was busy yesterday.", "We were busy yesterday.", "We are busy yesterday."], 1, "we bilan were."),
      q("Qaysi gapda xato bor?", undefined, ["It was cold yesterday.", "My parents was at work.", "I wasn't hungry."], 1, "Koʻplik: were."),
    ],
    practice: {
      translate: [tr("Kecha uyda edim.", "I was at home yesterday.", "Yesterday I was at home."), tr("Ular oʻtgan hafta Buxoroda edi.", "They were in Bukhara last week."), tr("U (ayol) maktabda emasdi.", "She wasn't at school.", "She was not at school."), tr("Kecha ishda edingizmi?", "Were you at work yesterday?")],
      fix: [
        fix("I were tired.", "I was tired.", "I bilan was."),
        fix("They was at work.", "They were at work.", "they bilan were."),
        fix("Was you at home?", "Were you at home?", "you bilan were."),
        fix("There was a lot of people.", "There were a lot of people.", "Koʻplik: were."),
      ],
      order: [order("I was at home yesterday."), order("They were in Bukhara."), order("Were you tired?")],
      speaking: [
        speak("Where were you yesterday?", "Kecha qayerda edingiz?", "I was at …"),
        speak("Were you at school last Monday?", "Oʻtgan dushanba maktabda edingizmi?", "Yes, I was. / No, I wasn't."),
        speak("Was the weather good yesterday?", "Kecha havo yaxshimidi?", "Yes, it was sunny. / No, it was cold."),
      ],
    },
  }),

  // ── A1-30 Past Simple: affirmative
  "A1-30": lesson({
    intro: "Oʻtmishda boʻlib tugagan ish: I watched, she went. Hamma ega bilan bir xil shakl.",
    rules: [
      {
        title: "Toʻgʻri feʼllar: -ed",
        titleEn: "worked, played",
        text: "Koʻp feʼllarga -ed qoʻshiladi: work → [worked], play → [played]. Imlo: like → [liked], study → [studied], stop → [stopped].",
        formula: formula("Ega", "key:feʼl + -ed", "slot:yesterday / last week / ago"),
        examples: [ex("I [watched] a film yesterday.", "Kecha film koʻrdim."), ex("She [studied] English last year.", "U oʻtgan yili ingliz tilini oʻrgandi.")],
        tip: "-ed uch xil oʻqiladi: worked /t/, played /d/, wanted /ɪd/. «work-ed» deb alohida boʻgʻin qilinmaydi.",
      },
      {
        title: "Notoʻgʻri feʼllar",
        titleEn: "went, saw, ate, bought, had",
        text: "Eng koʻp ishlatiladiganlarini yodlash kerak: go → [went], see → [saw], eat → [ate], buy → [bought], have → [had], come → [came], get → [got], make → [made].",
        table: {
          head: ["Feʼl", "Oʻtgan zamon", "Oʻzbekcha"],
          rows: [
            ["go", "went", "bordi"],
            ["see", "saw", "koʻrdi"],
            ["eat", "ate", "yedi"],
            ["buy", "bought", "sotib oldi"],
            ["have", "had", "… bor edi / yedi"],
            ["come", "came", "keldi"],
          ],
          enCols: [0, 1],
        },
        warn: "✗ I goed to school. → ✓ I [went] to school.",
      },
      {
        title: "Hamma ega bilan bir xil",
        titleEn: "I went, she went",
        text: "Oʻtgan zamonda he / she / it uchun -s yoʻq: She [went], he [played].",
        warn: "✗ She wents. → ✓ She [went].",
      },
    ],
    examples: [
      group("ed", "-ed", [ex("We [played] football yesterday.", "Kecha futbol oʻynadik."), ex("He [worked] late last night.", "U kecha kech ishladi."), ex("I [called] my mother.", "Onamga qoʻngʻiroq qildim.")]),
      group("irr", "Notoʻgʻri", [ex("We [went] to Samarkand last summer.", "Oʻtgan yoz Samarqandga bordik."), ex("She [bought] a new dress.", "U yangi koʻylak sotib oldi."), ex("I [saw] Aziz yesterday.", "Kecha Azizni koʻrdim.")]),
    ],
    quiz: [
      q("I ___ football yesterday.", "Kecha futbol oʻynadim.", ["play", "played", "plaied"], 1, "-ed."),
      q("We ___ to Samarkand last summer.", "Oʻtgan yoz Samarqandga bordik.", ["goed", "go", "went"], 2, "go → went."),
      q("She ___ a new dress last week.", "U oʻtgan hafta yangi koʻylak oldi.", ["bought", "buyed", "buys"], 0, "buy → bought."),
      q("He ___ English last year.", "U oʻtgan yili ingliz tilini oʻrgandi.", ["studyed", "studied", "studies"], 1, "y → ied."),
      q("I ___ Aziz in the park yesterday.", "Kecha parkda Azizni koʻrdim.", ["see", "saw", "seed"], 1, "see → saw."),
      q("They ___ plov for dinner.", "Ular kechki ovqatga palov yeyishdi.", ["ate", "eated", "eat"], 0, "eat → ate."),
      q("Qaysi gap toʻgʻri?", "U kecha keldi.", ["She comed yesterday.", "She came yesterday.", "She comes yesterday."], 1, "come → came."),
      q("Qaysi gapda xato bor?", undefined, ["I ate breakfast at seven.", "She goed to work.", "We had a good day."], 1, "go → went."),
    ],
    practice: {
      translate: [tr("Kecha futbol oʻynadim.", "I played football yesterday.", "Yesterday I played football."), tr("Oʻtgan yoz Samarqandga bordik.", "We went to Samarkand last summer."), tr("U (ayol) yangi koʻylak sotib oldi.", "She bought a new dress."), tr("Kecha Azizni koʻrdim.", "I saw Aziz yesterday.", "Yesterday I saw Aziz.")],
      fix: [
        fix("I goed to school.", "I went to school.", "go → went."),
        fix("We buyed a car.", "We bought a car.", "buy → bought."),
        fix("He studyed English.", "He studied English.", "y → ied."),
        fix("She wents home.", "She went home.", "Oʻtgan zamonda -s yoʻq."),
      ],
      order: [order("I played football yesterday."), order("We went to Samarkand."), order("She bought a new dress.")],
      speaking: [
        speak("Talk about yesterday: 3 sentences.", "Kecha qilgan uchta ishingizni ayting.", "I got up at seven. I went to work. I watched a film."),
        speak("Say where you went last summer.", "Oʻtgan yoz qayerga borganingizni ayting.", "I went to …"),
        speak("Say what you ate for breakfast.", "Nonushtaga nima yeganingizni ayting.", "I ate eggs and bread."),
      ],
    },
  }),
};
