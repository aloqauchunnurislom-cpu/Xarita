import { a1Differences } from "./a1.ts";
import { a2Differences } from "./a2.ts";
import { b1Differences } from "./b1.ts";
import type { Difference } from "./types.ts";

export type { DiffForm, DiffLevel, DiffMistake, DiffQuiz, DiffSceneLine, DiffSentence, Difference } from "./types.ts";

/** Every difference of the English map, by level, each level in the order of its `after` station. Server-side data. */
export const englishDifferences: Difference[] = [...a1Differences, ...a2Differences, ...b1Differences];

const data: Record<string, Difference[]> = { english: englishDifferences };

export const differenceSubjects = Object.keys(data);
export const differences = (subjectId: string): Difference[] => data[subjectId] ?? [];
export const difference = (subjectId: string, id: string): Difference | undefined => differences(subjectId).find((d) => d.id === id);
/** differences that open after a station (shown on its page) */
export const differencesAfter = (subjectId: string, nodeId: string): Difference[] => differences(subjectId).filter((d) => d.after === nodeId);
