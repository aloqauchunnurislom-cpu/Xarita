"use client";

import { useState, type CSSProperties } from "react";
import { t } from "@/i18n";
import { HABIT_YEAR as Y, habits, type Habit } from "@/content/habits/2027";
import { dateKey, habitActions, todayKey, useHabitMarks, type HabitMarks } from "@/lib/habits-store";
import { lineColor, softLine } from "@/lib/lines";
import { useHydrated } from "@/lib/user-store";

const tx = t.habits;

/** Season colours of the year's line: winter blue, spring green, summer gold, autumn red. */
const SEASON = [3, 3, 2, 2, 2, 1, 1, 1, 0, 0, 0, 3];
const colorOf = (m: number) => lineColor(SEASON[m]);

type DayState = "done" | "missed" | "empty" | "future" | "rest";

const daysIn = (m: number) => new Date(Y, m + 1, 0).getDate();
/** ISO weekday 1 (Monday) … 7 (Sunday). */
const isoDay = (m: number, d: number) => ((new Date(Y, m, d).getDay() + 6) % 7) + 1;
const counts = (h: Habit, m: number, d: number) => !h.days || h.days.includes(isoDay(m, d));

function dayState(m: number, d: number, marks: HabitMarks, today: string | null): DayState {
  if (!counts(habits[m], m, d)) return "rest";
  const key = dateKey(Y, m, d);
  if (!today || key > today) return "future";
  return marks[key] ?? "empty";
}

interface MonthStats {
  done: number;
  missed: number;
  /** Days that count and have come (today included). */
  passed: number;
  rate: number | null;
  streak: number;
  best: number;
}

function monthStats(m: number, marks: HabitMarks, today: string | null): MonthStats {
  let done = 0, missed = 0, passed = 0, run = 0, best = 0;
  for (let d = 1; d <= daysIn(m); d++) {
    const s = dayState(m, d, marks, today);
    if (s === "rest" || s === "future") continue;
    passed++;
    if (s === "done") {
      done++;
      run++;
      best = Math.max(best, run);
    } else if (s === "missed") {
      missed++;
      run = 0;
    } else if (dateKey(Y, m, d) !== today) run = 0; // today not marked yet: the streak still stands
  }
  return { done, missed, passed, rate: passed ? Math.round((done / passed) * 100) : null, streak: run, best };
}

const NEXT: Record<"done" | "missed" | "empty", "done" | "missed" | null> = { empty: "done", done: "missed", missed: null };

/** «Yoʻl 2027»: today's card, the 12 months as stations, and the chosen month's habit with its calendar. */
export function HabitYear() {
  const hydrated = useHydrated();
  const marks = useHabitMarks();
  const now = hydrated ? new Date() : null;
  const today = now ? todayKey(now) : null;
  const year = now?.getFullYear() ?? null;
  const thisMonth = year === Y ? now!.getMonth() : null;
  const [picked, setPicked] = useState<number | null>(null);
  const month = picked ?? thisMonth ?? (year !== null && year > Y ? 11 : 0);

  const stats = habits.map((_, m) => monthStats(m, marks, today));
  const yearDone = stats.reduce((n, s) => n + s.done, 0);

  return (
    <div className="mt-8 space-y-10">
      <TodayCard now={now} today={today} marks={marks} />

      <section aria-labelledby="habit-months">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="habit-months" className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
            {tx.stations}
          </h2>
          {yearDone > 0 && <p className="text-sm font-semibold text-ink-2">{tx.yearTotal(yearDone)}</p>}
        </div>
        <ol className="mt-4 grid grid-cols-3 gap-y-5 sm:grid-cols-4 lg:grid-cols-6">
          {habits.map((h, m) => (
            <li key={h.id} className="relative">
              <Station
                m={m}
                habit={h}
                stats={stats[m]}
                selected={m === month}
                current={m === thisMonth}
                first={m === 0}
                last={m === habits.length - 1}
                onPick={() => setPicked(m)}
              />
            </li>
          ))}
        </ol>
      </section>

      <MonthPanel key={month} m={month} marks={marks} today={today} stats={stats[month]} />
    </div>
  );
}

function TodayCard({ now, today, marks }: { now: Date | null; today: string | null; marks: HabitMarks }) {
  if (!now || !today) return <div className="h-32 rounded-2xl border border-rule bg-card" aria-hidden="true" />;
  const year = now.getFullYear();
  if (year !== Y) {
    const before = year < Y;
    const left = Math.ceil((new Date(Y, 0, 1).getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86_400_000);
    return (
      <div className="rounded-2xl border border-rule bg-card p-5 sm:p-6">
        <p className="text-lg font-bold text-ink sm:text-xl">{before ? tx.countdown(left) : tx.finished}</p>
        {before && (
          <p className="mt-2 text-ink-2">
            {tx.countdownText} <span className="font-semibold text-ink">{habits[0].title}.</span>
          </p>
        )}
      </div>
    );
  }
  const m = now.getMonth();
  const d = now.getDate();
  const h = habits[m];
  const c = colorOf(m);
  const mark = marks[today];
  const rest = !counts(h, m, d);
  const set = (v: "done" | "missed") => habitActions.setMark(today, mark === v ? null : v);
  return (
    <div className="rounded-2xl border-2 bg-card p-5 sm:p-6" style={{ borderColor: c.base }}>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{tx.today(tx.date(d, tx.months[m]))}</p>
      <p className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">{h.title}</p>
      {rest ? (
        <p className="mt-3 text-ink-2">{tx.restToday}</p>
      ) : (
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            aria-pressed={mark === "done"}
            onClick={() => set("done")}
            title={mark === "done" ? tx.clear : undefined}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 px-5 text-base font-bold transition-colors"
            style={mark === "done" ? { background: c.base, borderColor: c.base, color: c.fg } : { borderColor: c.base, color: "var(--ink)" }}
          >
            <span aria-hidden="true">✓</span> {tx.done}
          </button>
          <button
            type="button"
            aria-pressed={mark === "missed"}
            onClick={() => set("missed")}
            title={mark === "missed" ? tx.clear : undefined}
            className={`inline-flex min-h-12 items-center gap-2 rounded-full border-2 px-5 text-base font-bold transition-colors ${
              mark === "missed" ? "border-danger bg-danger text-paper" : "border-rule-2 text-ink-2 hover:border-danger hover:text-danger"
            }`}
          >
            <span aria-hidden="true">✕</span> {tx.missed}
          </button>
        </div>
      )}
    </div>
  );
}

function Station(props: {
  m: number;
  habit: Habit;
  stats: MonthStats;
  selected: boolean;
  current: boolean;
  first: boolean;
  last: boolean;
  onPick: () => void;
}) {
  const { m, habit, stats, selected, current, first, last, onPick } = props;
  const c = colorOf(m);
  const pct = stats.rate ?? 0;
  const ring: CSSProperties = {
    background: stats.passed ? `conic-gradient(${c.base} ${pct * 3.6}deg, ${softLine(c)} 0)` : softLine(c),
  };
  return (
    <>
      {/* the year's line runs through every station */}
      <span aria-hidden="true" className="absolute top-[22px] h-1.5" style={{ left: first ? "50%" : 0, right: last ? "50%" : 0, background: c.base }} />
      <button
        type="button"
        onClick={onPick}
        aria-pressed={selected}
        className={`relative flex w-full flex-col items-center px-1.5 pb-2 text-center transition-colors ${selected ? "" : "opacity-90 hover:opacity-100"}`}
      >
        <span className="relative grid h-[50px] w-[50px] place-items-center rounded-full" style={ring}>
          <span
            className={`grid h-[38px] w-[38px] place-items-center rounded-full text-sm font-extrabold ${selected ? "bg-ink text-paper" : "bg-card text-ink"}`}
          >
            {stats.passed ? `${pct}%` : m + 1}
          </span>
        </span>
        <span className={`mt-2 text-sm font-bold ${selected ? "text-ink" : "text-ink-2"}`}>{tx.months[m]}</span>
        <span className="mt-0.5 line-clamp-2 text-xs leading-snug text-ink-3">{habit.title}</span>
        {current && (
          <span className="mt-1.5 rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold text-paper">{tx.now}</span>
        )}
        {selected && <span aria-hidden="true" className="absolute inset-x-4 -bottom-1 h-0.5 rounded-full bg-ink" />}
      </button>
    </>
  );
}

function MonthPanel({ m, marks, today, stats }: { m: number; marks: HabitMarks; today: string | null; stats: MonthStats }) {
  const h = habits[m];
  const c = colorOf(m);
  const lead = isoDay(m, 1) - 1;
  const cycle = (d: number, s: DayState) => {
    if (s === "future" || s === "rest") return;
    habitActions.setMark(dateKey(Y, m, d), NEXT[s]);
  };

  return (
    <section aria-labelledby="habit-title" className="grid gap-8 rounded-3xl border border-rule bg-card p-5 sm:p-7 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
      <div>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-3">
          <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: c.base, color: c.fg }}>
            {tx.station(m)}
          </span>
          {tx.months[m]} {Y}
        </p>
        <h2 id="habit-title" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
          {h.title}
        </h2>
        <p lang="en" className="mt-1 italic text-ink-3">
          {h.en}
        </p>
        {h.days && <p className="mt-2 text-sm font-semibold text-ink-2">{tx.weekly}</p>}

        <h3 className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{tx.why}</h3>
        <p className="mt-1.5 text-ink-2">{h.why}</p>

        <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{tx.how}</h3>
        <ol className="mt-2 space-y-2">
          {h.steps.map((s, i) => (
            <li key={s} className="flex gap-3 text-ink-2">
              <span
                aria-hidden="true"
                className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 text-xs font-bold text-ink"
                style={{ borderColor: c.base }}
              >
                {i + 1}
              </span>
              <span>{s}</span>
            </li>
          ))}
        </ol>

        <div className="mt-5 rounded-xl border border-dashed border-rule-2 px-4 py-3">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{tx.min}</p>
          <p className="mt-1 font-semibold text-ink">{h.min}</p>
        </div>
        {m > 0 && <p className="mt-5 text-sm text-ink-3">{tx.keep}</p>}
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{tx.calendar}</h3>
        <div className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2" role="group" aria-label={`${tx.calendar}: ${tx.months[m]}`}>
          {tx.weekdays.map((w) => (
            <span key={w} aria-hidden="true" className="pb-1 text-center text-xs font-bold text-ink-3">
              {w}
            </span>
          ))}
          {Array.from({ length: lead }, (_, i) => (
            <span key={`x${i}`} aria-hidden="true" />
          ))}
          {Array.from({ length: daysIn(m) }, (_, i) => {
            const d = i + 1;
            const s = dayState(m, d, marks, today);
            const isToday = dateKey(Y, m, d) === today;
            const locked = s === "future" || s === "rest";
            const style: CSSProperties | undefined =
              s === "done" ? { background: c.base, borderColor: c.base, color: c.fg } : undefined;
            const cls =
              s === "done"
                ? ""
                : s === "missed"
                  ? "border-danger text-danger bg-paper"
                  : s === "empty"
                    ? "border-rule-2 bg-paper text-ink hover:border-ink"
                    : s === "rest"
                      ? "border-transparent text-ink-3"
                      : "border-dashed border-rule text-ink-3";
            return (
              <button
                key={d}
                type="button"
                disabled={locked}
                onClick={() => cycle(d, s)}
                aria-label={`${tx.date(d, tx.months[m])}: ${tx.state[s]}`}
                className={`relative flex aspect-square min-h-10 flex-col items-center justify-center rounded-lg border-2 text-sm font-bold transition-colors disabled:cursor-default ${cls} ${
                  isToday ? "outline outline-2 outline-offset-2 outline-ink" : ""
                }`}
                style={style}
              >
                <span>{d}</span>
                {(s === "done" || s === "missed") && (
                  <span aria-hidden="true" className="text-[11px] leading-none">
                    {s === "done" ? "✓" : "✕"}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-ink-3">{tx.calendarHint}</p>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label={tx.stat.done} value={tx.days(stats.done)} />
          <Stat label={tx.stat.missed} value={tx.days(stats.missed)} />
          <Stat label={tx.stat.rate} value={stats.rate === null ? "—" : `${stats.rate}%`} />
          <Stat label={`${tx.stat.streak} · ${tx.stat.best}`} value={`${stats.streak} · ${stats.best}`} />
        </dl>
        <p className="mt-4 text-xs text-ink-3">{tx.local}</p>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-rule bg-paper px-3 py-2.5">
      <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">{label}</dt>
      <dd className="mt-0.5 text-lg font-extrabold text-ink">{value}</dd>
    </div>
  );
}
