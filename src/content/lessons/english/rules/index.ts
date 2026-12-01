import type { LessonRule, StationLesson } from "../../types.ts";
import { a1Rules1 } from "./a1-1.ts";
import { a1Rules2 } from "./a1-2.ts";
import { a1Rules3 } from "./a1-3.ts";
import { a1Rules4 } from "./a1-4.ts";
import { a1Rules5 } from "./a1-5.ts";
import { a2Rules1 } from "./a2-1.ts";
import { a2Rules2 } from "./a2-2.ts";
import { a2Rules3 } from "./a2-3.ts";

/**
 * The rules of every station, rewritten on 2026-12-01 from the coursebooks (plan docs/reja.md §4 Q). They live apart from
 * the lessons so the tests and practice (../a1-g*.ts) stay untouched; an A1 lesson file takes its rules with rulesOf().
 */
export const rulesByStation: Record<string, LessonRule[]> = { ...a1Rules1, ...a1Rules2, ...a1Rules3, ...a1Rules4, ...a1Rules5 };

export function rulesOf(stationId: string): LessonRule[] {
  const rules = rulesByStation[stationId];
  if (!rules) throw new Error(`No rules written for station ${stationId}`);
  return rules;
}

/** A2 stations: rules only for now — examples and tests come in a later step (plan B10), so the lists are empty. */
export const a2Lessons: Record<string, StationLesson> = Object.fromEntries(
  Object.entries({ ...a2Rules1, ...a2Rules2, ...a2Rules3 }).map(([id, r]) => [id, { intro: r.intro, rules: r.rules, examples: [], quiz: [] }]),
);
