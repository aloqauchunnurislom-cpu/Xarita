/**
 * Server-only calls to Supabase with the service key (SUPABASE_SERVICE_ROLE_KEY — never NEXT_PUBLIC_).
 * Used behind the admin lock (/api/admin-data) and by the admin sign-in's rate limit (/api/admin-session).
 */
import "server-only";

export function serviceConfigured(): boolean {
  return Boolean(base() && key());
}

const base = () => {
  const raw = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim().replace(/\/+$/, "");
  return /^https?:\/\//.test(raw) ? raw : "";
};
const key = () => (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim();

export class ServiceError extends Error {
  constructor(public status: number) {
    super(`supabase ${status}`);
  }
}

/** Calls a database function as service_role. Throws ServiceError(0) when not configured or unreachable. */
export async function serviceRpc<T>(fn: string, args: Record<string, unknown> = {}): Promise<T> {
  const b = base();
  const k = key();
  if (!b || !k) throw new ServiceError(0);
  let res: Response;
  try {
    res = await fetch(`${b}/rest/v1/rpc/${fn}`, {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
      headers: { apikey: k, "Content-Type": "application/json", ...(k.startsWith("eyJ") ? { Authorization: `Bearer ${k}` } : {}) },
      body: JSON.stringify(args),
    });
  } catch {
    throw new ServiceError(0);
  }
  if (!res.ok) throw new ServiceError(res.status);
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

/** SHA-256 (hex) of the visitor's IP as Vercel reports it — the database only ever sees the hash. */
export async function ipHash(req: Request): Promise<string> {
  const ip = (req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown").trim() || "unknown";
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`xarita-ip|${ip}`));
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join("");
}
