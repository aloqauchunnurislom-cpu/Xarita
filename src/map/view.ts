import { impliedPrerequisites } from "./graph.ts";
import type { MapGraph } from "./types.ts";

/** The slim, serializable copy of a map that the server page hands to the client canvas. */
export interface MapView {
  subjectId: string;
  contentLang: string;
  levels: { id: string; title: string }[];
  /** In file order. */
  nodes: ViewNode[];
  edges: ViewEdge[];
  strands: { id: string; title: string; startsAt: string; lastLevel: number }[];
}

export interface ViewNode {
  id: string;
  type: "module" | "review";
  /** A practice checkpoint (a review node that does not end a row of the map). */
  practice: boolean;
  title: string;
  levelIndex: number;
  /** "2.3" = third station of the second line. */
  number: string;
  /** Titles of the direct prerequisites, for screen readers. */
  needs: string[];
  /** No prerequisites: the map starts here. */
  start: boolean;
}

export interface ViewEdge {
  from: string;
  to: string;
  /** Another path already requires it: drawn thin and dashed. */
  implied: boolean;
}

export const stationNumber = (graph: MapGraph, id: string): string => {
  const node = graph.nodes.get(id)!;
  return `${node.levelIndex + 1}.${graph.levels[node.levelIndex].nodeIds.indexOf(id) + 1}`;
};

export function toView(graph: MapGraph): MapView {
  const nodes = [...graph.nodes.values()];
  return {
    subjectId: graph.subjectId,
    contentLang: graph.contentLang,
    levels: graph.levels.map(({ id, title }) => ({ id, title })),
    nodes: nodes.map((n) => ({
      id: n.id,
      type: n.type,
      practice: n.type === "review" && n.practice === true,
      title: n.title,
      levelIndex: n.levelIndex,
      number: stationNumber(graph, n.id),
      needs: n.prerequisites.map((p) => graph.nodes.get(p)!.title),
      start: n.prerequisites.length === 0,
    })),
    edges: nodes.flatMap((n) => {
      const implied = impliedPrerequisites(graph.nodes, n.id);
      return n.prerequisites.map((from) => ({ from, to: n.id, implied: implied.has(from) }));
    }),
    strands: graph.strands.map((s) => ({
      id: s.id,
      title: s.title,
      startsAt: s.starts_at,
      lastLevel: graph.levels.findIndex((l) => l.id === s.runs_through),
    })),
  };
}
