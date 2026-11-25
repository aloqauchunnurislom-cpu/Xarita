/**
 * Prompt templates for new topics (used by the admin content editor's "Shablondan yaratish").
 * Moved here from the former `subjects/english.ts` (2026-11-24) when the content became JSON;
 * the generated texts of existing topics now live in `subjects/<id>.json` and are edited per topic.
 * Plain module: safe in client components.
 */
import type { TopicPrompt } from "./types";


/**
 * Draft helper: builds the three standard prompts for a topic.
 * Real topics can replace this with hand-written, topic-specific prompts.
 */
export function draftPrompts(topic: string, level: string): TopicPrompt[] {
  const who = `Men ingliz tilini oʻrganayotgan, oʻzbek tilida soʻzlashuvchi oʻquvchiman (${level} daraja).`;
  return [
    {
      kind: "explain",
      text: `${who} Menga "${topic}" mavzusini oʻzbek tilida sodda qilib tushuntirib ber. Asosiy qoidalarni qisqa yoz, 5 ta oddiy misol keltir va har bir misolning oʻzbekcha tarjimasini ber. Oʻzbek tilida soʻzlashuvchilar koʻp qiladigan xatolarni ham ayt.`,
    },
    {
      kind: "practice",
      text: `${who} "${topic}" mavzusi boʻyicha menga 10 ta mashq ber — osondan qiyinga qarab. Javoblarni oldindan aytma. Men javob yozganimdan keyin har birini tekshir va xatolarimni oʻzbek tilida tushuntir.`,
    },
    {
      kind: "check",
      text: `${who} "${topic}" mavzusini qanchalik bilishimni tekshir. Menga bittadan 5 ta savol ber va har bir javobimdan keyin baho ber. Oxirida kuchli va zaif tomonlarimni hamda keyingi qadamda nimani takrorlashim kerakligini ayt.`,
    },
  ];
}

export interface TensePromptSpec {
  /** Topic name as the AI should see it. */
  topic: string;
  level: string;
  /** The topic's parts in learning order (one line each). */
  parts: string[];
  /** How to relate the tense to Uzbek. */
  uzbek: string;
  /** Typical mistakes of Uzbek speakers to focus on. */
  mistakes: string;
  /** What the learner talks about in the speaking task. */
  speaking: string;
}

/**
 * The three prompts of a grammar topic that is learned over one week, part by part.
 * Hand-tuned per topic through `spec` (parts, Uzbek comparison, typical mistakes).
 */
export function tensePrompts({ topic, level, parts, uzbek, mistakes, speaking }: TensePromptSpec): TopicPrompt[] {
  const who = `Men oʻzbek tilida soʻzlashuvchi, ingliz tilini ${level} darajada oʻrganayotgan oʻquvchiman. Bu hafta "${topic}" mavzusini oʻrganyapman.`;
  const list = parts.map((p, i) => `${i + 1}) ${p}`).join("\n");
  return [
    {
      kind: "explain",
      text: `${who}

Menga bu mavzuni oʻzbek tilida, sodda qilib tushuntir. Quyidagi qismlarni shu tartibda, har birini alohida sarlavha bilan yoz:
${list}

Har bir qism uchun:
- qoidani 2–3 qisqa gapda ayt, kerak boʻlsa formula yoki jadval bilan (I / you / we / they va he / she / it alohida);
- 3 ta oddiy misol keltir va har birining oʻzbekcha tarjimasini yoz.

${uzbek}
Oxirida oʻzbek tilida soʻzlashuvchilar koʻp qiladigan xatolarni ✗ notoʻgʻri / ✓ toʻgʻri juftligi bilan koʻrsat, ayniqsa: ${mistakes}.
Eng oxirida tushunganimni bilish uchun menga 3 ta qisqa savol ber va javobimni kut.`,
    },
    {
      kind: "practice",
      text: `${who}

Menga shu mavzu boʻyicha mashq qildir. Mashqlar quyidagi qismlarning hammasini qamrab olsin:
${list}

Qoidalar:
- 3 bosqich boʻlsin: oson (boʻsh joyni toʻldirish), oʻrta (gapni inkor yoki soʻroqqa aylantirish, xatoni topish), qiyin (oʻzbekchadan inglizchaga tarjima).
- Har bosqichda 5 ta topshiriq ber, keyin toʻxta va javoblarimni kut. Javoblarni oldindan aytma.
- Javob yozganimdan keyin har birini tekshir: toʻgʻri boʻlsa ✓, xato boʻlsa toʻgʻrisini yoz va xatoning sababini oʻzbek tilida bir-ikki gapda tushuntir.
- Koʻp xato qilgan qismimni aniqla va keyingi bosqichda unga koʻproq topshiriq qoʻsh.
- Oxirida "${speaking}" haqida 5–6 gap yozishimni soʻra va yozganimni tuzatib ber.
Misollarda oʻzbek hayotidan olingan ism va joylardan foydalan (Toshkent, Samarqand, Aziza, Bobur...).`,
    },
    {
      kind: "check",
      text: `${who} Hafta oxirida bilimimni tekshir.

Menga 10 ta savol ber — bittadan: savol ber, javobimni kut, keyin keyingisiga oʻt. Yordam yoki maslahat berma.
Savollar quyidagi qismlarning har biridan kamida bittadan boʻlsin va osondan qiyinga borsin:
${list}
Savol turlari aralash boʻlsin: toʻgʻri variantni tanlash, gapni tugatish, xatoni topish, oʻzbekchadan tarjima.

10 ta savoldan keyin:
- natijamni 10 ballik shkalada ayt;
- jadval tuz: qism | ✓ yoki ✗ | xatom nimada edi;
- qaysi qismlarni takrorlashim kerakligini va keyingi mavzuga oʻtishga tayyorligimni (ha / yoʻq, nega) oʻzbek tilida ayt.`,
    },
  ];
}

