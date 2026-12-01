import { englishThemeWork, type ThemeWork } from "./english.ts";

/** Workbooks of the thematic topics by subject (plan docs/reja.md §4 W). Server-side only. */
const work: Record<string, Record<string, ThemeWork>> = { english: englishThemeWork };

export const themeWork = (subjectId: string, themeId: string): ThemeWork | undefined => work[subjectId]?.[themeId];
export type { ThemeWork } from "./english.ts";
