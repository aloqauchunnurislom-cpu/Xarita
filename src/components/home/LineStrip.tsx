"use client";

import { GateLink } from "@/components/user/MemberGate";
import { useRef, useState } from "react";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { useInView } from "@/components/motion/hooks";

export interface StripLevel {
  id: string;
  code: string;
  title: string;
  summary: string;
  /** `minor` draws a small tick instead of a station; `tag` is shown under the name (e.g. "Takrorlash"). */
  topics: { id: string; title: string; href: string; minor: boolean; tag?: string; lang?: string }[];
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * Stop 3: the line diagram you see inside a metro car. Pick a level (tabs, ← → keys);
 * its line draws itself with every station named — names alternate above and below the
 * line so they never touch it; minor topics are ticks, the ends are terminal bars.
 * Every station links to its topic on the map. Phones get the same line vertically.
 */
export function LineStrip({ levels }: { levels: StripLevel[] }) {
  const [active, setActive] = useState(0);
  // the line draws itself only once it is on screen (and again on every new choice)
  const [viewRef, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const level = levels[active];
  const c = lineColor(active);

  function onKey(e: React.KeyboardEvent) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + levels.length) % levels.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={t.home.linesTabs} onKeyDown={onKey} className="flex flex-wrap gap-2">
        {levels.map((l, i) => {
          const lc = lineColor(i);
          const on = i === active;
          return (
            <button
              key={l.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`strip-tab-${l.id}`}
              aria-selected={on}
              aria-controls="strip-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 rounded-full border py-1 pl-1 pr-4 text-sm font-semibold transition-colors ${
                on ? "border-ink bg-ink text-paper" : "border-rule-2 bg-card text-ink-2 hover:border-ink hover:text-ink"
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold" style={{ background: lc.base, color: lc.fg }}>
                {l.code}
              </span>
              {l.title}
            </button>
          );
        })}
      </div>

      <div
        id="strip-panel"
        role="tabpanel"
        aria-labelledby={`strip-tab-${level.id}`}
        className="mt-6 overflow-hidden rounded-2xl border border-rule bg-card"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule px-5 py-4" style={{ borderTop: `6px solid ${c.base}` }}>
          <p className="font-bold text-ink">
            {level.code} — {level.title}
          </p>
          <p className="text-sm text-ink-3">{level.summary}</p>
        </div>

        {/* key: redraw the line for every newly chosen level */}
        <div ref={viewRef} data-inview={inView} className="strip">
        <div key={level.id} className="map-grid px-5 py-6 sm:px-10">
          {/* horizontal (sm+) */}
          <ol className="relative hidden h-44 items-center sm:flex">
            <span aria-hidden="true" className="grow-x absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full" style={{ background: c.base }} />
            <li aria-hidden="true" className="station-in relative z-10 h-10 w-2.5 shrink-0 rounded-full bg-ink" style={d(0)} />
            {level.topics.map((tp, i) => {
              const above = i % 2 === 0;
              return (
                <li key={tp.id} className="relative z-10 flex flex-1 justify-center">
                  <GateLink href={tp.href} className="group station-in relative flex flex-col items-center" style={d(200 + i * 90)}>
                    {tp.minor ? (
                      <span aria-hidden="true" className="block h-5 w-2 -translate-y-2 rounded-sm" style={{ background: c.base }} />
                    ) : (
                      <span aria-hidden="true" className="block h-6 w-6 rounded-full border-[5px] bg-card transition-transform group-hover:scale-125" style={{ borderColor: c.base }} />
                    )}
                    <span
                      lang={tp.lang}
                      className={`absolute left-1/2 w-36 -translate-x-1/2 text-center text-sm font-semibold leading-tight text-ink group-hover:underline ${above ? "bottom-9" : "top-9"}`}
                    >
                      {tp.title}
                      {tp.tag && <span className="mt-0.5 block text-[0.7rem] font-medium uppercase tracking-wider text-ink-3">{tp.tag}</span>}
                    </span>
                  </GateLink>
                </li>
              );
            })}
            <li aria-hidden="true" className="station-in relative z-10 h-10 w-2.5 shrink-0 rounded-full bg-ink" style={d(200 + level.topics.length * 90)} />
          </ol>

          {/* vertical (phones) */}
          <ol className="relative sm:hidden">
            <span aria-hidden="true" className="absolute bottom-3 left-3 top-3 w-2 -translate-x-1/2 rounded-full" style={{ background: c.base }} />
            {level.topics.map((tp, i) => (
              <li key={tp.id} className="relative">
                <GateLink href={tp.href} className="station-in flex items-center gap-4 py-3" style={d(100 + i * 80)}>
                  <span aria-hidden="true" className="relative z-10 flex w-6 shrink-0 justify-center">
                    {tp.minor ? (
                      <span className="block h-2 w-5 translate-x-2 rounded-sm" style={{ background: c.base }} />
                    ) : (
                      <span className="block h-6 w-6 rounded-full border-[5px] bg-card" style={{ borderColor: c.base }} />
                    )}
                  </span>
                  <span className="font-semibold text-ink">
                    {tp.title}
                    {tp.tag && <span className="ml-2 text-[0.7rem] font-medium uppercase tracking-wider text-ink-3">{tp.tag}</span>}
                  </span>
                </GateLink>
              </li>
            ))}
          </ol>
        </div>
        </div>
      </div>
    </div>
  );
}
