"use client";

import { t } from "@/i18n";
import { useHydrated, useUserData } from "@/lib/user-store";
import { learnedStations } from "@/map/progress";

/** "N of M stations learned" under the map's title — only once something is marked. */
export function MapProgress({ subjectId, nodeIds }: { subjectId: string; nodeIds: string[] }) {
  const hydrated = useHydrated();
  const { progress } = useUserData();
  if (!hydrated) return null;
  const n = learnedStations(progress, subjectId, nodeIds).size;
  if (n === 0) return null;
  return (
    <p className="mt-3 flex items-center gap-3 text-sm font-semibold text-ink">
      <span aria-hidden="true" className="block h-2 w-40 overflow-hidden rounded-full bg-card-2">
        <span className="block h-full bg-ink" style={{ width: `${(n / nodeIds.length) * 100}%` }} />
      </span>
      {t.graph.progress(n, nodeIds.length)}
    </p>
  );
}
