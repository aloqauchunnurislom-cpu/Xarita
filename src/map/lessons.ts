/**
 * Stations of the main map that already have a ready lesson: a topic page of the earlier map with explanations,
 * three AI prompts and resources (src/content/subjects/<subject>.json, members only). Keyed by graph node id.
 * Only real (A1–A2) lessons are listed — the B1–C1 samples there are placeholders and stay unlinked.
 * When lessons get their own home on the main map, this table goes away.
 */
export const readyLessons: Record<string, Record<string, string[]>> = {
  english: {
    "A1-18": ["a1-present-simple"],
    "A1-28": ["a1-present-continuous"],
    "A1-30": ["a1-past-simple", "a1-irregular-verbs"],
    "L2-M2": ["a2-present-perfect"],
    "L2-M3": ["a2-present-perfect"],
    "L2-R1": ["a2-four-tenses-review"],
  },
};

export const lessonsOf = (subjectId: string, nodeId: string): string[] => readyLessons[subjectId]?.[nodeId] ?? [];
