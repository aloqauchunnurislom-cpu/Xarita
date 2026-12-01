import { q } from "../build.ts";
import type { QuizQuestion } from "../types.ts";

/**
 * Own mixed tests of the review stations (plan docs/reja.md B18, 2026-12-01). A review used to replay two test items of
 * every station it covers; now it asks new sentences — two for each covered station, in the grammar of those stations only.
 * The checker makes sure no item copies a sentence of the covered stations. A review without an entry here falls back to the
 * old mix (reviewLesson).
 */
export const englishReviews: Record<string, QuizQuestion[]> = {
  // ── A1 · 1-qism
  "A1-R1": [
    q("My parents ___ teachers.", "Ota-onam oʻqituvchi.", ["are", "is", "am"], 0, "my parents = they: are."),
    q("___ your sister at home? — No, she isn't.", "Opangiz uydami? — Yoʻq.", ["Is", "Are", "Am"], 0, "your sister = she: Is."),
    q("two ___", "ikkita likopcha", ["dishes", "dishs", "dish"], 0, "-sh bilan tugasa — -es: dishes."),
    q("Qaysi gap toʻgʻri?", "Ayollar xursand.", ["The women are happy.", "The womans are happy.", "The women is happy."], 0, "woman → women, koʻplik bilan are."),
    q("It is ___ easy question.", "Bu oson savol.", ["an", "a", "—"], 0, "easy unli tovush bilan boshlanadi: an."),
    q("I am ___ student, and my brother is ___ driver.", "Men talabaman, akam esa haydovchi.", ["a / a", "an / a", "a / an"], 0, "student va driver undosh bilan boshlanadi: a, a."),
    q("___ moon is very bright tonight.", "Bugun kechasi oy juda yorugʻ.", ["The", "A", "—"], 0, "Oy yagona: the."),
    q("___ Samarkand is a beautiful city.", "Samarqand — goʻzal shahar.", ["—", "The", "A"], 0, "Shahar nomi oldidan artikl yoʻq."),
    q("Malika is here. ___ bag is very big.", "Malika shu yerda. Uning sumkasi juda katta.", ["Her", "His", "She"], 0, "Malika — ayol: her."),
    q("We are students. ___ teacher is from London.", "Biz talabamiz. Oʻqituvchimiz Londondan.", ["Our", "We", "Their"], 0, "«Bizning» — our."),
  ],
  "A1-R2": [
    q("___ shoes are very old. (qoʻlimda)", "Bu tuflilar juda eski.", ["These", "This", "That"], 0, "Koʻplik, yaqinda — these."),
    q("Is ___ your bus over there?", "Anavi yerdagi sizning avtobusingizmi?", ["that", "this", "these"], 0, "Bitta, uzoqda — that."),
    q("This is my ___ room.", "Bu ota-onamning xonasi.", ["parents'", "parent's", "parents"], 0, "Ikki kishi (parents) — apostrof s dan keyin."),
    q("Qaysi gap toʻgʻri?", "Bu Dilshodning kitobi.", ["This is Dilshod's book.", "This is Dilshods book.", "This is book Dilshod's."], 0, "Ism + ’s + ot."),
    q("The small white cat is ___.", "Kichkina oq mushuk meniki.", ["mine", "my", "I"], 0, "Otsiz — mine."),
    q("Are these keys ___?", "Bu kalitlar siznikimi?", ["yours", "your", "you"], 0, "Otsiz — yours."),
    q("There ___ two banks in our street.", "Koʻchamizda ikkita bank bor.", ["are", "is", "be"], 0, "Koʻplik — there are."),
    q("___ there a swimming pool in your town?", "Shahringizda suzish havzasi bormi?", ["Is", "Are", "Has"], 0, "Bitta — Is there…?"),
    q("The bus stop is ___ the bank and the park.", "Bekat bank va park orasida.", ["between", "next", "under"], 0, "Ikki narsa orasida — between."),
    q("The towels are ___ the bathroom.", "Sochiqlar hammomda.", ["in", "on", "at"], 0, "Ichida — in."),
  ],
  "A1-R3": [
    q("___ is Tuesday today.", "Bugun seshanba.", ["It", "There", "This"], 0, "Kun haqida — It is…"),
    q("___ very windy in the mountains.", "Togʻlarda shamol kuchli.", ["It's", "Is", "There's"], 0, "Ob-havo — It is (it's)."),
    q("My grandparents ___ a big garden.", "Bobom va buvimning katta bogʻi bor.", ["have got", "has got", "are got"], 0, "Koʻplik — have got."),
    q("___ your teacher got a car?", "Oʻqituvchingizning mashinasi bormi?", ["Has", "Have", "Is"], 0, "your teacher = he / she: Has."),
    q("___ touch the oven! It's hot.", "Pechga tegmang! U issiq.", ["Don't", "Not", "No"], 0, "Taqiq: Don't + feʼl."),
    q("Let's ___ a taxi.", "Taksi olaylik.", ["take", "to take", "taking"], 0, "Let's + feʼl."),
    q("My little brother ___ ride a bike.", "Ukam velosiped hayday olmaydi.", ["can't", "isn't can", "not can"], 0, "Inkor: can't."),
    q("___ you swim? — Yes, I can.", "Suza olasizmi? — Ha.", ["Can", "Do", "Are"], 0, "Javobda can — savolda ham Can."),
    q("Can I have two ___ of water, please?", "Ikki shisha suv bera olasizmi?", ["bottles", "bottle", "waters"], 0, "Sanaladigani — bottles; water oʻzi sanalmaydi."),
    q("Qaysi gap toʻgʻri?", "Shakar shirin.", ["Sugar is sweet.", "Sugars are sweet.", "A sugar is sweet."], 0, "sugar — sanalmaydi."),
  ],

  // ── A1 · 2-qism
  "A1-R4": [
    q("___ your friends like some tea?", "Doʻstlaringiz choy istaydimi?", ["Would", "Do", "Are"], 0, "Taklif: Would you like…?"),
    q("There are ___ biscuits in the tin.", "Qutida bir nechta pechenye bor.", ["some", "any", "a"], 0, "Tasdiq gap — some."),
    q("There aren't ___ eggs in the fridge.", "Muzlatgichda tuxum yoʻq.", ["any", "some", "a"], 0, "Inkor — any."),
    q("How ___ brothers has Aziz got?", "Azizning nechta akasi bor?", ["many", "much", "lot"], 0, "Sanaladigan — many."),
    q("There isn't ___ coffee in the jar.", "Bankada qahva koʻp emas.", ["much", "many", "a lot"], 0, "Sanalmaydigan, inkor — much."),
    q("My cousins ___ in Andijan.", "Amakivachchalarim Andijonda yashaydi.", ["live", "lives", "living"], 0, "Koʻplik (they) — -s yoʻq."),
    q("Aziz ___ TV in the evening.", "Aziz kechqurun televizor koʻradi.", ["watches", "watchs", "watch"], 0, "-ch bilan tugasa — -es: watches."),
    q("My sister ___ English very well.", "Singlim ingliz tilida juda yaxshi gapiradi.", ["speaks", "speak", "is speak"], 0, "she — -s: speaks."),
    q("Qaysi gap toʻgʻri?", "Men doim avtobusda boraman.", ["I always go by bus.", "I go always by bus.", "Always I go by bus."], 0, "always feʼldan oldin turadi."),
    q("He is ___ tired after work.", "U ishdan keyin doim charchagan boʻladi.", ["always", "never not", "sometime"], 0, "to be dan keyin: is always."),
    q("She ___ eats meat.", "U hech qachon goʻsht yemaydi.", ["never", "not", "no"], 0, "never — oʻzi inkor."),
    q("___ would you like? — A cup of tea, please.", "Nima istaysiz? — Bir piyola choy, iltimos.", ["What", "Who", "Where"], 0, "Nima? — What."),
  ],
  "A1-R5": [
    q("My dad ___ like fish.", "Dadam baliqni yoqtirmaydi.", ["doesn't", "don't", "isn't"], 0, "he — doesn't."),
    q("My friends ___ eat fast food.", "Doʻstlarim fast-fud yemaydi.", ["don't", "doesn't", "aren't"], 0, "we — don't."),
    q("___ your grandmother live with you?", "Buvingiz siz bilan yashaydimi?", ["Does", "Do", "Is"], 0, "she — Does."),
    q("Do they speak Russian? — Yes, they ___.", "Ular ruscha gapiradimi? — Ha.", ["do", "are", "does"], 0, "Do they…? — Yes, they do."),
    q("How ___ your father get to work?", "Dadangiz ishga qanday boradi?", ["does", "do", "is"], 0, "he — does."),
    q("What time ___ the shop close?", "Doʻkon soat nechada yopiladi?", ["does", "do", "is"], 0, "the shop = it — does."),
    q("I can't find my keys. Can you help ___?", "Kalitlarimni topolmayapman. Menga yordam bera olasizmi?", ["me", "I", "my"], 0, "Feʼldan keyin — me."),
    q("Malika is my friend. I see ___ every day.", "Malika — dugonam. Uni har kuni koʻraman.", ["her", "she", "hers"], 0, "Feʼldan keyin — her."),
    q("Can I ___ a look at your photos?", "Suratlaringizni koʻrsam boʻladimi?", ["have", "has", "having"], 0, "Iltimos: Can I have…?"),
    q("Is your flat big ___ small?", "Kvartirangiz kattami yoki kichik?", ["or", "and", "but"], 0, "Tanlov — or."),
    q("The room is small, ___ it is very clean.", "Xona kichik, lekin juda toza.", ["but", "or", "so"], 0, "Qarama-qarshi fikr — but."),
    q("Qaysi savol toʻgʻri?", "Ular nima ichadi?", ["What do they drink?", "What they drink?", "What does they drink?"], 0, "Savol soʻzi + do + ega + feʼl."),
  ],
  "A1-R6": [
    q("I'm wearing a coat ___ it's cold.", "Palto kiyib olganman, chunki sovuq.", ["because", "so", "but"], 0, "Sabab — because."),
    q("It was late, ___ we took a taxi.", "Kech edi, shuning uchun taksi oldik.", ["so", "because", "or"], 0, "Natija — so."),
    q("The concert is ___ Friday.", "Konsert juma kuni.", ["on", "in", "at"], 0, "Hafta kuni — on."),
    q("My birthday is ___ March.", "Tugʻilgan kunim martda.", ["in", "on", "at"], 0, "Oy — in."),
    q("Be quiet! Grandpa ___.", "Jim boʻling! Bobom uxlayapti.", ["is sleeping", "sleeps", "sleeping"], 0, "Hozir — is sleeping."),
    q("___ they watching a film now?", "Ular hozir film koʻryaptimi?", ["Are", "Do", "Is"], 0, "Present Continuous savoli: Are they…?"),
    q("We ___ at the stadium last night.", "Kecha kechqurun stadionda edik.", ["were", "was", "are"], 0, "we — were."),
    q("___ the weather nice in Bukhara?", "Buxoroda havo yaxshimidi?", ["Was", "Were", "Is"], 0, "Oʻtmish, the weather = it — Was."),
    q("My grandfather ___ speak three languages.", "Bobom uchta tilda gapira olardi.", ["could", "can", "could to"], 0, "Oʻtmishdagi qobiliyat — could."),
    q("Last year we ___ to Turkey.", "Oʻtgan yili Turkiyaga bordik.", ["went", "goed", "go"], 0, "go — went."),
    q("She ___ a warm scarf yesterday.", "U kecha issiq sharf sotib oldi.", ["bought", "buyed", "buys"], 0, "buy — bought."),
    q("Qaysi gap toʻgʻri?", "Ular kecha kech ishlashdi.", ["They worked late yesterday.", "They work late yesterday.", "They were work late yesterday."], 0, "Oʻtgan zamon: -ed."),
  ],
  "A1-R7": [
    q("I ___ see you at the party.", "Sizni bazmda koʻrmadim.", ["didn't", "don't", "wasn't"], 0, "Oʻtgan zamon inkori — didn't."),
    q("Where ___ you buy that jacket?", "U kurtkani qayerdan oldingiz?", ["did", "do", "were"], 0, "Oʻtgan zamon savoli — did."),
    q("This bag is ___ than that one.", "Bu sumka anavisidan ogʻirroq.", ["heavier", "more heavy", "heaviest"], 0, "Qisqa sifat, -y → -ier: heavier."),
    q("This chair is ___ than that one.", "Bu kursi anavisidan qulayroq.", ["more comfortable", "comfortabler", "most comfortable"], 0, "Uzun sifat — more."),
    q("It's the ___ day of the year.", "Bu yilning eng uzun kuni.", ["longest", "longer", "most long"], 0, "Orttirma daraja — the -est."),
    q("Who is the ___ person in your family?", "Oilangizdagi eng quvnoq odam kim?", ["funniest", "funnyest", "most funny"], 0, "-y → -iest: funniest."),
    q("Go ___ on and turn right at the bank.", "Toʻgʻriga yuring va bankdan oʻngga buriling.", ["straight", "straightly", "right"], 0, "Toʻgʻriga — go straight on."),
    q("Our flat is ___ a big supermarket.", "Kvartiramiz katta supermarketning roʻparasida.", ["opposite", "between", "across"], 0, "Roʻparasida — opposite."),
    q("We ___ visit our aunt next weekend.", "Kelasi dam olish kuni xolamnikiga bormoqchimiz.", ["are going to", "going to", "are go to"], 0, "Reja — are going to."),
    q("___ is she going to do after school?", "Maktabdan keyin u nima qilmoqchi?", ["What", "Where", "Who"], 0, "Nima? — What."),
    q("My mother likes ___ flowers.", "Onam gul oʻstirishni yaxshi koʻradi.", ["growing", "grow", "grows"], 0, "like + -ing."),
    q("Qaysi gap toʻgʻri?", "U kecha kelmadi.", ["He didn't come yesterday.", "He didn't came yesterday.", "He not came yesterday."], 0, "didn't + feʼlning 1-shakli."),
  ],
};
