import { ex, fix, formula, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";

/**
 * A1 stations added on 2026-12-01 after checking the order against the coursebooks (manba/mavzular-tartibi.md):
 * A1-37 would like (start of line 2), A1-36 requests (after object pronouns), A1-38 could (after was / were),
 * A1-39 directions (after superlatives). Each one uses only its own form + the stations before it.
 */
export const g8: Record<string, StationLesson> = {
  // ── A1-37 Would like (before some / any and the Present Simple: nouns with a / an, a cup of…)
  "A1-37": lesson({
    intro: "I'd like… — «… istardim». Doʻkonda, kafeda muloyim soʻrash va taklif qilish uchun.",
    rules: [
      {
        title: "Istardim",
        titleEn: "I'd like a tea, please.",
        text: "Biror narsani muloyim soʻrash: I [would like] a sandwich. Ogʻzaki nutqda qisqa: I['d like] a sandwich. would like hamma ega bilan bir xil, -s olmaydi.",
        formula: formula("Ega", "key:'d like / would like", "slot:a / an + ot"),
        warn: "✗ I want a tea. (qoʻpolroq eshitiladi) → ✓ I['d like] a tea, please.",
      },
      {
        title: "Taklif qilish",
        titleEn: "Would you like…?",
        text: "Taklif: [Would you like] a cup of tea? Javob: Yes, please. / No, thank you. Nima istaysiz?: What [would you like]?",
        examples: [ex("[Would you like] an apple? — Yes, please.", "Olma olasizmi? — Ha, rahmat."), ex("[Would you like] a cup of coffee? — No, thank you.", "Bir piyola qahva ichasizmi? — Yoʻq, rahmat.")],
      },
      {
        title: "Yoqtiraman va istardim",
        titleEn: "like ≠ 'd like",
        text: "I like tea. = Choyni yoqtiraman (doim). I['d like] a tea. = Hozir bitta choy istardim. Ikkalasini aralashtirmang.",
        warn: "✗ Do you like a cup of tea? (taklif emas) → ✓ [Would you like] a cup of tea?",
      },
    ],
    examples: [
      group("want", "Soʻrash", [ex("I['d like] a sandwich, please.", "Bitta sendvich istardim."), ex("We['d like] a big pizza.", "Biz bitta katta pitsa istardik."), ex("My son['d like] an ice cream.", "Oʻgʻlim muzqaymoq istardi.")]),
      group("offer", "Taklif", [ex("[Would you like] a cup of tea?", "Bir piyola choy ichasizmi?"), ex("[Would you like] a glass of water?", "Bir stakan suv ichasizmi?"), ex("What [would you like]?", "Nima istaysiz?")]),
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
      translate: [
        tr("Bir piyola choy istardim.", "I'd like a cup of tea.", "I would like a cup of tea.", "I'd like a cup of tea, please.", "I would like a cup of tea, please."),
        tr("Olma olasizmi?", "Would you like an apple?"),
        tr("Nima istaysiz?", "What would you like?"),
        tr("U bitta sendvich istardi.", "She'd like a sandwich.", "He'd like a sandwich.", "She would like a sandwich.", "He would like a sandwich."),
      ],
      fix: [
        fix("I'd likes a tea.", "I'd like a tea.", "would like -s olmaydi."),
        fix("Do you like a cup of coffee? — Yes, please.", "Would you like a cup of coffee? — Yes, please.", "Taklif: Would you like…?"),
        fix("She would like a apple.", "She would like an apple.", "apple unli bilan boshlanadi: an apple."),
        fix("What you would like?", "What would you like?", "Savolda would egadan oldin."),
      ],
      order: [order("I'd like a cup of tea."), order("Would you like an apple?"), order("What would you like?")],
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
    rules: [
      {
        title: "Iltimos qilish",
        titleEn: "Can you help me, please?",
        text: "Boshqa odamdan biror ish soʻrash: [Can you] help me, please? [Can you] open the door, please? please — gap oxirida yoki can dan keyin.",
        formula: formula("key:Can you", "feʼl", "slot:…", "please?"),
        warn: "✗ You can help me? → ✓ [Can you] help me, please?",
      },
      {
        title: "Narsa soʻrash",
        titleEn: "Can I have…?",
        text: "Doʻkonda, kafeda narsa soʻrash: [Can I have] a glass of water, please? [Can I have] the menu, please?",
        warn: "✗ Give me water. (qoʻpol) → ✓ [Can I have] some water, please?",
      },
      {
        title: "Javob berish",
        titleEn: "Sure. / Sorry, I can't.",
        text: "Ha: Sure. / Of course. / Yes, here you are. Yoʻq: Sorry, I [can't]. Iltimosga rahmat: Thank you. — You're welcome.",
        examples: [ex("Can you help me, please? — Sure.", "Yordam bera olasizmi? — Albatta."), ex("Can I have your pen, please? — Yes, here you are.", "Ruchkangizni bera olasizmi? — Ha, mana.")],
      },
    ],
    examples: [
      group("you", "Can you…?", [ex("[Can you] help me, please?", "Menga yordam bera olasizmi?"), ex("[Can you] open the window, please?", "Derazani ochib bera olasizmi?"), ex("[Can you] say it again, please?", "Yana bir marta ayta olasizmi?")]),
      group("have", "Can I have…?", [ex("[Can I have] the menu, please?", "Menyuni bera olasizmi?"), ex("[Can I have] a cup of tea, please?", "Bir piyola choy bera olasizmi?"), ex("[Can I have] your phone number?", "Telefon raqamingizni bera olasizmi?")]),
      group("ans", "Javoblar", [ex("Sure.", "Albatta."), ex("Yes, here you are.", "Ha, mana."), ex("Sorry, I [can't]. I'm busy.", "Kechirasiz, qila olmayman. Bandman.")]),
    ],
    quiz: [
      q("___ you help me, please?", "Menga yordam bera olasizmi?", ["Can", "Do", "Are"], 0, "Iltimos: Can you…?"),
      q("Can I ___ the menu, please?", "Menyuni bera olasizmi?", ["have", "has", "having"], 0, "Can I have…?"),
      q("Can you open the door, please? — ___", "Albatta.", ["Sure.", "Yes, I open.", "Yes, I do."], 0, "Iltimosga javob: Sure. / Of course."),
      q("Qaysi gap toʻgʻri?", "Yana bir marta ayta olasizmi?", ["You can say it again?", "Can you say it again, please?", "Can you to say it again?"], 1, "Can you + feʼl…, please?"),
      q("Can I have a glass of water? — Yes, ___.", "Ha, mana.", ["here you are", "you are here", "I have"], 0, "Narsani berganda: Here you are."),
      q("Can you help ___, please?", "Bizga yordam bera olasizmi?", ["we", "us", "our"], 1, "help + me / us / him…"),
      q("Can you call me tomorrow? — Sorry, I ___. I'm busy.", "Kechirasiz, qila olmayman.", ["can't", "don't", "am not"], 0, "Rad etish: Sorry, I can't."),
      q("Qaysi iltimos muloyim?", "Doʻkonda", ["Give me a bag.", "Can I have a bag, please?", "I have a bag."], 1, "Can I have…, please?"),
    ],
    practice: {
      translate: [
        tr("Menga yordam bera olasizmi?", "Can you help me?", "Can you help me, please?", "Can you please help me?"),
        tr("Menyuni bera olasizmi?", "Can I have the menu?", "Can I have the menu, please?"),
        tr("Derazani ochib bera olasizmi?", "Can you open the window?", "Can you open the window, please?"),
        tr("Kechirasiz, qila olmayman.", "Sorry, I can't.", "I'm sorry, I can't."),
      ],
      fix: [
        fix("You can help me, please?", "Can you help me, please?", "Savolda can egadan oldin."),
        fix("Can I has a cup of tea?", "Can I have a cup of tea?", "can + have (has emas)."),
        fix("Can you to open the door?", "Can you open the door?", "can dan keyin to yoʻq."),
        fix("Can you help I?", "Can you help me?", "Feʼldan keyin: me."),
      ],
      order: [order("Can you help me, please?"), order("Can I have the menu?"), order("Can you say it again?")],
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
    rules: [
      {
        title: "Ola olardim",
        titleEn: "I could swim when I was five.",
        text: "Oʻtmishdagi qobiliyat: When I was five, I [could] swim. could hamma ega bilan bir xil; undan keyin feʼl toʻgʻridan-toʻgʻri.",
        formula: formula("Ega", "key:could / couldn't", "feʼl"),
        warn: "✗ I could to swim. / ✗ I could swam. → ✓ I [could] swim.",
      },
      {
        title: "Inkor",
        titleEn: "couldn't",
        text: "[couldn't] = could not: I [couldn't] sleep. It was very hot. — Uxlay olmadim. Juda issiq edi.",
        examples: [ex("He [couldn't] come. He was ill.", "U kela olmadi. Kasal edi."), ex("We [couldn't] see the sea.", "Biz dengizni koʻra olmadik.")],
      },
      {
        title: "Savol",
        titleEn: "Could you…?",
        text: "[Could] you read when you were six? — Yes, I could. / No, I couldn't. Hozir uchun can, oʻtmish uchun could.",
        tip: "Could you help me? — bu muloyim iltimos, oʻtmish emas. Uni A2 da alohida oʻrganamiz.",
      },
    ],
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
      translate: [
        tr("Besh yoshimda suza olardim.", "I could swim when I was five.", "When I was five, I could swim."),
        tr("Uxlay olmadim.", "I couldn't sleep.", "I could not sleep."),
        tr("U kela olmadi. Kasal edi.", "He couldn't come. He was ill.", "She couldn't come. She was ill.", "He could not come. He was ill.", "She could not come. She was ill."),
        tr("Bolaligingizda suza olarmidingiz?", "Could you swim when you were a child?"),
      ],
      fix: [
        fix("I could to swim.", "I could swim.", "could dan keyin to yoʻq."),
        fix("She could played the piano.", "She could play the piano.", "could + oddiy feʼl."),
        fix("When I was five, I can read.", "When I was five, I could read.", "Oʻtmish: could."),
        fix("I didn't could sleep.", "I couldn't sleep.", "Inkor: couldn't."),
      ],
      order: [order("I could swim when I was five."), order("She couldn't come."), order("Could you read at six?")],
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
    rules: [
      {
        title: "Yoʻl soʻrash",
        titleEn: "Excuse me, where is…?",
        text: "Avval: Excuse me. Keyin: Where is the bank? / How can I get to the station? / Is there a pharmacy near here?",
        examples: [ex("Excuse me, where is the bus stop?", "Kechirasiz, avtobus bekati qayerda?"), ex("How can I get to the park?", "Bogʻga qanday borsam boʻladi?")],
      },
      {
        title: "Yoʻl koʻrsatish",
        titleEn: "Go straight on. Turn left.",
        text: "Buyruq shakli bilan: [Go straight on]. [Turn left] / [Turn right]. [Take the first street] on the left. [Go past] the school. [Go across] the road.",
        formula: formula("key:Go / Turn / Take", "slot:straight on / left / the second street"),
        warn: "✗ Go to left. → ✓ [Turn left]. ✗ Go straight. (ham tushuniladi) → ✓ [Go straight on].",
      },
      {
        title: "Qayerda joylashgan",
        titleEn: "It's on the left.",
        text: "It's [on the left] / [on the right]. It's [opposite] the bank. It's [next to] the café. It's [near] the station.",
        tip: "on the left — chap tomonda; turn left — chapga buriling. Biri joy, biri harakat.",
      },
    ],
    examples: [
      group("ask", "Soʻrash", [ex("Excuse me, [where is] the hospital?", "Kechirasiz, kasalxona qayerda?"), ex("[How can I get to] the museum?", "Muzeyga qanday borsam boʻladi?"), ex("[Is there] a bank near here?", "Shu yaqinda bank bormi?")]),
      group("go", "Yoʻl koʻrsatish", [ex("[Go straight on] and [turn right].", "Toʻgʻriga yuring va oʻngga buriling."), ex("[Take the second street] on the left.", "Chapdagi ikkinchi koʻchaga kiring."), ex("[Go past] the park and [go across] the bridge.", "Bogʻning yonidan oʻting va koʻprikdan oʻting.")]),
      group("where", "Joyi", [ex("It's [on the right].", "Oʻng tomonda."), ex("The bank is [opposite] the school.", "Bank maktabning roʻparasida."), ex("It's five minutes from here.", "Bu yerdan besh daqiqa.")]),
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
      translate: [
        tr("Kechirasiz, bank qayerda?", "Excuse me, where is the bank?", "Excuse me, where's the bank?"),
        tr("Chapga buriling.", "Turn left."),
        tr("Toʻgʻriga yuring.", "Go straight on.", "Go straight ahead.", "Go straight."),
        tr("Kafe oʻng tomonda.", "The café is on the right.", "The cafe is on the right.", "It's on the right."),
      ],
      fix: [
        fix("Go to left.", "Turn left.", "Burilish: turn left."),
        fix("The shop is in the right.", "The shop is on the right.", "on the right."),
        fix("Excuse me, where the station is?", "Excuse me, where is the station?", "Savol: Where is the…?"),
        fix("How can I go the park?", "How can I get to the park?", "How can I get to…?"),
      ],
      order: [order("Go straight on and turn left."), order("The bank is on the right."), order("Where is the bus stop?")],
      speaking: [
        speak("Excuse me, where is the nearest shop?", "Kechirasiz, eng yaqin doʻkon qayerda?", "Go straight on and turn right. It's on the left."),
        speak("How can I get to your school from the bus stop?", "Bekatdan maktabingizga qanday borsa boʻladi?", "Go past the …, take the first street on the …"),
        speak("Is there a bank near your home?", "Uyingiz yaqinida bank bormi?", "Yes, there is. It's opposite the … / No, there isn't."),
      ],
    },
  }),
};
