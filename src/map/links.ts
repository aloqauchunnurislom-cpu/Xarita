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

export const nodeHref = (subjectId: string, nodeId: string) => `/xarita/${subjectId}/${encodeURIComponent(nodeId)}`;
