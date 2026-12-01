import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { introOf, rulesOf } from "./rules/index.ts";

/** B1 stations 21–30, the end of B1: examples, test and practice (plan docs/reja.md §4 U3). Level rules: see ./b1-g1.ts. */
export const b1g3: Record<string, StationLesson> = {
  // ── B1-21 Although, however, in spite of
  "B1-21": lesson({
    intro: introOf("B1-21"),
    rules: rulesOf("B1-21"),
    examples: [
      group("although", "although / even though", [ex("[Although] she was ill, she went to work.", "U kasal boʻlsa ham, ishga bordi."), ex("We enjoyed the trip [even though] it rained every day.", "Har kuni yomgʻir yogʻgan boʻlsa ham, sayohat bizga yoqdi.")]),
      group("despite", "in spite of / despite", [ex("[In spite of] his age, my grandfather still works.", "Yoshiga qaramay, bobom hali ham ishlaydi."), ex("[Despite] feeling tired, she finished the report.", "Charchaganiga qaramay, u hisobotni tugatdi.")]),
      group("however", "however", [ex("The flat is small. [However], it's very cheap.", "Kvartira kichkina. Biroq juda arzon."), ex("I like my job. [However], I'd like a higher salary.", "Ishimni yoqtiraman. Biroq yuqoriroq maosh istardim.")]),
    ],
    quiz: [
      q("___ it was late, the children weren't tired.", "Kech boʻlsa ham, bolalar charchamagan edi.", ["Although", "Despite", "However"], 0, "Gap (ega + feʼl) bilan — although."),
      q("We went swimming ___ the cold water.", "Sovuq suvga qaramay, suzgani bordik.", ["in spite of", "although", "however"], 0, "Ot bilan — in spite of."),
      q("The food was good. ___, the service was slow.", "Ovqat yaxshi edi. Biroq xizmat sekin edi.", ["However", "Although", "Despite"], 0, "Yangi gap boshida — However."),
      q("Despite ___ hard, he failed the exam.", "Qattiq oʻqiganiga qaramay, imtihondan yiqildi.", ["studying", "he studied", "of studying"], 0, "despite + -ing."),
      q("Qaysi gap toʻgʻri?", "Yomgʻir yogʻsa ham, oʻynadik.", ["Although it was raining, we played.", "Although it was raining, but we played.", "Despite it was raining, we played."], 0, "although bilan but kelmaydi; despite dan keyin gap emas."),
      q("She bought the dress ___ it was very expensive.", "Koʻylak juda qimmat boʻlsa ham, u uni sotib oldi.", ["even though", "in spite of", "however"], 0, "Gap bilan, kuchli qarama-qarshilik — even though."),
      q("___ the traffic, we arrived on time.", "Tirbandlikka qaramay, vaqtida yetib keldik.", ["Despite", "Although", "Even though"], 0, "Ot bilan — despite."),
      q("He's very rich. ___, he isn't happy.", "U juda boy. Shunga qaramay, baxtli emas.", ["However", "Although", "In spite of"], 0, "Yangi gap — However."),
    ],
    practice: {
      translate: [
        tr("Charchagan boʻlsam ham, darsga bordim.", "Although I was tired, I went to the lesson.", "Although I was tired, I went to class.", "Even though I was tired, I went to the lesson.", "I went to the lesson although I was tired."),
        tr("Yomon ob-havoga qaramay, ular togʻga chiqishdi.", "In spite of the bad weather, they climbed the mountain.", "Despite the bad weather, they climbed the mountain.", "In spite of the bad weather, they went up the mountain."),
        tr("Mehmonxona arzon edi. Biroq xonalar juda toza edi.", "The hotel was cheap. However, the rooms were very clean."),
        tr("Kasal boʻlishiga qaramay, u futbol oʻynadi.", "Despite being ill, he played football.", "In spite of being ill, he played football.", "Although he was ill, he played football."),
      ],
      fix: [
        fix("Although I called him, but he didn't answer.", ["Although I called him, he didn't answer.", "I called him, but he didn't answer."], "although va but bir gapda kelmaydi."),
        fix("Despite of the heat, we walked to the museum.", ["Despite the heat, we walked to the museum.", "In spite of the heat, we walked to the museum."], "despite — of siz."),
        fix("In spite of it was expensive, we bought it.", ["Although it was expensive, we bought it.", "In spite of the price, we bought it."], "Gap bilan — although; in spite of dan keyin ot."),
        fix("The test was easy. Although, many students failed.", "The test was easy. However, many students failed.", "Yangi gapni however boshlaydi; although esa gap ichida keladi."),
      ],
      order: [order("Although he's young, he's very wise."), order("We stayed in spite of the rain."), order("However, the museum was closed.")],
      speaking: [
        speak("Talk about something you did although it was difficult.", "Qiyin boʻlsa ham qilgan ishingiz haqida gapiring.", "Although it was … , I … . In the end … ."),
        speak("Your city: one good thing and one bad thing. Use however.", "Shahringiz: bitta yaxshi va bitta yomon tomoni. However ishlating.", "My city is … . However, … ."),
        speak("Do you go out in bad weather? Use despite.", "Yomon havoda tashqariga chiqasizmi? Despite ishlating.", "Yes, despite the … , I … . / No, I usually stay at home."),
      ],
    },
  }),

  // ── B1-22 So / such; too / enough
  "B1-22": lesson({
    intro: introOf("B1-22"),
    rules: rulesOf("B1-22"),
    examples: [
      group("so", "so + sifat / ravish", [ex("The bread was [so] fresh!", "Non shunday yangi ediki!"), ex("Why are you walking [so] slowly?", "Nega bunchalik sekin yuryapsiz?")]),
      group("such", "such (a) + ot", [ex("She has [such a] lovely voice.", "Uning shunday yoqimli ovozi bor."), ex("They were [such] friendly people.", "Ular shunday samimiy odamlar edi.")]),
      group("that", "so / such … that", [ex("The box was [so] heavy [that] I couldn't lift it.", "Quti shunchalik ogʻir ediki, uni koʻtarolmadim."), ex("It was [such a] long journey [that] we slept in the car.", "Shunday uzoq yoʻl ediki, mashinada uxladik.")]),
      group("too", "too / enough", [ex("This coat is [too] expensive for me.", "Bu palto men uchun juda qimmat."), ex("Is the room big [enough] for a party?", "Xona bazm uchun yetarlicha kattami?")]),
    ],
    quiz: [
      q("The film was ___ funny that we laughed all the time.", "Film shunchalik kulgili ediki, doim kulib oʻtirdik.", ["so", "such", "such a"], 0, "Sifat oldidan — so."),
      q("It was ___ hot day that we stayed inside.", "Shunday issiq kun ediki, ichkarida qoldik.", ["such a", "so", "such"], 0, "sifat + birlik ot — such a."),
      q("They are ___ kind neighbours.", "Ular shunday mehribon qoʻshnilar.", ["such", "so", "such a"], 0, "Koʻplik ot oldidan — such."),
      q("The water is ___ cold to swim in.", "Suv suzish uchun juda sovuq.", ["too", "so", "such"], 0, "Haddan tashqari, shuning uchun boʻlmaydi — too."),
      q("Qaysi gap toʻgʻri?", "Bu shunday yaxshi fikr!", ["It's such a good idea!", "It's so a good idea!", "It's such good idea!"], 0, "such a + sifat + birlik ot."),
      q("She spoke ___ quickly that I didn't understand.", "U shunchalik tez gapirdiki, tushunmadim.", ["so", "such", "too much"], 0, "Ravish oldidan — so."),
      q("He isn't tall ___ to reach the top shelf.", "U yuqori tokchaga yetadigan darajada baland emas.", ["enough", "too", "so"], 0, "sifat + enough."),
      q("I've never seen ___ beautiful weather in November.", "Noyabrda bunday goʻzal havoni hech koʻrmaganman.", ["such", "such a", "so"], 0, "weather — sanalmaydi: such (a yoʻq)."),
    ],
    practice: {
      translate: [
        tr("Kitob shunchalik qiziq ediki, uni bir kunda oʻqidim.", "The book was so interesting that I read it in one day.", "The book was so interesting I read it in one day."),
        tr("Bu shunday qimmat restoran!", "It's such an expensive restaurant!", "This is such an expensive restaurant!"),
        tr("U shunchalik charchagan ediki, darrov uxlab qoldi.", "He was so tired that he fell asleep at once.", "He was so tired that he fell asleep immediately.", "She was so tired that she fell asleep at once."),
        tr("Choy ichish uchun juda issiq.", "The tea is too hot to drink."),
      ],
      fix: [
        fix("It was so a nice evening.", "It was such a nice evening.", "Ot bilan — such a."),
        fix("She is such clever.", "She is so clever.", "Faqat sifat — so."),
        fix("We had such good time.", "We had such a good time.", "a good time — such a."),
        fix("The room isn't enough big for us.", "The room isn't big enough for us.", "enough sifatdan keyin."),
      ],
      order: [order("It was such a strange dream."), order("The music was so loud!"), order("He was too ill to come.")],
      speaking: [
        speak("Describe the best day of your last holiday.", "Oʻtgan taʼtilingizdagi eng yaxshi kunni tasvirlang.", "It was such a … day! The weather was so … that we … ."),
        speak("Describe a film that was so boring or so good.", "Juda zerikarli yoki juda yaxshi boʻlgan filmni tasvirlang.", "It was such a … film. It was so … that I … ."),
        speak("What is too difficult or too expensive for you now?", "Siz uchun hozir nima juda qiyin yoki juda qimmat?", "… is too expensive for me. I'm not … enough to … ."),
      ],
    },
  }),

  // ── B1-23 Reported speech: statements
  "B1-23": lesson({
    intro: introOf("B1-23"),
    rules: rulesOf("B1-23"),
    examples: [
      group("tense", "Zamon orqaga suriladi", [ex("\"I'm hungry.\" → She [said] she [was] hungry.", "«Qornim och.» → U qorni ochligini aytdi."), ex("\"We live in Fergana.\" → They [said] they [lived] in Fergana.", "«Fargʻonada yashaymiz.» → Ular Fargʻonada yashashlarini aytishdi."), ex("\"I've finished.\" → He [said] he [had finished].", "«Tugatdim.» → U tugatganini aytdi.")]),
      group("tell", "say / tell", [ex("Malika [told me] she [was] getting married.", "Malika menga turmushga chiqayotganini aytdi."), ex("The teacher [said] the test [would be] easy.", "Oʻqituvchi test oson boʻlishini aytdi.")]),
      group("words", "Olmosh va vaqt", [ex("\"I'll see you tomorrow.\" → He [said] he [would] see me [the next day].", "«Ertaga koʻrishamiz.» → U ertasi kuni koʻrishishimizni aytdi."), ex("\"I can't come today.\" → She [said] she [couldn't] come [that day].", "«Bugun kela olmayman.» → U oʻsha kuni kela olmasligini aytdi.")]),
    ],
    quiz: [
      q("\"I'm tired,\" he said after the match. → He said he ___ tired.", "«Charchadim.» → U charchaganini aytdi.", ["was", "were", "has been"], 0, "am → was (he bilan was)."),
      q("She ___ me that she was leaving.", "U menga ketayotganini aytdi.", ["told", "said", "spoke"], 0, "Kimga aytilgani bor (me) — told."),
      q("\"I will help you.\" → He said he ___ help me.", "«Sizga yordam beraman.» → U menga yordam berishini aytdi.", ["would", "was", "will be"], 0, "will → would; undan keyin feʼlning oʻzi (help)."),
      q("\"I lost my wallet.\" → She said she ___ her wallet.", "«Hamyonimni yoʻqotdim.» → U hamyonini yoʻqotganini aytdi.", ["had lost", "has lost", "loses"], 0, "Past Simple → Past Perfect."),
      q("Qaysi gap toʻgʻri?", "U menga band ekanini aytdi.", ["He told me he was busy.", "He said me he was busy.", "He told he was busy."], 0, "tell + kimga; say dan keyin kimga yoʻq."),
      q("\"I can drive.\" → She said she ___ drive.", "«Mashina hayday olaman.» → U mashina hayday olishini aytdi.", ["could", "was able", "would can"], 0, "can → could (was able — to siz boʻlmaydi)."),
      q("\"We're watching a film,\" they told me yesterday. → They said they ___ a film.", "«Film koʻryapmiz», — deyishdi ular kecha. → Ular film koʻrayotganlarini aytishdi.", ["were watching", "are watching", "watched"], 0, "are watching → were watching."),
      q("\"I'll call you tomorrow,\" he said last Monday. → He said he would call me ___.", "«Ertaga qoʻngʻiroq qilaman», — dedi u oʻtgan dushanba. → U ertasi kuni qoʻngʻiroq qilishini aytdi.", ["the next day", "tomorrow", "yesterday"], 0, "Gap oʻtgan dushanba aytilgan: tomorrow → the next day."),
    ],
    practice: {
      translate: [
        tr("U (erkak) shifokor ekanini aytdi.", "He said he was a doctor.", "He said that he was a doctor."),
        tr("Malika menga Toshkentda yashashini aytdi.", "Malika told me she lived in Tashkent.", "Malika told me that she lived in Tashkent."),
        tr("Ular kechikishlarini aytishdi.", "They said they would be late.", "They said that they would be late."),
        tr("U (ayol) bu filmni koʻrganini aytdi.", "She said she had seen this film.", "She said she had seen the film.", "She said that she had seen the film."),
      ],
      fix: [
        fix("He said me that he was hungry.", ["He told me that he was hungry.", "He told me he was hungry.", "He said that he was hungry."], "said dan keyin me yoʻq — told me."),
        fix("She told that she worked in a bank.", ["She said that she worked in a bank.", "She told me that she worked in a bank.", "She said she worked in a bank."], "told dan keyin kimga aytilgani kerak."),
        fix("Aziz said he will come at six.", "Aziz said he would come at six.", "will → would."),
        fix("They said they have finished the work.", "They said they had finished the work.", "have finished → had finished."),
      ],
      order: [order("She told us she was sorry."), order("He said he couldn't swim."), order("They said the shop was closed.")],
      speaking: [
        speak("What did your friend tell you yesterday?", "Doʻstingiz kecha sizga nima dedi?", "He told me (that) he … . He also said he would … ."),
        speak("Report what your teacher said in the last lesson.", "Oʻqituvchingiz oʻtgan darsda nima deganini yetkazing.", "She said (that) the test was … . She told us we … ."),
        speak("Report a piece of news from your family.", "Oilangizdagi bir yangilikni yetkazing.", "My mother said that … . My brother told me he had … ."),
      ],
    },
  }),

  // ── B1-24 Reported questions, orders, requests
  "B1-24": lesson({
    intro: introOf("B1-24"),
    rules: rulesOf("B1-24"),
    examples: [
      group("wh", "Savol soʻzi bilan", [ex("She [asked me where] I [worked].", "U qayerda ishlashimni soʻradi."), ex("He [wanted to know when] the bus [left].", "U avtobus qachon ketishini bilmoqchi boʻldi.")]),
      group("if", "Ha / yoʻq: if / whether", [ex("The nurse [asked if] I [had] any allergies.", "Hamshira biror narsaga allergiyam bor-yoʻqligini soʻradi."), ex("My boss [asked whether] I [could] work on Saturday.", "Rahbarim shanba kuni ishlay olishimni soʻradi.")]),
      group("order", "Buyruq va iltimos", [ex("The officer [told] the driver [to stop].", "Inspektor haydovchiga toʻxtashni buyurdi."), ex("She [asked me not to] tell anyone.", "U hech kimga aytmasligimni soʻradi.")]),
    ],
    quiz: [
      q("\"Where do you live?\" → She asked me where I ___.", "«Qayerda yashaysiz?» → U qayerda yashashimni soʻradi.", ["lived", "did live", "do live"], 0, "Soʻz tartibi oddiy, zamon orqaga: I lived."),
      q("\"Are you a student?\" → He asked ___ I was a student.", "«Talabamisiz?» → U talaba ekanimni soʻradi.", ["if", "that", "what"], 0, "Ha / yoʻq savoli — if."),
      q("\"Close the window!\" → The teacher told me ___ the window.", "«Derazani yoping!» → Oʻqituvchi menga derazani yopishni aytdi.", ["to close", "close", "closing"], 0, "Buyruq: told + kimdir + to."),
      q("\"Don't shout!\" → Mum told us ___.", "«Baqirmanglar!» → Onam bizga baqirmaslikni aytdi.", ["not to shout", "don't shout", "to not shout"], 0, "Inkor buyruq: not to."),
      q("Qaysi gap toʻgʻri?", "U mendan soat necha ekanini soʻradi.", ["He asked me what time it was.", "He asked me what time was it.", "He asked me what time is it?"], 0, "Ichki tartib: it was; soʻroq belgisi yoʻq."),
      q("\"Can you help me?\" → She asked ___ I could help her.", "«Yordam bera olasizmi?» → U yordam bera olishimni soʻradi.", ["whether", "what", "that"], 0, "Ha / yoʻq — whether / if."),
      q("\"What did you buy?\" → He asked what I ___.", "«Nima sotib oldingiz?» → U nima sotib olganimni soʻradi.", ["had bought", "did buy", "bought did"], 0, "Past Simple → Past Perfect, did yoʻq."),
      q("\"Please wait here.\" → The receptionist asked us ___ there.", "«Iltimos, shu yerda kuting.» → Xodim bizdan oʻsha yerda kutishimizni soʻradi.", ["to wait", "wait", "waiting"], 0, "Iltimos: asked + kimdir + to."),
    ],
    practice: {
      translate: [
        tr("U (ayol) mendan necha yoshdaligimni soʻradi.", "She asked me how old I was.", "She asked how old I was."),
        tr("Ular bizdan Samarqandda boʻlganmisiz, deb soʻrashdi.", "They asked us if we had been to Samarkand.", "They asked us whether we had been to Samarkand.", "They asked if we had been to Samarkand."),
        tr("Shifokor unga koʻproq yurishni aytdi.", "The doctor told him to walk more.", "The doctor told her to walk more."),
        tr("U (erkak) mendan kechikmasligimni soʻradi.", "He asked me not to be late."),
      ],
      fix: [
        fix("She asked me where was the bank.", "She asked me where the bank was.", "Ichki savolda tartib: the bank was."),
        fix("He asked me did I like the film.", ["He asked me if I liked the film.", "He asked me whether I liked the film.", "He asked if I liked the film."], "Ha / yoʻq — if / whether, did yoʻq."),
        fix("The teacher told us don't talk.", "The teacher told us not to talk.", "Inkor buyruq: not to."),
        fix("They asked what time does the train leave.", ["They asked what time the train left.", "They asked what time the train was leaving."], "does yoʻqoladi, zamon orqaga."),
      ],
      order: [order("He asked me why I was crying."), order("She told him to sit down."), order("I asked if they were ready.")],
      speaking: [
        speak("Report three questions people asked you this week.", "Shu hafta sizga berilgan uchta savolni yetkazing.", "My friend asked me if … . My mother asked where … . Someone asked what … ."),
        speak("Report an instruction from a doctor or a teacher.", "Shifokor yoki oʻqituvchining bir koʻrsatmasini yetkazing.", "The doctor told me to … and not to … ."),
        speak("A tourist stopped you in the street. What did he ask?", "Koʻchada sizni bir sayyoh toʻxtatdi. U nima soʻradi?", "He asked me where … was and if … ."),
      ],
    },
  }),

  // ── B1-25 Noun phrases: articles, all / every / each
  "B1-25": lesson({
    intro: introOf("B1-25"),
    rules: rulesOf("B1-25"),
    examples: [
      group("every", "every / each", [ex("[Every] child needs love.", "Har bir bolaga mehr kerak."), ex("The hotel gives [each] guest a free map.", "Mehmonxona har bir mehmonga bepul xarita beradi."), ex("I check my email [every] morning.", "Har kuni ertalab pochtamni tekshiraman.")]),
      group("all", "all / the whole", [ex("[All] the shops were closed on Sunday.", "Yakshanba kuni hamma doʻkonlar yopiq edi."), ex("It rained [all] night.", "Tun boʻyi yomgʻir yogʻdi."), ex("I've read [the whole] book in two days.", "Butun kitobni ikki kunda oʻqidim.")]),
      group("none", "none of / each of", [ex("[None of] my friends could come.", "Doʻstlarimning hech biri kela olmadi."), ex("[Each of] the rooms has a balcony.", "Xonalarning har birida balkon bor.")]),
    ],
    quiz: [
      q("___ student in the class got a certificate.", "Sinfdagi har bir oʻquvchi sertifikat oldi.", ["Every", "All", "All of"], 0, "Birlik ot bilan — every."),
      q("___ the windows were open.", "Hamma derazalar ochiq edi.", ["All", "Every", "Each"], 0, "Koʻplik ot bilan — all (the)."),
      q("She had a bag in ___ hand.", "Uning har bir qoʻlida sumka bor edi.", ["each", "every", "all"], 0, "Ikki narsa haqida — each."),
      q("Every room ___ a TV.", "Har bir xonada televizor bor.", ["has", "have", "are having"], 0, "every + birlik → feʼl ham birlik: has."),
      q("Qaysi gap toʻgʻri?", "Butun kun yomgʻir yogʻdi.", ["It rained the whole day.", "It rained whole the day.", "It rained all the whole day."], 0, "the whole + ot."),
      q("___ of my brothers lives in Tashkent. They all live in Bukhara.", "Akalarimning hech biri Toshkentda yashamaydi. Hammasi Buxoroda.", ["None", "No", "All"], 0, "of bilan — none of."),
      q("I saw ___ of the films on the list.", "Roʻyxatdagi har bir filmni koʻrdim.", ["each", "every", "whole"], 0, "of bilan — each of (every of emas)."),
      q("___ children love this game.", "Hamma bolalar bu oʻyinni yaxshi koʻradi.", ["All", "Every", "Each"], 0, "Koʻplik ot (children) — all."),
    ],
    practice: {
      translate: [
        tr("Har bir uyda internet bor.", "Every house has internet.", "Every house has the internet.", "Each house has internet."),
        tr("Hamma talabalar imtihondan oʻtdi.", "All the students passed the exam.", "All students passed the exam.", "All of the students passed the exam."),
        tr("Butun hafta ishladim.", "I worked the whole week.", "I worked all week."),
        tr("Ularning hech biri javob bermadi.", "None of them answered.", "None of them replied."),
      ],
      fix: [
        fix("Every students have a dictionary.", "Every student has a dictionary.", "every + birlik ot + birlik feʼl."),
        fix("All of student were happy.", ["All the students were happy.", "All of the students were happy.", "All students were happy."], "all + koʻplik ot."),
        fix("Each of the boy got a prize.", ["Each of the boys got a prize.", "Each boy got a prize."], "each of + koʻplik ot."),
        fix("I spent all the day in bed.", ["I spent all day in bed.", "I spent the whole day in bed."], "all day yoki the whole day."),
      ],
      order: [order("Every seat on the bus was taken."), order("None of us knew the answer."), order("Each player gets two cards.")],
      speaking: [
        speak("What do you do every day? What did you do all day yesterday?", "Har kuni nima qilasiz? Kecha kun boʻyi nima qildingiz?", "Every day I … . Yesterday I … all day."),
        speak("Talk about your classmates or colleagues: all, each, none of.", "Sinfdoshlaringiz yoki hamkasblaringiz haqida: all, each, none of.", "All of them are … . Each of them … . None of them … ."),
        speak("Describe a holiday when you stayed somewhere the whole week.", "Butun hafta bir joyda qolgan taʼtilingizni tasvirlang.", "We spent the whole week in … . Every day we … ."),
      ],
    },
  }),

  // ── B1-26 Phrasal verbs: separable and inseparable
  "B1-26": lesson({
    intro: introOf("B1-26"),
    rules: rulesOf("B1-26"),
    examples: [
      group("sep", "Ajraladi", [ex("Please [fill in] this form.", "Iltimos, bu shaklni toʻldiring."), ex("Your coat is on the floor. [Pick it up], please.", "Paltongiz polda. Uni olib qoʻying, iltimos."), ex("We had to [put off] the wedding.", "Toʻyni kechiktirishga majbur boʻldik.")]),
      group("insep", "Ajralmaydi", [ex("Who [looks after] your children?", "Bolalaringizga kim qaraydi?"), ex("I [ran into] my teacher at the market.", "Bozorda oʻqituvchimni tasodifan uchratib qoldim.")]),
      group("three", "Uch qismli", [ex("Do you [get on with] your neighbours?", "Qoʻshnilaringiz bilan chiqishasizmi?"), ex("I can't [put up with] this noise any more.", "Bu shovqinga endi chiday olmayman.")]),
    ],
    quiz: [
      q("Thanks for lending me your book. I'm giving ___ now.", "Kitobingizni berganingiz uchun rahmat. Uni hozir qaytaryapman.", ["it back", "back it", "it"], 0, "Olmosh — oʻrtada: give it back."),
      q("Can you ___ the children from school today?", "Bugun bolalarni maktabdan olib kela olasizmi?", ["pick up", "pick", "pick them up"], 0, "pick up + toʻldiruvchi."),
      q("These are old newspapers. Shall I ___?", "Bular eski gazetalar. Ularni tashlab yuboraymi?", ["throw them away", "throw away them", "throw them"], 0, "Olmosh — oʻrtada: throw them away."),
      q("Who will look ___ your cat while you're away?", "Siz yoʻqligingizda mushugingizga kim qaraydi?", ["after", "for", "at"], 0, "look after — qaramoq."),
      q("We've run ___ milk. Can you buy some?", "Sutimiz tugab qoldi. Sotib olib kela olasizmi?", ["out of", "off", "out"], 0, "run out of — tugab qolmoq."),
      q("Qaysi gap toʻgʻri?", "Uni kiyib koʻring.", ["Try it on.", "Try on it.", "Try it."], 0, "Olmosh — oʻrtada: try it on."),
      q("I'm looking forward to ___ you again.", "Sizni yana koʻrishni intiqib kutyapman.", ["seeing", "see", "have seen"], 0, "to — predlog: -ing."),
      q("Do you get ___ with your boss?", "Rahbaringiz bilan chiqishasizmi?", ["on", "off", "up"], 0, "get on with — chiqishmoq."),
    ],
    practice: {
      translate: [
        tr("Telefoningizni oʻchiring, iltimos.", "Turn off your phone, please.", "Please turn off your phone.", "Turn your phone off, please.", "Switch off your phone, please."),
        tr("Uchrashuvni kelasi haftaga qoldirdik.", "We put off the meeting until next week.", "We put the meeting off until next week.", "We put off the meeting till next week."),
        tr("Printerda qogʻoz tugab qoldi.", "The printer has run out of paper.", "The printer's run out of paper."),
        tr("Kecha eski doʻstimni tasodifan uchratdim.", "I ran into an old friend yesterday.", "Yesterday I ran into an old friend."),
      ],
      fix: [
        fix("Please write down it.", "Please write it down.", "Olmosh — oʻrtada: write it down."),
        fix("Can you look my bag after for a minute?", "Can you look after my bag for a minute?", "look after ajralmaydi."),
        fix("I'm looking forward to hear from you.", "I'm looking forward to hearing from you.", "look forward to + -ing."),
        fix("Turn on it, please. It's dark.", "Turn it on, please. It's dark.", "Olmosh — oʻrtada: turn it on."),
      ],
      order: [order("Could you fill in this form?"), order("I don't get on with him."), order("Put your coat on, please.")],
      speaking: [
        speak("What are you looking forward to?", "Nimani intiqib kutyapsiz?", "I'm looking forward to … because … ."),
        speak("What do you often put off?", "Koʻpincha nimani keyinga qoldirasiz?", "I often put off … . I should … ."),
        speak("Do you get on well with your family? Talk about one person.", "Oilangiz bilan yaxshi chiqishasizmi? Bir kishi haqida gapiring.", "I get on very well with my … . We … together."),
      ],
    },
  }),

  // ── B1-27 Dependent prepositions
  "B1-27": lesson({
    intro: introOf("B1-27"),
    rules: rulesOf("B1-27"),
    examples: [
      group("verb", "Feʼl + predlog", [ex("The price [depends on] the season.", "Narx faslga bogʻliq."), ex("She [complained about] the cold room.", "U sovuq xonadan shikoyat qildi."), ex("He finally [succeeded in] finding a job.", "U nihoyat ish topishga muvaffaq boʻldi.")]),
      group("adj", "Sifat + predlog", [ex("My grandmother is [worried about] the weather.", "Buvim ob-havodan xavotirda."), ex("Who is [responsible for] this mess?", "Bu tartibsizlik uchun kim javobgar?"), ex("I'm not very [keen on] fish.", "Baliqni unchalik yoqtirmayman.")]),
      group("noun", "Ot + predlog", [ex("There has been an [increase in] prices.", "Narxlarda oʻsish boʻldi."), ex("Thank you for the [invitation to] your wedding.", "Toʻyingizga taklif uchun rahmat.")]),
    ],
    quiz: [
      q("Our plans depend ___ the weather.", "Rejalarimiz ob-havoga bogʻliq.", ["on", "of", "from"], 0, "depend on."),
      q("Bukhara is famous ___ its old buildings.", "Buxoro qadimiy binolari bilan mashhur.", ["for", "with", "by"], 0, "famous for."),
      q("He apologised ___ breaking the vase.", "U guldonni sindirgani uchun uzr soʻradi.", ["for", "about", "of"], 0, "apologise for + -ing."),
      q("She's married ___ a pilot.", "U uchuvchiga turmushga chiqqan.", ["to", "with", "on"], 0, "married to."),
      q("Qaysi gap toʻgʻri?", "Futbolni yoqtirasizmi?", ["Are you keen on football?", "Are you keen of football?", "Are you keen in football?"], 0, "keen on."),
      q("What's the reason ___ your decision?", "Qaroringizning sababi nima?", ["for", "of", "to"], 0, "a reason for."),
      q("They succeeded ___ climbing the mountain.", "Ular togʻga chiqishga muvaffaq boʻlishdi.", ["in", "on", "at"], 0, "succeed in + -ing."),
      q("I'm worried ___ my exam.", "Imtihonimdan xavotirdaman.", ["about", "for", "of"], 0, "worried about."),
    ],
    practice: {
      translate: [
        tr("Hammasi sizga bogʻliq.", "Everything depends on you.", "It all depends on you."),
        tr("Kechikkanim uchun uzr soʻradim.", "I apologised for being late.", "I apologized for being late.", "I apologised for coming late."),
        tr("Toshkent nima bilan mashhur?", "What is Tashkent famous for?", "What's Tashkent famous for?"),
        tr("Bu muammoga yechim bormi?", "Is there a solution to this problem?"),
      ],
      fix: [
        fix("Your health depends of what you eat.", "Your health depends on what you eat.", "depend on."),
        fix("She is married with an engineer.", "She is married to an engineer.", "married to."),
        fix("He insisted to pay for dinner.", "He insisted on paying for dinner.", "insist on + -ing."),
        fix("Who is responsible of the keys?", "Who is responsible for the keys?", "responsible for."),
      ],
      order: [order("I'm not keen on horror films."), order("She complained about the food."), order("Who does this phone belong to?")],
      speaking: [
        speak("What is your town famous for?", "Shahringiz nima bilan mashhur?", "My town is famous for … . People are proud of … ."),
        speak("What are you worried about these days?", "Bu kunlarda nimadan xavotirdasiz?", "I'm a bit worried about … . I'm not worried about … ."),
        speak("What do you often complain about?", "Koʻpincha nimadan shikoyat qilasiz?", "I often complain about … . My friends complain about … ."),
      ],
    },
  }),

  // ── B1-28 Wish + Past Simple
  "B1-28": lesson({
    intro: introOf("B1-28"),
    rules: rulesOf("B1-28"),
    examples: [
      group("have", "wish + Past Simple", [ex("I [wish] I [had] a bigger room.", "Qani endi xonam kattaroq boʻlsa."), ex("He [wishes] he [didn't have] to work on Saturdays.", "U shanba kunlari ishlamaslikni orzu qiladi."), ex("I [wish] my parents [lived] nearer.", "Qani endi ota-onam yaqinroq yashasa.")]),
      group("could", "wish + could / were", [ex("I [wish] I [could] play the piano.", "Qani endi pianino chala olsam."), ex("She [wishes] she [were] a bit taller.", "U biroz balandroq boʻlishni orzu qiladi.")]),
      group("only", "If only…", [ex("[If only] I [knew] his address!", "Koshki uning manzilini bilsam!"), ex("[If only] we [had] more time!", "Koshki vaqtimiz koʻproq boʻlsa!")]),
    ],
    quiz: [
      q("I wish I ___ French. It would help in my job.", "Qani endi fransuzcha bilsam. Ishimda yordam berardi.", ["spoke", "speak", "will speak"], 0, "wish + Past Simple."),
      q("She wishes she ___ drive.", "U mashina hayday olishni orzu qiladi.", ["could", "can", "will"], 0, "can → could."),
      q("I wish it ___ so hot today.", "Qani endi bugun bunchalik issiq boʻlmasa.", ["wasn't", "isn't", "won't be"], 0, "wish + Past Simple (inkor): wasn't."),
      q("If only I ___ more money!", "Koshki pulim koʻproq boʻlsa!", ["had", "have", "will have"], 0, "If only + Past Simple."),
      q("Qaysi gap toʻgʻri?", "Qani endi boy boʻlsam.", ["I wish I were rich.", "I wish I am rich.", "I wish I will be rich."], 0, "wish + were."),
      q("My brother wishes he ___ in the city.", "Akam shaharda yashashni orzu qiladi.", ["lived", "lives", "living"], 0, "wish + Past Simple."),
      q("I wish you ___ here with me now.", "Qani endi hozir yonimda boʻlsangiz.", ["were", "are", "be"], 0, "wish + were."),
      q("I don't know the answer. — I wish I ___.", "Javobni bilmayman. — Qani endi bilsam.", ["did", "do", "had"], 0, "Qisqa javob: I wish I did (= knew)."),
    ],
    practice: {
      translate: [
        tr("Qani endi mashinam boʻlsa.", "I wish I had a car.", "I wish I had got a car."),
        tr("Qani endi ingliz tilida erkin gapira olsam.", "I wish I could speak English fluently.", "I wish I spoke English fluently.", "I wish I could speak English well."),
        tr("U (ayol) ishi uzoqda boʻlmasligini xohlaydi.", "She wishes her job wasn't so far.", "She wishes her job weren't so far.", "She wishes her work wasn't so far away."),
        tr("Koshki vaqtim boʻlsa!", "If only I had time!", "I wish I had time!", "If only I had more time!"),
      ],
      fix: [
        fix("I wish I have more friends here.", "I wish I had more friends here.", "wish + Past Simple: had."),
        fix("I wish I can fly.", "I wish I could fly.", "can → could."),
        fix("She wishes she is older.", ["She wishes she were older.", "She wishes she was older."], "wish + were / was."),
        fix("I wish I will win the lottery.", ["I hope I will win the lottery.", "I hope I win the lottery."], "Kelajakka umid — hope (wish emas)."),
      ],
      order: [order("I wish I knew her name."), order("Do you wish you lived abroad?"), order("If only we had a garden!")],
      speaking: [
        speak("Say three things you wish were different in your life.", "Hayotingizda boshqacha boʻlishini xohlagan uchta narsani ayting.", "I wish I had … . I wish I could … . I wish I didn't … ."),
        speak("What do you wish you could do?", "Nima qila olishni orzu qilasiz?", "I wish I could … because … ."),
        speak("Your friend says: «I'm always tired.» What does she wish?", "Doʻstingiz: «Doim charchayman.» U nimani orzu qiladi?", "She wishes she had more … . She wishes she didn't … ."),
      ],
    },
  }),

  // ── B1-29 Third Conditional
  "B1-29": lesson({
    intro: introOf("B1-29"),
    rules: rulesOf("B1-29"),
    examples: [
      group("pos", "Natija boshqacha boʻlardi", [ex("If I [had seen] you, I [would have said] hello.", "Sizni koʻrganimda, salom bergan boʻlardim."), ex("If you [had told] me, I [would have come].", "Menga aytganingizda, kelgan boʻlardim."), ex("We [would have won] if Aziz [had played].", "Aziz oʻynaganida, yutgan boʻlardik.")]),
      group("neg", "Inkor bilan", [ex("If it [hadn't rained], we [would have gone] to the beach.", "Yomgʻir yogʻmaganida, plyajga borgan boʻlardik."), ex("I [wouldn't have been] late if the bus [had come].", "Avtobus kelganida, kechikmagan boʻlardim.")]),
      group("q", "Savol", [ex("What [would] you [have done] if you [had missed] the plane?", "Samolyotdan qolib ketganingizda, nima qilgan boʻlardingiz?")]),
    ],
    quiz: [
      q("If I ___ about the party, I would have come.", "Bazm haqida bilganimda, kelgan boʻlardim.", ["had known", "knew", "would know"], 0, "if qismida had + V3."),
      q("If she had taken a taxi, she ___ late.", "U taksi olganida, kechikmagan boʻlardi.", ["wouldn't have been", "wouldn't be", "won't be"], 0, "Natija: would have + V3."),
      q("We would have bought the house if it ___ so expensive.", "Uy bunchalik qimmat boʻlmaganida, uni sotib olgan boʻlardik.", ["hadn't been", "wasn't", "wouldn't be"], 0, "if + had + V3 (inkor)."),
      q("If you had asked me, I ___ you.", "Mendan soʻraganingizda, yordam bergan boʻlardim.", ["would have helped", "would help", "had helped"], 0, "would have helped."),
      q("Qaysi gap toʻgʻri?", "Ertaroq turganimda, avtobusga ulgurgan boʻlardim.", ["If I had got up earlier, I would have caught the bus.", "If I would have got up earlier, I would have caught the bus.", "If I got up earlier, I would have catch the bus."], 0, "if + had + V3, would have + V3."),
      q("What would you have done if you ___ the lottery?", "Lotereya yutganingizda, nima qilgan boʻlardingiz?", ["had won", "won", "have won"], 0, "if + had + V3."),
      q("If I'd known it was your birthday, I ___ you a present.", "Tugʻilgan kuningiz ekanini bilganimda, sovgʻa olgan boʻlardim.", ["'d have bought", "'ll buy", "'d bought"], 0, "Natijadagi 'd = would: I'd have bought."),
      q("He ___ the accident if he had been more careful.", "Ehtiyotkorroq boʻlganida, avariyaga uchramagan boʻlardi.", ["wouldn't have had", "wouldn't have", "hadn't had"], 0, "would have + V3 (inkor)."),
    ],
    practice: {
      translate: [
        tr("Vaqtim boʻlganida, sizga qoʻngʻiroq qilgan boʻlardim.", "If I had had time, I would have called you.", "If I'd had time, I'd have called you.", "I would have called you if I had had time."),
        tr("Shoshilganimizda, poyezdga ulgurgan boʻlardik.", "If we had hurried, we would have caught the train.", "If we'd hurried, we'd have caught the train.", "We would have caught the train if we had hurried."),
        tr("Siz kelmaganingizda, yolgʻiz qolgan boʻlardim.", "If you hadn't come, I would have been alone.", "If you hadn't come, I'd have been alone."),
        tr("Xarita olganimizda, adashmagan boʻlardik.", "If we had taken a map, we wouldn't have got lost.", "If we'd taken a map, we wouldn't have got lost.", "If we had taken a map, we wouldn't have gotten lost."),
      ],
      fix: [
        fix("If I would have known, I would have told you.", ["If I had known, I would have told you.", "If I'd known, I'd have told you."], "if qismida would yoʻq: had known."),
        fix("If he had studied, he would pass the exam last year.", "If he had studied, he would have passed the exam last year.", "Oʻtmish natijasi: would have + V3."),
        fix("If you had came earlier, you would have met her.", "If you had come earlier, you would have met her.", "had + V3: come."),
        fix("They would have went to the concert if they had had tickets.", "They would have gone to the concert if they had had tickets.", "would have + V3: gone."),
      ],
      order: [order("If I'd known, I'd have helped."), order("What would you have done differently?"), order("We would have stayed if we'd had time.")],
      speaking: [
        speak("Think of a lucky moment. What would have happened if it hadn't happened?", "Omadli bir lahzani eslang. U boʻlmaganida nima boʻlardi?", "If I hadn't … , I wouldn't have … ."),
        speak("What would you have done differently last year?", "Oʻtgan yili nimani boshqacha qilgan boʻlardingiz?", "If I had known … , I would have … ."),
        speak("Complete: If I had been born in another country, …", "Davom ettiring: Boshqa mamlakatda tugʻilganimda, …", "If I had been born in … , I would have learned … ."),
      ],
    },
  }),

  // ── B1-30 Have something done
  "B1-30": lesson({
    intro: introOf("B1-30"),
    rules: rulesOf("B1-30"),
    examples: [
      group("past", "Oʻtmishda", [ex("We [had] the roof [repaired] last summer.", "Oʻtgan yozda tomni taʼmirlatdik."), ex("She [had] her photo [taken] for her passport.", "U pasport uchun suratga tushdi.")]),
      group("now", "Hozir va kelajakda", [ex("I'm [having] my car [washed] at the moment.", "Hozir mashinamni yuvdiryapman."), ex("We're going to [have] the walls [painted] green.", "Devorlarni yashilga boʻyatmoqchimiz."), ex("Where do you [have] your hair [cut]?", "Sochingizni qayerda oldirasiz?")]),
      group("get", "get … done; yoqimsiz hodisa", [ex("I must [get] my watch [fixed].", "Soatimni tuzattirishim kerak."), ex("He [had] his wallet [stolen] on the train.", "Poyezdda uning hamyonini oʻgʻirlab ketishdi.")]),
    ],
    quiz: [
      q("I ___ my hair cut every month.", "Har oy sochimni oldiraman.", ["have", "make", "do"], 0, "have + narsa + V3."),
      q("We had our kitchen ___ last year.", "Oʻtgan yili oshxonamizni taʼmirlatdik.", ["repaired", "repair", "repairing"], 0, "have + narsa + V3: repaired."),
      q("She's having her teeth ___ tomorrow.", "Ertaga u tishlarini tekshirtiradi.", ["checked", "check", "to check"], 0, "V3: checked."),
      q("Qaysi gap toʻgʻri?", "Kompyuterimni tuzattirdim.", ["I had my computer repaired.", "I had repaired my computer.", "I repaired my computer by someone."], 0, "Tartib: have + narsa + V3."),
      q("You should get your eyes ___.", "Koʻzingizni tekshirtirishingiz kerak.", ["tested", "test", "testing"], 0, "get + narsa + V3."),
      q("Where did you ___ your dress made?", "Koʻylagingizni qayerda tiktirdingiz?", ["have", "make", "do"], 0, "have something made."),
      q("He had his phone ___ at the market.", "Bozorda uning telefonini oʻgʻirlab ketishdi.", ["stolen", "stole", "steal"], 0, "Yoqimsiz hodisa: had + narsa + V3."),
      q("We're going to have a new door ___.", "Yangi eshik oʻrnattirmoqchimiz.", ["fitted", "fit", "fitting"], 0, "have + narsa + V3."),
    ],
    practice: {
      translate: [
        tr("Mashinamni yuvdirdim.", "I had my car washed.", "I've had my car washed.", "I got my car washed."),
        tr("Uyimizni boʻyatmoqchimiz.", "We're going to have our house painted.", "We are going to have our house painted.", "We're going to have the house painted."),
        tr("Qayerda kalit yasatsam boʻladi?", "Where can I have a key made?", "Where can I get a key made?"),
        tr("U (erkak) har yili mashinasini tekshirtiradi.", "He has his car checked every year.", "He gets his car checked every year.", "He has his car serviced every year."),
      ],
      fix: [
        fix("I had cut my hair at the hairdresser's.", "I had my hair cut at the hairdresser's.", "Tartib: have + narsa + V3."),
        fix("We had the windows clean last week.", "We had the windows cleaned last week.", "Narsadan keyin V3: cleaned."),
        fix("She is having painted her nails.", "She is having her nails painted.", "Tartib: having + narsa + V3."),
        fix("I must get repaired my bike.", "I must get my bike repaired.", "Tartib: get + narsa + V3."),
      ],
      order: [order("Have you had your eyes tested?"), order("We had a pool built last year."), order("I'm getting my suit cleaned.")],
      speaking: [
        speak("What do you have done regularly (hair, car, teeth)?", "Muntazam nimalarni qildirasiz (soch, mashina, tish)?", "I have my hair cut every … . I have my teeth checked … ."),
        speak("What would you like to have done in your home?", "Uyingizda nimalarni qildirishni xohlardingiz?", "I'd like to have the … painted and a new … fitted."),
        speak("Has anything bad ever happened? Use had … stolen / broken.", "Biror yomon hodisa boʻlganmi? had … stolen / broken ishlating.", "Once I had my … stolen on the … ."),
      ],
    },
  }),
};
