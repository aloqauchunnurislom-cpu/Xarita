/**
 * Practice content beside the map (user request 2026-12-01): conversation pairs, idioms and translation sentences for
 * A1–B2. Quality rules: docs/sifat-mezonlari.md, checked by `npm run validate:practice` (src/content/practice/check.ts).
 * Plain data, server-side: pages pass slim props to their client components.
 */
export type PracticeLevel = "A1" | "A2" | "B1" | "B2";
export const PRACTICE_LEVELS: PracticeLevel[] = ["A1", "A2", "B1", "B2"];

/** Tenses the conversation pairs are sorted by; `future-arrangement` = Present Continuous for a fixed plan. */
export type Tense =
  | "present-simple"
  | "present-continuous"
  | "past-simple"
  | "past-continuous"
  | "going-to"
  | "future-arrangement"
  | "future-will"
  | "present-perfect"
  | "present-perfect-continuous"
  | "past-perfect"
  | "past-perfect-continuous"
  | "future-continuous"
  | "future-perfect"
  | "future-perfect-continuous";

/** A question and a natural answer, both with their Uzbek meaning. */
export interface ConversationPair {
  q: string;
  qUz: string;
  a: string;
  aUz: string;
}

export interface ConversationSection {
  level: PracticeLevel;
  tense: Tense;
  pairs: ConversationPair[];
}

export type Register = "norasmiy" | "neytral" | "rasmiy";

export interface Idiom {
  idiom: string;
  /** the meaning in Uzbek */
  meaning: string;
  /** where and how it is used (situation, who says it, register) */
  usage: string;
  register: Register;
  example: string;
  exampleUz: string;
  /** a close Uzbek saying or phrase, when there is one */
  uzLike?: string;
}

/** Uzbek → English: `en` = every accepted answer, the first one is shown. */
export interface ToEnItem {
  uz: string;
  en: string[];
}

/** English → Uzbek: the learner checks themselves against the model translation. */
export interface ToUzItem {
  en: string;
  uz: string;
}

export interface TranslationSet {
  level: PracticeLevel;
  toEn: ToEnItem[];
  toUz: ToUzItem[];
}
