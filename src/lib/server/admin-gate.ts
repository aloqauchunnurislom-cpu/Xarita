/**
 * The admin panel's lock (user request 2026-11-29: "admin panel must not be open to everyone; login + password").
 * Used by src/middleware.ts (edge) and the /api/admin-session + /api/admin-data routes (node) — Web Crypto only.
 *
 * Env (server only — never NEXT_PUBLIC_*): ADMIN_LOGIN, ADMIN_PASSWORD (≥ 12 characters).
 *   - Production without them: the whole /admin is 404 (closed by default).
 *   - `npm run dev` without them: open (the dev server listens on this computer only).
 * Session = HttpOnly cookie "<expiry>.<HMAC(expiry)>", 12 h. The HMAC key is derived from login + password,
 * so changing the password signs everyone out. Nothing is stored anywhere else.
 */

export const ADMIN_COOKIE = "xarita_admin";
export const SESSION_SECONDS = 12 * 60 * 60;
const MIN_PASSWORD = 12;

const enc = new TextEncoder();

function creds(): { login: string; password: string } | null {
  const login = (process.env.ADMIN_LOGIN ?? "").trim();
  const password = process.env.ADMIN_PASSWORD ?? "";
  return login && password.length >= MIN_PASSWORD ? { login, password } : null;
}

/** "on": login required · "open": dev without credentials · "closed": production without credentials. */
export function gateMode(): "on" | "open" | "closed" {
  if (creds()) return "on";
  return process.env.NODE_ENV === "development" ? "open" : "closed";
}

const b64url = (buf: ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

async function key(): Promise<CryptoKey | null> {
  const c = creds();
  if (!c) return null;
  const seed = await crypto.subtle.digest("SHA-256", enc.encode(`xarita-admin-v1|${c.login}|${c.password}`));
  return crypto.subtle.importKey("raw", seed, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function sign(payload: string): Promise<string | null> {
  const k = await key();
  return k ? b64url(await crypto.subtle.sign("HMAC", k, enc.encode(payload))) : null;
}

/** Constant-time comparison (both sides hashed first, so lengths don't leak either). */
async function same(a: string, b: string): Promise<boolean> {
  const [x, y] = await Promise.all([crypto.subtle.digest("SHA-256", enc.encode(a)), crypto.subtle.digest("SHA-256", enc.encode(b))]);
  const u = new Uint8Array(x);
  const v = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < u.length; i++) diff |= u[i] ^ v[i];
  return diff === 0;
}

export async function checkCredentials(login: string, password: string): Promise<boolean> {
  const c = creds();
  if (!c) return false;
  const [a, b] = await Promise.all([same(login.trim(), c.login), same(password, c.password)]);
  return a && b;
}

export async function newSessionToken(): Promise<string | null> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const mac = await sign(`session|${exp}`);
  return mac ? `${exp}.${mac}` : null;
}

export async function validSession(token: string | undefined | null): Promise<boolean> {
  if (!token || token.length > 200) return false;
  const m = /^(\d{9,11})\.([A-Za-z0-9_-]{20,})$/.exec(token);
  if (!m || Number(m[1]) * 1000 < Date.now()) return false;
  const mac = await sign(`session|${m[1]}`);
  return mac !== null && (await same(mac, m[2]));
}

/** Whether a request may use the admin panel (open in dev without credentials). */
export async function adminAllowed(cookieValue: string | undefined): Promise<boolean> {
  const mode = gateMode();
  if (mode === "open") return true;
  if (mode === "closed") return false;
  return validSession(cookieValue);
}

export const cookieOptions = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge,
});
