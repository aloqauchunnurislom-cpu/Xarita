"use client";

import { useSyncExternalStore } from "react";
import type { QuizQuestion } from "@/content/lessons/types";

/**
 * Test results and the mistakes notebook («Xatolar daftari», 2026-12-08), kept in this browser's localStorage only —
 * not in backups or the account yet. A finished station or difference test keeps its best and last score; each wrong
 * answer goes to the notebook as a self-contained copy of the question (the notebook page cannot load every lesson)
 * and is asked again later, Leitner style: right today → again tomorrow → again in three days → out. A wrong answer
 * puts it back at the start. Spacing the questions out is what makes them stay (retrieval practice).
 */

/** The share of right answers that counts as passing a test (the lesson's "Oʻrgandim — keyingi bekatga" uses it too). */
export const PASS = 0.7;

export interface QuizResult {
  /** best number of right answers, out of `n` */
  best: number;
  last: number;
  n: number;
  /** ISO date-time of the last finish */
  at: string;
  title: string;
  href: string;
}

export interface Mistake {
  /** the test it came from: a result key ("english:a1-05", "english:farq-a1-a-the") */
  src: string;
  title: string;
  href: string;
  prompt: string;
  uz?: string;
  options: string[];
  answer: number;
  explain: string;
  /** Leitner box: 0 = just missed, 1 = right once, 2 = right twice; the next right answer takes it out */
  box: number;
  /** local date "YYYY-MM-DD" from which it is asked again */
  due: string;
  /** ISO date-time it first went in (the oldest go first when the notebook is full) */
  added: string;
}

export interface QuizData {
  results: Record<string, QuizResult>;
  mistakes: Record<string, Mistake>;
  /** subject id → how many questions left the notebook learned */
  learned: Record<string, number>;
}

/** What a test tells the store about itself; `notebook: false` keeps only the score (reading tests need their text). */
export interface QuizTrack {
  key: string;
  title: string;
  href: string;
  notebook: boolean;
  /** the notebook page of the subject (a link on the result screen) */
  notebookHref: string;
}

const KEY = "xarita:testlar:v1";
const EMPTY: QuizData = { results: {}, mistakes: {}, learned: {} };
const MAX_MISTAKES = 300;
/** days until the next question after a right answer in box 0 and box 1 */
const GAPS = [1, 3];

let cache: QuizData = EMPTY;
let cacheRaw: string | null | undefined;
let memoryOnly = false;
const listeners = new Set<() => void>();

const RESULT_KEY = /^[a-z0-9-]{1,32}:[a-z0-9-]{1,96}$/;
const MISTAKE_KEY = /^[a-z0-9]{1,16}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const str = (v: unknown, max: number) => (typeof v === "string" && v.length > 0 && v.length <= max ? v : null);
const int = (v: unknown, max: number) => (Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max ? (v as number) : null);
/** stored links stay on this site: a path, never a scheme or another host */
const path = (v: unknown) => {
  const s = str(v, 200);
  return s && s.startsWith("/") && !s.startsWith("//") && !s.includes("\\") ? s : null;
};

function sanitize(d: unknown): QuizData {
  if (!isRecord(d)) return EMPTY;
  const results: Record<string, QuizResult> = {};
  if (isRecord(d.results))
    for (const [k, v] of Object.entries(d.results)) {
      if (!RESULT_KEY.test(k) || !isRecord(v)) continue;
      const n = int(v.n, 100);
      const best = int(v.best, 100);
      const last = int(v.last, 100);
      const at = str(v.at, 40);
      const title = str(v.title, 160);
      const href = path(v.href);
      if (n && best !== null && last !== null && best <= n && last <= n && at && title && href) results[k] = { best, last, n, at, title, href };
    }
  const mistakes: Record<string, Mistake> = {};
  if (isRecord(d.mistakes))
    for (const [k, v] of Object.entries(d.mistakes)) {
      if (!MISTAKE_KEY.test(k) || !isRecord(v)) continue;
      const options = Array.isArray(v.options) && v.options.length >= 2 && v.options.length <= 6 ? v.options.map((o) => str(o, 200)) : [];
      const m = {
        src: typeof v.src === "string" && RESULT_KEY.test(v.src) ? v.src : null,
        title: str(v.title, 160),
        href: path(v.href),
        prompt: str(v.prompt, 400),
        explain: str(v.explain, 500),
        answer: int(v.answer, options.length - 1),
        box: int(v.box, 2),
        due: typeof v.due === "string" && DATE.test(v.due) ? v.due : null,
        added: str(v.added, 40),
      };
      if (options.length < 2 || options.some((o) => o === null)) continue;
      if (Object.values(m).some((x) => x === null)) continue;
      const uz = str(v.uz, 400);
      mistakes[k] = { ...(m as Omit<Mistake, "options" | "uz">), options: options as string[], ...(uz ? { uz } : {}) };
    }
  const learned: Record<string, number> = {};
  if (isRecord(d.learned))
    for (const [k, v] of Object.entries(d.learned)) {
      const n = int(v, 1_000_000);
      if (/^[a-z0-9-]{1,32}$/.test(k) && n) learned[k] = n;
    }
  return { results, mistakes, learned };
}

function read(): QuizData {
  if (memoryOnly) return cache;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    memoryOnly = true;
    return cache;
  }
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    let parsed: unknown = null;
    try {
      parsed = raw ? JSON.parse(raw) : null;
    } catch {
      parsed = null;
    }
    cache = sanitize(parsed);
  }
  return cache;
}

function write(next: QuizData) {
  cache = next;
  cacheRaw = JSON.stringify({ version: 1, ...next });
  try {
    window.localStorage.setItem(KEY, cacheRaw);
  } catch {
    memoryOnly = true;
  }
  listeners.forEach((l) => l());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

/** Results and the notebook; empty on the server and during hydration. */
export function useQuizData(): QuizData {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

const pad = (n: number) => String(n).padStart(2, "0");
/** Local date "YYYY-MM-DD", `days` from today. */
export function dayKey(days = 0, now = new Date()): string {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** A short stable id for a question of a test (FNV-1a, base 36): the same question keeps one place in the notebook. */
function questionId(src: string, q: QuizQuestion): string {
  const s = `${src}\n${q.prompt}\n${q.uz ?? ""}\n${q.options[q.answer]}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

/** The subject of a result key ("english:a1-05" → "english"). */
export const subjectOf = (key: string) => key.slice(0, key.indexOf(":"));

/** The notebook's questions of one subject that are asked today (due today or earlier). */
export function dueMistakes(data: QuizData, subjectId: string, today = dayKey()): [string, Mistake][] {
  return Object.entries(data.mistakes).filter(([, m]) => subjectOf(m.src) === subjectId && m.due <= today);
}

export const quizActions = {
  /**
   * A test is finished: its score is kept (best and last) and, when `track.notebook`, every wrong answer goes to the
   * notebook (a question already there starts again from today). Returns the result before this one.
   */
  finish(track: QuizTrack, quiz: QuizQuestion[], answers: (number | null)[]): QuizResult | null {
    if (!RESULT_KEY.test(track.key) || quiz.length === 0) return null;
    const cur = read();
    const prev = cur.results[track.key] ?? null;
    const right = quiz.filter((q, i) => answers[i] === q.answer).length;
    const n = quiz.length;
    const best = prev && prev.n === n ? Math.max(prev.best, right) : right;
    const results = { ...cur.results, [track.key]: { best, last: right, n, at: new Date().toISOString(), title: track.title, href: track.href } };
    let mistakes = cur.mistakes;
    if (track.notebook) {
      mistakes = { ...cur.mistakes };
      const now = new Date().toISOString();
      quiz.forEach((q, i) => {
        if (answers[i] === q.answer) return;
        const id = questionId(track.key, q);
        mistakes[id] = {
          src: track.key,
          title: track.title,
          href: track.href,
          prompt: q.prompt,
          ...(q.uz ? { uz: q.uz } : {}),
          options: q.options,
          answer: q.answer,
          explain: q.explain,
          box: 0,
          due: dayKey(),
          added: mistakes[id]?.added ?? now,
        };
      });
      const ids = Object.keys(mistakes);
      if (ids.length > MAX_MISTAKES)
        ids
          .sort((a, b) => mistakes[a].added.localeCompare(mistakes[b].added))
          .slice(0, ids.length - MAX_MISTAKES)
          .forEach((id) => delete mistakes[id]);
    }
    write({ ...cur, results, mistakes });
    return prev;
  },
  /** A notebook answer: right → the next box (out after the third right answer), wrong → back to the start, today. */
  answer(id: string, right: boolean) {
    const cur = read();
    const m = cur.mistakes[id];
    if (!m) return;
    const mistakes = { ...cur.mistakes };
    let learned = cur.learned;
    if (!right) mistakes[id] = { ...m, box: 0, due: dayKey() };
    else if (m.box >= GAPS.length) {
      delete mistakes[id];
      const subject = subjectOf(m.src);
      learned = { ...learned, [subject]: (learned[subject] ?? 0) + 1 };
    } else mistakes[id] = { ...m, box: m.box + 1, due: dayKey(GAPS[m.box]) };
    write({ ...cur, mistakes, learned });
  },
  /** The learner takes a question out by hand ("I know it now"). */
  remove(id: string) {
    const cur = read();
    if (!cur.mistakes[id]) return;
    const mistakes = { ...cur.mistakes };
    delete mistakes[id];
    write({ ...cur, mistakes });
  },
  /** Everything goes (the account panel's "Natijalarni tozalash"). */
  clear() {
    write(EMPTY);
  },
};
