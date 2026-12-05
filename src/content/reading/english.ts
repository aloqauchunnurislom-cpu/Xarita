import type { ReadingText } from "./types.ts";
import { a1Part1 } from "./texts/a1-1.ts";
import { a1Part2 } from "./texts/a1-2.ts";
import { a2Texts } from "./texts/a2.ts";
import { b1Texts } from "./texts/b1.ts";

/**
 * Reading texts of the English map, one file per line of the map (texts/). Our own texts: each one uses only the grammar
 * up to its `after` station and explains every word above its level in the glossary; length, sentence length and the
 * number of questions follow docs/daraja-mezoni.md §3 (READING_NORMS in lessons/check.ts). Facts about Uzbekistan were
 * checked. Ids are stable: they are the URLs of the texts.
 */
export const englishReading: ReadingText[] = [...a1Part1, ...a1Part2, ...a2Texts, ...b1Texts];
