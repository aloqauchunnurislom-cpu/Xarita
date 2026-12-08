import type { RouteLevel } from "@/lib/next-step";
import { nodeHref } from "./links";
import { getMap } from "./load";
import { mapProgressKey, stationKey } from "./progress";

export interface MapRoute {
  subjectId: string;
  /** Progress key in the browser store ("<subject>-xarita"). */
  progressKey: string;
  title: string;
  /** Lines → stations in map order; topic ids are the stored (lower-case) keys, hrefs the station pages. */
  levels: RouteLevel[];
  /** Profile level (a1, a2, b1… from the earlier content) → the line id to start from. */
  startLine: Record<string, string>;
  /** The levels a learner can pick in the profile form: one per start line of the main map. */
  profileLevels: ProfileLevelOption[];
}

export interface ProfileLevelOption {
  /** Stored profile level (lib/user-store levelId). */
  id: string;
  /** CEFR code shown on the chip ("A1"). */
  code: string;
  /** The main-map line this level starts at. */
  title: string;
  lineIndex: number;
}

/**
 * Line of the main map (by index) → the profile level it starts. Profile levels are CEFR ids (a1, a2, b1…) kept from
 * the earlier content; both A1 lines start a1 — the foundation line is short and everything builds on it.
 */
export const LINE_PROFILE_LEVEL = ["a1", "a1", "a2", "b1"] as const;

/** Profile level of a line; lines past the table count as the last one. */
export function lineProfileLevel(index: number): string {
  return LINE_PROFILE_LEVEL[Math.min(index, LINE_PROFILE_LEVEL.length - 1)];
}

/** The main map as a slim, serialisable route for the home ticket and the account panel (server only). */
export function mapRoute(subjectId: string): MapRoute | null {
  const g = getMap(subjectId);
  if (!g) return null;
  // each profile level starts at the first line that teaches it; b2 / c1 (older profiles) start at the last line
  const startLine: Record<string, string> = {};
  const profileLevels: ProfileLevelOption[] = [];
  g.levels.forEach((l, i) => {
    const p = lineProfileLevel(i);
    if (startLine[p]) return;
    startLine[p] = l.id;
    profileLevels.push({ id: p, code: p.toUpperCase(), title: l.title, lineIndex: i });
  });
  const last = g.levels.at(-1)!.id;
  for (const p of ["a1", "a2", "b1", "b2", "c1"]) startLine[p] ??= last;
  return {
    subjectId,
    progressKey: mapProgressKey(subjectId),
    title: g.subjectTitle,
    levels: g.levels.map((l, i) => ({
      id: l.id,
      code: String(i + 1),
      title: l.title,
      topics: l.nodeIds.map((id) => ({ id: stationKey(id), title: g.nodes.get(id)!.title, href: nodeHref(subjectId, id) })),
    })),
    startLine,
    profileLevels,
  };
}
