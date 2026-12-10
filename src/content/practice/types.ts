/**
 * Practice content beside the map (user request 2026-12-01): conversation pairs, idioms and translation sentences for
 * A1–B2. Quality rules: docs/sifat-mezonlari.md, checked by `npm run validate:practice` (src/content/practice/check.ts).
 * Plain data, server-side: pages pass slim props to their client components.
 */
export type PracticeLevel = "A1" | "A2" | "B1" | "B2";
export const PRACTICE_LEVELS: PracticeLevel[] = ["A1", "A2", "B1", "B2"];

/** Tenses (A1: also the first forms — to be, there is, can) the conversation pairs are sorted by; `future-arrangement` = Present Continuous for a fixed plan. */
export type Tense =
  | "to-be"
  | "there-is"
  | "can"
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

/**
 * The translation sentences of one topic (user request 2026-12-10: «mavzu asosida»). A1–B1: one topic per grammar station of
 * the map, in the map's order; B2 has no line yet, so its topics carry their own title. At least 20 sentences each way,
 * from short to long. Criteria: docs/daraja-mezoni.md §5.
 */
export interface TranslationTopic {
  /** stable slug, also the URL: the station id in lower case ("a1-18"), or "b2-…" */
  id: string;
  level: PracticeLevel;
  /** graph node id of the station; null for B2 */
  station: string | null;
  /** B2 only (the others take the station's title) */
  title?: string;
  titleUz?: string;
  toEn: ToEnItem[];
  toUz: ToUzItem[];
}

/** Kinds of writing (Cambridge A2 Key / B1 Preliminary / B2 First task types and the coursebooks' writing pages). */
export type WritingGenre =
  | "description"
  | "message"
  | "note"
  | "postcard"
  | "email"
  | "letter"
  | "formal-email"
  | "story"
  | "diary"
  | "blog"
  | "advert"
  | "instructions"
  | "review"
  | "article"
  | "essay"
  | "report"
  | "proposal";

/** A model piece of writing (user request 2026-12-02): the task, a sample answer with its translation, phrases, a checklist. */
export interface WritingSample {
  /** stable slug, unique across levels */
  id: string;
  level: PracticeLevel;
  genre: WritingGenre;
  /** Uzbek title */
  title: string;
  /** the task in Uzbek */
  task: string;
  /** the task as an English exam rubric */
  taskEn: string;
  /** target length in words */
  words: [number, number];
  /** the sample, paragraph by paragraph (English) */
  sample: string[];
  /** the Uzbek translation, one entry per paragraph */
  sampleUz: string[];
  /** useful phrases from the sample */
  phrases: { en: string; uz: string }[];
  /** what to check before handing it in (Uzbek) */
  checklist: string[];
}
