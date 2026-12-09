import type { StationLesson } from "../types.ts";
import toBe from "./A1-01.ts";
import { g1 } from "./a1-g1.ts";
import { g2 } from "./a1-g2.ts";
import { g3 } from "./a1-g3.ts";
import { g4 } from "./a1-g4.ts";
import { g5 } from "./a1-g5.ts";
import { g6 } from "./a1-g6.ts";
import { g7 } from "./a1-g7.ts";
import { g8 } from "./a1-g8.ts";
import { g9 } from "./a1-g9.ts";
import { practiceA1 } from "./a1-practice.ts";
import { a2g1 } from "./a2-g1.ts";
import { a2g2 } from "./a2-g2.ts";
import { a2g3 } from "./a2-g3.ts";
import { a2g4 } from "./a2-g4.ts";
import { b1g1 } from "./b1-g1.ts";
import { b1g2 } from "./b1-g2.ts";
import { b1g3 } from "./b1-g3.ts";

/**
 * Every English station lesson, keyed by graph node id. One list for the site (../index.ts) and for
 * `npm run validate:lessons` (scripts/validate-lessons.ts), so a new lesson file is added here only.
 * Relative imports carry `.ts` so the validator runs on plain Node (like src/map).
 */
/**
 * A1 roadmap of 2026-12-09 (user request): 18 grammar stations alternate with 18 practice checkpoints (A1-P01…P18, no lessons yet).
 * Lessons of other A1 stations stay in the files but are NOT part of the site; add an id here when it returns to the map.
 * A1-42 (to be: negative), A1-43 (have / has), A1-44 (there is / are: negative, questions) and A1-45 (doesn't) have no lesson yet.
 */
export const A1_ON_MAP = new Set(["A1-01", "A1-42", "A1-41", "A1-02", "A1-03", "A1-06", "A1-18", "A1-19", "A1-43", "A1-05", "A1-09", "A1-44", "A1-21", "A1-45", "A1-22", "A1-23", "A1-14", "A1-13"]);

/** On the map but without a lesson for now: their old lessons use my / your before possessive adjectives (A1-05) and wait for a rewrite. */
const NO_LESSON_YET = new Set(["A1-18", "A1-19"]);

const all: Record<string, StationLesson> = {
  "A1-01": toBe,
  ...g1, ...g2, ...g3, ...g4, ...g5, ...g6, ...g7, ...g8, ...g9, ...practiceA1,
  ...a2g1, ...a2g2, ...a2g3, ...a2g4,
  ...b1g1, ...b1g2, ...b1g3,
};

/** Every lesson including the ones off the map (their words still count as known A1 vocabulary). */
export const englishAllLessons = all;

export const english: Record<string, StationLesson> = Object.fromEntries(Object.entries(all).filter(([id]) => !id.startsWith("A1-") || ((A1_ON_MAP.has(id) && !NO_LESSON_YET.has(id)) || id.startsWith("A1-P"))));
