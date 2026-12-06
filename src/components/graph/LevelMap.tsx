"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { useHydrated, useUserData } from "@/lib/user-store";
import { learnedStations } from "@/map/progress";
import type { MapView } from "@/map/view";
import { MapCanvas } from "./MapCanvas";

/**
 * The map by level (user request 2026-12-05: on phones the whole map was far too long). First only the CEFR levels
 * are shown (A1 … C1); choosing one draws that level's lines alone. The choice lives in the URL (?daraja=a2), so
 * Back and shared links keep it; #level-… / #station-… links open the level they point into.
 * A map whose lines are not CEFR levels (Linux, 2026-12-05) offers its lines instead: 1, 2, … with their titles.
 */

const CEFR = ["A1", "A2", "B1", "B2", "C1"] as const;
const PARAM = "daraja";

interface Group {
  /** shown in the badge and kept in the URL (lower case) */
  code: string;
  /** the line's title, when the groups are lines */
  name?: string;
  lines: number[];
  nodeIds: string[];
}

const cefrOf = (title: string): string | null => CEFR.find((c) => new RegExp(`\\b${c}\\b`, "i").test(title)) ?? null;

/** Only the lines of `group`: indexes, colours and station numbers stay those of the whole map. */
function viewOf(view: MapView, lines: number[]): MapView {
  const keep = new Set(lines);
  const nodes = view.nodes.filter((n) => keep.has(n.levelIndex));
  const ids = new Set(nodes.map((n) => n.id));
  const first = Math.min(...lines);
  const last = Math.max(...lines);
  const strands = view.strands.flatMap((s) => {
    const start = view.nodes.find((n) => n.id === s.startsAt);
    if (!start || start.levelIndex > last || s.lastLevel < first) return [];
    const startsAt = ids.has(s.startsAt) ? s.startsAt : nodes[0].id;
    return [{ ...s, startsAt, lastLevel: Math.min(s.lastLevel, last) }];
  });
  return { ...view, nodes, edges: view.edges.filter((e) => ids.has(e.from) && ids.has(e.to)), strands };
}

export function LevelMap({ view, children }: { view: MapView; children: React.ReactNode }) {
  // CEFR level → the map's lines (A1 has two); a map without CEFR levels: one group per line
  const byCefr = useMemo(() => view.levels.some((l) => cefrOf(l.title)), [view]);
  const groups = useMemo((): Group[] => {
    const idsOf = (lines: number[]) => view.nodes.filter((n) => lines.includes(n.levelIndex)).map((n) => n.id);
    if (!byCefr) return view.levels.map((l, i) => ({ code: String(i + 1), name: l.title, lines: [i], nodeIds: idsOf([i]) }));
    return CEFR.map((code) => {
      const lines = view.levels.flatMap((l, i) => (cefrOf(l.title) === code ? [i] : []));
      return { code, name: t.graph.cefrNames[code], lines, nodeIds: idsOf(lines) };
    });
  }, [view, byCefr]);
  const [chosen, setChosen] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  /** opening a level added a history entry: closing goes back over it, so the browser's Back closes the map too */
  const pushed = useRef(false);

  // the browser's Back / Forward: follow ?daraja= (2026-12-06: Back used to leave the map open)
  useEffect(() => {
    const onPop = () => {
      const code = new URL(window.location.href).searchParams.get(PARAM);
      const g = groups.find((x) => x.code.toLowerCase() === code && x.lines.length);
      pushed.current = false;
      setChosen(g ? g.code : null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [groups]);

  // from the URL: ?daraja=… or a link into a line / station
  useEffect(() => {
    const url = new URL(window.location.href);
    const fromParam = groups.find((g) => g.code.toLowerCase() === url.searchParams.get(PARAM))?.code;
    const hash = decodeURIComponent(url.hash.slice(1));
    let fromHash: string | undefined;
    if (hash.startsWith("level-")) {
      const i = view.levels.findIndex((l) => l.id === hash.slice(6));
      fromHash = groups.find((g) => g.lines.includes(i))?.code;
    } else if (hash.startsWith("station-")) {
      fromHash = groups.find((g) => g.nodeIds.includes(hash.slice(8)))?.code;
    }
    const pick = fromHash ?? fromParam;
    if (pick && groups.find((g) => g.code === pick)?.lines.length) setChosen(pick);
  }, [view, groups]);

  const { progress, profile } = useUserData();
  const hydrated = useHydrated();
  const done = useMemo(
    () => (hydrated && profile ? learnedStations(progress, view.subjectId, view.nodes.map((n) => n.id)) : null),
    [hydrated, profile, progress, view],
  );

  // a card opens its level's map; the open one's card folds it again, leaving only the level names (2026-12-06)
  function close() {
    setChosen(null);
    // back to the level names at the top of the picker
    requestAnimationFrame(() => navRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete(PARAM);
    url.hash = "";
    window.history.replaceState(window.history.state, "", url);
  }

  function choose(code: string) {
    if (code === chosen) return close();
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, code.toLowerCase());
    url.hash = "";
    // the first level opened gets its own history entry (Back closes it); switching levels replaces it
    if (chosen === null) {
      window.history.pushState(window.history.state, "", url);
      pushed.current = true;
    } else window.history.replaceState(window.history.state, "", url);
    setChosen(code);
    // the map opens below the buttons: bring its top into view
    requestAnimationFrame(() => mapRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  }

  const group = groups.find((g) => g.code === chosen);
  const shown = useMemo(() => (group && group.lines.length ? viewOf(view, group.lines) : null), [view, group]);

  return (
    <div className="flex flex-col gap-6">
      <nav ref={navRef} aria-label={byCefr ? t.graph.levelPick : t.graph.linePick} className="scroll-mt-20">
        <h2 className="text-xl font-extrabold text-ink sm:text-2xl">{byCefr ? t.graph.levelPick : t.graph.linePick}</h2>
        <p className="mt-1 text-sm text-ink-3">{byCefr ? t.graph.levelPickHint : t.graph.linePickHint}</p>
        <ul className={`mt-4 grid gap-3 ${byCefr ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
          {groups.map((g) => {
            const ready = g.lines.length > 0;
            const colour = ready ? lineColor(g.lines[0]) : null;
            const learned = done ? g.nodeIds.filter((id) => done.has(id)).length : null;
            const active = g.code === chosen;
            return (
              <li key={g.code}>
                <button
                  type="button"
                  disabled={!ready}
                  aria-pressed={ready ? active : undefined}
                  onClick={() => choose(g.code)}
                  className={`flex h-full w-full items-center gap-3 rounded-2xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-60 sm:p-4 ${active ? "border-ink bg-card-2" : "border-rule bg-card hover:border-ink"}`}
                >
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-base font-extrabold"
                    style={colour ? { background: colour.base, color: colour.fg } : { border: "2px dashed var(--rule-2)", color: "var(--ink-3)" }}
                  >
                    {g.code}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-ink">{g.name ?? g.code}</span>
                    <span className="block text-xs text-ink-3">
                      {!ready ? t.graph.levelSoon : learned !== null ? t.graph.levelDone(learned, g.nodeIds.length) : t.graph.levelStations(g.nodeIds.length)}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div ref={mapRef} id="level-map" className="scroll-mt-20">
        {shown ? (
          <>
            <button
              type="button"
              onClick={close}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-rule-2 bg-card px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              <span aria-hidden="true">←</span> {byCefr ? t.graph.levelBack : t.graph.lineBack}
            </button>
            <MapCanvas key={chosen} view={shown}>
              {children}
            </MapCanvas>
          </>
        ) : (
          // no level chosen yet: nothing drawn; without JavaScript the plain list still lists every station
          <noscript>{children}</noscript>
        )}
      </div>
    </div>
  );
}
