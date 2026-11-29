"use client";

/**
 * Accounts with a LOGIN and a password (user decision 2026-11-29), on Supabase Auth + the user_data table
 * (supabase/schema.sql). Plain fetch, no SDK. Supabase Auth needs an e-mail, so a login becomes
 * "<login>@u.xarita-two.vercel.app" — a fixed, mail-less address; the database refuses any other.
 *
 * The session (access + refresh token) lives in localStorage, like supabase-js does. The learner's data stays
 * in lib/user-store; <AccountSync> pulls it from the account and pushes changes back, so every device agrees.
 */
import { useSyncExternalStore } from "react";
import { cloudConfigured, cloudOrigin } from "./cloud";

const KEY = "xarita:account";
const LOGIN_DOMAIN = "u.xarita-two.vercel.app";
const ANON = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "").trim();

/** 3–32 of a–z 0–9 _ . (lower case). */
export const LOGIN_RE = /^[a-z0-9_.]{3,32}$/;
export const PASSWORD_MIN = 8;
export const accountsAvailable = cloudConfigured;

export interface Session {
  userId: string;
  login: string;
  accessToken: string;
  refreshToken: string;
  /** ms since epoch */
  expiresAt: number;
}

/* ---------------- session store ---------------- */

const listeners = new Set<() => void>();
let cacheRaw: string | null | undefined;
let cache: Session | null = null;

function readSession(): Session | null {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cache;
  }
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cache = null;
    try {
      const v = raw ? JSON.parse(raw) : null;
      if (v && typeof v.userId === "string" && typeof v.accessToken === "string" && typeof v.refreshToken === "string" && typeof v.login === "string") {
        cache = { userId: v.userId, login: v.login, accessToken: v.accessToken, refreshToken: v.refreshToken, expiresAt: Number(v.expiresAt) || 0 };
      }
    } catch {
      cache = null;
    }
  }
  return cache;
}

function setSession(s: Session | null) {
  cache = s;
  cacheRaw = s ? JSON.stringify(s) : null;
  try {
    if (s) window.localStorage.setItem(KEY, cacheRaw!);
    else window.localStorage.removeItem(KEY);
  } catch {
    // storage blocked: the session lasts for this visit only
  }
  listeners.forEach((l) => l());
}

export function useSession(): Session | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      const onStorage = (e: StorageEvent) => (e.key === KEY || e.key === null) && cb();
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(cb);
        window.removeEventListener("storage", onStorage);
      };
    },
    readSession,
    () => null,
  );
}

export const currentSession = (): Session | null => readSession();

/* ---------------- Supabase Auth ---------------- */

export type AuthResult = "ok" | "taken" | "wrong" | "invalid" | "limited" | "error";

async function authCall(path: string, body: unknown): Promise<{ status: number; data: Record<string, unknown> | null }> {
  if (!cloudConfigured) return { status: 0, data: null };
  try {
    const res = await fetch(`${cloudOrigin}${path}`, {
      method: "POST",
      credentials: "omit",
      headers: { apikey: ANON, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return { status: res.status, data: await res.json().catch(() => null) };
  } catch {
    return { status: 0, data: null };
  }
}

function toSession(d: Record<string, unknown> | null, login: string): Session | null {
  const user = d?.user as { id?: string } | undefined;
  if (!d || typeof d.access_token !== "string" || typeof d.refresh_token !== "string" || !user?.id) return null;
  return {
    userId: user.id,
    login,
    accessToken: d.access_token,
    refreshToken: d.refresh_token,
    expiresAt: Date.now() + Math.max(60, Number(d.expires_in) || 3600) * 1000,
  };
}

const emailOf = (login: string) => `${login}@${LOGIN_DOMAIN}`;
export const cleanLogin = (v: string) => v.trim().toLowerCase();

export const account = {
  async signUp(rawLogin: string, password: string): Promise<AuthResult> {
    const login = cleanLogin(rawLogin);
    if (!LOGIN_RE.test(login) || password.length < PASSWORD_MIN) return "invalid";
    const { status, data } = await authCall("/auth/v1/signup", { email: emailOf(login), password });
    const session = toSession(data, login);
    if (status === 200 && session) {
      setSession(session);
      return "ok";
    }
    const code = String(data?.error_code ?? data?.code ?? data?.msg ?? "");
    if (status === 422 && /exists|registered/i.test(code)) return "taken";
    if (status === 429) return "limited";
    if (status === 422 || status === 400) return /password/i.test(code) ? "invalid" : "taken";
    return "error";
  },

  async signIn(rawLogin: string, password: string): Promise<AuthResult> {
    const login = cleanLogin(rawLogin);
    if (!LOGIN_RE.test(login) || !password) return "wrong";
    const { status, data } = await authCall("/auth/v1/token?grant_type=password", { email: emailOf(login), password });
    const session = toSession(data, login);
    if (status === 200 && session) {
      setSession(session);
      return "ok";
    }
    if (status === 429) return "limited";
    return status === 400 || status === 401 ? "wrong" : "error";
  },

  /** Ends the session on this device (the account and its data stay). */
  async signOut() {
    const s = readSession();
    setSession(null);
    if (s && cloudConfigured) {
      await fetch(`${cloudOrigin}/auth/v1/logout`, {
        method: "POST",
        credentials: "omit",
        headers: { apikey: ANON, Authorization: `Bearer ${s.accessToken}` },
      }).catch(() => {});
    }
  },
};

/** A valid access token (refreshed a minute before it expires); null when signed out or the refresh failed. */
async function token(): Promise<Session | null> {
  const s = readSession();
  if (!s) return null;
  if (s.expiresAt - Date.now() > 60_000) return s;
  const { status, data } = await authCall("/auth/v1/token?grant_type=refresh_token", { refresh_token: s.refreshToken });
  const next = toSession(data, s.login);
  if (status === 200 && next) {
    setSession(next);
    return next;
  }
  if (status === 400 || status === 401) setSession(null); // refresh token revoked or expired: sign in again
  return null;
}

/* ---------------- the account's data ---------------- */

async function rest(path: string, init: RequestInit): Promise<Response | null> {
  const s = await token();
  if (!s) return null;
  try {
    return await fetch(`${cloudOrigin}/rest/v1/${path}`, {
      ...init,
      credentials: "omit",
      headers: { apikey: ANON, Authorization: `Bearer ${s.accessToken}`, "Content-Type": "application/json", ...(init.headers ?? {}) },
    });
  } catch {
    return null;
  }
}

export const accountData = {
  /** The stored data (unknown shape — the caller sanitizes it); null when unreachable. */
  async pull(): Promise<unknown | null> {
    const s = readSession();
    if (!s) return null;
    const res = await rest(`user_data?select=data&user_id=eq.${encodeURIComponent(s.userId)}`, { method: "GET", cache: "no-store" });
    if (!res?.ok) return null;
    const rows = (await res.json().catch(() => [])) as { data?: unknown }[];
    return rows[0]?.data ?? {};
  },
  async push(data: unknown): Promise<boolean> {
    const s = readSession();
    if (!s) return false;
    const res = await rest("user_data?on_conflict=user_id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ user_id: s.userId, data, updated_at: new Date().toISOString() }),
    });
    return Boolean(res?.ok);
  },
};
