import type { Level, MapNode, Resource, Subject, Topic } from "./types";
import { english } from "./subjects/english";
import type { RouteLevel } from "@/lib/next-step";
import { assertValidSubjects } from "./validate";

export { topicHref } from "./links";

/** Register every subject here. Order = order shown on the site. */
export const subjects: Subject[] = [english];

// A broken content file fails dev/build with a readable list of problems (see validate.ts).
assertValidSubjects(subjects);

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

/** Levels in order, each followed by the checkpoints placed after it. */
export function buildMapPath(subject: Subject): MapNode[] {
  const nodes: MapNode[] = [];
  subject.levels.forEach((level, levelIndex) => {
    nodes.push({ type: "level", level, levelIndex });
    for (const checkpoint of subject.checkpoints) {
      if (checkpoint.afterLevelId === level.id) {
        nodes.push({ type: "checkpoint", checkpoint });
      }
    }
  });
  return nodes;
}

export interface SubjectStats {
  levels: number;
  topics: number;
  prompts: number;
  checkpoints: number;
}

/** Real counts, shown on the home page and the map header. */
export function subjectStats(subject: Subject): SubjectStats {
  const topics = subject.levels.flatMap((l) => l.topics);
  return {
    levels: subject.levels.length,
    topics: topics.length,
    prompts: topics.reduce((n, tp) => n + tp.prompts.length, 0),
    checkpoints: subject.checkpoints.length,
  };
}

/** One topic with its place on the route. */
export interface TopicRef {
  topic: Topic;
  level: Level;
  levelIndex: number;
}

/** Every topic of the subject in learning order (the order of the route). */
export function routeTopics(subject: Subject): TopicRef[] {
  return subject.levels.flatMap((level, levelIndex) => level.topics.map((topic) => ({ topic, level, levelIndex })));
}

/** A slim copy of the levels (ids and titles only) to hand to client components. */
export function routeLevels(subject: Subject): RouteLevel[] {
  return subject.levels.map((l) => ({
    id: l.id,
    code: l.code,
    title: l.title,
    topics: l.topics.map((tp) => ({ id: tp.id, title: tp.title })),
  }));
}

/** Every distinct resource of the subject (by URL), with the topics that recommend it. */
export function subjectResources(subject: Subject): { resource: Resource; topics: TopicRef[] }[] {
  const byUrl = new Map<string, { resource: Resource; topics: TopicRef[] }>();
  for (const ref of routeTopics(subject)) {
    for (const resource of ref.topic.resources) {
      const entry = byUrl.get(resource.url) ?? { resource, topics: [] };
      entry.topics.push(ref);
      byUrl.set(resource.url, entry);
    }
  }
  return [...byUrl.values()];
}

export function isDraft(subject: Subject): boolean {
  return (
    subject.status === "draft" ||
    subject.levels.some((l) => l.status === "draft" || l.topics.some((tp) => tp.status === "draft"))
  );
}
