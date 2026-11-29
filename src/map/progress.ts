/**
 * Progress on the main map, kept in the same browser store as the earlier map (lib/user-store `progress`):
 * subject key "<subject>-xarita", station key = node id in lower case (the store accepts slugs only).
 * Data-free, so client components can import it.
 */
export const mapProgressKey = (subjectId: string) => `${subjectId}-xarita`;
export const stationKey = (nodeId: string) => nodeId.toLowerCase();

/** Ids (original case) of the stations marked as learned. */
export function learnedStations(progress: Record<string, Record<string, string>>, subjectId: string, nodeIds: string[]): Set<string> {
  const done = progress[mapProgressKey(subjectId)] ?? {};
  return new Set(nodeIds.filter((id) => done[stationKey(id)]));
}
