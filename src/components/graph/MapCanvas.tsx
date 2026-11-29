"use client";

import "@xyflow/react/dist/base.css";
import { ReactFlow, Handle, Position, type Edge, type EdgeProps, type Node, type NodeProps } from "@xyflow/react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { LineBullet } from "@/components/ui/LineBullet";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { strandStyle } from "@/lib/strands";
import { layoutMap, STATION_R, type MapLayout } from "@/map/layout";
import { nodeHref } from "@/map/links";
import type { MapView, ViewNode } from "@/map/view";
import { useHydrated, useUserData } from "@/lib/user-store";
import { learnedStations } from "@/map/progress";
import { Marker } from "./Marker";

type Mode = MapLayout["mode"];
type StationData = { node: ViewNode; href: string; labelOffset: number; delay: number; mode: Mode; lang?: string; done: boolean; gated: boolean };
type LevelData = { index: number; layout: MapLayout["levels"][number]; startsHere: boolean };
type HeaderData = { id: string; title: string; index: number; count: number; mode: Mode };
type StationNode = Node<StationData, "station">;
type LevelNode = Node<LevelData, "level">;
type HeaderNode = Node<HeaderData, "header">;
type StrandNode = Node<{ index: number }, "strand">;
type LineEdge = Edge<{ path: string; implied: boolean }, "line">;

const HANDLES = [
  { type: "target" as const, position: Position.Top, x: STATION_R, y: STATION_R, width: 1, height: 1 },
  { type: "source" as const, position: Position.Bottom, x: STATION_R, y: STATION_R, width: 1, height: 1 },
];

/**
 * The map itself. React Flow only draws: panning and zooming are off, the map is laid out for the width
 * of the page (see src/map/layout.ts) and the page scrolls as usual — important on phones.
 * `children` is the plain station list: shown without JavaScript, replaced once the map is drawn.
 */
export function MapCanvas({ view, children }: { view: MapView; children: React.ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  /** The station under the pointer or with keyboard focus. */
  const [active, setActive] = useState<string | null>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current!;
    const measure = () => setWidth(Math.floor(frame.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const layout = useMemo(() => (width > 0 ? layoutMap(view, width) : null), [view, width]);
  const { progress, profile } = useUserData();
  const hydrated = useHydrated();
  // guests see the outline only: no station names, no station pages (user decision 2026-11-29)
  const gated = !hydrated || !profile;
  const done = useMemo(
    () => (hydrated ? learnedStations(progress, view.subjectId, view.nodes.map((n) => n.id)) : new Set<string>()),
    [hydrated, progress, view],
  );
  const nodes = useMemo(() => (layout ? toNodes(view, layout, done, gated) : []), [view, layout, done, gated]);
  const edges = useMemo(() => (layout ? toEdges(layout, active) : []), [layout, active]);

  const drawn = layout !== null;

  // React Flow marks its wrapper as role="application", which would switch off normal reading in screen readers.
  useEffect(() => {
    const flow = frameRef.current?.querySelector(".react-flow");
    flow?.setAttribute("role", "group");
    flow?.setAttribute("aria-label", t.graph.mapLabel);
  }, [drawn]);

  // Links to a station or a line (#station-…, #level-…) arrive before the map exists: scroll once it is drawn.
  useEffect(() => {
    if (!drawn || !/^#(station|level)-/.test(window.location.hash)) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: id.startsWith("station") ? "center" : "start" }), 60);
    return () => clearTimeout(timer);
  }, [drawn]);

  const stationOf = (e: React.SyntheticEvent) => (e.target as HTMLElement).closest<HTMLElement>("[data-station]")?.dataset.station ?? null;

  return (
    <div
      ref={frameRef}
      className="graph-frame"
      onPointerOver={(e) => e.pointerType === "mouse" && setActive(stationOf(e))}
      onPointerLeave={() => setActive(null)}
      onFocus={(e) => setActive(stationOf(e))}
      onBlur={() => setActive(null)}
    >
      {layout ? (
        <div className="mx-auto" style={{ width: layout.width, height: layout.height }} data-mode={layout.mode}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={NODE_TYPES}
            edgeTypes={EDGE_TYPES}
            nodesDraggable={false}
            nodesConnectable={false}
            nodesFocusable={false}
            edgesFocusable={false}
            elementsSelectable={false}
            panOnDrag={false}
            panOnScroll={false}
            zoomOnScroll={false}
            zoomOnPinch={false}
            zoomOnDoubleClick={false}
            preventScrolling={false}
            disableKeyboardA11y
            autoPanOnNodeFocus={false}
            attributionPosition="bottom-left"
            minZoom={1}
            maxZoom={1}
          />
        </div>
      ) : (
        <div className="graph-fallback">{children}</div>
      )}
    </div>
  );
}

// ── From layout to React Flow ────────────────────────────────────────────────

/** Entrance order: the map is drawn from top to bottom within about a second. */
const drawDelay = (y: number, layout: MapLayout) => Math.round((y / layout.height) * 1100);
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function toNodes(view: MapView, layout: MapLayout, done: ReadonlySet<string>, gated: boolean): Node[] {
  const byId = new Map(view.nodes.map((n) => [n.id, n]));
  const inLevel = (index: number) => view.nodes.filter((n) => n.levelIndex === index);
  const levels: LevelNode[] = layout.levels.map((l) => ({
    id: `region:${l.index}`,
    type: "level",
    position: { x: 0, y: l.top },
    width: layout.width,
    height: l.height,
    zIndex: -1,
    data: { index: l.index, layout: l, startsHere: inLevel(l.index).some((n) => n.start) },
  }));
  const headers: HeaderNode[] = layout.levels.map((l) => {
    const r = layout.mode === "wide" ? 24 : 20; // the bullet sits on the trunk line
    return {
      id: `header:${l.index}`,
      type: "header",
      position: { x: l.x - r, y: l.bulletY - 24 },
      width: Math.min(layout.usable - (l.x - r) - 4, 480),
      height: 48,
      zIndex: 2,
      data: { id: view.levels[l.index].id, title: view.levels[l.index].title, index: l.index, count: inLevel(l.index).length, mode: layout.mode },
    };
  });
  const strands: StrandNode[] = layout.strands.map((s, i) => ({
    id: `strand:${s.id}`,
    type: "strand",
    position: { x: s.x - 1, y: s.top },
    width: 3,
    height: s.bottom - s.top,
    zIndex: 0,
    data: { index: i },
  }));
  const stations: StationNode[] = layout.stations.map((s) => ({
    id: s.id,
    type: "station",
    position: { x: s.x - STATION_R, y: s.y - STATION_R },
    width: s.labelX + s.labelWidth - (s.x - STATION_R),
    height: Math.max(STATION_R * 2, s.height),
    handles: HANDLES,
    zIndex: 2,
    data: {
      node: byId.get(s.id)!,
      href: nodeHref(view.subjectId, s.id),
      labelOffset: s.labelX - s.x + STATION_R,
      delay: drawDelay(s.y, layout) + 150,
      mode: layout.mode,
      lang: byId.get(s.id)!.type === "module" ? view.contentLang : undefined,
      done: done.has(s.id),
      gated,
    },
  }));
  // Reading and Tab order: each line's header, then its stations.
  return [...levels, ...strands, ...headers.flatMap((h) => [h, ...stations.filter((s) => s.data.node.levelIndex === h.data.index)])];
}

function toEdges(layout: MapLayout, active: string | null): LineEdge[] {
  const yOf = new Map(layout.stations.map((s) => [s.id, s.y]));
  // implied edges first, so they lie under the lines
  const sorted = [...layout.edges].sort((a, b) => Number(b.implied) - Number(a.implied));
  // the whole way to the active station (every prerequisite, however far back) plus what it opens next
  const path = new Set<string>();
  if (active) {
    const stack = [active];
    while (stack.length) {
      const id = stack.pop()!;
      if (path.has(id)) continue;
      path.add(id);
      for (const e of layout.edges) if (e.to === id) stack.push(e.from);
    }
  }
  return sorted.map((e) => {
    const related = active !== null && ((path.has(e.from) && path.has(e.to)) || e.from === active);
    return {
      id: e.id,
      type: "line",
      source: e.from,
      target: e.to,
      zIndex: related ? 1 : 0,
      className: `${e.implied ? "graph-implied" : "graph-line"}${related ? " is-related" : ""}${active && !related ? " is-dim" : ""}`,
      style: { "--c": lineColor(e.levelIndex).base, ...delay(drawDelay(yOf.get(e.from)!, layout)) } as React.CSSProperties,
      data: { path: e.path, implied: e.implied },
    };
  });
}

// ── Drawing ──────────────────────────────────────────────────────────────────

function StationView({ id, data }: NodeProps<StationNode>) {
  const { node, href, labelOffset, mode, lang } = data;
  if (data.gated) {
    // the outline for guests: the station's sign only — no name, no link
    return (
      <>
        <Handle type="target" position={Position.Top} className="graph-handle" isConnectable={false} />
        <Handle type="source" position={Position.Bottom} className="graph-handle" isConnectable={false} />
        <span id={`station-${id}`} data-station={id} aria-hidden="true" className="pointer-events-auto relative block">
          <span className="station-in absolute left-0 top-0 block rounded-full bg-card" style={delay(data.delay)}>
            <Marker type={node.type} levelIndex={node.levelIndex} />
          </span>
          <span className="block h-3 rounded-full bg-card-2" style={{ marginLeft: labelOffset, width: Math.min(140, 40 + node.title.length * 2), marginTop: 8 }} />
        </span>
      </>
    );
  }
  return (
    <>
      <Handle type="target" position={Position.Top} className="graph-handle" isConnectable={false} />
      <Handle type="source" position={Position.Bottom} className="graph-handle" isConnectable={false} />
      <Link id={`station-${id}`} href={href} data-station={id} className="graph-station group pointer-events-auto relative block rounded-lg">
        <span className={`station-in absolute left-0 top-0 block rounded-full bg-card ${node.start ? "here-pulse" : ""}`} style={delay(data.delay)}>
          <Marker type={node.type} levelIndex={node.levelIndex} filled={data.done} />
        </span>
        <span
          data-label
          className={`block w-fit rounded-md bg-card pr-1 text-ink ${mode === "wide" ? "text-[0.78125rem] font-medium leading-[17px]" : "text-sm font-semibold leading-[18px]"}`}
          style={{ marginLeft: labelOffset }}
        >
          <span className="tabular block text-xs font-semibold leading-4 text-ink-3">{node.number}</span>
          <span lang={lang} className="block font-station [overflow-wrap:anywhere] underline-offset-4 group-hover:underline">{node.title}</span>
          {(node.start || node.type === "review") && (
            <span className="block pt-1">
              <span
                className={`inline-block rounded-full px-2 text-[0.65rem] font-semibold leading-[18px] ${node.start ? "bg-ink text-paper" : "border border-rule-2 leading-4 text-ink-2"}`}
              >
                {node.start ? t.graph.start : t.graph.review}
              </span>
            </span>
          )}
          {data.done && <span className="sr-only"> ({t.graph.learned})</span>}
          <span className="sr-only"> {node.needs.length > 0 ? t.graph.needs(node.needs.join(", ")) : t.graph.needsNothing}</span>
        </span>
      </Link>
    </>
  );
}

/** A level's card, behind everything. */
function LevelView({ data }: NodeProps<LevelNode>) {
  const { layout: l, index, startsHere } = data;
  return (
    <div aria-hidden="true" className="h-full rounded-2xl border border-rule bg-card">
      {startsHere && (
        // the line begins at its sign
        <span className="absolute w-1.5" style={{ left: l.x - 3, top: l.bulletY - l.top, height: l.firstY - l.bulletY, background: lineColor(index).base }} />
      )}
      {l.leaders.map((g) => (
        <span key={g.y} className="absolute border-t border-dotted border-rule-2" style={{ left: g.x, top: g.y, width: g.width }} />
      ))}
    </div>
  );
}

function HeaderView({ data }: NodeProps<HeaderNode>) {
  const { mode, index } = data;
  return (
    <div id={`level-${data.id}`} className="graph-header flex h-full items-center gap-3">
      <LineBullet index={index} code={String(index + 1)} size={mode === "wide" ? "lg" : "md"} />
      <div className="min-w-0 rounded-md bg-card pr-2">
        <p className={`text-[0.7rem] font-semibold uppercase leading-4 text-ink-3 ${mode === "wide" ? "tracking-[0.14em]" : "tracking-wide"}`}>
          {t.graph.lineLabel(index + 1)} · {t.graph.stations(data.count)}
        </p>
        <h2 className="text-lg font-extrabold leading-6 tracking-tight text-ink sm:text-xl">{data.title}</h2>
      </div>
    </div>
  );
}

function StrandView({ data }: NodeProps<StrandNode>) {
  const s = strandStyle(data.index);
  return (
    <div aria-hidden="true" className="relative h-full" style={{ background: s.lineY }}>
      {/* letters step down, so neighbours do not cover each other */}
      <span
        className="absolute left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full text-[0.625rem] font-bold leading-none text-paper"
        style={{ background: s.color, top: data.index * 20 }}
      >
        {s.letter}
      </span>
    </div>
  );
}

function LineView({ data, style }: EdgeProps<LineEdge>) {
  // pathLength: lets the draw-line animation work for any length (dashed lines don't draw themselves)
  return <path d={data!.path} fill="none" style={style} className={data!.implied ? undefined : "draw-line"} pathLength={data!.implied ? undefined : 1} />;
}

const NODE_TYPES = { station: StationView, level: LevelView, header: HeaderView, strand: StrandView };
const EDGE_TYPES = { line: LineView };
