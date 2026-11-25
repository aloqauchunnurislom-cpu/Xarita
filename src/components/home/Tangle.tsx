"use client";

import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { useScrollProgress } from "@/components/motion/hooks";

/** Six tangled paths, one per scattered source (viewBox 640 × 300). */
const KNOTS = [
  "M20 60 C160 -20 120 260 300 140 S520 20 620 220",
  "M20 240 C140 300 200 0 330 120 S470 300 620 80",
  "M20 150 C90 40 260 280 360 200 S560 40 620 150",
  "M20 100 C200 200 100 300 260 230 S420 10 620 270",
  "M20 200 C120 120 300 40 420 110 S500 280 620 30",
  "M20 30 C260 120 60 200 220 280 S600 160 620 120",
];
const CHIP_AT: [number, number][] = [
  [110, 34],
  [480, 42],
  [170, 262],
  [500, 262],
  [300, 92],
  [390, 196],
];

/**
 * Stop 1: scattered sources are tangled paths; as the section scrolls into view they come
 * undone and one straight, coloured route draws itself (driven by `--p` from useScrollProgress).
 * Without motion the figure shows the result: the straight route over faint tangles.
 */
export function Tangle() {
  const ref = useScrollProgress<HTMLDivElement>({ start: 0.85, end: 0.35 });
  const levels = 5;
  const x0 = 40;
  const x1 = 600;
  const seg = (x1 - x0) / levels;

  return (
    <div ref={ref} className="tangle">
      <svg viewBox="0 0 640 300" role="img" aria-label={t.home.tangleFigure} className="h-auto w-full overflow-visible">
        {KNOTS.map((d, i) => (
          <path key={i} d={d} pathLength={1} className="knot" stroke={lineColor(i).base} strokeWidth={5} strokeLinecap="round" fill="none" />
        ))}
        {t.home.tangleChips.map((label, i) => {
          const [x, y] = CHIP_AT[i];
          const w = label.length * 7.4 + 26;
          return (
            <g key={label} className="chip" style={{ "--k": i } as React.CSSProperties}>
              <rect x={x - w / 2} y={y - 15} width={w} height={30} rx={15} fill="var(--card)" stroke="var(--rule-2)" />
              <text x={x} y={y} dy="0.35em" textAnchor="middle" fontSize={13} fontWeight={600} className="fill-ink-2">
                {label}
              </text>
            </g>
          );
        })}

        {/* the one route */}
        {Array.from({ length: levels }, (_, i) => (
          <path
            key={i}
            d={`M${x0 + i * seg} 150 L${x0 + (i + 1) * seg} 150`}
            pathLength={1}
            className="straight"
            style={{ "--k": i } as React.CSSProperties}
            stroke={lineColor(i).base}
            strokeWidth={14}
            strokeLinecap="round"
            fill="none"
          />
        ))}
        {Array.from({ length: levels * 2 }, (_, j) => (
          <circle key={j} cx={x0 + ((j + 0.5) * seg) / 2} cy={150} r={7} fill="var(--card)" stroke={lineColor(Math.floor(j / 2)).base} strokeWidth={4.5} className="straight-stop" />
        ))}
        <rect x={x0 - 4} y={130} width={8} height={40} rx={4} className="fill-ink straight-stop" />
        <rect x={x1 - 4} y={130} width={8} height={40} rx={4} className="fill-ink straight-stop" />
      </svg>
      <p className="tangle-solution mt-6 max-w-xl text-lg font-semibold text-ink">{t.home.tangleSolution}</p>
    </div>
  );
}
