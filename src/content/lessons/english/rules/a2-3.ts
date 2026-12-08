import { ex, formula } from "../../build.ts";
import type { RulesOnly } from "./a2-1.ts";

/** Rules of A2 stations 24–38 (the end of A2). Sources and level rules: see ./a2-1.ts. */
export const a2Rules3: Record<string, RulesOnly> = {
  // ── A2-24 have to / don't have to
  "A2-24": {
    intro: "Majburiyat va uning yoʻqligi: have to — «kerak», don't have to — «shart emas».",
    rules: [
      {
        title: "have to — tashqaridan kelgan majburiyat",
        titleEn: "I have to get up at six.",
        text:
          "Oʻzbek tilida «Oltida turishim kerak» deymiz. Ingliz tilida bunday majburiyatni [have to] + feʼl bildiradi: I [have to] get up at six. Odatda bu majburiyat tashqaridan keladi: qonun, qoida, ish yoki maktab tartibi.\n" +
          "have to oddiy feʼl kabi oʻzgaradi: he / she / it bilan — [has to], oʻtmishda — [had to].",
        formula: formula("Ega", "key:have to / has to", "feʼl"),
        examples: [ex("Doctors [have to] work at night.", "Shifokorlar kechasi ham ishlashi kerak."), ex("She [has to] wear a uniform.", "U forma kiyishi kerak."), ex("Yesterday I [had to] wait for an hour.", "Kecha bir soat kutishimga toʻgʻri keldi.")],
      },
      {
        title: "don't have to — shart emas",
        titleEn: "You don't have to come.",
        text:
          "Inkor va savol do / does / did yordamida yasaladi: You [don't have to] come. — «Kelishingiz shart emas». [Do] you [have to] work on Saturday? Bu inkor taqiq emas — u shunchaki majburiyat yoʻqligini aytadi: xohlasangiz qiling, xohlamasangiz — yoʻq.",
        table: {
          head: ["Gap", "Maʼnosi"],
          rows: [
            ["I have to go.", "Borishim kerak."],
            ["I don't have to go.", "Borishim shart emas (xohlasam boraman)."],
            ["Does he have to work?", "U ishlashi kerakmi?"],
            ["I had to wait.", "Kutishimga toʻgʻri keldi."],
          ],
          enCols: [0],
        },
        warn: "✗ He have to go. ✗ I haven't to go. → ✓ He [has to] go. I [don't have to] go.",
      },
      {
        title: "have got to — ogʻzaki nutqda",
        titleEn: "I've got to go.",
        text:
          "Jonli nutqda, ayniqsa bir martalik majburiyat haqida, inglizlar [have got to] deydi: Look at the time! I['ve got to] go.",
      },
    ],
  },

  // ── A2-25 must / mustn't
  "A2-25": {
    intro: "must — ichki ishonchdan kelgan qatʼiy «kerak», mustn't — «mumkin emas».",
    rules: [
      {
        title: "must — oʻzim muhim deb bilaman",
        titleEn: "I must call my mother.",
        text:
          "[must] ham «kerak» degani, lekin uning ohangi boshqacha: majburiyat koʻpincha gapiruvchining oʻz ichidan, uning shaxsiy fikridan keladi. I [must] call my mother — «Onamga qoʻngʻiroq qilishim kerak (men shunday deb bilaman)».\n" +
          "must modal feʼl: hamma ega bilan bir xil (she must, not she musts), undan keyin to kelmaydi va feʼl sodda shaklda turadi.",
        formula: formula("Ega", "key:must / mustn't", "feʼl"),
        examples: [ex("I [must] study harder.", "Koʻproq oʻqishim kerak."), ex("You [must] see this film. It's great!", "Bu filmni albatta koʻring. Ajoyib!")],
        warn: "✗ I must to go. ✗ She musts… → ✓ I [must] go. She [must]…",
      },
      {
        title: "mustn't — taqiq",
        titleEn: "You mustn't smoke here.",
        text:
          "[mustn't] (must not) — «mumkin emas, qatʼiyan man etiladi»: You [mustn't] smoke here. You [mustn't] be late. Bu — qatʼiy taqiq.\n" +
          "Eng muhim tuzoq: mustn't va don't have to umuman boshqa narsa. You mustn't go — «Borishingiz mumkin emas». You don't have to go — «Borishingiz shart emas».",
        table: {
          head: ["Gap", "Maʼnosi"],
          rows: [
            ["You must come.", "Kelishingiz kerak."],
            ["You mustn't come.", "Kelishingiz mumkin emas (taqiq)."],
            ["You don't have to come.", "Kelishingiz shart emas (ixtiyoriy)."],
          ],
          enCols: [0],
        },
      },
      {
        title: "must yoki have to?",
        titleEn: "inside / outside",
        text:
          "Koʻp hollarda ikkalasi ham toʻgʻri. Farqi nozik: must — gapiruvchining oʻz fikri, have to — tashqi qoida. Savollarda va oʻtmishda inglizlar koʻproq have to ishlatadi: What time [do] we [have to] leave? Yesterday I [had to] work («musted» degan shakl yoʻq).",
      },
    ],
  },

  // ── A2-26 should
  "A2-26": {
    intro: "should — maslahat: «…ganingiz maʼqul, …ishingiz kerak».",
    rules: [
      {
        title: "Maslahat berish",
        titleEn: "You should see a doctor.",
        text:
          "Doʻstimizga «Shifokorga borganing maʼqul» deganimizda buyruq bermayapmiz — maslahat beryapmiz. Ingliz tilida bu yumshoq «kerak»ni [should] bildiradi: You [should] see a doctor. Inkor — [shouldn't]: You [shouldn't] eat so much sugar.\n" +
          "should ham modal feʼl: hamma ega bilan bir xil, to siz, feʼl sodda shaklda.",
        formula: formula("Ega", "key:should / shouldn't", "feʼl"),
        examples: [ex("You [should] sleep more.", "Koʻproq uxlashingiz kerak."), ex("You [shouldn't] drink coffee at night.", "Kechasi qahva ichmaganingiz maʼqul."), ex("We [should] go now. It's late.", "Endi ketganimiz maʼqul. Kech boʻldi.")],
        warn: "✗ You should to go. ✗ He shoulds… → ✓ You [should] go.",
      },
      {
        title: "Fikr soʻrash va bildirish",
        titleEn: "Do you think I should…? I think you should…",
        text:
          "Maslahat soʻrash: [Should] I buy this phone? Yoki yumshoqroq: Do you think I [should]…? Fikr bildirishda koʻpincha I think / I don't think qoʻshiladi: I think you [should] try. I don't think you [should] go. (I think you shouldn't… emas, odatda inkor think ga qoʻshiladi.)",
        table: {
          head: ["Kuch", "Soʻz", "Misol"],
          rows: [
            ["maslahat", "should", "You should rest."],
            ["qatʼiy majburiyat", "must / have to", "You must stop."],
          ],
          enCols: [1, 2],
        },
      },
    ],
  },

  // ── A2-27 Requests, offers, suggestions
  "A2-27": {
    intro: "Muloyim iltimos (Could you…?), yordam taklifi (Shall I…?) va birgalikdagi taklif (Let's…, Why don't we…?).",
    rules: [
      {
        title: "Iltimos: Can you…? / Could you…?",
        titleEn: "Could you help me, please?",
        text:
          "A1 da Can you…? bilan iltimos qilishni oʻrgandik. [Could you…?] — undan ham muloyimroq, ayniqsa notanish odamga yoki katta iltimosda: [Could you] open the window, please? Bu yerdagi could oʻtmishni emas, nazokatni bildiradi.\n" +
          "Narsa soʻrash: [Can I have]…? / [Could I have]…? — Could I have the bill, please?",
        examples: [ex("[Could you] help me with this bag?", "Bu sumkani koʻtarishga yordam bera olasizmi?"), ex("[Could I] use your phone, please?", "Telefoningizdan foydalansam boʻladimi?")],
        warn: "✗ Could you to help me? ✗ You could help me? → ✓ [Could you] help me?",
      },
      {
        title: "Yordam taklifi: I'll… / Shall I…?",
        titleEn: "Shall I carry your bag?",
        text:
          "Kimgadir yordam taklif qilishning ikki yoʻli bor. Qatʼiy: I['ll] carry your bag. Savol shaklida, roziligini soʻrab: [Shall I] carry your bag? — «Sumkangizni koʻtarib beraymi?». Shall I…? — «…aymi?» degan oʻzbekcha shaklning aynan oʻzi.",
        examples: [ex("[Shall I] open the window?", "Derazani ochaymi?"), ex("It's dark. [Shall I] turn on the light?", "Qorongʻi. Chiroqni yoqaymi?")],
      },
      {
        title: "Birgalikdagi taklif",
        titleEn: "Let's… / Shall we…? / Why don't we…?",
        text:
          "Oʻzimizni ham qoʻshib taklif qilishning uch yoʻli: [Let's] go to the cinema. [Shall we] go to the cinema? [Why don't we] go to the cinema? Uchalasi ham «Kinoga boraylikmi?» degan maʼnoni beradi.\n" +
          "Javoblar: Good idea! / Yes, let's. / Sorry, I can't.",
        table: {
          head: ["Vazifa", "Ibora", "Javob"],
          rows: [
            ["iltimos", "Could you…?", "Sure. / Of course."],
            ["yordam taklifi", "Shall I…?", "Yes, please. / No, thanks."],
            ["birgalikda taklif", "Let's… / Shall we…?", "Good idea!"],
            ["taklif", "Why don't we…?", "OK, let's."],
          ],
          enCols: [1, 2],
        },
      },
    ],
  },

  // ── A2-28 may / might
  "A2-28": {
    intro: "Ehtimol: «…shi mumkin, balki» — may va might.",
    rules: [
      {
        title: "Ehtimol, balki",
        titleEn: "It might rain tomorrow.",
        text:
          "will — ishonch: «Ertaga yomgʻir yogʻadi». [might] va [may] — ehtimol: «Ertaga yomgʻir yogʻishi mumkin». Oʻzbek tilida bu «balki», «…shi mumkin» bilan aytiladi: It [might] rain tomorrow.\n" +
          "Ikkalasi modal feʼl: hamma ega bilan bir xil, to siz, feʼl sodda shaklda. might biroz kamroq ishonchni bildiradi, lekin ogʻzaki nutqda farqi juda kichik.",
        formula: formula("Ega", "key:might / may", "feʼl"),
        examples: [ex("I [might] go to the party.", "Balki ziyofatga borarman."), ex("Take an umbrella. It [may] rain.", "Soyabon oling. Yomgʻir yogʻishi mumkin."), ex("She [might] be at home now.", "U hozir uyda boʻlishi mumkin.")],
      },
      {
        title: "Inkor va savol",
        titleEn: "I might not come. Do you think…?",
        text:
          "Inkor: [might not], [may not] — «…masligi mumkin»: I [might not] come tomorrow. Might you…? degan savol juda kam ishlatiladi; oʻrniga Do you think … will…? deyiladi: Do you think it'll rain? — It [might].",
        table: {
          head: ["Ishonch", "Gap", "Oʻzbekcha"],
          rows: [
            ["100%", "It will rain.", "Yomgʻir yogʻadi."],
            ["≈ 50%", "It might rain.", "Yomgʻir yogʻishi mumkin."],
            ["≈ 50%", "It might not rain.", "Yomgʻir yogʻmasligi ham mumkin."],
            ["0%", "It won't rain.", "Yomgʻir yogʻmaydi."],
          ],
          enCols: [1],
        },
        tip: "may ning yana bir maʼnosi — rasmiy ruxsat: May I come in? — «Kirsam maylimi?».",
      },
    ],
  },

  // ── A2-29 Infinitive of purpose
  "A2-29": {
    intro: "Nima uchun? — to + feʼl bilan maqsadni aytamiz: I went to the shop to buy bread.",
    rules: [
      {
        title: "Maqsad — to + feʼl",
        titleEn: "I went to the shop to buy bread.",
        text:
          "Oʻzbek tilida maqsadni «-gani», «… uchun» bildiradi: «Non olgani doʻkonga bordim». Ingliz tilida bu vazifani [to] + feʼl bajaradi: I went to the shop [to buy] bread. U «Nega? Nima uchun?» degan savolga javob beradi.",
        formula: formula("Gap", "key:to", "feʼl"),
        examples: [ex("I'm saving money [to buy] a car.", "Mashina olish uchun pul yigʻyapman."), ex("She went to London [to study] English.", "U ingliz tilini oʻrganish uchun Londonga ketdi."), ex("Why did you call? — [To ask] about the party.", "Nega qoʻngʻiroq qildingiz? — Ziyofat haqida soʻrash uchun.")],
      },
      {
        title: "for emas, to",
        titleEn: "to buy, not for buy",
        text:
          "Oʻzbekchadagi «uchun» soʻzi inglizcha for ga oʻxshab tuyuladi, lekin feʼl oldidan for ishlatilmaydi. Feʼl bilan — to: [to buy]. Ot bilan esa for: I went to the shop [for] bread.",
        warn: "✗ I went there for buy bread. ✗ for to buy → ✓ I went there [to buy] bread. / I went there [for] bread.",
      },
    ],
  },

  // ── A2-30 First Conditional
  "A2-30": {
    intro: "Haqiqiy shart: «Agar … boʻlsa, … boʻladi» — if + Present Simple, will.",
    rules: [
      {
        title: "Agar … boʻlsa — real imkoniyat",
        titleEn: "If it rains, I'll stay at home.",
        text:
          "First Conditional kelajakdagi real, boʻlishi mumkin boʻlgan vaziyat va uning natijasi haqida. Gap ikki qismdan iborat: shart (if…) va natija. Shart qismida — Present Simple, natija qismida — will: [If] it [rains], I['ll stay] at home.\n" +
          "Oʻzbekchada ham shart qismida kelasi zamon ishlatilmaydi: «Agar yomgʻir yogʻsa» — «yogʻadigan boʻlsa» emas. Ingliz tilida ham if dan keyin will qoʻyilmaydi.",
        formula: formula("key:If", "Present Simple,", "key:will", "feʼl"),
        examples: [ex("[If] you [study], you['ll pass] the exam.", "Agar oʻqisangiz, imtihondan oʻtasiz."), ex("[If] we [don't hurry], we['ll be] late.", "Shoshilmasak, kechikamiz."), ex("I['ll call] you [if] I [have] time.", "Vaqtim boʻlsa, sizga qoʻngʻiroq qilaman.")],
        warn: "✗ If it will rain, I'll stay at home. → ✓ If it [rains], I'll stay at home.",
      },
      {
        title: "Tartib va vergul",
        titleEn: "If…, … / … if …",
        text:
          "Shart qismi boshda yoki oxirda tura oladi. Boshda tursa, undan keyin vergul qoʻyiladi: If I see Aziz, I'll tell him. Oxirda tursa — vergul kerak emas: I'll tell Aziz if I see him.\n" +
          "Savol: What [will] you [do] if you don't pass? — «Oʻtmasangiz, nima qilasiz?».",
      },
      {
        title: "Umumiy haqiqat: if + Present Simple",
        titleEn: "If you heat ice, it melts.",
        text:
          "Har doim, qonuniyat sifatida boʻladigan narsalar haqida ikkala qismda ham Present Simple ishlatiladi: If you heat ice, it melts. — «Muzni isitsangiz, eriydi». If I drink coffee at night, I can't sleep. Buni baʼzan «Zero Conditional» deyishadi.",
        tip: "if — «agar» (boʻlishi noaniq), when — «…ganda» (aniq boʻladi): When I get home, I'll call you.",
      },
    ],
  },

  // ── A2-31 Future time clauses
  "A2-31": {
    intro: "when, as soon as, before, after, until dan keyin kelajak haqida ham Present Simple.",
    rules: [
      {
        title: "Vaqt ergash gapida will yoʻq",
        titleEn: "I'll call you when I get home.",
        text:
          "First Conditional dagi qoida vaqt bogʻlovchilari bilan ham ishlaydi: [when], [as soon as], [before], [after], [until] dan keyin, kelajak haqida gapirayotgan boʻlsak ham, Present Simple keladi. Natija qismida esa will: I['ll call] you [when] I [get] home.\n" +
          "Oʻzbek tilida ham xuddi shunday: «Uyga yetganimda qoʻngʻiroq qilaman» — «yetadiganimda» demaymiz.",
        formula: formula("will …", "key:when / as soon as / until", "Present Simple"),
        examples: [ex("I'll phone you [as soon as] I [arrive].", "Yetib borishim bilan sizga qoʻngʻiroq qilaman."), ex("Wait here [until] I [come] back.", "Men qaytib kelgunimcha shu yerda kuting."), ex("[Before] you [go], close the window.", "Ketishingizdan oldin derazani yoping.")],
        warn: "✗ I'll call you when I will get home. → ✓ I'll call you when I [get] home.",
      },
      {
        title: "Bogʻlovchilar maʼnosi",
        titleEn: "when, as soon as, until, before, after",
        text: "Har bir bogʻlovchi vaqtning oʻziga xos nuqtasini koʻrsatadi.",
        table: {
          head: ["Soʻz", "Maʼnosi", "Misol"],
          rows: [
            ["when", "…ganda", "when I see him"],
            ["as soon as", "…ishi bilanoq", "as soon as she arrives"],
            ["until", "…gunicha", "until the rain stops"],
            ["before", "…dan oldin", "before you leave"],
            ["after", "…dan keyin", "after I finish work"],
          ],
          enCols: [0, 2],
        },
      },
    ],
  },

  // ── A2-32 used to
  "A2-32": {
    intro: "Oʻtmishdagi odat va holat: «avval … edim, endi unday emas» — used to.",
    rules: [
      {
        title: "Avval shunday edi, endi emas",
        titleEn: "I used to live in Samarkand.",
        text:
          "[used to] + feʼl — oʻtmishda doimiy boʻlgan, lekin endi yoʻq odat yoki holat: I [used to] live in Samarkand — «Ilgari Samarqandda yashardim (endi u yerda yashamayman)». Oʻzbek tilidagi «-ar edim» shakliga juda mos: «Bolaligimda koʻp suzar edim» — When I was a child, I [used to] swim a lot.\n" +
          "used to hamma ega bilan bir xil, feʼl sodda shaklda keladi.",
        formula: formula("Ega", "key:used to", "feʼl"),
        examples: [ex("I [used to] play football every day.", "Har kuni futbol oʻynar edim."), ex("My grandfather [used to] work in a factory.", "Bobom zavodda ishlar edi."), ex("There [used to] be a cinema here.", "Bu yerda avval kinoteatr bor edi.")],
      },
      {
        title: "Inkor va savol",
        titleEn: "I didn't use to… / Did you use to…?",
        text:
          "Inkor va savolda did yordam beradi va used dagi d tushib qoladi: I [didn't use to] like fish. [Did] you [use to] have long hair? Javob: Yes, I did. / No, I didn't.",
        examples: [ex("I [didn't use to] drink coffee.", "Avval qahva ichmas edim."), ex("[Did] you [use to] walk to school?", "Maktabga piyoda borarmidingiz?")],
        warn: "✗ I use to play. (hozir haqida) → ✓ I usually play. Hozirgi odat — usually + Present Simple; used to faqat oʻtmish uchun.",
      },
    ],
  },

  // ── A2-33 Defining relative clauses
  "A2-33": {
    intro: "who, which, that, where — qaysi odam yoki narsa haqida gapirayotganimizni aniqlab beruvchi gaplar.",
    rules: [
      {
        title: "Ikki gapni bittaga ulash",
        titleEn: "the man who lives next door",
        text:
          "Oʻzbek tilida «Qoʻshnimiz boʻlib yashaydigan odam» deymiz — tasvir otdan oldin keladi. Ingliz tilida esa tasvir otdan keyin, alohida gapcha bilan beriladi va u nisbiy olmosh bilan boshlanadi: the man [who] lives next door.\n" +
          "Bu gapcha «qaysi?» degan savolga javob beradi: The book is good. (Qaysi kitob?) You gave it to me. → The book [that] you gave me is good.",
        table: {
          head: ["Kim / nima", "Olmosh", "Misol"],
          rows: [
            ["odam", "who / that", "the girl who sings"],
            ["narsa, hayvon", "which / that", "the bus which goes to the centre"],
            ["joy", "where", "the café where we met"],
          ],
          enCols: [1, 2],
        },
      },
      {
        title: "Olmosh egani almashtiradi",
        titleEn: "the man who lives — not who he lives",
        text:
          "who / which / that gapchada eganing oʻrnini egallaydi, shuning uchun he, she, it qayta qoʻshilmaydi: That's the man [who] lives next door — «who he lives» emas.",
        examples: [ex("I have a friend [who] speaks French.", "Fransuzcha gapiradigan doʻstim bor."), ex("This is the phone [which] I bought yesterday.", "Bu men kecha olgan telefon."), ex("This is the school [where] I studied.", "Bu men oʻqigan maktab.")],
        warn: "✗ the man who he lives here ✗ the book which it is on the table → ✓ the man [who] lives here, the book [which] is on the table.",
        tip: "Toʻldiruvchi haqida boʻlsa, olmoshni tushirib qoldirish mumkin: the phone (which) I bought — ikkalasi ham toʻgʻri.",
      },
    ],
  },

  // ── A2-34 Verb + two objects
  "A2-34": {
    intro: "Kimga va nimani: give him a book / give a book to him.",
    rules: [
      {
        title: "Ikki toʻldiruvchi",
        titleEn: "I gave Malika a book.",
        text:
          "give, send, show, buy, tell, lend kabi feʼllar ikki narsani talab qiladi: kimga va nimani. Oʻzbek tilida buni qoʻshimchalar ajratadi: «Malika-ga kitob-ni berdim». Ingliz tilida qoʻshimcha yoʻq, shuning uchun rolni soʻz tartibi belgilaydi.\n" +
          "Birinchi yoʻl: feʼl + kimga + nimani — I gave [Malika] [a book]. Ikkinchi yoʻl: feʼl + nimani + to / for + kimga — I gave [a book] [to Malika].",
        table: {
          head: ["Tartib", "Misol", "Oʻzbekcha"],
          rows: [
            ["kimga + nimani", "I sent my mother a letter.", "Onamga xat yubordim."],
            ["nimani + to + kimga", "I sent a letter to my mother.", "Onamga xat yubordim."],
            ["nimani + for + kimga", "I bought some flowers for her.", "Unga gul sotib oldim."],
          ],
          enCols: [1],
        },
      },
      {
        title: "it / them boʻlsa — to bilan",
        titleEn: "Give it to me.",
        text:
          "Narsa it yoki them olmoshi boʻlsa, ikkinchi yoʻl afzal: Give [it to me]. — «Give me it» deyilmaydi. Here are the keys. Give [them to] your father.\n" +
          "buy, get, make bilan to emas, for keladi: I bought a present [for] Aziz.",
        warn: "✗ I gave to Malika the book. ✗ Give me it. → ✓ I gave Malika the book. Give [it to me].",
      },
    ],
  },

  // ── A2-35 Adjective + preposition
  "A2-35": {
    intro: "Sifat va uning doimiy hamrohi: good at, interested in, afraid of.",
    rules: [
      {
        title: "Sifatning doimiy hamrohi",
        titleEn: "good at, interested in, afraid of",
        text:
          "Ayrim sifatlar ortidan doim maʼlum bir predlog ergashib yuradi. Oʻzbek tilida bu vazifani kelishik qoʻshimchasi bajaradi: «matematika-ga qiziqaman», «it-dan qoʻrqaman». Ingliz tilida esa predlog sifat bilan birga yodlanadi — ular juftlik sifatida yashaydi.\n" +
          "Predlogni oʻzbekcha qoʻshimchadan tarjima qilib topib boʻlmaydi: «-ga qiziqaman» — interested [in] (to emas).",
        table: {
          head: ["Sifat + predlog", "Misol", "Oʻzbekcha"],
          rows: [
            ["good at", "She's good at maths.", "matematikani yaxshi biladi"],
            ["bad at", "I'm bad at singing.", "qoʻshiq aytishga noʻnoqman"],
            ["interested in", "I'm interested in history.", "tarixga qiziqaman"],
            ["afraid of", "He's afraid of dogs.", "itlardan qoʻrqadi"],
            ["proud of", "We're proud of you.", "siz bilan faxrlanamiz"],
            ["angry with", "Are you angry with me?", "mendan jahlingiz chiqdimi?"],
            ["different from", "My sister is different from me.", "mendan farq qiladi"],
            ["married to", "She's married to a doctor.", "shifokorga turmushga chiqqan"],
            ["full of", "The room was full of people.", "odamlarga toʻla edi"],
          ],
          enCols: [0, 1],
        },
        warn: "✗ interested about, ✗ good in maths, ✗ afraid from → ✓ interested [in], good [at], afraid [of].",
      },
      {
        title: "Predlogdan keyin — -ing",
        titleEn: "good at swimming",
        text:
          "Predlogdan keyin feʼl kelsa, u -ing shaklida boʻladi: She's good at [swimming]. I'm interested in [learning] Chinese. I'm afraid of [flying].",
      },
    ],
  },

  // ── A2-36 Verb + preposition
  "A2-36": {
    intro: "Feʼl va uning predlogi: listen to, wait for, look at.",
    rules: [
      {
        title: "Feʼlning doimiy predlogi",
        titleEn: "listen to music, wait for a bus",
        text:
          "Sifatlar kabi, koʻp feʼllar ham oʻz predlogi bilan yuradi. Oʻzbekchada «musiqa tingla» deymiz — predlog yoʻq; inglizchada esa listen [to] music. «Avtobusni kuting» — wait [for] the bus.\n" +
          "Bu juftliklarni bitta soʻz kabi yodlang — predlogsiz ular chala eshitiladi.",
        table: {
          head: ["Feʼl + predlog", "Misol", "Oʻzbekcha"],
          rows: [
            ["listen to", "Listen to me!", "meni tinglang"],
            ["wait for", "I'm waiting for a bus.", "avtobus kutyapman"],
            ["look at", "Look at this photo.", "bu suratga qarang"],
            ["look for", "I'm looking for my keys.", "kalitlarimni qidiryapman"],
            ["talk to / about", "Talk to him about it.", "u bilan bu haqda gaplashing"],
            ["think about / of", "I'm thinking about you.", "siz haqingizda oʻylayapman"],
            ["belong to", "This bag belongs to me.", "bu sumka meniki"],
            ["ask for", "He asked for water.", "suv soʻradi"],
            ["depend on", "It depends on the weather.", "ob-havoga bogʻliq"],
          ],
          enCols: [0, 1],
        },
        warn: "✗ listen music, ✗ wait the bus → ✓ [listen to] music, [wait for] the bus.",
      },
      {
        title: "Predlogsiz feʼllar",
        titleEn: "call somebody, enter the room",
        text:
          "Teskari tuzoq ham bor: oʻzbekchada «-ga» qoʻshimchasi boʻlsa ham, ingliz feʼli predlog olmaydi. «Menga qoʻngʻiroq qiling» — Call [me] (call to me emas). «Xonaga kirdi» — He entered the room. «Uyga kelmoq» — come [home].",
        warn: "✗ Call to me. ✗ I phoned to my mother. → ✓ [Call me]. I [phoned] my mother.",
      },
    ],
  },

  // ── A2-37 Reflexive pronouns
  "A2-37": {
    intro: "Oʻzim, oʻzing, oʻzi: myself, yourself, himself.",
    rules: [
      {
        title: "Harakat oʻziga qaytadi",
        titleEn: "I cut myself.",
        text:
          "Baʼzan harakatni bajaruvchi va harakat yoʻnalgan kishi bir odam boʻladi. Oʻzbek tilida bunda «oʻz» soʻzi ishlatiladi: «Oʻzimni kesib oldim». Ingliz tilida esa maxsus olmoshlar bor — ular -self (birlik) yoki -selves (koʻplik) bilan tugaydi: I cut [myself].",
        table: {
          head: ["Ega", "Oʻzlik olmoshi", "Oʻzbekcha"],
          rows: [
            ["I", "myself", "oʻzim(ni)"],
            ["you (bitta)", "yourself", "oʻzing(ni), oʻzingiz(ni)"],
            ["he", "himself", "oʻzi(ni) (erkak)"],
            ["she", "herself", "oʻzi(ni) (ayol)"],
            ["it", "itself", "oʻzi(ni) (narsa)"],
            ["we", "ourselves", "oʻzimiz(ni)"],
            ["you (koʻp)", "yourselves", "oʻzingiz(ni)"],
            ["they", "themselves", "oʻzlari(ni)"],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "«Oʻzim qildim» va by myself",
        titleEn: "I made it myself. I live by myself.",
        text:
          "Bu olmoshlar taʼkid uchun ham ishlatiladi: I made this cake [myself] — «Bu tortni oʻzim pishirdim (hech kim yordam bermadi)». [by myself] — «yolgʻiz, oʻzim»: I live [by myself].\n" +
          "Ayrim feʼllar oʻzbekchada oʻzlik shaklida boʻlsa ham, inglizchada bu olmoshni olmaydi: wash, dress, feel, relax — I washed (I washed myself emas, odatda). Enjoy esa aksincha talab qiladi: Enjoy [yourself]! — «Maza qiling!».",
        examples: [ex("She looked at [herself] in the mirror.", "U oynada oʻziga qaradi."), ex("Help [yourselves]!", "Olinglar, tortinmanglar!"), ex("They built the house [themselves].", "Ular uyni oʻzlari qurishdi.")],
        warn: "✗ hisself, ✗ theirselves → ✓ [himself], [themselves].",
        tip: "each other — «bir-birini»: They love each other. They love themselves esa — «Ular oʻzlarini yaxshi koʻradi».",
      },
    ],
  },

  // ── A2-38 before, during, after, until
  "A2-38": {
    intro: "Vaqt predloglari: before, during, after, until, for va while.",
    rules: [
      {
        title: "Oldin, davomida, keyin",
        titleEn: "before the film, during the film, after the film",
        text:
          "Vaqtni bir chiziq deb tasavvur qiling, voqea esa uning ustidagi kesma. [before] — kesmadan oldin, [during] — kesmaning ichida, [after] — undan keyin. Oʻzbek tilida bular «-dan oldin», «… davomida», «-dan keyin».\n" +
          "Bu predloglardan keyin ot keladi: before lunch, during the lesson, after work.",
        table: {
          head: ["Predlog", "Misol", "Oʻzbekcha"],
          rows: [
            ["before", "before breakfast", "nonushtadan oldin"],
            ["during", "during the lesson", "dars davomida"],
            ["after", "after work", "ishdan keyin"],
            ["until", "until Friday", "jumagacha"],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "during, while yoki for?",
        titleEn: "during the film, while I was eating, for two hours",
        text:
          "Uchtasi ham «… davomida» deb tarjima qilinadi, lekin har biri boshqa narsa bilan yuradi. [during] + ot: during the film. [while] + gap (ega + feʼl): while I was eating. [for] + davomiylik (qancha vaqt): for two hours.",
        examples: [ex("I fell asleep [during] the film.", "Film paytida uxlab qoldim."), ex("He called [while] I was cooking.", "Men ovqat pishirayotganimda u qoʻngʻiroq qildi."), ex("We played tennis [for] two hours.", "Ikki soat tennis oʻynadik.")],
        warn: "✗ during two hours ✗ during I was eating → ✓ [for] two hours, [while] I was eating.",
      },
      {
        title: "before / after + -ing, until",
        titleEn: "after finishing work, until six",
        text:
          "before va after dan keyin feʼl kelsa — -ing: [Before going] to bed, I read a book. [After finishing] work, she went home.\n" +
          "[until] — «…gacha»: harakat shu nuqtagacha davom etib, keyin toʻxtaydi: I worked [until] six. Wait [until] I come back.",
        warn: "✗ before to go, ✗ after to eat → ✓ [before going], [after eating].",
      },
    ],
  },

  // ── A2-39 Be able to (2026-12-08: added in the learner-side audit, next free id)
  "A2-39": {
    intro: "can ning yordamchisi: can faqat ikki shaklga ega (can, could), qolgan joylarda be able to ishlatiladi.",
    rules: [
      {
        title: "can ning kelasi zamoni yoʻq",
        titleEn: "I'll be able to help you tomorrow.",
        text:
          "Oʻzbekchada «qila olaman», «qila olaman (ertaga)», «qila oldim» — hammasi bitta «ola-» bilan yasaladi. Ingliz tilida esa [can] ning faqat ikki shakli bor: can va could. will can, to can deb boʻlmaydi. Bunday joylarda [be able to] + feʼl ishlatiladi: I [will be able to] help you tomorrow — «Ertaga sizga yordam bera olaman».\n" +
          "Inkori: I [won't be able to] come — «Kela olmayman».",
        formula: formula("Ega", "will / won't", "key:be able to", "feʼl"),
        examples: [ex("I'll [be able to] drive next year.", "Kelasi yil mashina hayday olaman."), ex("She [won't be able to] come to the party.", "U ziyofatga kela olmaydi.")],
        warn: "✗ I will can help you. → ✓ I [will be able to] help you.",
      },
      {
        title: "Oʻtmishda: could yoki was able to?",
        titleEn: "It was hard, but I was able to finish.",
        text:
          "Oʻtmishdagi umumiy qobiliyat haqida — [could]: I could swim when I was six. Lekin bir martalik, qiyin vaziyatda «uddaladim, eplay oldim» demoqchi boʻlsak — [was / were able to]: The test was difficult, but I [was able to] answer every question.\n" +
          "Inkorda ikkalasi ham boʻladi: I [couldn't] / [wasn't able to] sleep last night.",
        table: {
          head: ["", "Umumiy qobiliyat", "Bir martalik natija"],
          rows: [
            ["tasdiq", "could", "was / were able to"],
            ["inkor", "couldn't", "couldn't / wasn't able to"],
          ],
          enCols: [1, 2],
        },
        examples: [ex("The road was closed, but we [were able to] find another way.", "Yoʻl yopiq edi, lekin boshqa yoʻl topa oldik."), ex("I [wasn't able to] call you yesterday.", "Kecha sizga qoʻngʻiroq qila olmadim.")],
        warn: "✗ The exam was hard, but I could pass it. → ✓ …but I [was able to] pass it (bir martalik natija).",
      },
      {
        title: "Boshqa feʼllardan keyin ham",
        titleEn: "I'd like to be able to swim.",
        text:
          "can dan oldin to, might yoki have qoʻyib boʻlmaydi — bu oʻrinlarda ham [be able to] keladi: I'd like to [be able to] swim — «Suza olishni xohlardim». You might [be able to] get a ticket. I [haven't been able to] call my grandmother this week.",
        examples: [ex("I want to [be able to] speak English with tourists.", "Turistlar bilan inglizcha gaplasha olishni xohlayman."), ex("We [haven't been able to] find a flat yet.", "Hali kvartira topa olmadik.")],
        tip: "Qoida oddiy: can — hozir, could — oʻtmishdagi umumiy qobiliyat. Boshqa hamma joyda — be able to.",
      },
    ],
  },
};
