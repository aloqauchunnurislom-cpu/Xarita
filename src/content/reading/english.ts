import { A1_ON_MAP } from "../lessons/english/index.ts";
import type { ReadingText } from "./types.ts";
import { a1Part1 } from "./texts/a1-1.ts";
import { a2Texts } from "./texts/a2.ts";
import { b1Texts } from "./texts/b1.ts";
import { a1Stories } from "./texts/stories-a1.ts";
import { a2Stories } from "./texts/stories-a2.ts";
import { b1Stories } from "./texts/stories-b1.ts";

/**
 * Reading texts of the English map, one file per line of the map (texts/). Our own texts: each one uses only the grammar
 * up to its `after` station and explains every word above its level in the glossary; length, sentence length and the
 * number of questions follow docs/daraja-mezoni.md §3 (READING_NORMS in lessons/check.ts). Facts about Uzbekistan were
 * checked. Stories (texts/stories-*.ts, §3.1) are longer texts for extra reading. Ids are stable: they are the URLs of the texts.
 */
export const englishReading: ReadingText[] = [...a1Part1.filter((r) => A1_ON_MAP.has(r.after)), ...a2Texts, ...b1Texts, ...a1Stories, ...a2Stories, ...b1Stories];
