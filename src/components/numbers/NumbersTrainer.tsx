"use client";

import { useEffect, useState } from "react";
import { Chips, RoundBar, shuffle } from "@/components/practice/ui";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { MONTHS, MONTHS_UZ, dateWords, numberWords, timeWords, yearWords } from "@/content/numbers/english";
import { t } from "@/i18n";
import { speak, useCanSpeak } from "@/lib/speech";

type Mode = "number" | "time" | "date" | "listen";
const ROUND = 10;

interface Choice {
  kind: "choice";
  /** what is shown (digits, a clock time, an Uzbek date) */
  show: string;
  ask: string;
  options: string[];
  answer: string;
}
interface Typed {
  kind: "typed";
  /** what the device says */
  say: string;
  answer: string;
}
type Question = Choice | Typed;

const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
/** 12600 → "12 600" (the way numbers are grouped in Uzbek and British print alike) */
const grouped = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/** 13 ↔ 30, 14 ↔ 40 … 19 ↔ 90 in the last two digits: the pair learners mishear most. */
function teenTy(n: number): number | null {
  const last = n % 100;
  if (last >= 13 && last <= 19) return n - last + (last - 10) * 10;
  if (last >= 30 && last % 10 === 0) return n - last + 10 + last / 10;
  return null;
}

/** Two other numbers that look or sound close to `n`. */
function nearNumbers(n: number): number[] {
  const s = String(n);
  const out = new Set<number>();
  const pair = teenTy(n);
  if (pair !== null) out.add(pair);
  for (let i = 0; i < s.length - 1 && out.size < 4; i++) {
    if (s[i] === s[i + 1]) continue;
    const d = s.split("");
    [d[i], d[i + 1]] = [d[i + 1], d[i]];
    if (d[0] !== "0") out.add(Number(d.join("")));
  }
  for (let guard = 0; out.size < 3 && guard < 50; guard++) {
    const d = s.split("");
    const i = rnd(0, d.length - 1);
    d[i] = String((Number(d[i]) + rnd(1, 8)) % 10);
    if (d[0] !== "0") out.add(Number(d.join("")));
  }
  out.delete(n);
  const list = [...out];
  return pair !== null ? [pair, ...shuffle(list.filter((x) => x !== pair))].slice(0, 2) : shuffle(list).slice(0, 2);
}

function pickNumber(): number {
  const r = Math.random();
  if (r < 0.35) return rnd(11, 99);
  if (r < 0.65) return rnd(100, 999);
  if (r < 0.9) return rnd(1000, 99_999);
  return rnd(100_000, 9_999_999);
}

const T = t.practice.numbers;

function numberQuestion(): Choice {
  const n = pickNumber();
  return { kind: "choice", show: grouped(n), ask: T.askNumber, options: shuffle([n, ...nearNumbers(n)].map(numberWords)), answer: numberWords(n) };
}

function timeQuestion(): Choice {
  const h = rnd(1, 12);
  const m = rnd(0, 11) * 5;
  const right = timeWords(h, m);
  const others =
    m === 0
      ? [timeWords(h + 1, 0), timeWords(h, 30)]
      : m === 30
        ? [timeWords(h - 1, 30), timeWords(h + 1, 30)]
        : // past ↔ to mixed up, and "to" with the wrong hour (7:45 is NOT "quarter to seven")
          [timeWords(h, 60 - m), timeWords(m < 30 ? h + 1 : h - 1, m)];
  return { kind: "choice", show: `${h}:${String(m).padStart(2, "0")}`, ask: T.askTime, options: shuffle([...new Set([right, ...others])]), answer: right };
}

const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
/** months whose names learners mix up: March / May, June / July … */
const NEAR_MONTH = [1, 0, 4, 2, 2, 6, 5, 8, 7, 10, 9, 10];

function dateQuestion(): Choice {
  const m = rnd(0, 11);
  const d = rnd(1, DAYS[m]);
  const right = dateWords(d, m);
  const others = [`the ${numberWords(d)} of ${MONTHS[m]}`, dateWords(Math.min(d, DAYS[NEAR_MONTH[m]]), NEAR_MONTH[m])];
  return { kind: "choice", show: `${d}-${MONTHS_UZ[m]}`, ask: T.askDate, options: shuffle([right, ...others]), answer: right };
}

function listenQuestion(): Typed {
  const r = Math.random();
  if (r < 0.2) {
    const y = rnd(1950, 2030);
    return { kind: "typed", say: yearWords(y), answer: String(y) };
  }
  // teens and tens first: thirteen / thirty is the classic trap
  const n = r < 0.6 ? (Math.random() < 0.5 ? rnd(13, 19) : rnd(3, 9) * 10) + (Math.random() < 0.3 ? rnd(1, 9) * 100 : 0) : rnd(100, 9999);
  return { kind: "typed", say: numberWords(n), answer: String(n) };
}

const make: Record<Mode, () => Question> = { number: numberQuestion, time: timeQuestion, date: dateQuestion, listen: listenQuestion };

/** Numbers, times and dates (2026-12-08): rounds of ten questions, made fresh on every start (never on the server). */
export function NumbersTrainer({ lang }: { lang: string }) {
  const canSpeak = useCanSpeak();
  const modes: Mode[] = canSpeak ? ["number", "time", "date", "listen"] : ["number", "time", "date"];
  const [mode, setMode] = useState<Mode>("number");
  const shown = modes.includes(mode) ? mode : "number";
  return (
    <div>
      <Chips label={T.modeLabel} options={modes} value={shown} onChange={setMode} name={(m) => T.modes[m]} />
      <p className="mt-2 text-sm text-ink-3">{T.modeHints[shown]}</p>
      <div className="mt-5" key={shown}>
        <Round mode={shown} lang={lang} />
      </div>
    </div>
  );
}

function Round({ mode, lang }: { mode: Mode; lang: string }) {
  const [round, setRound] = useState<Question[] | null>(null);
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(0);
  const start = () => {
    setRound(Array.from({ length: ROUND }, make[mode]));
    setI(0);
    setOk(0);
  };
  const button = "rounded-full bg-ink px-5 py-2.5 font-semibold text-paper";

  if (!round)
    return (
      <div className="rounded-2xl border border-rule bg-card p-6">
        <button type="button" onClick={start} className={button}>
          {t.practice.start}
        </button>
      </div>
    );
  if (i >= round.length)
    return (
      <div className="rounded-2xl border border-rule bg-card p-6" role="status">
        <p className="text-lg font-bold text-ink">{t.practice.score(ok, round.length)}</p>
        <button type="button" onClick={start} className={`${button} mt-4`}>
          {t.practice.again}
        </button>
      </div>
    );

  const q = round[i];
  const next = (right: boolean) => {
    if (right) setOk((n) => n + 1);
    setI((n) => n + 1);
  };
  return (
    <div className="rounded-2xl border border-rule bg-card p-5 sm:p-7">
      <RoundBar i={i} n={round.length} level="A1" />
      {q.kind === "choice" ? <ChoiceCard key={i} q={q} lang={lang} onDone={next} /> : <TypedCard key={i} q={q} lang={lang} onDone={next} />}
    </div>
  );
}

function ChoiceCard({ q, lang, onDone }: { q: Choice; lang: string; onDone: (right: boolean) => void }) {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div className="mt-6">
      <p className="text-sm font-semibold text-ink-3">{q.ask}</p>
      <p className="tabular mt-1 text-4xl font-extrabold tracking-tight text-ink">{q.show}</p>
      <ul className="mt-5 grid gap-2">
        {q.options.map((o) => {
          const state = picked === null ? "" : o === q.answer ? "border-ok" : o === picked ? "border-danger" : "opacity-60";
          return (
            <li key={o}>
              <button
                type="button"
                lang={lang}
                disabled={picked !== null}
                onClick={() => setPicked(o)}
                className={`w-full rounded-xl border-2 px-4 py-3 text-left text-lg transition-colors disabled:cursor-default ${picked === null ? "border-rule hover:border-ink" : state}`}
              >
                {o}
              </button>
            </li>
          );
        })}
      </ul>
      {picked !== null && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4" aria-live="polite">
          <p className={`flex items-center gap-1 font-bold ${picked === q.answer ? "text-ok" : "text-danger"}`}>
            {picked === q.answer ? T.right : T.wrong}
            <span lang={lang} className="text-ink">
              {picked === q.answer ? "" : q.answer}
            </span>
            <SpeakButton text={q.answer} />
          </p>
          <button type="button" onClick={() => onDone(picked === q.answer)} className="rounded-full bg-ink px-5 py-2.5 font-semibold text-paper">
            {t.practice.next} <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}

function TypedCard({ q, lang, onDone }: { q: Typed; lang: string; onDone: (right: boolean) => void }) {
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(false);
  const good = value.replace(/[\s,.]/g, "") === q.answer;
  // each new number is said once by itself (the learner has just pressed Start / Next)
  useEffect(() => speak(q.say), [q.say]);
  return (
    <form
      className="mt-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (!checked) {
          if (value.trim()) setChecked(true);
        } else onDone(good);
      }}
    >
      <p className="text-sm font-semibold text-ink-3">{T.askListen}</p>
      <button type="button" onClick={() => speak(q.say)} className="mt-3 inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 font-semibold text-ink">
        <span aria-hidden="true">▶</span> {T.listen}
      </button>
      <label className="mt-5 block">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">{T.typeLabel}</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          readOnly={checked}
          inputMode="numeric"
          autoComplete="off"
          className={`tabular mt-1 w-full max-w-xs rounded-xl border-2 bg-paper px-3 py-2.5 text-2xl font-bold text-ink outline-none focus:border-ink ${checked ? (good ? "border-ok" : "border-danger") : "border-rule"}`}
        />
      </label>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
        <p className={`font-semibold ${good ? "text-ok" : "text-danger"}`}>
          {checked && (
            <>
              {good ? T.right : T.wrong} <span className="tabular text-ink">{grouped(Number(q.answer))}</span> —{" "}
              <span lang={lang} className="text-ink-2">
                {q.say}
              </span>
            </>
          )}
        </p>
        <button type="submit" className="rounded-full bg-ink px-5 py-2.5 font-semibold text-paper">
          {checked ? (
            <>
              {t.practice.next} <span aria-hidden="true">→</span>
            </>
          ) : (
            t.practice.check
          )}
        </button>
      </div>
    </form>
  );
}
