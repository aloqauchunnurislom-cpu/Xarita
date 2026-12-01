import { englishReading } from "./english.ts";
import type { ReadingText } from "./types.ts";

/**
 * Reading texts by subject (plan docs/reja.md §4 R). Server-side only: pages pass one text (or a slim list) to client
 * components. Checked by `npm run validate:lessons`.
 */
const texts: Record<string, ReadingText[]> = { english: englishReading };

export const readingSubjects = Object.keys(texts);
export const readingTexts = (subjectId: string): ReadingText[] => texts[subjectId] ?? [];
export const readingText = (subjectId: string, id: string): ReadingText | undefined => readingTexts(subjectId).find((r) => r.id === id);
/** Texts a learner can read after this station. */
export const readingAfter = (subjectId: string, nodeId: string): ReadingText[] => readingTexts(subjectId).filter((r) => r.after === nodeId);
/** Words of the English text (for the list). */
export const wordCount = (r: ReadingText) => r.paragraphs.reduce((n, p) => n + p.en.split(/\s+/).filter((x) => /[A-Za-z]/.test(x)).length, 0);
export type { ReadingText } from "./types.ts";
