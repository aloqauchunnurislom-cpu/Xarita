/**
 * Progress on the main map, kept in the same browser store as the earlier map (lib/user-store `progress`):
 * subject key "<subject>-xarita", station key = node id in lower case (the store accepts slugs only).
 * Data-free, so client components can import it.
 */
export const mapProgressKey = (subjectId: string) => `${subjectId}-xarita`;
export const stationKey = (nodeId: string) => nodeId.toLowerCase();

/** Ids (original case) of the stations marked as learned. */
export function learnedStations(progress: Record<string, Record<string, string>>, subjectId: string, nodeIds: string[]): Set<string> {
  const done = progress[mapProgressKey(subjectId)] ?? {};
  return new Set(nodeIds.filter((id) => done[stationKey(id)]));
}

/**
 * 2026-11-30: A1 was rebuilt into one-idea stations (A1-01 … A1-35, manba/mavzular-tartibi.md). A mark on an old
 * station becomes marks on the new stations that took over its topics; a new review is marked once all of its
 * stations are. Old ids are dropped, so this runs once per stored copy (user-store calls it while sanitizing).
 */
const A1_FROM_OLD: Record<string, string[]> = {
  "l0-m1": ["a1-01", "a1-05", "a1-07", "a1-08", "a1-24"],
  "l0-m2": ["a1-02", "a1-03", "a1-04", "a1-06", "a1-09", "a1-11", "a1-15"],
  "l0-m3": ["a1-12", "a1-13", "a1-14"],
  "l1-m1": ["a1-10", "a1-16", "a1-17", "a1-18", "a1-19", "a1-20", "a1-21", "a1-22", "a1-23", "a1-25", "a1-26", "a1-27"],
  "l1-m2": ["a1-28"],
  "l1-m3": ["a1-29", "a1-30", "a1-31"],
  "l1-m5": ["a1-34"],
};
/**
 * 2026-12-01: A2 and B1 were rebuilt (A2-01 … A2-38, B1-01 … B1-30, manba/mavzular-tartibi.md). Same idea: a mark on
 * an old module becomes marks on the stations that took over its topics. Reviews are not marked.
 */
const A2_B1_FROM_OLD: Record<string, string[]> = {
  "l2-m1": ["a2-01", "a2-03", "a2-32"],
  "l2-m2": ["a2-15"],
  "l2-m3": ["a2-17", "a2-18"],
  "l2-m4": ["a2-11", "a2-13", "a2-24", "a2-25", "a2-28"],
  "l2-m5": ["a2-22"],
  "l2-m6": ["a2-30"],
  "l2-m7": ["b1-06"],
  "l2-m8": ["b1-23", "b1-24"],
  "l2-m9": ["a2-33"],
  "l2-m10": ["a2-09", "a2-14", "a2-37", "b1-21"],
  "l3-m1": ["b1-04", "b1-05"],
  "l3-m2": ["b1-02"],
  "l3-m3": ["a2-31", "b1-09"],
  "l3-m4": ["b1-13", "b1-14"],
  "l3-m5": ["b1-10", "b1-11", "b1-16"],
  "l3-m6": ["b1-17", "b1-18", "b1-22", "b1-26", "b1-27"],
};
const OLD_A1 = /^l[01]-[mr]\d+$/;
const OLD_A2_B1 = /^l[23]-[mr]\d+$/;

export function migrateMapProgress(progress: Record<string, Record<string, string>>): void {
  const marks = progress["english-xarita"];
  if (!marks) return;
  if (Object.keys(marks).some((k) => OLD_A2_B1.test(k))) {
    for (const [old, next] of Object.entries(A2_B1_FROM_OLD)) {
      const at = marks[old];
      if (at) for (const id of next) if (!marks[id]) marks[id] = at;
    }
    for (const k of Object.keys(marks)) if (OLD_A2_B1.test(k)) delete marks[k];
  }
  if (!Object.keys(marks).some((k) => OLD_A1.test(k))) return;
  for (const [old, next] of Object.entries(A1_FROM_OLD)) {
    const at = marks[old];
    if (!at) continue;
    for (const id of next) if (!marks[id]) marks[id] = at;
  }
  for (let g = 1; g <= 7; g++) {
    const group = Array.from({ length: 5 }, (_, i) => `a1-${String((g - 1) * 5 + i + 1).padStart(2, "0")}`);
    // since 2026-12-01 these reviews also cover a new station (A1-36…A1-39) that an old mark cannot include
    if (g === 5) group.push("a1-36");
    if (g === 4) group.push("a1-37");
    if (g === 6) group.push("a1-38");
    if (g === 7) group.push("a1-39");
    const dates = group.map((id) => marks[id]);
    if (dates.every(Boolean) && !marks[`a1-r${g}`]) marks[`a1-r${g}`] = dates.sort().at(-1)!;
  }
  for (const k of Object.keys(marks)) if (OLD_A1.test(k)) delete marks[k];
}
