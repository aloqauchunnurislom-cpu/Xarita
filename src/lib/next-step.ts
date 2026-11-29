/**
 * "What should I learn next?" — shared by the profile page and the home page.
 * Works on a slim, serialisable copy of the levels so server pages can pass it
 * to client components without sending the full content.
 */
export interface RouteLevel {
  id: string;
  code: string;
  title: string;
  /** `href` when the topic's page is not the earlier map's topic page (main-map stations). */
  topics: { id: string; title: string; href?: string }[];
}

export interface NextStep {
  topic: RouteLevel["topics"][number];
  level: RouteLevel;
  levelIndex: number;
}

/**
 * The first unlearned topic from the learner's own level onward; if those are
 * all done, the first unlearned topic anywhere; `null` when everything is learned.
 */
export function nextStep(levels: RouteLevel[], done: Record<string, string>, myLevelId?: string | null): NextStep | null {
  const all = levels.flatMap((level, levelIndex) => level.topics.map((topic) => ({ topic, level, levelIndex })));
  const from = Math.max(0, levels.findIndex((l) => l.id === myLevelId));
  return all.find((x) => !done[x.topic.id] && x.levelIndex >= from) ?? all.find((x) => !done[x.topic.id]) ?? null;
}

/** How many of the route's topics are learned. */
export function routeProgress(levels: RouteLevel[], done: Record<string, string>) {
  const ids = levels.flatMap((l) => l.topics.map((tp) => tp.id));
  return { learned: ids.filter((id) => done[id]).length, total: ids.length };
}
