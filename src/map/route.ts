import type { RouteLevel } from "@/lib/next-step";
import { nodeHref } from "./links";
import { getMap } from "./load";
import { mapProgressKey, stationKey } from "./progress";

export interface MapRoute {
  /** Progress key in the browser store ("<subject>-xarita"). */
  progressKey: string;
  title: string;
  /** Lines → stations in map order; topic ids are the stored (lower-case) keys, hrefs the station pages. */
  levels: RouteLevel[];
  /** Profile level (a1, a2, b1… from the earlier content) → the line id to start from. */
  startLine: Record<string, string>;
}

/** The main map as a slim, serialisable route for the home ticket and the account panel (server only). */
export function mapRoute(subjectId: string): MapRoute | null {
  const g = getMap(subjectId);
  if (!g) return null;
  const line = (i: number) => g.levels[Math.min(i, g.levels.length - 1)].id;
  return {
    progressKey: mapProgressKey(subjectId),
    title: g.subjectTitle,
    levels: g.levels.map((l, i) => ({
      id: l.id,
      code: String(i + 1),
      title: l.title,
      topics: l.nodeIds.map((id) => ({ id: stationKey(id), title: g.nodes.get(id)!.title, href: nodeHref(subjectId, id) })),
    })),
    // a1 starts at the foundation line: it is short and everything else builds on it
    startLine: { a1: line(0), a2: line(2), b1: line(3), b2: line(3), c1: line(3) },
  };
}
