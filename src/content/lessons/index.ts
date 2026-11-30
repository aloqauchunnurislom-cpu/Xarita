import { t } from "@/i18n";
import type { StationLesson } from "./types";
import toBe from "./english/A1-01";
import { g1 } from "./english/a1-g1";
import { g2 } from "./english/a1-g2";
import { g3 } from "./english/a1-g3";
import { g4 } from "./english/a1-g4";
import { g5 } from "./english/a1-g5";
import { g6 } from "./english/a1-g6";
import { g7 } from "./english/a1-g7";

/**
 * Lessons of main-map stations, keyed by subject → graph node id. The station page (server) picks one and passes it
 * to the client component as a prop, so a page only ships its own lesson.
 */
const lessons: Record<string, Record<string, StationLesson>> = {
  english: { "A1-01": toBe, ...g1, ...g2, ...g3, ...g4, ...g5, ...g6, ...g7 },
};

export const stationLesson = (subjectId: string, nodeId: string): StationLesson | undefined => lessons[subjectId]?.[nodeId];

/**
 * A review station's lesson, made from the lessons of the stations it covers: two test questions and one of each
 * practice kind from every station, mixed. No rules or examples of its own.
 */
export function reviewLesson(parts: StationLesson[]): StationLesson | undefined {
  if (parts.length === 0) return undefined;
  const pick = <T,>(xs: T[] | undefined, n: number, from = 0) => (xs ?? []).slice(from, from + n);
  // interleave: 1st station, 2nd station, … then again
  const mix = <T,>(lists: T[][]) => {
    const out: T[] = [];
    for (let i = 0; lists.some((l) => i < l.length); i++) for (const l of lists) if (i < l.length) out.push(l[i]);
    return out;
  };
  return {
    intro: t.lesson.reviewIntro(parts.length),
    rules: [],
    examples: [],
    quiz: mix(parts.map((p) => [...pick(p.quiz, 1, 1), ...pick(p.quiz, 1, Math.floor(p.quiz.length / 2) + 1)])),
    practice: {
      translate: mix(parts.map((p) => pick(p.practice?.translate, 1, 1))),
      fix: mix(parts.map((p) => pick(p.practice?.fix, 1, 1))),
      order: mix(parts.map((p) => pick(p.practice?.order, 1, 1))),
      speaking: mix(parts.map((p) => pick(p.practice?.speaking, 1))),
    },
  };
}
export type { StationLesson } from "./types";
