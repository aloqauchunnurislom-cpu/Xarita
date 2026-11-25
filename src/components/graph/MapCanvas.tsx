"use client";

import "@xyflow/react/dist/base.css";
import { ReactFlow, Handle, Position, type Edge, type EdgeProps, type Node, type NodeProps } from "@xyflow/react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { t } from "@/i18n";
import { layoutMap, STATION_R, type MapLayout } from "@/map/layout";
import { nodeHref } from "@/map/links";
import type { MapView, ViewNode } from "@/map/view";

type StationData = { node: ViewNode; href: string; labelOffset: number };
type LevelData = { title: string; index: number; count: number; layout: MapLayout["levels"][number]; startsHere: boolean };
type LineData = { path: string };
type StationNode = Node<StationData, "station">;
type LevelNode = Node<LevelData, "level">;
type StrandNode = Node<{ label: string }, "strand">;
type LineEdge = Edge<LineData, "line">;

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
  const nodes = useMemo(() => (layout ? toNodes(view, layout) : []), [view, layout]);
  const edges = useMemo(() => (layout ? toEdges(layout, active) : []), [layout, active]);

  // React Flow marks its wrapper as role="application", which would switch off normal reading in screen readers.
  useEffect(() => {
    const flow = frameRef.current?.querySelector(".react-flow");
    flow?.setAttribute("role", "group");
    flow?.setAttribute("aria-label", t.graph.mapLabel);
  }, [layout === null]); // eslint-disable-line react-hooks/exhaustive-deps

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

function toNodes(view: MapView, layout: MapLayout): Node[] {
  const byId = new Map(view.nodes.map((n) => [n.id, n]));
  const levels: LevelNode[] = layout.levels.map((l) => ({
    id: `level:${l.index}`,
    type: "level",
    position: { x: 0, y: l.top },
    width: layout.width,
    height: l.height,
    zIndex: -1,
    data: {
      title: view.levels[l.index].title,
      index: l.index,
      count: view.nodes.filter((n) => n.levelIndex === l.index).length,
      layout: l,
      startsHere: view.nodes.some((n) => n.levelIndex === l.index && n.start),
    },
  }));
  const strands: StrandNode[] = layout.strands.map((s, i) => ({
    id: `strand:${s.id}`,
    type: "strand",
    position: { x: s.x - 1, y: s.top },
    width: 3,
    height: s.bottom - s.top,
    zIndex: 0,
    data: { label: String.fromCharCode(97 + i) },
  }));
  const stations: StationNode[] = layout.stations.map((s) => ({
    id: s.id,
    type: "station",
    position: { x: s.x - STATION_R, y: s.y - STATION_R },
    width: s.labelX + s.labelWidth - (s.x - STATION_R),
    height: Math.max(STATION_R * 2, s.height),
    handles: HANDLES,
    zIndex: 2,
    data: { node: byId.get(s.id)!, href: nodeHref(view.subjectId, s.id), labelOffset: s.labelX - s.x + STATION_R },
  }));
  return [...levels, ...strands, ...stations];
}

function toEdges(layout: MapLayout, active: string | null): LineEdge[] {
  // implied edges first, so they lie under the lines
  const sorted = [...layout.edges].sort((a, b) => Number(b.implied) - Number(a.implied));
  return sorted.map((e) => {
    const related = active !== null && (e.from === active || e.to === active);
    return {
      id: e.id,
      type: "line",
      source: e.from,
      target: e.to,
      zIndex: related ? 1 : 0,
      className: `${e.implied ? "graph-implied" : "graph-line"}${related ? " is-related" : ""}${active && !related ? " is-dim" : ""}`,
      style: { "--c": `var(--l${e.levelIndex % 6})` } as React.CSSProperties,
      data: { path: e.path },
    };
  });
}

// ── Drawing ──────────────────────────────────────────────────────────────────

function StationView({ id, data }: NodeProps<StationNode>) {
  const { node, href, labelOffset } = data;
  return (
    <>
      <Handle type="target" position={Position.Top} className="graph-handle" isConnectable={false} />
      <Handle type="source" position={Position.Bottom} className="graph-handle" isConnectable={false} />
      <Link href={href} data-station={id} className="pointer-events-auto relative block">
        <span aria-hidden="true" className={`absolute left-0 top-0 block h-7 w-7 border-2 border-ink bg-card ${node.type === "review" ? "" : "rounded-full"}`} />
        <span className="block bg-paper text-sm leading-[18px]" style={{ marginLeft: labelOffset }}>
          <span className="block text-xs">{node.number}</span>
          {node.title}
          {node.type === "review" && <span className="block text-xs">{t.graph.review}</span>}
          {node.start && <span className="block text-xs">{t.graph.start}</span>}
          <span className="sr-only"> {node.needs.length > 0 ? t.graph.needs(node.needs.join(", ")) : t.graph.needsNothing}</span>
        </span>
      </Link>
    </>
  );
}

function LevelView({ data }: NodeProps<LevelNode>) {
  return (
    <div className="h-full border border-rule">
      <h2 className="absolute font-bold" style={{ left: data.layout.x + 30, top: 24 }}>
        {t.graph.lineLabel(data.index + 1)}: {data.title}
      </h2>
    </div>
  );
}

function StrandView({ data }: NodeProps<StrandNode>) {
  return <div aria-hidden="true" className="h-full w-0.5 bg-rule-2" title={data.label} />;
}

function LineView({ data }: EdgeProps<LineEdge>) {
  return <path d={data!.path} fill="none" className="react-flow__edge-path" />;
}

const NODE_TYPES = { station: StationView, level: LevelView, strand: StrandView };
const EDGE_TYPES = { line: LineView };
