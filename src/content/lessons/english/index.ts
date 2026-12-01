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
import { a2g1 } from "./a2-g1.ts";
import { a2g2 } from "./a2-g2.ts";
import { a2g3 } from "./a2-g3.ts";
import { rulesOnlyLessons } from "./rules/index.ts";

/**
 * Every English station lesson, keyed by graph node id. One list for the site (../index.ts) and for
 * `npm run validate:lessons` (scripts/validate-lessons.ts), so a new lesson file is added here only.
 * Relative imports carry `.ts` so the validator runs on plain Node (like src/map).
 */
const full: Record<string, StationLesson> = { "A1-01": toBe, ...g1, ...g2, ...g3, ...g4, ...g5, ...g6, ...g7, ...g8, ...a2g1, ...a2g2, ...a2g3 };

/** Stations with a written lesson, plus the A2 stations that have only their rules so far (rules/index.ts). */
export const english: Record<string, StationLesson> = { ...full, ...rulesOnlyLessons(Object.keys(full)) };
