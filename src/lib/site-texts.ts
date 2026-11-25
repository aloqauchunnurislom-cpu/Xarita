/**
 * The home page texts the admin panel edits (/admin/site), stored in `src/i18n/editable.json`
 * and spread into `t.home`. Plain module: the editor (client) and the local API (server) share it.
 */
import editable from "@/i18n/editable.json";

export type SiteTexts = typeof editable;

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Limits keep the page layout intact (and the file small). */
export const SITE_TEXT_LIMITS = { short: 160, long: 600, features: 3, rideWords: 12, announcements: 30 } as const;

/** Untrusted JSON → valid texts, or the list of problems (Uzbek, shown in the editor). */
export function parseSiteTexts(v: unknown): { texts: SiteTexts | null; errors: string[] } {
  const errors: string[] = [];
  const L = SITE_TEXT_LIMITS;
  const str = (o: Record<string, unknown>, key: string, path: string, max: number, allowEmpty = false) => {
    const x = o[key];
    if (typeof x !== "string") errors.push(`${path}.${key}: matn boʻlishi kerak`);
    else if (!allowEmpty && !x.trim()) errors.push(`${path}.${key}: boʻsh`);
    else if (x.length > max) errors.push(`${path}.${key}: ${max} belgidan uzun`);
  };
  const exact = (o: Record<string, unknown>, keys: string[], path: string) => {
    for (const k of Object.keys(o)) if (!keys.includes(k)) errors.push(`${path}: nomaʼlum maydon "${k}"`);
  };
  const list = (o: Record<string, unknown>, key: string, path: string, keys: string[], min: number, max: number, len: number) => {
    const arr = o[key];
    if (!Array.isArray(arr)) return errors.push(`${path}.${key}: roʻyxat boʻlishi kerak`);
    if (arr.length < min || arr.length > max) errors.push(`${path}.${key}: ${min}–${max} ta element boʻlishi kerak`);
    arr.forEach((item, i) => {
      const p = `${path}.${key}[${i}]`;
      if (!isObj(item)) return errors.push(`${p}: obyekt boʻlishi kerak`);
      exact(item, keys, p);
      keys.forEach((k) => str(item, k, p, len));
    });
  };

  if (!isObj(v) || !isObj(v.home)) return { texts: null, errors: ["home: obyekt boʻlishi kerak"] };
  exact(v, ["home"], "root");
  const h = v.home;
  exact(h, ["eyebrow", "title", "titleEn", "text", "features", "rideWords", "announcements", "finalTitle", "finalText"], "home");
  for (const k of ["eyebrow", "title", "titleEn", "finalTitle"]) str(h, k, "home", L.short);
  for (const k of ["text", "finalText"]) str(h, k, "home", L.long);
  list(h, "features", "home", ["title", "text"], L.features, L.features, L.long);
  list(h, "rideWords", "home", ["en", "ipa", "uz"], 1, L.rideWords, 60);
  list(h, "announcements", "home", ["en", "uz"], 1, L.announcements, L.short);
  return errors.length ? { texts: null, errors } : { texts: v as SiteTexts, errors: [] };
}
