"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import type { Checkpoint, Level, MapNode, Topic } from "@/content/types";
import { topicHref, topicIdFromHash } from "@/content/links";
import { t } from "@/i18n";
import { lineColor, softLine, type LineColor } from "@/lib/lines";
import { nextStep } from "@/lib/next-step";
import { useHydrated, useUserData } from "@/lib/user-store";
import { LineBullet } from "@/components/ui/LineBullet";
import { useInView } from "@/components/motion/hooks";

/**
 * The learning route as a transit map (design plan 2, direction B):
 * every level is a coloured line, every topic a station, checkpoints are interchanges.
 *
 *  - The scheme on top shows the whole route at once (scrolls sideways on narrow screens).
 *  - Below, each line is drawn vertically with its stations and their details.
 *  - Learned stations fill the line with colour; the first unlearned one is "the next station".
 *
 * Every station links to its topic page (`/maps/<subject>/<topic>`); old `#t=<topic>` links are forwarded there.
 */
interface SubjectMapProps {
  subjectId: string;
  nodes: MapNode[];
}

const NONE_DONE: Record<string, string> = {};
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function SubjectMap({ subjectId, nodes }: SubjectMapProps) {
  const { profile, progress } = useUserData();
  const hydrated = useHydrated();
  /** Topic id → date it was marked as learned (empty until the browser storage is read). */
  const done = progress[subjectId] ?? NONE_DONE;
  const levels = useMemo(
    () =>
      nodes.flatMap((n) =>
        n.type === "level"
          ? [{ id: n.level.id, code: n.level.code, title: n.level.title, topics: n.level.topics.map((tp) => ({ id: tp.id, title: tp.title })) }]
          : [],
      ),
    [nodes],
  );
  /** "You are here": shown only once storage is read, so it doesn't jump after hydration. */
  const hereId = hydrated ? (nextStep(levels, done, profile?.levelId)?.topic.id ?? null) : null;

  // Old links opened a side panel (`#t=<topic>`); forward them to the topic's own page.
  const router = useRouter();
  useEffect(() => {
    const id = topicIdFromHash(window.location.hash);
    if (id && nodes.some((n) => n.type === "level" && n.level.topics.some((tp) => tp.id === id))) router.replace(topicHref(subjectId, id));
  }, [nodes, router, subjectId]);

  return (
    <>
      <RouteScheme subjectId={subjectId} nodes={nodes} done={done} hereId={hereId} />

      <ol className="mt-12">
        <Terminal label={t.map.startLabel} text={t.map.start} color={lineColor(0)} position="start" />
        {nodes.map((node) =>
          node.type === "level" ? (
            <LineSection
              key={node.level.id}
              level={node.level}
              index={node.levelIndex}
              done={done}
              hereId={hereId}
              subjectId={subjectId}
            />
          ) : (
            <CheckpointStop key={node.checkpoint.id} checkpoint={node.checkpoint} />
          ),
        )}
        <Terminal label={t.map.endLabel} text={t.map.end} position="end" />
      </ol>

    </>
  );
}

/* ------------------------------------------------------------------ */
/* The whole route on one horizontal line                              */
/* ------------------------------------------------------------------ */

interface SchemeProps {
  subjectId: string;
  nodes: MapNode[];
  done: Record<string, string>;
  hereId: string | null;
}

function RouteScheme({ subjectId, nodes, done, hereId }: SchemeProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  // On narrow screens the scheme scrolls sideways: bring the next station into view.
  useEffect(() => {
    const scroller = scrollerRef.current;
    const here = scroller?.querySelector<HTMLElement>("[data-here]");
    if (scroller && here && scroller.scrollWidth > scroller.clientWidth) {
      scroller.scrollLeft = Math.max(0, here.offsetLeft - scroller.clientWidth / 3);
    }
  }, [hereId]);
  let step = 0; // drawing order, for the staggered entrance
  return (
    <section aria-labelledby="scheme-title" className="rise mt-10 rounded-2xl border border-rule bg-card" style={delay(120)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-rule px-5 py-3">
        <h2 id="scheme-title" className="text-sm font-bold uppercase tracking-[0.14em] text-ink">
          {t.map.schemeTitle}
        </h2>
        <p className="text-sm text-ink-3">{t.map.schemeHint}</p>
      </div>

      <div ref={scrollerRef} className="map-grid relative overflow-x-auto px-5 pb-6 pt-10">
        <ol className="flex min-w-max items-center">
          {nodes.map((node, nodeIndex) => {
            if (node.type === "checkpoint") {
              const d = (step += 1) * 60;
              return (
                <li key={node.checkpoint.id} className="flex items-center">
                  <span aria-hidden="true" className="grow-x block h-1.5 w-8 bg-ink-3" style={delay(d)} />
                  <span
                    className="station-in relative flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-ink bg-card"
                    style={delay(d + 120)}
                    title={`${t.map.checkpointLabel}: ${node.checkpoint.title}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                    <span className="sr-only">
                      {t.map.checkpointLabel}: {node.checkpoint.title}
                    </span>
                  </span>
                </li>
              );
            }
            const c = lineColor(node.levelIndex);
            const d0 = (step += 1) * 60;
            return (
              <li key={node.level.id} className="flex items-center">
                {/* line bullet → jumps to the line below */}
                {nodeIndex > 0 && <span aria-hidden="true" className="grow-x block h-1.5 w-5" style={{ ...delay(d0), background: softLine(c) }} />}
                <a href={`#level-${node.level.id}`} className="station-in rounded-full" style={delay(d0 + 80)} title={node.level.title}>
                  <LineBullet index={node.levelIndex} code={node.level.code} size="sm" />
                  <span className="sr-only">
                    {node.level.code} — {node.level.title}
                  </span>
                </a>
                <ol aria-label={t.map.topicsOf(node.level.code)} className="flex items-center">
                  {node.level.topics.map((topic) => {
                    const d = (step += 1) * 60;
                    const learned = Boolean(done[topic.id]);
                    const minor = topic.importance === "minor";
                    const here = topic.id === hereId;
                    return (
                      <li key={topic.id} className="relative flex items-center">
                        <span
                          aria-hidden="true"
                          className="grow-x block h-1.5 w-9 sm:w-11"
                          style={{ ...delay(d), background: learned ? c.base : softLine(c) }}
                        />
                        {here && (
                          /* the learner's train, pulling in to the next station */
                          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 flex w-9 items-center justify-center sm:w-11">
                            <span className="map-train block h-3.5 w-6 rounded-full border-[3px] border-card bg-ink" style={delay(d + 250)} />
                          </span>
                        )}
                        <Link
                          href={topicHref(subjectId, topic.id)}
                          title={topic.title}
                          data-here={here || undefined}
                          className="station-in group relative flex h-7 w-7 items-center justify-center rounded-full"
                          style={delay(d + 100)}
                        >
                          {here && (
                            <span
                              aria-hidden="true"
                              className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[0.65rem] font-semibold text-paper"
                            >
                              {t.map.here}
                            </span>
                          )}
                          <span
                            aria-hidden="true"
                            className={`block rounded-full border-[3px] transition-transform group-hover:scale-125 ${minor ? "h-3 w-3" : "h-[1.125rem] w-[1.125rem]"} ${here ? "here-pulse" : ""}`}
                            style={{ borderColor: c.base, background: learned ? c.base : "var(--card)" }}
                          />
                          <span className="sr-only">
                            {topic.title}
                            {learned ? ` — ${t.progress.done}` : here ? ` — ${t.map.here}` : ""}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </li>
            );
          })}
          <li aria-hidden="true" className="flex items-center">
            <span className="block h-1.5 w-8 bg-[repeating-linear-gradient(90deg,var(--rule-2)_0_6px,transparent_6px_10px)]" />
          </li>
        </ol>
      </div>

      <Legend />
    </section>
  );
}

function Legend() {
  const c = lineColor(0);
  const items: { key: string; mark: React.ReactNode; label: string }[] = [
    { key: "station", mark: <span className="block h-4 w-4 rounded-full border-[3px] bg-card" style={{ borderColor: c.base }} />, label: t.map.legendStation },
    { key: "minor", mark: <span className="block h-3 w-3 rounded-full border-[3px] bg-card" style={{ borderColor: c.base }} />, label: t.map.legendMinor },
    { key: "done", mark: <span className="block h-4 w-4 rounded-full border-[3px]" style={{ borderColor: c.base, background: c.base }} />, label: t.map.legendDone },
    { key: "cp", mark: <span className="block h-4 w-4 rounded-full border-[3px] border-ink bg-card" />, label: t.map.legendCheckpoint },
  ];
  return (
    <div className="border-t border-rule px-5 py-3">
      <h3 className="sr-only">{t.map.legendTitle}</h3>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-2">
        {items.map((it) => (
          <li key={it.key} className="flex items-center gap-2">
            <span aria-hidden="true" className="flex h-4 w-4 items-center justify-center">
              {it.mark}
            </span>
            {it.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* One line, drawn vertically with its stations                        */
/* ------------------------------------------------------------------ */

/** The left column every row shares: the line runs through its centre. */
const RAIL = "relative w-12 shrink-0 self-stretch";
const lineBar = "absolute left-1/2 w-1.5 -translate-x-1/2";

function LineSection({
  level,
  index,
  done,
  hereId,
  subjectId,
}: {
  level: Level;
  index: number;
  done: Record<string, string>;
  hereId: string | null;
  subjectId: string;
}) {
  const c = lineColor(index);
  const learned = level.topics.filter((tp) => done[tp.id]).length;
  const headingId = `level-${level.id}-title`;
  const [ref, inView] = useInView<HTMLLIElement>({ threshold: 0.08 });

  return (
    <li ref={ref} data-inview={inView} id={`level-${level.id}`} aria-labelledby={headingId} className="scroll-mt-24">
      {/* line header: the bullet sits on the line */}
      <div className="flex gap-4">
        <div className={RAIL}>
          <span aria-hidden="true" className={`${lineBar} inset-y-0`} style={{ background: softLine(c) }} />
          <span className="relative flex justify-center pt-5">
            <LineBullet index={index} code={level.code} size="lg" />
          </span>
        </div>
        <div className="enter min-w-0 flex-1 pb-4 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
            {t.map.lineLabel(index + 1)} · {t.map.stations(level.topics.length)}
          </p>
          <h2 id={headingId} className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {level.code} — {level.title}
          </h2>
          <p className="mt-2 max-w-2xl text-ink-2">{level.summary}</p>
          <p className="mt-3 flex items-center gap-3 text-sm font-medium text-ink-2">
            <span className="tabular">{t.map.learnedOf(learned, level.topics.length)}</span>
            <span aria-hidden="true" className="h-1.5 w-28 overflow-hidden rounded-full bg-card-2">
              <span
                className="block h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none"
                style={{ width: `${level.topics.length ? (learned / level.topics.length) * 100 : 0}%`, background: c.base }}
              />
            </span>
          </p>
        </div>
      </div>

      <ol aria-label={t.map.topicsOf(level.code)}>
        {level.topics.map((topic, i) => (
          <Station
            delay={120 + i * 70}
            key={topic.id}
            topic={topic}
            number={`${index + 1}.${i + 1}`}
            color={c}
            learned={Boolean(done[topic.id])}
            here={topic.id === hereId}
            href={topicHref(subjectId, topic.id)}
          />
        ))}
      </ol>
    </li>
  );
}

function Station({
  topic,
  number,
  color: c,
  learned,
  here,
  href,
  delay: ms,
}: {
  delay: number;
  topic: Topic;
  number: string;
  color: LineColor;
  learned: boolean;
  here: boolean;
  href: string;
}) {
  const minor = topic.importance === "minor";
  const status = learned ? (
    <span className="inline-block rounded-full bg-ok-soft px-2.5 py-1 text-xs font-semibold text-ok">{t.progress.done}</span>
  ) : here ? (
    <span className="inline-block rounded-full bg-ink px-2.5 py-1 text-xs font-semibold text-paper">{t.map.here}</span>
  ) : null;
  return (
    <li id={`station-${topic.id}`} className="enter flex scroll-mt-24 gap-4" style={{ "--d": `${ms}ms` } as React.CSSProperties}>
      <div className={RAIL}>
        <span
          aria-hidden="true"
          className={`${lineBar} inset-y-0 transition-colors duration-500`}
          style={{ background: learned ? c.base : softLine(c) }}
        />
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          {minor ? (
            // minor stop: a tick on the line, like a small station on a metro map
            <span className="relative block h-3.5 w-3.5 rounded-full border-[3px]" style={{ borderColor: c.base, background: learned ? c.base : "var(--card)" }} />
          ) : (
            <span
              key={String(learned)}
              className={`relative flex h-7 w-7 items-center justify-center rounded-full border-4 ${learned ? "pop" : ""} ${here ? "here-pulse" : ""}`}
              style={{ borderColor: c.base, background: learned ? c.base : "var(--card)", color: c.fg }}
            >
              {learned && (
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6">
                  <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          )}
        </span>
      </div>

      <Link
        href={href}
        style={learned ? { boxShadow: `inset 4px 0 0 ${c.base}` } : undefined}
        className={`group my-1 flex min-w-0 flex-1 items-center gap-2 rounded-xl border px-3 text-left sm:gap-3 sm:px-4 transition-colors ${
          minor ? "py-2.5" : "py-3.5"
        } ${here ? "border-ink bg-card shadow-[var(--shadow-1)]" : learned ? "border-rule bg-card hover:border-ink" : "border-transparent hover:border-rule hover:bg-card"}`}
      >
        <span aria-hidden="true" className="tabular w-7 shrink-0 text-xs font-semibold text-ink-3">
          {number}
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block font-semibold text-ink ${minor ? "" : "text-lg"}`}>
            {topic.title}
            {minor && (
              <span className="ml-2 rounded-full border border-rule-2 px-2 py-0.5 align-middle text-[0.65rem] font-semibold uppercase tracking-wider text-ink-3">
                {t.map.minor}
              </span>
            )}
          </span>
          {topic.subtitle && <span className="mt-0.5 block text-sm text-ink-3">{topic.subtitle}</span>}
          {status && <span className="mt-2 block sm:hidden">{status}</span>}
        </span>
        {status && <span className="hidden shrink-0 sm:block">{status}</span>}
        <span aria-hidden="true" className="shrink-0 text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-ink motion-reduce:transition-none">
          →
        </span>
      </Link>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Interchange (checkpoint) and the two ends of the route              */
/* ------------------------------------------------------------------ */

function CheckpointStop({ checkpoint }: { checkpoint: Checkpoint }) {
  return (
    <li className="flex gap-4">
      <div className={RAIL}>
        <span aria-hidden="true" className={`${lineBar} inset-y-0 bg-[repeating-linear-gradient(180deg,var(--rule-2)_0_8px,transparent_8px_13px)]`} />
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-4 border-ink bg-card">
            <span className="h-2.5 w-2.5 rounded-full bg-ink" />
          </span>
        </span>
      </div>
      <div className="my-6 min-w-0 flex-1 rounded-xl border border-dashed border-rule-2 bg-card px-4 py-3.5">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{t.map.checkpointLabel}</p>
        <h2 className="mt-1 font-bold text-ink">{checkpoint.title}</h2>
        <p className="mt-0.5 text-sm text-ink-2">{checkpoint.description}</p>
        {checkpoint.status === "coming-soon" && (
          <p className="mt-2 inline-block rounded-full bg-warn-soft px-2.5 py-1 text-xs font-medium text-warn-ink">
            {t.map.checkpointComingSoon} — {t.map.checkpointHint}
          </p>
        )}
      </div>
    </li>
  );
}

function Terminal({ label, text, color, position }: { label: string; text: string; color?: LineColor; position: "start" | "end" }) {
  return (
    <li className="flex gap-4">
      <div className={`${RAIL} min-h-16`}>
        {color ? (
          <span aria-hidden="true" className={`${lineBar} bottom-0 top-1/2`} style={{ background: softLine(color) }} />
        ) : (
          <span aria-hidden="true" className={`${lineBar} bottom-1/2 top-0 bg-[repeating-linear-gradient(180deg,var(--rule-2)_0_8px,transparent_8px_13px)]`} />
        )}
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="block h-2 w-8 rounded-full bg-ink" />
        </span>
      </div>
      <div className={`flex min-w-0 flex-1 flex-col justify-center ${position === "start" ? "pt-2" : "pb-2"}`}>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink">{label}</p>
        <p className="text-sm text-ink-3">{text}</p>
      </div>
    </li>
  );
}

