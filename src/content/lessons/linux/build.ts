import type { ExampleGroup, LessonExample, LessonRule, QuizQuestion, StationLesson } from "../types.ts";

/**
 * Helpers for the Linux lessons (tech mode, 2026-12-05), built from the user's guide «Linux tizimi va kiberxavfsizlik
 * asoslari». Plain objects of ../types only.
 * Markup (rule text, commands, tables, examples, Q&A): `[…]` = the part the rule is about (line colour); a real bracket
 * is written `\\[` / `\\]` (shell `\\[ -f file \\]`, regex `\\[0-9\\]`). Test prompts and options are plain text: brackets
 * there are typed as they are, and `___` is a gap the right option fills.
 */

/** A theory section: title, its English name, the explanation ("\n" = new paragraph), and more. */
export const rule = (title: string, titleEn: string, text: string, more: Omit<LessonRule, "title" | "titleEn" | "text"> = {}): LessonRule => ({
  title,
  titleEn,
  text,
  ...more,
});

/** A command (shown as typed, monospace) with a short note under it; "\n" = the next line of the terminal. */
export const cmd = (expr: string, note?: string) => ({ expr, note });

/** A table; `keyCol` = the highlighted column (default: none). */
export const tbl = (head: string[], rows: string[][], keyCol = -1) => ({ head, rows, keyCol });

/** A hands-on example: the task, its answer (the command or the result), and the steps that explain it. */
export const wx = (task: string, answer: string, ...steps: string[]): LessonExample => ({ en: task, uz: answer, steps: steps.length ? steps : undefined });

export const group = (id: string, title: string, items: LessonExample[]): ExampleGroup => ({ id, title, items });

/** A test question; `answer` = index of the right option. Options are shuffled on the page. */
export const q = (prompt: string, options: string[], answer: number, explain: string): QuizQuestion => ({ prompt, options, answer, explain });

/** A question with its answer (Savol-javob), optionally the reasoning step by step. */
export const qa = (question: string, answer: string, ...steps: string[]) => ({ q: question, a: answer, steps: steps.length ? steps : undefined });

export function techLesson(l: { intro: string; rules: LessonRule[]; examples: ExampleGroup[]; quiz: QuizQuestion[]; qa?: { q: string; a: string; steps?: string[] }[] }): StationLesson {
  return { mode: "tech", intro: l.intro, rules: l.rules, examples: l.examples, quiz: l.quiz, practice: l.qa ? { solve: l.qa } : undefined };
}

/** A command's form (2026-12-06): `\\[ \\]` optional, `...` repeatable, CAPITALS = your own value, `a|b` = one of them. */
export const sx = (form: string, note = "sintaksis") => cmd(form, note);
