"use client";

import { GateLink } from "@/components/user/MemberGate";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { userActions, useHydrated, useUserData } from "@/lib/user-store";
import { mapProgressKey, stationKey } from "@/map/progress";

/**
 * "Oʻrgandim" on a main-map station. Needs a (local, free) profile, like the lessons; guests get a link to create one
 * that returns here. The mark lives in this browser (lib/user-store) and fills the station on the map.
 */
export function MarkStation({ subjectId, nodeId, levelIndex, href }: { subjectId: string; nodeId: string; levelIndex: number; href: string }) {
  const hydrated = useHydrated();
  const { profile, progress } = useUserData();
  const c = lineColor(levelIndex);
  if (!hydrated) return <div className="h-11" aria-hidden="true" />;

  if (!profile) {
    return (
      <GateLink href={href} className="inline-flex items-center gap-2 rounded-full border border-rule-2 bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
        {t.graph.markNeedsProfile} <span aria-hidden="true">→</span>
      </GateLink>
    );
  }

  const key = mapProgressKey(subjectId);
  const done = Boolean(progress[key]?.[stationKey(nodeId)]);
  return (
    <button
      type="button"
      aria-pressed={done}
      onClick={() => userActions.setTopicDone(key, stationKey(nodeId), !done)}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${done ? "border-2 border-ink bg-card text-ink" : "border border-rule-2 bg-card text-ink hover:border-ink"}`}
    >
      <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full text-xs" style={{ background: done ? c.base : "transparent", color: c.fg, border: done ? "none" : `2px solid ${c.base}` }}>
        {done ? "✓" : ""}
      </span>
      {done ? t.graph.marked : t.graph.mark}
    </button>
  );
}
