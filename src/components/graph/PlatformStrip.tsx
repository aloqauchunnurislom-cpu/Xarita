import Link from "next/link";
import { t } from "@/i18n";

export interface PlatformStop {
  href: string;
  title: string;
  number: string;
  /** Language of the title (module titles are English; reviews are Uzbek). */
  lang?: string;
}

interface Props {
  prev?: PlatformStop;
  current: Omit<PlatformStop, "href">;
  next?: PlatformStop;
  /** Text colour on the line colour (the strip is drawn inside the station sign). */
  fg: string;
}

/**
 * The strip on a metro platform sign: previous station ← this one → next, in learning order (file order, the same
 * track the map draws). Drawn in the sign's text colour; on phones the names stack under their dots.
 */
export function PlatformStrip({ prev, current, next, fg }: Props) {
  const stop = (s: PlatformStop | undefined, side: "prev" | "next") =>
    s ? (
      <Link
        href={s.href}
        rel={side}
        className={`group flex min-w-0 flex-col gap-2 rounded-lg ${side === "next" ? "items-end text-right" : "items-start"}`}
      >
        <span aria-hidden="true" className="block h-3.5 w-3.5 rounded-full border-[3px]" style={{ borderColor: fg }} />
        <span className="min-w-0 text-xs leading-snug sm:text-sm">
          <span className="block font-semibold opacity-85">
            {side === "prev" ? `← ${t.graph.platformPrev}` : `${t.graph.platformNext} →`}
          </span>
          <span className="tabular mr-1 opacity-85">{s.number}</span>
          <span lang={s.lang} className="font-semibold underline-offset-4 group-hover:underline">
            {s.title}
          </span>
        </span>
      </Link>
    ) : (
      <span className={`flex flex-col gap-2 text-xs opacity-85 sm:text-sm ${side === "next" ? "items-end text-right" : ""}`}>
        <span aria-hidden="true" className="block h-3.5 w-3.5" />
        {side === "prev" ? t.graph.platformFirst : t.graph.platformLast}
      </span>
    );

  return (
    <nav aria-label={t.graph.platformLabel} className="relative mt-6 grid grid-cols-[1fr_auto_1fr] items-start gap-3 sm:gap-6">
      {/* the track behind the three stops, at the dots' height */}
      {/* the track behind the stops, at the dots' height; at a line's end it starts / stops at this station */}
      <span
        aria-hidden="true"
        className="absolute top-[5px] h-1 rounded-full opacity-60"
        style={{ background: fg, left: prev ? 6 : "50%", right: next ? 6 : "50%" }}
      />
      <span className="relative">{stop(prev, "prev")}</span>
      <span aria-current="step" className="relative flex max-w-[9rem] flex-col items-center gap-2 text-center sm:max-w-[14rem]">
        <span aria-hidden="true" className="-mt-1 block h-[1.4rem] w-[1.4rem] rounded-full border-4" style={{ borderColor: fg, background: fg }} />
        <span className="text-xs font-bold leading-snug sm:text-sm">
          {t.graph.platformHere}
          <span className="sr-only">
            : {current.number} <span lang={current.lang}>{current.title}</span>
          </span>
        </span>
      </span>
      <span className="relative">{stop(next, "next")}</span>
    </nav>
  );
}
