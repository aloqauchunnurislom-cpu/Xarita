import { ex, formula } from "../../build.ts";
import type { RulesOnly } from "./a2-1.ts";

/** Rules of B1 stations 11–20 (plan docs/reja.md §4 U2). Sources and level rules: see ./b1-1.ts. */
export const b1Rules2: Record<string, RulesOnly> = {
  // ── B1-11 Verb + -ing or to: remember, stop, try
  "B1-11": {
    intro: "Baʼzi feʼllar -ing bilan bir maʼno, to bilan boshqa maʼno beradi: remember, forget, stop, try.",
    rules: [
      {
        title: "Ikki yuzli feʼllar",
        titleEn: "I stopped smoking. / I stopped to smoke.",
        text:
          "A2 da biz enjoy faqat -ing, want esa faqat to bilan kelishini oʻrgandik. Endi kichik, lekin juda muhim guruh: bu feʼllar ikkala shakl bilan ham keladi, ammo maʼno tubdan oʻzgaradi. Oʻzbek tilida bu farq butunlay boshqa soʻzlar bilan aytiladi, shuning uchun eʼtiborli boʻling.\n" +
          "[stop + -ing] — ishni toʻxtatmoq: He [stopped smoking] — «U chekishni tashladi». [stop + to] — biror narsa qilish uchun toʻxtamoq: He [stopped to smoke] — «U chekib olish uchun toʻxtadi».",
        table: {
          head: ["Feʼl", "+ -ing", "+ to"],
          rows: [
            ["remember", "oʻtmishdagi ishni eslamoq: I remember meeting her.", "qilishni unutmaslik: Remember to lock the door."],
            ["forget", "qilganini unutmoq: I'll never forget seeing the sea.", "qilishni unutmoq: I forgot to call you."],
            ["stop", "toʻxtatmoq, tashlamoq: Stop talking!", "…ish uchun toʻxtamoq: We stopped to rest."],
            ["try", "sinab koʻrmoq: Try adding some salt.", "harakat qilmoq: I tried to open it, but I couldn't."],
          ],
          enCols: [],
        },
      },
      {
        title: "remember va forget: vaqt yoʻnalishi",
        titleEn: "Remember to… / I remember …ing",
        text:
          "Oson eslab qolish usuli: [to] — oldinga, bajarilishi kerak boʻlgan ishga qaraydi; [-ing] — orqaga, boʻlib oʻtgan ishga qaraydi. Remember [to buy] bread — «non olishni unutmang» (hali olinmagan). I remember [buying] bread — «non olganimni eslayman» (allaqachon olingan).",
        examples: [ex("Please [remember to send] me the photos.", "Iltimos, suratlarni yuborishni unutmang."), ex("I [remember visiting] this town as a child.", "Bolaligimda bu shaharga kelganimni eslayman."), ex("She [forgot to turn] off the oven.", "U pechni oʻchirishni unutdi.")],
        warn: "✗ I stopped to smoke last year (tashladim maʼnosida). → ✓ I [stopped smoking] last year.",
      },
      {
        title: "like, love, hate, start, begin — farqi kam",
        titleEn: "It started to rain. / It started raining.",
        text:
          "Baʼzi feʼllarda ikkala shakl deyarli bir xil maʼno beradi: It [started to rain] = It [started raining]. I [like swimming] = I [like to swim]. Lekin [would like] doim to bilan: I['d like to] go.",
        tip: "Shubha boʻlsa, oʻzingizdan soʻrang: ish allaqachon boʻlganmi (-ing) yoki hali oldindami (to)?",
      },
    ],
  },

  // ── B1-12 Tell / ask / want someone to
  "B1-12": {
    intro: "Birovdan nimadir qilishni istash, soʻrash, buyurish: want / ask / tell + kimdir + to + feʼl.",
    rules: [
      {
        title: "Kimdir + to + feʼl",
        titleEn: "I want you to help me.",
        text:
          "Oʻzbek tilida «Yordam berishingizni xohlayman» deymiz — fikr bitta gapda, «-ishingizni» qoʻshimchasi bilan. Ingliz tilida bu qolip uch boʻlakdan iborat: feʼl + [kimdir] + [to] + feʼl. I [want you to help] me. Kimdir — olmosh boʻlsa, obyekt shaklida: me, you, him, her, us, them.\n" +
          "Bu qolip bilan keladigan feʼllar: want, would like, ask («soʻramoq»), tell («aytmoq, buyurmoq»), expect, invite, remind, advise, allow.",
        formula: formula("Ega", "key:want / ask / tell", "key:kimdir", "key:to", "feʼl"),
        examples: [ex("My mother [wants me to] become a doctor.", "Onam shifokor boʻlishimni xohlaydi."), ex("The teacher [told us to] open our books.", "Oʻqituvchi kitoblarimizni ochishimizni aytdi."), ex("Can I [ask you to] close the door?", "Eshikni yopishingizni soʻrasam boʻladimi?")],
        warn: "✗ I want that you help me. ✗ I want you help me. → ✓ I [want you to help] me. Ingliz tilida «that» bilan emas, to bilan.",
      },
      {
        title: "Inkor: not to",
        titleEn: "He told me not to worry.",
        text:
          "«…masligini» degan maʼno uchun [not] to dan oldin qoʻyiladi: The doctor [told him not to] eat sugar — «Shifokor unga shakar yemaslikni aytdi». My parents [asked me not to] be late.",
        table: {
          head: ["Feʼl", "Misol", "Maʼnosi"],
          rows: [
            ["would like", "I'd like you to meet my sister.", "Singlim bilan tanishishingizni istardim."],
            ["remind", "Remind me to buy milk.", "Sut olishni eslatib qoʻying."],
            ["invite", "They invited us to stay.", "Ular bizni qolishga taklif qilishdi."],
            ["tell … not to", "She told me not to wait.", "U menga kutmaslikni aytdi."],
          ],
          enCols: [1],
        },
        tip: "make va let bu qoidaga boʻysunmaydi: My mum [made me] clean my room. Let [me] help you (to yoʻq).",
      },
    ],
  },

  // ── B1-13 Modals: obligation, permission, advice
  "B1-13": {
    intro: "Majburiyat, ruxsat va maslahat — hozirda va oʻtmishda: must, have to, needn't, be allowed to, should.",
    rules: [
      {
        title: "Majburiyat va uning yoʻqligi",
        titleEn: "must · have to · don't have to · needn't",
        text:
          "A2 da must (ichki ishonch) va have to (tashqi qoida) farqini oʻrgandik. Endi ularga bir yangi rang qoʻshiladi — [needn't] va [don't need to]: «kerak emas, zarurati yoʻq». You [needn't] bring anything — «Hech narsa olib kelishingiz shart emas». Bu don't have to bilan deyarli bir maʼnoda.\n" +
          "Oʻtmishda must ning oʻz shakli yoʻq, shuning uchun [had to] ishlatiladi: I [had to] work late yesterday.",
        table: {
          head: ["Maʼno", "Hozir", "Oʻtmish"],
          rows: [
            ["kerak", "I must / have to go.", "I had to go."],
            ["shart emas", "You don't have to / needn't come.", "You didn't have to / didn't need to come."],
            ["mumkin emas", "You mustn't / can't park here.", "We couldn't / weren't allowed to park there."],
          ],
          enCols: [1, 2],
        },
      },
      {
        title: "Ruxsat: can, could, be allowed to",
        titleEn: "Are we allowed to use phones?",
        text:
          "Ruxsat soʻrash va berish uchun [can] va muloyimroq [could]: [Can] I sit here? [Could] I leave early? Qoida yoki qonun boʻyicha ruxsatni aytganda — [be allowed to]: In our school we [aren't allowed to] use phones. Oʻtmishda: was / were allowed to, couldn't.",
        examples: [ex("[Are] we [allowed to] take photos here?", "Bu yerda suratga olishga ruxsat bormi?"), ex("When I was young, I [wasn't allowed to] stay out late.", "Yoshligimda kechgacha koʻchada qolishga ruxsat yoʻq edi."), ex("You [needn't] wash the dishes. I'll do it.", "Idishlarni yuvishingiz shart emas. Men yuvaman.")],
      },
      {
        title: "Maslahat: should, ought to, had better",
        titleEn: "You ought to rest. You'd better hurry.",
        text:
          "Maslahat uchun [should] ning rasmiyroq egizagi bor — [ought to]: You [ought to] see a doctor = You [should] see a doctor. ought to faqat tasdiqda koʻproq ishlatiladi; inkor va savolda should qulayroq.\n" +
          "Maslahat ogohlantirishga aylansa — «shunday qilganingiz maʼqul, aks holda yomon boʻladi» — [had better] ishlatiladi, jonli nutqda qisqa shakli ['d better]: You['d better] hurry, or you'll miss the bus. Inkori — [had better not]. Shakli oʻtgan zamonga oʻxshasa ham, maʼnosi hozir va kelajak haqida; undan keyin feʼl to siz keladi.",
        examples: [ex("You['d better] charge your phone before the trip.", "Safardan oldin telefoningizni quvvatlab olganingiz maʼqul."), ex("We['d better not] be late for the exam.", "Imtihonga kechikmaganimiz maʼqul.")],
        warn: "✗ You mustn't come — agar «shart emas» demoqchi boʻlsangiz. → ✓ You [needn't] / [don't have to] come. mustn't — taqiq!",
        tip: "Uch eshikni tasavvur qiling: must — eshik ochiq, kirish shart; needn't — eshik ochiq, xohlasangiz kirasiz; mustn't — eshik qulf.",
      },
    ],
  },

  // ── B1-14 Must be / can't be / might be
  "B1-14": {
    intro: "Taxmin qilish: «boʻlsa kerak» — must be, «boʻlishi mumkin emas» — can't be, «balki» — might be.",
    rules: [
      {
        title: "Dalilga qarab xulosa",
        titleEn: "She must be tired.",
        text:
          "Oʻzbekchada «U charchagan boʻlsa kerak», «Bu rost boʻlishi mumkin emas», «Balki u uydadir» deymiz — bu taxmin, dalilga suyangan xulosa. Ingliz tilida ishonch darajasiga qarab uch modal ishlatiladi.\n" +
          "[must be] — 90 % ishonch, «aniq shunday boʻlsa kerak»: She worked all night. She [must be] tired. [can't be] — 90 % ishonch, «boʻlishi mumkin emas»: That [can't be] Aziz. He's in London. [might / may / could be] — 50 %, «balki»: He [might be] at the gym.",
        table: {
          head: ["Ishonch", "Modal", "Misol"],
          rows: [
            ["deyarli aniq «ha»", "must", "The lights are on. They must be at home."],
            ["ehtimol", "might / may / could", "She isn't answering. She might be busy."],
            ["deyarli aniq «yoʻq»", "can't", "He's only ten. He can't be a driver."],
          ],
          enCols: [2],
        },
      },
      {
        title: "must ning inkori — can't",
        titleEn: "It can't be true.",
        text:
          "Taxminda must ning qarama-qarshisi mustn't emas, [can't]: That story [can't be] true. mustn't faqat taqiq bildiradi. Bu oʻzbek oʻquvchilarining eng koʻp uchraydigan xatolaridan biri.\n" +
          "Modal + be + -ing — hozir davom etayotgan ish haqida taxmin: He [must be sleeping] — «U uxlayotgan boʻlsa kerak».",
        examples: [ex("You've been travelling all day. You [must be] hungry.", "Kun boʻyi yoʻldasiz. Qorningiz och boʻlsa kerak."), ex("This bag [can't be] mine. Mine is black.", "Bu sumka meniki boʻlishi mumkin emas. Meniki qora."), ex("Aziz isn't here. He [might be] in the library.", "Aziz bu yerda yoʻq. Balki kutubxonadadir.")],
        warn: "✗ It mustn't be true. → ✓ It [can't be] true.",
        tip: "Detektivdek oʻylang: dalil kuchli boʻlsa — must / can't, dalil kam boʻlsa — might.",
      },
    ],
  },

  // ── B1-15 Should have / could have / might have
  "B1-15": {
    intro: "Oʻtmishga qarab: afsus (should have), imkon (could have) va taxmin (must / might have).",
    rules: [
      {
        title: "Afsus va tanqid: should have + V3",
        titleEn: "I should have listened to you.",
        text:
          "Oʻzbekchada «Sizga quloq solishim kerak edi» deganda biz oʻtmishdagi xatoga afsus bildiramiz: quloq solmadik. Ingliz tilida bu [should have] + V3: I [should have listened] to you. Inkori — [shouldn't have] + V3: «…masligim kerak edi»: You [shouldn't have eaten] so much.\n" +
          "Bu qolipda have doim oʻzgarmaydi (has emas!), undan keyin V3 keladi.",
        formula: formula("Ega", "key:should / could / might / must", "key:have", "key:V3"),
        examples: [ex("We [should have left] earlier. Now we're late.", "Ertaroq chiqishimiz kerak edi. Endi kechikdik."), ex("You [shouldn't have told] her the secret.", "Unga sirni aytmasligingiz kerak edi.")],
      },
      {
        title: "Imkon va taxmin: could have, might have, must have",
        titleEn: "He must have forgotten.",
        text:
          "[could have] + V3 — «…ish mumkin edi (lekin qilinmadi)»: You [could have called] me! — «Menga qoʻngʻiroq qilsangiz boʻlardi-ku!» Bu ham afsus, lekin yumshoqroq: imkon bor edi, foydalanilmadi.\n" +
          "Oʻtmish haqida taxmin B1-14 qoidasining oʻtmishdagi egizagi: [must have] + V3 — «…gan boʻlsa kerak», [might have] — «balki …gandir», [can't have] — «…gan boʻlishi mumkin emas».",
        table: {
          head: ["Qolip", "Maʼnosi", "Misol"],
          rows: [
            ["should have + V3", "…ish kerak edi (qilinmadi)", "I should have studied more."],
            ["could have + V3", "…ish mumkin edi (qilinmadi)", "You could have asked me."],
            ["must have + V3", "…gan boʻlsa kerak", "She must have missed the bus."],
            ["might have + V3", "balki …gandir", "He might have forgotten."],
            ["can't have + V3", "…gan boʻlishi mumkin emas", "They can't have finished already."],
          ],
          enCols: [2],
        },
        warn: "✗ I should went. ✗ She must has forgotten. → ✓ I [should have gone]. She [must have forgotten].",
        tip: "Ogʻzaki nutqda have qisqarib «-ʼve» boʻladi: should've, could've. Lekin yozishda hech qachon «should of» deb yozmang.",
      },
    ],
  },

  // ── B1-16 Be used to / get used to
  "B1-16": {
    intro: "Koʻnikish: be used to — «oʻrganib qolganman», get used to — «oʻrganib qolyapman». Bu used to emas!",
    rules: [
      {
        title: "Ikki «used to» — ikki dunyo",
        titleEn: "I used to live… / I'm used to living…",
        text:
          "A2 da [used to] + feʼl — oʻtmishdagi odatni oʻrgandik: I [used to] live in a village — «Ilgari qishloqda yashardim». Endi tashqi koʻrinishi oʻxshash, ammo maʼnosi butunlay boshqa qolip: [be used to] + -ing / ot — «…ga oʻrganib qolgan boʻlmoq, koʻnikmoq».\n" +
          "I'm used to getting up early — «Erta turishga oʻrganib qolganman» (bu men uchun odatiy, qiyin emas). Bu yerda to — predlog, shuning uchun undan keyin feʼl [-ing] shaklida yoki ot keladi.",
        table: {
          head: ["Qolip", "Maʼnosi", "Misol"],
          rows: [
            ["used to + feʼl", "ilgari …ardim (endi yoʻq)", "I used to play chess."],
            ["be used to + -ing / ot", "…ga koʻnikkanman", "I'm used to the cold weather."],
            ["get used to + -ing / ot", "…ga koʻnikyapman / koʻnikdim", "I'm getting used to my new job."],
          ],
          enCols: [2],
        },
      },
      {
        title: "get used to — koʻnikish jarayoni",
        titleEn: "You'll soon get used to it.",
        text:
          "[get used to] koʻnikishning oʻzini, jarayonini bildiradi: avval qiyin edi, asta-sekin osonlashyapti. When I moved to London, I couldn't [get used to] the rain. Don't worry, you'll soon [get used to] driving on the left.",
        examples: [ex("My grandfather [is used to] walking ten kilometres a day.", "Bobom kuniga oʻn kilometr yurishga oʻrganib qolgan."), ex("I [wasn't used to] such spicy food.", "Bunday achchiq taomga oʻrganmagan edim."), ex("She [is getting used to] her new school.", "U yangi maktabiga koʻnikyapti.")],
        warn: "✗ I'm used to get up early. → ✓ I['m used to getting] up early. be used to dan keyin -ing.",
        tip: "Tekshirish: «am / is / are / was / get» bormi? Bor boʻlsa — «koʻnikish», keyin -ing. Yoʻq boʻlsa — eski odat, keyin oddiy feʼl.",
      },
    ],
  },

  // ── B1-17 Indirect questions
  "B1-17": {
    intro: "Muloyim savol: Do you know where…? Could you tell me what time…? — ichki savolda soʻz tartibi oddiy gapdagidek.",
    rules: [
      {
        title: "Savol ichidagi savol",
        titleEn: "Do you know where the station is?",
        text:
          "Notanish odamga «Vokzal qayerda?» deb toʻgʻridan-toʻgʻri soʻrash biroz qoʻpol eshitilishi mumkin. Muloyimroq usul — savolni boshqa ibora ichiga joylash: [Do you know] where the station is? [Could you tell me] what time it is? [I wonder] why she left.\n" +
          "Eng muhim qoida: ichki savolda soʻz tartibi [oddiy gapdagidek] boʻladi — ega oldin, feʼl keyin. Where [is the station]? → Do you know where [the station is]?",
        table: {
          head: ["Toʻgʻri savol", "Muloyim (bilvosita) savol"],
          rows: [
            ["Where is the bank?", "Do you know where the bank is?"],
            ["What time does the film start?", "Could you tell me what time the film starts?"],
            ["Why did she leave?", "Do you know why she left?"],
          ],
          enCols: [0, 1],
        },
        warn: "✗ Do you know where is the bank? ✗ Can you tell me what time does it start? → ✓ …where [the bank is]? …what time [it starts]?",
      },
      {
        title: "do / does / did yoʻqoladi; if — «…mi yoʻqmi»",
        titleEn: "Do you know if he's at home?",
        text:
          "Ichki savolda do / does / did ishlatilmaydi — feʼl oʻzi zamonni koʻrsatadi: What does he want? → I don't know what he [wants]. Savol soʻzi boʻlmagan (ha / yoʻq) savollarda [if] yoki [whether] qoʻshiladi: Is he at home? → Do you know [if] he's at home?",
        examples: [ex("[Could you tell me] where the toilets are?", "Hojatxona qayerdaligini ayta olasizmi?"), ex("[I wonder] what time the shop closes.", "Doʻkon soat nechada yopilarkin."), ex("[Do you know if] the museum is open today?", "Muzey bugun ochiqmi yoki yoʻqligini bilasizmi?")],
        tip: "Ichki savolni oddiy gap deb tasavvur qiling: «…the bank is», «…it starts» — oldiga muloyim «eshik» qoʻyamiz: Do you know…?",
      },
    ],
  },

  // ── B1-18 Question tags
  "B1-18": {
    intro: "Gap oxiridagi qisqa savol: «…, shundaymi?», «…, toʻgʻrimi?» — isn't it?, don't you?, didn't she?",
    rules: [
      {
        title: "«Shundaymi?» ning inglizchasi",
        titleEn: "It's cold today, isn't it?",
        text:
          "Oʻzbekchada fikrimizni tasdiqlatish uchun gap oxiriga «shundaymi?», «toʻgʻrimi?», «-ku?» qoʻshamiz: «Bugun sovuq-ku, a?» Ingliz tilida buning uchun gap oxiriga yordamchi feʼl va olmoshdan iborat [question tag] qoʻyiladi: It's cold today, [isn't it]?\n" +
          "Qoida: gap tasdiq boʻlsa — tag inkor, gap inkor boʻlsa — tag tasdiq. Yordamchi feʼl gapdagisi bilan bir xil boʻladi; agar gapda yordamchi boʻlmasa — do / does / did.",
        table: {
          head: ["Gap", "Tag"],
          rows: [
            ["You're a student,", "aren't you?"],
            ["She doesn't eat meat,", "does she?"],
            ["They went home,", "didn't they?"],
            ["He has finished,", "hasn't he?"],
            ["You can swim,", "can't you?"],
            ["It won't rain,", "will it?"],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "Ohang va istisnolar",
        titleEn: "I'm right, aren't I?",
        text:
          "Ohang muhim: tag pasayib aytilsa — «toʻgʻri-ku, shunday emasmi?» (rozilik kutamiz); koʻtarilib aytilsa — haqiqiy savol (bilmaymiz). Ikki istisnoni eslang: I'm… → [aren't I]? (amn't I emas), Let's… → [shall we]?",
        examples: [ex("Your sister lives in Bukhara, [doesn't she]?", "Opangiz Buxoroda yashaydi, shundaymi?"), ex("You haven't seen my keys, [have you]?", "Kalitlarimni koʻrmadingiz, shundaymi?"), ex("Let's go out tonight, [shall we]?", "Bugun kechqurun chiqaylik, maylimi?")],
        warn: "✗ You like tea, isn't it? → ✓ You like tea, [don't you]? Ingliz tilida «isn't it» hamma joyga yaramaydi — yordamchi gapga mos tanlanadi.",
        tip: "Tag — gapning oynadagi aksi: yordamchi oʻsha, olmosh oʻsha, faqat ishora (tasdiq / inkor) teskari.",
      },
    ],
  },

  // ── B1-19 So do I / neither do I; both / either / neither
  "B1-19": {
    intro: "«Men ham» va «men ham … emas»: So do I / Neither do I; ikki narsa haqida: both, either, neither.",
    rules: [
      {
        title: "Men ham — So do I",
        titleEn: "I love tea. — So do I.",
        text:
          "Oʻzbekchada «Men choyni yaxshi koʻraman. — Men ham» deymiz. Ingliz tilida qisqa «Me too» ham bor, lekin toʻliqroq va chiroyliroq javob — [So] + yordamchi + ega: I love tea. — [So do I]. Inkor gapga «men ham» (…emas) deyish uchun — [Neither] + yordamchi + ega: I don't like coffee. — [Neither do I].\n" +
          "Yordamchi feʼl birinchi gapga qarab tanlanadi: am → so am I, can → so can I, went → so did I.",
        table: {
          head: ["Gap", "Men ham", "Men ham (inkor)"],
          rows: [
            ["I'm hungry.", "So am I.", "—"],
            ["I can't swim.", "—", "Neither can I."],
            ["I went to bed late.", "So did I.", "—"],
            ["I haven't seen it.", "—", "Neither have I."],
          ],
          enCols: [0, 1, 2],
        },
        warn: "✗ I don't like it. — So do I. ✗ Neither I do. → ✓ [Neither do I]. Inkorga — neither, tartib: neither + yordamchi + ega.",
      },
      {
        title: "both, either, neither — ikki narsa haqida",
        titleEn: "Both my brothers are tall.",
        text:
          "Ikki narsa yoki odam haqida gapirganda: [both] — «ikkalasi ham» (tasdiq): [Both] answers are correct. [either] — «ikkisidan biri, qaysi biri boʻlsa ham»: You can sit on [either] chair. [neither] — «ikkalasi ham … emas»: [Neither] answer is correct. Qoʻsh bogʻlovchilar: [both] … [and], [either] … [or], [neither] … [nor].",
        examples: [ex("[Both] my parents are teachers.", "Ota-onamning ikkalasi ham oʻqituvchi."), ex("We can go [either] today [or] tomorrow.", "Bugun yoki ertaga borishimiz mumkin."), ex("[Neither] of the hotels was cheap.", "Mehmonxonalarning hech biri arzon emas edi.")],
        tip: "neither ning oʻzi inkor: Neither of them came (✗ didn't come). Bitta gapda ikkita inkor boʻlmaydi.",
      },
    ],
  },

  // ── B1-20 Relative clauses: whose, where
  "B1-20": {
    intro: "Aniqlovchi ergash gap davomi: whose — «kimningki», where — «qayerdaki», who / that ning tushib qolishi va vergul bilan ajratilgan qoʻshimcha maʼlumot.",
    rules: [
      {
        title: "whose — egalik",
        titleEn: "That's the man whose car was stolen.",
        text:
          "A2 da who, which, that va where bilan odam, narsa va joyni aniqlashni oʻrgandik. [whose] egalikni bildiradi va his / her / their oʻrnini egallaydi: That's the man. His car was stolen. → That's the man [whose] car was stolen — «Mashinasi oʻgʻirlangan odam shu».\n" +
          "Oʻzbek tilida bunday gaplar sifatdosh bilan quriladi: «akasi Londonda yashaydigan qiz» — the girl [whose] brother lives in London.",
        formula: formula("ot", "key:whose", "ot", "feʼl …"),
        examples: [ex("I have a friend [whose] father is a pilot.", "Otasi uchuvchi boʻlgan doʻstim bor."), ex("The woman [whose] bag I found gave me a reward.", "Sumkasini men topib bergan ayol menga mukofot berdi.")],
      },
      {
        title: "who / that / which tushib qolishi",
        titleEn: "The book (that) I bought is great.",
        text:
          "Agar who / that / which ergash gapda [toʻldiruvchi] boʻlsa (yaʼni undan keyin yangi ega kelsa), uni tushirib qoldirish mumkin va jonli nutqda koʻpincha shunday qilinadi: The film [that] we saw was boring = The film we saw was boring. Lekin ega boʻlsa — tushirib boʻlmaydi: The man [who] lives here is a doctor (who majburiy).",
        table: {
          head: ["who / that — toʻldiruvchi (tushirsa boʻladi)", "who / that — ega (majburiy)"],
          rows: [
            ["The girl (who) I met is Laylo.", "The girl who met me is Laylo."],
            ["The cake (that) you made was great.", "The cake that won the prize was great."],
          ],
          enCols: [0, 1],
        },
        warn: "✗ The man who his car was stolen… ✗ The town where I live in… → ✓ The man [whose] car… The town [where] I live (in siz).",
        tip: "whose dan keyin doim ot keladi: whose car, whose sister, whose idea.",
      },
      {
        title: "Vergul bilan: qoʻshimcha maʼlumot",
        titleEn: "My brother, who lives in London, is a doctor.",
        text:
          "Baʼzan ergash gap «qaysi biri?» degan savolga javob bermaydi — kim yoki nima haqida gapirayotganimiz allaqachon maʼlum, biz shunchaki qoʻshimcha maʼlumot qoʻshamiz. Bunday ergash gap ikki tomondan [vergul] bilan ajratiladi, unda faqat [who] (odam) va [which] (narsa) ishlatiladi: that kelmaydi va who / which tushib qolmaydi.\n" +
          "My brother, [who] lives in London, is a doctor — akam bitta, qaysi aka ekanini aniqlash shart emas. Oʻzbekchada buni koʻpincha tire bilan beramiz: «Akam — u Londonda yashaydi — shifokor».",
        examples: [ex("Malika, [who] is my best friend, lives next door.", "Eng yaqin dugonam Malika qoʻshnimizda yashaydi."), ex("Our car, [which] is very old, broke down again.", "Juda eski mashinamiz yana buzildi.")],
        warn: "✗ My father, that is a teacher, plays chess. → ✓ My father, [who] is a teacher, plays chess. Vergul boʻlsa — that emas, who / which.",
        tip: "Vergullar orasidagi qismni olib tashlang: gap baribir toʻliq va tushunarli qolsa, bu — qoʻshimcha maʼlumot.",
      },
    ],
  },
};
