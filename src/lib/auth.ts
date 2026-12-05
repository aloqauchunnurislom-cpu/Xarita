"use client";

import { useSyncExternalStore } from "react";
import { CloudError, cloudConfigured, cloudOrigin, cloudPost } from "./cloud";

/**
 * Google sign-in through Supabase Auth (user request 2026-12-05). Plain fetch, no SDK, PKCE flow:
 *   startGoogleSignIn() → Supabase → Google → back to /login/callback?code=… → finishSignIn() swaps the code
 *   (with the verifier kept in this tab) for a session.
 * The session (access + refresh token, user id, email, name) lives in this browser's localStorage. The tokens only
 * let this user call account_load / account_save for their own row (supabase/schema.sql).
 */

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

interface Session {
  access: string;
  refresh: string;
  /** Unix seconds. */
  expiresAt: number;
  user: AuthUser;
}

const SESSION_KEY = "xarita:auth";
const PKCE_KEY = "xarita:auth-pkce";
export const CALLBACK_PATH = "/login/callback";

export const authConfigured = cloudConfigured;

const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const str = (v: unknown, max = 4096) => (typeof v === "string" && v.length <= max ? v : "");

function parseSession(raw: string | null): Session | null {
  if (!raw) return null;
  try {
    const s: unknown = JSON.parse(raw);
    if (!isRecord(s) || !isRecord(s.user)) return null;
    const id = str(s.user.id, 64);
    const access = str(s.access);
    const refresh = str(s.refresh, 512);
    if (!/^[0-9a-f-]{36}$/.test(id) || !access || !refresh || typeof s.expiresAt !== "number") return null;
    return { access, refresh, expiresAt: s.expiresAt, user: { id, email: str(s.user.email, 320), name: str(s.user.name, 80) } };
  } catch {
    return null;
  }
}

/* ---------------- the stored session, as a small external store ---------------- */

let cacheRaw: string | null | undefined;
let cache: Session | null = null;
const listeners = new Set<() => void>();

function readSession(): Session | null {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(SESSION_KEY);
  } catch {
    return cache;
  }
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cache = parseSession(raw);
  }
  return cache;
}

function writeSession(s: Session | null) {
  cache = s;
  cacheRaw = s ? JSON.stringify(s) : null;
  try {
    if (cacheRaw) window.localStorage.setItem(SESSION_KEY, cacheRaw);
    else window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // storage blocked: the session lasts for this page only
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === SESSION_KEY || e.key === null) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

let userCache: { s: Session | null; u: AuthUser | null } = { s: null, u: null };
function readUser(): AuthUser | null {
  const s = readSession();
  if (s !== userCache.s) userCache = { s, u: s?.user ?? null };
  return userCache.u;
}

/** The Google account signed in on this browser, or null. Null on the server and during hydration. */
export function useAuthUser(): AuthUser | null {
  return useSyncExternalStore(subscribe, readUser, () => null);
}

export const currentAuthUser = (): AuthUser | null => readSession()?.user ?? null;

/* ---------------- sign in ---------------- */

function b64url(bytes: Uint8Array): string {
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Leaves the page for Google. `next` = a same-site path to return to (already checked by the caller). */
export async function startGoogleSignIn(next: string): Promise<void> {
  if (!authConfigured) throw new CloudError(0);
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(32)));
  const challenge = b64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
  window.sessionStorage.setItem(PKCE_KEY, JSON.stringify({ verifier, next }));
  const url = new URL(`${cloudOrigin}/auth/v1/authorize`);
  url.searchParams.set("provider", "google");
  url.searchParams.set("redirect_to", `${window.location.origin}${CALLBACK_PATH}`);
  url.searchParams.set("code_challenge", challenge);
  url.searchParams.set("code_challenge_method", "s256");
  window.location.assign(url.toString());
}

interface TokenResponse {
  access_token?: unknown;
  refresh_token?: unknown;
  expires_in?: unknown;
  expires_at?: unknown;
  user?: unknown;
}

function sessionFrom(r: TokenResponse): Session | null {
  const access = str(r.access_token);
  const refresh = str(r.refresh_token, 512);
  if (!access || !refresh || !isRecord(r.user)) return null;
  const meta = isRecord(r.user.user_metadata) ? r.user.user_metadata : {};
  const email = str(r.user.email, 320);
  const name = (str(meta.full_name, 200) || str(meta.name, 200) || email.split("@")[0]).trim().replace(/\s+/g, " ").slice(0, 40);
  const now = Math.floor(Date.now() / 1000);
  const expiresAt =
    typeof r.expires_at === "number" ? r.expires_at : now + (typeof r.expires_in === "number" ? r.expires_in : 3600);
  const id = str(r.user.id, 64);
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  return { access, refresh, expiresAt, user: { id, email, name } };
}

/**
 * The callback page: swaps `code` for a session. Returns the path to go to next.
 * Throws when the code is missing, expired, or was not started in this tab.
 */
export async function finishSignIn(code: string): Promise<{ user: AuthUser; next: string }> {
  let pkce: { verifier?: unknown; next?: unknown } = {};
  try {
    pkce = JSON.parse(window.sessionStorage.getItem(PKCE_KEY) ?? "{}");
  } catch {
    // nothing stored
  }
  window.sessionStorage.removeItem(PKCE_KEY);
  const verifier = str(pkce.verifier, 128);
  if (!verifier || !code) throw new CloudError(400);
  const r = await cloudPost<TokenResponse>("/auth/v1/token?grant_type=pkce", { auth_code: code, code_verifier: verifier });
  const s = sessionFrom(r ?? {});
  if (!s) throw new CloudError(500);
  writeSession(s);
  return { user: s.user, next: typeof pkce.next === "string" ? pkce.next : "/profile" };
}

/* ---------------- tokens ---------------- */

let refreshing: Promise<string | null> | null = null;

/** A valid access token for the signed-in user (refreshed when it is about to expire), or null = signed out. */
export async function getAccessToken(): Promise<string | null> {
  const s = readSession();
  if (!s) return null;
  if (s.expiresAt - 60 > Date.now() / 1000) return s.access;
  refreshing ??= (async () => {
    try {
      const r = await cloudPost<TokenResponse>("/auth/v1/token?grant_type=refresh_token", { refresh_token: s.refresh });
      const next = sessionFrom(r ?? {});
      if (!next) throw new CloudError(500);
      writeSession(next);
      return next.access;
    } catch (e) {
      // another tab may have refreshed (refresh tokens are used once): take its session if it is newer
      const fresh = parseSession(window.localStorage.getItem(SESSION_KEY));
      if (fresh && fresh.refresh !== s.refresh) {
        cacheRaw = undefined;
        return readSession()?.access ?? null;
      }
      // the refresh token was refused: the session is over. Network errors keep it for the next try.
      if (e instanceof CloudError && (e.status === 400 || e.status === 401 || e.status === 403)) writeSession(null);
      return null;
    } finally {
      refreshing = null;
    }
  })();
  return refreshing;
}

/** Signs out of the Google account on this browser (the server session is revoked too, best effort). */
export async function signOutAccount(): Promise<void> {
  const s = readSession();
  writeSession(null);
  if (s) await cloudPost("/auth/v1/logout?scope=local", {}, s.access).catch(() => {});
}
