import { ex, fix, group, lesson, q, speak } from "../build.ts";
import type { StationLesson } from "../types.ts";

/**
 * Practice checkpoints of the A1 roadmap (user request 2026-12-09): a reading text built from the grammar just taught, then the
 * reading exercises. The texts and exercises are the user's (1.2, 1.4, 1.6); the Uzbek lines are translations. «Misollar» = the
 * text (with an Uzbek line under each paragraph), «Bilimni sinash» = the exercises A / B (tests) and C (change the sentence).
 */
const tf = (prompt: string, uz: string, right: boolean, explain: string) => q(prompt, uz, ["True", "False"], right ? 0 : 1, explain);

export const practiceA1: Record<string, StationLesson> = {
  // ── 1.2 Introducing Myself · To be: positive
  "A1-P01": lesson({
    intro: "Matnni oʻqing: unda am / is / are ishlatilgan. Soʻng mashqlarni bajaring.",
    rules: [],
    examples: [
      group("text", "Matn: Introducing Myself", [
        ex("Hello! My name is Aziz. I [am] 18 years old. I [am] from Tashkent, Uzbekistan. I [am] a student.", "Salom! Mening ismim Aziz. Men 18 yoshdaman. Men Oʻzbekistonning Toshkent shahridanman. Men talabaman."),
        ex("My friend [is] Umid. He [is] 19 years old. He [is] from Samarkand. He [is] a student too. His English teacher [is] Mr Karim. Mr Karim [is] very kind.", "Doʻstim — Umid. U 19 yoshda. U Samarqanddan. U ham talaba. Uning ingliz tili oʻqituvchisi — Karim janob. Karim janob juda mehribon."),
        ex("My other friend [is] Madina. She [is] 18 years old. She [is] from Bukhara. She [is] a student.", "Boshqa doʻstim — Madina. U 18 yoshda. U Buxorodan. U talaba."),
        ex("We [are] good friends. We [are] in the same English class. The class [is] small. The students [are] friendly. We [are] happy together.", "Biz yaxshi doʻstmiz. Biz bir xil ingliz tili sinfidamiz. Sinf kichik. Talabalar samimiy. Biz birga xursandmiz."),
        ex("I [am] very happy. English [is] interesting!", "Men juda xursandman. Ingliz tili qiziqarli!"),
      ]),
    ],
    quiz: [
      tf("Aziz is 18 years old.", "Aziz 18 yoshda.", true, "Matnda: I am 18 years old."),
      tf("Umid is from Tashkent.", "Umid Toshkentdan.", false, "Umid Samarqanddan: He is from Samarkand."),
      tf("Madina is from Bukhara.", "Madina Buxorodan.", true, "Matnda: She is from Bukhara."),
      tf("Mr Karim is an English teacher.", "Karim janob — ingliz tili oʻqituvchisi.", true, "Matnda: His English teacher is Mr Karim."),
      tf("The English class is big.", "Ingliz tili sinfi katta.", false, "Matnda: The class is small."),
      q("I ___ a student.", "Men talabaman.", ["am", "is", "are"], 0, "I bilan faqat am."),
      q("Umid ___ 19 years old.", "Umid 19 yoshda.", ["is", "am", "are"], 0, "Umid = he: is."),
      q("Madina ___ from Bukhara.", "Madina Buxorodan.", ["are", "is", "am"], 1, "Madina = she: is."),
      q("We ___ good friends.", "Biz yaxshi doʻstmiz.", ["are", "is", "am"], 0, "We bilan are."),
      q("The students ___ friendly.", "Talabalar samimiy.", ["is", "am", "are"], 2, "Koʻplik (the students = they): are."),
    ],
  }),

  // ── 1.4 People Around Me · To be: negative
  "A1-P02": lesson({
    intro: "Matnni oʻqing: unda inkor shakllar (isn't, aren't) ishlatilgan. Soʻng mashqlarni bajaring.",
    rules: [],
    examples: [
      group("text", "Matn: People Around Me", [
        ex("My name is Lola. I am 19 years old. I am from Fergana. My family is small.", "Mening ismim Lola. Men 19 yoshdaman. Men Fargʻonadanman. Oilam kichik."),
        ex("My father [isn't] a doctor. He is a driver. My mother [isn't] a driver. She is a teacher. She [isn't] 35 years old. She is 42.", "Dadam shifokor emas. U haydovchi. Onam haydovchi emas. U oʻqituvchi. U 35 yoshda emas. U 42 yoshda."),
        ex("My brother is 15 years old. He [isn't] a university student. He is a school pupil. He [isn't] a teacher. My little sister is 8 years old. She [isn't] a school pupil yet.", "Akam 15 yoshda. U universitet talabasi emas. U maktab oʻquvchisi. U oʻqituvchi emas. Kichik singlim 8 yoshda. U hali maktab oʻquvchisi emas."),
        ex("My grandparents [aren't] in Fergana. They are in Tashkent. My grandfather [isn't] 60 years old. He is 70. My grandmother [isn't] young. She is 67.", "Bobom bilan buvim Fargʻonada emas. Ular Toshkentda. Bobom 60 yoshda emas. U 70 yoshda. Buvim yosh emas. U 67 yoshda."),
        ex("My family [isn't] big, but we are happy. We [aren't] a perfect family, but we are very close.", "Oilam katta emas, lekin biz xursandmiz. Biz mukammal oila emasmiz, lekin juda inoqmiz."),
      ]),
    ],
    quiz: [
      tf("Lola's father isn't a doctor.", "Lolaning dadasi shifokor emas.", true, "Matnda: My father isn't a doctor."),
      tf("Her mother isn't a teacher.", "Uning onasi oʻqituvchi emas.", false, "Onasi oʻqituvchi: She is a teacher."),
      tf("Her brother isn't a university student.", "Uning akasi universitet talabasi emas.", true, "Matnda: He isn't a university student."),
      tf("Her sister isn't 8 years old.", "Uning singlisi 8 yoshda emas.", false, "Singlisi 8 yoshda: She is 8 years old."),
      tf("Her grandparents aren't in Fergana.", "Uning bobo-buvisi Fargʻonada emas.", true, "Matnda: My grandparents aren't in Fergana."),
      q("Lola's father ___ a doctor.", "Lolaning dadasi shifokor emas.", ["isn't", "aren't", "am not"], 0, "Father = he: isn't."),
      q("Her mother ___ a driver.", "Uning onasi haydovchi emas.", ["aren't", "isn't", "am not"], 1, "Mother = she: isn't."),
      q("Her brother ___ a university student.", "Uning akasi universitet talabasi emas.", ["am not", "aren't", "isn't"], 2, "Brother = he: isn't."),
      q("Her grandparents ___ in Fergana.", "Uning bobo-buvisi Fargʻonada emas.", ["aren't", "isn't", "am not"], 0, "Koʻplik (grandparents = they): aren't."),
      q("The family ___ big.", "Oila katta emas.", ["aren't", "isn't", "am not"], 1, "The family = it: isn't."),
    ],
    practice: {
      fix: [
        fix("My father is a doctor.", ["My father isn't a doctor.", "My father is not a doctor."], "Inkor: is + not."),
        fix("My brother is a teacher.", ["My brother isn't a teacher.", "My brother is not a teacher."], "Inkor: is + not."),
        fix("My grandparents are in Fergana.", ["My grandparents aren't in Fergana.", "My grandparents are not in Fergana."], "Inkor: are + not."),
        fix("My sister is 10 years old.", ["My sister isn't 10 years old.", "My sister is not 10 years old."], "Inkor: is + not."),
        fix("We are at school.", ["We aren't at school.", "We are not at school."], "Inkor: are + not."),
      ],
    },
  }),

  // ── 1.6 Meet a New Friend · To be: questions and short answers
  "A1-P03": lesson({
    intro: "Suhbatni oʻqing: unda savollar va qisqa javoblar bor. Soʻng mashqlarni bajaring.",
    rules: [],
    examples: [
      group("dialogue", "Suhbat: Meet a New Friend", [
        ex("It is the first day of an English class. Two students meet in the classroom. Their names are Otabek and Samira.", "Ingliz tili kursining birinchi kuni. Ikki talaba sinfxonada uchrashadi. Ularning ismlari — Otabek va Samira."),
        ex("Otabek: Hello! [Are] you a new student?", "Otabek: Salom! Siz yangi talabamisiz?"),
        ex("Samira: Yes, I [am]. [Are] you a student here too?", "Samira: Ha. Siz ham shu yerda oʻqiysizmi?"),
        ex("Otabek: Yes, I [am]. [Are] you from Tashkent?", "Otabek: Ha. Siz Toshkentdanmisiz?"),
        ex("Samira: No, I'm [not]. I'm from Bukhara. [Are] you from Tashkent?", "Samira: Yoʻq. Men Buxorodanman. Siz Toshkentdanmisiz?"),
        ex("Otabek: Yes, I [am]. [Are] you 18 years old?", "Otabek: Ha. Siz 18 yoshdamisiz?"),
        ex("Samira: No, I'm [not]. I'm 19. [Are] you 19 too?", "Samira: Yoʻq. Men 19 yoshdaman. Siz ham 19 yoshdamisiz?"),
        ex("Otabek: No, I'm [not]. I'm 18.", "Otabek: Yoʻq. Men 18 yoshdaman."),
        ex("Samira: [Is] Mr Karim our English teacher?", "Samira: Karim janob bizning ingliz tili oʻqituvchimizmi?"),
        ex("Otabek: Yes, he [is]. [Is] he from Tashkent?", "Otabek: Ha. U Toshkentdanmi?"),
        ex("Samira: No, he [isn't]. He is from Samarkand.", "Samira: Yoʻq. U Samarqanddan."),
        ex("Otabek: [Are] Ali and Aziz in our class?", "Otabek: Ali bilan Aziz bizning sinfdami?"),
        ex("Samira: Yes, they [are]. [Are] they friends?", "Samira: Ha. Ular doʻstmi?"),
        ex("Otabek: Yes, they [are]. [Are] we classmates now?", "Otabek: Ha. Biz endi sinfdoshmizmi?"),
        ex("Samira: Yes, we [are]!", "Samira: Ha!"),
        ex("Otabek: [Are] you happy here?", "Otabek: Bu yerda xursandmisiz?"),
        ex("Samira: Yes, I [am]. [Are] you happy too?", "Samira: Ha. Siz ham xursandmisiz?"),
        ex("Otabek: Yes, I [am]!", "Otabek: Ha!"),
      ]),
    ],
    quiz: [
      q("Is Samira a new student?", "Samira yangi talabami?", ["Yes, she is.", "No, she isn't.", "Yes, he is."], 0, "Matnda: Yes, I am — Samira haqida: Yes, she is."),
      q("Is Samira from Tashkent?", "Samira Toshkentdanmi?", ["Yes, she is.", "No, she isn't.", "No, he isn't."], 1, "Samira Buxorodan: No, she isn't."),
      q("Is Otabek 19 years old?", "Otabek 19 yoshdami?", ["No, he isn't.", "Yes, he is.", "No, she isn't."], 0, "Otabek 18 yoshda: No, he isn't."),
      q("Is Mr Karim from Samarkand?", "Karim janob Samarqanddanmi?", ["No, he isn't.", "No, she isn't.", "Yes, he is."], 2, "Matnda: He is from Samarkand: Yes, he is."),
      q("Are Ali and Aziz in their class?", "Ali bilan Aziz oʻz sinfidami?", ["Yes, they are.", "No, they aren't.", "Yes, we are."], 0, "Matnda: Yes, they are."),
      q("Are Otabek and Samira classmates?", "Otabek bilan Samira sinfdoshmi?", ["No, they aren't.", "Yes, they are.", "Yes, we are."], 1, "Matnda: Yes, we are! — ular haqida: Yes, they are."),
      q("Are they happy?", "Ular xursandmi?", ["Yes, they are.", "No, they aren't.", "Yes, they is."], 0, "Ikkalasi ham xursand: Yes, they are."),
      q("Are you a student? Yes, ___.", "Siz talabamisiz? Ha.", ["I am", "I'm", "you are"], 0, "Ijobiy qisqa javobda qisqartma yoʻq: Yes, I am."),
      q("Is Samira 18 years old? No, ___.", "Samira 18 yoshdami? Yoʻq.", ["she is", "she isn't", "I'm not"], 1, "Samira 19 yoshda: No, she isn't."),
      q("Is Mr Karim from Tashkent? No, ___.", "Karim janob Toshkentdanmi? Yoʻq.", ["he isn't", "he is", "he not"], 0, "No, he isn't."),
      q("Are Ali and Aziz friends? Yes, ___.", "Ali bilan Aziz doʻstmi? Ha.", ["they aren't", "we are", "they are"], 2, "Yes, they are."),
      q("Are Otabek and Samira classmates? Yes, ___.", "Otabek bilan Samira sinfdoshmi? Ha.", ["they are", "they is", "we are"], 0, "Ular haqida: Yes, they are."),
    ],
  }),

  // ── 1.8 Things in My Classroom · singular and plural nouns
  "A1-P04": lesson({
    intro: "Matnni oʻqing: unda birlik va koʻplik otlar ishlatilgan. Soʻng mashqlarni bajaring.",
    rules: [],
    examples: [
      group("text", "Matn: Things in My Classroom", [
        ex("Hello! I am Ali. I am in Class 5. I am happy at school.", "Salom! Men Aliman. Men 5-sinfdaman. Men maktabda xursandman."),
        ex("Look at the classroom!", "Sinfxonaga qarang!"),
        ex("One [book] is blue. Two [books] are green. One [pen] is black. Three [pens] are blue. One [desk] is big. Four [desks] are brown. One [chair] is small. Six [chairs] are black.", "Bitta kitob koʻk. Ikkita kitob yashil. Bitta ruchka qora. Uchta ruchka koʻk. Bitta parta katta. Toʻrtta parta jigarrang. Bitta stul kichkina. Oltita stul qora."),
        ex("One [window] is big. Two [windows] are open. One [door] is brown. Two [pictures] are beautiful.", "Bitta deraza katta. Ikkita deraza ochiq. Bitta eshik jigarrang. Ikkita rasm chiroyli."),
        ex("[Books], [pens], [desks], [chairs] and [windows] are classroom objects. They are important at school.", "Kitoblar, ruchkalar, partalar, stullar va derazalar — sinfxona buyumlari. Ular maktabda muhim."),
        ex("Class 5 is nice. Students are happy. Teachers are kind.", "5-sinf yaxshi. Oʻquvchilar xursand. Oʻqituvchilar mehribon."),
      ]),
    ],
    quiz: [
      tf("One book is blue.", "Bitta kitob koʻk.", true, "Matnda: One book is blue."),
      tf("Three pens are black.", "Uchta ruchka qora.", false, "Uchta ruchka koʻk: Three pens are blue."),
      tf("Four desks are brown.", "Toʻrtta parta jigarrang.", true, "Matnda: Four desks are brown."),
      tf("Six chairs are blue.", "Oltita stul koʻk.", false, "Stullar qora: Six chairs are black."),
      tf("Two windows are open.", "Ikkita deraza ochiq.", true, "Matnda: Two windows are open."),
      q("One book, two ___.", "Bitta kitob, ikkita …", ["books", "bookes", "book"], 0, "Oddiy ot: + s."),
      q("One pen, three ___.", "Bitta ruchka, uchta …", ["pen", "pens", "penes"], 1, "Oddiy ot: + s."),
      q("One desk, four ___.", "Bitta parta, toʻrtta …", ["deskes", "desk", "desks"], 2, "Oddiy ot: + s."),
      q("One chair, six ___.", "Bitta stul, oltita …", ["chairs", "chaires", "chair"], 0, "Oddiy ot: + s."),
      q("One window, two ___.", "Bitta deraza, ikkita …", ["window", "windows", "windowes"], 1, "Oddiy ot: + s."),
      q("Books → ___ (birlik)", "kitoblar → …", ["book", "bookes", "books"], 0, "Birlikda -s tushadi."),
      q("Chairs → ___ (birlik)", "stullar → …", ["chaire", "chair", "chairss"], 1, "Birlikda -s tushadi."),
      q("Pens → ___ (birlik)", "ruchkalar → …", ["pene", "pens", "pen"], 2, "Birlikda -s tushadi."),
      q("Windows → ___ (birlik)", "derazalar → …", ["window", "windowe", "windows"], 0, "Birlikda -s tushadi."),
      q("Desks → ___ (birlik)", "partalar → …", ["deske", "desk", "desks"], 1, "Birlikda -s tushadi."),
    ],
  }),

  // ── 1.10 My School Bag · a / an
  "A1-P05": lesson({
    intro: "Matnni oʻqing: unda a va an ishlatilgan. Soʻng mashqlarni bajaring.",
    rules: [],
    examples: [
      group("text", "Matn: My School Bag", [
        ex("Hello! I am Malika. This is my school bag. It is blue and big.", "Salom! Men Malikaman. Bu mening maktab sumkam. U koʻk va katta."),
        ex("[A] book is in my bag. It is green. [A] notebook is in my bag. It is red. [A] pen is black. [A] pencil is yellow.", "Sumkamda bitta kitob bor. U yashil. Sumkamda daftar bor. U qizil. Ruchka qora. Qalam sariq."),
        ex("I have [an] orange ruler. [An] eraser is small. [An] English book is in my bag too. [A] pencil case is blue. It is nice.", "Mening toʻq sariq chizgʻichim bor. Oʻchirgʻich kichkina. Sumkamda ingliz tili kitobi ham bor. Penal koʻk. U chiroyli."),
        ex("My school bag is very important. It is [a] good school bag!", "Maktab sumkam juda muhim. U yaxshi maktab sumkasi!"),
      ]),
    ],
    quiz: [
      tf("Malika's school bag is blue.", "Malikaning maktab sumkasi koʻk.", true, "Matnda: It is blue and big."),
      tf("A book is red.", "Kitob qizil.", false, "Kitob yashil: It is green."),
      tf("A notebook is green.", "Daftar yashil.", false, "Daftar qizil: It is red."),
      tf("An orange ruler is in her school bag.", "Uning sumkasida toʻq sariq chizgʻich bor.", true, "Matnda: I have an orange ruler."),
      tf("Her pencil case is blue.", "Uning penali koʻk.", true, "Matnda: A pencil case is blue."),
      q("___ book", "kitob", ["A", "An", "The"], 0, "book undosh bilan boshlanadi: a."),
      q("___ orange", "apelsin", ["A", "An", "The"], 1, "orange unli bilan boshlanadi: an."),
      q("___ pen", "ruchka", ["An", "The", "A"], 2, "pen undosh bilan boshlanadi: a."),
      q("___ apple", "olma", ["An", "A", "The"], 0, "apple unli bilan boshlanadi: an."),
      q("___ ruler", "chizgʻich", ["A", "An", "The"], 0, "ruler undosh bilan boshlanadi: a."),
      q("___ eraser", "oʻchirgʻich", ["A", "An", "The"], 1, "eraser unli bilan boshlanadi: an."),
      q("___ English book", "ingliz tili kitobi", ["A", "An", "The"], 1, "English unli tovush bilan boshlanadi: an."),
      q("___ pencil", "qalam", ["An", "A", "The"], 1, "pencil undosh bilan boshlanadi: a."),
    ],
    practice: {
      speaking: [
        speak("Find five words with A and three words with An in the text.", "Matndan a bilan kelgan beshta va an bilan kelgan uchta soʻzni toping.", "A: a book, a notebook, a pen, a pencil, a pencil case. An: an orange ruler, an eraser, an English book."),
      ],
    },
  }),

  // ── 1.12 Things Around Me · this / that / these / those
  "A1-P06": lesson({
    intro: "Matnni oʻqing: unda this, that, these, those ishlatilgan. Soʻng mashqlarni bajaring.",
    rules: [],
    examples: [
      group("text", "Matn: Things Around Me", [
        ex("Hello! I am Aziz. I am in a classroom. Look at these things!", "Salom! Men Azizman. Men sinfxonadaman. Mana bu narsalarga qarang!"),
        ex("[This] is a book. [This] book is blue. [That] is a notebook. [That] notebook is green.", "Bu kitob. Bu kitob koʻk. Anavi daftar. Anavi daftar yashil."),
        ex("[These] are pens. [These] pens are black. [Those] are pencils. [Those] pencils are yellow.", "Bular ruchkalar. Bu ruchkalar qora. Anavilar qalamlar. Anavi qalamlar sariq."),
        ex("[This] is an apple. [That] is an orange. [These] are books. [Those] are bags.", "Bu olma. Anavi apelsin. Bular kitoblar. Anavilar sumkalar."),
        ex("[This] bag is red. [That] bag is black. [These] chairs are brown. [Those] desks are big.", "Bu sumka qizil. Anavi sumka qora. Bu stullar jigarrang. Anavi partalar katta."),
        ex("I am happy. This is a nice classroom!", "Men xursandman. Bu yaxshi sinfxona!"),
      ]),
    ],
    quiz: [
      tf("This book is blue.", "Bu kitob koʻk.", true, "Matnda: This book is blue."),
      tf("That notebook is red.", "Anavi daftar qizil.", false, "Anavi daftar yashil: That notebook is green."),
      tf("These pens are black.", "Bu ruchkalar qora.", true, "Matnda: These pens are black."),
      tf("Those pencils are green.", "Anavi qalamlar yashil.", false, "Qalamlar sariq: Those pencils are yellow."),
      tf("This bag is red.", "Bu sumka qizil.", true, "Matnda: This bag is red."),
      tf("Those desks are big.", "Anavi partalar katta.", true, "Matnda: Those desks are big."),
      q("___ is a book. (yaqinda, bitta)", "Bu kitob.", ["This", "That", "These"], 0, "Yaqin + bitta: this."),
      q("___ is a bag. (uzoqda, bitta)", "Anavi sumka.", ["Those", "That", "This"], 1, "Uzoq + bitta: that."),
      q("___ are pens. (yaqinda, koʻp)", "Bular ruchkalar.", ["Those", "This", "These"], 2, "Yaqin + koʻp: these."),
      q("___ are chairs. (uzoqda, koʻp)", "Anavilar stullar.", ["Those", "These", "That"], 0, "Uzoq + koʻp: those."),
      q("___ is an apple. (yaqinda, bitta)", "Bu olma.", ["These", "This", "Those"], 1, "Yaqin + bitta: this."),
      q("This ___ a book.", "Bu kitob.", ["is", "are", "am"], 0, "this bilan is."),
      q("These ___ pens.", "Bular ruchkalar.", ["is", "am", "are"], 2, "these bilan are."),
      q("That ___ a notebook.", "Anavi daftar.", ["is", "are", "am"], 0, "that bilan is."),
      q("Those ___ chairs.", "Anavilar stullar.", ["are", "is", "am"], 0, "those bilan are."),
      q("This is ___ apple.", "Bu olma.", ["a", "an", "the"], 1, "apple unli bilan boshlanadi: an."),
    ],
  }),

  "A1-P07": lesson({
    intro: "Hikoyani oʻqing: unda I / you / we / they bilan Present Simple ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: My Daily Activities", [
        ex("Hello! I am Dilnoza. I am a student. This is a normal day.", "Salom! Men Dilnozaman. Men talabaman. Bu oddiy kun."),
        ex("I [get up] at six o'clock. I [wash] and I [eat] breakfast. I [go] to school by bus.", "Men soat oltida turaman. Yuvinaman va nonushta qilaman. Maktabga avtobusda boraman."),
        ex("Aziz and Madina are classmates. They [study] English too. We [read] and we [write] in class.", "Aziz bilan Madina — sinfdoshlarim. Ular ham ingliz tilini oʻrganadi. Biz sinfda oʻqiymiz va yozamiz."),
        ex("After school we [play] football in the park. In the evening I [watch] TV and I [read] a book. I [sleep] at ten o'clock.", "Darsdan keyin biz bogʻda futbol oʻynaymiz. Kechqurun televizor koʻraman va kitob oʻqiyman. Soat oʻnda uxlayman."),
        ex("And you? You [study] English too!", "Siz-chi? Siz ham ingliz tilini oʻrganasiz!"),
      ]),
    ],
    quiz: [],
  }),

  "A1-P08": lesson({
    intro: "Hikoyani oʻqing: unda he / she / it bilan Present Simple ishlatilgan (-s, -es, -ies). Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: A Day at School", [
        ex("Hello! I am Madina. I am a student. This is a day at school.", "Salom! Men Madinaman. Men talabaman. Bu maktabdagi bir kun."),
        ex("Umid is a friend. He [gets up] at six. He [goes] to school by bus.", "Umid — doʻstim. U soat oltida turadi. U maktabga avtobusda boradi."),
        ex("Mr Karim is the English teacher. He [teaches] English. He [writes] words on the board and he [asks] questions.", "Karim janob — ingliz tili oʻqituvchisi. U ingliz tilidan dars beradi. U doskaga soʻzlar yozadi va savollar beradi."),
        ex("Lola is in the class too. She [studies] a lot. She [watches] the board and she [listens] to the teacher.", "Lola ham sinfda. U koʻp oʻqiydi. U doskaga qaraydi va oʻqituvchini tinglaydi."),
        ex("The school [starts] at eight o'clock. It [finishes] at two. After school I play with Lola and Umid.", "Maktab soat sakkizda boshlanadi. U ikkida tugaydi. Darsdan keyin men Lola va Umid bilan oʻynayman."),
      ]),
    ],
    quiz: [],
  }),

  "A1-P09": lesson({
    intro: "Hikoyani oʻqing: unda have / has ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: My Family and What We Have", [
        ex("Hello! I am Sardor. I am 12 years old. I [have] a big family.", "Salom! Men Sardorman. Men 12 yoshdaman. Oilam katta."),
        ex("I [have] a mother and a father. I [have] a brother, Temur. He [has] a bike. I [have] a sister, Zarina. She [has] a cat.", "Mening onam va dadam bor. Mening akam bor, uning ismi Temur. Uning velosipedi bor. Mening singlim bor, uning ismi Zarina. Uning mushugi bor."),
        ex("We [have] a small house. It [has] a garden. The garden [has] three trees.", "Bizning kichik uyimiz bor. Uning bogʻi bor. Bogʻda uchta daraxt bor."),
        ex("I [have] a grandmother too. She [has] a nice dog. The dog is big and kind.", "Buvim ham bor. Uning chiroyli iti bor. It katta va mehribon."),
      ]),
    ],
    quiz: [],
  }),

  "A1-P10": lesson({
    intro: "Hikoyani oʻqing: unda my, your, his, her, its, our, their ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: My Family and Their Things", [
        ex("Hello! I am Zarina. This is [my] family.", "Salom! Men Zarinaman. Bu mening oilam."),
        ex("[My] father is a driver. [His] car is white. [My] mother is a teacher. [Her] school is near. [My] brother is Temur. [His] bag is blue.", "Dadam haydovchi. Uning mashinasi oq. Onam oʻqituvchi. Uning maktabi yaqin. Akam — Temur. Uning sumkasi koʻk."),
        ex("We have a cat. [Its] name is Mosh. [Our] house is small, but [our] garden is big.", "Bizning mushugimiz bor. Uning ismi — Mosh. Uyimiz kichik, lekin bogʻimiz katta."),
        ex("Aziz and Ali are neighbours. [Their] house is big. [Their] dog is white.", "Aziz bilan Ali qoʻshni. Ularning uyi katta. Ularning iti oq."),
        ex("And you? What is [your] name? Is [your] family big?", "Siz-chi? Ismingiz nima? Oilangiz kattami?"),
      ]),
    ],
    quiz: [],
  }),

  "A1-P11": lesson({
    intro: "Hikoyani oʻqing: unda there is / there are ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: My Room", [
        ex("Hello! I am Jasur. This is my room. It is small, but it is nice.", "Salom! Men Jasurman. Bu mening xonam. U kichkina, lekin yaxshi."),
        ex("[There is] a bed in the room. [There is] a desk and a chair. [There are] two windows. [There are] three pictures on the wall.", "Xonada karavot bor. Parta va stul bor. Ikkita deraza bor. Devorda uchta rasm bor."),
        ex("[There are] five books on the desk. [There is] a lamp and a computer too.", "Partada beshta kitob bor. Chiroq va kompyuter ham bor."),
        ex("I do homework at the desk every evening. I like my room!", "Har kuni kechqurun partada uy vazifasini qilaman. Xonam menga yoqadi!"),
      ]),
    ],
    quiz: [],
  }),

  "A1-P12": lesson({
    intro: "Hikoyani oʻqing: unda there isn't / there aren't, Is there…? / Are there…? va in, on, under, next to ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: Where Are My Things?", [
        ex("Lola is in her room. She looks for her phone. Where is it?", "Lola xonasida. U telefonini qidiradi. Telefon qayerda?"),
        ex("Is there a phone on the desk? No, [there isn't]. Is there a phone on the bed? No, [there isn't]. Are there pens on the bed? No, [there aren't].", "Partada telefon bormi? Yoʻq. Karavotda telefon bormi? Yoʻq. Karavotda ruchkalar bormi? Yoʻq."),
        ex("[Are there] shoes under the bed? Yes, [there are]. [Is there] a phone in the bag? No, [there isn't].", "Karavot ostida poyabzal bormi? Ha. Sumkada telefon bormi? Yoʻq."),
        ex("Look! The phone is next to the notebook. Lola is happy!", "Qarang! Telefon daftarning yonida. Lola xursand!"),
      ]),
    ],
    quiz: [],
  }),

  "A1-P13": lesson({
    intro: "Hikoyani oʻqing: unda I / you / we / they bilan don't ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: Things I Don't Do", [
        ex("Hello! I am Bobur. I am a student. I like a quiet life.", "Salom! Men Boburman. Men talabaman. Menga tinch hayot yoqadi."),
        ex("I [don't get up] at five. I [don't drink] coffee. I [don't watch] TV in the morning.", "Men beshda turmayman. Men qahva ichmayman. Men ertalab televizor koʻrmayman."),
        ex("Aziz and Ali are friends. They play games, but I [don't play] games. They [don't read] books. But I read books!", "Aziz bilan Ali doʻst. Ular oʻyin oʻynaydi, men esa oʻynamayman. Ular kitob oʻqimaydi. Men esa kitob oʻqiyman!"),
        ex("My family and I [don't live] near the school. We [don't walk] to school. We take a bus.", "Oilam bilan maktab yaqinida yashamaymiz. Biz maktabga piyoda bormaymiz. Biz avtobusda boramiz."),
        ex("We [don't like] noise. We like a quiet day!", "Biz shovqinni yoqtirmaymiz. Bizga tinch kun yoqadi!"),
      ]),
    ],
    quiz: [],
  }),

  "A1-P14": lesson({
    intro: "Hikoyani oʻqing: unda he / she / it bilan doesn't ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: About My Friend", [
        ex("This is Umid. He is a student. He is my friend, but he is very different.", "Bu Umid. U talaba. U mening doʻstim, lekin u juda boshqacha."),
        ex("He [doesn't get up] early. He [doesn't eat] breakfast at home. He [doesn't walk] to school. He takes a bus.", "U erta turmaydi. U uyda nonushta qilmaydi. U maktabga piyoda bormaydi. U avtobusda boradi."),
        ex("Umid has a bike, but it [doesn't work]. He [doesn't play] football. He plays chess.", "Umidning velosipedi bor, lekin u ishlamaydi. U futbol oʻynamaydi. U shaxmat oʻynaydi."),
        ex("His sister [doesn't study] English. She studies French. I like Umid. We are good friends.", "Uning singlisi ingliz tilini oʻrganmaydi. U fransuz tilini oʻrganadi. Menga Umid yoqadi. Biz yaxshi doʻstmiz."),
      ]),
    ],
    quiz: [],
  }),

  "A1-P15": lesson({
    intro: "Suhbatni oʻqing: unda Do / Does savollari va qisqa javoblar ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: Interview a Friend", [
        ex("Nodira asks Sardor questions for the school magazine.", "Nodira maktab jurnali uchun Sardordan intervyu oladi."),
        ex("Nodira: [Do you] get up early? Sardor: Yes, [I do].", "Nodira: Erta turasizmi? Sardor: Ha."),
        ex("Nodira: [Do you] eat breakfast at home? Sardor: No, [I don't]. I eat at school.", "Nodira: Uyda nonushta qilasizmi? Sardor: Yoʻq. Men maktabda yeyman."),
        ex("Nodira: [Does your brother] study English? Sardor: Yes, [he does]. Nodira: [Does your sister] play football? Sardor: No, [she doesn't]. She plays chess.", "Nodira: Akangiz ingliz tilini oʻrganadimi? Sardor: Ha. Nodira: Singlingiz futbol oʻynaydimi? Sardor: Yoʻq. U shaxmat oʻynaydi."),
        ex("Nodira: [Do your parents] work? Sardor: Yes, [they do]. Nodira: Thank you, Sardor!", "Nodira: Ota-onangiz ishlaydimi? Sardor: Ha. Nodira: Rahmat, Sardor!"),
      ]),
    ],
    quiz: [],
  }),

  "A1-P16": lesson({
    intro: "Suhbatni oʻqing: unda What / Where / When / Who bilan savollar ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: Ask About Daily Life", [
        ex("There is a new student in the class. His name is Jamshid. Madina asks about his day.", "Sinfda yangi oʻquvchi bor. Uning ismi — Jamshid. Madina uning kuni haqida soʻraydi."),
        ex("Madina: [Where do] you live? Jamshid: I live near the park.", "Madina: Qayerda yashaysiz? Jamshid: Men bogʻ yaqinida yashayman."),
        ex("Madina: [When do] you get up? Jamshid: I get up at seven. Madina: [What do] you eat for breakfast? Jamshid: I eat bread and eggs.", "Madina: Qachon turasiz? Jamshid: Yettida turaman. Madina: Nonushtaga nima yeysiz? Jamshid: Non va tuxum yeyman."),
        ex("Madina: [Where does] your sister study? Jamshid: She studies at a university. Madina: [What does] she study? Jamshid: She studies English.", "Madina: Opangiz qayerda oʻqiydi? Jamshid: U universitetda oʻqiydi. Madina: U nimani oʻqiydi? Jamshid: U ingliz tilini oʻqiydi."),
        ex("Madina: [Where does] your father work? Jamshid: He works in a hospital. Madina: Thank you, Jamshid! Now we are friends!", "Madina: Dadangiz qayerda ishlaydi? Jamshid: U kasalxonada ishlaydi. Madina: Rahmat, Jamshid! Endi biz doʻstmiz!"),
      ]),
    ],
    quiz: [],
  }),

  "A1-P17": lesson({
    intro: "Hikoyani oʻqing: unda can / can't ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: What Can You Do?", [
        ex("It is a talent show at school. Ten students are on the stage.", "Maktabda iqtidor tanlovi. Sahnada oʻnta oʻquvchi bor."),
        ex("Aziz [can] swim and he [can] play the guitar. He [can't] dance. Madina [can] sing and she [can] draw. She [can't] play football.", "Aziz suza oladi va gitara chala oladi. U raqsga tusha olmaydi. Madina qoʻshiq ayta oladi va rasm chiza oladi. U futbol oʻynay olmaydi."),
        ex("The teacher asks: [Can you] sing? Lola says: Yes, [I can]. [Can you] dance? No, [I can't], but I can read poems!", "Oʻqituvchi soʻraydi: Qoʻshiq ayta olasizmi? Lola aytadi: Ha. Raqsga tusha olasizmi? Yoʻq, lekin men sheʼr oʻqiy olaman!"),
        ex("The cat is a star too. It [can] jump high, but it [can't] swim. Everybody is happy!", "Mushuk ham yulduz. U baland sakray oladi, lekin suza olmaydi. Hamma xursand!"),
      ]),
    ],
    quiz: [],
  }),

  "A1-P18": lesson({
    intro: "Hikoyani oʻqing: unda buyruq gaplar va Let's ishlatilgan. Mashqlar keyin qoʻshiladi.",
    rules: [],
    examples: [
      group("text", "Matn: At School and at Home", [
        ex("Mr Karim is in the classroom. He says: [Open] your books. [Look] at the board. [Listen] to me. [Sit] down, please.", "Karim janob sinfxonada. U aytadi: Kitoblaringizni oching. Doskaga qarang. Meni tinglang. Oʻtiring, iltimos."),
        ex("[Don't run] in the corridor. [Don't talk] in the lesson. After the lesson he says: [Let's play] a game!", "Yoʻlakda yugurmang. Darsda gapirmang. Darsdan keyin u aytadi: Keling, oʻyin oʻynaymiz!"),
        ex("At home Mum says: [Wash] your hands. [Eat] your soup. [Don't watch] TV now. [Let's read] a book together.", "Uyda onam aytadi: Qoʻllaringni yuv. Shoʻrvangni ich. Hozir televizor koʻrma. Keling, birga kitob oʻqiymiz."),
        ex("This is a good day at school and at home!", "Bu maktabda ham, uyda ham yaxshi kun!"),
      ]),
    ],
    quiz: [],
  }),
};
