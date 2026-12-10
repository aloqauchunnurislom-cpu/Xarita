import type { QuizQuestion } from "../lessons/types.ts";

/**
 * A graded reading text of the main map (plan docs/reja.md §4 R). It belongs to the station after which a learner can read
 * it: the English uses only the grammar of that station and the stations before it (checked by `npm run validate:lessons`).
 */
export interface ReadingText {
  /** stable slug, used in the URL */
  id: string;
  /** "story" = a longer text for extra reading (user request 2026-12-10): 30+ sentences, idioms marked with [ ] in the text */
  kind?: "story";
  /** graph node id: the text uses grammar up to this station */
  after: string;
  /** Uzbek title */
  title: string;
  titleEn: string;
  /** a short Uzbek topic tag (Oila, Sayohat…) */
  topic: string;
  /** the text, paragraph by paragraph, each with its Uzbek translation; a story marks its idioms with [ ] in the English */
  paragraphs: { en: string; uz: string }[];
  /** stories: the idioms and phrases marked in the text, in the order of the marks (dictionary form + Uzbek meaning) */
  idioms?: { en: string; uz: string }[];
  /** new words of the text */
  glossary: { en: string; uz: string }[];
  /** comprehension questions; the answer is always in the text */
  questions: QuizQuestion[];
}
