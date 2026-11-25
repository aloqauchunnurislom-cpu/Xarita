import type { GraphNode, MapGraph, Strand } from "./types.ts";

/** Anything that knows each node's prerequisites (the validator uses this before a MapGraph exists). */
type Prereqs = ReadonlyMap<string, { prerequisites: string[] }>;

/** Every node that must come before `id`, directly or indirectly. Safe on cycles and unknown ids. */
export function ancestors(nodes: Prereqs, id: string): Set<string> {
  const seen = new Set<string>();
  const stack = [...(nodes.get(id)?.prerequisites ?? [])];
  while (stack.length > 0) {
    const next = stack.pop()!;
    if (seen.has(next)) continue;
    seen.add(next);
    stack.push(...(nodes.get(next)?.prerequisites ?? []));
  }
  return seen;
}

/** Nodes that list `id` as a direct prerequisite, in file order. */
export function followers(graph: MapGraph, id: string): GraphNode[] {
  return [...graph.nodes.values()].filter((n) => n.prerequisites.includes(id));
}

export interface NextNodes {
  /** Everything they need is done once this node is done. */
  ready: GraphNode[];
  /** They follow this node but also need something that is not on the way to it. */
  later: { node: GraphNode; missing: GraphNode[] }[];
}

/**
 * What comes after `id`. No progress is saved yet, so we assume the learner did this node and
 * everything that leads to it; when progress exists, pass the real set of finished nodes instead.
 */
export function nextNodes(graph: MapGraph, id: string, done?: ReadonlySet<string>): NextNodes {
  const finished = done ?? new Set([...ancestors(graph.nodes, id), id]);
  const result: NextNodes = { ready: [], later: [] };
  for (const node of followers(graph, id)) {
    const missing = node.prerequisites.filter((p) => !finished.has(p)).map((p) => graph.nodes.get(p)!);
    if (missing.length === 0) result.ready.push(node);
    else result.later.push({ node, missing });
  }
  return result;
}

/** Strands that run alongside a node: from the strand's first node to the end of its last level. */
export function strandsOf(graph: MapGraph, id: string): Strand[] {
  const node = graph.nodes.get(id);
  if (!node) return [];
  const order = [...graph.nodes.keys()];
  return graph.strands.filter((s) => {
    const lastLevel = graph.levels.findIndex((l) => l.id === s.runs_through);
    return order.indexOf(id) >= order.indexOf(s.starts_at) && node.levelIndex <= lastLevel;
  });
}
