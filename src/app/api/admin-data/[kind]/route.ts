import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminAllowed } from "@/lib/server/admin-gate";

export const dynamic = "force-dynamic";

/**
 * Admin statistics from Supabase (supabase/schema.sql: admin_stats, admin_learners).
 * The middleware already checked the session; it is checked again here. The service key lives only
 * in this server's env (SUPABASE_SERVICE_ROLE_KEY) and never reaches the browser.
 */
const FNS = { stats: "admin_stats", learners: "admin_learners" } as const;

const json = (status: number, body: unknown) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(req: Request, { params }: { params: Promise<{ kind: string }> }) {
  if (!(await adminAllowed((await cookies()).get(ADMIN_COOKIE)?.value))) return json(401, { error: "unauthorized" });
  const { kind } = await params;
  const fn = FNS[kind as keyof typeof FNS];
  if (!fn) return json(404, { error: "not-found" });

  const base = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim().replace(/\/+$/, "");
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim();
  if (!/^https?:\/\//.test(base) || !key) return json(503, { error: "not-configured" });

  const offset = Math.max(0, Math.min(1_000_000, Number(new URL(req.url).searchParams.get("offset")) || 0));
  try {
    const res = await fetch(`${base}/rest/v1/rpc/${fn}`, {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
      headers: { apikey: key, "Content-Type": "application/json", ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}) },
      body: JSON.stringify(fn === "admin_learners" ? { p_offset: offset, p_limit: 50 } : {}),
    });
    if (!res.ok) return json(502, { error: "database", status: res.status });
    return json(200, await res.json());
  } catch {
    return json(502, { error: "database" });
  }
}
