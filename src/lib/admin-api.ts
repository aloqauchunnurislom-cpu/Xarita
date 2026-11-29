"use client";

/**
 * Admin panel data sources.
 *
 * 0. Supabase (statistics, learners, survey) — supabase/schema.sql, lib/cloud.ts. Sign-in with the e-mail and
 *    password of a Supabase Auth user whose e-mail is in public.admins; the database checks it on every call.
 *    Used when NEXT_PUBLIC_SUPABASE_* are set (then it is THE admin sign-in).
 * 1. Bot server admin API (broadcast, log; statistics while there is no Supabase) — docs/telegram-bot.md §8.
 *    Sign-in through Telegram: the panel makes a one-time code, opens t.me/<bot>?start=admin_<code>;
 *    the bot approves it only for the Telegram IDs in its ADMIN_IDS and hands out a short-lived session
 *    token. All protection is on the bot server — this page is public code and holds no secret.
 *    The token lives in sessionStorage (gone when the tab closes).
 * 2. Local file API (/api/admin/…, content + site texts) — only in `npm run dev` on this computer.
 */
import { useSyncExternalStore } from "react";
import { botApiBase as API, botConfigured, botUsername } from "./bot-api";
import { CloudError, cloudAuth, cloudConfigured, cloudRpc, type CloudTokens } from "./cloud";
import { newLinkCode } from "./reminders";

const KEY = "xarita:admin";

/** The editors write files only under `next dev` (the API itself re-checks everything). */
export const localEditing = process.env.NODE_ENV === "development";

export interface AdminSession {
  token: string;
  name: string;
  /** ISO time the server will stop accepting the token. */
  expiresAt: string;
  /** "cloud" = Supabase (token refreshed with `refresh`), "bot" = the Telegram bot server. */
  source: "cloud" | "bot";
  refresh?: string;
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
      const cloud = v?.source === "cloud" && typeof v.refresh === "string";
      if (v && typeof v.token === "string" && typeof v.name === "string" && (cloud || Date.parse(v.expiresAt) > Date.now())) {
        cache = { token: v.token, name: v.name.slice(0, 64), expiresAt: v.expiresAt, source: cloud ? "cloud" : "bot", ...(cloud ? { refresh: v.refresh } : {}) };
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

const fromTokens = (tk: CloudTokens): AdminSession => ({
  token: tk.accessToken,
  name: tk.email || "Admin",
  expiresAt: new Date(tk.expiresAt).toISOString(),
  source: "cloud",
  refresh: tk.refreshToken,
});

/** A valid Supabase access token for the signed-in admin (refreshed a minute before it expires). */
async function cloudToken(): Promise<string> {
  const s = readSession();
  if (!s || s.source !== "cloud" || !s.refresh) throw new AdminApiError(401);
  if (Date.parse(s.expiresAt) - Date.now() > 60_000) return s.token;
  try {
    const next = fromTokens(await cloudAuth.refresh(s.refresh));
    setSession(next);
    return next.token;
  } catch {
    setSession(null);
    throw new AdminApiError(401);
  }
}

async function cloudCall<T>(fn: string, args: Record<string, unknown> = {}): Promise<T> {
  try {
    return await cloudRpc<T>(fn, args, await cloudToken());
  } catch (e) {
    const status = e instanceof CloudError ? e.status : e instanceof AdminApiError ? e.status : 0;
    if (status === 401 || status === 403) setSession(null);
    throw new AdminApiError(status);
  }
}

/** Which sign-in the panel offers: Supabase when configured, else the Telegram bot, else none. */
export const adminSignIn: "cloud" | "bot" | "none" = cloudConfigured ? "cloud" : botConfigured ? "bot" : "none";

export const adminLogin = {
  /** Supabase e-mail + password; "denied" = a real account that is not in public.admins. */
  async password(email: string, password: string): Promise<"ok" | "wrong" | "denied" | "error"> {
    let tk: CloudTokens;
    try {
      tk = await cloudAuth.signIn(email.trim().toLowerCase(), password);
    } catch (e) {
      return e instanceof CloudError && (e.status === 400 || e.status === 401) ? "wrong" : "error";
    }
    try {
      const ok = await cloudRpc<boolean>("is_admin", {}, tk.accessToken);
      if (ok !== true) {
        await cloudAuth.signOut(tk.accessToken);
        return "denied";
      }
    } catch {
      return "error";
    }
    setSession(fromTokens(tk));
    return "ok";
  },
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
      setSession({ token: s.token, name: String(s.name ?? "Admin"), expiresAt: String(s.expiresAt), source: "bot" });
      return "ok";
    } catch (e) {
      if (e instanceof AdminApiError && e.status === 403) return "denied";
      return "pending";
    }
  },
  async logout() {
    const s = readSession();
    try {
      if (s?.source === "cloud") await cloudAuth.signOut(s.token);
      else await authed("/v1/admin/logout", { method: "POST" });
    } catch {
      // the token expires on its own anyway
    }
    setSession(null);
  },
};

/* ---- response shapes (docs/telegram-bot.md §8) ---- */

export type Counts = Record<string, number>;

/** admin_stats() in supabase/schema.sql */
export interface AdminStats {
  learners: { total: number; new7d: number; active7d: number; learning7d: number };
  /** question id → answer id → count */
  survey: { total: number; answers: Record<string, Counts> };
  /** subject id → level id of the next topic ("done" finished, "none" not started) → learners */
  progress: Record<string, Counts>;
}

/** One row of admin_learners() */
export interface AdminLearner {
  /** First 8 characters of the browser's id (the full id stays secret). */
  id: string;
  name: string;
  avatar: number;
  levelId: string | null;
  survey: Record<string, string> | null;
  subjects: { id: string; learned: number; total: number; next: string | null; nextLevel: string | null }[];
  streak: number;
  lastLearnedAt: string | null;
  firstSeen: string;
  lastSeen: string;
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
  stats: () => cloudCall<AdminStats>("admin_stats"),
  learners: (offset = 0) => cloudCall<{ learners: AdminLearner[]; next: number | null; total: number }>("admin_learners", { p_offset: offset, p_limit: 50 }),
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
