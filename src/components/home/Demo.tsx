"use client";

import { t } from "@/i18n";
import { lineColor, softLine } from "@/lib/lines";
import { useInView } from "@/components/motion/hooks";

/**
 * Stop 2: a living demo of the product, on a 10 s loop (CSS keyframes in globals.css, `demo-*`):
 * the cursor opens a station → the topic panel slides in → "Tushuntir" is copied → "Oʻrgandim" →
 * the station fills with colour. The four steps beside it light up in sync.
 * It plays only while on screen; without motion it shows the open panel, still.
 */
export function Demo({ stations, level }: { stations: string[]; level: string }) {
  const [ref, playing] = useInView<HTMLDivElement>({ once: false, threshold: 0.35, rootMargin: "0px" });
  const c = lineColor(0);
  const [s1, s2, s3] = stations;

  return (
    <div ref={ref} data-playing={playing} className="demo grid items-center gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
      <div
        role="img"
        aria-label={t.home.demoLabel}
        className="demo-screen relative aspect-[16/11] overflow-hidden rounded-2xl border border-rule bg-card shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]"
      >
        {/* window bar */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-7 items-center gap-1.5 border-b border-rule bg-card-2 px-3">
          <span className="h-2 w-2 rounded-full bg-rule-2" />
          <span className="h-2 w-2 rounded-full bg-rule-2" />
          <span className="h-2 w-2 rounded-full bg-rule-2" />
        </div>

        {/* mini map: one line, three stations */}
        <div aria-hidden="true" className="map-grid absolute inset-x-0 bottom-0 top-7">
          <span className="absolute left-[14%] top-[25%] h-[25%] w-1.5 -translate-x-1/2" style={{ background: c.base }} />
          <span className="absolute left-[14%] top-[50%] h-[25%] w-1.5 -translate-x-1/2" style={{ background: softLine(c) }} />
          <span className="demo-seg absolute left-[14%] top-[25%] h-[25%] w-1.5 -translate-x-1/2 origin-top" style={{ background: c.base }} />
          {[s1, s2, s3].map((name, i) => (
            <span key={i} className="absolute left-[14%] flex -translate-y-1/2 items-center gap-2" style={{ top: `${25 + i * 25}%` }}>
              <span
                className={`relative block h-5 w-5 -translate-x-1/2 rounded-full border-4 ${i === 1 ? "demo-st2" : ""}`}
                style={{ borderColor: c.base, background: i === 0 ? c.base : "var(--card)" }}
              >
                {i === 1 && <span className="demo-ripple absolute -inset-2 rounded-full border-2" style={{ borderColor: c.base }} />}
              </span>
              <span className="-ml-1 max-w-[7.5rem] truncate text-[11px] font-semibold text-ink sm:text-xs">{name}</span>
            </span>
          ))}
        </div>

        {/* the topic panel */}
        <div aria-hidden="true" className="demo-panel absolute bottom-0 right-0 top-7 w-[60%] border-l border-rule bg-paper">
          <span className="absolute inset-x-0 top-0 h-1" style={{ background: c.base }} />
          <span className="absolute left-[8%] top-[9%] flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-extrabold" style={{ background: c.base, color: c.fg }}>
              {level}
            </span>
            <span className="truncate text-xs font-extrabold text-ink sm:text-sm">{s2}</span>
          </span>
          <span className="absolute left-[8%] top-[25%] h-1.5 w-[76%] rounded-full bg-card-2" />
          <span className="absolute left-[8%] top-[32%] h-1.5 w-[58%] rounded-full bg-card-2" />
          {/* prompt buttons */}
          <span className="absolute left-[8%] top-[46%] flex h-[11%] w-[40%] items-center justify-center overflow-hidden whitespace-nowrap rounded-full border border-rule-2 bg-card text-[10px] font-semibold text-ink sm:text-[11px]">
            <span className="demo-copy-a">{t.panel.promptKinds.explain.label}</span>
            <span className="demo-copy-b absolute inset-0 flex items-center justify-center bg-ok-soft text-ok">✓ {t.home.demoCopied}</span>
          </span>
          <span className="absolute left-[51%] top-[46%] flex h-[11%] w-[20%] items-center justify-center overflow-hidden whitespace-nowrap rounded-full border border-rule-2 bg-card text-[10px] font-semibold text-ink-2 sm:text-[11px]">
            {t.home.demoPractice}
          </span>
          <span className="absolute left-[74%] top-[46%] flex h-[11%] w-[18%] items-center justify-center overflow-hidden whitespace-nowrap rounded-full border border-rule-2 bg-card text-[10px] font-semibold text-ink-2 sm:text-[11px]">
            {t.home.demoCheck}
          </span>
          <span className="absolute left-[8%] top-[60%] h-1.5 w-[70%] rounded-full bg-card-2" />
          {/* mark as learned */}
          <span className="absolute left-[8%] top-[76%] flex h-[12%] w-[50%] items-center justify-center overflow-hidden rounded-full bg-ink text-[10px] font-semibold text-paper sm:text-[11px]">
            <span className="demo-mark-a">{t.home.demoMark}</span>
            <span className="demo-mark-b absolute inset-0 flex items-center justify-center bg-ok text-paper">✓ {t.home.demoDone}</span>
          </span>
        </div>

        {/* the cursor */}
        <span aria-hidden="true" className="demo-cursor absolute z-10 h-6 w-6">
          <svg viewBox="0 0 24 24" className="demo-click h-6 w-6 drop-shadow">
            <path d="M3 2l7 19 2.6-7.6L20 11z" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <ol className="space-y-2">
        {t.home.howSteps.map((s, i) => (
          <li key={s.title} className="relative rounded-xl p-4">
            <span aria-hidden="true" className={`demo-step demo-step-${i + 1} absolute inset-0 rounded-xl border border-ink bg-card`} />
            <div className="relative flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-paper text-sm font-extrabold text-ink">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold text-ink">{s.title}</h3>
                <p className="mt-0.5 text-sm text-ink-2">{s.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
