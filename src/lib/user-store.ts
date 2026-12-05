"use client";

import { useSyncExternalStore } from "react";
import { LINE_COUNT } from "./lines";
import { migrateMapProgress } from "@/map/progress";
import { SURVEY_ORDER, SURVEY_VERSION, isAnswer, type SurveyAnswers, type SurveyRecord } from "./survey";
import { defaultReminders, sanitizeReminders, type ReminderSettings } from "./reminders";

/**
 * The learner's profile and progress, kept in this browser's localStorage.
 *
 * There is no server yet, so this is NOT an account: no password, and clearing
 * site data removes it. Nothing leaves the device, except — once the learner links
 * the Telegram bot — the reminder settings and a progress summary (BotSync). Components only use
 * `useUserData()` and `userActions`, so a real backend can replace the
 * storage later without touching the UI.
 */

export interface Profile {
  name: string;
  /** Avatar colour: an index into the line palette (see src/lib/lines.ts). */
  avatar: number;
  /** Level the learner says they are at (a level id of the subject), or null = not sure yet. */
  levelId: string | null;
  /** Daily goal, minutes. */
  goalMinutes: number;
  /** ISO date-time the profile was created. */
  createdAt: string;
}

export interface UserData {
  profile: Profile | null;
  /** Answers to the welcome survey (asked once after the profile is created); null = not answered yet. */
  survey: SurveyRecord | null;
  /** subject id → topic id → ISO date-time it was marked as learned. */
  progress: Record<string, Record<string, string>>;
  /** Telegram reminders (time, days, link to the bot); null = never set up. Device-only, not in backups. */
  reminders: ReminderSettings | null;
}

const KEY = "xarita:user:v1";
const EMPTY: UserData = { profile: null, survey: null, progress: {}, reminders: null };

let cache: UserData = EMPTY;
let cacheRaw: string | null | undefined;
/** True when localStorage is unavailable (private mode etc.): keep data in memory for this visit. */
let memoryOnly = false;
const listeners = new Set<() => void>();

/** Subject / topic ids as stored keys: URL slugs only. */
const SLUG_KEY = /^[a-z0-9][a-z0-9-]{0,63}$/;
const SAFE_KEY = { test: (k: string) => SLUG_KEY.test(k) && !(k in Object.prototype) };
const isDate = (v: unknown): v is string => typeof v === "string" && !Number.isNaN(Date.parse(v));
const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/**
 * Turns anything (stored JSON, an imported backup file, data from an older
 * version) into valid `UserData`, dropping whatever does not fit. Returns null
 * when it is not user data at all.
 */
function sanitize(d: unknown): UserData | null {
  if (!isRecord(d)) return null;
  const p = isRecord(d.profile) ? d.profile : null;
  const name = typeof p?.name === "string" ? p.name.trim().replace(/\s+/g, " ").slice(0, 40) : "";
  const profile: Profile | null =
    p && name
      ? {
          name,
          avatar: Number.isInteger(p.avatar) && (p.avatar as number) >= 0 && (p.avatar as number) < LINE_COUNT ? (p.avatar as number) : 0,
          levelId: typeof p.levelId === "string" ? p.levelId : null,
          goalMinutes: Number.isFinite(p.goalMinutes) ? Math.min(240, Math.max(5, Math.round(p.goalMinutes as number))) : 15,
          createdAt: isDate(p.createdAt) ? p.createdAt : new Date().toISOString(),
        }
      : null;
  const progress: UserData["progress"] = {};
  if (isRecord(d.progress)) {
    for (const [subject, topics] of Object.entries(d.progress)) {
      // ids are URL slugs; anything else (e.g. "__proto__" from a crafted backup file) is dropped
      if (!isRecord(topics) || !SAFE_KEY.test(subject)) continue;
      progress[subject] = {};
      for (const [topic, at] of Object.entries(topics)) {
        if (isDate(at) && SAFE_KEY.test(topic)) progress[subject][topic] = at;
      }
    }
  }
  migrateMapProgress(progress);
  return { profile, survey: sanitizeSurvey(d.survey), progress, reminders: sanitizeReminders(d.reminders) };
}

function sanitizeSurvey(v: unknown): SurveyRecord | null {
  if (!isRecord(v) || !isRecord(v.answers)) return null;
  const a = v.answers;
  if (!SURVEY_ORDER.every((q) => isAnswer(q, a[q]))) return null;
  return {
    version: typeof v.version === "number" ? v.version : SURVEY_VERSION,
    answers: { aiUse: a.aiUse, duration: a.duration, selfLevel: a.selfLevel } as SurveyAnswers,
    answeredAt: isDate(v.answeredAt) ? v.answeredAt : new Date().toISOString(),
  };
}

function parse(raw: string | null): UserData {
  if (!raw) return EMPTY;
  try {
    return sanitize(JSON.parse(raw)) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

/** Marker of a backup file, so random JSON is not taken for one. */
const BACKUP_FORMAT = "xarita-backup";

function read(): UserData {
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

function write(next: UserData) {
  cache = next;
  cacheRaw = JSON.stringify(next);
  try {
    window.localStorage.setItem(KEY, cacheRaw);
  } catch {
    memoryOnly = true;
  }
  listeners.forEach((l) => l());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  // another tab changed the data
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

/** Profile + progress. On the server and during hydration it is empty. */
export function useUserData(): UserData {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** False on the server and during hydration, true afterwards (to avoid showing "logged out" UI too early). */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export const userActions = {
  /** Create or update the profile (keeps the original creation date). */
  saveProfile(input: Omit<Profile, "createdAt">) {
    const cur = read();
    write({ ...cur, profile: { ...input, createdAt: cur.profile?.createdAt ?? new Date().toISOString() } });
  },
  /**
   * Remove the profile (and its survey answers and reminder link); progress stays on this device.
   * The caller tells the bot to forget the link first (see ProfileView).
   */
  signOut() {
    write({ ...read(), profile: null, survey: null, reminders: null });
  },
  /** Change reminder settings (creates them with defaults on first use). `null` removes them. */
  setReminders(patch: Partial<ReminderSettings> | null) {
    const cur = read();
    write({ ...cur, reminders: patch === null ? null : { ...(cur.reminders ?? defaultReminders()), ...patch } });
  },
  /**
   * Save the welcome survey. The self-assessed level also becomes the profile's level
   * (the map starts "Keyingi bekat" from it); "unsure" leaves the level unknown.
   */
  saveSurvey(answers: SurveyAnswers) {
    const cur = read();
    const levelId = answers.selfLevel === "unsure" ? null : answers.selfLevel;
    write({
      ...cur,
      profile: cur.profile ? { ...cur.profile, levelId } : cur.profile,
      survey: { version: SURVEY_VERSION, answers, answeredAt: new Date().toISOString() },
    });
  },
  setTopicDone(subjectId: string, topicId: string, done: boolean) {
    const cur = read();
    const topics = { ...(cur.progress[subjectId] ?? {}) };
    if (done) topics[topicId] = new Date().toISOString();
    else delete topics[topicId];
    write({ ...cur, progress: { ...cur.progress, [subjectId]: topics } });
  },
  resetProgress() {
    write({ ...read(), progress: {} });
  },
  /** Everything stored on this device as a JSON backup file's text. */
  exportBackup(): string {
    // the reminder link code is a credential for this device: it stays out of backup files
    const { reminders: _device, ...data } = read();
    void _device;
    return JSON.stringify({ format: BACKUP_FORMAT, version: 1, exportedAt: new Date().toISOString(), ...data }, null, 2);
  },
  /**
   * Restores a backup made by `exportBackup` (e.g. on another device). Nothing is
   * lost: learned topics are merged (the earlier date wins), and the backup's
   * profile is used only if there is none here. Returns the number of learned
   * topics added, or null when the text is not a XARITA backup.
   */
  importBackup(text: string): number | null {
    let raw: unknown;
    try {
      raw = JSON.parse(text);
    } catch {
      return null;
    }
    if (!isRecord(raw) || raw.format !== BACKUP_FORMAT) return null;
    const incoming = sanitize(raw);
    if (!incoming) return null;
    const cur = read();
    const { progress, added } = mergeProgress(cur.progress, incoming.progress);
    write({ profile: cur.profile ?? incoming.profile, survey: cur.survey ?? incoming.survey, progress, reminders: cur.reminders });
    return added;
  },

  /* ---- Google account (src/lib/account.ts): profile + survey + progress follow the account ---- */

  /** What is kept in the account: everything but the reminders (their link code belongs to this device). */
  accountSnapshot(): AccountData {
    const { profile, survey, progress } = read();
    return { profile, survey, progress };
  },
  /** The account was saved on another device and nothing changed here since: take it as it is. */
  adoptAccount(remote: unknown) {
    const incoming = sanitize(remote);
    if (!incoming) return;
    write({ ...incoming, reminders: read().reminders });
  },
  /**
   * Both sides changed (or this device signs in to the account for the first time): keep everything —
   * learned topics are merged (the earlier date wins); the account's profile and survey win when both have one.
   */
  mergeAccount(remote: unknown) {
    const incoming = sanitize(remote);
    if (!incoming) return;
    const cur = read();
    const { progress } = mergeProgress(cur.progress, incoming.progress);
    write({ profile: incoming.profile ?? cur.profile, survey: incoming.survey ?? cur.survey, progress, reminders: cur.reminders });
  },
  /** Signing out of the account: nothing of it stays on this (maybe shared) device. */
  clearAll() {
    write(EMPTY);
  },
};

export type AccountData = Pick<UserData, "profile" | "survey" | "progress">;

function mergeProgress(a: UserData["progress"], b: UserData["progress"]): { progress: UserData["progress"]; added: number } {
  const progress: UserData["progress"] = { ...a };
  let added = 0;
  for (const [subject, topics] of Object.entries(b)) {
    const merged = { ...(progress[subject] ?? {}) };
    for (const [topic, at] of Object.entries(topics)) {
      if (!merged[topic]) added++;
      if (!merged[topic] || Date.parse(at) < Date.parse(merged[topic])) merged[topic] = at;
    }
    progress[subject] = merged;
  }
  return { progress, added };
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

/** Consecutive days (ending today or yesterday) on which at least one topic was marked as learned. */
export function currentStreak(progress: UserData["progress"], now = new Date()): number {
  const days = new Set<string>();
  for (const topics of Object.values(progress)) {
    for (const at of Object.values(topics)) {
      const d = new Date(at);
      if (!Number.isNaN(d.getTime())) days.add(dayKey(d));
    }
  }
  const cursor = new Date(now);
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
