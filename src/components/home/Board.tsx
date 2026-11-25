"use client";

import { GateLink } from "@/components/user/MemberGate";
import { topicHref } from "@/content/links";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { useInView } from "@/components/motion/hooks";

export interface BoardRow {
  id: string;
  levelIndex: number;
  code: string;
  title: string;
  week: string;
}

/** One character cell of the departures board; flips in when the board comes into view. */
function Flaps({ text, start }: { text: string; start: number }) {
  let n = 0;
  return (
    <span aria-hidden="true" className="flex flex-wrap gap-x-2 gap-y-1">
      {text
        .toUpperCase()
        .split(" ")
        .map((word, w) => (
          <span key={w} className="flex gap-[2px]">
            {[...word].map((ch, i) => (
              <span key={i} className="flap" style={{ "--d": `${start + n++ * 35}ms` } as React.CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        ))}
    </span>
  );
}

/**
 * The terminal: a split-flap departures board listing the first stations of the route
 * ("next trains"), then the one call to action. Letters flip in, row after row.
 */
export function Board({ subjectId, rows, cta }: { subjectId: string; rows: BoardRow[]; cta: React.ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  return (
    <div ref={ref} data-inview={inView} className="board overflow-hidden rounded-3xl bg-[#121418] text-[#f2f1ed] ring-1 ring-white/10">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8">
        <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">{t.home.boardTitle}</h2>
        <span aria-hidden="true" className="board-clock font-mono text-sm text-[#f2b600]">
          ● {t.home.boardNow}
        </span>
      </div>
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="text-[0.7rem] uppercase tracking-[0.16em] text-white/55">
            <th scope="col" className="px-5 py-3 font-semibold sm:px-8">{t.home.boardCols.line}</th>
            <th scope="col" className="py-3 font-semibold">{t.home.boardCols.station}</th>
            <th scope="col" className="hidden py-3 pr-8 font-semibold sm:table-cell">{t.home.boardCols.platform}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const c = lineColor(r.levelIndex);
            return (
              <tr key={r.id} className="border-t border-white/10">
                <td className="px-5 py-3 sm:px-8">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold" style={{ background: c.base, color: c.fg }}>
                    {r.code}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  <GateLink href={topicHref(subjectId, r.id)} className="board-link font-mono text-sm sm:text-base">
                    <span className="sr-only">{r.title}</span>
                    <Flaps text={r.title} start={i * 260} />
                  </GateLink>
                </td>
                <td className="hidden py-3 pr-8 font-mono text-sm text-[#f2b600] sm:table-cell">{r.week}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="border-t border-white/10 px-5 py-6 sm:px-8">{cta}</div>
    </div>
  );
}
