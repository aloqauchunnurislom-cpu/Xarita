import type { QuizQuestion } from "../lessons/types.ts";

/**
 * «Farqlar» (user request 2026-12-08, docs/farqlar-mezonlari.md): two to five similar forms side by side — when each is
 * used, one situation in every form, examples, how Uzbek says it, typical mistakes and a test.
 * In English strings `[ ]` marks the form (drawn in its colour); in test prompts `___` is the gap.
 */
export type DiffLevel = "A1" | "A2" | "B1";

export interface DiffForm {
  /** short name: "Present Simple", "a / an", "have got" */
  name: string;
  /** the shape: "I / you / we / they + go; he / she / it + goes" */
  formula: string;
  /** when it is used — one Uzbek sentence (M7) */
  use: string;
  /** words or contexts that call for it (≥ 2) */
  signals: string[];
  /** how Uzbek says it: "boraman" */
  uz: string;
}

/** A sentence in one of the forms; `form` = index into `forms`. */
export interface DiffSentence {
  en: string;
  uz: string;
  form: number;
}

/** A sentence of the «one situation, every form» set: `why` names its signal in «…» (M2). */
export interface DiffSceneLine extends DiffSentence {
  why: string;
}

export interface DiffMistake {
  wrong: string;
  right: string;
  why: string;
}

/** A test item; `form` = the form of the right answer (each form is the answer at least twice). */
export interface DiffQuiz extends QuizQuestion {
  form: number;
}

export interface Difference {
  /** stable slug: "a1-be-do" — the page URL */
  id: string;
  level: DiffLevel;
  /** the station after which every form here has been taught; no grammar of a later station is used (D1) */
  after: string;
  /** stations that teach the forms (links on the page) */
  stations: string[];
  title: string;
  titleEn: string;
  /** the difference in one or two sentences */
  idea: string;
  forms: DiffForm[];
  /** one situation in every form (one line per form, in the order of `forms`) */
  scene: DiffSceneLine[];
  /** two new sentences per form */
  examples: DiffSentence[];
  /** how Uzbek tells these apart and where Uzbek speakers mix them up */
  uzNote: string;
  mistakes: DiffMistake[];
  quiz: DiffQuiz[];
}
