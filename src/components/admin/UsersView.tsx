"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { t } from "@/i18n";
import { adminApi, type AdminStats, type AdminUser } from "@/lib/admin-api";
import { SURVEY_ORDER } from "@/lib/survey";
import { Bar, PageTitle, Section, btn, fmtDate, fmtDays, panel } from "./ui";

const A = t.admin;

function Counts({ counts, label }: { counts: Record<string, number>; label: (k: string) => string }) {
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = Math.max(0, ...entries.map(([, n]) => n));
  return (
    <ul className="space-y-2">
      {entries.map(([k, n]) => (
        <Bar key={k} label={label(k)} value={n} max={max} />
      ))}
    </ul>
  );
}

/** Admin → Foydalanuvchilar: statistics and the learners who linked the bot (bot server data). */
export function UsersView() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [next, setNext] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [q, setQ] = useState("");

  const load = useCallback(async () => {
    setError(false);
    try {
      const [s, u] = await Promise.all([adminApi.stats(), adminApi.users()]);
      setStats(s);
      setUsers(u.users);
      setNext(u.next);
    } catch {
      setError(true);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  async function more() {
    if (!next) return;
    try {
      const u = await adminApi.users(next);
      setUsers((cur) => [...cur, ...u.users]);
      setNext(u.next);
    } catch {
      setError(true);
    }
  }

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return needle ? users.filter((u) => u.chatName.toLowerCase().includes(needle)) : users;
  }, [users, q]);

  if (error)
    return (
      <>
        <PageTitle>{A.usersTitle}</PageTitle>
        <p className="text-sm text-danger">
          {A.loadError}{" "}
          <button type="button" onClick={() => void load()} className={`${btn} ml-2`}>
            {A.retry}
          </button>
        </p>
      </>
    );
  if (!stats) return <p className="text-sm text-ink-3">{A.loading}</p>;

  const surveyLabel = (q: string) => (a: string) => (t.survey.questions[q as keyof typeof t.survey.questions]?.options as Record<string, { label: string }> | undefined)?.[a]?.label ?? a;

  return (
    <>
      <PageTitle>{A.usersTitle}</PageTitle>
      <div className="space-y-5">
        <ul className={`${panel} grid grid-cols-2 md:grid-cols-4`}>
          {[
            [stats.users.linked, A.botStats.linked],
            [stats.users.enabled, A.botStats.enabled],
            [stats.users.active7d, A.botStats.active7d],
            [stats.sent.today, A.botStats.today],
          ].map(([v, l], i) => (
            <li key={String(l)} className={`px-5 py-4 ${i % 2 ? "border-l border-rule" : ""} ${i > 1 ? "border-t border-rule md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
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
                  <Counts counts={stats.survey.answers[qid] ?? {}} label={surveyLabel(qid)} />
                </div>
              ))}
            </div>
          </Section>
          <div className="space-y-5">
            <Section title={A.progressTitle}>
              {Object.entries(stats.progress).map(([subject, counts]) => (
                <Counts key={subject} counts={counts} label={(k) => (k === "done" ? A.finished : k)} />
              ))}
            </Section>
            <Section title={A.hoursTitle}>
              <Counts counts={stats.hours} label={(h) => `${h}:00`} />
            </Section>
          </div>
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
          {users.length === 0 ? (
            <p className="text-sm text-ink-3">{A.noUsers}</p>
          ) : (
            <div className="relative -mx-5 overflow-x-auto">
              <table className="w-full min-w-[44rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-rule text-xs uppercase tracking-[0.12em] text-ink-3">
                    {Object.values(A.cols).map((c) => (
                      <th key={c} scope="col" className="px-5 py-2 font-semibold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {shown.map((u) => (
                    <tr key={u.id}>
                      <td className="px-5 py-2.5 font-semibold text-ink">{u.chatName}</td>
                      <td className="tabular px-5 py-2.5 text-ink-2">{u.subjects.map((s) => `${s.learned}/${s.total}`).join(" · ")}</td>
                      <td className="px-5 py-2.5 text-ink-2">{u.subjects.map((s) => (s.next ? `${s.next.level} · ${s.next.title}` : A.finished)).join(" · ")}</td>
                      <td className="tabular px-5 py-2.5 text-ink-2">{u.enabled ? `${u.time} · ${fmtDays(u.days)}` : A.off}</td>
                      <td className="px-5 py-2.5 text-ink-2">{fmtDate(u.lastLearnedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {next && (
            <button type="button" onClick={() => void more()} className={`${btn} mt-4`}>
              {A.loadMore}
            </button>
          )}
        </Section>
      </div>
    </>
  );
}
