import { mapSubjects } from "./registry.ts";
import { titleOf } from "./titles.ts";
import type { GraphNode, MapGraph, Topic } from "./types.ts";
import { validateMap } from "./validate.ts";

const cache = new Map<string, MapGraph>();

/** The subject's map, or undefined for an unknown subject. Throws when its JSON has errors. */
export function getMap(subjectId: string): MapGraph | undefined {
  const cached = cache.get(subjectId);
  if (cached) return cached;
  const subject = mapSubjects.find((s) => s.id === subjectId);
  if (!subject) return undefined;

  const { file, issues } = validateMap(subject.file);
  if (!file) {
    const errors = issues.filter((i) => i.severity === "error");
    throw new Error(
      `Map "${subjectId}" has ${errors.length} error(s):\n` + errors.map((e) => `  ${e.at}: ${e.message}`).join("\n"),
    );
  }

  const nodes = new Map<string, GraphNode>();
  file.levels.forEach((level, levelIndex) => {
    for (const node of level.nodes) nodes.set(node.id, { ...node, title: titleOf(subject.titles, node), levelId: level.id, levelIndex });
  });

  const topics = new Map<number, Topic>();
  for (const [id, topic] of Object.entries(file.topics)) {
    if (topic.status !== "parked") topics.set(Number(id), { ...topic, id: Number(id) });
  }

  const graph: MapGraph = {
    subjectId,
    subjectTitle: subject.title,
    contentLang: subject.contentLang,
    levels: file.levels.map((l) => ({ id: l.id, title: titleOf(subject.titles, l), nodeIds: l.nodes.map((n) => n.id) })),
    nodes,
    edges: [...nodes.values()].flatMap((n) => n.prerequisites.map((from) => ({ from, to: n.id }))),
    topics,
    strands: file.strands.map((s) => ({ ...s, title: titleOf(subject.titles, s) })),
  };
  cache.set(subjectId, graph);
  return graph;
}
