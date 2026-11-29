import english from "../../data/xarita_themes.json" with { type: "json" };
import type { ResourceKind } from "../content/types";

const KINDS: ResourceKind[] = ["website", "dictionary", "video", "book", "exercise"];

export interface ThemeResource {
  title: string;
  url: string;
  kind: ResourceKind;
  /** Uzbek: what to do with it. */
  note?: string;
}

/**
 * Thematic topics of a subject (/xarita/<subject>/mavzular): everyday themes, one per week, each studied as
 * vocabulary → speaking → questions & answers. Separate from the grammar graph (data/xarita_topics.json).
 */
export interface Theme {
  id: string;
  week: number;
  /** In the subject's content language. */
  title: string;
  /** Uzbek one-line description. */
  uz: string;
  vocabulary: string[];
  /** Speaking tasks (Uzbek). */
  speaking: string[];
  /** Questions to answer (content language). */
  questions: string[];
  resources: ThemeResource[];
  /** Kinds of resources still to be added (shown as empty places); defaults to video, dictionary, website, exercise. */
  planned?: ResourceKind[];
}

export interface ThemePlan {
  status: "draft" | "published";
  period: string;
  /** Shown as "<name> hamrohligida" under the page title. */
  companion?: string;
  themes: Theme[];
}

const strings = (v: unknown): v is string[] => Array.isArray(v) && v.every((s) => typeof s === "string");

/** Strict shape check: a broken file fails the build instead of rendering half a page. */
function parse(raw: unknown, file: string): ThemePlan {
  const fail = (why: string): never => {
    throw new Error(`${file}: ${why}`);
  };
  const r = raw as Record<string, unknown>;
  if (r.status !== "draft" && r.status !== "published") fail("status must be draft or published");
  if (typeof r.period !== "string") fail("period must be a string");
  if (r.companion !== undefined && typeof r.companion !== "string") fail("companion must be a string");
  if (!Array.isArray(r.themes) || r.themes.length === 0) fail("themes must be a non-empty array");
  const ids = new Set<string>();
  for (const th of r.themes as Record<string, unknown>[]) {
    if (typeof th.id !== "string" || !/^[a-z0-9-]+$/.test(th.id) || ids.has(th.id)) fail(`bad or repeated id: ${String(th.id)}`);
    ids.add(th.id as string);
    if (typeof th.week !== "number" || typeof th.title !== "string" || typeof th.uz !== "string") fail(`${th.id}: week, title, uz`);
    for (const k of ["vocabulary", "speaking", "questions"]) if (!strings(th[k])) fail(`${th.id}: ${k} must be a list of strings`);
    if (!Array.isArray(th.resources)) fail(`${th.id}: resources must be a list`);
    if (th.planned !== undefined && !(Array.isArray(th.planned) && th.planned.every((k) => KINDS.includes(k)))) fail(`${th.id}: planned must list resource kinds`);
    for (const res of th.resources as Record<string, unknown>[]) {
      if (typeof res.title !== "string" || typeof res.url !== "string" || !res.url.startsWith("https://")) fail(`${th.id}: resources need title + https url`);
      if (!KINDS.includes(res.kind as ResourceKind)) fail(`${th.id}: resource kind must be one of ${KINDS.join(", ")}`);
      if (res.note !== undefined && typeof res.note !== "string") fail(`${th.id}: resource note must be a string`);
    }
  }
  return raw as ThemePlan;
}

const plans: Record<string, ThemePlan> = { english: parse(english, "data/xarita_themes.json") };

export const themeSubjects = Object.keys(plans);
export const getThemes = (subjectId: string): ThemePlan | undefined => plans[subjectId];
