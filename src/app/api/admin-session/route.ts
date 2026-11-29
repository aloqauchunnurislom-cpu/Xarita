import { ADMIN_COOKIE, SESSION_SECONDS, checkCredentials, cookieOptions, gateMode, newSessionToken } from "@/lib/server/admin-gate";

export const dynamic = "force-dynamic";

const json = (status: number, body: unknown, init: ResponseInit = {}) =>
  Response.json(body, { ...init, status, headers: { "Cache-Control": "no-store", ...(init.headers ?? {}) } });

/** Same-site requests only: a sign-in or sign-out can't be triggered from another site. */
function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Sign in: { login, password } → session cookie (12 h). */
export async function POST(req: Request) {
  if (gateMode() !== "on") return json(404, { error: "not-found" });
  if (!sameOrigin(req) || !(req.headers.get("content-type") ?? "").startsWith("application/json")) return json(403, { error: "forbidden" });
  let body: { login?: unknown; password?: unknown };
  try {
    const text = await req.text();
    if (text.length > 2000) return json(413, { error: "too-large" });
    body = JSON.parse(text);
  } catch {
    return json(400, { error: "bad-request" });
  }
  const login = typeof body.login === "string" ? body.login.slice(0, 200) : "";
  const password = typeof body.password === "string" ? body.password.slice(0, 500) : "";
  if (!(await checkCredentials(login, password))) {
    await pause(1000 + Math.random() * 500); // slows down guessing
    return json(401, { error: "wrong" });
  }
  const token = await newSessionToken();
  if (!token) return json(500, { error: "no-session" });
  const res = json(200, { ok: true });
  res.headers.append("Set-Cookie", serialize(token, SESSION_SECONDS));
  return res;
}

/** Sign out. */
export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return json(403, { error: "forbidden" });
  const res = new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
  res.headers.append("Set-Cookie", serialize("", 0));
  return res;
}

function serialize(value: string, maxAge: number): string {
  const o = cookieOptions(maxAge);
  return [`${ADMIN_COOKIE}=${value}`, `Path=${o.path}`, `Max-Age=${o.maxAge}`, "HttpOnly", "SameSite=Strict", ...(o.secure ? ["Secure"] : [])].join("; ");
}
