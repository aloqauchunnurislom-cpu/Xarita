import type { ExampleGroup, LessonExample, LessonPractice, LessonRule, QuizQuestion, StationLesson } from "../types.ts";

/**
 * Helpers for the Diskret tuzilmalar lessons (math mode, 2026-12-02). Plain objects of ../types only.
 * Markup: `[…]` = the part the rule is about (line colour) — so never write an interval as [a, b] in this text;
 * say «a dan b gacha» instead. Boolean complement: x̄ (combining macron) or (…)′ for a longer expression.
 */

/** A theory section: title, its English name (exam questions are bilingual), the explanation. */
export const rule = (title: string, titleEn: string, text: string, more: Omit<LessonRule, "title" | "titleEn" | "text"> = {}): LessonRule => ({
  title,
  titleEn,
  text,
  ...more,
});

/** A display formula with an optional note under it. */
export const fm = (expr: string, note?: string) => ({ expr, note });

/** A table; `keyCol` = the highlighted column (default: none). Cells may carry [marks]. */
export const tbl = (head: string[], rows: string[][], keyCol = -1) => ({ head, rows, keyCol });

/** Truth-table rows written compactly: "T T | T" → ["T", "T", "T"] (cells split at " | " or single spaces). */
export const rows = (...lines: string[]) => lines.map((l) => (l.includes(" | ") ? l.split(" | ") : l.split(" ")));

/** A worked example: the problem, its answer, and the steps that lead there. */
export const wx = (problem: string, answer: string, ...steps: string[]): LessonExample => ({ en: problem, uz: answer, steps: steps.length ? steps : undefined });

export const group = (id: string, title: string, items: LessonExample[]): ExampleGroup => ({ id, title, items });

/** A test question; `answer` = index of the right option. Options are shuffled on the page. */
export const q = (prompt: string, options: string[], answer: number, explain: string): QuizQuestion => ({ prompt, options, answer, explain });

/** A problem for paper: question, answer, steps. */
export const sv = (question: string, answer: string, ...steps: string[]) => ({ q: question, a: answer, steps: steps.length ? steps : undefined });

export function mathLesson(l: { intro: string; rules: LessonRule[]; examples: ExampleGroup[]; quiz: QuizQuestion[]; solve?: LessonPractice["solve"] }): StationLesson {
  return { mode: "math", intro: l.intro, rules: l.rules, examples: l.examples, quiz: l.quiz, practice: l.solve ? { solve: l.solve } : undefined };
}
