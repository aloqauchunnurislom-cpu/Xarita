import type { ExampleGroup, FormulaPart, LessonExample, LessonPractice, LessonRule, QuizQuestion, StationLesson } from "./types.ts";

/**
 * Short helpers for writing lesson data by hand (the files in ./english). They only build the plain objects of
 * ./types — no logic. Text markup as in types.ts: `[word]` = the part the rule is about, `___` = a test gap.
 */

/** "Ega", "key:am / is / are", "slot:…" → formula chips. */
export const formula = (...parts: string[]): FormulaPart[] =>
  parts.map((p) => (p.startsWith("key:") ? { text: p.slice(4), kind: "key" } : p.startsWith("slot:") ? { text: p.slice(5), kind: "slot" } : { text: p }));

export const ex = (en: string, uz: string): LessonExample => ({ en, uz });

export const group = (id: string, title: string, items: LessonExample[]): ExampleGroup => ({ id, title, items });

/** A test question; `answer` = index of the right option. */
export const q = (prompt: string, uz: string | undefined, options: string[], answer: number, explain: string): QuizQuestion => ({
  prompt,
  uz,
  options,
  answer,
  explain,
});

export const tr = (uz: string, ...en: string[]) => ({ uz, en });
export const fix = (wrong: string, right: string | string[], explain: string) => ({ wrong, right: Array.isArray(right) ? right : [right], explain });
/** Word order: the words are the sentence split at spaces (shuffled on the page). */
export const order = (sentence: string) => ({ words: sentence.split(" "), answer: sentence });
export const speak = (q: string, uz: string, sample: string) => ({ q, uz, sample });

export function lesson(l: {
  intro: string;
  rules: LessonRule[];
  examples: ExampleGroup[];
  quiz: QuizQuestion[];
  practice?: LessonPractice;
}): StationLesson {
  return l;
}
