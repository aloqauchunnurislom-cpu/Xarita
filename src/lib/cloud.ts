/**
 * Learner statistics in Supabase (user decision 2026-11-29; SQL: supabase/schema.sql).
 * Plain fetch, no SDK. The browser holds only the public key: tables are closed, it may only call
 * the functions in schema.sql — sync_learner / forget_learner for learners, admin_* for a signed-in admin.
 *
 * Configure with (see .env.example):
 *   NEXT_PUBLIC_SUPABASE_URL       https://<project>.supabase.co
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY  the project's anon / publishable key (public by design)
 * Without both nothing is sent and the admin panel says the database is not connected.
 */

function base(): string {
  const raw = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim();
  try {
    const u = new URL(raw);
    const secure = u.protocol === "https:" || (process.env.NODE_ENV !== "production" && u.protocol === "http:");
    return secure && !u.username && !u.password ? u.origin : "";
  } catch {
    return "";
  }
}

const URL_BASE = base();
const rawKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "").trim();
const KEY = /^[A-Za-z0-9._-]{20,1000}$/.test(rawKey) ? rawKey : "";

export const cloudConfigured = Boolean(URL_BASE && KEY);
/** The Supabase origin ("" when not configured) — next.config.ts adds it to connect-src. */
export const cloudOrigin = URL_BASE;

export class CloudError extends Error {
  constructor(public status: number) {
    super(`cloud ${status}`);
  }
}

async function call<T>(path: string, body: unknown, token?: string): Promise<T> {
  if (!cloudConfigured) throw new CloudError(0);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  // Legacy anon keys are JWTs and may also be sent as the bearer; new publishable keys may not.
  const bearer = token ?? (KEY.startsWith("eyJ") ? KEY : undefined);
  try {
    const res = await fetch(`${URL_BASE}${path}`, {
      method: "POST",
      signal: ctrl.signal,
      credentials: "omit",
      keepalive: !token,
      headers: { apikey: KEY, "Content-Type": "application/json", ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}) },
      body: JSON.stringify(body ?? {}),
    });
    if (!res.ok) throw new CloudError(res.status);
    const text = await res.text();
    return (text ? JSON.parse(text) : undefined) as T;
  } catch (e) {
    throw e instanceof CloudError ? e : new CloudError(0);
  } finally {
    clearTimeout(timer);
  }
}

/** Calls a database function (schema.sql). `token` = a signed-in admin's access token. */
export const cloudRpc = <T>(fn: string, args: Record<string, unknown> = {}, token?: string) => call<T>(`/rest/v1/rpc/${fn}`, args, token);

/* ---------------- learner id (this browser) ---------------- */

const ID_KEY = "xarita:cloud-id";

/** This browser's random learner id; created on first use (null when storage is blocked). */
export function learnerId(create: boolean): string | null {
  try {
    let id = window.localStorage.getItem(ID_KEY);
    if (id && /^[a-f0-9]{32}$/.test(id)) return id;
    if (!create) return null;
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    id = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    window.localStorage.setItem(ID_KEY, id);
    return id;
  } catch {
    return null;
  }
}

export function dropLearnerId() {
  try {
    window.localStorage.removeItem(ID_KEY);
  } catch {
    // nothing stored
  }
}

/** What one browser sends (validated again by sync_learner). IDs and counts only, plus the name the learner typed. */
export interface LearnerPayload {
  id: string;
  name: string;
  avatar: number;
  levelId: string | null;
  survey: Record<string, string> | null;
  surveyAt: string | null;
  subjects: { id: string; learned: number; total: number; next: string | null; nextLevel: string | null }[];
  streak: number;
  lastLearnedAt: string | null;
  profileCreatedAt: string;
}

/* ---------------- admin sign-in (Supabase Auth, e-mail + password) ---------------- */

export interface CloudTokens {
  accessToken: string;
  refreshToken: string;
  /** ms since epoch */
  expiresAt: number;
  email: string;
}

interface AuthResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user?: { email?: string };
}

const tokens = (r: AuthResponse): CloudTokens => ({
  accessToken: r.access_token,
  refreshToken: r.refresh_token,
  expiresAt: Date.now() + Math.max(60, Number(r.expires_in) || 3600) * 1000,
  email: String(r.user?.email ?? ""),
});

export const cloudAuth = {
  async signIn(email: string, password: string): Promise<CloudTokens> {
    return tokens(await call<AuthResponse>("/auth/v1/token?grant_type=password", { email, password }));
  },
  async refresh(refreshToken: string): Promise<CloudTokens> {
    return tokens(await call<AuthResponse>("/auth/v1/token?grant_type=refresh_token", { refresh_token: refreshToken }));
  },
  async signOut(accessToken: string): Promise<void> {
    await call("/auth/v1/logout", {}, accessToken).catch(() => {});
  },
};
