/**
 * A station's lesson on the main map: rules → examples → a short test (user request 2026-11-29; first: English A1-01,
 * "to be"). The same template is meant for every station, so all three parts are plain data.
 *
 * Text markup: in English strings `[word]` marks the part the rule is about (drawn in the line's colour);
 * in test prompts `___` is the gap.
 */

/** An English sentence with its Uzbek meaning. */
export interface LessonExample {
  en: string;
  uz: string;
  /** a worked example's solution, step by step (math lessons) */
  steps?: string[];
}

/** A row of coloured "chips": the shape of a sentence, e.g. Ega + am/is/are + … */
export interface FormulaPart {
  text: string;
  /** "key" = the part the rule is about (line colour), "slot" = any word fits here (dashed) */
  kind?: "key" | "slot";
}

/**
 * "Choose and see": pick one option (a pronoun…), the sentence under it changes. With `targets` it is drawn as a
 * small route map: options on the left, targets on the right (am / is / are), each option's `to` = its target index;
 * the chosen route lights up. Keep options grouped by target so the lines don't cross.
 */
export interface LessonSwitch {
  label: string;
  targets?: string[];
  options: { key: string; en: string; uz: string; to?: number }[];
}

export interface LessonRule {
  title: string;
  titleEn?: string;
  text: string;
  formula?: FormulaPart[];
  /** `keyCol` = the highlighted column (default 1; -1 = none) */
  table?: { head: string[]; rows: string[][]; enCols?: number[]; keyCol?: number };
  /** display formulas (math lessons), each with an optional short note under it */
  formulas?: { expr: string; note?: string }[];
  switcher?: LessonSwitch;
  examples?: LessonExample[];
  /** a common mistake (for Uzbek speakers) */
  warn?: string;
  tip?: string;
}

export interface ExampleGroup {
  id: string;
  title: string;
  items: LessonExample[];
}

export interface QuizQuestion {
  prompt: string;
  /** Uzbek meaning or hint under the prompt */
  uz?: string;
  options: string[];
  /** index into options */
  answer: number;
  explain: string;
}

/** More ways to test yourself beside the multiple-choice quiz (all optional). */
export interface LessonPractice {
  /**
   * Uzbek → English; `en` = every accepted answer (contractions are accepted automatically). An answer starting with
   * `~` is accepted but never shown — a correct form the learner may know, though the station has not taught it yet.
   */
  translate?: { uz: string; en: string[] }[];
  /** a wrong sentence to correct; `right` as `en` above (`~` = accepted, not shown) */
  fix?: { wrong: string; right: string[]; explain: string }[];
  /** words to put in order; `answer` = the sentence */
  order?: { words: string[]; answer: string }[];
  /** a question to answer aloud, with a sample answer (… = the learner's own words) */
  speaking?: { q: string; uz?: string; sample: string }[];
  /** a problem to solve on paper; the answer (and its steps) open on a click (math lessons) */
  solve?: { q: string; a: string; steps?: string[] }[];
}

export interface StationLesson {
  /**
   * "math" (Diskret tuzilmalar, 2026-12-02): the `en` fields hold formulas and problems, not English; the parts are
   * named Nazariya / Yechilgan misollar / Test va masalalar. Default: a language lesson.
   * "tech" (Linux, 2026-12-05): drawn like "math", but `formulas` are terminal commands (monospace) and the parts are
   * named Nazariya / Amaliy misollar / Test va savol-javob; `solve` items are questions with answers.
   */
  mode?: "math" | "tech";
  /** a sentence under the three buttons */
  intro: string;
  rules: LessonRule[];
  examples: ExampleGroup[];
  quiz: QuizQuestion[];
  practice?: LessonPractice;
}
