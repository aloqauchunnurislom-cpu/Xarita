"use client";

import { useState } from "react";
import type { PlacementItem } from "@/content/placement/english";
import { t } from "@/i18n";
import { LevelCheck, type CheckLine } from "./LevelCheck";
import { PlacementTest, type PlacementStation } from "./PlacementTest";

type Mode = "test" | "self";

/** «Darajani aniqlash»: the placement test (the default, it measures) or the one-minute self-assessment. */
export function LevelCheckTabs({ items, lines, stations, finalHref }: { items: PlacementItem[]; lines: CheckLine[]; stations: Record<string, PlacementStation>; finalHref: string | null }) {
  const [mode, setMode] = useState<Mode>("test");
  const L = t.levelCheck;
  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={L.modesLabel}>
        {(["test", "self"] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${mode === m ? "border-ink bg-ink text-paper" : "border-rule-2 text-ink hover:border-ink"}`}
          >
            {L.modes[m]}
          </button>
        ))}
      </div>
      {mode === "test" ? <PlacementTest items={items} lines={lines} stations={stations} finalHref={finalHref} /> : <LevelCheck lines={lines} finalHref={finalHref} />}
    </div>
  );
}
