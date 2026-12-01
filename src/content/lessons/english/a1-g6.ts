import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/** A1 stations 26–30 (group 6). Before them: to be, nouns, possessives, there is, have got, can, Present Simple (all forms), and / but / or. */
export const g6: Record<string, StationLesson> = {
  // ── A1-26 Because and so
  "A1-26": lesson({
    intro: "because — chunki (sabab), so — shuning uchun (natija).",
    rules: rulesOf("A1-26"),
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
      translate: [tr("Men uydaman, chunki kasalman.", "I am at home because I am ill.", "I am at home because I am sick."), tr("Avtobus yoʻq, shuning uchun piyoda boraman.", "There isn't a bus, so I walk.", "There is no bus, so I walk."), tr("U (ayol) ingliz tilini oʻrganadi, chunki Londonda ishlaydi.", "She learns English because she works in London.", "She studies English because she works in London."), tr("Doʻkon yopiq, shuning uchun uyga qaytamiz.", "The shop is closed, so we go home.")],
      fix: [
        fix("It is sunny, because we go to the park.", "It is sunny, so we go to the park.", "Natija — so."),
        fix("He doesn't eat meat so he doesn't like it.", "He doesn't eat meat because he doesn't like it.", "Sabab — because."),
        fix("I like summer because is hot.", "I like summer because it is hot.", "because dan keyin ega kerak: it is."),
        fix("My brother is strong, so he plays sport every day.", "My brother is strong because he plays sport every day.", "Sabab (sport) — because."),
      ],
      order: [order("I open the window because it is hot."), order("The bag is heavy, so I take a taxi."), order("We like Samarkand because it is beautiful.")],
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
    rules: rulesOf("A1-27"),
    examples: [
      group("at", "at", [ex("The lesson starts [at] nine.", "Dars toʻqqizda boshlanadi."), ex("I sleep [at] eleven.", "Oʻn birda uxlayman.")]),
      group("on", "on", [ex("I have English [on] Tuesday.", "Seshanba kuni ingliz tili darsim bor."), ex("My birthday is [on] 3 March.", "Tugʻilgan kunim 3-martda.")]),
      group("in", "in", [ex("It is hot [in] July.", "Iyulda issiq."), ex("I read [in] the evening.", "Kechqurun kitob oʻqiyman."), ex("We swim [in] summer.", "Yozda suzamiz.")]),
    ],
    quiz: [
      q("The lesson starts ___ 9 o'clock.", "Dars soat toʻqqizda boshlanadi.", ["in", "on", "at"], 2, "Soat: at."),
      q("I play football ___ Sunday.", "Yakshanba kuni futbol oʻynayman.", ["on", "in", "at"], 0, "Kun: on."),
      q("It's very hot here ___ July.", "Bu yerda iyulda juda issiq.", ["at", "in", "on"], 1, "Oy: in."),
      q("I drink tea ___ the morning.", "Ertalab choy ichaman.", ["in", "at", "on"], 0, "Kun qismi: in the morning."),
      q("The party is ___ 20 June.", "Bazm 20-iyunda.", ["in", "at", "on"], 2, "Sana: on."),
      q("It snows ___ winter.", "Qishda qor yogʻadi.", ["on", "in", "at"], 1, "Fasl: in."),
      q("The streets are quiet ___ night.", "Kechasi koʻchalar jim.", ["at", "in", "on"], 0, "at night."),
      q("Qaysi gapda xato bor?", undefined, ["I get up at 7.", "We have English in Monday.", "It is cold in winter."], 1, "Kun: on Monday."),
    ],
    practice: {
      translate: [tr("Men soat sakkizda nonushta qilaman.", "I have breakfast at eight.", "I have breakfast at eight o'clock.", "I have breakfast at 8 o'clock.", "I eat breakfast at eight."), tr("Biz shanba kuni buvimnikiga boramiz.", "We visit our grandmother on Saturday.", "We visit our grandmother on Saturdays.", "We go to our grandmother's on Saturday.", "We go to our grandmother's on Saturdays.", "We visit my grandmother on Saturday."), tr("Kuzda yomgʻir yogʻadi.", "It rains in autumn.", "It rains in the autumn.", "It rains in fall."), tr("Darslar sentyabrda boshlanadi.", "The lessons start in September.", "Lessons start in September.", "School starts in September.")],
      fix: [
        fix("I go to bed in eleven.", ["I go to bed at eleven.", "I go to bed at eleven o'clock."], "Soat bilan — at."),
        fix("The shop is closed at Sunday.", "The shop is closed on Sunday.", "Hafta kuni bilan — on."),
        fix("I drink coffee in the night.", "I drink coffee at night.", "Tayyor ibora: at night."),
        fix("I see my grandmother on every Sunday.", "I see my grandmother every Sunday.", "every, next, last bilan predlog yoʻq."),
      ],
      order: [order("We go to the mountains in summer."), order("The train leaves at six in the morning."), order("Do you work on Saturday?")],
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
    rules: rulesOf("A1-28"),
    examples: [
      group("pos", "Hozir", [ex("I [am writing] a message now.", "Hozir xabar yozyapman."), ex("Look! It [is raining].", "Qarang! Yomgʻir yogʻyapti."), ex("The children [are playing] in the park.", "Bolalar parkda oʻynashyapti.")]),
      group("neg", "Inkor", [ex("He [isn't sleeping]. He is reading.", "U uxlamayapti. Kitob oʻqiyapti."), ex("We [aren't watching] TV.", "Biz televizor koʻrmayapmiz.")]),
      group("q", "Savol", [ex("[Are] you [listening]? — Yes, I am.", "Tinglayapsizmi? — Ha."), ex("What [are] you [doing]?", "Nima qilyapsiz?")]),
    ],
    quiz: [
      q("Look! The baby ___.", "Qarang! Chaqaloq uxlayapti.", ["sleeps", "is sleeping", "sleeping"], 1, "Hozir: is + -ing."),
      q("I ___ the newspaper now.", "Hozir gazeta oʻqiyapman.", ["am reading", "reading", "read"], 0, "am + -ing."),
      q("They ___ football right now.", "Ular hozir futbol oʻynashyapti.", ["is playing", "are playing", "playing"], 1, "they bilan are."),
      q("She is ___ a letter.", "U xat yozyapti.", ["writeing", "writting", "writing"], 2, "-e tushadi."),
      q("The children are ___ in the park.", "Bolalar parkda yugurishyapti.", ["runing", "running", "runs"], 1, "n ikkilanadi."),
      q("___ you listening to me?", "Meni tinglayapsizmi?", ["Are", "Do", "Is"], 0, "Savol: Are you + -ing."),
      q("He ___ TV now. He is reading.", "U hozir televizor koʻrmayapti.", ["doesn't watch", "isn't watching", "not watching"], 1, "Inkor: isn't + -ing."),
      q("Qaysi gapda xato bor?", undefined, ["We are cooking dinner.", "I sitting in the car.", "It is raining."], 1, "am tushib qolgan: I am sitting."),
    ],
    practice: {
      translate: [tr("Men hozir ovqat pishiryapman.", "I am cooking now.", "I'm cooking now.", "~I am cooking dinner now.", "~I am cooking food now."), tr("Ular avtobus kutyapti.", "They are waiting for the bus.", "They are waiting for a bus."), tr("U (ayol) telefonda gaplashyapti.", "She is talking on the phone.", "She is speaking on the phone."), tr("Nima ichyapsiz?", "What are you drinking?")],
      fix: [
        fix("He is play tennis now.", "He is playing tennis now.", "is + feʼl + -ing."),
        fix("Look! The dog runs.", "Look! The dog is running.", "Look! — hozir: is running."),
        fix("Are they swiming?", "Are they swimming?", "swim → swimming (m ikkilanadi)."),
        fix("I am wanting a sandwich.", "I want a sandwich.", "want -ing olmaydi."),
      ],
      order: [order("My father is washing the car."), order("Is it snowing in Tashkent now?"), order("We are not sleeping now.")],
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
    rules: rulesOf("A1-29"),
    examples: [
      group("pos", "was / were", [ex("I [was] ill yesterday.", "Kecha kasal edim."), ex("They [were] at the cinema last night.", "Ular kecha kechqurun kinoda edi."), ex("It [was] cold yesterday.", "Kecha sovuq edi.")]),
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
      translate: [tr("Kecha bozor yopiq edi.", "The market was closed yesterday.", "Yesterday the market was closed."), tr("Biz oʻtgan yili Samarqandda edik.", "We were in Samarkand last year.", "Last year we were in Samarkand."), tr("Dars qiziqmidi?", "Was the lesson interesting?"), tr("Ular kecha uyda emas edi.", "They weren't at home yesterday.", "They were not at home yesterday.")],
      fix: [
        fix("I were tired yesterday.", "I was tired yesterday.", "I bilan was."),
        fix("The shops was closed.", "The shops were closed.", "Koʻplik bilan were."),
        fix("You were at the cinema?", "Were you at the cinema?", "Savolda were oldinga chiqadi."),
        fix("There was three cars in the street.", "There were three cars in the street.", "Koʻplik: there were."),
      ],
      order: [order("Was your teacher angry?"), order("It was very windy last night."), order("We weren't at school on Monday.")],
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
    rules: rulesOf("A1-30"),
    examples: [
      group("ed", "-ed", [ex("We [played] football yesterday.", "Kecha futbol oʻynadik."), ex("He [worked] late last night.", "U kecha kech ishladi."), ex("I [called] my mother.", "Onamga qoʻngʻiroq qildim.")]),
      group("irr", "Notoʻgʻri", [ex("We [went] to the sea last summer.", "Oʻtgan yoz dengizga bordik."), ex("She [bought] a new dress.", "U yangi koʻylak sotib oldi."), ex("I [saw] Aziz yesterday.", "Kecha Azizni koʻrdim.")]),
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
      translate: [tr("Kecha onamga yordam berdim.", "I helped my mother yesterday.", "Yesterday I helped my mother.", "I helped my mum yesterday."), tr("Ular oʻtgan hafta Xivaga borishdi.", "They went to Khiva last week.", "Last week they went to Khiva."), tr("U (erkak) yangi telefon sotib oldi.", "He bought a new phone."), tr("Biz kechki ovqat pishirdik.", "We cooked dinner.", "We made dinner.")],
      fix: [
        fix("I buyed a book.", "I bought a book.", "buy — notoʻgʻri feʼl: bought."),
        fix("He visit his grandparents last Sunday.", "He visited his grandparents last Sunday.", "Oʻtgan zamon: -ed."),
        fix("We eat soup yesterday.", "We ate soup yesterday.", "eat — notoʻgʻri feʼl: ate."),
        fix("She studyed hard.", "She studied hard.", "Undosh + y → -ied."),
      ],
      order: [order("I met my friend at the station."), order("The lesson finished at noon."), order("We stayed at home last weekend.")],
      speaking: [
        speak("Talk about yesterday: 3 sentences.", "Kecha qilgan uchta ishingizni ayting.", "I got up at seven. I went to work. I watched a film."),
        speak("Say where you went last summer.", "Oʻtgan yoz qayerga borganingizni ayting.", "I went to …"),
        speak("Say what you ate for breakfast.", "Nonushtaga nima yeganingizni ayting.", "I ate eggs and bread."),
      ],
    },
  }),
};
