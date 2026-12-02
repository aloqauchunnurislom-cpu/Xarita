import { t } from "@/i18n";
import type { QuizQuestion, StationLesson } from "./types";
import { english } from "./english/index.ts";
import { englishReviews } from "./english/reviews.ts";
import { diskret } from "./diskret/index.ts";

/**
 * Lessons of main-map stations, keyed by subject → graph node id. The station page (server) picks one and passes it
 * to the client component as a prop, so a page only ships its own lesson. Checked by `npm run validate:lessons`.
 */
const lessons: Record<string, Record<string, StationLesson>> = { english, diskret };

export const stationLesson = (subjectId: string, nodeId: string): StationLesson | undefined => lessons[subjectId]?.[nodeId];

/** Own mixed tests of review stations (plan B18): new sentences, not the covered stations' items. */
const reviews: Record<string, Record<string, QuizQuestion[]>> = { english: englishReviews };
export const reviewQuiz = (subjectId: string, nodeId: string): QuizQuestion[] | undefined => reviews[subjectId]?.[nodeId];

/**
 * A review station's lesson, made from the lessons of the stations it covers: its own test (`own`, plan B18) or two test
 * questions of every station, and one of each practice kind from every station, mixed. No rules or examples of its own.
 */
export function reviewLesson(parts: StationLesson[], own?: QuizQuestion[]): StationLesson | undefined {
  if (parts.length === 0) return undefined;
  const pick = <T,>(xs: T[] | undefined, n: number, from = 0) => (xs ?? []).slice(from, from + n);
  // interleave: 1st station, 2nd station, … then again
  const mix = <T,>(lists: T[][]) => {
    const out: T[] = [];
    for (let i = 0; lists.some((l) => i < l.length); i++) for (const l of lists) if (i < l.length) out.push(l[i]);
    return out;
  };
  return {
    mode: parts[0].mode,
    intro: t.lesson.reviewIntro(parts.length),
    rules: [],
    examples: [],
    // the review's own test when it has one (plan B18), else two items of every station
    quiz: own && own.length > 0 ? own : mix(parts.map((p) => [...pick(p.quiz, 1, 1), ...pick(p.quiz, 1, Math.floor(p.quiz.length / 2) + 1)])),
    practice: {
      translate: mix(parts.map((p) => pick(p.practice?.translate, 1, 1))),
      fix: mix(parts.map((p) => pick(p.practice?.fix, 1, 1))),
      order: mix(parts.map((p) => pick(p.practice?.order, 1, 1))),
      speaking: mix(parts.map((p) => pick(p.practice?.speaking, 1))),
      solve: mix(parts.map((p) => pick(p.practice?.solve, 1, 1))),
    },
  };
}
export type { StationLesson } from "./types";
