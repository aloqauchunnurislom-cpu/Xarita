import type { MapView, ViewNode } from "./view.ts";

/**
 * Places the map like a metro line, for the width that is available. Pure and deterministic.
 * (Redesign 2026-11-30, user request: "chiroyli, ekranga sig'adigan" — the branching layout looked like a ladder.)
 *
 *  - The learning order IS the line: every line (level) is one track through its stations in file order.
 *    Real prerequisites stay on the station pages; the map shows the way to walk.
 *  - wide (≥ SNAKE_MIN): the track snakes across the card — a row runs left → right, turns down in a half circle,
 *    runs back right → left, … A row ends after a review, so every 5 stations + their review sit on one row.
 *    Names sit under the stations.
 *  - compact (phones): one straight vertical track, names on the right, a little air after each review.
 *  - From one line to the next the track leaves its card at the side, crosses the gap and enters the next card
 *    through the line's bullet.
 */
export interface MapLayout {
  mode: "wide" | "compact";
  width: number;
  height: number;
  /** Where the strands' gutter begins. */
  usable: number;
  /** In learning order. `labelX`/`labelWidth`: the name's box (under the station when wide, beside it when compact). */
  stations: { id: string; x: number; y: number; labelX: number; labelWidth: number; height: number; order: number }[];
  levels: { index: number; top: number; height: number; x: number; bulletY: number; /** y of the line's first station */ firstY: number }[];
  /** The track between two neighbouring stations (`levelIndex` = the line of `to`). */
  edges: { id: string; from: string; to: string; levelIndex: number; order: number; path: string }[];
  strands: { id: string; x: number; top: number; bottom: number }[];
}

export const STATION_R = 14;
/** From this width on the track snakes across the page. */
export const SNAKE_MIN = 720;

const SIZES = {
  wide: { font: 12.5, line: 16, header: 104, rowGap: 30, labelGap: 8, gutter: 52, pad: 24, levelGap: 40 },
  compact: { font: 14, line: 18, header: 96, rowGap: 14, labelGap: 10, gutter: 30, pad: 20, levelGap: 36 },
};
/** Number + name lines, plus the tag line (start / review). */
const labelExtra = (n: ViewNode) => 16 + (n.start || n.type === "review" ? 22 : 0);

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

/** A level with practice checkpoints (A1 roadmap): its rows are full, a review neither ends a row nor adds air after it. */
const continuous = (nodes: ViewNode[]) => nodes.some((n) => n.practice);

/** A level's stations cut into rows: a row ends after a review (not on a continuous level), and never holds more than `cols`. */
function rowsOf(nodes: ViewNode[], cols: number): ViewNode[][] {
  const rows: ViewNode[][] = [];
  let cur: ViewNode[] = [];
  const free = continuous(nodes);
  for (const n of nodes) {
    cur.push(n);
    if ((n.type === "review" && !free) || cur.length === cols) {
      rows.push(cur);
      cur = [];
    }
  }
  if (cur.length) rows.push(cur);
  return rows;
}

export function layoutMap(view: MapView, available: number): MapLayout {
  const width = Math.round(Math.min(available, 1240));
  const mode: MapLayout["mode"] = width >= SNAKE_MIN ? "wide" : "compact";
  const s = SIZES[mode];
  const usable = width - s.gutter;
  const stations: MapLayout["stations"] = [];
  const levels: MapLayout["levels"] = [];
  const at = new Map<string, { x: number; y: number; dir: 1 | -1; turnX: number; levelIndex: number }>();
  /** Per level: the left and right turning x and the bottom of its card. */
  const sides: { left: number; right: number; bottom: number }[] = [];
  let top = 0;
  let order = 0;

  view.levels.forEach((_, levelIndex) => {
    const nodes = view.nodes.filter((n) => n.levelIndex === levelIndex);
    // a map of one level (the level picker) keeps the other levels' indexes, colours and numbers: skip them
    if (nodes.length === 0) return;

    if (mode === "compact") {
      const x = s.pad + STATION_R;
      const labelX = x + STATION_R + s.labelGap;
      const labelWidth = usable - labelX;
      let y = top + s.header + STATION_R;
      const free = continuous(nodes);
      for (const n of nodes) {
        const h = labelExtra(n) + textLines(n.title, labelWidth, s.font) * s.line;
        at.set(n.id, { x, y, dir: 1, turnX: x, levelIndex });
        stations.push({ id: n.id, x, y, labelX, labelWidth, height: Math.max(STATION_R * 2, h), order: order++ });
        y += Math.max(STATION_R * 2, h) + s.rowGap + (n.type === "review" && !free ? 14 : 0);
      }
      const height = y - top - s.rowGap;
      levels.push({ index: levelIndex, top, height, x, bulletY: top + 40, firstY: at.get(nodes[0].id)!.y });
      sides[levelIndex] = { left: x, right: x, bottom: top + height };
      top += height + s.levelGap;
      return;
    }

    // wide: the snake
    const cols = Math.max(3, Math.min(6, Math.floor((usable - 2 * s.pad) / 150)));
    const rows = rowsOf(nodes, cols);
    // The turns run outside the edge stations' names. Label width, row height, turn radius and column step
    // depend on each other: settle them in two passes.
    let labelWidth = 170;
    let labelH = 0;
    let r = 0;
    let left = 0;
    let right = 0;
    let step = 0;
    for (let pass = 0; pass < 3; pass++) {
      labelH = Math.max(...nodes.map((n) => labelExtra(n) + textLines(n.title, labelWidth, s.font) * s.line));
      r = (STATION_R * 2 + s.labelGap + labelH + s.rowGap) / 2;
      left = s.pad + r + labelWidth / 2 + 6;
      right = usable - 10 - r - labelWidth / 2 - 6;
      step = (right - left) / (cols - 1);
      labelWidth = Math.floor(Math.min(190, step - 16));
    }
    labelH = Math.max(...nodes.map((n) => labelExtra(n) + textLines(n.title, labelWidth, s.font) * s.line));
    const pitch = STATION_R * 2 + s.labelGap + labelH + s.rowGap;
    const outer = labelWidth / 2 + 6;
    rows.forEach((row, ri) => {
      const dir: 1 | -1 = ri % 2 === 0 ? 1 : -1;
      const y = top + s.header + STATION_R + ri * pitch;
      row.forEach((n, k) => {
        const x = Math.round(dir === 1 ? left + k * step : right - k * step);
        at.set(n.id, { x, y, dir, turnX: dir === 1 ? right + outer : left - outer, levelIndex });
        stations.push({ id: n.id, x, y, labelX: Math.round(x - labelWidth / 2), labelWidth, height: labelH, order: order++ });
      });
    });
    const height = s.header + rows.length * pitch - s.rowGap + 4;
    levels.push({ index: levelIndex, top, height, x: Math.round(left), bulletY: top + 40, firstY: at.get(nodes[0].id)!.y });
    sides[levelIndex] = { left, right, bottom: top + height };
    top += height + s.levelGap;
  });

  const height = Math.max(0, top - s.levelGap);

  // the track: from every station to the next one in learning order
  const edges: MapLayout["edges"] = [];
  const seq = view.nodes;
  for (let i = 0; i + 1 < seq.length; i++) {
    const a = at.get(seq[i].id)!;
    const b = at.get(seq[i + 1].id)!;
    let path: string;
    if (a.levelIndex !== b.levelIndex) {
      // leave at the side the row was running to, cross the gap between the cards, come down through the bullet
      const side = sides[a.levelIndex];
      const exitX = a.dir === 1 ? usable - 8 : s.pad - 6;
      const gapY = side.bottom + s.levelGap / 2;
      path = mode === "compact" ? `M ${a.x} ${a.y} V ${b.y}` : orth([[a.x, a.y], [exitX, a.y], [exitX, gapY], [b.x, gapY], [b.x, b.y]], 16);
    } else if (a.y === b.y || mode === "compact") {
      path = `M ${a.x} ${a.y} ${a.y === b.y ? `H ${b.x}` : `V ${b.y}`}`;
    } else {
      // turn down to the next row in a half circle at the side the row was running to
      const rr = (b.y - a.y) / 2;
      const sweep = a.dir === 1 ? 1 : 0;
      path = `M ${a.x} ${a.y} H ${a.turnX} A ${rr} ${rr} 0 0 ${sweep} ${a.turnX} ${b.y} H ${b.x}`;
    }
    edges.push({ id: `${seq[i].id}>${seq[i + 1].id}`, from: seq[i].id, to: seq[i + 1].id, levelIndex: b.levelIndex, order: i, path });
  }

  const strands = view.strands.map((st, i) => ({
    id: st.id,
    x: width - s.gutter + 10 + i * (mode === "wide" ? 9 : 6),
    top: at.get(st.startsAt)!.y,
    bottom: ((l) => l.top + l.height - 16)(levels.find((l) => l.index === st.lastLevel) ?? levels[levels.length - 1]),
  }));

  return { mode, width, height, usable, stations, levels, edges, strands };
}

/** Straight segments through the points with rounded corners. */
function orth(points: [number, number][], radius: number): string {
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i];
    const next = points[i + 1];
    if (!next) {
      d += ` L ${x} ${y}`;
      break;
    }
    const [px, py] = points[i - 1];
    const inLen = Math.hypot(x - px, y - py);
    const outLen = Math.hypot(next[0] - x, next[1] - y);
    const c = Math.min(radius, inLen / 2, outLen / 2);
    if (c < 1) {
      d += ` L ${x} ${y}`;
      continue;
    }
    const ax = x - ((x - px) / inLen) * c;
    const ay = y - ((y - py) / inLen) * c;
    const bx = x + ((next[0] - x) / outLen) * c;
    const by = y + ((next[1] - y) / outLen) * c;
    d += ` L ${ax} ${ay} Q ${x} ${y} ${bx} ${by}`;
  }
  return d;
}
