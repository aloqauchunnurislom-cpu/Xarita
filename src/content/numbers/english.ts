/**
 * «Sonlar, sanalar, vaqt» (2026-12-08): the map's strand S-NUM ("Numbers, dates, time") had no content at all.
 * Short rules for Uzbek speakers, and generators that say numbers, ordinals, years, times and dates in British
 * English: the trainer builds every question from them, so each answer is right by construction.
 * Plain module (relative imports only): also usable by scripts.
 */

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

const under100 = (n: number) => (n < 20 ? ONES[n] : n % 10 ? `${TENS[Math.floor(n / 10)]}-${ONES[n % 10]}` : TENS[n / 10]);
const under1000 = (n: number) => {
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (!h) return under100(r);
  return r ? `${ONES[h]} hundred and ${under100(r)}` : `${ONES[h]} hundred`;
};

/** 0 … 999 999 999, British: 345 → "three hundred and forty-five", 2005 → "two thousand and five". */
export function numberWords(n: number): string {
  if (n < 1000) return under1000(n);
  const millions = Math.floor(n / 1_000_000);
  const thousands = Math.floor((n % 1_000_000) / 1000);
  const rest = n % 1000;
  const parts: string[] = [];
  if (millions) parts.push(`${under1000(millions)} million`);
  if (thousands) parts.push(`${under1000(thousands)} thousand`);
  if (rest) parts.push(rest < 100 ? `and ${under100(rest)}` : under1000(rest));
  return parts.join(" ");
}

const ORDINAL: Record<string, string> = { one: "first", two: "second", three: "third", five: "fifth", eight: "eighth", nine: "ninth", twelve: "twelfth" };

/** 21 → "twenty-first", 40 → "fortieth", 12 → "twelfth". */
export function ordinalWords(n: number): string {
  const words = numberWords(n);
  const last = /[a-z]+$/.exec(words)![0];
  const ord = ORDINAL[last] ?? (last.endsWith("y") ? `${last.slice(0, -1)}ieth` : `${last}th`);
  return words.slice(0, words.length - last.length) + ord;
}

/** 1 → "1st", 12 → "12th", 22 → "22nd". */
export function ordinalShort(n: number): string {
  const t = n % 100;
  return t >= 11 && t <= 13 ? `${n}th` : `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
}

/** 1998 → "nineteen ninety-eight", 2005 → "two thousand and five", 2026 → "twenty twenty-six", 1905 → "nineteen oh five". */
export function yearWords(y: number): string {
  if (y >= 2000 && y <= 2009) return numberWords(y);
  if (y % 100 === 0) return `${under100(y / 100)} hundred`;
  const lo = y % 100;
  return `${under100(Math.floor(y / 100))} ${lo < 10 ? `oh ${ONES[lo]}` : under100(lo)}`;
}

/** The hour on a 12-hour clock: 0 → "twelve", 13 → "one". */
const hourWord = (h: number) => ONES[((h + 11) % 12) + 1];

/** 7:45 → "quarter to eight", 7:10 → "ten past seven", 7:23 → "twenty-three minutes past seven". */
export function timeWords(h: number, m: number): string {
  if (m === 0) return `${hourWord(h)} o'clock`;
  if (m === 15) return `quarter past ${hourWord(h)}`;
  if (m === 30) return `half past ${hourWord(h)}`;
  if (m === 45) return `quarter to ${hourWord(h + 1)}`;
  const n = m < 30 ? m : 60 - m;
  const unit = n % 5 === 0 ? "" : n === 1 ? " minute" : " minutes";
  return `${under100(n)}${unit} ${m < 30 ? "past" : "to"} ${hourWord(m < 30 ? h : h + 1)}`;
}

/** 7:45 → "seven forty-five", 7:05 → "seven oh five" (the digital way). */
export const timeDigital = (h: number, m: number) => (m === 0 ? `${hourWord(h)} o'clock` : `${hourWord(h)} ${m < 10 ? `oh ${ONES[m]}` : under100(m)}`);

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const MONTHS_UZ = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentyabr", "oktyabr", "noyabr", "dekabr"];

/** 21 March → "the twenty-first of March" (month 0-based). */
export const dateWords = (day: number, month: number) => `the ${ordinalWords(day)} of ${MONTHS[month]}`;

export interface NumbersRow {
  /** what is written */
  written: string;
  /** how it is said (English) */
  said: string;
  note?: string;
}

export interface NumbersRule {
  id: string;
  title: string;
  titleEn: string;
  text: string;
  rows: NumbersRow[];
  warn?: string;
}

const row = (written: string, said: string, note?: string): NumbersRow => ({ written, said, ...(note ? { note } : {}) });

export const numbersRules: NumbersRule[] = [
  {
    id: "sonlar",
    title: "Sanoq sonlar",
    titleEn: "Numbers",
    text:
      "21 dan 99 gacha boʻlgan sonlar chiziqcha bilan yoziladi: twenty-one, forty-five. Britaniya ingliz tilida yuzliklardan keyin [and] aytiladi: three hundred and forty-five. hundred, thousand, million son bilan kelganda -s olmaydi: two hundred (two hundreds emas). 13 va 30 ni farqlang: thirTEEN — urgʻu oxirida, THIRty — boshida.",
    rows: [
      row("13 · 30", `${numberWords(13)} · ${numberWords(30)}`, "urgʻu: -teen / -ty"),
      row("15 · 50", `${numberWords(15)} · ${numberWords(50)}`),
      row("40", numberWords(40), "fourty emas"),
      row("345", numberWords(345)),
      row("2 005", numberWords(2005)),
      row("12 600", numberWords(12600)),
      row("1 000 000", numberWords(1_000_000)),
    ],
    warn: "✗ two hundreds people, ✗ fourty → ✓ two hundred people, ✓ forty",
  },
  {
    id: "tartib",
    title: "Tartib sonlar",
    titleEn: "First, second, third",
    text:
      "Oʻzbekchadagi «-nchi» (birinchi, yigirma birinchi) ingliz tilida tartib son bilan beriladi. Koʻpi -th qoʻshib yasaladi, lekin birinchi uchtasi va bir nechtasi oʻzgacha: first, second, third, fifth, eighth, ninth, twelfth. -ty bilan tugaganlar -tieth boʻladi: twentieth. Yozuvda raqamga oxirgi ikki harf qoʻshiladi: 1st, 2nd, 3rd, 4th.",
    rows: [
      row(ordinalShort(1), ordinalWords(1)),
      row(ordinalShort(2), ordinalWords(2)),
      row(ordinalShort(3), ordinalWords(3)),
      row(ordinalShort(5), ordinalWords(5)),
      row(ordinalShort(9), ordinalWords(9), "nineth emas"),
      row(ordinalShort(12), ordinalWords(12), "twelveth emas"),
      row(ordinalShort(20), ordinalWords(20)),
      row(ordinalShort(21), ordinalWords(21)),
    ],
  },
  {
    id: "sanalar",
    title: "Sanalar va yillar",
    titleEn: "the 21st of March",
    text:
      "Britaniyada sana «kun, oy, yil» tartibida yoziladi: 21 March 2026 (Amerikada: March 21, 2026). Aytilganda kun [tartib son] boʻladi: «21-mart» — the twenty-first of March yoki March the twenty-first. Kun bilan — [on]: on 21 March; faqat oy yoki yil bilan — [in]: in March, in 2026. Yillar odatda ikkiga boʻlib aytiladi: 19 | 98 — nineteen ninety-eight; 2000–2009 yillar esa toʻliq son kabi: two thousand and five.",
    rows: [
      row("21 March", dateWords(21, 2)),
      row("3 May", dateWords(3, 4)),
      row("1998", yearWords(1998)),
      row("2005", yearWords(2005)),
      row("2026", yearWords(2026), "yoki two thousand and twenty-six"),
    ],
    warn: "✗ twenty-one March, ✗ in 21 March → ✓ the twenty-first of March, ✓ on 21 March",
  },
  {
    id: "vaqt",
    title: "Soat necha?",
    titleEn: "What time is it?",
    text:
      "Toʻliq soat — [o'clock]: seven o'clock. Soatdan oʻtgan daqiqalar [past] bilan, keyingi soatgacha qolganlari [to] bilan aytiladi — xuddi oʻzbekchadagi «sakkizga chorak kam» kabi: quarter to eight. 15 daqiqa — quarter, 30 — half. Raqamli usul ham toʻgʻri: seven forty-five. 5 ga boʻlinmaydigan daqiqalarda minutes soʻzi qoʻshiladi. Tungi 12 dan tushgacha — a.m., tushdan keyin — p.m.",
    rows: [
      row("7:00", timeWords(7, 0)),
      row("7:05", timeWords(7, 5)),
      row("7:15", timeWords(7, 15)),
      row("7:30", timeWords(7, 30), "yetti yarim"),
      row("7:45", timeWords(7, 45), `yoki ${timeDigital(7, 45)}`),
      row("7:50", timeWords(7, 50), "sakkizga oʻn daqiqa bor"),
      row("7:23", timeWords(7, 23)),
    ],
    warn: "✗ at 7 hours, ✗ seven thirty o'clock → ✓ at seven o'clock, ✓ seven thirty",
  },
  {
    id: "pul",
    title: "Narx va telefon raqami",
    titleEn: "Prices and phone numbers",
    text:
      "Narxda pul birligi soʻzi oʻrtada keladi, tiyin yoki pens esa oxirida aytiladi: £3.50 — three pounds fifty. Telefon raqami raqamma-raqam aytiladi; 0 — [oh] (yoki zero), bir xil ikki raqam — [double]: 44 — double four.",
    rows: [
      row("£3.50", "three pounds fifty"),
      row("$12.99", "twelve dollars ninety-nine"),
      row("15 000 soʻm", `${numberWords(15000)} soum`),
      row("90 144 07 33", "nine oh, one double four, oh seven, double three"),
    ],
  },
];
