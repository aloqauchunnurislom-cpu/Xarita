/**
 * Ready AI prompts for a station of the main map (2026-12-08: the site's promise "every step is connected to AI"
 * reached only the old map's topics). Built from the station's own lesson: its rule headings become the plan of the
 * explanation, its ✗ → ✓ notes the mistakes to watch, the stations before it the grammar the learner already has.
 * Nothing is sent from the site: the learner copies a prompt or opens it in an assistant (lib/ai-links.ts).
 * Plain module (relative imports only), server side.
 */

export type StationPromptKind = "explain" | "practice" | "talk" | "check";

export interface StationPrompt {
  kind: StationPromptKind;
  text: string;
}

export interface StationPromptInput {
  /** the station's title (a review: its Uzbek title) */
  title: string;
  /** CEFR code of the station's line ("A1" …), null when the line has none */
  level: string | null;
  /** the lesson's rule headings, in order */
  focus: string[];
  /** the lesson's typical mistakes (✗ → ✓ notes) */
  mistakes: string[];
  /** titles of the stations learned just before this one */
  before: string[];
  /** a review: the titles of the stations it mixes */
  covers?: string[];
}

/** Lesson markup → plain text: `[word]` highlights lose their brackets, `\[` `\]` become brackets. */
export const plainText = (s: string) =>
  s.replaceAll("\\[", "\u0001").replaceAll("\\]", "\u0002").replace(/[[\]]/g, "").replaceAll("\u0001", "[").replaceAll("\u0002", "]").replace(/\s+/g, " ").trim();

const cap = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const list = (items: string[]) => items.map((x, i) => `${i + 1}) ${x}`).join("\n");
/** a sentence end, unless the text already has one ("buy…", "Would you like…?") */
const end = (s: string) => (/[.?!…]$/.test(s) ? s : `${s}.`);

export function stationPrompts({ title, level, focus, mistakes, before, covers }: StationPromptInput): StationPrompt[] {
  const review = Boolean(covers && covers.length);
  const lvl = level ? `${level} darajada` : "";
  const who = `Men oʻzbek tilida soʻzlashuvchi, ingliz tilini ${lvl ? `${lvl} ` : ""}oʻrganayotgan oʻquvchiman.`;
  const topic = review ? `Hozir quyidagi mavzularni takrorlayapman: ${end(covers!.join("; "))}` : `Hozir «${title}» mavzusini oʻrganyapman.`;
  // a review already names the stations before it
  const known = before.length && !review ? ` Bundan oldin oʻrganganlarim: ${end(before.join("; "))}` : "";
  const levelNote = `Misol va savollarda faqat ${level ? `${level} darajaga mos` : "sodda"}, kundalik soʻzlarni va men bilgan grammatikani ishlat; qiyin soʻz chiqsa, oʻzbekcha tarjimasini qavsda yoz.`;
  const head = `${who} ${topic}${known}`;
  const watch = mistakes.slice(0, 3).map((m) => `- ${cap(plainText(m), 160)}`);
  const parts = focus.slice(0, 5).map((f) => cap(plainText(f), 120));

  const explain = review
    ? `${head}\n\nHar bir mavzuning asosiy qoidasini oʻzbek tilida 2–3 gapda eslatib oʻt va bittadan inglizcha misol keltir (oʻzbekcha tarjimasi bilan). Keyin bu mavzular bir-biridan qanday farq qilishini va ularni qayerda adashtirish oson ekanini «✗ xato → ✓ toʻgʻri» shaklida koʻrsat.\n${levelNote}\nOxirida tushunganimni tekshirish uchun 3 ta qisqa savol ber va javobimni kut.`
    : `${head}\n\nMenga bu mavzuni oʻzbek tilida, sodda qilib tushuntir.${parts.length ? ` Quyidagi qismlarni shu tartibda yoz:\n${list(parts)}\n` : "\n"}Har bir qismga 3 tadan qisqa inglizcha misol va ularning oʻzbekcha tarjimasini ber. Ingliz va oʻzbek tilini solishtir: qayerda oʻxshash, qayerda farq bor.\nOʻzbek tilida soʻzlashuvchilar koʻp qiladigan xatolarni «✗ xato → ✓ toʻgʻri» shaklida koʻrsat${watch.length ? `, ayniqsa:\n${watch.join("\n")}` : "."}\n${levelNote}\nOxirida tushunganimni tekshirish uchun 3 ta qisqa savol ber va javobimni kut.`;

  const practice = `${head}\n\nMenga 10 ta mashq ber, osondan qiyinga qarab: 4 ta boʻsh joyni toʻldirish, 3 ta xatoni topib tuzatish va 3 ta oʻzbekchadan inglizchaga tarjima.${review ? " Mashqlarda hamma mavzular aralash kelsin." : ""} Mashqlarni bittadan ber va javobini oldindan aytma. Har bir javobimdan keyin toʻgʻri yoki notoʻgʻriligini ayt, xatoimni oʻzbek tilida qisqa tushuntir, keyin keyingisini ber. Oxirida natijamni (masalan, 7/10) va nimani takrorlashim kerakligini ayt.\n${levelNote}`;

  const talk = `${head}\n\nKeling, ingliz tilida qisqa suhbat qilamiz — 10 ta savol-javob. Kundalik hayotdan mavzu tanla va savollarni shunday tuz, men javobimda ${review ? "shu mavzularni" : `«${title}» ni`} ishlatishim kerak boʻlsin. Bir vaqtda faqat bitta savol ber.\nJavobimda xato boʻlsa, avval toʻgʻri shaklini «✓ …» deb qisqa koʻrsat, keyin suhbatni davom ettir. Sodda gapir: ${level ? `${level} darajaga mos` : "oson"} soʻzlar va qisqa gaplar.\nSuhbat oxirida eng koʻp qilgan 3 ta xatoimni oʻzbek tilida tushuntir.`;

  const check = `${head}\n\n${review ? "Bu mavzularni" : "Bu mavzuni"} qanchalik bilishimni tekshir. Menga bittadan 8 ta savol ber: avval oson, keyin qiyinroq; ular orasida tarjima va oʻzim gap tuzadigan topshiriq ham boʻlsin. Har bir javobimdan keyin qisqa baho ber.\nOxirida 10 ballik baho qoʻy, kuchli va zaif tomonlarimni ayt va keyingi mavzuga oʻtishga tayyormanmi — shuni ochiq ayt.\n${levelNote}`;

  return [
    { kind: "explain", text: explain },
    { kind: "practice", text: practice },
    { kind: "talk", text: talk },
    { kind: "check", text: check },
  ];
}
