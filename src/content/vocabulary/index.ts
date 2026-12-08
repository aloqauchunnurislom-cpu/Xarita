import { englishVocabulary, type VocabSet } from "./english.ts";

/** «Soʻz boyligi» by subject (server side: pages pass the sets to the trainer). Checked by validate:practice. */
const sets: Record<string, VocabSet[]> = { english: englishVocabulary };

export const vocabularySubjects = Object.keys(sets);
export const vocabularyData = (subjectId: string): VocabSet[] => sets[subjectId] ?? [];
export type { VocabSet, VocabWord } from "./english.ts";
