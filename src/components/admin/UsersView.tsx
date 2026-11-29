"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { t } from "@/i18n";
import { AdminApiError, adminApi, type AdminLearner, type AdminStats } from "@/lib/admin-api";
import { SURVEY_ORDER, type SurveyQuestion } from "@/lib/survey";
import { ResetPassword } from "./ResetPassword";
import { Bar, PageTitle, Section, btn, fmtDate, panel } from "./ui";

const A = t.admin;

/** Slim titles of the content (from the server page): learners send ids only. */
export interface AdminCatalog {
  subjects: { id: string; title: string; levels: Record<string, string>; topics: Record<string, string> }[];
}

function Counts({ counts, label }: { counts: Record<string, number>; label: (k: string) => string }) {
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = Math.max(0, ...entries.map(([, n]) => n));
  if (entries.length === 0) return <p className="text-sm text-ink-3">—</p>;
  return (
    <ul className="space-y-2">
      {entries.map(([k, n]) => (
        <Bar key={k} label={label(k)} value={n} max={max} />
      ))}
    </ul>
  );
}

const answerLabel = (q: string, a: string) =>
  (t.survey.questions[q as SurveyQuestion]?.options as Record<string, { label: string }> | undefined)?.[a]?.label ?? a;

/** Admin → Foydalanuvchilar: statistics, survey answers and every learner (Supabase, lib/admin-api.ts). */
export function UsersView({ catalog }: { catalog: AdminCatalog }) {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [learners, setLearners] = useState<AdminLearner[]>([]);
  const [total, setTotal] = useState(0);
  const [next, setNext] = useState<number | null>(null);
  /** "config" = Supabase is not set up on the server yet */
  const [error, setError] = useState<false | "load" | "config">(false);
  const [q, setQ] = useState("");

  const load = useCallback(async () => {
    setError(false);
    try {
      const [s, l] = await Promise.all([adminApi.stats(), adminApi.learners()]);
      setStats(s);
      setLearners(l.learners);
      setTotal(l.total);
      setNext(l.next);
    } catch (e) {
      setError(e instanceof AdminApiError && e.status === 503 ? "config" : "load");
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  async function more() {
    if (next === null) return;
    try {
      const l = await adminApi.learners(next);
      setLearners((cur) => [...cur, ...l.learners]);
      setTotal(l.total);
      setNext(l.next);
    } catch {
      setError("load");
    }
  }

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return needle ? learners.filter((u) => u.name.toLowerCase().includes(needle) || (u.login ?? "").includes(needle)) : learners;
  }, [learners, q]);

  const subjectOf = (id: string) => catalog.subjects.find((s) => s.id === id);
  const levelCode = (subjectId: string, levelId: string | null) => (levelId ? (subjectOf(subjectId)?.levels[levelId] ?? levelId.toUpperCase()) : "—");
  const stageLabel = (subjectId: string) => (k: string) => (k === "done" ? A.finished : k === "none" ? A.notStarted : levelCode(subjectId, k));
  const single = catalog.subjects.length === 1;

  if (error)
    return (
      <>
        <PageTitle>{A.usersTitle}</PageTitle>
        {error === "config" ? (
          <div className={`${panel} max-w-2xl p-5 text-sm leading-relaxed text-ink-2`}>
            <p>{A.noRemote}</p>
            <p className="mt-2 font-mono text-xs text-ink-3">{A.noRemoteDoc}</p>
          </div>
        ) : (
          <p className="text-sm text-danger">
            {A.loadError}{" "}
            <button type="button" onClick={() => void load()} className={`${btn} ml-2`}>
              {A.retry}
            </button>
          </p>
        )}
      </>
    );
  if (!stats) return <p className="text-sm text-ink-3">{A.loading}</p>;

  const tiles: [number, string][] = [
    [stats.learners.total, A.learnerStats.total],
    [stats.learners.new7d, A.learnerStats.new7d],
    [stats.learners.active7d, A.learnerStats.active7d],
    [stats.learners.learning7d, A.learnerStats.learning7d],
  ];

  return (
    <>
      <PageTitle
        aside={
          <button type="button" onClick={() => void load()} className={btn}>
            {A.retry}
          </button>
        }
      >
        {A.usersTitle}
      </PageTitle>
      <div className="space-y-5">
        <ul className={`${panel} grid grid-cols-2 md:grid-cols-4`}>
          {tiles.map(([v, l], i) => (
            <li key={l} className={`px-5 py-4 ${i % 2 ? "border-l border-rule" : ""} ${i > 1 ? "border-t border-rule md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
              <p className="tabular text-2xl font-extrabold text-ink">{v}</p>
              <p className="text-sm text-ink-3">{l}</p>
            </li>
          ))}
        </ul>

        <div className="grid gap-5 lg:grid-cols-2">
          <Section title={A.surveyTitle} aside={<span className="text-sm text-ink-3">{A.surveyTotal(stats.survey.total)}</span>}>
            <div className="space-y-5">
              {SURVEY_ORDER.map((qid) => (
                <div key={qid}>
                  <h3 className="mb-2 text-sm font-semibold text-ink">{t.survey.questions[qid].title}</h3>
                  <Counts counts={stats.survey.answers[qid] ?? {}} label={(a) => answerLabel(qid, a)} />
                </div>
              ))}
            </div>
          </Section>
          <Section title={A.progressTitle}>
            <div className="space-y-5">
              {Object.entries(stats.progress).map(([subject, counts]) => (
                <div key={subject}>
                  {!single && <h3 className="mb-2 text-sm font-semibold text-ink">{subjectOf(subject)?.title ?? subject}</h3>}
                  <Counts counts={counts} label={stageLabel(subject)} />
                </div>
              ))}
              {Object.keys(stats.progress).length === 0 && <p className="text-sm text-ink-3">—</p>}
            </div>
          </Section>
        </div>

        <Section
          title={A.usersList}
          aside={
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={A.search}
              aria-label={A.search}
              className="w-48 rounded-full border border-rule-2 bg-paper px-3 py-1.5 text-sm text-ink"
            />
          }
        >
          {learners.length === 0 ? (
            <p className="text-sm text-ink-3">{A.noUsers}</p>
          ) : (
            <>
              <p className="mb-3 text-sm text-ink-3">{A.usersCount(learners.length, total)}</p>
              <div className="relative -mx-5 overflow-x-auto">
                <table className="w-full min-w-[56rem] text-left text-sm">
                  <thead>
                    <tr className="border-b border-rule text-xs uppercase tracking-[0.12em] text-ink-3">
                      {Object.values(A.cols).map((c) => (
                        <th key={c} scope="col" className="px-5 py-2 font-semibold">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule align-top">
                    {shown.map((u) => (
                      <tr key={u.id}>
                        <td className="px-5 py-2.5">
                          <span className="font-semibold text-ink">{u.name}</span>
                          <span className="block text-xs text-ink-2">{u.login ? `@${u.login}` : A.noAccount}</span>
                          <span className="block text-xs text-ink-3">{A.joined(fmtDate(u.firstSeen))}</span>
                        </td>
                        <td className="px-5 py-2.5 text-ink-2">{u.levelId ? u.levelId.toUpperCase() : "—"}</td>
                        <td className="tabular px-5 py-2.5 text-ink-2">
                          {u.subjects.map((s) => `${s.learned}/${s.total}`).join(" · ") || "—"}
                          {u.streak > 0 && <span className="block text-xs text-ink-3">{A.streak(u.streak)}</span>}
                        </td>
                        <td className="px-5 py-2.5 text-ink-2">
                          {u.subjects
                            .map((s) => {
                              if (!s.next) return s.total > 0 && s.learned >= s.total ? A.finished : "—";
                              const title = subjectOf(s.id)?.topics[s.next] ?? s.next;
                              return `${levelCode(s.id, s.nextLevel)} · ${title}`;
                            })
                            .join(" · ") || "—"}
                        </td>
                        <td className="px-5 py-2.5 text-ink-2">
                          {u.survey ? (
                            <ul className="space-y-0.5 text-xs">
                              {SURVEY_ORDER.map((qid) => (
                                <li key={qid}>{answerLabel(qid, u.survey![qid] ?? "")}</li>
                              ))}
                            </ul>
                          ) : (
                            <span className="text-xs text-ink-3">{A.noSurvey}</span>
                          )}
                        </td>
                        <td className="px-5 py-2.5 text-ink-2">
                          {fmtDate(u.lastSeen)}
                          {u.lastLearnedAt && <span className="block text-xs text-ink-3">{fmtDate(u.lastLearnedAt)}</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          {next !== null && (
            <button type="button" onClick={() => void more()} className={`${btn} mt-4`}>
              {A.loadMore}
            </button>
          )}
        </Section>

        <ResetPassword />
      </div>
    </>
  );
}
