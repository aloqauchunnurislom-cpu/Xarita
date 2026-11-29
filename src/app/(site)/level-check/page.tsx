import type { Metadata } from "next";
import { LevelCheck, type CheckLine } from "@/components/level/LevelCheck";
import { t } from "@/i18n";
import { mainMapHref, nodeHref } from "@/map/links";
import { getMap } from "@/map/load";

export const metadata: Metadata = { title: t.levelCheck.title, description: t.levelCheck.text };

/** Line of the main map → the profile level it starts (profile levels come from the earlier content: a1, a2, b1…). */
const PROFILE_LEVEL = ["a1", "a1", "a2", "b1"];

export default function LevelCheckPage() {
  const graph = getMap("english");
  const lines: CheckLine[] = (graph?.levels ?? []).map((l, i) => ({
    id: l.id,
    title: l.title,
    mapHref: `${mainMapHref}#level-${l.id}`,
    firstHref: l.nodeIds[0] ? nodeHref("english", l.nodeIds[0]) : null,
    profileLevel: PROFILE_LEVEL[i] ?? "b1",
  }));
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
      <LevelCheck lines={lines} finalHref={finalId ? nodeHref("english", finalId) : null} />
    </div>
  );
}
