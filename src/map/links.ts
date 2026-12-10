/** URL helpers of the graph map. Data-free, so client components can import them. */

export const mapHref = (subjectId: string) => `/xarita/${subjectId}`;
/** The site's main map: where every "Xarita" link goes. */
export const mainMapHref = mapHref("english");

/**
 * The earlier map (src/components/map). `/maps/english` redirects to the main map (next.config.ts) unless the
 * address has `?eski=1`; the only link to it is in the account panel.
 */
export const earlierMapHref = "/maps/english?eski=1";

/** Thematic topics of a subject (vocabulary → speaking → Q&A). */
export const themesHref = (subjectId: string) => `/xarita/${subjectId}/mavzular`;

/** Graded reading texts (plan §4 R): the list and one text. */
export const readingHref = (subjectId: string) => `/xarita/${subjectId}/oqish`;
export const readingTextHref = (subjectId: string, id: string) => `/xarita/${subjectId}/oqish/${id}`;

/** Irregular verbs: table and practice (plan §4 N). */
export const verbsHref = (subjectId: string) => `/xarita/${subjectId}/feellar`;

/** The practice section (2026-12-01): the hub and its own pages. */
export const practiceHref = (subjectId: string) => `/xarita/${subjectId}/mashgulotlar`;
export const conversationHref = (subjectId: string) => `/xarita/${subjectId}/suhbat`;
export const idiomsHref = (subjectId: string) => `/xarita/${subjectId}/idiomalar`;
export const translationHref = (subjectId: string) => `/xarita/${subjectId}/tarjima`;
export const translationTopicHref = (subjectId: string, topicId: string) => `/xarita/${subjectId}/tarjima/${topicId}`;
export const writingHref = (subjectId: string) => `/xarita/${subjectId}/yozish`;
export const listeningHref = (subjectId: string) => `/xarita/${subjectId}/tinglash`;
/** Numbers, dates, time (2026-12-08) */
export const numbersHref = (subjectId: string) => `/xarita/${subjectId}/sonlar`;
/** «Soʻz boyligi» (2026-12-08): everyday words by topic */
export const vocabularyHref = (subjectId: string) => `/xarita/${subjectId}/sozlar`;

/**
 * Where a strand of the map is practised (2026-12-08: the strands were names only). Pronunciation → listening and
 * shadowing, survival phrases → conversation, high-frequency words → «Soʻz boyligi», numbers → their own page.
 */
export function strandHref(subjectId: string, strandId: string): string | null {
  const page: Record<string, (s: string) => string> = { "S-PHON": listeningHref, "S-CHUNK": conversationHref, "S-VOCAB": vocabularyHref, "S-NUM": numbersHref };
  return subjectId === "english" ? (page[strandId]?.(subjectId) ?? null) : null;
}
/** «Farqlar» (2026-12-08): similar forms side by side — the list and one difference. */
export const differencesHref = (subjectId: string) => `/xarita/${subjectId}/farqlar`;
/** «Xatolar daftari» (2026-12-08): the wrong answers of the station and difference tests, asked again over days. */
export const mistakesHref = (subjectId: string) => `/xarita/${subjectId}/xatolar`;
export const differenceHref = (subjectId: string, id: string) => `/xarita/${subjectId}/farqlar/${id}`;

export const nodeHref = (subjectId: string, nodeId: string) => `/xarita/${subjectId}/${encodeURIComponent(nodeId)}`;
