/**
 * Generic learning-map content model.
 *
 *   Subject -> Levels -> Topics -> { description, shouldKnow[], prompts[], resources[] }
 *   Subject -> Checkpoints (placed on the path after a given level)
 *
 * Nothing here is English-specific: a new subject is added by creating a new
 * file in `src/content/subjects/` and registering it in `src/content/index.ts`.
 */

/** "draft" = sample/placeholder content, not reviewed curriculum. */
export type ContentStatus = "draft" | "published";

export type ResourceKind = "website" | "dictionary" | "video" | "book" | "exercise";

export interface Resource {
  title: string;
  url: string;
  kind: ResourceKind;
  /** Optional short note shown under the link. */
  note?: string;
}

/** The three AI prompt slots every topic offers. */
export type PromptKind = "explain" | "practice" | "check";

export interface TopicPrompt {
  kind: PromptKind;
  /** Full prompt text the learner copies into an AI assistant. */
  text: string;
}

/**
 * "major" topics orbit their level's planet as clickable moons; "minor"
 * ones are only listed (and fly past as meteors). Default: "major".
 */
export type TopicImportance = "major" | "minor";

/** One part of a topic, learned in order (e.g. one or two days of the topic's week). */
export interface Subtopic {
  title: string;
  /** Short explanation with a typical example. */
  note?: string;
  /** Where it is taught in the textbooks, e.g. "Destination A1, Unit 2 · Murphy Elem 5". */
  source?: string;
  /** CEFR level when it differs from the topic's level (e.g. an A2 use inside an A1 topic). */
  level?: string;
}

export interface Topic {
  /** Unique within the subject, URL-safe. */
  id: string;
  title: string;
  /** Optional second line, e.g. the topic name in the subject's language. */
  subtitle?: string;
  description: string;
  shouldKnow: string[];
  /** The topic's parts in learning order (shown as a numbered list in the topic panel). */
  subtopics?: Subtopic[];
  prompts: TopicPrompt[];
  resources: Resource[];
  importance?: TopicImportance;
  status: ContentStatus;
}

export interface Level {
  /** Unique within the subject, URL-safe. */
  id: string;
  /** Short label shown on the planet, e.g. "A1". */
  code: string;
  title: string;
  summary: string;
  topics: Topic[];
  status: ContentStatus;
}

export type CheckpointStatus = "coming-soon" | "available";

export interface Checkpoint {
  id: string;
  title: string;
  description: string;
  /** The checkpoint is placed on the path right after this level. */
  afterLevelId: string;
  status: CheckpointStatus;
}

export interface Subject {
  /** URL slug: /maps/<id> */
  id: string;
  title: string;
  description: string;
  /** Who the map is for, e.g. "Oʻzbek tilida soʻzlashuvchilar uchun". */
  audience: string;
  /** Levels in learning order. */
  levels: Level[];
  checkpoints: Checkpoint[];
  status: ContentStatus;
}

/** One stop on the rendered path (derived, not authored). */
export type MapNode =
  | { type: "level"; level: Level; levelIndex: number }
  | { type: "checkpoint"; checkpoint: Checkpoint };
