/**
 * «Yoʻl 2027» (user request 2026-12-06): 12 habits, one per month of 2027, in the user's order.
 * Each month the learner marks every day: done or not done (components/habits/HabitYear).
 * Plain data, safe for client components (small).
 */

export interface Habit {
  /** Stable slug (never rename: it is part of nothing stored, but links may use it later). */
  id: string;
  title: string;
  /** English line of the bilingual sign. */
  en: string;
  why: string;
  steps: string[];
  /** The smallest version that still counts on a hard day. */
  min: string;
  /** ISO weekdays (1 = Monday … 7 = Sunday) the habit is marked on; omitted = every day. */
  days?: number[];
}

export const HABIT_YEAR = 2027;

export const habits: Habit[] = [
  {
    id: "uygonish",
    title: "Belgilangan vaqtda uygʻonish",
    en: "Wake up on time",
    why: "Kun soat chalganda emas, oʻrningizdan turishga qaror qilgan paytingizda boshlanadi.",
    steps: [
      "Uygʻonish vaqtini bir marta tanlang — dam olish kunlari ham shu vaqt.",
      "Budilnikni karavotdan uzoqroqqa qoʻying: oʻchirish uchun turishga majbur boʻlasiz.",
      "Turishingiz bilan bir stakan suv iching va derazani oching.",
    ],
    min: "Budilnik chalgach, 5 daqiqa ichida oʻrindan turish.",
  },
  {
    id: "uxlash",
    title: "Vaqtida uxlash (telefon karavotdan uzoqda)",
    en: "Sleep on time, phone away",
    why: "Erta uygʻonishning siri — kechqurun vaqtida yotish. Yanvar odati shu oy mustahkamlanadi.",
    steps: [
      "Yotish vaqtini uygʻonishdan 7–8 soat oldinga belgilang.",
      "Telefonni boshqa xonada yoki stol ustida quvvatlang — karavotda emas.",
      "Yotishdan 30 daqiqa oldin ekranlarni oʻchiring.",
    ],
    min: "Telefon kechasi karavotdan uzoqda turdi.",
  },
  {
    id: "kitob",
    title: "Kuniga 20 daqiqa kitob oʻqish",
    en: "Read 20 minutes a day",
    why: "Kuniga 20 daqiqa — yiliga 15–20 ta kitob. Bilim har kuni ozdan yigʻiladi.",
    steps: [
      "Kitobni koʻzga tashlanadigan joyga qoʻying: stol, sumka, yostiq yoni.",
      "Oʻqishni bir paytga bogʻlang: nonushtadan keyin yoki yotishdan oldin.",
      "Har gal oʻqiganingizdan bitta fikrni yozib qoʻying.",
    ],
    min: "Kamida 5 bet.",
  },
  {
    id: "harakat",
    title: "Kuniga 20–30 daqiqa jismoniy harakat",
    en: "Move 20–30 minutes a day",
    why: "Harakat tanaga kuch, miyaga tiniqlik beradi — qolgan odatlar ham yengillashadi.",
    steps: [
      "Piyoda yurish ham hisob: bir bekat oldin tushing.",
      "Sport kiyimini kechqurun tayyorlab qoʻying.",
      "Har kuni bir xil vaqtda, bir xil joyda boshlang.",
    ],
    min: "10 daqiqa tez yurish.",
  },
  {
    id: "telefonsiz-ish",
    title: "Ish paytida telefonni boshqa xonada qoldirish",
    en: "Phone in another room while working",
    why: "Har bir bildirishnoma diqqatni boʻladi. Telefon uzoqda boʻlsa, ish ikki barobar tez bitadi.",
    steps: [
      "Ishni boshlashdan oldin telefonni boshqa xonaga olib chiqing.",
      "Muhim qoʻngʻiroqlar uchun ovozni yoqib qoʻying — eshitasiz, lekin koʻrmaysiz.",
      "Telefonni faqat tanaffusda tekshiring.",
    ],
    min: "Bitta ish bloki (25 daqiqa) telefonsiz.",
  },
  {
    id: "asosiy-vazifa",
    title: "Kun boshida bitta asosiy vazifani belgilash",
    en: "Pick one main task each morning",
    why: "Hammasini qilishga urinish — hech narsani oxiriga yetkazmaslik. Bitta asosiy ish kunni mazmunli qiladi.",
    steps: [
      "Ertalab yozing: «Bugun faqat shu bajarilsa ham, kun yaxshi oʻtdi».",
      "Uni kunning eng tetik soatlariga qoʻying.",
      "Kechqurun tekshiring: bajarildimi? Yoʻq boʻlsa — nima xalaqit berdi?",
    ],
    min: "Asosiy vazifani yozib qoʻyish.",
  },
  {
    id: "haftalik-reja",
    title: "Haftalik koʻrib chiqish va keyingi hafta rejasi",
    en: "Weekly review and next week's plan",
    why: "Hafta oxirida toʻxtab qarash adashgan yoʻlni erta koʻrsatadi. Bu odat haftada bir marta — yakshanba kuni belgilanadi.",
    steps: [
      "Har yakshanba 30 daqiqa ajrating.",
      "Uch savolga javob yozing: nima boʻldi, nima boʻlmadi, nimani oʻzgartiraman?",
      "Keyingi haftaning 3 ta asosiy ishini yozing.",
    ],
    min: "Keyingi haftaning 3 ta asosiy ishini yozish.",
    days: [7],
  },
  {
    id: "goyalar",
    title: "Gʻoyalarni darhol daftarga yozish",
    en: "Write ideas down at once",
    why: "Gʻoya kelgan zahoti yozilmasa, besh daqiqada unutiladi. Daftar — xotiraning davomi.",
    steps: [
      "Yoningizda doim kichik daftar yoki bitta eslatma fayli boʻlsin.",
      "Gʻoya kelishi bilan 10 soniya ichida yozing — tahrirni keyinga qoldiring.",
      "Kechqurun yozganlaringizga bir koʻz yugurtirib chiqing.",
    ],
    min: "Kuniga kamida bitta yozuv.",
  },
  {
    id: "tarmoqlar",
    title: "Ijtimoiy tarmoqlarni cheklash",
    en: "Limit social media",
    why: "Tarmoqlar vaqtni sezdirmay yeydi. Chegaralangan vaqt — oʻzingizga qaytgan vaqt.",
    steps: [
      "Telefonda kunlik vaqt chegarasini oʻrnating (masalan, 30 daqiqa).",
      "Ilovalarni bosh ekrandan olib tashlang.",
      "Ertalab birinchi soat va yotishdan oldingi soat — tarmoqlarsiz.",
    ],
    min: "Ertalabki birinchi soat tarmoqlarsiz.",
  },
  {
    id: "tafakkur",
    title: "Tafakkur vaqti",
    en: "Time to think",
    why: "Jimjitlikda oʻylash — qarorlar va yangi gʻoyalarning manbai. Doim shovqinda yurgan miya chuqur oʻylay olmaydi.",
    steps: [
      "Har kuni 10–15 daqiqa telefonsiz, musiqasiz oʻtiring yoki sayr qiling.",
      "Bitta savolni olib, faqat u haqda oʻylang.",
      "Xulosangizni bitta gap bilan yozib qoʻying.",
    ],
    min: "5 daqiqa jimjitlikda oʻylash.",
  },
  {
    id: "rejani-yozish",
    title: "Rejalarni miyada saqlamasdan yozib qoʻyish",
    en: "Get plans out of your head",
    why: "Miya gʻoya yaratish uchun, ish roʻyxatini saqlash uchun emas. Yozilgan reja tashvishni kamaytiradi.",
    steps: [
      "Bitta joy tanlang — daftar yoki ilova, faqat bittasi.",
      "«Keyin qilaman» degan har bir ishni darhol roʻyxatga yozing.",
      "Kechqurun roʻyxatni koʻrib, ertangi kun ishlarini belgilang.",
    ],
    min: "Ertangi kun ishlarini yozib qoʻyish.",
  },
  {
    id: "gazsiz",
    title: "Gazli ichimliklarni toʻxtatish",
    en: "No fizzy drinks",
    why: "Shakar va gaz — tez quvvat, keyin tez charchoq. Yilni sogʻlom odat bilan yakunlaymiz.",
    steps: [
      "Uyga sotib olmang: yoʻq narsani ichib boʻlmaydi.",
      "Oʻrniga suv, choy yoki uy kompoti.",
      "Ichgingiz kelsa — avval bir stakan suv iching va 10 daqiqa kuting.",
    ],
    min: "Bugun bitta ham gazli ichimlik yoʻq.",
  },
];
