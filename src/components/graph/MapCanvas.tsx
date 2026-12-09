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
type StationData = { node: ViewNode; href: string; labelOffset: number; markerLeft: number; delay: number; mode: Mode; lang?: string; done: boolean; next: boolean; gated: boolean };
type LevelData = { index: number; layout: MapLayout["levels"][number]; startsHere: boolean };
type HeaderData = { id: string; title: string; index: number; count: number; mode: Mode };
type StationNode = Node<StationData, "station">;
type LevelNode = Node<LevelData, "level">;
type HeaderNode = Node<HeaderData, "header">;
type StrandNode = Node<{ index: number }, "strand">;
type LineEdge = Edge<{ path: string }, "line">;
type TrainNode = Node<{ path: string; color: string; loop: boolean }, "train">;

/**
 * The map itself. React Flow only draws: panning and zooming are off, the map is laid out for the width
 * of the page (see src/map/layout.ts) and the page scrolls as usual — important on phones.
 * `children` is the plain station list: shown without JavaScript, replaced once the map is drawn.
 */
export function MapCanvas({ view, children }: { view: MapView; children: React.ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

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
  // "Keyingi bekat": the first station on the line not learned yet (only once something is learned)
  const next = gated || done.size === 0 ? null : (view.nodes.find((n) => !done.has(n.id))?.id ?? null);
  const nodes = useMemo(() => {
    if (!layout) return [];
    const train = trainNode(view, layout, gated || done.size === 0 ? null : next, done.size === view.nodes.length);
    return [...toNodes(view, layout, done, gated, next), ...(train ? [train] : [])];
  }, [view, layout, done, gated, next]);
  const edges = useMemo(() => (layout ? toEdges(layout, done) : []), [layout, done]);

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

  return (
    <div ref={frameRef} className="graph-frame">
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

/** Entrance: the line draws itself station by station, like a train passing — at most about 1.6 s. */
const drawDelay = (order: number, total: number) => Math.round((order / Math.max(1, total)) * 1600);
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function toNodes(view: MapView, layout: MapLayout, done: ReadonlySet<string>, gated: boolean, next: string | null): Node[] {
  const byId = new Map(view.nodes.map((n) => [n.id, n]));
  const total = layout.stations.length;
  const inLevel = (index: number) => view.nodes.filter((n) => n.levelIndex === index);
  const wide = layout.mode === "wide";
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
    const r = wide ? 24 : 20; // the bullet sits on the line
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
  const stations: StationNode[] = layout.stations.map((s) => {
    const left = wide ? s.labelX : s.x - STATION_R;
    const markerLeft = s.x - STATION_R - left;
    return {
      id: s.id,
      type: "station",
      position: { x: left, y: s.y - STATION_R },
      width: wide ? s.labelWidth : s.labelX + s.labelWidth - left,
      height: wide ? STATION_R * 2 + 8 + s.height : Math.max(STATION_R * 2, s.height),
      handles: [
        { type: "target" as const, position: Position.Top, x: markerLeft + STATION_R, y: STATION_R, width: 1, height: 1 },
        { type: "source" as const, position: Position.Bottom, x: markerLeft + STATION_R, y: STATION_R, width: 1, height: 1 },
      ],
      zIndex: 2,
      data: {
        node: byId.get(s.id)!,
        href: nodeHref(view.subjectId, s.id),
        markerLeft,
        labelOffset: wide ? 0 : s.labelX - left,
        delay: drawDelay(s.order, total) + 120,
        mode: layout.mode,
        lang: byId.get(s.id)!.type === "module" ? view.contentLang : undefined,
        done: done.has(s.id),
        next: s.id === next,
        gated,
      },
    };
  });
  // Reading and Tab order: each line's header, then its stations.
  return [...levels, ...strands, ...headers.flatMap((h) => [h, ...stations.filter((s) => s.data.node.levelIndex === h.data.index)])];
}

/**
 * The train: rides the last stretch of the line to "Keyingi bekat" and waits there (or to the end, when everything is
 * learned). Before anything is learned it shuttles along the first row. A node at (0, 0), so the path's coordinates
 * are the map's; it sits under the stations (zIndex 1), like a train at the platform.
 */
function trainNode(view: MapView, layout: MapLayout, next: string | null, finished: boolean): TrainNode | null {
  const idx = (id: string) => view.nodes.findIndex((n) => n.id === id);
  let from: number;
  let to: number;
  if (next) {
    to = idx(next);
    from = Math.max(0, to - 6);
  } else if (finished) {
    to = view.nodes.length - 1;
    from = Math.max(0, to - 6);
  } else {
    from = 0;
    to = Math.max(1, view.nodes.findIndex((n) => n.type === "review"));
  }
  const parts = layout.edges.filter((e) => e.order >= from && e.order < to).map((e) => e.path);
  if (parts.length === 0) return null;
  const last = view.nodes[to] ?? view.nodes[view.nodes.length - 1];
  return {
    id: "train",
    type: "train",
    position: { x: 0, y: 0 },
    width: 1,
    height: 1,
    zIndex: 1,
    selectable: false,
    data: { path: parts.join(" "), color: lineColor(last.levelIndex).base, loop: !next && !finished },
  };
}

function toEdges(layout: MapLayout, done: ReadonlySet<string>): LineEdge[] {
  const total = layout.stations.length;
  return layout.edges.map((e) => ({
    id: e.id,
    type: "line",
    source: e.from,
    target: e.to,
    zIndex: 0,
    // the part of the line already travelled is solid, the rest a little lighter
    className: `graph-line${done.has(e.from) && done.has(e.to) ? " is-travelled" : ""}`,
    style: { "--c": lineColor(e.levelIndex).base, ...delay(drawDelay(e.order, total)) } as React.CSSProperties,
    data: { path: e.path },
  }));
}

// ── Drawing ──────────────────────────────────────────────────────────────────

function StationView({ id, data }: NodeProps<StationNode>) {
  const { node, href, labelOffset, markerLeft, mode, lang } = data;
  const wide = mode === "wide";
  // wide: the name sits under the station — padding on the wrapper (a child's margin would collapse through it)
  const box = wide ? { paddingTop: STATION_R * 2 + 8 } : undefined;
  const below = wide ? {} : { marginLeft: labelOffset };
  const marker = (filled: boolean) => (
    <span
      className={`station-in absolute top-0 block rounded-full bg-card ${data.next ? "here-pulse" : ""}`}
      style={{ left: markerLeft, ...delay(data.delay) }}
    >
      <Marker type={node.type} levelIndex={node.levelIndex} filled={filled} />
    </span>
  );
  if (data.gated) {
    // the outline for guests: the station's sign only — no name, no link
    return (
      <>
        <Handle type="target" position={Position.Top} className="graph-handle" isConnectable={false} />
        <Handle type="source" position={Position.Bottom} className="graph-handle" isConnectable={false} />
        <span id={`station-${id}`} data-station={id} aria-hidden="true" className="pointer-events-auto relative block" style={box}>
          {marker(false)}
          <span
            className={`block h-3 rounded-full bg-card-2 ${wide ? "mx-auto" : ""}`}
            style={{ ...below, ...(wide ? {} : { marginTop: 8 }), width: Math.min(140, 40 + node.title.length * 2) }}
          />
        </span>
      </>
    );
  }
  return (
    <>
      <Handle type="target" position={Position.Top} className="graph-handle" isConnectable={false} />
      <Handle type="source" position={Position.Bottom} className="graph-handle" isConnectable={false} />
      <Link id={`station-${id}`} href={href} data-station={id} className="graph-station group pointer-events-auto relative block rounded-lg" style={box}>
        {marker(data.done)}
        <span
          data-label
          className={`rise block w-fit rounded-md bg-card px-1 text-ink ${wide ? "mx-auto text-center text-[0.78125rem] font-medium leading-4" : "text-sm font-semibold leading-[18px]"}`}
          style={{ ...below, ...delay(data.delay + 80) }}
        >
          <span className={`tabular flex items-center gap-1.5 text-xs font-semibold leading-4 text-ink-3 ${wide ? "justify-center" : ""}`}>
            {node.number}
            {data.next && <span className="rounded-full bg-ink px-1.5 text-[0.625rem] leading-4 text-paper">{t.graph.here}</span>}
          </span>
          <span lang={lang} className="block font-station [overflow-wrap:anywhere] underline-offset-4 group-hover:underline">{node.title}</span>
          {(node.start || node.type === "review") && (
            <span className="block pt-1">
              <span
                className={`inline-block rounded-full px-2 text-[0.65rem] font-semibold leading-[18px] ${node.start ? "bg-ink text-paper" : "border border-rule-2 leading-4 text-ink-2"}`}
              >
                {node.start ? t.graph.start : node.practice ? t.graph.practice : t.graph.review}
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
    </div>
  );
}

function HeaderView({ data }: NodeProps<HeaderNode>) {
  const { mode, index } = data;
  return (
    <div id={`level-${data.id}`} className="graph-header flex h-full items-center gap-3">
      <span className="station-in shrink-0 rounded-full">
        <LineBullet index={index} code={String(index + 1)} size={mode === "wide" ? "lg" : "md"} />
      </span>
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

/** A small metro car; `offset-path` carries it along the line, `offset-rotate: auto` turns it in the curves. */
function TrainView({ data }: NodeProps<TrainNode>) {
  return (
    <div
      aria-hidden="true"
      className={`map-ride ${data.loop ? "is-loop" : ""}`}
      style={{ offsetPath: `path("${data.path}")`, "--c": data.color } as React.CSSProperties}
    >
      <svg width="44" height="20" viewBox="0 0 44 20">
        <rect x="1" y="2" width="40" height="16" rx="5" fill="var(--ink)" />
        <path d="M33 2h3a6 6 0 0 1 6 6v4a6 6 0 0 1-6 6h-3z" fill="var(--c)" />
        <rect x="6" y="6" width="6" height="5" rx="1.5" fill="var(--paper)" />
        <rect x="15" y="6" width="6" height="5" rx="1.5" fill="var(--paper)" />
        <rect x="24" y="6" width="6" height="5" rx="1.5" fill="var(--paper)" />
        <rect x="4" y="13" width="28" height="2" rx="1" fill="var(--c)" />
        <circle cx="40" cy="10" r="1.6" fill="var(--paper)" className="map-ride-light" />
      </svg>
    </div>
  );
}

function LineView({ data, style }: EdgeProps<LineEdge>) {
  // pathLength: lets the draw-line animation work for any length
  return <path d={data!.path} fill="none" style={style} className="draw-line" pathLength={1} />;
}

const NODE_TYPES = { station: StationView, level: LevelView, header: HeaderView, strand: StrandView, train: TrainView };
const EDGE_TYPES = { line: LineView };
