import { englishThemeWork, type ThemeWork } from "./english.ts";

/** Workbooks of the thematic topics by subject. Server-side only (client components import types only). */
const work: Record<string, Record<string, ThemeWork>> = { english: englishThemeWork };

export const themeWork = (subjectId: string, themeId: string): ThemeWork | undefined => work[subjectId]?.[themeId];
export type { MemorizeGroup, MemorizeItem, ThemeWork } from "./english.ts";
