import { ex, fix, group, lesson, order, q, speak, tr } from "../build.ts";
import type { StationLesson } from "../types.ts";
import { rulesOf } from "./rules/index.ts";

/** A1 stations 21–25 (group 5). Before them: everything up to Present Simple affirmative, -s and frequency adverbs. */
export const g5: Record<string, StationLesson> = {
  // ── A1-21 Present Simple: negative
  "A1-21": lesson({
    intro: "«… -mayman» — don't / doesn't + feʼl. doesn't bilan feʼl -s ni yoʻqotadi.",
    rules: rulesOf("A1-21"),
    examples: [
      group("dont", "don't", [ex("I [don't] drink coffee.", "Men qahva ichmayman."), ex("We [don't] live in Tashkent.", "Biz Toshkentda yashamaymiz."), ex("They [don't] speak English.", "Ular inglizcha gapirmaydi.")]),
      group("doesnt", "doesn't", [ex("She [doesn't] like milk.", "U sutni yoqtirmaydi."), ex("My father [doesn't] work on Sunday.", "Dadam yakshanba kuni ishlamaydi."), ex("It [doesn't] rain here in summer.", "Bu yerda yozda yomgʻir yogʻmaydi.")]),
    ],
    quiz: [
      q("We ___ like coffee.", "Biz qahvani yoqtirmaymiz.", ["doesn't", "don't", "aren't"], 1, "we bilan don't."),
      q("He ___ in Samarkand.", "U Samarqandda yashamaydi.", ["doesn't live", "doesn't lives", "don't live"], 0, "doesn't + feʼl (-s siz)."),
      q("She ___ work on Sunday.", "U yakshanba kuni ishlamaydi.", ["don't", "doesn't", "isn't"], 1, "she bilan doesn't."),
      q("I ___ tired.", "Men charchagan emasman.", ["don't", "am not", "doesn't"], 1, "to be: am not."),
      q("I ___ milk.", "Men sut ichmayman.", ["am not drink", "don't drink", "doesn't drink"], 1, "I bilan don't."),
      q("My brother ___ football.", "Akam futbol oʻynamaydi.", ["doesn't play", "don't play", "doesn't plays"], 0, "he bilan doesn't + play."),
      q("Qaysi gap toʻgʻri?", "U choy ichmaydi.", ["She doesn't drinks tea.", "She doesn't drink tea.", "She don't drink tea."], 1, "doesn't + drink."),
      q("Qaysi gapda xato bor?", undefined, ["They don't work here.", "I am not like fish.", "He doesn't eat meat."], 1, "I don't like fish."),
    ],
    practice: {
      translate: [tr("Men goʻsht yemayman.", "I don't eat meat."), tr("U (ayol) ruscha gapirmaydi.", "She doesn't speak Russian."), tr("Biz shahar markazida yashamaymiz.", "We don't live in the city centre.", "We don't live in the city center.", "We don't live in the centre.", "We don't live in the center."), tr("Avtobus bu yerda toʻxtamaydi.", "The bus doesn't stop here.")],
      fix: [
        fix("He don't like rice.", "He doesn't like rice.", "he bilan doesn't."),
        fix("She doesn't plays tennis.", "She doesn't play tennis.", "doesn't dan keyin feʼl -s siz."),
        fix("I not work on Saturday.", ["I don't work on Saturday.", "I don't work on Saturdays."], "Inkor: don't + feʼl."),
        fix("They doesn't eat fish.", "They don't eat fish.", "they bilan don't."),
      ],
      order: [order("My friend doesn't watch TV."), order("We don't go to school on Sunday."), order("It doesn't snow in Termez.")],
      speaking: [
        speak("Say two things you don't like.", "Yoqtirmaydigan ikki narsangizni ayting.", "I don't like coffee. I don't like cold weather."),
        speak("Say what your friend doesn't eat.", "Doʻstingiz nimani yemasligini ayting.", "My friend doesn't eat …"),
        speak("Talk about your Sunday: two sentences with don't.", "Yakshanba kuni nima qilmasligingizni ayting.", "I don't work on Sunday."),
      ],
    },
  }),

  // ── A1-22 Present Simple: yes / no questions
  "A1-22": lesson({
    intro: "Do you…? Does she…? — savol uchun do / does gap boshiga chiqadi.",
    rules: rulesOf("A1-22"),
    examples: [
      group("do", "Do", [ex("[Do] you speak English? — Yes, I do.", "Inglizcha gapirasizmi? — Ha."), ex("[Do] they live here? — No, they don't.", "Ular shu yerda yashaydimi? — Yoʻq.")]),
      group("does", "Does", [ex("[Does] Malika go to school? — Yes, she does.", "Malika maktabga boradimi? — Ha."), ex("[Does] your father work on Sunday? — No, he doesn't.", "Dadangiz yakshanba kuni ishlaydimi? — Yoʻq.")]),
    ],
    quiz: [
      q("___ you play the piano?", "Pianino chalasizmi?", ["Are", "Does", "Do"], 2, "you bilan Do."),
      q("___ Malika go to school?", "Malika maktabga boradimi?", ["Do", "Does", "Is"], 1, "she bilan Does."),
      q("Does she ___ here?", "U shu yerda ishlaydimi?", ["works", "work", "working"], 1, "Does + oddiy feʼl."),
      q("Do you like tea? — Yes, I ___.", "Ha.", ["like", "do", "am"], 1, "Yes, I do."),
      q("Does he drive? — No, he ___.", "Yoʻq.", ["don't", "doesn't", "isn't"], 1, "No, he doesn't."),
      q("___ you tired?", "Charchadingizmi?", ["Do", "Are", "Does"], 1, "to be: Are you…?"),
      q("___ your parents live in Bukhara?", "Ota-onangiz Buxoroda yashaydimi?", ["Does", "Do", "Are"], 1, "parents = they: Do."),
      q("Qaysi gapda xato bor?", undefined, ["Do you like music?", "Does she works here?", "Does it rain a lot?"], 1, "Does she work."),
    ],
    practice: {
      translate: [tr("Siz qahva ichasizmi?", "Do you drink coffee?"), tr("Akangiz Toshkentda ishlaydimi?", "Does your brother work in Tashkent?"), tr("Ular futbol oʻynaydimi?", "Do they play football?"), tr("Doʻkon yakshanba kuni ochiladimi?", "Does the shop open on Sunday?", "Does the shop open on Sundays?")],
      fix: [
        fix("Do she speak English?", "Does she speak English?", "she bilan does."),
        fix("You like music?", "Do you like music?", "Savol: Do + ega + feʼl."),
        fix("Does he plays chess?", "Does he play chess?", "does dan keyin feʼl -s siz."),
        fix("Do you are hungry?", "Are you hungry?", "to be bilan do kerak emas: Are you…?"),
      ],
      order: [order("Does your sister live here?"), order("Do you walk to work?"), order("Does it rain a lot in spring?")],
      speaking: [
        speak("Do you like tea?", "Choy yoqadimi?", "Yes, I do. / No, I don't."),
        speak("Does your mother work?", "Onangiz ishlaydimi?", "Yes, she does. / No, she doesn't."),
        speak("Do you get up early?", "Erta turasizmi?", "Yes, I do. I get up at six. / No, I don't."),
      ],
    },
  }),

  // ── A1-23 Wh-questions and word order
  "A1-23": lesson({
    intro: "Where, what, when, who, how… — savol soʻzi gap boshida, keyin do / does yoki am / is / are.",
    rules: rulesOf("A1-23"),
    examples: [
      group("do", "do / does bilan", [ex("[Where] do you buy bread?", "Nonni qayerdan olasiz?"), ex("[What] does your sister study?", "Singlingiz nimani oʻqiydi?"), ex("[When] do you go to bed?", "Qachon yotasiz?")]),
      group("be", "to be bilan", [ex("[What] is your phone number?", "Telefon raqamingiz qanday?"), ex("[How old] is your grandmother?", "Buvingiz necha yoshda?"), ex("[Where] are my keys?", "Kalitlarim qayerda?")]),
    ],
    quiz: [
      q("Qaysi savol toʻgʻri?", "Nima xohlaysiz?", ["What you want?", "What do you want?", "What you do want?"], 1, "Savol soʻzi + do + ega + feʼl."),
      q("___ old are you?", "Necha yoshdasiz?", ["What", "How", "Who"], 1, "Yosh: How old."),
      q("What ___ your mother cook on Sunday?", "Onangiz yakshanba kuni nima pishiradi?", ["do", "does", "is"], 1, "mother = she: does."),
      q("___ is your name?", "Ismingiz nima?", ["What", "Where", "Who"], 0, "Nima: what."),
      q("Where ___ the bank?", "Bank qayerda?", ["does", "is", "do"], 1, "to be: is."),
      q("___ do you get up?", "Qachon turasiz?", ["When", "Who", "What"], 0, "Qachon: when."),
      q("Qaysi savol toʻgʻri?", "U nima ish qiladi?", ["What does she do?", "What she does?", "What do she do?"], 0, "does + ega + do."),
      q("___ is your English teacher?", "Ingliz tili oʻqituvchingiz kim?", ["What", "Who", "Where"], 1, "Kim: who."),
    ],
    practice: {
      translate: [tr("Qayerda ishlaysiz?", "Where do you work?"), tr("Akangiz nima ichadi?", "What does your brother drink?"), tr("Dars qachon boshlanadi?", "When does the lesson start?", "When does the lesson begin?", "What time does the lesson start?"), tr("Qaysi tilda gapirasiz?", "What language do you speak?", "Which language do you speak?")],
      fix: [
        fix("Where your sister works?", "Where does your sister work?", "Savol soʻzi + does + ega + feʼl."),
        fix("What time you get up?", "What time do you get up?", "Savol soʻzidan keyin do."),
        fix("What does he wants?", "What does he want?", "does dan keyin feʼl -s siz."),
        fix("Where is live Aziz?", "Where does Aziz live?", "Oddiy feʼl bilan is emas, does."),
      ],
      order: [order("What do you eat for breakfast?"), order("When does your father come home?"), order("Where do your grandparents live?")],
      speaking: [
        speak("Where do you live?", "Qayerda yashaysiz?", "I live in …"),
        speak("What do you do?", "Nima ish qilasiz?", "I am a student. / I work in …"),
        speak("When do you get up?", "Qachon turasiz?", "I get up at …"),
      ],
    },
  }),

  // ── A1-24 Object pronouns
  "A1-24": lesson({
    intro: "me, him, her, us, them — feʼldan keyin keladigan olmoshlar («meni, unga»).",
    rules: rulesOf("A1-24"),
    examples: [
      group("v", "Feʼldan keyin", [ex("I know [him].", "Men uni bilaman."), ex("Please help [me].", "Iltimos, menga yordam bering."), ex("We help [them].", "Biz ularga yordam beramiz.")]),
      group("p", "Predlogdan keyin", [ex("This gift is for [her].", "Bu sovgʻa u uchun."), ex("Come with [us].", "Biz bilan yuring."), ex("Look at [it]!", "Unga qarang!")]),
    ],
    quiz: [
      q("I know Aziz. I like ___.", "Uni yoqtiraman.", ["he", "him", "his"], 1, "Feʼldan keyin him."),
      q("Malika is nice. We often help ___.", "Biz unga tez-tez yordam beramiz.", ["she", "her", "hers"], 1, "Feʼldan keyin her."),
      q("Please call ___.", "Iltimos, menga qoʻngʻiroq qiling.", ["I", "my", "me"], 2, "Feʼldan keyin me."),
      q("My parents live in Bukhara. I visit ___ every month.", "Ularni har oy koʻrgani boraman.", ["they", "them", "their"], 1, "they → them."),
      q("This book is for ___.", "Bu kitob siz uchun.", ["you", "your", "yours"], 0, "Predlogdan keyin you."),
      q("Qaysi gap toʻgʻri?", "U bizni biladi.", ["He knows we.", "He knows us.", "He knows our."], 1, "we → us."),
      q("Where is the cat? I can't see ___.", "Mushuk qayerda? Uni koʻrmayapman.", ["it", "its", "him"], 0, "Hayvon / narsa: it."),
      q("Qaysi gapda xato bor?", undefined, ["Look at them.", "Come with me.", "This is for she."], 2, "Predlogdan keyin her."),
    ],
    practice: {
      translate: [tr("Men uni (ayol) taniyman.", "I know her."), tr("Ular bizga yordam beradi.", "They help us."), tr("Akam meni maktabga olib boradi.", "My brother takes me to school."), tr("Biz ularni har yakshanba koʻramiz.", "We see them every Sunday.", "We visit them every Sunday.")],
      fix: [
        fix("He loves she.", "He loves her.", "Feʼldan keyin — her."),
        fix("Can you help I?", "Can you help me?", "Feʼldan keyin — me."),
        fix("Our teacher likes we.", "Our teacher likes us.", "Feʼldan keyin — us."),
        fix("I see they every day.", "I see them every day.", "Feʼldan keyin — them."),
      ],
      order: [order("Do you know him?"), order("She often writes to us."), order("Give it to her, please.")],
      speaking: [
        speak("Do you know your neighbours?", "Qoʻshnilaringizni bilasizmi?", "Yes, I know them well. / No, I don't know them."),
        speak("Who helps you with English?", "Ingliz tilida sizga kim yordam beradi?", "My teacher helps me."),
        speak("Do you often call your mother?", "Onangizga tez-tez qoʻngʻiroq qilasizmi?", "Yes, I call her every day."),
      ],
    },
  }),

  // ── A1-25 And / but / or
  "A1-25": lesson({
    intro: "and — va, but — lekin, or — yoki. Ikki soʻz yoki ikki gapni bogʻlaydi.",
    rules: rulesOf("A1-25"),
    examples: [
      group("and", "and", [ex("I have got a cat [and] a dog.", "Mening mushugim va itim bor."), ex("Aziz [and] Malika are students.", "Aziz va Malika talaba.")]),
      group("but", "but", [ex("My house is small, [but] it is nice.", "Uyim kichik, lekin yoqimli."), ex("She can sing, [but] she can't dance.", "U qoʻshiq ayta oladi, lekin raqsga tusha olmaydi.")]),
      group("or", "or", [ex("Do you want tea [or] coffee?", "Choy xohlaysizmi yoki qahva?"), ex("Is it hot [or] cold?", "Issiqmi yoki sovuq?")]),
    ],
    quiz: [
      q("I like tea ___ cake.", "Choy va tortni yaxshi koʻraman.", ["but", "and", "or"], 1, "Qoʻshish: and."),
      q("I like apples, ___ I don't like bananas.", "Olmani yaxshi koʻraman, lekin bananni yoqtirmayman.", ["but", "or", "and"], 0, "Qarama-qarshi: but."),
      q("Tea ___ coffee?", "Choymi yoki qahva?", ["and", "but", "or"], 2, "Tanlov: or."),
      q("Aziz ___ Malika are friends.", "Aziz va Malika doʻst.", ["or", "and", "but"], 1, "and."),
      q("He is rich, ___ he isn't happy.", "U boy, lekin baxtli emas.", ["and", "or", "but"], 2, "Qarama-qarshi: but."),
      q("Is the film long ___ short?", "Film uzunmi yoki qisqa?", ["or", "and", "but"], 0, "Tanlov: or."),
      q("I don't drink tea ___ coffee.", "Men choy ham, qahva ham ichmayman.", ["and", "or", "but"], 1, "Inkorda or."),
      q("Qaysi gap toʻgʻri?", "U suza oladi, lekin hayday olmaydi.", ["He can swim and he can't drive.", "He can swim, but he can't drive.", "He can swim or he can't drive."], 1, "Qarama-qarshi: but."),
    ],
    practice: {
      translate: [tr("Men non va sut sotib olaman.", "I buy bread and milk."), tr("Uy eski, lekin chiroyli.", "The house is old, but it is beautiful.", "The house is old but beautiful."), tr("Avtobusda borasizmi yoki taksida?", "Do you go by bus or by taxi?", "Do you go by bus or taxi?"), tr("U (erkak) ruscha gapiradi, lekin inglizcha gapirmaydi.", "He speaks Russian, but he doesn't speak English.")],
      fix: [
        fix("Is it Monday and Tuesday today?", "Is it Monday or Tuesday today?", "Tanlov — or."),
        fix("I can read, and I can't write.", "I can read, but I can't write.", "Qarama-qarshi fikr — but."),
        fix("I don't like milk and juice.", "I don't like milk or juice.", "Inkor gapda — or."),
        fix("My sister and me are students.", "My sister and I are students.", "Ega oʻrnida — I."),
      ],
      order: [order("Do you want juice or water?"), order("The film is long but interesting."), order("We have got a cat and two dogs.")],
      speaking: [
        speak("Do you like tea or coffee?", "Choy yoqadimi yoki qahva?", "I like tea, but I don't like coffee."),
        speak("Have you got brothers and sisters?", "Aka-uka va opa-singillaringiz bormi?", "I have got a brother and a sister."),
        speak("Say what you can do and what you can't do.", "Nima qila olishingiz va nima qila olmasligingizni ayting.", "I can swim, but I can't drive."),
      ],
    },
  }),
};
