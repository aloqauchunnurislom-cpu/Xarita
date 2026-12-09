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
 * 2026-12-09 (user request): A1 holds only the 18 topics of the new plan (A1-01…15, 40, 41). The lessons of A1-16…A1-39 stay in
 * the files but are NOT part of the site; put their ids back into the map and drop them from OFF_MAP to bring them back.
 */
const OFF_MAP = new Set(Array.from({ length: 24 }, (_, i) => `A1-${String(16 + i).padStart(2, "0")}`));

const all: Record<string, StationLesson> = {
  "A1-01": toBe,
  ...g1, ...g2, ...g3, ...g4, ...g5, ...g6, ...g7, ...g8, ...g9,
  ...a2g1, ...a2g2, ...a2g3, ...a2g4,
  ...b1g1, ...b1g2, ...b1g3,
};

/** Every lesson including the ones off the map (their words still count as known A1 vocabulary). */
export const englishAllLessons = all;

export const english: Record<string, StationLesson> = Object.fromEntries(Object.entries(all).filter(([id]) => !OFF_MAP.has(id)));
