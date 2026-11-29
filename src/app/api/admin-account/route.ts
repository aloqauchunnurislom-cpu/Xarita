import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminAllowed } from "@/lib/server/admin-gate";
import { ServiceError, serviceConfigured, serviceRpc } from "@/lib/server/supabase-admin";

export const dynamic = "force-dynamic";

const json = (status: number, body: unknown) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Admin → "new password" for a learner who forgot theirs: { login, password }. Behind the admin lock (middleware +
 * cookie check here), same-site requests only. Finds the account by login (admin_account_id) and sets the password
 * with Supabase Auth's admin API — the service key never leaves this server.
 */
export async function POST(req: Request) {
  if (!(await adminAllowed((await cookies()).get(ADMIN_COOKIE)?.value))) return json(401, { error: "unauthorized" });
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host || !(req.headers.get("content-type") ?? "").startsWith("application/json")) return json(403, { error: "forbidden" });
  if (!serviceConfigured()) return json(503, { error: "not-configured" });

  let body: { login?: unknown; password?: unknown };
  try {
    body = JSON.parse((await req.text()).slice(0, 2000));
  } catch {
    return json(400, { error: "bad-request" });
  }
  const login = typeof body.login === "string" ? body.login.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!/^[a-z0-9_.]{3,32}$/.test(login) || password.length < 8 || password.length > 200) return json(422, { error: "invalid" });

  let id: string | null;
  try {
    id = await serviceRpc<string | null>("admin_account_id", { p_login: login });
  } catch (e) {
    return json(502, { error: "database", status: e instanceof ServiceError ? e.status : 0 });
  }
  if (!id) return json(404, { error: "no-such-login" });

  const base = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim().replace(/\/+$/, "");
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim();
  try {
    const res = await fetch(`${base}/auth/v1/admin/users/${encodeURIComponent(id)}`, {
      method: "PUT",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    return res.ok ? json(200, { ok: true }) : json(502, { error: "auth", status: res.status });
  } catch {
    return json(502, { error: "auth" });
  }
}
