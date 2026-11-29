import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminAllowed } from "@/lib/server/admin-gate";
import { ServiceError, serviceConfigured, serviceRpc } from "@/lib/server/supabase-admin";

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
  if (!serviceConfigured()) return json(503, { error: "not-configured" });

  const offset = Math.max(0, Math.min(1_000_000, Number(new URL(req.url).searchParams.get("offset")) || 0));
  try {
    return json(200, await serviceRpc(fn, fn === "admin_learners" ? { p_offset: offset, p_limit: 50 } : {}));
  } catch (e) {
    return json(502, { error: "database", status: e instanceof ServiceError ? e.status : 0 });
  }
}
