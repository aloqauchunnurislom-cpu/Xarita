import type { MapView, ViewNode } from "./view.ts";

/**
 * Places the map like a metro scheme, for the width that is available. Pure and deterministic.
 *
 *  - Levels are stacked top to bottom; inside a level, nodes are split into chains. The longest chain is
 *    the trunk; the others run in lanes beside it, shorter ones closer (they nest, so lines rarely cross).
 *  - wide:    a row per step of the learning order, parallel nodes side by side, trunk in the middle.
 *  - compact: a row per node, trunk on the left, names on the right of all lanes (phones, tablets).
 *  - Lines only go down, sideways (in the gap between two rows) and around 45° corners.
 */
export interface MapLayout {
  mode: "wide" | "compact";
  width: number;
  height: number;
  /** Where the strands' gutter begins. */
  usable: number;
  stations: { id: string; x: number; y: number; labelX: number; labelWidth: number; height: number }[];
  /** Faint guides from a station to its name, when the name is far away (compact). */
  levels: { leaders: { x: number; y: number; width: number }[]; index: number; top: number; height: number; x: number; bulletY: number; /** y of the trunk's first station */ firstY: number }[];
  edges: { id: string; from: string; to: string; implied: boolean; levelIndex: number; path: string }[];
  strands: { id: string; x: number; top: number; bottom: number }[];
}

export const STATION_R = 14;
/** From this width on, parallel nodes fit side by side. */
export const WIDE_MIN = 1180;

const SIZES = {
  wide: { font: 12.5, line: 17, rowGap: 48, bus: 18, header: 112, corner: 12, strandPitch: 10, gutter: 58, pad: 30 },
  compact: { font: 14, line: 18, rowGap: 34, bus: 14, header: 108, corner: 7, strandPitch: 6, gutter: 34, pad: 26 },
};
const LANE_COMPACT = 17;
const LEVEL_GAP = 20;

type Lane = { offset: number; spans: [number, number][] };

/** Height of the text when wrapped at `width` (a rough average letter width; errs on the tall side). */
export function textLines(text: string, width: number, font: number): number {
  const perLine = Math.max(6, Math.floor(width / (font * 0.6)));
  let lines = 1;
  let used = 0;
  for (const word of text.split(/\s+/)) {
    if (used > 0 && used + 1 + word.length > perLine) {
      lines += 1;
      used = word.length;
    } else used += (used > 0 ? 1 : 0) + word.length;
  }
  return lines;
}

export function layoutMap(view: MapView, available: number): MapLayout {
  const mode = available >= WIDE_MIN ? "wide" : "compact";
  const s = SIZES[mode];
  const width = Math.round(mode === "wide" ? Math.min(available, 1240) : available);
  const real = view.edges.filter((e) => !e.implied);

  const at = new Map<string, { x: number; y: number; row: number }>();
  /** y of the sideways line just above / below a node's row. */
  const busAbove = new Map<string, number>();
  const busBelow = new Map<string, number>();
  /** y of the sideways line under a level's header. */
  const levelBus: number[] = [];
  /** Nodes whose line continues straight from this prerequisite. */
  const straight = new Map<string, string>();
  const stations: MapLayout["stations"] = [];
  const levels: MapLayout["levels"] = [];
  let top = 0;

  view.levels.forEach((_, levelIndex) => {
    const nodes = view.nodes.filter((n) => n.levelIndex === levelIndex);
    const ids = new Set(nodes.map((n) => n.id));
    const inside = real.filter((e) => ids.has(e.from) && ids.has(e.to));
    const preds = (id: string) => inside.filter((e) => e.to === id).map((e) => e.from);
    const succs = (id: string) => inside.filter((e) => e.from === id).map((e) => e.to);
    /** Longest way down to the level's end / up to its start. */
    const down = longest(nodes, succs);
    const up = longest(nodes, preds);

    // 1. Rows: the learning step (wide) or one row per node in a valid learning order (compact).
    const ordered = [...nodes].sort((a, b) => up.get(a.id)! - up.get(b.id)!);
    const row = new Map<string, number>();
    if (mode === "wide") for (const n of nodes) row.set(n.id, up.get(n.id)!);
    else topological(nodes, preds).forEach((n, i) => row.set(n.id, i));

    // 2. Chains: start from the node with the longest way ahead, follow the longest way down.
    const free = new Set(ids);
    const chains: string[][] = [];
    const byLength = [...ordered].sort((a, b) => down.get(b.id)! - down.get(a.id)!);
    for (const n of byLength) {
      if (!free.has(n.id)) continue;
      const chain: string[] = [];
      for (let cur: string | undefined = n.id; cur; ) {
        chain.push(cur);
        free.delete(cur);
        if (chain.length > 1) straight.set(cur, chain[chain.length - 2]);
        const open: string[] = succs(cur).filter((x) => free.has(x));
        cur = open.sort((a, b) => down.get(b)! - down.get(a)!)[0];
      }
      chains.push(chain);
    }

    // 3. Lanes: a chain needs its lane from where it branches off to where it joins again.
    const span = (chain: string[]): [number, number] => {
      const entry = preds(chain[0]).map((p) => row.get(p)!);
      const last = chain[chain.length - 1];
      const exit = succs(last).map((x) => row.get(x)!);
      return [entry.length ? Math.max(...entry) + 0.5 : -0.5, exit.length ? Math.max(...exit) - 0.5 : row.get(last)!];
    };
    const [trunk, ...sides] = chains;
    const lanes: Lane[] = [{ offset: 0, spans: [[-1, Infinity]] }];
    const laneOf = new Map<string, Lane>(trunk.map((id) => [id, lanes[0]]));
    for (const chain of sides.map((c) => ({ c, r: span(c) })).sort((a, b) => a.r[1] - a.r[0] - (b.r[1] - b.r[0]))) {
      let lane = lanes.find((l) => l.spans.every(([a, b]) => chain.r[1] < a || chain.r[0] > b));
      if (!lane) {
        const k = lanes.length; // 1, 2, 3 … → wide: −1, +1, −2, +2 …
        lane = { offset: mode === "wide" ? (k % 2 === 1 ? -(k + 1) / 2 : k / 2) : k, spans: [] };
        lanes.push(lane);
      }
      lane.spans.push(chain.r);
      for (const id of chain.c) laneOf.set(id, lane);
    }

    // 4. Coordinates.
    const right = Math.max(...lanes.map((l) => l.offset));
    const left = -Math.min(...lanes.map((l) => l.offset));
    const usable = width - s.gutter;
    const trunkX = mode === "wide" ? Math.round((s.pad + usable) / 2) : s.pad;
    const pitch =
      mode === "wide" ? Math.min(176, (trunkX - s.pad) / Math.max(left, 1), (usable - trunkX) / (right + 0.9)) : LANE_COMPACT;
    const x = (id: string) => Math.round(trunkX + laneOf.get(id)!.offset * pitch);

    const labelXOf = (id: string) => (mode === "wide" ? x(id) + STATION_R + 6 : s.pad + right * pitch + STATION_R + 10);
    /** Wide: up to the nearest lane on the right that is in use beside this row. */
    const labelEnd = (id: string) => {
      if (mode === "compact") return usable;
      const own = laneOf.get(id)!;
      const r = row.get(id)!;
      const busy = lanes.filter((l) => l.offset > own.offset && l.spans.some(([a, b]) => a <= r && b >= r));
      const next = Math.min(...busy.map((l) => trunkX + l.offset * pitch));
      return Math.min(next - STATION_R - 4, usable, x(id) + 250);
    };
    const labelWidthOf = (id: string) => Math.floor(labelEnd(id) - labelXOf(id));
    const labelHeight = (n: ViewNode) => {
      const extra = 16 + (n.start || n.type === "review" ? 22 : 0); // number line, tag line
      return extra + textLines(n.title, labelWidthOf(n.id), s.font) * s.line;
    };

    const rows = Math.max(...row.values()) + 1;
    const rowTop: number[] = [];
    let y = top + s.header;
    for (let r = 0; r < rows; r++) {
      rowTop.push(y);
      y += Math.max(STATION_R * 2, ...nodes.filter((n) => row.get(n.id) === r).map(labelHeight)) + s.rowGap;
    }
    levelBus[levelIndex] = rowTop[0] - s.bus;
    for (const n of nodes) {
      const r = row.get(n.id)!;
      const cy = rowTop[r] + STATION_R;
      at.set(n.id, { x: x(n.id), y: cy, row: r });
      busAbove.set(n.id, rowTop[r] - s.bus);
      busBelow.set(n.id, (rowTop[r + 1] ?? y) - s.bus);
      stations.push({ id: n.id, x: x(n.id), y: cy, labelX: labelXOf(n.id), labelWidth: labelWidthOf(n.id), height: labelHeight(n) });
    }
    const height = y - s.rowGap + 24 - top;
    const leaders = stations
      .filter((st) => ids.has(st.id) && st.labelX - st.x > STATION_R + 24)
      .map((st) => ({ x: st.x + STATION_R + 4, y: st.y - top, width: st.labelX - st.x - STATION_R - 10 }));
    levels.push({ leaders, index: levelIndex, top, height, x: trunkX, bulletY: top + 40, firstY: at.get(trunk[0])!.y });
    top += height + LEVEL_GAP;
  });

  const height = top - LEVEL_GAP;
  const levelOf = new Map(view.nodes.map((n) => [n.id, n.levelIndex]));

  const edges = view.edges.map((e): MapLayout["edges"][number] => {
    const a = at.get(e.from)!;
    const b = at.get(e.to)!;
    const levelIndex = levelOf.get(e.to)!;
    const base = { id: `${e.from}>${e.to}`, from: e.from, to: e.to, implied: e.implied, levelIndex };
    if (e.implied) {
      // A loose arc to the left of both ends, behind everything.
      const cx = mode === "wide" ? Math.min(a.x, b.x) - 64 : -6;
      return { ...base, path: `M ${a.x} ${a.y} C ${cx} ${a.y + 40}, ${cx} ${b.y - 40}, ${b.x} ${b.y}` };
    }
    let bus: number;
    if (levelOf.get(e.from) !== levelIndex) bus = levelBus[levelIndex]; // into a new level: branch under its header
    else if (branchesFrom(e.from, e.to)) bus = busBelow.get(e.from)!; // leaves the line early, runs in its own lane
    else bus = busAbove.get(e.to)!; // joins another line late
    return { ...base, path: linePath(a, b, bus, s.corner) };
  });

  /** The lane of `to` starts at its latest prerequisite inside the level; other prerequisites join from their own lanes. */
  function branchesFrom(from: string, to: string): boolean {
    if (straight.has(to)) return false;
    const entry = real.filter((e) => e.to === to && levelOf.get(e.from) === levelOf.get(to)).map((e) => e.from);
    return entry.sort((p, q) => at.get(q)!.row - at.get(p)!.row)[0] === from;
  }

  const strands = view.strands.map((st, i) => ({
    id: st.id,
    x: width - s.gutter + 8 + i * s.strandPitch,
    top: at.get(st.startsAt)!.y,
    bottom: levels[st.lastLevel].top + levels[st.lastLevel].height - 16,
  }));

  return { mode, width, height, usable: width - s.gutter, stations, levels, edges, strands };
}

/** Down, across at `bus`, down again, with 45° corners. */
function linePath(a: { x: number; y: number }, b: { x: number; y: number }, bus: number, corner: number): string {
  if (a.x === b.x) return `M ${a.x} ${a.y} V ${b.y}`;
  const dir = Math.sign(b.x - a.x);
  const c = Math.min(corner, Math.abs(b.x - a.x) / 2);
  return `M ${a.x} ${a.y} V ${bus - c} L ${a.x + dir * c} ${bus} H ${b.x - dir * c} L ${b.x} ${bus + c} V ${b.y}`;
}

/** Length of the longest path from each node along `step`. */
function longest(nodes: ViewNode[], step: (id: string) => string[]): Map<string, number> {
  const memo = new Map<string, number>();
  const visit = (id: string): number => {
    const known = memo.get(id);
    if (known !== undefined) return known;
    const value = Math.max(0, ...step(id).map((n) => visit(n) + 1));
    memo.set(id, value);
    return value;
  };
  for (const n of nodes) visit(n.id);
  return memo;
}

/** File order, moved only where a node is listed before its prerequisite. */
function topological(nodes: ViewNode[], preds: (id: string) => string[]): ViewNode[] {
  const placed = new Set<string>();
  const rest = [...nodes];
  const result: ViewNode[] = [];
  while (rest.length > 0) {
    const i = Math.max(0, rest.findIndex((n) => preds(n.id).every((p) => placed.has(p))));
    const [n] = rest.splice(i, 1);
    placed.add(n.id);
    result.push(n);
  }
  return result;
}
