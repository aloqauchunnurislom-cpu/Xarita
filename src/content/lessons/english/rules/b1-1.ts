import { ex, formula } from "../../build.ts";
import type { RulesOnly } from "./a2-1.ts";

/**
 * Rules of B1 stations 01–10 (plan docs/reja.md §4 U1), written on 2026-12-01 from the B1 grammar books in `ingliz tili/`
 * (Destination B1 grammar units, English Grammar in Use, Headway Intermediate / Pre-Intermediate grammar reference,
 * Round-Up 4). Book text is not copied and no book is named on the site. Examples use only A1, A2 and the B1 stations up
 * to this one (docs/daraja-mezoni.md: B1 — up to 12 words).
 */
export const b1Rules1: Record<string, RulesOnly> = {
  // ── B1-01 Tenses review and auxiliary verbs
  "B1-01": {
    intro: "Yordamchi feʼllar — ingliz gapining koʻrinmas ustunlari: savol, inkor va qisqa javob ularsiz qurilmaydi.",
    rules: [
      {
        title: "Har zamonning oʻz yordamchisi bor",
        titleEn: "do / be / have / will",
        text:
          "Oʻzbek tilida savolni «-mi» qoʻshimchasi, inkorni «-ma» yasaydi: «Ishlaysizmi?», «Ishlamayman». Ingliz tilida bu vazifani yordamchi feʼllar bajaradi, va har bir zamon oʻz yordamchisini tanlaydi. Present Simple — [do / does], Past Simple — [did], Continuous zamonlar — [am / is / are / was / were], Perfect zamonlar — [have / has], kelajak — [will].\n" +
          "Qoida bitta: savolda yordamchi egadan oldinga chiqadi, inkorda unga not qoʻshiladi, asosiy feʼl esa oʻz joyida qoladi.",
        table: {
          head: ["Zamon", "Tasdiq", "Savol", "Inkor"],
          rows: [
            ["Present Simple", "She works.", "Does she work?", "She doesn't work."],
            ["Past Simple", "She worked.", "Did she work?", "She didn't work."],
            ["Present Continuous", "She is working.", "Is she working?", "She isn't working."],
            ["Present Perfect", "She has worked.", "Has she worked?", "She hasn't worked."],
            ["will", "She will work.", "Will she work?", "She won't work."],
          ],
          enCols: [1, 2, 3],
        },
        warn: "✗ Does she works? ✗ Did you went? → ✓ [Does] she work? [Did] you go? Yordamchi zamonni oʻziga oladi — asosiy feʼl sodda qoladi.",
      },
      {
        title: "Qisqa javob — yordamchining aks-sadosi",
        titleEn: "Yes, I do. / No, she hasn't.",
        text:
          "Inglizlar savolga yolgʻiz «Yes» yoki «No» bilan javob bersa, bu biroz quruq eshitiladi. Odobli javobda savoldagi yordamchi qaytariladi: Do you like jazz? — Yes, I [do]. Has he finished? — No, he [hasn't]. Will they come? — Yes, they [will].\n" +
          "Oʻzbekchadagi «Ha, yoqtiraman», «Yoʻq, tugatmadi» kabi javoblarning inglizcha egizagi shu.",
        examples: [ex("Are you coming tonight? — Yes, I [am].", "Bugun kechqurun kelasizmi? — Ha."), ex("Did they call you? — No, they [didn't].", "Ular sizga qoʻngʻiroq qilishdimi? — Yoʻq."), ex("Have you ever been to Paris? — No, I [haven't].", "Hech Parijda boʻlganmisiz? — Yoʻq.")],
      },
      {
        title: "Urgʻu bilan tasdiq va qisqa savol",
        titleEn: "I do like it! / Do you?",
        text:
          "Yordamchi feʼl tasdiq gapda ham kelishi mumkin — fikrni kuchaytirish uchun: I [do] like your dress! — «Koʻylagingiz menga rostdan yoqdi!» Suhbatda esa qiziqish bildiruvchi qisqa savol yasaydi: I live in Khiva. — Oh, [do] you? «Shunaqami?»",
        tip: "Eslab qolish yoʻli: asosiy feʼl — yuk, yordamchi — uni koʻtaruvchi kran. Savolda kran oldinga chiqadi, yuk joyida qoladi.",
      },
    ],
  },

  // ── B1-02 Past Perfect
  "B1-02": {
    intro: "Oʻtmishdan ham oldingi oʻtmish: ikki voqeadan qaysi biri avvalroq boʻlganini had + V3 koʻrsatadi.",
    rules: [
      {
        title: "Oʻtmishdagi oʻtmish",
        titleEn: "When we arrived, the film had started.",
        text:
          "Ikki oʻtgan voqeani aytganda, baʼzan ulardan biri ikkinchisidan ancha oldin tugaganini koʻrsatish kerak boʻladi. Oʻzbek tilida bunda «-gan edi» shaklini ishlatamiz: «Biz kelganimizda film boshlangan edi». Ingliz tilida aynan shu maʼnoni Past Perfect beradi: When we arrived, the film [had started].\n" +
          "Past Simple bilan farqi juda nozik va muhim: When we arrived, the film started — «Biz kelganimizda film boshlandi» (birin-ketin). The film had started — «allaqachon boshlangan edi» (biz kechikdik).",
        formula: formula("Ega", "key:had", "key:V3"),
        examples: [ex("When I got to the station, the train [had left].", "Vokzalga yetganimda poyezd ketib boʻlgan edi."), ex("She [had never seen] snow before that winter.", "U oʻsha qishgacha hech qachon qor koʻrmagan edi."), ex("I didn't eat because I [had] already [had] lunch.", "Ovqat yemadim, chunki tushlikni qilib boʻlgan edim.")],
      },
      {
        title: "had hamma ega bilan bir xil",
        titleEn: "I had / she had / they had",
        text:
          "Past Perfect yasash oson: [had] hamma ega uchun bir xil, undan keyin feʼlning uchinchi shakli (V3) keladi. Ogʻzaki nutqda had qisqaradi: I'd, she'd, they'd. Inkor — [hadn't], savol — Had you…?",
        table: {
          head: ["Tasdiq", "Inkor", "Savol"],
          rows: [
            ["I had finished.", "I hadn't finished.", "Had you finished?"],
            ["She'd gone home.", "She hadn't gone home.", "Had she gone home?"],
          ],
          enCols: [0, 1, 2],
        },
        warn: "✗ When I arrived, she has left. → ✓ When I arrived, she [had left]. Oʻtmish haqida hikoyada has / have emas — had.",
      },
      {
        title: "Qachon kerak, qachon kerak emas",
        titleEn: "before / after / already / by the time",
        text:
          "Agar voqealar oddiy tartibda ketma-ket aytilsa, Past Perfect shart emas: I got up, had a shower and left. U faqat tartib buzilganda — avval sodir boʻlgani keyin aytilganda kerak. Koʻpincha [already], [never… before], [by the time] («…gan paytga kelib») soʻzlari bilan keladi.",
        tip: "Vaqt chizigʻini tasavvur qiling: Past Simple — «oʻshanda» degan nuqta, Past Perfect — undan chaproqdagi, avvalroqdagi nuqta.",
      },
    ],
  },

  // ── B1-03 Narrative tenses
  "B1-03": {
    intro: "Hikoya qilish sanʼati: fon, voqealar va undan oldingi voqea uchta oʻtgan zamon bilan tasvirlanadi.",
    rules: [
      {
        title: "Uch zamon — uch vazifa",
        titleEn: "It was raining. I opened the door. Someone had left a box.",
        text:
          "Yaxshi hikoya xuddi kinoga oʻxshaydi. Avval manzara chiziladi — [Past Continuous]: It [was raining] and the wind [was blowing]. Keyin voqealar birin-ketin roʻy beradi — [Past Simple]: I [opened] the door and [saw] a box. Agar hikoya ichida oldinroq boʻlgan narsa eslansa — [Past Perfect]: Someone [had left] it there in the night.\n" +
          "Oʻzbek tilida bu uch qatlamni «yogʻayotgan edi», «ochdim», «qoldirib ketgan ekan / edi» shakllari beradi.",
        table: {
          head: ["Zamon", "Hikoyadagi vazifasi", "Misol"],
          rows: [
            ["Past Continuous", "fon, davom etayotgan holat", "The sun was shining."],
            ["Past Simple", "asosiy voqealar zanjiri", "We got into the car."],
            ["Past Perfect", "undan oldingi voqea", "We had packed the bags the day before."],
          ],
          enCols: [2],
        },
      },
      {
        title: "Hikoya soʻzlari",
        titleEn: "suddenly, at first, in the end",
        text:
          "Ingliz hikoyasini bogʻlovchi soʻzlar jonlantiradi: [suddenly] — «birdan», [at first] — «avvaliga», [in the end] — «oxir-oqibat», [as soon as] — «…ishi bilanoq», [later] — «keyinroq». Ular voqealar zanjirini tinglovchiga aniq koʻrsatadi.",
        examples: [ex("We were walking home when [suddenly] the lights went out.", "Uyga ketayotgan edik, birdan chiroqlar oʻchdi."), ex("[At first] I didn't like the city, but [in the end] I loved it.", "Avvaliga shahar yoqmadi, oxir-oqibat uni sevib qoldim."), ex("When I woke up, everybody [had gone] to work.", "Uygʻonganimda hamma ishga ketib boʻlgan edi.")],
        warn: "✗ When I arrived, they were finishing dinner and they ate it two hours. → Hikoyada har zamon oʻz joyida: fon — Continuous, voqea — Simple, avvalgisi — Perfect.",
        tip: "Hikoya yozishdan oldin oʻzingizdan soʻrang: bu — fonmi, voqeami yoki undan oldin boʻlgan narsami?",
      },
    ],
  },

  // ── B1-04 Present Perfect Continuous
  "B1-04": {
    intro: "Oʻtmishda boshlangan va hali ham davom etayotgan jarayon: have been + -ing.",
    rules: [
      {
        title: "…dan beri davom etyapti",
        titleEn: "I have been waiting for an hour.",
        text:
          "Oʻzbekchada «Bir soatdan beri kutyapman» deganda ikki narsani aytamiz: kutish oʻtmishda boshlangan va hozir ham davom etyapti. Ingliz tilida bu Present Perfect Continuous bilan beriladi: I [have been waiting] for an hour.\n" +
          "Bu zamon jarayonning oʻziga, uning davomiyligiga eʼtibor beradi. Koʻpincha [for] (qancha vaqt), [since] (qachondan beri), [How long…?] bilan keladi.",
        formula: formula("Ega", "key:have / has been", "key:feʼl + -ing"),
        examples: [ex("She [has been learning] English for two years.", "U ikki yildan beri ingliz tilini oʻrganyapti."), ex("[How long have] you [been living] here?", "Bu yerda qancha vaqtdan beri yashayapsiz?"), ex("It [has been raining] since morning.", "Ertalabdan beri yomgʻir yogʻyapti.")],
        warn: "✗ I am waiting for an hour. ✗ I wait since morning. → ✓ I [have been waiting] for an hour. «…dan beri» — Present Perfect Continuous.",
      },
      {
        title: "Izi koʻrinib turgan jarayon",
        titleEn: "Your eyes are red. Have you been crying?",
        text:
          "Bu zamon yaqinda tugagan, lekin izi hozir koʻrinib turgan jarayon haqida ham ishlatiladi: I'm tired because I['ve been running]. — «Charchadim, chunki yugurdim». Your hands are dirty. [Have] you [been working] in the garden?",
        table: {
          head: ["", "Shakl"],
          rows: [
            ["Tasdiq", "I've been working. / She's been working."],
            ["Inkor", "I haven't been sleeping well."],
            ["Savol", "Have you been waiting long?"],
          ],
          enCols: [1],
        },
        tip: "Holat feʼllari (know, like, want, have — «egalik qilmoq») bu zamonni olmaydi: I [have known] him for years (✗ have been knowing).",
      },
    ],
  },

  // ── B1-05 Present Perfect Simple vs Continuous
  "B1-05": {
    intro: "Natija yoki jarayon: «nechta, qancha qildim» — Simple, «qancha vaqtdan beri qilyapman» — Continuous.",
    rules: [
      {
        title: "Natija va jarayon",
        titleEn: "I've written three letters. I've been writing all morning.",
        text:
          "Ikki zamon bir-biriga juda yaqin, farqi — qayerga nur tushirilganida. Present Perfect Simple [natijani] koʻrsatadi: nima tayyor, nechta, qancha: I['ve written] three letters. Present Perfect Continuous [jarayonni] koʻrsatadi: qancha vaqt band boʻldim: I['ve been writing] letters all morning.\n" +
          "Oʻzbekchada ham farq seziladi: «Uchta xat yozdim» va «Ertalabdan beri xat yozyapman».",
        table: {
          head: ["Simple — natija", "Continuous — jarayon"],
          rows: [
            ["I've read two books this week.", "I've been reading since lunch."],
            ["She's painted the kitchen.", "She's been painting all day."],
            ["How many cups have you drunk?", "How long have you been drinking coffee?"],
          ],
          enCols: [0, 1],
        },
      },
      {
        title: "Ish tugadimi?",
        titleEn: "I've painted the room. / I've been painting the room.",
        text:
          "Simple koʻpincha ish tugaganini bildiradi: I['ve painted] the room — xona boʻyalgan, tayyor. Continuous esa ish hali tugamagan boʻlishi mumkinligini aytadi: I['ve been painting] the room — boʻyayapman, balki hali tugatmaganman.\n" +
          "Son va miqdor (three letters, ten kilometres) bilan doim Simple ishlatiladi.",
        warn: "✗ I've been writing three letters. → ✓ I['ve written] three letters. Natija sanalsa — Simple.",
        tip: "Savol bering: «Nechta?» — Simple. «Qancha vaqt?» — Continuous (holat feʼllaridan tashqari).",
      },
    ],
  },

  // ── B1-06 Passive: Present and Past Simple
  "B1-06": {
    intro: "Ish kim tomonidan emas, ishning oʻzi muhim boʻlganda — majhul nisbat (passiv): be + V3.",
    rules: [
      {
        title: "Diqqat ishning oʻziga",
        titleEn: "Rice is grown in Khorezm.",
        text:
          "Oʻzbek tilida majhul nisbat «-il / -in» qoʻshimchasi bilan yasaladi: «Xorazmda sholi yetishtiriladi», «Uy 1990-yilda qurilgan». Bu gaplarda kim qilgani muhim emas yoki nomaʼlum. Ingliz tilida bu vazifani passiv bajaradi: [be] + feʼlning uchinchi shakli (V3).\n" +
          "Present Simple passiv — [am / is / are] + V3: Rice [is grown] in Khorezm. Past Simple passiv — [was / were] + V3: The house [was built] in 1990.",
        formula: formula("Ega", "key:am / is / are / was / were", "key:V3", "slot:(by …)"),
        examples: [ex("English [is spoken] in many countries.", "Ingliz tilida koʻp mamlakatlarda gapiriladi."), ex("This bridge [was built] a hundred years ago.", "Bu koʻprik yuz yil oldin qurilgan."), ex("The windows [are cleaned] every week.", "Derazalar har hafta tozalanadi.")],
      },
      {
        title: "by — kim tomonidan",
        titleEn: "The book was written by Abdulla Qodiriy.",
        text:
          "Agar ishni bajaruvchini aytish muhim boʻlsa, u [by] bilan qoʻshiladi: «Oʻtkan kunlar» [was written by] Abdulla Qodiriy. Koʻp hollarda by umuman kerak emas — ishni kim qilgani maʼlum yoki ahamiyatsiz: My bike [was stolen] (kim oʻgʻirlagani nomaʼlum).",
        table: {
          head: ["Faol (active)", "Majhul (passive)"],
          rows: [
            ["People speak Uzbek here.", "Uzbek is spoken here."],
            ["Someone stole my bike.", "My bike was stolen."],
            ["Navoi wrote this poem.", "This poem was written by Navoi."],
          ],
          enCols: [0, 1],
        },
        warn: "✗ The house built in 1990. ✗ English is speak here. → ✓ The house [was built]… English [is spoken]… be ham, V3 ham kerak.",
        tip: "Notoʻgʻri feʼllarning uchinchi shaklini (spoken, written, built) jadvaldan takrorlab turing — passiv ularsiz yasalmaydi.",
      },
    ],
  },

  // ── B1-07 Passive: other tenses and modals
  "B1-07": {
    intro: "Passiv har qanday zamonda: will be done, has been done, is being done, can be done.",
    rules: [
      {
        title: "Formula oʻzgarmaydi: be + V3",
        titleEn: "It will be finished. It has been sold.",
        text:
          "Passivning siri oddiy: zamonni [be] feʼli koʻrsatadi, asosiy feʼl esa doim V3 boʻlib qoladi. be qaysi zamonda tursa, butun gap oʻsha zamonda boʻladi: will [be] done, has [been] done, is [being] done.\n" +
          "Oʻzbekchada ham xuddi shunday: «tugatiladi», «sotilgan», «taʼmirlanyapti» — qoʻshimcha oʻzgaradi, «-il» esa joyida.",
        table: {
          head: ["Zamon", "Passiv", "Maʼnosi"],
          rows: [
            ["will", "The work will be finished tomorrow.", "Ish ertaga tugatiladi."],
            ["Present Perfect", "The house has been sold.", "Uy sotib boʻlingan."],
            ["Present Continuous", "The road is being repaired.", "Yoʻl taʼmirlanyapti."],
            ["Past Continuous", "The car was being washed.", "Mashina yuvilayotgan edi."],
          ],
          enCols: [1],
        },
      },
      {
        title: "Modal feʼllar bilan: can be, must be, should be",
        titleEn: "It can be done.",
        text:
          "Modal feʼldan keyin [be] + V3 keladi: This problem [can be solved]. — «Bu muammoni hal qilsa boʻladi». Phones [must be turned] off. — «Telefonlar oʻchirilishi shart». The letter [should be sent] today.",
        examples: [ex("Tickets [can be bought] online.", "Chiptalarni internet orqali sotib olish mumkin."), ex("All the food [has been eaten].", "Hamma ovqat yeb boʻlingan."), ex("A new school [is being built] in our street.", "Koʻchamizda yangi maktab qurilyapti.")],
        warn: "✗ It will finished. ✗ It has sold. → ✓ It [will be finished]. It [has been sold]. be ning shakli tushib qolmasin.",
        tip: "Passiv gapni tekshirish: be ning bitta shakli bormi (be / been / being / is…)? Undan keyin V3 bormi? Ikkalasi bor boʻlsa — gap toʻgʻri.",
      },
    ],
  },

  // ── B1-08 Future forms; may / might / could for the future
  "B1-08": {
    intro: "Kelajak turli shakllarda: reja, qaror, jadval, bashorat va ehtimol — har biriga oʻz shakli.",
    rules: [
      {
        title: "Kelajakning toʻrt rangi",
        titleEn: "will · going to · Present Continuous · Present Simple",
        text:
          "Oʻzbek tilida kelajak bitta qolip bilan aytilishi mumkin («boraman»), ingliz tilida esa gapiruvchining niyatiga qarab shakl tanlanadi. Shu daqiqada qilingan qaror va taklif — [will]: I['ll] carry it for you. Oldindan oʻylangan reja — [going to]: I['m going to] study medicine. Kelishilgan uchrashuv — [Present Continuous]: I['m meeting] Aziz at six. Jadval — [Present Simple]: The train [leaves] at 7.15.",
        table: {
          head: ["Niyat", "Shakl", "Misol"],
          rows: [
            ["shu zahoti qaror, vaʼda", "will", "I'll call you tonight."],
            ["oldindan reja", "going to", "We're going to move next year."],
            ["kelishilgan uchrashuv", "Present Continuous", "She's flying to Dubai on Monday."],
            ["jadval, dastur", "Present Simple", "The lesson starts at nine."],
          ],
          enCols: [2],
        },
      },
      {
        title: "Ehtimol: may, might, could",
        titleEn: "It might rain later.",
        text:
          "Kelajak haqida aniq bilmasak, [may], [might] yoki [could] ishlatamiz — hammasi «…ishi mumkin» degani: I [might] go to the party. We [could] be late. [may] biroz ishonchliroq, [might] va [could] — ehtimoli kamroq. Inkorda: might not / may not («…masligi mumkin»), lekin could not — «qila olmadi» maʼnosiga oʻtib ketadi, shuning uchun inkor ehtimolda ishlatilmaydi.",
        examples: [ex("I [might] see you at the weekend.", "Dam olish kunlari koʻrishishimiz mumkin."), ex("The shop [may] be closed tomorrow.", "Ertaga doʻkon yopiq boʻlishi mumkin."), ex("Take a jacket. It [could] get cold.", "Kurtka oling. Havo sovishi mumkin.")],
        warn: "✗ Maybe I will to come. ✗ I might to come. → ✓ I [might] come. Modal feʼldan keyin to yoʻq.",
        tip: "«Aniq» boʻlsa — will, «ehtimol» boʻlsa — may / might / could. Oʻzingizdan soʻrang: qanchalik ishonchim komil?",
      },
    ],
  },

  // ── B1-09 Future Continuous
  "B1-09": {
    intro: "Kelajakdagi aniq bir lahzada davom etib turgan ish: will be + -ing.",
    rules: [
      {
        title: "Ertaga shu paytda…",
        titleEn: "This time tomorrow I'll be flying to London.",
        text:
          "Oʻzbekchada «Ertaga shu paytda Londonga uchib ketayotgan boʻlaman» deymiz. Gapda kelajakdagi aniq bir lahza bor va oʻsha lahzada ish davom etayotgan boʻladi. Ingliz tilida bu Future Continuous: [will be] + feʼl + -ing.\n" +
          "Bu zamon Past Continuous ning kelajakdagi egizagi: oʻtmishda «soat oltida ovqatlanayotgan edim», kelajakda — «soat oltida ovqatlanayotgan boʻlaman».",
        formula: formula("Ega", "key:will be", "key:feʼl + -ing"),
        examples: [ex("At eight tonight we['ll be watching] the match.", "Bugun soat sakkizda oʻyinni koʻrayotgan boʻlamiz."), ex("Don't call at six. I['ll be driving].", "Oltida qoʻngʻiroq qilmang. Mashina haydayotgan boʻlaman."), ex("This time next week she['ll be lying] on a beach.", "Kelasi hafta shu paytda u plyajda yotgan boʻladi.")],
      },
      {
        title: "Muloyim savol",
        titleEn: "Will you be using the car tonight?",
        text:
          "Future Continuous savollarda muloyimlik bildiradi: kimningdir rejasini soʻraymiz, lekin iltimos qilayotganimizni bildirmaymiz. [Will] you [be using] the car tonight? — «Bugun kechqurun mashinadan foydalanasizmi?» (agar yoʻq boʻlsa, men olsam…)",
        warn: "✗ Tomorrow at ten I will work. (lahzada davom etayotgan ish) → ✓ Tomorrow at ten I['ll be working].",
        tip: "Vaqt ishorasi kalit: this time tomorrow, at 8 o'clock tonight, in an hour's time — davom etayotgan ish boʻlsa, will be + -ing.",
      },
    ],
  },

  // ── B1-10 Second Conditional
  "B1-10": {
    intro: "Xayoliy shart: «Agar … boʻlsa edi, … qilardim» — if + Past Simple, would + feʼl.",
    rules: [
      {
        title: "Hozirgi xayol, orzu",
        titleEn: "If I had more money, I would travel.",
        text:
          "Oʻzbekchada «Agar pulim koʻproq boʻlganida, sayohat qilardim» desak, biz hozirgi haqiqatga zid xayolni aytamiz: aslida pul yoʻq. Ingliz tilida bu Second Conditional: if qismida [Past Simple], natijada — [would] + feʼl.\n" +
          "Diqqat: Past Simple bu yerda oʻtmishni emas, xayoliylikni bildiradi. If I [had] a car… — «Mashinam boʻlganida…» (hozir, umuman).",
        formula: formula("If", "Ega", "key:Past Simple", "…,", "Ega", "key:would", "feʼl"),
        examples: [ex("If I [had] more time, I [would learn] French.", "Vaqtim koʻproq boʻlganida, fransuz tilini oʻrganardim."), ex("What [would] you [do] if you [won] a lot of money?", "Koʻp pul yutib olsangiz, nima qilardingiz?"), ex("If she [lived] nearer, we [would see] her more often.", "U yaqinroq yashaganida, uni tez-tez koʻrardik.")],
        warn: "✗ If I would have a car… → ✓ If I [had] a car, I [would]… would faqat natija qismida.",
      },
      {
        title: "If I were you — maslahat",
        titleEn: "If I were you, I'd see a doctor.",
        text:
          "Xayoliy shartda to be koʻpincha hamma ega bilan [were] boʻladi: If I [were] rich… If he [were] here… Mashhur ibora — If I [were] you, I['d]… — «Men sizning oʻrningizda boʻlsam, …qilardim». Bu ingliz tilida eng muloyim maslahat usullaridan biri.",
        table: {
          head: ["First Conditional (real)", "Second Conditional (xayoliy)"],
          rows: [
            ["If it rains, I'll stay home.", "If I lived by the sea, I'd swim every day."],
            ["Ehtimoli bor", "Haqiqatga zid yoki ehtimoli juda kam"],
          ],
          enCols: [0, 1],
        },
        tip: "Ikki shartni farqlang: «yomgʻir yogʻsa» (boʻlishi mumkin) — First; «dengiz boʻyida yashaganimda» (aslida yoʻq) — Second.",
      },
    ],
  },

  // ── B1-31 Unless and in case (2026-12-08: added in the learner-side audit, next free id; placed after B1-10)
  "B1-31": {
    intro: "Shartning ikki yangi bogʻlovchisi: unless — «agar … boʻlmasa», in case — «… boʻlib qolsa deb, oldindan».",
    rules: [
      {
        title: "unless = if … not",
        titleEn: "Unless you hurry, you'll miss the bus.",
        text:
          "«Shoshilmasangiz, avtobusga ulgurmaysiz» gapini ingliz tilida ikki xil aytish mumkin: [If] you [don't] hurry, you'll miss the bus = [Unless] you hurry, you'll miss the bus. [unless] — «agar … boʻlmasa»: inkor bogʻlovchining ichida, shuning uchun undan keyingi feʼl tasdiq shaklida turadi.\n" +
          "unless dan keyin ham, if dagidek, kelajak uchun Present Simple ishlatiladi.",
        examples: [ex("[Unless] you water these flowers, they'll die.", "Bu gullarni sugʻormasangiz, ular quriydi."), ex("I won't go [unless] you come with me.", "Siz men bilan bormasangiz, men ham bormayman.")],
        warn: "✗ Unless you don't hurry, you'll be late. → ✓ [Unless] you hurry, you'll be late. unless ning oʻzi «…masa» degani — ikkinchi inkor kerak emas.",
      },
      {
        title: "in case — ehtiyot uchun",
        titleEn: "Take a jacket in case it gets cold.",
        text:
          "[in case] — «… boʻlib qolishi mumkin, shuning uchun oldindan»: biror ishni ehtiyot uchun qilamiz. Take a jacket [in case] it [gets] cold — «Sovuq boʻlib qolsa deb, kurtka oling». Bu if emas: if bilan ish shart bajarilgandan keyin qilinadi, in case bilan — oldindan.\n" +
          "in case dan keyin ham kelajak uchun Present Simple keladi, will emas.",
        table: {
          head: ["", "Qachon?", "Misol"],
          rows: [
            ["if", "shart bajarilsa — keyin", "I'll call you if I'm late."],
            ["in case", "ehtiyot uchun — oldindan", "I'll take my phone in case I'm late."],
          ],
          enCols: [0, 2],
        },
        examples: [ex("Write down my number [in case] you get lost.", "Adashib qolsangiz deb, raqamimni yozib oling."), ex("I always carry some water [in case] I get thirsty.", "Chanqab qolsam deb, doim yonimda suv olib yuraman.")],
        warn: "✗ Take a coat in case it will be cold. → ✓ … [in case] it [is] cold.",
        tip: "unless ni «…masa», in case ni «…ib qolsa deb» deb tarjima qilib koʻring — qaysi biri kerakligi darhol bilinadi.",
      },
    ],
  },
};
