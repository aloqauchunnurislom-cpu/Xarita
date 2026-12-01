import { irregularVerbs, verbSentences, type IrregularVerb, type VerbSentence } from "./english.ts";

/** Irregular verbs by subject (plan docs/reja.md §4 N). Server-side: the page passes the list to the trainer as props. */
const data: Record<string, { verbs: IrregularVerb[]; sentences: VerbSentence[] }> = {
  english: { verbs: irregularVerbs, sentences: verbSentences },
};

export const verbSubjects = Object.keys(data);
export const verbsData = (subjectId: string) => data[subjectId];
/** Stations whose lessons lean on irregular verbs: their pages link to the trainer. */
export const verbStations: Record<string, string[]> = {
  english: ["A1-30", "A1-31", "A2-15", "A2-16", "A2-18", "B1-02", "B1-06"],
};
