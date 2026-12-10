import { q } from "../lessons/build.ts";
import type { QuizQuestion } from "../lessons/types.ts";

/** A paragraph of a reading text with its Uzbek translation (a dialogue line per `\n`). */
export const p = (en: string, uz: string) => ({ en, uz });
/** A glossary entry: the word as it stands in the text (or its base form) and its Uzbek meaning. */
export const w = (en: string, uz: string) => ({ en, uz });
/** An idiom or phrase of a story: its dictionary form and its Uzbek meaning. */
export const i = (en: string, uz: string) => ({ en, uz });
/** A True / False / Not given question; the page keeps the options in this order. */
export const tf = (prompt: string, uz: string, answer: "True" | "False" | "Not given", explain: string): QuizQuestion =>
  q(prompt, uz, ["True", "False", "Not given"], ["True", "False", "Not given"].indexOf(answer), explain);
export { q };
