"use client";

import { useSyncExternalStore } from "react";
import { dayKey } from "./quiz-store";

/**
 * Words of «Soʻz boyligi» the learner has practised (2026-12-08), in this browser's localStorage only — not in backups
 * or the account yet. Each word sits in a box: a word the learner knew comes back after 1, 3, 7, 14 and 30 days, a word
 * they did not know comes back today. From the third box on, a word counts as learned.
 */

export interface WordState {
  /** 0 = not known yet, 1–5 = known that many times in a row (on different days) */
  box: number;
  /** local date "YYYY-MM-DD" from which it is asked again */
  due: string;
}

export type VocabData = Record<string, WordState>;

const KEY = "xarita:sozlar:v1";
const EMPTY: VocabData = {};
/** days until the next question, by the box a word has just reached */
const DAYS = [0, 1, 3, 7, 14, 30];
const MAX_BOX = DAYS.length - 1;
/** a word in this box or higher counts as learned */
export const LEARNED_BOX = 3;

const WORD_KEY = /^[a-z0-9-]{1,40}:[a-z0-9-]{1,60}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** The stored key of a word: its set and its English, as a slug ("family:brother", "my-day:brush-your-teeth"). */
export const wordKey = (setId: string, en: string) =>
  `${setId}:${en
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;

let cache: VocabData = EMPTY;
let cacheRaw: string | null | undefined;
let memoryOnly = false;
const listeners = new Set<() => void>();

function parse(raw: string | null): VocabData {
  if (!raw) return EMPTY;
  try {
    const d: unknown = JSON.parse(raw);
    const words = d && typeof d === "object" && !Array.isArray(d) ? (d as { words?: unknown }).words : null;
    if (!words || typeof words !== "object" || Array.isArray(words)) return EMPTY;
    const out: VocabData = {};
    for (const [k, v] of Object.entries(words)) {
      if (!WORD_KEY.test(k) || !v || typeof v !== "object") continue;
      const { box, due } = v as { box?: unknown; due?: unknown };
      if (Number.isInteger(box) && (box as number) >= 0 && (box as number) <= MAX_BOX && typeof due === "string" && DATE.test(due)) out[k] = { box: box as number, due };
    }
    return out;
  } catch {
    return EMPTY;
  }
}

function read(): VocabData {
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

function write(next: VocabData) {
  cache = next;
  cacheRaw = JSON.stringify({ version: 1, words: next });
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

/** The practised words; empty on the server and during hydration. */
export function useVocabData(): VocabData {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export const vocabActions = {
  /**
   * The learner knew the word or not. Not known → back to box 0, asked again today. Known → the next box, but only
   * when the word is new or due: knowing it twice on one day does not move it twice.
   */
  grade(key: string, knew: boolean) {
    if (!WORD_KEY.test(key)) return;
    const cur = read();
    const w = cur[key];
    const today = dayKey();
    let next: WordState;
    if (!knew) next = { box: 0, due: today };
    else if (!w) next = { box: 1, due: dayKey(DAYS[1]) };
    else if (w.due <= today) {
      const box = Math.min(w.box + 1, MAX_BOX);
      next = { box, due: dayKey(DAYS[box]) };
    } else return;
    write({ ...cur, [key]: next });
  },
  clear() {
    write(EMPTY);
  },
};
