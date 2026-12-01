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
 * the lessons so the tests and practice (../a1-g*.ts, ../a2-g*.ts) can change without touching them: a lesson file takes
 * its rules with rulesOf() (and, for A2, its intro with introOf()).
 */
const a2 = { ...a2Rules1, ...a2Rules2, ...a2Rules3 };

export const rulesByStation: Record<string, LessonRule[]> = {
  ...a1Rules1,
  ...a1Rules2,
  ...a1Rules3,
  ...a1Rules4,
  ...a1Rules5,
  ...Object.fromEntries(Object.entries(a2).map(([id, r]) => [id, r.rules])),
};

export function rulesOf(stationId: string): LessonRule[] {
  const rules = rulesByStation[stationId];
  if (!rules) throw new Error(`No rules written for station ${stationId}`);
  return rules;
}

/** The one-line intro of an A2 station (written together with its rules). */
export function introOf(stationId: string): string {
  const r = a2[stationId as keyof typeof a2];
  if (!r) throw new Error(`No intro written for station ${stationId}`);
  return r.intro;
}

/**
 * A2 stations whose lesson file (examples, test, practice) is not written yet: their rules only, so the station page shows
 * the rules and keeps the "under construction" slot. `written` = ids that already have a full lesson.
 */
export function rulesOnlyLessons(written: string[]): Record<string, StationLesson> {
  return Object.fromEntries(
    Object.entries(a2)
      .filter(([id]) => !written.includes(id))
      .map(([id, r]) => [id, { intro: r.intro, rules: r.rules, examples: [], quiz: [] }]),
  );
}
