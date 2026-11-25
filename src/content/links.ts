/**
 * URL helpers. Kept apart from `index.ts` so client components can import them
 * without pulling every subject's content into the browser bundle.
 */

/** URL of a topic's own page: `/maps/<subject>/<topic id>`. */
export function topicHref(subjectId: string, topicId: string): string {
  return `/maps/${subjectId}/${encodeURIComponent(topicId)}`;
}

/**
 * Old links (`/maps/<subject>#t=<topic id>`, when topics opened in a side panel) — reads the topic id
 * so the map can forward to the topic's page ("" when the hash is not one).
 */
export function topicIdFromHash(hash: string): string {
  const raw = hash.match(/^#t=(.+)$/)?.[1];
  if (!raw) return "";
  try {
    return decodeURIComponent(raw);
  } catch {
    return ""; // malformed %-escape in a hand-typed URL
  }
}
