"use client";

import { useSyncExternalStore } from "react";

/**
 * Daily marks of «Yoʻl 2027» (the habit tracker), kept in this browser's localStorage only —
 * not in backups or the account yet. Every day is "done", "missed" or not marked.
 */

export type HabitMark = "done" | "missed";
/** "YYYY-MM-DD" (local date) → mark. */
export type HabitMarks = Record<string, HabitMark>;

const KEY = "xarita:odatlar:v1";
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const EMPTY: HabitMarks = {};

let cache: HabitMarks = EMPTY;
let cacheRaw: string | null | undefined;
let memoryOnly = false;
const listeners = new Set<() => void>();

function parse(raw: string | null): HabitMarks {
  if (!raw) return EMPTY;
  try {
    const d: unknown = JSON.parse(raw);
    const m = d && typeof d === "object" && !Array.isArray(d) ? (d as { marks?: unknown }).marks : null;
    if (!m || typeof m !== "object" || Array.isArray(m)) return EMPTY;
    const out: HabitMarks = {};
    for (const [k, v] of Object.entries(m)) if (DATE.test(k) && (v === "done" || v === "missed")) out[k] = v;
    return out;
  } catch {
    return EMPTY;
  }
}

function read(): HabitMarks {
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
    cache = parse(raw);
  }
  return cache;
}

function write(next: HabitMarks) {
  cache = next;
  cacheRaw = JSON.stringify({ version: 1, marks: next });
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

/** The marks; empty on the server and during hydration. */
export function useHabitMarks(): HabitMarks {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export const habitActions = {
  /** Mark a day; `null` clears it. */
  setMark(date: string, mark: HabitMark | null) {
    if (!DATE.test(date)) return;
    const next = { ...read() };
    if (mark) next[date] = mark;
    else delete next[date];
    write(next);
  },
};

const pad = (n: number) => String(n).padStart(2, "0");
/** Local date as "YYYY-MM-DD" (month is 0-based). */
export const dateKey = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
export const todayKey = (now = new Date()) => dateKey(now.getFullYear(), now.getMonth(), now.getDate());
