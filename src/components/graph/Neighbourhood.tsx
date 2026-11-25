import Link from "next/link";
import { t } from "@/i18n";
import { lineColor, softLine } from "@/lib/lines";
import { nodeHref } from "@/map/links";
import { Marker } from "./Marker";

export interface Neighbour {
  id: string;
  title: string;
  number: string;
  type: "module" | "review";
  levelIndex: number;
}

interface Props {
  subjectId: string;
  /** Language of module titles. */
  lang: string;
  current: Neighbour;
  /** `implied`: another station on the list already requires it. */
  before: (Neighbour & { implied: boolean })[];
  ready: Neighbour[];
  later: (Neighbour & { missing: Neighbour[] })[];
}

/** The left column: a trunk line at its left edge, with every station on its own branch (they are parallel, not a sequence). */
const RAIL = "relative w-12 shrink-0 self-stretch";
const TRUNK_X = 10;
const MARKER_Y = 20;

/** What must come first → this station → what it opens, drawn as a piece of the map. */
export function Neighbourhood({ subjectId, lang, current, before, ready, later }: Props) {
  // reviews have Uzbek titles
  const langOf = (n: Neighbour) => (n.type === "module" ? lang : undefined);
  /** `edge`: where the trunk starts or ends in this row. */
  const rail = (n: Neighbour | null, color: Neighbour, edge: "start" | "through" | "end", dashed = false) => {
    const c = lineColor(color.levelIndex);
    const trunk = edge === "start" ? { top: MARKER_Y, bottom: 0 } : edge === "end" ? { top: 0, height: MARKER_Y } : { top: 0, bottom: 0 };
    const fill = (deg: number) => (dashed ? `repeating-linear-gradient(${deg}deg, var(--rule-2) 0 6px, transparent 6px 10px)` : softLine(c));
    return (
      <span className={RAIL} aria-hidden="true">
        <span className="absolute w-1" style={{ left: TRUNK_X - 2, background: fill(180), ...trunk }} />
        {n && (
          <>
            <span className="absolute h-1" style={{ left: TRUNK_X, width: 18, top: MARKER_Y - 2, background: fill(90) }} />
            <span className="absolute" style={{ left: 20, top: MARKER_Y - 14 }}>
              <Marker type={n.type} levelIndex={n.levelIndex} />
            </span>
          </>
        )}
      </span>
    );
  };
  const link = (n: Neighbour) => (
    <Link href={nodeHref(subjectId, n.id)} className="group block rounded-lg pb-1.5 pt-2.5 text-ink">
      <span className="tabular mr-1.5 text-xs font-semibold text-ink-3">{n.number}</span>
      <span lang={langOf(n)} className="font-semibold underline-offset-4 group-hover:underline">{n.title}</span>
    </Link>
  );
  const row = (n: Neighbour, edge: "start" | "through" | "end", dashed: boolean, note?: React.ReactNode) => (
    <li key={n.id} className="flex gap-2">
      {rail(n, n, edge, dashed)}
      <span className="min-w-0 pb-1 text-sm">
        {link(n)}
        {note}
      </span>
    </li>
  );
  const heading = (text: string, color?: Neighbour, dashed = false) => (
    <div className="flex gap-2">
      {color ? rail(null, color, "through", dashed) : <span className={RAIL} aria-hidden="true" />}
      <h3 className="pt-2.5 text-sm font-bold text-ink">{text}</h3>
    </div>
  );

  return (
    <section aria-labelledby="around-title" className="rounded-2xl border border-rule bg-card px-3 pb-4 pt-4 sm:px-4">
      <h2 id="around-title" className="px-1 text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
        {t.graph.around}
      </h2>

      {before.length > 0 ? (
        <>
          <h3 className="px-1 pb-1 pt-3 text-sm font-bold text-ink">{t.graph.prerequisites}</h3>
          <ul>
            {before.map((n, i) =>
              row(
                n,
                i === 0 ? "start" : "through",
                n.implied,
                n.implied && <span className="block pb-1 text-xs text-ink-3">{t.graph.impliedNote}</span>,
              ),
            )}
          </ul>
        </>
      ) : (
        <p className="px-1 py-2 text-sm text-ink-2">{t.graph.needsNothing}.</p>
      )}

      <p aria-current="page" className="flex items-center gap-2 rounded-xl border-2 border-ink bg-paper py-2 pr-3">
        <span className="flex w-12 shrink-0 justify-center pl-2.5">
          <Marker type={current.type} levelIndex={current.levelIndex} filled />
        </span>
        <span className="min-w-0 text-sm font-bold text-ink">
          <span className="tabular mr-1.5 text-xs">{current.number}</span>
          <span lang={langOf(current)}>{current.title}</span>
        </span>
      </p>

      {ready.length > 0 && (
        <>
          {heading(t.graph.nextReady, ready[0])}
          <ul>{ready.map((n, i) => row(n, i === ready.length - 1 && later.length === 0 ? "end" : "through", false))}</ul>
        </>
      )}
      {later.length > 0 && (
        <>
          {heading(t.graph.nextLater, later[0], true)}
          <ul>
            {later.map((n, i) =>
              row(
                n,
                i === later.length - 1 ? "end" : "through",
                true,
                <span className="flex flex-wrap items-center gap-1.5 pb-1 text-xs text-ink-3">
                  {t.graph.nextNeeds}
                  {n.missing.map((m) => (
                    <Link
                      key={m.id}
                      href={nodeHref(subjectId, m.id)}
                      title={m.title}
                      className="tabular rounded-full border border-rule-2 px-2 py-0.5 font-semibold text-ink-2 hover:border-ink hover:text-ink"
                    >
                      {m.number}
                      <span className="sr-only"> {m.title}</span>
                    </Link>
                  ))}
                </span>,
              ),
            )}
          </ul>
        </>
      )}
      {ready.length + later.length === 0 && <p className="px-1 pt-3 text-sm text-ink-2">{t.graph.end}</p>}
      {ready.length > 0 && <p className="px-1 pt-2 text-xs text-ink-3">{t.graph.nextReadyHint}</p>}
    </section>
  );
}
