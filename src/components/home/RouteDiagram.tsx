import { t } from "@/i18n";
import { mainMapHref } from "@/map/links";
import { lineColor } from "@/lib/lines";

export interface DiagramLevel {
  id: string;
  code: string;
  title: string;
  topics: number;
  checkpoint: boolean;
}

type Pt = [number, number];

interface Layout {
  /** Corners of the route (viewBox 640 × 440): runs of 0°, 45° and 90°, like Beck's diagram. */
  points: Pt[];
  /** Per line: where its bullet sits (offset from the segment's middle) and on which side its name goes. */
  labels: { dx: number; dy: number; side: "right" | "left" | "below" }[];
  /** Where the (first) interchange's name goes, relative to the interchange. */
  cp: { dx: number; dy: number; anchor: "start" | "end" };
}

/** Up to four lines (the main map: 3 · 5 · 10 · 6 stations) — longer runs for longer lines. */
const FOUR: Layout = {
  points: [
    [56, 360],
    [190, 360],
    [300, 250],
    [600, 250],
    [600, 70],
  ],
  labels: [
    { dx: 0, dy: 46, side: "right" },
    { dx: -50, dy: -20, side: "left" },
    { dx: 0, dy: 44, side: "right" },
    { dx: -44, dy: 0, side: "left" },
  ],
  cp: { dx: -24, dy: -22, anchor: "end" },
};

const SIX_POINTS: Pt[] = [
  [56, 360],
  [240, 360],
  [320, 280],
  [480, 280],
  [560, 200],
  [560, 70],
  [440, 70],
];

/** Five or six lines. Names never touch a line (Birman's rule); they are placed by hand for each layout. */
const SIX_LABELS: Layout["labels"] = [
  { dx: 0, dy: 46, side: "right" },
  { dx: -44, dy: -36, side: "left" },
  { dx: 0, dy: 46, side: "right" },
  { dx: 42, dy: 26, side: "below" },
  { dx: -46, dy: 0, side: "left" },
  { dx: 0, dy: -38, side: "left" },
];

const SIX: Layout = { points: SIX_POINTS, labels: SIX_LABELS, cp: { dx: 24, dy: -20, anchor: "start" } };

const lerp = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * The home page's route, drawn from the real subject: one coloured line per level with a station
 * per topic, black-ringed interchanges at checkpoints, terminal bars at both ends. Every line is a
 * link to the main map; hovering or focusing a line fades the others.
 * On load the lines draw themselves one after another, then a train runs along the route.
 */
export function RouteDiagram({ levels }: { levels: DiagramLevel[] }) {
  const L = levels.length <= 4 ? FOUR : SIX;
  const WAYPOINTS = L.points;
  const shown = levels.slice(0, WAYPOINTS.length - 1);
  const segs = shown.map((level, i) => ({ level, i, a: WAYPOINTS[i], b: WAYPOINTS[i + 1] }));
  const last = WAYPOINTS[shown.length];
  const whole = `M${WAYPOINTS.slice(0, shown.length + 1).map((p) => p.join(" ")).join(" L")}`;
  const step = 300; // ms between lines

  return (
    <svg
      viewBox="0 0 640 440"
      className="route-svg h-auto w-full overflow-visible"
      role="group"
      aria-label={t.home.diagramLabel(shown.map((l) => l.code).join(" → "))}
    >
      {segs.map(({ level, i, a, b }) => {
        const c = lineColor(i);
        const label = L.labels[i];
        const [mx, my] = lerp(a, b, 0.5);
        const bx = mx + label.dx;
        const by = my + label.dy;
        const text =
          label.side === "right"
            ? { x: bx + 28, y: by, anchor: "start" as const }
            : label.side === "left"
              ? { x: bx - 28, y: by, anchor: "end" as const }
              : { x: bx, y: by + 40, anchor: "middle" as const };
        return (
          <a key={level.id} href={`${mainMapHref}#level-${level.id}`} className="route-line" aria-label={`${level.code} — ${level.title}`}>
            {/* wide invisible hit area */}
            <path d={`M${a.join(" ")} L${b.join(" ")}`} stroke="transparent" strokeWidth={40} fill="none" />
            <path
              d={`M${a.join(" ")} L${b.join(" ")}`}
              pathLength={1}
              className="draw-line"
              style={d(i * step)}
              stroke={c.base}
              strokeWidth={14}
              strokeLinecap="round"
              fill="none"
            />
            {Array.from({ length: level.topics }, (_, j) => {
              const [x, y] = lerp(a, b, (j + 1) / (level.topics + 1));
              // long lines get smaller stations so they never touch
              const r = Math.min(7.5, Math.hypot(b[0] - a[0], b[1] - a[1]) / (level.topics + 1) / 3.2);
              return (
                <circle
                  key={j}
                  cx={x}
                  cy={y}
                  r={r}
                  fill="var(--card)"
                  stroke={c.base}
                  strokeWidth={r > 6 ? 4.5 : 3.5}
                  className="station-in"
                  style={d(i * step + 220 + j * 70)}
                />
              );
            })}
            <g className="station-in" style={d(i * step + 160)}>
              <circle cx={bx} cy={by} r={20} fill={c.base} stroke="var(--paper)" strokeWidth={4} />
              <text x={bx} y={by} dy="0.35em" textAnchor="middle" fill={c.fg} fontSize={15} fontWeight={800} className="route-code">
                {level.code}
              </text>
              <text x={text.x} y={text.y} dy="0.35em" textAnchor={text.anchor} className="route-title fill-ink" fontSize={15} fontWeight={700}>
                {level.title}
              </text>
            </g>
          </a>
        );
      })}

      <g aria-hidden="true">
        {/* train: a paper outline under an ink pill */}
        <path d={whole} pathLength={1} className="route-train route-train-outline" stroke="var(--paper)" strokeWidth={13} strokeLinecap="round" fill="none" />
        <path d={whole} pathLength={1} className="route-train" stroke="var(--ink)" strokeWidth={8} strokeLinecap="round" fill="none" />

        {/* interchanges where one line meets the next; a checkpoint gets a bigger ring and a name */}
        {segs.slice(1).map(({ i, a }) => {
          const cp = shown[i - 1].checkpoint;
          return (
            <g key={`x-${i}`} className="station-in" style={d(i * step)}>
              <circle cx={a[0]} cy={a[1]} r={cp ? 16 : 11} fill="var(--card)" stroke="var(--ink)" strokeWidth={5} />
              {cp && <circle cx={a[0]} cy={a[1]} r={5.5} fill="var(--ink)" />}
              {cp && i === 1 && (
                <text x={a[0] + L.cp.dx} y={a[1] + L.cp.dy} textAnchor={L.cp.anchor} className="route-small fill-ink-3" fontSize={11} fontWeight={700} letterSpacing="0.12em">
                  {t.home.diagramCheckpoint.toUpperCase()}
                </text>
              )}
            </g>
          );
        })}

        {/* terminals: a bar across each end, START under the first */}
        <rect x={WAYPOINTS[0][0] - 4} y={WAYPOINTS[0][1] - 20} width={8} height={40} rx={4} className="fill-ink" />
        <text x={WAYPOINTS[0][0]} y={WAYPOINTS[0][1] + 42} textAnchor="middle" className="route-small fill-ink" fontSize={12} fontWeight={800} letterSpacing="0.14em">
          {t.map.startLabel.toUpperCase()}
        </text>
        <g className="station-in" style={d(shown.length * step)}>
          {WAYPOINTS[shown.length - 1][0] === last[0] ? (
            <rect x={last[0] - 20} y={last[1] - 4} width={40} height={8} rx={4} className="fill-ink" />
          ) : (
            <rect x={last[0] - 4} y={last[1] - 20} width={8} height={40} rx={4} className="fill-ink" />
          )}
        </g>
      </g>
    </svg>
  );
}
