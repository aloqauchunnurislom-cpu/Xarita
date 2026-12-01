"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { PromptKind, Topic } from "@/content/types";
import { topicHref } from "@/content/links";
import { t } from "@/i18n";
import { aiAssistants } from "@/lib/ai-links";
import { lineColor, softLine } from "@/lib/lines";
import { mainMapHref } from "@/map/links";
import { useUserData, userActions } from "@/lib/user-store";
import { CopyButton } from "@/components/map/CopyButton";
import { LineBullet } from "@/components/ui/LineBullet";

export interface TopicNeighbour {
  id: string;
  title: string;
  levelCode: string;
}

interface Props {
  subjectId: string;
  level: { id: string; code: string; title: string };
  levelIndex: number;
  topic: Topic;
  /** 1-based place on the route, and the route length. */
  position: number;
  total: number;
  prev: TopicNeighbour | null;
  next: TopicNeighbour | null;
  /** Every topic of this level, in order: the small line diagram at the top. */
  levelTopics: { id: string; title: string; minor: boolean }[];
}

const PROMPT_ICONS: Record<PromptKind, React.ReactNode> = {
  explain: <path d="M7.5 14.5h5M8.5 17h3M10 3a5 5 0 0 0-3 9c.6.5 1 1.2 1 2.5h4c0-1.3.4-2 1-2.5a5 5 0 0 0-3-9z" />,
  practice: <path d="M4 16l.8-3.6 8.7-8.7a1.7 1.7 0 0 1 2.4 0l.4.4a1.7 1.7 0 0 1 0 2.4l-8.7 8.7L4 16zM12 5.2l2.8 2.8" />,
  check: <path d="M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM6.8 10.3l2.2 2.2 4.2-4.7" />,
};

const h2 = "text-xs font-bold uppercase tracking-[0.14em] text-ink-3";
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * One topic on its own page (members only — the page is wrapped in MemberGate):
 * what to know, the parts in order, the three AI prompts, resources, and the way along the route.
 * Kept plain on purpose: the lessons themselves are still being written.
 */
export function TopicPage({ subjectId, level, levelIndex, topic, position, total, prev, next, levelTopics }: Props) {
  const router = useRouter();
  const { progress } = useUserData();
  const done = progress[subjectId] ?? {};
  const isDone = Boolean(done[topic.id]);
  const c = lineColor(levelIndex);

  // ← / → walk the route (not while typing, not with modifiers).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if ((e.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return;
      const to = e.key === "ArrowLeft" ? prev : e.key === "ArrowRight" ? next : null;
      if (to) router.push(topicHref(subjectId, to.id));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, router, subjectId]);

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      {/* where we are */}
      <nav aria-label={t.topic.breadcrumb} className="rise flex flex-wrap items-center gap-2 text-sm">
        <Link href={mainMapHref} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline">
          <span aria-hidden="true">←</span> {t.topic.backToMap}
        </Link>
        <span aria-hidden="true" className="text-ink-3">/</span>
        <span className="text-ink-2">
          {level.code} — {level.title}
        </span>
        <span className="tabular ml-auto text-ink-3">{t.panel.position(position, total)}</span>
      </nav>

      {/* this line, station by station: where you are, what is learned */}
      <nav aria-label={t.topic.lineNav(level.code)} className="rise relative mt-5 overflow-x-auto rounded-2xl border border-rule bg-card px-5 pb-4 pt-5" style={d(30)}>
        <ol className="relative flex min-w-max items-start">
          {levelTopics.map((tp, i) => {
            const current = tp.id === topic.id;
            const learned = Boolean(done[tp.id]);
            const last = i === levelTopics.length - 1;
            return (
              <li key={tp.id} className="relative flex w-28 flex-col items-center sm:w-36">
                {!last && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-[0.875rem] h-1.5 w-full -translate-y-1/2"
                    style={{ background: learned ? c.base : softLine(c) }}
                  />
                )}
                <Link
                  href={topicHref(subjectId, tp.id)}
                  aria-current={current ? "page" : undefined}
                  className="group relative z-10 flex flex-col items-center gap-2 px-1 text-center"
                >
                  {/* every marker sits in the same 1.75rem box, so all names line up */}
                  <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center">
                    <span
                      key={`${tp.id}-${learned}`}
                      className={`flex items-center justify-center rounded-full transition-transform group-hover:scale-110 ${
                        tp.minor ? "h-4 w-4 border-[3px]" : "h-7 w-7 border-4"
                      } ${current ? "here-pulse ring-4 ring-[var(--card)]" : ""} ${learned && current ? "pop" : ""}`}
                      style={{ borderColor: c.base, background: learned ? c.base : current ? "var(--ink)" : "var(--card)", color: c.fg }}
                    >
                      {learned && !tp.minor && (
                        <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.8">
                          <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </span>
                  </span>
                  <span className={`text-xs leading-tight ${current ? "font-bold text-ink" : "text-ink-3 group-hover:text-ink group-hover:underline"}`}>
                    {tp.title}
                    {learned && <span className="sr-only"> — {t.progress.done}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* header */}
      <header className="rise mt-5 overflow-hidden rounded-2xl border border-rule bg-card" style={d(60)}>
        <div aria-hidden="true" className="h-1.5" style={{ background: c.base }} />
        <div className="flex items-start gap-4 p-5 sm:p-6">
          <LineBullet index={levelIndex} code={level.code} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-rule-2 px-2.5 py-1 font-semibold text-ink-2">{t.panel.levelLabel(level.code)}</span>
              {topic.importance === "minor" && (
                <span className="rounded-full border border-rule-2 px-2.5 py-1 font-semibold uppercase tracking-wider text-ink-3">{t.map.minor}</span>
              )}
              {topic.status === "draft" && <span className="rounded-full bg-warn-soft px-2.5 py-1 font-medium text-warn-ink">{t.map.draftBadge}</span>}
            </div>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{topic.title}</h1>
            {topic.subtitle && <p className="mt-1 text-ink-3">{topic.subtitle}</p>}
          </div>
        </div>
        <div className="border-t border-rule px-5 py-5 sm:px-6">
          <p className="text-[1.05rem] leading-relaxed text-ink">{topic.description}</p>
          <button
            type="button"
            aria-pressed={isDone}
            title={isDone ? t.progress.undo : undefined}
            onClick={() => userActions.setTopicDone(subjectId, topic.id, !isDone)}
            className={`mt-5 inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
              isDone ? "border-transparent bg-ok-soft text-ok" : "border-rule-2 bg-card text-ink hover:border-ink"
            }`}
          >
            <svg key={String(isDone)} aria-hidden="true" viewBox="0 0 20 20" className={`h-5 w-5 ${isDone ? "pop" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="10" cy="10" r="7.5" />
              {isDone && <path d="M6.5 10.3l2.3 2.3 4.5-5" strokeLinecap="round" strokeLinejoin="round" />}
            </svg>
            {isDone ? t.progress.done : t.progress.markDone}
          </button>
        </div>
      </header>

      <div className="mt-10 space-y-12">
        <section className="rise" style={d(120)}>
          <h2 className={h2}>{t.panel.shouldKnow}</h2>
          <ul className="mt-4 space-y-2.5">
            {topic.shouldKnow.map((item) => (
              <li key={item} className="flex gap-3 text-ink">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full" style={{ background: c.base }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {topic.subtopics && topic.subtopics.length > 0 && (
          <section className="rise" style={d(160)}>
            <h2 className={h2}>{t.panel.subtopics}</h2>
            <p className="mt-2 text-sm text-ink-3">{t.panel.subtopicsHint}</p>
            <ol className="mt-5">
              {topic.subtopics.map((st, i, all) => (
                <li key={st.title} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < all.length - 1 && (
                    <span aria-hidden="true" className="absolute bottom-0 left-4 top-8 w-1.5 -translate-x-1/2" style={{ background: softLine(c) }} />
                  )}
                  <span
                    aria-hidden="true"
                    className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-4 bg-card text-xs font-extrabold text-ink"
                    style={{ borderColor: c.base }}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 rounded-xl border border-rule bg-card px-4 py-3">
                    <h3 className="font-bold text-ink">
                      {st.title}
                      {st.level && (
                        <span className="ml-2 rounded-full border border-rule-2 px-2 py-0.5 align-middle text-[0.65rem] font-semibold text-ink-3">{st.level}</span>
                      )}
                    </h3>
                    {st.note && <p className="mt-1.5 leading-relaxed text-ink-2">{st.note}</p>}
                    {/* `source` (book / unit / page, unverified) stays in the data for the editor only — never shown (plan K4) */}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="rise" style={d(200)}>
          <h2 className={h2}>{t.panel.prompts}</h2>
          <p className="mt-2 text-sm text-ink-3">{t.panel.promptsHint}</p>
          <ul className="mt-5 space-y-4">
            {topic.prompts.map((prompt) => {
              const kind = t.panel.promptKinds[prompt.kind];
              return (
                <li key={prompt.kind} className="rounded-2xl border border-rule bg-card p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ background: c.base, color: c.fg }}>
                        <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          {PROMPT_ICONS[prompt.kind]}
                        </svg>
                      </span>
                      <div>
                        <h3 className="font-bold text-ink">{kind.label}</h3>
                        <p className="text-sm text-ink-3">{kind.hint}</p>
                      </div>
                    </div>
                    <CopyButton text={prompt.text} label={kind.label} />
                  </div>
                  <details className="group mt-3">
                    <summary className="cursor-pointer text-sm font-semibold text-ink-2 hover:text-ink">{t.topic.showPrompt}</summary>
                    <p className="mt-2 whitespace-pre-wrap rounded-lg bg-card-2 p-3 font-mono text-[0.8rem] leading-relaxed text-ink-2">{prompt.text}</p>
                  </details>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {aiAssistants.map((ai) => (
                      <a
                        key={ai.id}
                        href={ai.url(prompt.text)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={t.panel.openInHint}
                        className="inline-flex items-center gap-1.5 rounded-full border border-rule-2 px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-ink"
                      >
                        {t.panel.openIn(ai.name)}
                        <span className="sr-only">
                          {" "}
                          {kind.label}, {t.panel.opensNewTab}
                        </span>
                        <span aria-hidden="true" className="text-ink-3">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rise" style={d(240)}>
          <h2 className={h2}>{t.panel.resources}</h2>
          {topic.resources.length === 0 ? (
            <p className="mt-3 text-ink-3">{t.panel.noResources}</p>
          ) : (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {topic.resources.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full rounded-xl border border-rule bg-card p-4 transition-colors hover:border-ink"
                  >
                    <span className="flex items-start gap-2">
                      <span className="shrink-0 rounded bg-card-2 px-1.5 py-0.5 text-xs text-ink-2">{t.panel.resourceKinds[r.kind]}</span>
                      <span className="font-semibold text-ink group-hover:underline">{r.title}</span>
                      <span className="sr-only">{t.panel.opensNewTab}</span>
                      <span aria-hidden="true" className="ml-auto text-ink-3">
                        ↗
                      </span>
                    </span>
                    {r.note && <span className="mt-1.5 block text-sm text-ink-3">{r.note}</span>}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* along the route */}
      <nav aria-label={t.topic.routeNav} className="mt-14 grid gap-3 border-t border-rule pt-6 sm:grid-cols-2">
        {prev ? (
          <Link href={topicHref(subjectId, prev.id)} className="group rounded-xl border border-rule bg-card p-4 transition-colors hover:border-ink">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">← {t.panel.prevTopic}</span>
            <span className="mt-1 block font-bold text-ink group-hover:underline">
              {prev.levelCode} · {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={topicHref(subjectId, next.id)}
            onClick={() => {
              if (!isDone) userActions.setTopicDone(subjectId, topic.id, true);
            }}
            className="group rounded-xl bg-ink p-4 text-paper transition-opacity hover:opacity-90 sm:text-right"
          >
            <span className="text-xs font-bold uppercase tracking-[0.14em] opacity-70">
              {isDone ? t.panel.nextTopic : t.panel.doneAndNext} →
            </span>
            <span className="mt-1 block font-bold group-hover:underline">
              {next.levelCode} · {next.title}
            </span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => {
              userActions.setTopicDone(subjectId, topic.id, true);
              router.push(mainMapHref);
            }}
            className="rounded-xl bg-ink p-4 text-left font-bold text-paper transition-opacity hover:opacity-90 sm:text-right"
          >
            {isDone ? t.panel.finished : t.panel.finish}
          </button>
        )}
      </nav>
      <p className="mt-3 hidden text-center text-xs text-ink-3 sm:block">{t.topic.keysHint}</p>
    </article>
  );
}
