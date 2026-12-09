/**
 * Types of the graph map.
 *
 * The first part mirrors `data/<subject>_topics.json` exactly; the second part is what the
 * app works with after `load.ts` has validated the file. Nothing here is English-specific.
 */

// ── The JSON file ────────────────────────────────────────────────────────────

/**
 * How sure the CEFR label is (confirmed by the user, 2026-11-25): "official" = the level is stated in the textbook,
 * "estimated" = inferred from sources, "disputed" = sources disagree. "parked" topics never reach the map.
 */
export type TopicStatus = "official" | "estimated" | "disputed" | "parked";

export interface RawTopic {
  name: string;
  cefr: string;
  status: TopicStatus;
  note?: string;
  /** The level it is taught at, when that differs from `cefr`. */
  placed_at?: string;
  /** The command form (Linux, 2026-12-06): shown on station pages instead of the source chapter. */
  syntax?: string;
}

export interface Strand {
  id: string;
  title: string;
  /** Node id where the strand begins. */
  starts_at: string;
  /** Level id where the strand ends (inclusive). */
  runs_through: string;
}

interface BaseNode {
  id: string;
  title: string;
  /** Node ids: real dependency edges. */
  prerequisites: string[];
  /** Optional in the file; the app derives strands from `Strand.starts_at` / `runs_through` instead. */
  strands?: string[];
}

export interface ModuleNode extends BaseNode {
  type: "module";
  /** Topic ids: the main structure(s) of the module. */
  anchor: number[];
  /** Topic ids shown inside the module's page, never as map nodes. */
  satellites: number[];
}

export interface ReviewNode extends BaseNode {
  type: "review";
  /** Topic ids from earlier nodes that this review mixes. */
  covers: number[];
  /** A1 roadmap (2026-12-09): a practice checkpoint between grammar stations; drawn like a review but labelled «Amaliyot». */
  practice?: boolean;
}

export type MapNode = ModuleNode | ReviewNode;

export interface RawLevel {
  id: string;
  title: string;
  nodes: MapNode[];
}

export interface MapFile {
  /** Notes for the authors; never shown on the site. */
  meta: Record<string, unknown>;
  strands: Strand[];
  /** Keyed by topic id ("1", "2", …); nodes refer to the same ids as numbers. */
  topics: Record<string, RawTopic>;
  levels: RawLevel[];
  /** Repeats the ids of the topics whose status is "parked". */
  parked?: number[];
}

// ── After loading ────────────────────────────────────────────────────────────

export interface Topic extends RawTopic {
  id: number;
}

/** A node with its place in the file. */
export type GraphNode = MapNode & { levelId: string; levelIndex: number };

export interface Edge {
  /** The prerequisite. */
  from: string;
  to: string;
}

export interface MapGraph {
  subjectId: string;
  subjectTitle: string;
  /** Language of module and topic titles. */
  contentLang: string;
  levels: { id: string; title: string; nodeIds: string[] }[];
  /** Every node, in file order. */
  nodes: Map<string, GraphNode>;
  edges: Edge[];
  /** Active topics only: parked ones are dropped here, so no page can show them by accident. */
  topics: Map<number, Topic>;
  strands: Strand[];
}

export type Severity = "error" | "warning" | "info";

export interface Issue {
  severity: Severity;
  /** Stable short code, e.g. "missing-prerequisite". */
  code: string;
  /** Where in the file, e.g. "L1-R2". */
  at: string;
  message: string;
}
