import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { introOf, rulesOf } from "./rules/index.ts";

/** A2 stations 11–20: examples, test and practice (plan docs/reja.md §4 T2). Level rules: see ./a2-g1.ts. */
export const a2g2: Record<string, StationLesson> = {
  // ── A2-11 will
  "A2-11": lesson({
    intro: introOf("A2-11"),
    rules: rulesOf("A2-11"),
    examples: [
      group("decide", "Shu daqiqadagi qaror", [ex("It's cold. I['ll close] the window.", "Sovuq. Derazani yopaman."), ex("I['ll have] the chicken, please.", "Tovuq goʻshtini olaman."), ex("The phone is ringing. I['ll answer] it.", "Telefon jiringlayapti. Men olaman.")]),
      group("offer", "Taklif va vaʼda", [ex("I['ll wash] the dishes.", "Idishlarni men yuvaman."), ex("I [won't tell] anybody.", "Hech kimga aytmayman."), ex("I['ll call] you tomorrow.", "Ertaga sizga qoʻngʻiroq qilaman.")]),
      group("future", "Kelajak haqida", [ex("It [will be] sunny tomorrow.", "Ertaga quyoshli boʻladi."), ex("I think you['ll like] this film.", "Menimcha, bu film sizga yoqadi."), ex("[Will] she [be] at the party?", "U bazmda boʻladimi?")]),
    ],
    quiz: [
      q("The phone is ringing. I ___ it.", "Telefon jiringlayapti. Men olaman.", ["'ll answer", "answer", "am answer"], 0, "Shu daqiqadagi qaror: 'll answer."),
      q("I ___ late, I promise.", "Kechikmayman, vaʼda beraman.", ["won't be", "don't be", "will not to be"], 0, "Vaʼda, inkor: won't + sodda feʼl."),
      q("___ you help me tomorrow?", "Ertaga menga yordam berasizmi?", ["Will", "Do", "Are"], 0, "Kelajak haqida savol: Will you…?"),
      q("She ___ twenty next year.", "U kelasi yil yigirmaga kiradi.", ["will be", "will is", "is be"], 0, "will + sodda feʼl: will be."),
      q("I think it ___ tomorrow.", "Menimcha, ertaga yomgʻir yogʻadi.", ["will rain", "rains will", "will rains"], 0, "I think + will + sodda feʼl."),
      q("Your bag is heavy. I ___ it.", "Sumkangiz ogʻir. Men koʻtaraman.", ["carry", "'ll carry", "'m carry"], 1, "Yordam taklifi: I'll carry."),
      q("I don't think he ___ come.", "Menimcha, u kelmaydi.", ["will", "won't", "doesn't"], 0, "Inkor think da: I don't think he will…"),
      q("Qaysi gap toʻgʻri?", "Men sizga yordam beraman.", ["I'll help you.", "I'll to help you.", "I'll helping you."], 0, "will dan keyin to yoʻq, sodda feʼl."),
    ],
    practice: {
      translate: [
        tr("Men sizga eshikni ochib beraman.", "I'll open the door for you.", "I will open the door for you."),
        tr("Menimcha, u (ayol) imtihondan oʻtadi.", "I think she will pass the exam.", "I think she'll pass the exam."),
        tr("Men shu koʻylakni olaman.", "I'll take this shirt.", "I'll buy this shirt.", "I'll take this dress.", "I'll buy this dress."),
        tr("U (erkak) kelmaydi.", "He won't come.", "He will not come."),
      ],
      fix: [
        fix("She will to call you later.", ["She will call you later.", "She'll call you later."], "will dan keyin to yoʻq."),
        fix("Maybe they come tomorrow.", ["Maybe they will come tomorrow.", "Maybe they'll come tomorrow."], "Kelajak haqida taxmin: will."),
        fix("I'm thirsty. — I bring you some water.", "I'm thirsty. — I'll bring you some water.", "Shu zahoti qaror / taklif: I'll."),
        fix("He wills be angry.", "He will be angry.", "will hech qachon -s olmaydi."),
      ],
      order: [order("Will you open the window, please?"), order("I'll see you at the station."), order("Do you think it will be cold?")],
      speaking: [
        speak("What will you do after this lesson?", "Bu darsdan keyin nima qilasiz?", "I think I'll … ."),
        speak("Will you be at home this evening?", "Bugun kechqurun uyda boʻlasizmi?", "Yes, I will. / No, I won't. I'll be at … ."),
        speak("Do you think it will rain tomorrow?", "Ertaga yomgʻir yogʻadi deb oʻylaysizmi?", "Yes, I think it will. / No, I don't think it will."),
      ],
    },
  }),

  // ── A2-12 going to vs will
  "A2-12": lesson({
    intro: introOf("A2-12"),
    rules: rulesOf("A2-12"),
    examples: [
      group("plan", "Oldindan reja — going to", [ex("I['m going to] visit my aunt on Sunday.", "Yakshanba kuni xolamnikiga bormoqchiman."), ex("We['re going to] buy a new car.", "Yangi mashina olmoqchimiz."), ex("She['s going to] study in London.", "U Londonda oʻqimoqchi.")]),
      group("now", "Hozirgi qaror — will", [ex("There's no milk. — I['ll buy] some.", "Sut yoʻq. — Men olib kelaman."), ex("It's dark. I['ll open] the curtains.", "Qorongʻi. Pardalarni ochaman."), ex("Is it Aziz's birthday? I['ll call] him!", "Azizning tugʻilgan kunimi? Unga qoʻngʻiroq qilaman!")]),
      group("sign", "Belgi yoki fikr", [ex("Look at the sky! It['s going to] rain.", "Osmonga qarang! Yomgʻir yogʻadi."), ex("I think Aziz [will] be a good doctor.", "Menimcha, Aziz yaxshi shifokor boʻladi.")]),
    ],
    quiz: [
      q("I bought tickets. We ___ see a film tonight.", "Chipta oldim. Bugun kechqurun film koʻrmoqchimiz.", ["are going to", "will", "going"], 0, "Oldindan reja: are going to."),
      q("There's no bread. — OK, I ___ some.", "Non yoʻq. — Xoʻp, men olib kelaman.", ["'ll buy", "'m going to buy", "buy"], 0, "Shu daqiqadagi qaror: I'll."),
      q("Look at that dark sky! It ___ snow.", "Anavi qora osmonga qarang! Qor yogʻadi.", ["is going to", "goes to", "is go to"], 0, "Koʻz oldidagi belgi (qora osmon) — is going to."),
      q("I think you ___ like this book.", "Menimcha, bu kitob sizga yoqadi.", ["will", "are going", "are"], 0, "Fikr: I think + will."),
      q("What ___ do this weekend? — I'm going to paint my room.", "Dam olish kunlari nima qilmoqchisiz?", ["are you going to", "will you going", "do you going to"], 0, "Reja haqida savol: are you going to."),
      q("The phone is ringing! — I ___ it!", "Telefon jiringlayapti! — Men olaman!", ["'ll get", "am going to get", "get"], 0, "Shu zahoti qaror: I'll get it."),
      q("She ___ going to study medicine.", "U tibbiyotni oʻqimoqchi.", ["is", "will", "does"], 0, "she + is going to."),
      q("Qaysi gap toʻgʻri?", "Ehtiyot boʻling! Devorga urilasiz.", ["Look out! You're going to hit the wall.", "Look out! You going to hit the wall.", "Look out! You will to hit the wall."], 0, "Belgi bor (devorga juda yaqin): You're going to hit the wall."),
    ],
    practice: {
      translate: [
        tr("Kelasi oyda koʻchib oʻtmoqchimiz.", "We are going to move next month.", "We're going to move house next month.", "We are going to move house next month."),
        tr("Eshik qoʻngʻirogʻi chalinyapti. Men ochaman.", "The doorbell is ringing. I'll open the door.", "The doorbell is ringing. I'll get it.", "The doorbell is ringing. I'll open it."),
        tr("Ehtiyot boʻling! Stakanni tushirib yuborasiz.", "Be careful! You're going to drop the glass.", "Be careful! You are going to drop the glass."),
        tr("Menimcha, jamoamiz yutadi.", "I think our team will win."),
      ],
      fix: [
        fix("Watch out! That car will hit the tree.", "Watch out! That car is going to hit the tree.", "Koʻz oldidagi belgi (hozir koʻrib turibmiz) — going to."),
        fix("We will visit Aziz on Saturday. We decided yesterday.", "We are going to visit Aziz on Saturday. We decided yesterday.", "Oldindan qilingan reja — going to."),
        fix("I can't open this. — I'm going to help you.", "I can't open this. — I'll help you.", "Shu zahoti taklif — will."),
        fix("She going to be a teacher.", "She is going to be a teacher.", "is tushib qolgan."),
      ],
      order: [order("What are you going to cook tonight?"), order("I think you will love Khiva."), order("We're going to paint the house in spring.")],
      speaking: [
        speak("What are you going to do tonight?", "Bugun kechqurun nima qilmoqchisiz?", "I'm going to … ."),
        speak("Your friend is hungry. What do you say?", "Doʻstingiz och. Nima deysiz?", "I'll cook something for you!"),
        speak("What are you going to do after this lesson?", "Shu darsdan keyin nima qilmoqchisiz?", "I'm going to … . Then I think I'll … ."),
      ],
    },
  }),

  // ── A2-13 Present tenses for the future
  "A2-13": lesson({
    intro: introOf("A2-13"),
    rules: rulesOf("A2-13"),
    examples: [
      group("arr", "Kelishilgan ish — Present Continuous", [ex("I['m meeting] Aziz at six tomorrow.", "Ertaga oltida Aziz bilan uchrashaman."), ex("We['re flying] to Istanbul on Friday.", "Juma kuni Istanbulga uchyapmiz."), ex("What [are] you [doing] this weekend?", "Dam olish kunlari nima qilyapsiz?")]),
      group("tt", "Jadval — Present Simple", [ex("The train [leaves] at nine.", "Poyezd toʻqqizda joʻnaydi."), ex("The film [starts] at seven.", "Film yettida boshlanadi."), ex("What time [does] the shop [open]?", "Doʻkon soat nechada ochiladi?")]),
    ],
    quiz: [
      q("I ___ the doctor at ten tomorrow.", "Ertaga soat oʻnda shifokor qabuliga boraman (yozilganman).", ["'m seeing", "see", "saw"], 0, "Kelishilgan uchrashuv: Present Continuous."),
      q("The train ___ at 8.15.", "Poyezd 8:15 da joʻnaydi (jadval).", ["leaves", "is leave", "leave"], 0, "Jadval: Present Simple, -s bilan."),
      q("What ___ this evening?", "Bugun kechqurun nima qilyapsiz?", ["are you doing", "do you doing", "you are doing"], 0, "Reja haqida savol: are you doing."),
      q("What time ___ the museum close?", "Muzey soat nechada yopiladi?", ["does", "is", "do"], 0, "Jadval boʻyicha: What time does … close?"),
      q("They ___ for dinner on Sunday.", "Ular yakshanba kuni kechki ovqatga kelishyapti.", ["are coming", "comes", "is coming"], 0, "they + are coming."),
      q("My classes ___ at nine every day.", "Darslarim har kuni toʻqqizda boshlanadi.", ["start", "are start", "starts"], 0, "Jadval, koʻplik: start."),
      q("We ___ to Samarkand next week.", "Kelasi hafta Samarqandga ketyapmiz.", ["'re going", "goes", "is going"], 0, "we + are going."),
      q("Qaysi gap toʻgʻri?", "Ertaga Malika bilan uchrashaman.", ["I'm meeting Malika tomorrow.", "I meeting Malika tomorrow.", "I am meet Malika tomorrow."], 0, "am + -ing."),
    ],
    practice: {
      translate: [
        tr("Ertaga tish shifokoriga boraman (kelishilgan).", "I'm seeing the dentist tomorrow.", "I am seeing the dentist tomorrow.", "I'm going to the dentist tomorrow."),
        tr("Konsert soat sakkizda boshlanadi.", "The concert starts at eight.", "The concert begins at eight.", "The concert starts at 8."),
        tr("Shanba kuni nima qilyapsiz?", "What are you doing on Saturday?"),
        tr("Akam kelasi oyda uylanyapti.", "My brother is getting married next month."),
      ],
      fix: [
        fix("I meet my friends tonight.", "I'm meeting my friends tonight.", "Kelishilgan uchrashuv — Present Continuous."),
        fix("When the plane lands?", "When does the plane land?", "Jadval boʻyicha: When does … land?"),
        fix("We go to a wedding on Saturday.", "We're going to a wedding on Saturday.", "Kelishilgan reja — Present Continuous."),
        fix("Are you work tomorrow?", "Are you working tomorrow?", "are + feʼl + -ing."),
      ],
      order: [order("Our plane leaves at half past six."), order("Who are you meeting after school?"), order("The shop closes early on Fridays.")],
      speaking: [
        speak("What are you doing this weekend?", "Bu dam olish kunlari nima qilyapsiz?", "I'm … on Saturday. On Sunday I'm … ."),
        speak("What time does your first lesson start?", "Birinchi darsingiz soat nechada boshlanadi?", "It starts at … ."),
        speak("Are you meeting your friends tomorrow?", "Ertaga doʻstlaringiz bilan uchrashyapsizmi?", "Yes, I am. We're … . / No, I'm not."),
      ],
    },
  }),

  // ── A2-14 Phrasal verbs
  "A2-14": lesson({
    intro: introOf("A2-14"),
    rules: rulesOf("A2-14"),
    examples: [
      group("daily", "Kundalik", [ex("I [get up] at seven.", "Yettida turaman."), ex("Please [come in].", "Iltimos, kiring."), ex("[Turn off] the TV, please.", "Televizorni oʻchiring, iltimos.")]),
      group("clothes", "Kiyim", [ex("[Put on] your coat. It's cold.", "Paltongizni kiying. Sovuq."), ex("[Take off] your shoes, please.", "Tuflingizni yeching, iltimos.")]),
      group("look", "look for / look after / come back", [ex("I'm [looking for] my keys.", "Kalitlarimni qidiryapman."), ex("She [looks after] her little brother.", "U ukasiga qaraydi."), ex("[Come back] soon!", "Tez qaytib keling!")]),
      group("it", "it / them — oʻrtada", [ex("The TV is on. [Turn it off].", "Televizor yoniq. Uni oʻchiring."), ex("Here are your shoes. [Put them on].", "Mana tuflingiz. Kiying.")]),
    ],
    quiz: [
      q("I ___ at seven every day.", "Har kuni yettida turaman.", ["get up", "get on", "get off"], 0, "Uyqudan turmoq — get up."),
      q("It's cold. ___ your coat.", "Sovuq. Paltongizni kiying.", ["Put on", "Take off", "Turn on"], 0, "Kiymoq — put on."),
      q("I'm looking ___ my phone.", "Telefonimni qidiryapman.", ["for", "after", "at"], 0, "Qidirmoq — look for."),
      q("The music is loud. Turn ___, please.", "Musiqa baland. Uni oʻchiring.", ["off it", "it off", "it of"], 1, "Olmosh oʻrtada: turn it off."),
      q("Please ___ down.", "Iltimos, oʻtiring.", ["sit", "sat", "seat"], 0, "Oʻtirmoq — sit down."),
      q("My grandmother looks ___ my little sister.", "Buvim singlimga qaraydi.", ["after", "for", "on"], 0, "Gʻamxoʻrlik qilmoq — look after."),
      q("Don't ___! You can do it.", "Taslim boʻlmang! Siz uddalaysiz.", ["give up", "give out", "get up"], 0, "Taslim boʻlmoq — give up."),
      q("Qaysi gap toʻgʻri?", "Tuflingizni yeching.", ["Take off your shoes.", "Take your shoes of.", "Take out your shoes."], 0, "Yechmoq — take off."),
    ],
    practice: {
      translate: [
        tr("Chiroqni yoqing, iltimos.", "Turn on the light, please.", "Please turn on the light.", "Turn the light on, please.", "Please turn the light on."),
        tr("Nimani qidiryapsiz?", "What are you looking for?"),
        tr("Itingizga kim qaraydi?", "Who looks after your dog?"),
        tr("U (ayol) soat oltida qaytib keladi.", "She will come back at six.", "She'll come back at six.", "She comes back at six."),
      ],
      fix: [
        fix("Please turn off it.", "Please turn it off.", "Olmosh (it) ikki boʻlak orasiga: turn it off."),
        fix("I look for my wallet now.", "I'm looking for my wallet now.", "now — Present Continuous."),
        fix("She looks after for her grandmother.", "She looks after her grandmother.", "look after — for siz."),
        fix("Put off your coat. It's warm here.", "Take off your coat. It's warm here.", "Yechmoq — take off."),
      ],
      order: [order("Please put your hat on."), order("When are you coming back?"), order("My son never gives up.")],
      speaking: [
        speak("What time do you get up on Sundays?", "Yakshanba kunlari soat nechada turasiz?", "I get up at … ."),
        speak("Who looks after you when you are ill?", "Kasal boʻlganingizda sizga kim qaraydi?", "My mother looks after me."),
        speak("What do you do when you come back home?", "Uyga qaytgach nima qilasiz?", "I take off my shoes, then I … ."),
      ],
    },
  }),

  // ── A2-15 Present Perfect: ever / never
  "A2-15": lesson({
    intro: introOf("A2-15"),
    rules: rulesOf("A2-15"),
    examples: [
      group("exp", "Hayotiy tajriba", [ex("I['ve been] to Samarkand.", "Men Samarqandda boʻlganman."), ex("She['s seen] this film three times.", "U bu filmni uch marta koʻrgan."), ex("We['ve visited] Bukhara twice.", "Biz Buxoroda ikki marta boʻlganmiz.")]),
      group("ever", "ever / never", [ex("[Have] you [ever tried] green tea?", "Hech koʻk choy ichib koʻrganmisiz?"), ex("I['ve never eaten] sushi.", "Men hech qachon sushi yemaganman."), ex("[Has] he [ever ridden] a horse?", "U hech ot minganmi?")]),
      group("short", "Qisqa javob", [ex("Have you ever flown? — Yes, I [have].", "Hech samolyotda uchganmisiz? — Ha."), ex("Has she been to Paris? — No, she [hasn't].", "U Parijda boʻlganmi? — Yoʻq.")]),
      group("gone", "been yoki gone", [ex("Aziz [has been] to Moscow. He's at home now.", "Aziz Moskvada boʻlgan. Hozir uyda."), ex("Aziz [has gone] to Moscow. He isn't here.", "Aziz Moskvaga ketgan. U bu yerda yoʻq.")]),
    ],
    quiz: [
      q("___ you ever been to London?", "Hech Londonda boʻlganmisiz?", ["Have", "Did", "Are"], 0, "Present Perfect savoli: Have you ever…?"),
      q("I have never ___ sushi.", "Men hech qachon sushi yemaganman.", ["eat", "ate", "eaten"], 2, "have + V3: eaten."),
      q("My uncle ___ visited Japan twice.", "Amakim Yaponiyada ikki marta boʻlgan.", ["has", "have", "is"], 0, "my uncle = he: has + V3."),
      q("Have you ever ___ a horse?", "Hech ot minganmisiz?", ["ridden", "rode", "ride"], 0, "ride — rode — ridden: V3."),
      q("Has he ever been to Japan? — No, he ___.", "Yoʻq.", ["hasn't", "didn't", "isn't"], 0, "Qisqa javob: No, he hasn't."),
      q("I've ___ been to Paris.", "Men hech qachon Parijda boʻlmaganman.", ["never", "ever", "not ever"], 0, "Hech qachon — never."),
      q("Aziz isn't here. He's ___ to the shop.", "Aziz bu yerda yoʻq. U doʻkonga ketgan.", ["gone", "been", "went"], 0, "Ketgan, hali qaytmagan — gone."),
      q("Qaysi gap toʻgʻri?", "Men Buxoroda boʻlganman.", ["I've been to Bukhara.", "I've went to Bukhara.", "I've be to Bukhara."], 0, "have + been (V3)."),
    ],
    practice: {
      translate: [
        tr("Men hech qachon samolyotda uchmaganman.", "I have never flown.", "I've never flown.", "I've never been on a plane.", "I have never been on a plane."),
        tr("Siz hech osh pishirganmisiz?", "Have you ever cooked plov?", "Have you ever made plov?"),
        tr("U (ayol) Londonda ikki marta boʻlgan.", "She has been to London twice.", "She's been to London twice."),
        tr("Ular hech qachon qor koʻrmagan.", "They have never seen snow.", "They've never seen snow."),
      ],
      fix: [
        fix("I have saw this film.", ["I have seen this film.", "I've seen this film."], "have + V3: seen."),
        fix("Have your parents ever went abroad?", "Have your parents ever been abroad?", "Borganmisiz? — have … been (went emas)."),
        fix("She has never ate fish.", "She has never eaten fish.", "eat — V3: eaten."),
        fix("My parents has been to Turkey.", "My parents have been to Turkey.", "Koʻplik (they) — have."),
      ],
      order: [order("Has your sister ever met a famous person?"), order("I have never lost my passport."), order("We have visited many interesting places.")],
      speaking: [
        speak("Have you ever been to another country?", "Hech boshqa davlatda boʻlganmisiz?", "Yes, I have. I've been to … . / No, I haven't."),
        speak("Have you ever eaten Japanese food?", "Hech yapon taomini yeganmisiz?", "Yes, I have. / No, I've never eaten it."),
        speak("Have you ever seen a famous person?", "Hech mashhur odamni koʻrganmisiz?", "Yes, I have. I've seen … . / No, I've never seen one."),
      ],
    },
  }),

  // ── A2-16 Present Perfect: just / already / yet
  "A2-16": lesson({
    intro: introOf("A2-16"),
    rules: rulesOf("A2-16"),
    examples: [
      group("result", "Natija hozir koʻrinib turibdi", [ex("I['ve lost] my keys.", "Kalitlarimni yoʻqotib qoʻydim."), ex("Aziz [has broken] his arm.", "Aziz qoʻlini sindirib oldi."), ex("Look! It['s stopped] raining.", "Qarang! Yomgʻir toʻxtadi.")]),
      group("just", "just / already", [ex("I['ve just had] lunch.", "Hozirgina tushlik qildim."), ex("She['s already finished] her homework.", "U uy vazifasini allaqachon tugatdi."), ex("The rain [has just stopped].", "Yomgʻir hozirgina toʻxtadi.")]),
      group("yet", "yet — inkor va savolda", [ex("We [haven't eaten] [yet].", "Biz hali ovqatlanmadik."), ex("[Have] you [done] your homework [yet]?", "Uy vazifangizni qildingizmi?"), ex("He [hasn't called yet].", "U hali qoʻngʻiroq qilmadi.")]),
    ],
    quiz: [
      q("I'm not hungry. I've ___ had lunch.", "Och emasman. Hozirgina tushlik qildim.", ["just", "yet", "ever"], 0, "Hozirgina — just."),
      q("Have you finished your work ___?", "Ishingizni tugatdingizmi?", ["yet", "just", "never"], 0, "Savol oxirida — yet."),
      q("She hasn't called ___.", "U hali qoʻngʻiroq qilmadi.", ["yet", "already", "just"], 0, "Inkor oxirida — yet."),
      q("We've ___ seen this film. Let's watch another one.", "Bu filmni allaqachon koʻrganmiz. Boshqasini koʻraylik.", ["already", "yet", "ever"], 0, "Allaqachon — already."),
      q("Oh no! I ___ my phone.", "Voy! Telefonimni yoʻqotib qoʻydim.", ["'ve lost", "have lose", "losed"], 0, "have + V3: lost."),
      q("The bus has just ___.", "Avtobus hozirgina joʻnab ketdi.", ["left", "leave", "leaved"], 0, "leave — left — left."),
      q("I haven't ___ my homework yet.", "Uy vazifamni hali qilmadim.", ["done", "did", "do"], 0, "do — did — done: V3."),
      q("Qaysi gap toʻgʻri?", "Men uni hali oʻqimadim.", ["I haven't read it yet.", "I have read it yet.", "I haven't read yet it."], 0, "Inkor + yet gap oxirida."),
    ],
    practice: {
      translate: [
        tr("Men hozirgina uygʻondim.", "I've just woken up.", "I have just woken up.", "I've just got up.", "I have just got up."),
        tr("Ular allaqachon ketishdi.", "They have already left.", "They've already left.", "They have already gone."),
        tr("Xatni yozib boʻldingizmi?", "Have you written the letter yet?"),
        tr("Film hali boshlanmadi.", "The film hasn't started yet.", "The film has not started yet."),
      ],
      fix: [
        fix("I have already ate.", ["I have already eaten.", "I've already eaten."], "have + V3: eaten."),
        fix("Has the postman came yet?", "Has the postman come yet?", "come — V3: come."),
        fix("I didn't finish yet.", "I haven't finished yet.", "yet bilan — Present Perfect."),
        fix("We have just now arrived.", ["We have just arrived.", "We've just arrived."], "just — «hozirgina», now kerak emas."),
      ],
      order: [order("Have you cleaned your room yet?"), order("My father has already paid the bill."), order("Our teacher has just come in.")],
      speaking: [
        speak("Have you had breakfast today?", "Bugun nonushta qildingizmi?", "Yes, I've already had breakfast. / No, not yet."),
        speak("What have you just done?", "Hozirgina nima qildingiz?", "I've just … ."),
        speak("Have you done your homework yet?", "Uy vazifangizni qildingizmi?", "Yes, I've already done it. / No, I haven't done it yet."),
      ],
    },
  }),

  // ── A2-17 Present Perfect: for / since
  "A2-17": lesson({
    intro: introOf("A2-17"),
    rules: rulesOf("A2-17"),
    examples: [
      group("for", "for — qancha vaqtdan beri", [ex("I['ve lived] here [for] ten years.", "Bu yerda oʻn yildan beri yashayman."), ex("We['ve known] Malika [for] five years.", "Malikani besh yildan beri taniymiz."), ex("She['s been] ill [for] three days.", "U uch kundan beri kasal.")]),
      group("since", "since — qachondan beri", [ex("He['s worked] here [since] 2020.", "U bu yerda 2020-yildan beri ishlaydi."), ex("I['ve been] here [since] Monday.", "Dushanbadan beri shu yerdaman."), ex("They['ve been] married [since] May.", "Ular maydan beri turmush qurgan.")]),
      group("how", "How long…?", [ex("[How long have] you [lived] here?", "Bu yerda qachondan beri yashaysiz?"), ex("[How long has] she [had] this car?", "Bu mashina unda qachondan beri bor?"), ex("For six years. / Since 2019.", "Olti yildan beri. / 2019-yildan beri.")]),
    ],
    quiz: [
      q("I've lived in Tashkent ___ ten years.", "Toshkentda oʻn yildan beri yashayman.", ["for", "since", "from"], 0, "Davomiylik — for."),
      q("She has worked here ___ 2019.", "U bu yerda 2019-yildan beri ishlaydi.", ["since", "for", "from"], 0, "Boshlanish nuqtasi — since."),
      q("___ have you known Aziz?", "Azizni qachondan beri taniysiz?", ["How long", "How much", "When"], 0, "Qachondan beri? — How long."),
      q("I ___ him for five years.", "Uni besh yildan beri taniyman.", ["'ve known", "know", "knew"], 0, "Hali davom etayapti: Present Perfect."),
      q("We've been here ___ Monday.", "Dushanbadan beri shu yerdamiz.", ["since", "for", "ago"], 0, "Kun — boshlanish nuqtasi: since."),
      q("He ___ ill for three days.", "U uch kundan beri kasal (hali ham).", ["has been", "is", "was"], 0, "Hali davom etayapti: has been."),
      q("How long have you ___ this phone?", "Bu telefon sizda qachondan beri bor?", ["had", "have", "has"], 0, "have — had — had: V3."),
      q("Qaysi gap toʻgʻri?", "Men bu yerda ikki yildan beri ishlayman.", ["I've worked here for two years.", "I work here for two years.", "I've worked here since two years."], 0, "Present Perfect + for."),
    ],
    practice: {
      translate: [
        tr("Men bu kompaniyada uch yildan beri ishlayman.", "I have worked for this company for three years.", "I've worked for this company for three years.", "I have worked in this company for three years.", "I've worked in this company for three years."),
        tr("Ular yanvardan beri shu yerda yashaydi.", "They have lived here since January.", "They've lived here since January."),
        tr("U (erkak) qancha vaqtdan beri ingliz tilini oʻrganadi?", "How long has he studied English?", "How long has he learned English?", "How long has he learnt English?", "~How long has he been learning English?", "~How long has he been studying English?"),
        tr("Ertalabdan beri hech narsa yemadim.", "I haven't eaten anything since the morning.", "I haven't eaten anything since morning.", "I haven't eaten since the morning."),
      ],
      fix: [
        fix("I live here since 2018.", ["I have lived here since 2018.", "I've lived here since 2018."], "…dan beri — Present Perfect."),
        fix("She has been a teacher since ten years.", "She has been a teacher for ten years.", "Davomiylik (ten years) — for."),
        fix("We have known each other for 2015.", "We have known each other since 2015.", "Boshlangan payt (2015) — since."),
        fix("How long are you married?", "How long have you been married?", "How long + Present Perfect."),
      ],
      order: [order("My grandparents have lived in Khiva for years."), order("It has been cold since Sunday."), order("I have had this watch since my birthday.")],
      speaking: [
        speak("How long have you lived in your town?", "Shahringizda qachondan beri yashaysiz?", "I've lived there for … years. / since … ."),
        speak("How long have you known your best friend?", "Eng yaqin doʻstingizni qachondan beri taniysiz?", "I've known him / her for … ."),
        speak("How long have you studied English?", "Ingliz tilini qachondan beri oʻrganasiz?", "I've studied English for … / since … ."),
      ],
    },
  }),

  // ── A2-18 Present Perfect vs Past Simple
  "A2-18": lesson({
    intro: introOf("A2-18"),
    rules: rulesOf("A2-18"),
    examples: [
      group("pp", "Present Perfect — vaqt aytilmagan", [ex("I['ve been] to Rome.", "Men Rimda boʻlganman."), ex("She['s lost] her bag.", "U sumkasini yoʻqotib qoʻydi."), ex("We['ve lived] here since 2020.", "Biz bu yerda 2020-yildan beri yashaymiz.")]),
      group("ps", "Past Simple — aniq vaqt", [ex("I [went] to Rome in 2019.", "2019-yilda Rimga bordim."), ex("She [lost] her bag yesterday.", "U kecha sumkasini yoʻqotdi."), ex("We [lived] in Bukhara for two years.", "Biz Buxoroda ikki yil yashadik.")]),
      group("dialog", "Suhbatda ikkalasi", [ex("Have you ever been to Rome? — Yes, I [have].", "Hech Rimda boʻlganmisiz? — Ha."), ex("When [did] you [go]? — I [went] last summer.", "Qachon bordingiz? — Oʻtgan yozda.")]),
    ],
    quiz: [
      q("I ___ Aziz yesterday.", "Kecha Azizni koʻrdim.", ["saw", "have seen", "seen"], 0, "yesterday — Past Simple."),
      q("Have you ever ___ to Paris?", "Hech Parijda boʻlganmisiz?", ["been", "went", "go"], 0, "have + V3: been."),
      q("When ___ you arrive?", "Qachon keldingiz?", ["did", "have", "are"], 0, "When? — Past Simple: did."),
      q("I ___ my keys. I can't open the door.", "Kalitimni yoʻqotib qoʻydim, eshikni ocholmayman.", ["'ve lost", "lose", "have lose"], 0, "Hozirgi natija: have + V3."),
      q("She ___ in London in 2015.", "U 2015-yilda Londonda yashagan.", ["lived", "has lived", "have lived"], 0, "in 2015 — aniq vaqt: Past Simple."),
      q("I've ___ him three times this week.", "Bu hafta uni uch marta koʻrdim.", ["seen", "saw", "see"], 0, "this week (tugamagan) — have + V3."),
      q("We ___ this film last night.", "Bu filmni kecha kechqurun koʻrdik.", ["watched", "have watched", "has watched"], 0, "last night — Past Simple."),
      q("Qaysi gap toʻgʻri?", "U ikki kun oldin keldi.", ["He came two days ago.", "He has come two days ago.", "He has came two days ago."], 0, "ago — Past Simple."),
    ],
    practice: {
      translate: [
        tr("Bu kitobni oʻqiganman. Uni oʻtgan yili oʻqiganman.", "I have read this book. I read it last year.", "I've read this book. I read it last year."),
        tr("U (ayol) qachon keldi?", "When did she come?", "When did she arrive?"),
        tr("Ular kecha kinoga borishdi.", "They went to the cinema yesterday.", "Yesterday they went to the cinema."),
        tr("Hech tuya minganmisiz? — Ha, oʻtgan yozda mindim.", "Have you ever ridden a camel? — Yes, I rode one last summer.", "Have you ever ridden a camel? — Yes, I rode a camel last summer."),
      ],
      fix: [
        fix("We have bought this car in 2020.", "We bought this car in 2020.", "Aniq vaqt (in 2020) — Past Simple."),
        fix("When have they got married?", "When did they get married?", "When bilan — Past Simple."),
        fix("I lose my passport. I can't travel!", ["I've lost my passport. I can't travel!", "I have lost my passport. I can't travel!"], "Natijasi hozir (sayohat qila olmayman) — Present Perfect."),
        fix("He has left two hours ago.", "He left two hours ago.", "ago bilan — Past Simple."),
      ],
      order: [order("Have you ever been to a concert?"), order("She started this job last month."), order("I have just seen your brother.")],
      speaking: [
        speak("Have you ever been to a concert? When did you go?", "Hech konsertda boʻlganmisiz? Qachon borgansiz?", "Yes, I have. I went … ago."),
        speak("What have you done today?", "Bugun nimalar qildingiz?", "I've … . I've also … ."),
        speak("What did you do last weekend?", "Oʻtgan dam olish kunlari nima qildingiz?", "I … ."),
      ],
    },
  }),

  // ── A2-19 What's it like?
  "A2-19": lesson({
    intro: introOf("A2-19"),
    rules: rulesOf("A2-19"),
    examples: [
      group("like", "What … like?", [ex("[What's] your new teacher [like]? — She's very kind.", "Yangi oʻqituvchingiz qanday? — Juda mehribon."), ex("[What was] the weather [like]? — It was sunny.", "Ob-havo qanday edi? — Quyoshli edi."), ex("[What are] your neighbours [like]? — They're friendly.", "Qoʻshnilaringiz qanday? — Samimiy odamlar.")]),
      group("look", "What does … look like?", [ex("[What does] he [look like]? — He's tall with dark hair.", "U qanaqa koʻrinishda? — Baland boʻyli, sochi qora."), ex("[What does] your sister [look like]? — She has long hair.", "Singlingiz qanaqa koʻrinishda? — Sochi uzun.")]),
      group("how", "How is…? / What does … like?", [ex("[How is] your mother? — She's fine, thanks.", "Onangiz qalay? — Yaxshi, rahmat."), ex("What does Aziz [like]? — He likes football.", "Aziz nimani yoqtiradi? — Futbolni.")]),
    ],
    quiz: [
      q("What's your new school ___? — It's big and modern.", "Yangi maktabingiz qanday?", ["like", "likes", "as"], 0, "What … like? — like oxirida."),
      q("What ___ the weather like yesterday?", "Kecha ob-havo qanday edi?", ["was", "did", "is"], 0, "yesterday — was."),
      q("What does your brother look ___? — He's tall.", "Akangiz qanaqa koʻrinishda?", ["like", "as", "at"], 0, "Tashqi koʻrinish — look like."),
      q("What's Malika like? — ___", "Malika qanday odam?", ["She's very friendly.", "She likes music.", "She's like friendly."], 0, "Javobda like yoʻq: She's friendly."),
      q("How ___ your father? — He's fine, thanks.", "Otangiz qalay?", ["is", "does", "likes"], 0, "Sogʻliq: How is…?"),
      q("What ___ he like? — He likes football.", "U nimani yoqtiradi?", ["does", "is", "was"], 0, "Yoqtirish — feʼl: What does he like?"),
      q("What ___ your parents like? — They're very kind.", "Ota-onangiz qanday odamlar?", ["are", "do", "is"], 0, "parents — koʻplik: are."),
      q("Qaysi savol tashqi koʻrinishni soʻraydi?", undefined, ["What does she look like?", "What does she like?", "How is she?"], 0, "Koʻrinish — look like."),
    ],
    practice: {
      translate: [
        tr("Yangi uyingiz qanday?", "What's your new house like?", "What is your new house like?"),
        tr("Sayohat qanday oʻtdi?", "What was the trip like?", "How was the trip?"),
        tr("Samarqandda ob-havo qanday?", "What's the weather like in Samarkand?", "What is the weather like in Samarkand?"),
        tr("U (ayol) baland boʻyli, sochi qora.", "She is tall with dark hair.", "She's tall with dark hair.", "She is tall with black hair.", "She is tall and has dark hair.", "She is tall and has black hair."),
      ],
      fix: [
        fix("How is your new flat like?", ["What is your new flat like?", "What's your new flat like?"], "Qanday? (tavsif) — What … like?"),
        fix("What does she like? — She is very kind.", "What is she like? — She is very kind.", "Fe'l-atvori — What is she like?"),
        fix("What does your father look? — He is tall.", "What does your father look like? — He is tall.", "Tashqi koʻrinish — look like."),
        fix("What were like your exams?", "What were your exams like?", "like gap oxirida: What were your exams like?"),
      ],
      order: [order("What are the people like in Khiva?"), order("What does your best friend look like?"), order("What was your holiday like?")],
      speaking: [
        speak("What's your town like?", "Shahringiz qanday?", "It's … . There are … ."),
        speak("What does your best friend look like?", "Eng yaqin doʻstingiz qanaqa koʻrinishda?", "He / She is … with … hair."),
        speak("What was the weather like yesterday?", "Kecha ob-havo qanday edi?", "It was … ."),
      ],
    },
  }),

  // ── A2-20 Comparatives, superlatives, as … as
  "A2-20": lesson({
    intro: introOf("A2-20"),
    rules: rulesOf("A2-20"),
    examples: [
      group("much", "much / a bit", [ex("Tashkent is [much bigger] than my town.", "Toshkent mening shahrimdan ancha katta."), ex("This phone is [a bit cheaper].", "Bu telefon biroz arzonroq."), ex("My brother is [a lot taller] than me.", "Akam mendan ancha baland.")]),
      group("as", "as … as", [ex("Aziz is [as tall as] Ali.", "Aziz Ali bilan bir xil boʻyda."), ex("This film is[n't as good as] the book.", "Bu film kitobdek yaxshi emas."), ex("My bag is [as heavy as] yours.", "Sumkam siznikidek ogʻir.")]),
      group("sup", "Orttirma daraja", [ex("It's [the oldest] building in the city.", "Bu shahardagi eng eski bino."), ex("Summer is [the best] season.", "Yoz — eng yaxshi fasl.")]),
    ],
    quiz: [
      q("Moscow is ___ than Tashkent.", "Moskva Toshkentdan ancha katta.", ["much bigger", "very bigger", "more bigger"], 0, "Katta farq: much + -er."),
      q("Aziz is as tall ___ his father.", "Aziz otasi bilan bir xil boʻyda.", ["as", "than", "like"], 0, "as … as."),
      q("This car isn't as ___ as that one.", "Bu mashina anavisidek qimmat emas.", ["expensive", "more expensive", "expensiver"], 0, "as … as ichida oddiy sifat."),
      q("Today is ___ than yesterday.", "Bugun kechagidan issiqroq.", ["hotter", "hoter", "more hot"], 0, "hot → hotter (t ikkilanadi)."),
      q("It's ___ restaurant in the city.", "Bu shahardagi eng yaxshi restoran.", ["the best", "the better", "best"], 0, "Eng yaxshi — the best."),
      q("My English is ___ than last year.", "Ingliz tilim oʻtgan yilgidan yaxshiroq.", ["better", "gooder", "more good"], 0, "good → better."),
      q("This test is a bit ___ than the first one.", "Bu test birinchisidan biroz osonroq.", ["easier", "easyer", "more easy"], 0, "easy → easier."),
      q("Qaysi gap toʻgʻri?", "Mening telefonim siznikidek yangi emas.", ["My phone isn't as new as yours.", "My phone isn't as newer as yours.", "My phone isn't new as yours."], 0, "not as + sifat + as."),
    ],
    practice: {
      translate: [
        tr("Opam mendan ancha katta.", "My sister is much older than me.", "My sister is a lot older than me.", "My sister is much older than I am."),
        tr("Bu yoʻl u yoʻlchalik uzun emas.", "This road isn't as long as that one.", "This road is not as long as that one.", "This road isn't as long as that road."),
        tr("Avtobus taksidan sal arzonroq.", "The bus is a bit cheaper than the taxi.", "The bus is a little cheaper than the taxi.", "A bus is a bit cheaper than a taxi."),
        tr("Bu shahrimizdagi eng baland bino.", "This is the tallest building in our city.", "This is the tallest building in our town.", "This is the highest building in our city."),
      ],
      fix: [
        fix("Our flat is more bigger than yours.", "Our flat is bigger than yours.", "more va -er birga kelmaydi."),
        fix("She is as clever than her mother.", "She is as clever as her mother.", "as … as."),
        fix("This bag is very cheaper.", ["This bag is much cheaper.", "This bag is a lot cheaper."], "Qiyosiy daraja oldidan — much / a lot (very emas)."),
        fix("The weather today is not as warm like yesterday.", "The weather today is not as warm as yesterday.", "as … as (like emas)."),
      ],
      order: [order("Your bag is much heavier than mine."), order("Is Bukhara as old as Samarkand?"), order("This is the most comfortable chair here.")],
      speaking: [
        speak("Is your town bigger or smaller than Tashkent?", "Shahringiz Toshkentdan kattami yoki kichik?", "It's much smaller than Tashkent."),
        speak("Who is the tallest person in your family?", "Oilangizda eng baland boʻyli kim?", "My … is the tallest."),
        speak("Are you as tall as your father?", "Siz otangiz bilan bir xil boʻydamisiz?", "Yes, I'm as tall as him. / No, I'm not as tall as him."),
      ],
    },
  }),
};
