import type { Metadata } from "next";
import type { CheckLine } from "@/components/level/LevelCheck";
import { LevelCheckTabs } from "@/components/level/LevelCheckTabs";
import type { PlacementStation } from "@/components/level/PlacementTest";
import { englishPlacement } from "@/content/placement/english";
import { t } from "@/i18n";
import { mainMapHref, nodeHref } from "@/map/links";
import { getMap } from "@/map/load";
import { lineProfileLevel } from "@/map/route";
import { stationNumber } from "@/map/view";

export const metadata: Metadata = { title: t.levelCheck.title, description: t.levelCheck.text };

export default function LevelCheckPage() {
  const graph = getMap("english");
  const lines: CheckLine[] = (graph?.levels ?? []).map((l, i) => ({
    id: l.id,
    title: l.title,
    mapHref: `${mainMapHref}#level-${l.id}`,
    firstHref: l.nodeIds[0] ? nodeHref("english", l.nodeIds[0]) : null,
    profileLevel: lineProfileLevel(i),
  }));
  // the stations the test's questions come from (a wrong answer links to its lesson)
  const stations: Record<string, PlacementStation> = {};
  for (const item of englishPlacement) {
    const node = graph?.nodes.get(item.station);
    if (graph && node) stations[item.station] = { href: nodeHref("english", node.id), number: stationNumber(graph, node.id), title: node.title };
  }
  const lastLevel = graph?.levels.at(-1);
  const finalId = lastLevel?.nodeIds.at(-1);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="rise max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{t.levelCheck.title}</h1>
        <p lang="en" className="mt-1 text-lg italic text-ink-3">
          {t.levelCheck.titleEn}
        </p>
        <p className="mt-4 text-ink-2">{t.levelCheck.text}</p>
      </header>
      <LevelCheckTabs items={englishPlacement} lines={lines} stations={stations} finalHref={finalId ? nodeHref("english", finalId) : null} />
    </div>
  );
}
