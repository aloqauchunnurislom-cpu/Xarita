import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { introOf, rulesOf } from "./rules/index.ts";

/** B1 stations 11–20: examples, test and practice (plan docs/reja.md §4 U2). Level rules: see ./b1-g1.ts. */
export const b1g2: Record<string, StationLesson> = {
  // ── B1-11 Verb + -ing or to: remember, stop, try
  "B1-11": lesson({
    intro: introOf("B1-11"),
    rules: rulesOf("B1-11"),
    examples: [
      group("rem", "remember / forget", [ex("Did you [remember to lock] the car?", "Mashinani qulflashni unutmadingizmi?"), ex("I'll never [forget meeting] you for the first time.", "Siz bilan birinchi uchrashganimni hech qachon unutmayman."), ex("I [remember losing] my first tooth.", "Birinchi tishim tushganini eslayman.")]),
      group("stop", "stop", [ex("The baby finally [stopped crying].", "Chaqaloq nihoyat yigʻidan toʻxtadi."), ex("We [stopped to buy] some water.", "Suv sotib olish uchun toʻxtadik.")]),
      group("try", "try", [ex("I [tried to lift] the box, but it was too heavy.", "Qutini koʻtarishga urindim, lekin u juda ogʻir edi."), ex("If you can't sleep, [try drinking] warm milk.", "Uxlay olmasangiz, iliq sut ichib koʻring.")]),
    ],
    quiz: [
      q("Don't forget ___ the windows before you go out.", "Chiqishdan oldin derazalarni yopishni unutmang.", ["to close", "closing", "close"], 0, "Bajarilishi kerak boʻlgan ish: forget to."),
      q("I remember ___ to the zoo when I was four.", "Toʻrt yoshimda hayvonot bogʻiga borganimni eslayman.", ["going", "to go", "go"], 0, "Oʻtmishdagi ishni eslash: remember + -ing."),
      q("He stopped ___ when he was forty. He's healthier now.", "U qirq yoshida chekishni tashladi. Hozir sogʻligi yaxshiroq.", ["smoking", "to smoke", "smoke"], 0, "Tashlamoq — stop + -ing."),
      q("On the way home we stopped ___ petrol.", "Uyga ketayotib benzin olish uchun toʻxtadik.", ["to get", "getting", "get"], 0, "…ish uchun toʻxtamoq — stop + to."),
      q("The door won't open. — Try ___ it harder.", "Eshik ochilmayapti. — Qattiqroq itarib koʻring.", ["pushing", "to pushing", "push"], 0, "Sinab koʻrmoq — try + -ing."),
      q("I tried ___ you, but your phone was off.", "Sizga qoʻngʻiroq qilishga urindim, lekin telefoningiz oʻchiq edi.", ["to call", "calling", "call"], 0, "Harakat qildim (lekin boʻlmadi) — try + to."),
      q("Qaysi gap toʻgʻri?", "Sut olishni unutdim.", ["I forgot to buy milk.", "I forgot buying milk.", "I forgot buy milk."], 0, "Qilish kerak edi, qilinmadi — forget + to."),
      q("It started ___ while we were walking.", "Biz yurganimizda yomgʻir yogʻa boshladi.", ["to rain", "rain", "rained"], 0, "start + to (yoki -ing)."),
    ],
    practice: {
      translate: [
        tr("Chiroqni oʻchirishni unutmang.", "Don't forget to turn off the light.", "Remember to turn off the light.", "Don't forget to switch off the light."),
        tr("Bolaligimda bu parkda oʻynaganimni eslayman.", "I remember playing in this park as a child.", "I remember playing in this park when I was a child."),
        tr("Biz dam olish uchun toʻxtadik.", "We stopped to rest.", "We stopped to have a rest."),
        tr("Kalitni topishga harakat qildim, lekin topolmadim.", "I tried to find the key, but I couldn't."),
      ],
      fix: [
        fix("Please stop to make that noise!", "Please stop making that noise!", "Toʻxtatmoq — stop + -ing."),
        fix("I remember to see him at the party last year.", "I remember seeing him at the party last year.", "Oʻtmishni eslash — remember + -ing."),
        fix("Remember locking the door when you leave.", "Remember to lock the door when you leave.", "Qilinishi kerak boʻlgan ish — remember + to."),
        fix("She forgot sending the email, so I sent it.", "She forgot to send the email, so I sent it.", "Qilinmagan ish — forget + to."),
      ],
      order: [order("Did you remember to feed the cat?"), order("Try putting the phone near the window."), order("I'll never forget seeing the mountains.")],
      speaking: [
        speak("What do you often forget to do?", "Koʻpincha nimani qilishni unutasiz?", "I often forget to … . Yesterday I forgot to … ."),
        speak("What do you remember doing as a small child?", "Kichkinaligingizda nima qilganingizni eslaysiz?", "I remember … . I also remember … ."),
        speak("Have you ever tried to stop doing something?", "Biror odatni tashlashga uringanmisiz?", "Yes, I tried to stop … . It was hard, so I tried … ."),
      ],
    },
  }),

  // ── B1-12 Tell / ask / want someone to
  "B1-12": lesson({
    intro: introOf("B1-12"),
    rules: rulesOf("B1-12"),
    examples: [
      group("want", "want / would like", [ex("Dad [wants me to] help him in the garden.", "Dadam bogʻda yordam berishimni xohlaydi."), ex("I['d like you to] read this letter.", "Bu xatni oʻqishingizni istardim.")]),
      group("ask", "ask / tell", [ex("She [asked me to] carry her bag.", "U sumkasini koʻtarishimni soʻradi."), ex("The doctor [told her to] stay in bed.", "Shifokor unga yotib turishni aytdi."), ex("Our teacher [told us not to] use phones.", "Oʻqituvchimiz telefondan foydalanmaslikni aytdi.")]),
      group("other", "remind / invite / expect", [ex("[Remind me to] call my grandmother.", "Buvimga qoʻngʻiroq qilishni eslatib qoʻying."), ex("They [invited us to] stay for dinner.", "Ular bizni kechki ovqatga qolishga taklif qilishdi."), ex("I didn't [expect him to] win.", "Uning yutishini kutmagan edim.")]),
    ],
    quiz: [
      q("My parents want ___ a good university.", "Ota-onam yaxshi universitet tanlashimni xohlaydi.", ["me to choose", "that I choose", "me choose"], 0, "want + kimdir + to."),
      q("The police officer told us ___.", "Politsiyachi bizga toʻxtashni aytdi.", ["to stop", "stop", "stopping"], 0, "tell + kimdir + to."),
      q("Can you ask him ___ me back?", "Undan menga qayta qoʻngʻiroq qilishini soʻray olasizmi?", ["to call", "call", "calling"], 0, "ask + kimdir + to."),
      q("She told me ___ worry.", "U menga xavotir olmaslikni aytdi.", ["not to", "to not", "don't"], 0, "Inkor: not to."),
      q("I'd like ___ meet my parents.", "Ota-onam bilan tanishishingizni istardim.", ["you to", "that you", "you"], 0, "would like + kimdir + to."),
      q("Qaysi gap toʻgʻri?", "Oʻqituvchi bizdan sekinroq gapirishimizni soʻradi.", ["The teacher asked us to speak more slowly.", "The teacher asked us speak more slowly.", "The teacher asked that we to speak more slowly."], 0, "ask + us + to + feʼl."),
      q("Remind ___ to take my medicine.", "Dorimni ichishni eslatib qoʻying.", ["me", "my", "I"], 0, "Feʼldan keyin obyekt shakli: me."),
      q("My boss made me ___ late.", "Rahbarim meni kechgacha ishlatdi.", ["work", "to work", "working"], 0, "make + kimdir + feʼl (to siz)."),
    ],
    practice: {
      translate: [
        tr("Kelishingizni xohlayman.", "I want you to come.", "I would like you to come.", "I'd like you to come."),
        tr("Onam menga non olishni aytdi.", "My mother told me to buy bread.", "My mum told me to buy bread.", "My mother told me to get bread."),
        tr("Ular bizni toʻyga kelishga taklif qilishdi.", "They invited us to come to the wedding."),
        tr("Undan kechikmaslikni soʻradim.", "I asked him not to be late.", "I asked her not to be late."),
      ],
      fix: [
        fix("I want that you listen to me.", "I want you to listen to me.", "want + kimdir + to (that emas)."),
        fix("She asked me open the window.", "She asked me to open the window.", "ask + kimdir + to."),
        fix("The doctor told him to not eat sweets.", "The doctor told him not to eat sweets.", "Inkor: not to."),
        fix("They want I stay at home.", "They want me to stay at home.", "want + me + to."),
      ],
      order: [order("Would you like me to help?"), order("He told us not to touch it."), order("Please remind me to buy stamps.")],
      speaking: [
        speak("What do your parents want you to do in the future?", "Ota-onangiz kelajakda nima qilishingizni xohlaydi?", "They want me to … . My father would like me to … ."),
        speak("What did your teacher ask you to do last lesson?", "Oʻtgan darsda oʻqituvchingiz nima qilishingizni soʻradi?", "She asked us to … and told us not to … ."),
        speak("What do you often ask your friends to do?", "Doʻstlaringizdan koʻpincha nima qilishlarini soʻraysiz?", "I often ask them to … ."),
      ],
    },
  }),

  // ── B1-13 Modals: obligation, permission, advice
  "B1-13": lesson({
    intro: introOf("B1-13"),
    rules: rulesOf("B1-13"),
    examples: [
      group("oblig", "Majburiyat", [ex("Passengers [have to] show their passports here.", "Yoʻlovchilar bu yerda pasportini koʻrsatishi kerak."), ex("I [had to] take a taxi because the metro was closed.", "Metro yopiq edi, shuning uchun taksi olishimga toʻgʻri keldi."), ex("You [needn't] print the ticket. It's on your phone.", "Chiptani chop etish shart emas. U telefoningizda.")]),
      group("perm", "Ruxsat", [ex("Students [are allowed to] use the library at night.", "Talabalarga kechasi kutubxonadan foydalanishga ruxsat berilgan."), ex("[Could] I borrow your dictionary?", "Lugʻatingizni olib tursam boʻladimi?"), ex("We [weren't allowed to] talk during the test.", "Test paytida gaplashishga ruxsat yoʻq edi.")]),
      group("adv", "Maslahat", [ex("You [ought to] drink more water.", "Koʻproq suv ichishingiz kerak."), ex("You [shouldn't] carry so much money.", "Bunchalik koʻp pul olib yurmasligingiz kerak.")]),
    ],
    quiz: [
      q("You ___ bring food. There's a café there.", "Ovqat olib kelishingiz shart emas. U yerda kafe bor.", ["needn't", "mustn't", "don't need"], 0, "Shart emas — needn't (yoki don't need to — to bilan). mustn't — taqiq."),
      q("Are we ___ to use calculators in the exam?", "Imtihonda kalkulyatordan foydalanishga ruxsat bormi?", ["allowed", "allow", "allowing"], 0, "be allowed to."),
      q("Yesterday I ___ get up at five.", "Kecha soat beshda turishimga toʻgʻri keldi.", ["had to", "must", "have to"], 0, "Oʻtmishdagi majburiyat: had to."),
      q("You ___ smoke in the hospital. It's forbidden.", "Kasalxonada chekish mumkin emas. Bu taqiqlangan.", ["mustn't", "needn't", "don't have to"], 0, "Taqiq — mustn't."),
      q("When I was a child, I ___ watch TV after nine.", "Bolaligimda soat toʻqqizdan keyin televizor koʻrishga ruxsat yoʻq edi.", ["wasn't allowed to", "didn't allow to", "mustn't"], 0, "Oʻtmishdagi taqiq: wasn't allowed to."),
      q("You ___ to see a dentist about that tooth.", "U tish uchun tish shifokoriga borishingiz kerak.", ["ought", "should", "must"], 0, "ought to — maslahat (to bilan)."),
      q("Qaysi gap toʻgʻri?", "Shoshilishingiz shart emas edi.", ["You didn't need to hurry.", "You mustn't hurry.", "You needn't to hurry yesterday."], 0, "Oʻtmishda «shart emas edi» — didn't need to."),
      q("___ I open the window? It's very hot.", "Derazani ochsam maylimi? Juda issiq.", ["Could", "Must", "Should to"], 0, "Ruxsat soʻrash — Could I…?"),
    ],
    practice: {
      translate: [
        tr("Bu yerda mashina qoldirishga ruxsat yoʻq.", "You aren't allowed to park here.", "You are not allowed to park here.", "We aren't allowed to park here."),
        tr("Ertaga ishga borishim shart emas.", "I don't have to go to work tomorrow.", "I needn't go to work tomorrow.", "I don't need to go to work tomorrow."),
        tr("Oʻtgan hafta har kuni kech ishlashimga toʻgʻri keldi.", "Last week I had to work late every day.", "I had to work late every day last week."),
        tr("Koʻproq dam olishingiz kerak.", "You ought to rest more.", "You should rest more."),
      ],
      fix: [
        fix("You mustn't bring a towel. The hotel gives you one.", ["You don't need to bring a towel. The hotel gives you one.", "You needn't bring a towel. The hotel gives you one.", "You don't have to bring a towel. The hotel gives you one."], "Shart emas — needn't / don't need to (mustn't — taqiq)."),
        fix("We didn't allowed to go out.", "We weren't allowed to go out.", "be allowed to: weren't allowed to."),
        fix("She musted leave early yesterday.", "She had to leave early yesterday.", "must ning oʻtgan shakli yoʻq — had to."),
        fix("You ought see this film.", "You ought to see this film.", "ought to — to bilan."),
      ],
      order: [order("Are children allowed to swim here?"), order("You needn't wait for me."), order("We had to stand all the way.")],
      speaking: [
        speak("What are you allowed to do at home? What aren't you allowed to do?", "Uyda nimalarga ruxsat bor, nimalarga yoʻq?", "I'm allowed to … , but I'm not allowed to … ."),
        speak("What did you have to do when you were a child?", "Bolaligingizda nima qilishingiz kerak edi?", "I had to … every day. I didn't have to … ."),
        speak("Your friend wants to learn English fast. What ought he to do?", "Doʻstingiz ingliz tilini tez oʻrganmoqchi. U nima qilishi kerak?", "He ought to … . He should … every day."),
      ],
    },
  }),

  // ── B1-14 Must be / can't be / might be
  "B1-14": lesson({
    intro: introOf("B1-14"),
    rules: rulesOf("B1-14"),
    examples: [
      group("must", "must be", [ex("You've been working for ten hours. You [must be] exhausted.", "Oʻn soatdan beri ishlayapsiz. Juda charchagan boʻlsangiz kerak."), ex("Their car is outside. They [must be] at home.", "Mashinasi tashqarida. Ular uyda boʻlsa kerak.")]),
      group("cant", "can't be", [ex("He [can't be] her father. He's too young.", "U uning otasi boʻlishi mumkin emas. Juda yosh."), ex("That [can't be] the right answer.", "Bu toʻgʻri javob boʻlishi mumkin emas.")]),
      group("might", "might / could be", [ex("The keys [might be] in your coat pocket.", "Kalitlar paltoingiz choʻntagida boʻlishi mumkin."), ex("She [could be] stuck in traffic.", "U tirbandlikda qolib ketgan boʻlishi mumkin."), ex("Don't call now. He [might be sleeping].", "Hozir qoʻngʻiroq qilmang. U uxlayotgan boʻlishi mumkin.")]),
    ],
    quiz: [
      q("She's been on her feet all day. She ___ tired.", "U kun boʻyi oyoqda. Charchagan boʻlsa kerak.", ["must be", "can't be", "mustn't be"], 0, "Kuchli dalil, «ha» — must be."),
      q("That ___ Malika. She's in Paris this week.", "Bu Malika boʻlishi mumkin emas. U bu hafta Parijda.", ["can't be", "must be", "mustn't be"], 0, "Deyarli aniq «yoʻq» — can't be."),
      q("Aziz isn't in his office. He ___ at the gym.", "Aziz ofisida yoʻq. Sport zalida boʻlishi mumkin.", ["might be", "must be", "can't be"], 0, "Ehtimol — might be."),
      q("The phone is ringing. It ___ my mother — she always calls at six.", "Telefon jiringlayapti. Onam boʻlsa kerak — u doim oltida qoʻngʻiroq qiladi.", ["must be", "can't be", "needn't be"], 0, "Dalil kuchli — must be."),
      q("Qaysi gap toʻgʻri?", "Bu rost boʻlishi mumkin emas.", ["It can't be true.", "It mustn't be true.", "It can't to be true."], 0, "Taxminda must ning inkori — can't."),
      q("Look at the queue! The film ___ very popular.", "Navbatga qarang! Film juda mashhur boʻlsa kerak.", ["must be", "might not be", "can't be"], 0, "Dalil (navbat) — must be."),
      q("He isn't answering. He ___ driving.", "U javob bermayapti. Mashina haydayotgan boʻlishi mumkin.", ["might be", "must to be", "can be"], 0, "Hozirgi ish haqida taxmin: might be + -ing."),
      q("This bag ___ yours. It has my name on it!", "Bu sumka sizniki boʻlishi mumkin emas. Ustida mening ismim bor!", ["can't be", "must be", "might be"], 0, "Dalil «yoʻq» deydi — can't be."),
    ],
    practice: {
      translate: [
        tr("Siz juda och boʻlsangiz kerak.", "You must be very hungry."),
        tr("Bu uning uyi boʻlishi mumkin emas.", "This can't be his house.", "That can't be his house.", "This can't be her house.", "That can't be her house."),
        tr("Ular kinoda boʻlishi mumkin.", "They might be at the cinema.", "They may be at the cinema.", "They could be at the cinema."),
        tr("U hozir ishlayotgan boʻlsa kerak.", "He must be working now.", "She must be working now."),
      ],
      fix: [
        fix("He mustn't be at home — his car isn't there.", "He can't be at home — his car isn't there.", "Taxmin «yoʻq» — can't be (mustn't — taqiq)."),
        fix("You must to be cold without a coat.", "You must be cold without a coat.", "must dan keyin to yoʻq."),
        fix("She might is in the kitchen.", "She might be in the kitchen.", "might + be."),
        fix("They can't be work today — it's Sunday.", "They can't be working today — it's Sunday.", "Hozirgi ish: can't be + -ing."),
      ],
      order: [order("The shop must be closed by now."), order("You can't be serious!"), order("She might be waiting outside.")],
      speaking: [
        speak("Your friend hasn't eaten all day. What can you say?", "Doʻstingiz kun boʻyi ovqat yemadi. Nima deysiz?", "You must be hungry! Let's … ."),
        speak("Your teacher is not in class today. Where might she be?", "Oʻqituvchingiz bugun darsda yoʻq. U qayerda boʻlishi mumkin?", "She might be ill. She could be … . She can't be … because … ."),
        speak("Look at a person near you. What job must or might they have?", "Yoningizdagi odamga qarang. U qanday ishda ishlasa kerak?", "He / She must be a … because … . Or he might be … ."),
      ],
    },
  }),

  // ── B1-15 Should have / could have / might have
  "B1-15": lesson({
    intro: introOf("B1-15"),
    rules: rulesOf("B1-15"),
    examples: [
      group("should", "should / shouldn't have", [ex("I [should have bought] the tickets earlier.", "Chiptalarni ertaroq sotib olishim kerak edi."), ex("You [shouldn't have shouted] at him.", "Unga baqirmasligingiz kerak edi.")]),
      group("could", "could have", [ex("We [could have walked]. It was only ten minutes.", "Piyoda borsak ham boʻlardi. Atigi oʻn daqiqa edi."), ex("Why didn't you ask? I [could have helped].", "Nega soʻramadingiz? Yordam bera olardim-ku.")]),
      group("guess", "must / might / can't have", [ex("The ground is wet. It [must have rained] last night.", "Yer hoʻl. Kecha kechasi yomgʻir yogʻgan boʻlsa kerak."), ex("She [might have missed] the train.", "U poyezddan qolib ketgan boʻlishi mumkin."), ex("He [can't have finished] already. He only started at ten.", "U tugatgan boʻlishi mumkin emas. Oʻnda endi boshlagan edi.")]),
    ],
    quiz: [
      q("I failed the test. I ___ harder.", "Testdan oʻtolmadim. Koʻproq oʻqishim kerak edi.", ["should have studied", "should study", "must have studied"], 0, "Oʻtmishdagi afsus: should have + V3."),
      q("You ___ so much cake. Now you feel ill.", "Bunchalik koʻp tort yemasligingiz kerak edi. Endi oʻzingizni yomon his qilyapsiz.", ["shouldn't have eaten", "shouldn't eat", "mustn't have eaten"], 0, "shouldn't have + V3."),
      q("Aziz isn't here. He ___ forgotten about the meeting.", "Aziz bu yerda yoʻq. U yigʻilishni unutgan boʻlsa kerak.", ["must have", "should have", "can't have"], 0, "Oʻtmish haqida kuchli taxmin: must have."),
      q("She ___ seen us — she didn't say hello.", "U bizni koʻrgan boʻlishi mumkin emas — salom bermadi.", ["can't have", "must have", "should have"], 0, "«…gan boʻlishi mumkin emas» — can't have."),
      q("Why did you take a taxi? You ___ the bus.", "Nega taksi oldingiz? Avtobusda kelsangiz ham boʻlardi.", ["could have taken", "could take", "must have taken"], 0, "Imkon bor edi, foydalanilmadi: could have + V3."),
      q("Qaysi gap toʻgʻri?", "Unga aytishim kerak edi.", ["I should have told her.", "I should told her.", "I should have tell her."], 0, "should have + V3 (told)."),
      q("He's very late. He ___ got lost — or maybe his phone is dead.", "U juda kechikyapti. Adashib qolgan boʻlishi mumkin — yoki telefoni oʻchib qolgandir.", ["might have", "must have", "should have"], 0, "Ikki taxmin bor, aniq emas — might have."),
      q("She must ___ left early. Her coat isn't here.", "U erta ketgan boʻlsa kerak. Paltosi bu yerda yoʻq.", ["have", "has", "had"], 0, "Modal + have (has emas) + V3."),
    ],
    practice: {
      translate: [
        tr("Sizga quloq solishim kerak edi.", "I should have listened to you."),
        tr("Ular yoʻlni adashtirgan boʻlsa kerak.", "They must have got lost.", "They must have lost their way.", "They must have gotten lost."),
        tr("Menga qoʻngʻiroq qilsangiz boʻlardi-ku!", "You could have called me!", "You could have phoned me!"),
        tr("U (ayol) bu xatni yozgan boʻlishi mumkin emas.", "She can't have written this letter.", "She couldn't have written this letter."),
      ],
      fix: [
        fix("I should went to bed earlier.", "I should have gone to bed earlier.", "should have + V3."),
        fix("He must has taken my umbrella.", "He must have taken my umbrella.", "Modal dan keyin have (has emas)."),
        fix("You shouldn't have say that.", "You shouldn't have said that.", "have + V3: said."),
        fix("They mustn't have seen the sign.", ["They can't have seen the sign.", "They couldn't have seen the sign."], "Oʻtmish haqida «yoʻq» taxmini — can't have."),
      ],
      order: [order("We should have booked a table."), order("Somebody must have opened the window."), order("You could have told me earlier.")],
      speaking: [
        speak("Think of a mistake you made. What should you have done?", "Qilgan bir xatoingizni eslang. Nima qilishingiz kerak edi?", "I … . I should have … . I shouldn't have … ."),
        speak("Your friend didn't come to your party. Why? Make guesses.", "Doʻstingiz bazmingizga kelmadi. Nega? Taxmin qiling.", "He might have … . He must have … . He can't have … ."),
        speak("What could you have done better last year?", "Oʻtgan yili nimani yaxshiroq qila olardingiz?", "I could have … . I should have … more often."),
      ],
    },
  }),

  // ── B1-16 Be used to / get used to
  "B1-16": lesson({
    intro: introOf("B1-16"),
    rules: rulesOf("B1-16"),
    examples: [
      group("be", "be used to", [ex("I['m used to] working at night.", "Kechasi ishlashga oʻrganib qolganman."), ex("Nurses [are used to] long hours.", "Hamshiralar uzoq ish soatlariga koʻnikkan."), ex("We [weren't used to] such cold winters.", "Biz bunday sovuq qishlarga oʻrganmagan edik.")]),
      group("get", "get used to", [ex("It took me a month to [get used to] the new flat.", "Yangi kvartiraga koʻnikishim uchun bir oy ketdi."), ex("You'll soon [get used to] wearing glasses.", "Koʻzoynak taqishga tez orada koʻnikasiz."), ex("I can't [get used to] the noise in this street.", "Bu koʻchadagi shovqinga koʻnika olmayapman.")]),
      group("old", "used to (eski odat) bilan solishtiring", [ex("I [used to] drink tea without sugar.", "Ilgari choyni shakarsiz ichardim."), ex("Now I['m used to] drinking it with honey.", "Endi uni asal bilan ichishga oʻrganib qolganman.")]),
    ],
    quiz: [
      q("I'm used to ___ up at six.", "Oltida turishga oʻrganib qolganman.", ["getting", "get", "got"], 0, "be used to + -ing."),
      q("She ___ used to the hot weather yet.", "U hali issiq havoga koʻnikmagan.", ["isn't", "doesn't", "didn't"], 0, "be used to: isn't used to."),
      q("My grandfather ___ fish every Friday. Now he doesn't.", "Bobom ilgari har juma baliq tutardi. Hozir tutmaydi.", ["used to catch", "is used to catching", "gets used to catch"], 0, "Eski odat: used to + feʼl."),
      q("Don't worry. You'll soon get used ___ in a big city.", "Xavotir olmang. Tez orada katta shaharda yashashga koʻnikasiz.", ["to living", "to live", "living"], 0, "get used to + -ing."),
      q("Qaysi gap toʻgʻri?", "Achchiq ovqatga oʻrganib qolganman.", ["I'm used to spicy food.", "I used to spicy food.", "I'm use to spicy food."], 0, "be used to + ot."),
      q("It was hard at first, but I ___ used to my new job.", "Avvaliga qiyin edi, lekin yangi ishimga koʻnikdim.", ["got", "was", "did"], 0, "Koʻnikdim (jarayon tugadi): got used to."),
      q("Are you used to ___ in a uniform?", "Forma kiyib ishlashga oʻrganib qoldingizmi?", ["working", "work", "worked"], 0, "be used to + -ing."),
      q("We ___ live in a village, but now we live in Tashkent.", "Ilgari qishloqda yashardik, endi Toshkentda yashaymiz.", ["used to", "are used to", "get used to"], 0, "Eski odat: used to + feʼl."),
    ],
    practice: {
      translate: [
        tr("Men shovqinga oʻrganib qolganman.", "I'm used to the noise.", "I am used to the noise."),
        tr("U (ayol) yangi maktabga koʻnikyapti.", "She's getting used to the new school.", "She is getting used to her new school.", "She's getting used to her new school.", "She is getting used to the new school."),
        tr("Ular erta turishga oʻrganmagan.", "They aren't used to getting up early.", "They are not used to getting up early."),
        tr("Bu kompyuterga tez orada koʻnikasiz.", "You'll soon get used to this computer.", "You will soon get used to this computer."),
      ],
      fix: [
        fix("I'm used to work long hours.", "I'm used to working long hours.", "be used to + -ing."),
        fix("She used to living alone now.", ["She is used to living alone now.", "She's used to living alone now."], "Koʻnikkan (hozir) — is used to."),
        fix("I can't get use to this weather.", "I can't get used to this weather.", "get used to (-d bilan)."),
        fix("When I was a child, I was used to swim every day.", "When I was a child, I used to swim every day.", "Eski odat — used to + feʼl (was yoʻq)."),
      ],
      order: [order("Have you got used to the food?"), order("I'm not used to wearing a tie."), order("He soon got used to the climate.")],
      speaking: [
        speak("What are you used to doing every morning?", "Har kuni ertalab nima qilishga oʻrganib qolgansiz?", "I'm used to … . I'm not used to … ."),
        speak("What was difficult to get used to when you started school or work?", "Maktab yoki ishni boshlaganingizda nimaga koʻnikish qiyin boʻldi?", "It was hard to get used to … . Now I'm used to it."),
        speak("What did you use to do that you don't do now?", "Ilgari nima qilardingiz, hozir qilmaysiz?", "I used to … , but now I … ."),
      ],
    },
  }),

  // ── B1-17 Indirect questions
  "B1-17": lesson({
    intro: introOf("B1-17"),
    rules: rulesOf("B1-17"),
    examples: [
      group("wh", "Savol soʻzi bilan", [ex("[Do you know where] the nearest pharmacy is?", "Eng yaqin dorixona qayerdaligini bilasizmi?"), ex("[Could you tell me how much] this coat costs?", "Bu palto qancha turishini ayta olasizmi?"), ex("[I wonder why] the train is late.", "Poyezd nega kechikayotgan ekan.")]),
      group("if", "Ha / yoʻq savoli: if", [ex("[Do you know if] Aziz is coming tonight?", "Aziz bugun kechqurun keladimi yoki yoʻqligini bilasizmi?"), ex("[Can you tell me whether] this bus goes to the centre?", "Bu avtobus markazga borishini ayta olasizmi?")]),
      group("dont", "Bilmayman, ishonchim yoʻq", [ex("I don't know [what time] the meeting starts.", "Yigʻilish soat nechada boshlanishini bilmayman."), ex("[I'm not sure where] I put my glasses.", "Koʻzoynagimni qayerga qoʻyganimni aniq bilmayman.")]),
    ],
    quiz: [
      q("Do you know where ___?", "Pochta qayerdaligini bilasizmi?", ["the post office is", "is the post office", "the post office"], 0, "Ichki savolda: ega + feʼl."),
      q("Could you tell me what time ___?", "Bank soat nechada ochilishini ayta olasizmi?", ["the bank opens", "does the bank open", "opens the bank"], 0, "does yoʻqoladi: the bank opens."),
      q("I wonder ___ she said that.", "U buni nega aytdi ekan.", ["why", "if why", "what why"], 0, "Savol soʻzi saqlanadi: why."),
      q("Do you know ___ the shop is open on Sunday?", "Doʻkon yakshanba kuni ochiqmi yoki yoʻqligini bilasizmi?", ["if", "what", "that"], 0, "Ha / yoʻq savoli — if."),
      q("Qaysi gap toʻgʻri?", "U qayerda yashashini bilasizmi?", ["Do you know where she lives?", "Do you know where does she live?", "Do you know where lives she?"], 0, "Ichki savolda does yoʻq: where she lives."),
      q("Can you tell me how much ___?", "Chipta qancha turishini ayta olasizmi?", ["the ticket costs", "does the ticket cost", "costs the ticket"], 0, "the ticket costs."),
      q("I'm not sure what ___ for dinner.", "Kechki ovqatga nima pishirganini aniq bilmayman.", ["he cooked", "did he cook", "cooked he"], 0, "did yoʻqoladi: he cooked."),
      q("Do you have any idea when ___ back?", "U qachon qaytishini taxminan bilasizmi?", ["she'll be", "will she be", "she be"], 0, "Ichki savolda: ega + will."),
    ],
    practice: {
      translate: [
        tr("Vokzal qayerdaligini ayta olasizmi?", "Could you tell me where the station is?", "Can you tell me where the station is?"),
        tr("U necha yoshda ekanini bilmayman.", "I don't know how old he is.", "I don't know how old she is."),
        tr("Film yaxshimi yoki yoʻqligini bilasizmi?", "Do you know if the film is good?", "Do you know whether the film is good?"),
        tr("Ular nega ketishgan ekan.", "I wonder why they left."),
      ],
      fix: [
        fix("Can you tell me where is the toilet?", ["Can you tell me where the toilet is?", "Could you tell me where the toilet is?"], "Ichki savolda tartib: the toilet is."),
        fix("Do you know what time does the lesson start?", "Do you know what time the lesson starts?", "does yoʻqoladi: the lesson starts."),
        fix("I don't know where did I leave my phone.", "I don't know where I left my phone.", "did yoʻqoladi: I left."),
        fix("Do you know is the doctor here today?", ["Do you know if the doctor is here today?", "Do you know whether the doctor is here today?"], "Ha / yoʻq savoli — if / whether."),
      ],
      order: [order("Do you know who wrote this book?"), order("I wonder what she wants."), order("Could you tell me where you live?")],
      speaking: [
        speak("You are a tourist in Tashkent. Ask two polite questions.", "Siz Toshkentdagi sayyohsiz. Ikkita muloyim savol bering.", "Excuse me, could you tell me where … is? Do you know if … ?"),
        speak("Make a polite question: What time does the museum close?", "Muloyim savol tuzing: Muzey soat nechada yopiladi?", "Do you know what time the museum closes?"),
        speak("What do you wonder about the future?", "Kelajak haqida nimalar sizni qiziqtiradi?", "I wonder what … will be like. I wonder if … ."),
      ],
    },
  }),

  // ── B1-18 Question tags
  "B1-18": lesson({
    intro: introOf("B1-18"),
    rules: rulesOf("B1-18"),
    examples: [
      group("pos", "Tasdiq gap → inkor tag", [ex("You're from Samarkand, [aren't you]?", "Siz Samarqanddansiz, shundaymi?"), ex("He plays the piano, [doesn't he]?", "U pianino chaladi, toʻgʻrimi?"), ex("They've moved to a new flat, [haven't they]?", "Ular yangi kvartiraga koʻchishgan, shundaymi?")]),
      group("neg", "Inkor gap → tasdiq tag", [ex("It isn't very far, [is it]?", "Unchalik uzoq emas, toʻgʻrimi?"), ex("You didn't forget my birthday, [did you]?", "Tugʻilgan kunimni unutmadingiz, shundaymi?")]),
      group("special", "Istisnolar", [ex("I'm late again, [aren't I]?", "Yana kechikdim, shundaymi?"), ex("Let's take a break, [shall we]?", "Tanaffus qilaylik, maylimi?")]),
    ],
    quiz: [
      q("It's a beautiful day, ___?", "Ajoyib kun, toʻgʻrimi?", ["isn't it", "is it", "doesn't it"], 0, "is → isn't it."),
      q("You speak Russian, ___?", "Siz ruscha gapirasiz, shundaymi?", ["don't you", "aren't you", "do you"], 0, "Yordamchisiz gap (speak) — don't you."),
      q("She didn't call you, ___?", "U sizga qoʻngʻiroq qilmadi, shundaymi?", ["did she", "didn't she", "does she"], 0, "Inkor gap → tasdiq tag: did she."),
      q("They'll be here soon, ___?", "Ular tez orada shu yerda boʻladi, toʻgʻrimi?", ["won't they", "will they", "aren't they"], 0, "will → won't they."),
      q("I'm right, ___?", "Men haqman, shundaymi?", ["aren't I", "amn't I", "am I"], 0, "Istisno: I'm … , aren't I?"),
      q("Qaysi gap toʻgʻri?", "Siz choy yoqtirasiz, shundaymi?", ["You like tea, don't you?", "You like tea, isn't it?", "You like tea, aren't you?"], 0, "like — Present Simple: don't you."),
      q("Your brother can drive, ___?", "Akangiz mashina hayday oladi, toʻgʻrimi?", ["can't he", "doesn't he", "isn't he"], 0, "can → can't he."),
      q("Let's order pizza, ___?", "Pitsa buyurtma qilaylik, maylimi?", ["shall we", "don't we", "let we"], 0, "Let's … , shall we?"),
    ],
    practice: {
      translate: [
        tr("Bugun sovuq, shundaymi?", "It's cold today, isn't it?", "It is cold today, isn't it?"),
        tr("Siz uni taniysiz, toʻgʻrimi?", "You know him, don't you?", "You know her, don't you?"),
        tr("Ular hali kelishmadi, shundaymi?", "They haven't arrived yet, have they?", "They haven't come yet, have they?"),
        tr("Siz suza olmaysiz, shundaymi?", "You can't swim, can you?"),
      ],
      fix: [
        fix("You live near here, isn't it?", "You live near here, don't you?", "live — Present Simple: don't you."),
        fix("She's a doctor, doesn't she?", "She's a doctor, isn't she?", "she's = she is → isn't she."),
        fix("They went to Khiva, weren't they?", "They went to Khiva, didn't they?", "went — Past Simple: didn't they."),
        fix("You haven't eaten, haven't you?", "You haven't eaten, have you?", "Inkor gap → tasdiq tag."),
      ],
      order: [order("You won't be late, will you?"), order("He's never been abroad, has he?"), order("We met last year, didn't we?")],
      speaking: [
        speak("Check three facts about your friend with question tags.", "Doʻstingiz haqidagi uchta maʼlumotni question tag bilan tasdiqlating.", "You live in … , don't you? You've got a … , haven't you? You can … , can't you?"),
        speak("Talk about the weather with a tag.", "Ob-havo haqida tag bilan gapiring.", "It's … today, isn't it? It was … yesterday, wasn't it?"),
        speak("Suggest a plan with Let's … , shall we?", "Let's … , shall we? bilan reja taklif qiling.", "Let's … tonight, shall we?"),
      ],
    },
  }),

  // ── B1-19 So do I / neither do I; both / either / neither
  "B1-19": lesson({
    intro: introOf("B1-19"),
    rules: rulesOf("B1-19"),
    examples: [
      group("so", "So … I", [ex("I'm really tired. — [So am I].", "Juda charchadim. — Men ham."), ex("I've finished my homework. — [So have I].", "Uy vazifamni tugatdim. — Men ham."), ex("Aziz can play the guitar, and [so can] his sister.", "Aziz gitara chala oladi, singlisi ham.")]),
      group("neither", "Neither … I", [ex("I didn't sleep well. — [Neither did I].", "Yaxshi uxlamadim. — Men ham."), ex("I can't stand loud music. — [Neither can I].", "Baland musiqaga chiday olmayman. — Men ham.")]),
      group("both", "both / either / neither", [ex("[Both] restaurants are near the station.", "Ikkala restoran ham vokzal yaqinida."), ex("I don't like [either] of these jackets.", "Bu kurtkalarning hech biri menga yoqmaydi."), ex("[Neither] my brother [nor] I can cook.", "Na akam, na men ovqat pishira olamiz.")]),
    ],
    quiz: [
      q("I love horror films. — So ___ I.", "Qoʻrqinchli filmlarni yaxshi koʻraman. — Men ham.", ["do", "am", "love"], 0, "love — Present Simple: So do I."),
      q("I'm not hungry. — ___ am I.", "Och emasman. — Men ham.", ["Neither", "So", "Either"], 0, "Inkor gapga — Neither am I."),
      q("I went to the concert. — So ___ I.", "Konsertga bordim. — Men ham.", ["did", "was", "went"], 0, "went — Past Simple: So did I."),
      q("I haven't seen that film. — Neither ___ I.", "U filmni koʻrmaganman. — Men ham.", ["have", "did", "am"], 0, "haven't → Neither have I."),
      q("___ my parents work in a hospital.", "Ota-onamning ikkalasi ham kasalxonada ishlaydi.", ["Both", "Either", "Neither"], 0, "Ikkalasi ham (tasdiq) — both."),
      q("You can pay ___ by card or in cash.", "Karta bilan yoki naqd toʻlashingiz mumkin.", ["either", "both", "neither"], 0, "either … or."),
      q("Qaysi gap toʻgʻri?", "Ularning hech biri kelmadi.", ["Neither of them came.", "Neither of them didn't come.", "Either of them came."], 0, "neither — oʻzi inkor: came."),
      q("I can't drive. — Neither ___ my wife.", "Men mashina hayday olmayman. — Xotinim ham.", ["can", "does", "is"], 0, "can't → Neither can my wife."),
    ],
    practice: {
      translate: [
        tr("Men qahva ichmayman. — Men ham.", "I don't drink coffee. — Neither do I.", "I don't drink coffee. — Me neither."),
        tr("Men Buxoroda boʻlganman. — Men ham.", "I've been to Bukhara. — So have I.", "I have been to Bukhara. — So have I."),
        tr("Ikkala singlim ham talaba.", "Both my sisters are students.", "Both of my sisters are students."),
        tr("Na Malika, na Aziz telefonga javob berdi.", "Neither Malika nor Aziz answered the phone."),
      ],
      fix: [
        fix("I like football. — So I do.", "I like football. — So do I.", "Tartib: So + yordamchi + ega."),
        fix("I can't sleep. — So can't I.", "I can't sleep. — Neither can I.", "Inkor gapga — Neither."),
        fix("Both of us are not ready.", ["Neither of us is ready.", "Neither of us are ready."], "«Ikkalamiz ham … emas» — neither."),
        fix("Neither my mother or my father smokes.", "Neither my mother nor my father smokes.", "neither … nor."),
      ],
      order: [order("My brother hates rice, and so do I."), order("Neither of the answers was correct."), order("Both the hotels were full.")],
      speaking: [
        speak("Your friend says: «I love summer.» Answer with So … or Neither … .", "Doʻstingiz: «I love summer.» So … yoki Neither … bilan javob bering.", "So do I. / Really? I don't. I prefer … ."),
        speak("Find two things you and your friend both like.", "Siz va doʻstingiz ikkalangiz ham yoqtiradigan ikki narsani toping.", "We both like … . Neither of us likes … ."),
        speak("Choose between two places for a holiday.", "Taʼtil uchun ikki joydan birini tanlang.", "Both … and … are nice. I don't mind either. / Neither is cheap."),
      ],
    },
  }),

  // ── B1-20 Relative clauses: whose, where
  "B1-20": lesson({
    intro: introOf("B1-20"),
    rules: rulesOf("B1-20"),
    examples: [
      group("whose", "whose", [ex("That's the girl [whose] brother plays for Pakhtakor.", "Akasi «Paxtakor»da oʻynaydigan qiz shu."), ex("We met a farmer [whose] apples are famous.", "Olmalari mashhur boʻlgan bir dehqonni uchratdik.")]),
      group("where", "where", [ex("This is the village [where] my mother grew up.", "Bu onam oʻsgan qishloq."), ex("I know a café [where] the coffee is excellent.", "Qahvasi aʼlo boʻlgan bir kafeni bilaman.")]),
      group("omit", "who / that tushib qoladi", [ex("The man [I spoke to] was very helpful.", "Men gaplashgan odam juda yordam berdi."), ex("Is this the book [you wanted]?", "Siz xohlagan kitob shumi?"), ex("The photos [we took] in Khiva are amazing.", "Xivada olgan suratlarimiz ajoyib.")]),
    ],
    quiz: [
      q("I have a neighbour ___ dog barks all night.", "Iti kechasi bilan hurib chiqadigan qoʻshnim bor.", ["whose", "who", "who's"], 0, "Egalik (uning iti) — whose."),
      q("This is the hotel ___ we stayed last summer.", "Bu oʻtgan yozda biz turgan mehmonxona.", ["where", "which", "whose"], 0, "Joy — where."),
      q("The cake ___ was delicious.", "Siz pishirgan tort mazali edi.", ["you made", "you made it", "which you made it"], 0, "who / that / which tushib qolgan: the cake you made."),
      q("That's the student ___ essay won the prize.", "Inshosi mukofot olgan talaba shu.", ["whose", "which", "that"], 0, "Egalik — whose + ot."),
      q("Qaysi gap toʻgʻri?", "Bu men tugʻilgan shahar.", ["This is the town where I was born.", "This is the town where I was born in.", "This is the town which I was born."], 0, "where — in kerak emas."),
      q("The woman ___ helped me was very kind.", "Menga yordam bergan ayol juda mehribon edi.", ["who", "—", "whose"], 0, "who — ega: tushirib boʻlmaydi."),
      q("Do you know anyone ___ car I could borrow?", "Mashinasini olib tursam boʻladigan biror kishini bilasizmi?", ["whose", "who", "that"], 0, "Egalik — whose car."),
      q("Is this the shop ___ you bought your shoes?", "Siz tufli olgan doʻkon shumi?", ["where", "whose", "who"], 0, "Joy — where."),
    ],
    practice: {
      translate: [
        tr("Onasi ingliz tili oʻqituvchisi boʻlgan qiz bilan tanishdim.", "I met a girl whose mother is an English teacher.", "I met a girl whose mother teaches English."),
        tr("Bu biz uchrashgan kafe.", "This is the café where we met.", "This is the cafe where we met."),
        tr("Kecha koʻrgan filmim zerikarli edi.", "The film I saw yesterday was boring.", "The film that I saw yesterday was boring.", "The film which I saw yesterday was boring."),
        tr("Telefoni oʻgʻirlangan ayol politsiyaga qoʻngʻiroq qildi.", "The woman whose phone was stolen called the police."),
      ],
      fix: [
        fix("That's the boy who his father is a teacher.", "That's the boy whose father is a teacher.", "Egalik — whose (who his emas)."),
        fix("The house where I live in is very old.", ["The house where I live is very old.", "The house I live in is very old."], "where bilan in kerak emas."),
        fix("The girl I met her yesterday is from Andijan.", "The girl I met yesterday is from Andijan.", "her ortiqcha — the girl allaqachon toʻldiruvchi."),
        fix("This is the man who's car I found.", "This is the man whose car I found.", "Egalik — whose (who's = who is)."),
      ],
      order: [order("She's the singer whose songs I love."), order("The bag you gave me broke."), order("Is this the street where you live?")],
      speaking: [
        speak("Describe a person whose job you admire.", "Ishi sizga yoqadigan bir odamni tasvirlang.", "I admire my … , whose job is … . He works in a place where … ."),
        speak("Describe the place where you grew up.", "Oʻsgan joyingizni tasvirlang.", "I grew up in a town where … . The people I knew there … ."),
        speak("Talk about a film you saw recently.", "Yaqinda koʻrgan filmingiz haqida gapiring.", "The film I saw last … was about a man whose … ."),
      ],
    },
  }),
};
