import { ex, formula } from "../../build.ts";
import type { RulesOnly } from "./a2-1.ts";

/** Rules of B1 stations 21–30, the end of B1 (plan docs/reja.md §4 U3). Sources and level rules: see ./b1-1.ts. */
export const b1Rules3: Record<string, RulesOnly> = {
  // ── B1-21 Although, however, in spite of
  "B1-21": {
    intro: "Qarama-qarshilik: although — «…sa ham», however — «biroq», in spite of / despite — «…ga qaramay».",
    rules: [
      {
        title: "but dan keyingi qadam",
        titleEn: "Although it was cold, we went out.",
        text:
          "A1 da ikki fikrni [but] bilan qarshilantirgan edik. B1 da bu fikrni nozikroq aytish usullari paydo boʻladi. [although] va [even though] butun gap (ega + feʼl) bilan keladi va oʻzbekchadagi «…sa ham», «…ganiga qaramay» ga mos: [Although] it was cold, we went out — «Sovuq boʻlsa ham, tashqariga chiqdik». even though — kuchliroq: «hatto … boʻlsa ham».\n" +
          "although gapning boshida ham, oʻrtasida ham kelishi mumkin; boshida kelsa, ikki qism vergul bilan ajratiladi.",
        table: {
          head: ["Soʻz", "Undan keyin", "Misol"],
          rows: [
            ["although / even though", "ega + feʼl", "Although he's rich, he isn't happy."],
            ["in spite of / despite", "ot yoki -ing", "In spite of the rain, we played."],
            ["however", "yangi gap boshida, vergul bilan", "It was late. However, nobody was tired."],
          ],
          enCols: [2],
        },
      },
      {
        title: "in spite of, despite — ot yoki -ing bilan",
        titleEn: "Despite the traffic, we arrived on time.",
        text:
          "[in spite of] va [despite] bir xil maʼnoli, faqat despite dan keyin of qoʻyilmaydi. Ulardan keyin gap emas, [ot] yoki [-ing] keladi: [In spite of] the rain… [Despite] being tired, she finished the work.\n" +
          "[however] — ikkinchi, alohida gapni boshlaydi va oʻzbekchadagi «biroq, ammo, shunga qaramay» ga toʻgʻri keladi: The hotel was expensive. [However], it was very comfortable.",
        examples: [ex("[Although] the film was long, nobody left.", "Film uzun boʻlsa ham, hech kim chiqib ketmadi."), ex("[Despite] the noise, the baby slept well.", "Shovqinga qaramay, chaqaloq yaxshi uxladi."), ex("The test was hard. [However], everybody passed.", "Test qiyin edi. Biroq hamma oʻtdi.")],
        warn: "✗ Although it was raining, but we played. ✗ Despite of the rain… → ✓ [Although] it was raining, we played. [Despite] the rain… Bir gapda although va but birga kelmaydi.",
        tip: "Soʻroq bering: keyin gap keladimi (ega + feʼl)? — although. Ot keladimi? — in spite of / despite.",
      },
    ],
  },

  // ── B1-22 So / such; too / enough
  "B1-22": {
    intro: "Kuchaytirish: so — sifat oldidan, such — ot oldidan; so … that — «shunchalik …ki».",
    rules: [
      {
        title: "so va such — «shunchalik, shunday»",
        titleEn: "It was so cold. It was such a cold day.",
        text:
          "Oʻzbekchada «Kun shunchalik sovuq edi», «Shunday sovuq kun edi» deymiz. Ingliz tilida tanlov soʻz turkumiga bogʻliq. [so] — sifat yoki ravish oldidan: The film was [so] boring. She speaks [so] fast. [such] — ot (sifat + ot) oldidan: It was [such a] boring film. They are [such] nice people.\n" +
          "Birlikdagi sanaladigan ot bilan [such a / an] keladi: such [a] good idea, such [an] old house.",
        table: {
          head: ["so + sifat", "such (a / an) + (sifat) + ot"],
          rows: [
            ["The weather was so nice.", "It was such nice weather."],
            ["The test was so easy.", "It was such an easy test."],
            ["Your children are so polite.", "You have such polite children."],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "so … that / such … that — natija",
        titleEn: "I was so tired that I fell asleep.",
        text:
          "Natijani qoʻshish uchun [that] qoʻshiladi: I was [so] tired [that] I fell asleep at the table — «Shunchalik charchagan edimki, stol yonida uxlab qoldim». It was [such a] good book [that] I read it in one night. Jonli nutqda that koʻpincha tushib qoladi.\n" +
          "A2 dagi too va enough bilan farqini eslang: [too] — «haddan tashqari, shuning uchun boʻlmaydi»: It's [too] hot to sleep. [so] — shunchaki kuchaytiradi: It's [so] hot!",
        examples: [ex("The soup was [so] salty [that] nobody ate it.", "Shoʻrva shunchalik shoʻr ediki, hech kim yemadi."), ex("It was [such a] beautiful day [that] we went to the lake.", "Shunday goʻzal kun ediki, koʻlga bordik."), ex("He isn't old [enough] to vote.", "U ovoz berish uchun hali yosh.")],
        warn: "✗ It was so a good film. ✗ She is such kind. → ✓ It was [such a] good film. She is [so] kind.",
        tip: "Ot bormi? Bor boʻlsa — such (a). Yoʻq boʻlsa — so.",
      },
    ],
  },

  // ── B1-23 Reported speech: statements
  "B1-23": {
    intro: "Oʻzlashtirma gap: birovning soʻzini oʻz tilimiz bilan yetkazish — zamon bir qadam orqaga suriladi.",
    rules: [
      {
        title: "Kimdir aytgan gapni yetkazish",
        titleEn: "He said (that) he was tired.",
        text:
          "Oʻzbek tilida «U: «Men charchadim», — dedi» (koʻchirma gap) va «U charchaganini aytdi» (oʻzlashtirma gap) farqlanadi. Ingliz tilida oʻzlashtirma gapda [said] yoki [told] + kimgadir ishlatiladi va eng muhimi — feʼl zamoni [bir qadam orqaga] suriladi, chunki aytilgan gap endi oʻtmishda qoldi.\n" +
          "\"I am tired,\" he said. → He said (that) he [was] tired. that ni tushirib qoldirish mumkin.",
        tip: "Zamon har doim ham surilmaydi. Aytilgan gap hozir ham toʻgʻri boʻlsa, uni oʻzgartirmaslik mumkin: He said he lives in Tashkent (hali ham oʻsha yerda yashaydi). Yetkazuvchi feʼl hozirgi zamonda boʻlsa ham zamon oʻzgarmaydi: She says she is tired.",
        table: {
          head: ["Koʻchirma gap", "Oʻzlashtirma gap"],
          rows: [
            ["\"I live in Bukhara.\"", "She said she lived in Bukhara."],
            ["\"I'm working.\"", "He said he was working."],
            ["\"I've lost my key.\"", "She said she had lost her key."],
            ["\"I lost my key.\"", "He said he had lost his key."],
            ["\"I'll call you.\"", "She said she would call me."],
            ["\"I can swim.\"", "He said he could swim."],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "say yoki tell? Olmosh va vaqt soʻzlari",
        titleEn: "She told me… / She said…",
        text:
          "[tell] dan keyin doim kimga aytilgani keladi: She [told me] she was busy. [say] dan keyin kim kelmaydi (kerak boʻlsa — say to me): She [said] she was busy.\n" +
          "Gap boshqa joy va vaqtda yetkazilgani uchun olmosh va vaqt soʻzlari ham oʻzgaradi: I → he / she, my → his / her, [today] → that day, [tomorrow] → the next day, [yesterday] → the day before, [here] → there.",
        examples: [ex("Aziz [told me] he [was] moving to Moscow.", "Aziz menga Moskvaga koʻchib ketayotganini aytdi."), ex("She [said] she [had] never [been] to Samarkand.", "U hech qachon Samarqandda boʻlmaganini aytdi."), ex("They [said] they [would come] the next day.", "Ular ertasi kuni kelishlarini aytishdi.")],
        warn: "✗ He said me that… ✗ She told that… → ✓ He [told me] that… / He [said] that… She [told us] that…",
        tip: "Zamon zinapoyasi: am / is → was, do → did, did / have done → had done, will → would, can → could. Har biri bir pogʻona pastga tushadi.",
      },
    ],
  },

  // ── B1-24 Reported questions, orders, requests
  "B1-24": {
    intro: "Savol, buyruq va iltimosni yetkazish: asked if…, asked where…, told me to…, asked me not to…",
    rules: [
      {
        title: "Savolni yetkazish",
        titleEn: "She asked me where I lived.",
        text:
          "Savolni oʻzlashtirma gapda yetkazganda ikki narsa oʻzgaradi: zamon (B1-23 dagi kabi) va [soʻz tartibi] — B1-17 dagi bilvosita savoldek, ega feʼldan oldin keladi, do / does / did ishlatilmaydi. \"Where do you live?\" → She asked me where I [lived]. Ha / yoʻq savollari [if] yoki [whether] bilan: \"Are you hungry?\" → He asked [if] I [was] hungry.",
        table: {
          head: ["Savol", "Yetkazilishi"],
          rows: [
            ["\"What time is it?\"", "He asked what time it was."],
            ["\"Did you see the match?\"", "She asked if I had seen the match."],
            ["\"Can you help me?\"", "He asked whether I could help him."],
          ],
          enCols: [0, 1],
        },
        warn: "✗ She asked me where did I live. ✗ He asked was I hungry. → ✓ She asked me where I [lived]. He asked [if] I [was] hungry.",
      },
      {
        title: "Buyruq va iltimos: told / asked + kimdir + to",
        titleEn: "The doctor told me to rest.",
        text:
          "Buyruq [told] + kimdir + [to] + feʼl bilan, iltimos — [asked] + kimdir + [to] bilan yetkaziladi (B1-12 dagi qolip): \"Close the door!\" → She [told me to close] the door. \"Please wait,\" he said. → He [asked us to wait]. Inkor buyruq — [not to]: \"Don't be late!\" → Mum [told me not to] be late.",
        examples: [ex("The waiter [asked if] we [wanted] a table by the window.", "Ofitsiant deraza yonidagi stolni xohlaymizmi, deb soʻradi."), ex("My friend [asked me where] I [had bought] my shoes.", "Doʻstim tuflimni qayerdan olganimni soʻradi."), ex("The guide [told us not to] touch anything.", "Gid bizga hech narsaga tegmaslikni aytdi.")],
        tip: "Savol yetkazilgach, gap oxirida soʻroq belgisi qolmaydi: He asked where I lived[.]",
      },
    ],
  },

  // ── B1-25 Noun phrases: articles, all / every / each
  "B1-25": {
    intro: "Otlar olami: artikllar takrori, all / every / each — «hamma, har bir» ning uch xil koʻrinishi.",
    rules: [
      {
        title: "every va each — birlikdagi ot bilan",
        titleEn: "Every student has a book.",
        text:
          "Oʻzbekchada «har bir oʻquvchi» deganda ot birlikda turadi — ingliz tilida ham shunday: [every] student, [each] room. Feʼl ham birlikda: Every student [has] a book.\n" +
          "Farqi nozik: [every] — hammasini bir butun deb oladi («istisnosiz hamma»), [each] — har birini alohida, birma-bir koʻradi: The teacher spoke to [each] student — «Oʻqituvchi har bir oʻquvchi bilan alohida gaplashdi». Ikki narsa haqida faqat each: She had a bag in [each] hand.",
        table: {
          head: ["Soʻz", "Ot", "Misol"],
          rows: [
            ["every", "birlik", "Every room has a TV."],
            ["each", "birlik (har biri alohida)", "Each child got a present."],
            ["all", "koʻplik yoki sanalmaydigan", "All the rooms are clean. All the milk is gone."],
            ["each of / all of", "the / my + koʻplik", "Each of my friends called. All of us agreed."],
          ],
          enCols: [2],
        },
      },
      {
        title: "all, whole, none — butunlik va hech biri",
        titleEn: "all day · the whole day · none of them",
        text:
          "[all] koʻplik yoki sanalmaydigan ot bilan keladi: [all] children, [all] the water. Vaqt bilan: all day, all night («kun boʻyi, tun boʻyi»). [whole] — «butun» va artikl bilan: the [whole] day, my [whole] life. [none of] — «hech biri»: [None of] my friends smokes.\n" +
          "Artikllar haqida eslatma: umumiy narsa haqida — artiklsiz (Children love sweets), aniq guruh haqida — the (All [the] children in my class…).",
        examples: [ex("[Every] house in this street has a garden.", "Bu koʻchadagi har bir uyning bogʻi bor."), ex("[Each] of the students gave a short talk.", "Talabalarning har biri qisqa nutq soʻzladi."), ex("We spent [the whole] weekend at home.", "Butun dam olish kunlarini uyda oʻtkazdik.")],
        warn: "✗ Every students are here. ✗ All of student… → ✓ [Every] student [is] here. [All the] students [are] here.",
        tip: "every / each — bitta-bitta sanaymiz (birlik), all — hammasini bir qopga solamiz (koʻplik).",
      },
    ],
  },

  // ── B1-26 Phrasal verbs: separable and inseparable
  "B1-26": {
    intro: "Feʼl + kichik soʻz = yangi maʼno. Baʼzilari ajraladi (turn it off), baʼzilari ajralmaydi (look after him).",
    rules: [
      {
        title: "Ajraladigan feʼllar",
        titleEn: "Turn off the TV. / Turn the TV off. / Turn it off.",
        text:
          "A2 da get up, turn off, look for kabi iboralar bilan tanishdik. Endi ularning grammatik qoidasi: koʻpchilik ikki qismli feʼllar [ajraladi] — toʻldiruvchi ikki qism orasida ham, oxirida ham turishi mumkin: [turn off] the TV = [turn] the TV [off]. Lekin toʻldiruvchi [olmosh] boʻlsa (it, them, him), u faqat oʻrtada turadi: [turn it off] (✗ turn off it).\n" +
          "Bu guruhga kiradi: put on, take off, turn on / off, pick up, give back, fill in, throw away, write down, try on, put off («qoldirmoq»).",
        table: {
          head: ["Feʼl", "Maʼnosi", "Olmosh bilan"],
          rows: [
            ["fill in a form", "toʻldirmoq", "fill it in"],
            ["throw away old papers", "uloqtirmoq", "throw them away"],
            ["pick up the children", "olib ketmoq", "pick them up"],
            ["put off the meeting", "kechiktirmoq", "put it off"],
            ["give back the book", "qaytarib bermoq", "give it back"],
          ],
          enCols: [0, 2],
        },
      },
      {
        title: "Ajralmaydigan va uch qismli feʼllar",
        titleEn: "look after her · get on with him",
        text:
          "Baʼzi feʼllar ajralmaydi — toʻldiruvchi doim oxirida: [look after] the baby → [look after] her; [get on] the bus; [run into] an old friend («tasodifan uchratmoq»). Uch qismli feʼllar ham hech qachon ajralmaydi: [get on with] («chiqishmoq»), [look forward to] («intiqib kutmoq»), [run out of] («tugab qolmoq»), [put up with] («chidamoq»).",
        examples: [ex("Can you [pick] me [up] at six?", "Meni soat oltida olib keta olasizmi?"), ex("We've [run out of] sugar.", "Shakarimiz tugab qoldi."), ex("I'm [looking forward to] the holidays.", "Taʼtilni intiqib kutyapman.")],
        warn: "✗ Please give back it. ✗ I look forward to see you. → ✓ Please [give it back]. I [look forward to seeing] you (to — predlog, -ing kerak).",
        tip: "Yangi ikki qismli feʼlni lugʻatga «sth» bilan yozing: fill sth in (ajraladi), look after sb (ajralmaydi) — shunda qoidani darhol koʻrasiz.",
      },
    ],
  },

  // ── B1-27 Dependent prepositions
  "B1-27": {
    intro: "Doimiy hamrohlar: feʼl, sifat va ot oʻz predlogini «tanlab» oladi — depend on, famous for, reason for.",
    rules: [
      {
        title: "Predlogni soʻz bilan birga yodlang",
        titleEn: "It depends on the weather.",
        text:
          "Oʻzbek tilida feʼl qaysi kelishikni talab qilishini bilamiz: «ob-havoga bogʻliq» (-ga), «undan qoʻrqaman» (-dan). Ingliz tilida bu vazifani predloglar bajaradi va ular koʻpincha oʻzbekchaga mos kelmaydi: «-ga bogʻliq» — depend [on], «nimadan shikoyat qilmoq» — complain [about], «-ga uylanmoq» — married [to].\n" +
          "Shuning uchun bunday soʻzlarni predlogi bilan bitta blok qilib yodlash eng toʻgʻri yoʻl.",
        table: {
          head: ["Feʼl + predlog", "Sifat + predlog", "Ot + predlog"],
          rows: [
            ["apologise for", "famous for", "a reason for"],
            ["complain about", "worried about", "a solution to"],
            ["succeed in", "keen on", "an increase in"],
            ["insist on", "responsible for", "a problem with"],
            ["belong to", "married to", "an invitation to"],
          ],
          enCols: [0, 1, 2],
        },
      },
      {
        title: "Predlogdan keyin -ing",
        titleEn: "He apologised for being late.",
        text:
          "Predlogdan keyin feʼl kelsa, u doim [-ing] shaklida boʻladi: He apologised [for being] late. She succeeded [in passing] the exam. Are you keen [on playing] tennis? Bu qoida istisnosiz.",
        examples: [ex("Samarkand is [famous for] its blue domes.", "Samarqand moviy gumbazlari bilan mashhur."), ex("She [apologised for] forgetting my birthday.", "U tugʻilgan kunimni unutgani uchun uzr soʻradi."), ex("What's the [reason for] the delay?", "Kechikishning sababi nima?")],
        warn: "✗ It depends of the price. ✗ She is married with a doctor. → ✓ It [depends on] the price. She is [married to] a doctor.",
        tip: "Har yangi soʻzni misol gap bilan yozing: «keen on football» — predlog soʻzdan ajralmasin.",
      },
    ],
  },

  // ── B1-28 Wish + Past Simple
  "B1-28": {
    intro: "Armon va orzu: I wish I had… — «Qani endi … boʻlsa», hozirgi holatga afsus.",
    rules: [
      {
        title: "Qani endi…",
        titleEn: "I wish I had more free time.",
        text:
          "Oʻzbekchada hozirgi holatdan norozilikni «Qani endi boʻsh vaqtim koʻproq boʻlsa!», «Koshki ingliz tilini yaxshi bilsam!» deb aytamiz. Ingliz tilida bu [I wish] + [Past Simple] bilan beriladi. Diqqat: zamon oʻtgan, lekin maʼno — [hozir]! I [wish] I [had] more free time (aslida yoʻq). I [wish] I [knew] the answer (aslida bilmayman).\n" +
          "Bu Second Conditional (B1-10) ning qarindoshi: ikkalasida ham Past Simple hozirgi xayolni bildiradi.",
        formula: formula("I wish", "Ega", "key:Past Simple"),
        examples: [ex("I [wish] I [lived] closer to my work.", "Qani endi ishimga yaqinroq yashasam."), ex("She [wishes] she [could] sing.", "U qoʻshiq ayta olishni juda xohlaydi (afsus, ayta olmaydi)."), ex("I [wish] it [wasn't] so cold today.", "Qani endi bugun bunchalik sovuq boʻlmasa.")],
      },
      {
        title: "I wish I were…, If only…",
        titleEn: "I wish I were taller. If only I knew!",
        text:
          "to be bilan, xuddi Second Conditional dagidek, hamma egaga [were] ishlatish mumkin: I wish I [were] taller. Kuchliroq hissiyot uchun [If only] ishlatiladi: [If only] I [had] a car! — «Koshki mashinam boʻlsa edi!»",
        table: {
          head: ["Haqiqat", "Armon"],
          rows: [
            ["I don't speak French.", "I wish I spoke French."],
            ["I can't drive.", "I wish I could drive."],
            ["It's raining.", "I wish it wasn't raining."],
            ["I'm not rich.", "I wish I were rich."],
          ],
          enCols: [0, 1],
        },
        warn: "✗ I wish I have a car. ✗ I wish I will be rich. → ✓ I [wish] I [had] a car. I [wish] I [were] rich.",
        tip: "Haqiqatni yozing, keyin zamonni bir qadam orqaga suring va tasdiqni inkorga (yoki teskari) almashtiring: I can't → I wish I could.",
      },
    ],
  },

  // ── B1-29 Third Conditional
  "B1-29": {
    intro: "Oʻtmishga afsus: «Agar … boʻlganida, … boʻlardi» — if + had + V3, would have + V3.",
    rules: [
      {
        title: "Oʻtgan ishni oʻzgartirib boʻlmaydi",
        titleEn: "If I had known, I would have helped you.",
        text:
          "Second Conditional hozirgi xayol haqida edi. Third Conditional esa oʻtmish haqidagi xayol: boʻlib oʻtgan voqea boshqacha boʻlganida natija ham boshqacha boʻlardi. Oʻzbekchada: «Bilganimda, sizga yordam bergan boʻlardim» (lekin bilmadim, yordam bermadim).\n" +
          "if qismida — [Past Perfect] (had + V3), natija qismida — [would have] + V3: If I [had known], I [would have helped] you.",
        formula: formula("If", "Ega", "key:had + V3", "…,", "Ega", "key:would have", "key:V3"),
        examples: [ex("If we [had left] earlier, we [wouldn't have missed] the train.", "Ertaroq chiqqanimizda, poyezddan qolmagan boʻlardik."), ex("She [would have passed] if she [had studied] more.", "Koʻproq oʻqiganida, imtihondan oʻtgan boʻlardi."), ex("What [would] you [have done] if you [had lost] your bag?", "Sumkangizni yoʻqotib qoʻyganingizda, nima qilgan boʻlardingiz?")],
      },
      {
        title: "Qisqartmalar va uch shart",
        titleEn: "If I'd known, I'd have come.",
        text:
          "Ogʻzaki nutqda had ham, would ham [ʼd] ga qisqaradi: If I['d] known, I['d] have come. Farqlash oson: if dan keyingi 'd — had, natijadagi 'd — would.\n" +
          "Uch shart gapni solishtiring: First — real kelajak, Second — hozirgi xayol, Third — oʻtmishdagi xayol.",
        table: {
          head: ["Tur", "Misol", "Maʼnosi"],
          rows: [
            ["First", "If it rains, I'll stay home.", "boʻlishi mumkin"],
            ["Second", "If I had a car, I'd drive.", "hozir yoʻq — xayol"],
            ["Third", "If I'd had a car, I'd have driven.", "oʻtmishda yoʻq edi — afsus"],
          ],
          enCols: [1],
        },
        warn: "✗ If I would have known… ✗ If I knew yesterday, I would come. → ✓ If I [had known], I [would have come].",
        tip: "Third Conditional — ikkala qismda ham «have / had» bor: if … had + V3, … would have + V3.",
      },
    ],
  },

  // ── B1-30 Have something done
  "B1-30": {
    intro: "Ishni boshqaga qildirish: I had my hair cut — «Sochimni oldirdim» (oʻzim olmadim).",
    rules: [
      {
        title: "Oʻzim emas — usta qildi",
        titleEn: "I had my car repaired.",
        text:
          "Oʻzbek tilida «Mashinamni taʼmirlatdim», «Sochimni oldirdim» deganda «-tir / -dir» qoʻshimchasi ishni boshqa odam (usta, sartarosh) qilganini bildiradi. Ingliz tilida buning uchun [have] + narsa + [V3] qolipi bor: I [had] my car [repaired]. Agar «I repaired my car» desangiz, demak oʻzingiz taʼmirlagansiz.\n" +
          "have har qanday zamonda turishi mumkin: I'm [having] my flat [painted]. We['ll have] the windows [cleaned]. Have you [had] your eyes [tested]?",
        formula: formula("Ega", "key:have", "narsa", "key:V3"),
        examples: [ex("I [had] my hair [cut] yesterday.", "Kecha sochimni oldirdim."), ex("We're [having] a new kitchen [fitted].", "Yangi oshxona oʻrnattiryapmiz."), ex("You should [have] your teeth [checked].", "Tishlaringizni tekshirtirishingiz kerak.")],
      },
      {
        title: "get something done — ogʻzaki nutqda",
        titleEn: "I need to get my phone fixed.",
        text:
          "Jonli nutqda have oʻrniga koʻpincha [get] ishlatiladi: I need to [get] my phone [fixed]. Bu qolip yoqimsiz hodisa haqida ham ishlatiladi: She [had] her bag [stolen] — «Uning sumkasini oʻgʻirlab ketishdi» (u buni xohlamagan, albatta).",
        table: {
          head: ["Oʻzim qildim", "Boshqaga qildirdim"],
          rows: [
            ["I cut my hair.", "I had my hair cut."],
            ["She cleans her carpets.", "She has her carpets cleaned."],
            ["We'll paint the house.", "We'll have the house painted."],
          ],
          enCols: [0, 1],
        },
        warn: "✗ I had cut my hair (= oʻzim olgan edim). ✗ I had my hair cutted. → ✓ I [had] my hair [cut]. Tartib: have + narsa + V3.",
        tip: "Tartibni eslang: KIM (I) — QILDIRDI (had) — NIMANI (my car) — QANDAY HOLATGA (repaired).",
      },
    ],
  },
};
