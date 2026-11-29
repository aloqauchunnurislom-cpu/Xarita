import type { Metadata } from "next";
import { subjects } from "@/content";
import { t } from "@/i18n";
import { getMap } from "@/map/load";
import { mapProgressKey, stationKey } from "@/map/progress";
import { mapSubjects } from "@/map/registry";
import { stationNumber } from "@/map/view";
import { UsersView, type AdminCatalog } from "@/components/admin/UsersView";

export const metadata: Metadata = { title: t.admin.usersTitle };

export default function AdminUsersPage() {
  // learners send topic/level ids only; the titles come from here
  const catalog: AdminCatalog = {
    subjects: subjects.map((s) => ({
      id: s.id,
      title: s.title,
      levels: Object.fromEntries(s.levels.map((l) => [l.id, l.code])),
      topics: Object.fromEntries(s.levels.flatMap((l) => l.topics.map((tp) => [tp.id, tp.title]))),
    })),
  };
  // the main map's progress arrives as "<subject>-xarita" with lower-case station ids (src/map/progress.ts)
  for (const m of mapSubjects) {
    const g = getMap(m.id);
    if (!g) continue;
    catalog.subjects.push({
      id: mapProgressKey(m.id),
      title: t.graph.title(g.subjectTitle),
      levels: Object.fromEntries(g.levels.map((l, i) => [l.id.toLowerCase(), `${i + 1}-liniya`])),
      topics: Object.fromEntries([...g.nodes.values()].map((n) => [stationKey(n.id), `${stationNumber(g, n.id)} ${n.title}`])),
    });
  }
  return <UsersView catalog={catalog} />;
}
