"use client";

/**
 * Admin panel data sources.
 *
 * 1. Bot server admin API (statistics, users, survey, broadcast, log) — contract in docs/telegram-bot.md §8.
 *    Sign-in through Telegram: the panel makes a one-time code, opens t.me/<bot>?start=admin_<code>;
 *    the bot approves it only for the Telegram IDs in its ADMIN_IDS and hands out a short-lived session
 *    token. All protection is on the bot server — this page is public code and holds no secret.
 *    The token lives in sessionStorage (gone when the tab closes).
 * 2. Local file API (/api/admin/…, content + site texts) — only in `npm run dev` on this computer.
 */
import { useSyncExternalStore } from "react";
import { botApiBase as API, botConfigured, botUsername } from "./bot-api";
import { newLinkCode } from "./reminders";

const KEY = "xarita:admin";

/** The editors write files only under `next dev` (the API itself re-checks everything). */
export const localEditing = process.env.NODE_ENV === "development";

export interface AdminSession {
  token: string;
  name: string;
  /** ISO time the bot server will stop accepting the token. */
  expiresAt: string;
}

/* ---------------- session store ---------------- */

const listeners = new Set<() => void>();
let cacheRaw: string | null | undefined;
let cache: AdminSession | null = null;

function readSession(): AdminSession | null {
  let raw: string | null = null;
  try {
    raw = window.sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cache = null;
    try {
      const v = raw ? JSON.parse(raw) : null;
      if (v && typeof v.token === "string" && typeof v.name === "string" && Date.parse(v.expiresAt) > Date.now()) {
        cache = { token: v.token, name: v.name.slice(0, 64), expiresAt: v.expiresAt };
      }
    } catch {
      cache = null;
    }
  }
  return cache;
}

function setSession(s: AdminSession | null) {
  try {
    if (s) window.sessionStorage.setItem(KEY, JSON.stringify(s));
    else window.sessionStorage.removeItem(KEY);
  } catch {
    // storage blocked: the session lasts until reload
  }
  cacheRaw = undefined;
  listeners.forEach((l) => l());
}

export function useAdminSession(): AdminSession | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    readSession,
    () => null,
  );
}

/* ---------------- bot server ---------------- */

export class AdminApiError extends Error {
  constructor(public status: number) {
    super(`admin api ${status}`);
  }
}

async function request<T>(path: string, init: RequestInit & { token?: string } = {}): Promise<T> {
  if (!botConfigured) throw new AdminApiError(0);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(`${API}${path}`, {
      ...init,
      signal: ctrl.signal,
      credentials: "omit",
      headers: {
        ...(init.token ? { Authorization: `Bearer ${init.token}` } : {}),
        ...(init.body ? { "Content-Type": "application/json" } : {}),
      },
    });
    if (res.status === 401) setSession(null); // expired or revoked
    if (!res.ok) throw new AdminApiError(res.status);
    return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
  } catch (e) {
    throw e instanceof AdminApiError ? e : new AdminApiError(0);
  } finally {
    clearTimeout(timer);
  }
}

function authed<T>(path: string, init: RequestInit = {}): Promise<T> {
  const s = readSession();
  if (!s) return Promise.reject(new AdminApiError(401));
  return request<T>(path, { ...init, token: s.token });
}

export const adminLogin = {
  /** A fresh one-time code and the Telegram link that sends it to the bot. */
  start() {
    const code = newLinkCode();
    return { code, link: `https://t.me/${botUsername}?start=admin_${code}` };
  },
  /** "pending" until the admin pressed Start; "denied" when that Telegram account is not an admin. */
  async poll(code: string): Promise<"ok" | "pending" | "denied"> {
    try {
      const s = await request<AdminSession>("/v1/admin/session", { method: "POST", body: JSON.stringify({ code }) });
      if (!s || typeof s.token !== "string") return "pending";
      setSession({ token: s.token, name: String(s.name ?? "Admin"), expiresAt: String(s.expiresAt) });
      return "ok";
    } catch (e) {
      if (e instanceof AdminApiError && e.status === 403) return "denied";
      return "pending";
    }
  },
  async logout() {
    try {
      await authed("/v1/admin/logout", { method: "POST" });
    } catch {
      // the token expires on its own anyway
    }
    setSession(null);
  },
};

/* ---- response shapes (docs/telegram-bot.md §8) ---- */

export type Counts = Record<string, number>;

export interface AdminStats {
  users: { linked: number; enabled: number; active7d: number; finished: number };
  sent: { today: number; week: number; failedWeek: number };
  /** question id → answer id → count */
  survey: { total: number; answers: Record<string, Counts> };
  /** subject id → level code of the next topic → learners ("done" = route finished) */
  progress: Record<string, Counts>;
  /** reminder hour "HH" → learners, to see when people study */
  hours: Counts;
}

export interface AdminUser {
  /** Short opaque id from the bot (not the chat id, not the link code). */
  id: string;
  chatName: string;
  linkedAt: string;
  enabled: boolean;
  time: string;
  days: number[];
  tz: string;
  subjects: { id: string; title: string; learned: number; total: number; next: { title: string; level: string } | null }[];
  lastLearnedAt: string | null;
  streak: number;
  lastSentDate: string | null;
}

export interface LogEntry {
  at: string;
  kind: "reminder" | "test" | "broadcast";
  chatName: string;
  ok: boolean;
  error?: string;
}

export type Audience = "all" | "enabled" | "inactive7d";

export const adminApi = {
  me: () => authed<{ name: string }>("/v1/admin/me"),
  stats: () => authed<AdminStats>("/v1/admin/stats"),
  users: (cursor?: string) => authed<{ users: AdminUser[]; next: string | null }>(`/v1/admin/users${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ""}`),
  log: () => authed<{ entries: LogEntry[] }>("/v1/admin/log?limit=50"),
  /** dryRun: only count the recipients. */
  broadcast: (text: string, audience: Audience, dryRun: boolean) =>
    authed<{ recipients: number }>("/v1/admin/broadcast", { method: "POST", body: JSON.stringify({ text, audience, dryRun }) }),
};

/* ---------------- local file API (dev) ---------------- */

export async function localApi<T>(path: string, body?: unknown): Promise<{ ok: true; data: T } | { ok: false; errors: string[] }> {
  try {
    const res = await fetch(`/api/admin/${path}`, {
      method: body === undefined ? "GET" : "PUT",
      cache: "no-store",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) return { ok: false, errors: Array.isArray(data?.errors) ? data.errors.map(String) : [`HTTP ${res.status}`] };
    return { ok: true, data: data as T };
  } catch {
    return { ok: false, errors: ["Lokal server bilan bogʻlanib boʻlmadi (npm run dev ishlayaptimi?)"] };
  }
}
