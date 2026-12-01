import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/**
 * A1 stations added on 2026-12-01 after checking the order against the coursebooks (manba/mavzular-tartibi.md):
 * A1-37 would like (start of line 2), A1-36 requests (after object pronouns), A1-38 could (after was / were),
 * A1-39 directions (after superlatives). Each one uses only its own form + the stations before it.
 */
export const g8: Record<string, StationLesson> = {
  // ── A1-37 Would like (before some / any and the Present Simple: nouns with a / an, a cup of…)
  "A1-37": lesson({
    intro: "I'd like… — «… istardim». Doʻkonda, kafeda muloyim soʻrash va taklif qilish uchun.",
    rules: rulesOf("A1-37"),
    examples: [
      group("want", "Soʻrash", [ex("I['d like] a sandwich, please.", "Bitta sendvich istardim."), ex("We['d like] a big pizza.", "Biz bitta katta pitsa istardik."), ex("My son['d like] an ice cream.", "Oʻgʻlim muzqaymoq istardi.")]),
      group("offer", "Taklif", [ex("[Would you like] a cup of tea?", "Bir piyola choy ichasizmi?"), ex("[Would you like] a glass of water?", "Bir stakan suv ichasizmi?"), ex("What [would] your friend [like]?", "Doʻstingiz nima istaydi?")]),
      group("answer", "Javob", [ex("Yes, please.", "Ha, iltimos."), ex("No, thank you.", "Yoʻq, rahmat."), ex("I['d like] a coffee, please.", "Bitta qahva, iltimos.")]),
    ],
    quiz: [
      q("I ___ a cup of tea, please.", "Bir piyola choy istardim.", ["'d like", "like", "am like"], 0, "Hozir soʻrash: I'd like…"),
      q("___ you like an apple?", "Olma olasizmi?", ["Do", "Would", "Are"], 1, "Taklif: Would you like…?"),
      q("Would you like a coffee? — Yes, ___.", "Ha, iltimos.", ["please", "I would like", "I like"], 0, "Qisqa javob: Yes, please."),
      q("She ___ a sandwich.", "U sendvich istardi.", ["'d likes", "would likes", "'d like"], 2, "would like -s olmaydi."),
      q("What ___ like?", "Nima istaysiz?", ["do you", "would you", "are you"], 1, "What would you like?"),
      q("Qaysi gap toʻgʻri?", "Bitta muzqaymoq istardim.", ["I would like an ice cream.", "I would like a ice cream.", "I would an ice cream."], 0, "would like + an (unli tovush)."),
      q("Would you like a glass of water? — No, ___.", "Yoʻq, rahmat.", ["thank you", "please", "I wouldn't like"], 0, "Muloyim rad: No, thank you."),
      q("Qaysi gapda xato bor?", undefined, ["We'd like a pizza.", "He'd like a tea.", "They'd likes a cake."], 2, "would like oʻzgarmaydi: They'd like."),
    ],
    practice: {
      translate: [tr("Men bir kosa shoʻrva istardim.", "I'd like a bowl of soup, please.", "I'd like a bowl of soup.", "I would like a bowl of soup."), tr("Shakar istaysizmi?", "Would you like sugar?", "~Would you like some sugar?"), tr("Ular katta xona istaydi.", "They'd like a big room.", "They would like a big room."), tr("Bolalar muzqaymoq istaydi.", "The children would like ice cream.", "The children would like an ice cream.")],
      fix: [
        fix("We like two burgers, please.", "We'd like two burgers, please.", "Buyurtma: We'd like (= we would like)."),
        fix("Do you like a sandwich? (taklif)", "Would you like a sandwich?", "Taklif: Would you like…?"),
        fix("She would likes a juice.", ["She would like a juice.", "She'd like a juice."], "would dan keyin like (-s siz)."),
        fix("Id like a cola.", "I'd like a cola.", "I'd = I would — apostrof bilan."),
      ],
      order: [order("Would your son like an apple?"), order("My father would like a new car."), order("What would you like for dinner?")],
      speaking: [
        speak("Would you like a cup of tea?", "Bir piyola choy ichasizmi?", "Yes, please. / No, thank you."),
        speak("What would you like?", "Kafeda: nima istaysiz?", "I'd like a … and a …, please."),
        speak("Would you like an ice cream?", "Muzqaymoq olasizmi?", "Yes, please. I'd like a big ice cream. / No, thank you."),
      ],
    },
  }),

  // ── A1-36 Requests: Can you help me? Can I have…, please? (after object pronouns)
  "A1-36": lesson({
    intro: "Can you…? — «… qilib bera olasizmi?», Can I have…? — «… bera olasizmi?». Iltimos qilishning eng oddiy yoʻli.",
    rules: rulesOf("A1-36"),
    examples: [
      group("you", "Can you…?", [ex("[Can you] help me with this box, please?", "Bu qutini koʻtarishga yordam bera olasizmi?"), ex("[Can you] open the window, please?", "Derazani ochib bera olasizmi?"), ex("[Can you] spell your name, please?", "Ismingizni harfma-harf ayta olasizmi?")]),
      group("have", "Can I have…?", [ex("[Can I have] a spoon, please?", "Qoshiq bera olasizmi?"), ex("[Can I have] a cup of tea, please?", "Bir piyola choy bera olasizmi?"), ex("[Can I have] your phone number?", "Telefon raqamingizni bera olasizmi?")]),
      group("ans", "Javoblar", [ex("Sure.", "Albatta."), ex("Yes, here you are.", "Ha, mana."), ex("Sorry, I [can't]. I'm busy.", "Kechirasiz, qila olmayman. Bandman.")]),
    ],
    quiz: [
      q("___ you call a doctor, please?", "Shifokor chaqira olasizmi?", ["Can", "Do", "Are"], 0, "Iltimos: Can you…?"),
      q("Can I ___ a cup of coffee, please?", "Bir piyola qahva bera olasizmi?", ["have", "has", "having"], 0, "Can I have…?"),
      q("Can you open the door, please? — ___", "Albatta.", ["Sure.", "Yes, I open.", "Yes, I do."], 0, "Iltimosga javob: Sure. / Of course."),
      q("Qaysi gap toʻgʻri?", "Televizorni oʻchira olasizmi?", ["You can turn off the TV?", "Can you turn off the TV, please?", "Can you to turn off the TV?"], 1, "Can you + feʼl…, please?"),
      q("Can I have a glass of water? — Yes, ___.", "Ha, mana.", ["here you are", "you are here", "I have"], 0, "Narsani berganda: Here you are."),
      q("Can you help ___, please?", "Bizga yordam bera olasizmi?", ["we", "us", "our"], 1, "help + me / us / him…"),
      q("Can you call me tomorrow? — Sorry, I ___. I'm busy.", "Kechirasiz, qila olmayman.", ["can't", "don't", "am not"], 0, "Rad etish: Sorry, I can't."),
      q("Qaysi iltimos muloyim?", "Doʻkonda", ["Give me a bag.", "Can I have a bag, please?", "I have a bag."], 1, "Can I have…, please?"),
    ],
    practice: {
      translate: [tr("Sekinroq gapira olasizmi?", "Can you speak slowly, please?", "Can you speak slowly?", "~Can you speak more slowly, please?"), tr("Ikkita chipta bera olasizmi?", "Can I have two tickets, please?", "Can I have two tickets?"), tr("Menga yoʻlni koʻrsata olasizmi?", "Can you show me the way, please?", "Can you show me the way?"), tr("Bizni suratga ola olasizmi?", "Can you take a photo of us, please?", "Can you take a photo of us?")],
      fix: [
        fix("Can you give I the salt?", ["Can you give me the salt, please?", "Can you give me the salt?"], "Feʼldan keyin — me."),
        fix("You can call a taxi for us?", "Can you call a taxi for us?", "Iltimos — savol: Can you…?"),
        fix("Can I to pay by card?", "Can I pay by card?", "can dan keyin to yoʻq."),
        fix("Can you writing it here?", ["Can you write it here, please?", "Can you write it here?"], "can dan keyin feʼl oʻzgarmaydi."),
      ],
      order: [order("Can you carry my bag, please?"), order("Can you wait for me, please?"), order("Can I use your phone?")],
      speaking: [
        speak("You are in a café. Ask for a cup of tea.", "Kafedasiz. Bir piyola choy soʻrang.", "Can I have a cup of tea, please?"),
        speak("Your teacher speaks fast. What can you say?", "Oʻqituvchi tez gapiryapti. Nima deysiz?", "Can you say it again, please?"),
        speak("Can you help me with my bag?", "Sumkamni koʻtarishga yordam bera olasizmi?", "Sure. / Sorry, I can't. I'm busy."),
      ],
    },
  }),

  // ── A1-38 Could / couldn't: past ability (after was / were; no other Past Simple verbs yet)
  "A1-38": lesson({
    intro: "could — can ning oʻtgan zamoni: «… ola olardim». Oʻtmishdagi qobiliyat uchun.",
    rules: rulesOf("A1-38"),
    examples: [
      group("yes", "Qila olardim", [ex("I [could] swim when I was five.", "Besh yoshimda suza olardim."), ex("My grandmother [could] speak Russian.", "Buvim ruscha gapira olardi."), ex("Aziz [could] play chess when he was seven.", "Aziz yetti yoshida shaxmat oʻynay olardi.")]),
      group("no", "Qila olmadim", [ex("I [couldn't] sleep last night.", "Kecha kechasi uxlay olmadim."), ex("She [couldn't] come because she was ill.", "U kasal boʻlgani uchun kela olmadi."), ex("We [couldn't] find the shop.", "Doʻkonni topa olmadik.")]),
      group("q", "Savol", [ex("[Could] you swim when you were a child? — Yes, I could.", "Bolaligingizda suza olarmidingiz? — Ha."), ex("[Could] they see the mountains? — No, they couldn't.", "Ular togʻlarni koʻra oldimi? — Yoʻq.")]),
    ],
    quiz: [
      q("When I was six, I ___ read.", "Olti yoshimda oʻqiy olardim.", ["could", "can", "coulded"], 0, "Oʻtmish: could."),
      q("I ___ sleep. It was very hot.", "Uxlay olmadim. Juda issiq edi.", ["can't", "couldn't", "wasn't"], 1, "Oʻtmishda inkor: couldn't."),
      q("Qaysi gap toʻgʻri?", "U suza olardi.", ["She could swims.", "She could to swim.", "She could swim."], 2, "could + feʼl."),
      q("___ you ride a bike when you were five?", "Besh yoshingizda velosiped hayday olarmidingiz?", ["Could", "Can", "Were"], 0, "Oʻtmish haqida savol: Could you…?"),
      q("Could Malika cook when she was ten? — Yes, she ___.", "Ha.", ["could", "can", "was"], 0, "Qisqa javob: Yes, she could."),
      q("Now I can swim, but when I was three I ___.", "Uch yoshimda suza olmasdim.", ["can't", "couldn't", "don't"], 1, "Oʻtmish: couldn't."),
      q("He couldn't come because he ___ ill.", "Kasal boʻlgani uchun kela olmadi.", ["is", "was", "were"], 1, "Oʻtmish: he was."),
      q("Qaysi gapda xato bor?", undefined, ["I couldn't find my bag.", "We could see the sea.", "They could played football."], 2, "could + oddiy feʼl: could play."),
    ],
    practice: {
      translate: [tr("Bobom yaxshi rasm chiza olardi.", "My grandfather could draw well."), tr("Kecha sizga qoʻngʻiroq qila olmadim.", "I couldn't call you yesterday.", "I could not call you yesterday."), tr("Biz chipta sotib ola olmadik.", "We couldn't buy tickets.", "We couldn't buy the tickets."), tr("U (ayol) javobni topa oldimi?", "Could she find the answer?")],
      fix: [
        fix("I can't come yesterday.", "I couldn't come yesterday.", "Oʻtmish: couldn't."),
        fix("He could to read at five.", "He could read at five.", "could dan keyin to yoʻq."),
        fix("She couldn't opened the door.", "She couldn't open the door.", "could dan keyin feʼl oʻzgarmaydi."),
        fix("When I was a child, I can run fast.", "When I was a child, I could run fast.", "Oʻtmish (bolaligimda): could."),
      ],
      order: [order("Could you hear the music?"), order("Nobody could answer the question."), order("My sister couldn't walk then.")],
      speaking: [
        speak("Could you swim when you were a child?", "Bolaligingizda suza olarmidingiz?", "Yes, I could. / No, I couldn't. I can swim now."),
        speak("What could you do when you were six?", "Olti yoshingizda nima qila olardingiz?", "I could read and I could ride a bike."),
        speak("Could your grandmother speak English?", "Buvingiz inglizcha gapira olarmidi?", "No, she couldn't. She could speak Russian."),
      ],
    },
  }),

  // ── A1-39 Directions (after superlatives; before going to)
  "A1-39": lesson({
    intro: "Yoʻl soʻrash va koʻrsatish: Go straight on. Turn left. It's on the right.",
    rules: rulesOf("A1-39"),
    examples: [
      group("ask", "Soʻrash", [ex("Excuse me, [where is] the hospital?", "Kechirasiz, kasalxona qayerda?"), ex("[How can I get to] the airport?", "Aeroportga qanday borsam boʻladi?"), ex("[Is there] a bank near here?", "Shu yaqinda bank bormi?")]),
      group("go", "Yoʻl koʻrsatish", [ex("[Go straight on] and [turn right].", "Toʻgʻriga yuring va oʻngga buriling."), ex("[Take the second street] on the left.", "Chapdagi ikkinchi koʻchaga kiring."), ex("[Go past] the park and [go across] the bridge.", "Bogʻning yonidan oʻting va koʻprikdan oʻting.")]),
      group("where", "Joyi", [ex("It's [on the right].", "Oʻng tomonda."), ex("The cinema is [opposite] the park.", "Kinoteatr parkning roʻparasida."), ex("It's five minutes from here.", "Bu yerdan besh daqiqa.")]),
    ],
    quiz: [
      q("Excuse me, ___ is the station?", "Kechirasiz, vokzal qayerda?", ["where", "what", "who"], 0, "Joy haqida: Where is…?"),
      q("Go straight on and ___ left.", "Toʻgʻriga yuring va chapga buriling.", ["turn", "go to", "take"], 0, "Burilish: turn left."),
      q("The café is ___ the left.", "Kafe chap tomonda.", ["on", "in", "at"], 0, "on the left / on the right."),
      q("___ the first street on the right.", "Oʻngdagi birinchi koʻchaga kiring.", ["Take", "Turn", "Go on"], 0, "Koʻcha: Take the first street."),
      q("How can I ___ to the museum?", "Muzeyga qanday borsam boʻladi?", ["get", "turn", "take"], 0, "How can I get to…?"),
      q("The bank is ___ the school.", "Bank maktabning roʻparasida.", ["opposite", "across", "straight"], 0, "Roʻparasida: opposite."),
      q("Qaysi gap toʻgʻri?", "Oʻngga buriling.", ["Go to right.", "Turn right.", "Turn on right."], 1, "Turn right."),
      q("___ there a pharmacy near here?", "Shu yaqinda dorixona bormi?", ["Is", "Are", "Do"], 0, "Is there a…?"),
    ],
    practice: {
      translate: [tr("Kechirasiz, pochta qayerda?", "Excuse me, where is the post office?"), tr("Svetoforda chapga buriling.", "Turn left at the traffic lights.", "Turn left at the lights."), tr("Muzey parkning yonida.", "The museum is next to the park."), tr("Bu yerdan uzoqmi?", "Is it far from here?")],
      fix: [
        fix("Turn to the right at the bank.", "Turn right at the bank.", "Turn right — to the siz."),
        fix("The pharmacy is in the corner.", "The pharmacy is on the corner.", "Koʻcha burchagida — on the corner."),
        fix("Go across of the bridge.", "Go across the bridge.", "across — of siz."),
        fix("Walk past to the cinema.", "Walk past the cinema.", "past — to siz."),
      ],
      order: [order("Cross the road at the lights."), order("The hotel is behind the station."), order("Walk to the end of the road.")],
      speaking: [
        speak("Excuse me, where is the nearest shop?", "Kechirasiz, eng yaqin doʻkon qayerda?", "Go straight on and turn right. It's on the left."),
        speak("How can I get to your school from the bus stop?", "Bekatdan maktabingizga qanday borsa boʻladi?", "Go past the …, take the first street on the …"),
        speak("Is there a bank near your home?", "Uyingiz yaqinida bank bormi?", "Yes, there is. It's opposite the … / No, there isn't."),
      ],
    },
  }),
};
