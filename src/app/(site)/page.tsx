import Link from "next/link";
import { getSubject, routeTopics } from "@/content";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { AiCards } from "@/components/home/AiCards";
import { Board } from "@/components/home/Board";
import { Demo } from "@/components/home/Demo";
import { LineStrip } from "@/components/home/LineStrip";
import { ResumeCard } from "@/components/home/ResumeCard";
import { Ride, Stop } from "@/components/home/Ride";
import { RouteDiagram } from "@/components/home/RouteDiagram";
import { Tangle } from "@/components/home/Tangle";
import { Ticker } from "@/components/home/Ticker";
import { mainMapHref, nodeHref } from "@/map/links";
import { getMap } from "@/map/load";
import { mapRoute } from "@/map/route";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const h2 = "mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl";
const lead = "mt-3 max-w-2xl text-lg leading-relaxed text-ink-2";
/** Sections whose line runs on the right: headings sit by the line (wide screens). */
const alignR = "md:text-right";
/** A section pads the side its line runs on (the line is drawn by <Ride>). */
const legClass = (side: "left" | "right") => (side === "left" ? "pl-[var(--pad)]" : "pr-[var(--pad)]");
const leadR = "md:ml-auto md:text-right";

/** The first sentence-ish of a prompt, for the AI cards. */
function excerpt(text: string, max = 150) {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length <= max ? flat : `${flat.slice(0, flat.lastIndexOf(" ", max))}…`;
}

/**
 * Home (design plan 3): one train journey. Hero with the route diagram; then a main line runs
 * down the page and every section is one of its stops — the problem, how it works (live demo),
 * the lines (car diagram), AI at every station — ending at the terminal's departures board.
 */
export default function HomePage() {
  const english = getSubject("english");
  if (!english) return null;
  // the hero tells the truth about the MAIN map (data/xarita_topics.json), not the earlier sample content
  const graph = getMap("english");
  if (!graph) return null;
  const ticket = mapRoute("english");
  const nodes = [...graph.nodes.values()];
  const reviews = nodes.filter((n) => n.type === "review").length;
  const heroStats: [number, string][] = [
    [graph.levels.length, t.stats.lines],
    [nodes.length - reviews, t.stats.modules],
    [reviews, t.stats.reviews],
    [graph.topics.size, t.stats.topics],
  ];
  const route = routeTopics(english);
  const first = route[0]?.topic;
  const words = t.home.title.split(" ");

  return (
    <>
      {/* Hero */}
      <section className="relative -mt-16 overflow-hidden pt-16">
        <div aria-hidden="true" className="hero-grid map-grid absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pt-16">
          <div>
            <p className="rise text-sm font-semibold uppercase tracking-[0.14em] text-ink-3">{t.home.eyebrow}</p>
            <h1 className="mt-3 text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl">
              {words.map((w, i) => (
                <span key={i}>
                  <span className="word-mask">
                    <span style={delay(80 + i * 70)}>{w}</span>
                  </span>{" "}
                </span>
              ))}
            </h1>
            <p lang="en" className="rise mt-3 text-xl italic text-ink-3 sm:text-2xl" style={delay(380)}>
              {t.home.titleEn}
            </p>
            <p className="rise mt-5 max-w-xl text-lg leading-relaxed text-ink-2" style={delay(450)}>
              {t.home.text}
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={delay(550)}>
              <Link
                href={mainMapHref}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-opacity hover:opacity-90"
              >
                {t.home.ctaMap}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                  →
                </span>
              </Link>
              <Link href="/level-check" className="rounded-full border border-rule-2 bg-card px-6 py-3 font-semibold text-ink transition-colors hover:border-ink">
                {t.home.ctaLevel}
              </Link>
            </div>
            <dl className="rise mt-10 grid max-w-md grid-cols-4 gap-4" style={delay(650)}>
              {heroStats.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse border-l-[3px] border-ink pl-3">
                  <dt className="text-xs leading-tight text-ink-3 sm:text-sm">{label}</dt>
                  <dd className="tabular text-2xl font-extrabold text-ink sm:text-3xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="-mx-2 sm:mx-0">
            <RouteDiagram
              levels={graph.levels.map((l, i) => ({
                id: l.id,
                code: String(i + 1),
                title: l.title,
                topics: l.nodeIds.filter((id) => graph.nodes.get(id)!.type === "module").length,
                checkpoint: i < graph.levels.length - 1,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Everyday English on the platform display */}
      <Ticker />

      {/* Returning learners: their ticket */}
      {ticket && <ResumeCard progressKey={ticket.progressKey} subjectTitle={ticket.title} levels={ticket.levels} startLine={ticket.startLine} />}

      {/* The main line and its stops */}
      <Ride words={t.home.rideWords}>
        <section aria-labelledby="tangle-title" className={`py-16 sm:py-24 ${legClass("left")}`}>
          <Stop n={1} color={0} label={`${t.home.stopLabel(1)} · ${t.home.tangleStop}`} en={`${t.home.stopLabelEn(1)} · ${t.home.tangleStopEn}`} />
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)]">
            <div>
              <h2 id="tangle-title" className={h2}>
                {t.home.tangleTitle}
              </h2>
              <p className={lead}>{t.home.tangleText}</p>
            </div>
            <Tangle />
          </div>
        </section>

        <section aria-labelledby="how-title" className={`py-16 sm:py-24 ${legClass("right")}`}>
          <Stop n={2} color={1} side="right" label={`${t.home.stopLabel(2)} · ${t.home.howStop}`} en={`${t.home.stopLabelEn(2)} · ${t.home.howStopEn}`} />
          <h2 id="how-title" className={`${h2} ${alignR}`}>
            {t.home.howTitle}
          </h2>
          <p className={`${lead} ${leadR}`}>{t.home.howText}</p>
          <div className="mt-10">
            <Demo stations={english.levels[0].topics.slice(0, 3).map((tp) => tp.title)} level={english.levels[0].code} />
          </div>
        </section>

        <section aria-labelledby="lines-title" className={`py-16 sm:py-24 ${legClass("left")}`}>
          <Stop n={3} color={2} label={`${t.home.stopLabel(3)} · ${t.home.linesStop}`} en={`${t.home.stopLabelEn(3)} · ${t.home.linesStopEn}`} />
          <h2 id="lines-title" className={h2}>
            {t.home.linesTitle}
          </h2>
          <p className={lead}>{t.home.linesText}</p>
          <div className="mt-8">
            <LineStrip
              levels={graph.levels.map((l, i) => {
                const stations = l.nodeIds.map((id) => graph.nodes.get(id)!);
                const modules = stations.filter((n) => n.type === "module").length;
                return {
                  id: l.id,
                  code: String(i + 1),
                  title: l.title,
                  summary: t.home.lineSummary(modules, stations.length - modules),
                  topics: stations.map((n) => ({
                    id: n.id,
                    title: n.title,
                    href: nodeHref(graph.subjectId, n.id),
                    minor: false,
                    tag: n.type === "review" ? t.graph.review : undefined,
                    lang: n.type === "module" ? graph.contentLang : undefined,
                  })),
                };
              })}
            />
          </div>
        </section>

        <section aria-labelledby="ai-title" className={`py-16 sm:py-24 ${legClass("right")}`}>
          <Stop n={4} color={3} side="right" label={`${t.home.stopLabel(4)} · ${t.home.aiStop}`} en={`${t.home.stopLabelEn(4)} · ${t.home.aiStopEn}`} />
          <h2 id="ai-title" className={`${h2} ${alignR}`}>
            {t.home.aiTitle}
          </h2>
          <p className={`${lead} ${leadR}`}>{t.home.aiText}</p>
          <div className="mt-8">
            <AiCards prompts={(first?.prompts ?? []).map((p) => ({ kind: p.kind, text: excerpt(p.text) }))} />
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {t.home.features.map((f, i) => (
              <li key={f.title} className="border-l-[6px] pl-4" style={{ borderColor: lineColor(i * 2).base }}>
                <h3 className="text-lg font-bold text-ink">{f.title}</h3>
                <p className="mt-1 text-ink-2">{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={`pb-4 pt-16 sm:pt-24 ${legClass("left")}`}>
          <Stop n={5} color={4} label={`${t.home.stopLabel(5)} · ${t.home.boardStop}`} en={`${t.home.stopLabelEn(5)} · ${t.home.boardStopEn}`} />
          <div className="mt-6">
            <Board
              subjectId={english.id}
              rows={route.slice(0, 5).map(({ topic, level, levelIndex }) => ({
                id: topic.id,
                levelIndex,
                code: level.code,
                title: topic.title,
                week: topic.subtitle?.split("·").map((x) => x.trim()).find((x) => x.includes("hafta")) ?? "—",
              }))}
              cta={
                <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t.home.finalTitle}</p>
                    <p className="mt-2 max-w-xl text-white/70">{t.home.finalText}</p>
                  </div>
                  <Link
                    href={mainMapHref}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f2b600] px-6 py-3 font-bold text-[#16181d] transition-opacity hover:opacity-90"
                  >
                    {t.home.ctaMap} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              }
            />
          </div>
        </section>
      </Ride>
    </>
  );
}
