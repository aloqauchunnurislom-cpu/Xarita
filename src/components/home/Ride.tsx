"use client";

import { useEffect, useRef, useState } from "react";
import { lineColor } from "@/lib/lines";
import { useInView } from "@/components/motion/hooks";

export type Side = "left" | "right";

/** A vocabulary station where the line crosses the page centre (English word, transcription, Uzbek meaning). */
export interface Word {
  en: string;
  ipa: string;
  uz: string;
}

/*
 * Sections on the line pad the side the line runs on: pl-[var(--pad)] / pr-[var(--pad)] (see the home page).
 * Layout variables (set by <Ride>): --px container padding, --rail-x line position from the edge, --pad content indent.
 */

interface Pt {
  x: number;
  y: number;
  /** Scroll coordinate: which reference-line position puts the train here (monotonic along the path). */
  s: number;
}
interface Geometry {
  w: number;
  h: number;
  d: string;
  pts: Pt[];
  /** cumulative length at each point */
  len: number[];
  spans: { d: string; from: number; length: number; color: number }[];
  words: { x: number; y: number; word: Word }[];
}

const R = 18; // corner radius

/** Path through the points with rounded corners (octilinear segments, so corners are 45° or 90°). */
function roundedPath(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i - 1], v = pts[i], n = pts[i + 1];
    const a = Math.hypot(v.x - p.x, v.y - p.y), b = Math.hypot(n.x - v.x, n.y - v.y);
    const r = Math.min(R, a / 2, b / 2);
    if (!a || !b) continue;
    const x1 = v.x - ((v.x - p.x) / a) * r, y1 = v.y - ((v.y - p.y) / a) * r;
    const x2 = v.x + ((n.x - v.x) / b) * r, y2 = v.y + ((n.y - v.y) / b) * r;
    d += ` L${x1.toFixed(1)} ${y1.toFixed(1)} Q${v.x.toFixed(1)} ${v.y.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L${last.x} ${last.y}`;
}

const lengths = (pts: { x: number; y: number }[]) =>
  pts.reduce<number[]>((acc, p, i) => [...acc, i ? acc[i - 1] + Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y) : 0], []);

/**
 * The home page's main line. It snakes down the page: alongside one section on the left, across the
 * centre of the page (45° — straight — 45°, like a transit diagram) and down the next one on the right.
 * Each crossing is a small vocabulary station. The line fills with the level colours as you scroll and
 * a train rides at your scroll position, turning with the line. Sections are its stops (<Stop>).
 */
export function Ride({ children, words = [] }: { children: React.ReactNode; words?: readonly Word[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const spanRefs = useRef<(SVGPathElement | null)[]>([]);
  const trainRef = useRef<SVGGElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);

  // Measure the stops and build the path.
  useEffect(() => {
    const ride = ref.current;
    if (!ride) return;
    const measure = () => {
      const box = ride.getBoundingClientRect();
      const w = ride.offsetWidth, h = ride.offsetHeight;
      const markers = [...ride.querySelectorAll<HTMLElement>("[data-stop-marker]")];
      if (!markers.length) return;
      const stops = markers.map((m) => {
        const r = m.getBoundingClientRect();
        const section = m.closest("section");
        return {
          x: r.left + r.width / 2 - box.left,
          y: r.top + r.height / 2 - box.top,
          top: section ? section.getBoundingClientRect().top - box.top : r.top - box.top - 64,
          color: Number(m.dataset.stopMarker),
        };
      });
      const dg = w < 640 ? 28 : 44; // length of the 45° legs
      const pts: Pt[] = [{ x: stops[0].x, y: 0, s: 0 }];
      const stopIndex: number[] = [0];
      const crossings: { a: number; b: number }[] = [];
      stops.forEach((st, i) => {
        if (i > 0) {
          const prev = stops[i - 1];
          if (Math.abs(prev.x - st.x) > 1) {
            // cross at the section boundary; the crossing takes up to ±G of scroll
            const yc = st.top;
            const g = Math.max(dg, Math.min(150, (yc - prev.y) * 0.5, (st.y - yc) * 0.85));
            const dir = st.x > prev.x ? 1 : -1;
            const cross = [
              { x: prev.x, y: yc - dg },
              { x: prev.x + dir * dg, y: yc },
              { x: st.x - dir * dg, y: yc },
              { x: st.x, y: yc + dg },
            ];
            const cl = lengths(cross);
            const total = cl[cl.length - 1] || 1;
            crossings.push({ a: pts.length + 1, b: pts.length + 2 });
            cross.forEach((p, k) => pts.push({ ...p, s: yc - g + (cl[k] / total) * 2 * g }));
          }
        }
        stopIndex.push(pts.length);
        pts.push({ x: st.x, y: st.y, s: st.y });
      });
      pts.push({ x: stops[stops.length - 1].x, y: h, s: h });
      // spans: top → stop 1 in stop 1's colour, then stop i → stop i+1 in stop i's colour, last stop → end
      const len = lengths(pts);
      const bounds = [...stopIndex.slice(1), pts.length - 1];
      const spans = bounds.map((end, k) => {
        const start = k === 0 ? 0 : bounds[k - 1];
        const seg = pts.slice(start, end + 1);
        return { d: roundedPath(seg), from: len[start], length: len[end] - len[start], color: stops[Math.max(0, k - 1)]?.color ?? 0 };
      });
      spans[0].color = stops[0].color;
      setGeo({
        w,
        h,
        d: roundedPath(pts),
        pts,
        len,
        spans,
        words: crossings.slice(0, words.length).map((c, i) => ({ x: (pts[c.a].x + pts[c.b].x) / 2, y: pts[c.a].y, word: words[i] })),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ride);
    return () => ro.disconnect();
  }, [words]);

  // Scroll: fill the line up to the reference point (60% down the screen) and put the train there.
  useEffect(() => {
    const ride = ref.current;
    if (!ride || !geo) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const total = geo.len[geo.len.length - 1];
      let travelled = total;
      let at = { x: 0, y: 0, angle: 90 };
      if (!still.matches) {
        const s = window.innerHeight * 0.6 - ride.getBoundingClientRect().top;
        const { pts, len } = geo;
        let i = 1;
        while (i < pts.length - 1 && pts[i].s < s) i++;
        const a = pts[i - 1], b = pts[i];
        const f = Math.min(1, Math.max(0, (s - a.s) / Math.max(1e-6, b.s - a.s)));
        travelled = s <= 0 ? 0 : len[i - 1] + (len[i] - len[i - 1]) * f;
        at = { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, angle: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI };
      }
      geo.spans.forEach((sp, k) => {
        const el = spanRefs.current[k];
        if (!el) return;
        const shown = Math.min(sp.length, Math.max(0, travelled - sp.from));
        el.style.strokeDasharray = `${shown} ${sp.length + 10}`;
      });
      const train = trainRef.current;
      if (train) {
        train.style.display = still.matches || travelled <= 0 ? "none" : "";
        train.setAttribute("transform", `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)}) rotate(${at.angle.toFixed(1)})`);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    still.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      still.removeEventListener("change", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [geo]);

  return (
    <div
      ref={ref}
      className="ride relative mx-auto max-w-6xl px-[var(--px)] [--pad:3.25rem] [--px:1rem] [--rail-x:1.5rem] sm:[--pad:5.5rem] sm:[--px:1.5rem] sm:[--rail-x:2.5rem]"
    >
      {geo && (
        <svg aria-hidden="true" className="pointer-events-none absolute left-0 top-0 overflow-visible" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`}>
          <path d={geo.d} fill="none" stroke="var(--rule)" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          {geo.spans.map((sp, k) => (
            <path
              key={k}
              ref={(el) => {
                spanRefs.current[k] = el;
              }}
              d={sp.d}
              fill="none"
              stroke={lineColor(sp.color).base}
              strokeWidth={6}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={sp.length}
            />
          ))}
          {geo.words.map((wd) => (
            <circle key={wd.word.en} cx={wd.x} cy={wd.y} r={7} fill="var(--card)" stroke="var(--ink)" strokeWidth={3} />
          ))}
          {/* the train: a paper-outlined ink pill, pointing along the line */}
          <g ref={trainRef} style={{ display: "none" }}>
            <rect x={-19} y={-8} width={38} height={16} rx={8} fill="var(--ink)" stroke="var(--paper)" strokeWidth={3} />
            <rect x={9} y={-3} width={5} height={6} rx={2} fill="var(--paper)" />
          </g>
        </svg>
      )}
      {geo?.words.map((wd) => (
        <p
          key={wd.word.en}
          className="absolute -translate-x-1/2 whitespace-nowrap rounded-full border border-rule bg-card px-3 py-1 text-sm text-ink-2 shadow-[var(--shadow-1)]"
          style={{ left: wd.x, top: wd.y - 46 }}
        >
          <b lang="en" className="font-bold text-ink">
            {wd.word.en}
          </b>{" "}
          <span lang="en" className="text-ink-3">
            {wd.word.ipa}
          </span>{" "}
          — {wd.word.uz}
        </p>
      ))}
      {children}
    </div>
  );
}

/**
 * A stop on the main line: the station marker sits on the line (on the section's side) and lights up
 * as the section arrives. The sign is bilingual, like a metro sign: Uzbek first, English below.
 */
export function Stop({ n, color, label, en, side = "left" }: { n: number; color: number; label: string; en: string; side?: Side }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.6 });
  const c = lineColor(color);
  const right = side === "right";
  return (
    <div ref={ref} data-inview={inView} className={`stop relative flex ${right ? "justify-end text-right" : ""}`}>
      <span
        aria-hidden="true"
        data-stop-marker={color}
        className="stop-marker absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-[5px] bg-card text-sm font-extrabold"
        style={
          {
            [right ? "right" : "left"]: "calc(var(--rail-x) - var(--px) - var(--pad) - 1.25rem)",
            borderColor: c.base,
            "--c": c.base,
            "--fg": c.fg,
          } as React.CSSProperties
        }
      >
        {n}
      </span>
      <p className={`enter ${right ? "enter-right" : "enter-left"}`}>
        <span className="block text-xs font-bold uppercase tracking-[0.16em] text-ink-3">{label}</span>
        <span lang="en" className="mt-0.5 block text-sm italic text-ink-3">
          {en}
        </span>
      </p>
    </div>
  );
}
