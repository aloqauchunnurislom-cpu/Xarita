import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, adminAllowed, gateMode } from "@/lib/server/admin-gate";

/**
 * Locks the admin panel on the server, before any of it is sent (lib/server/admin-gate.ts):
 * pages without a session go to /admin/login, admin APIs answer 401, and on a deployment
 * without ADMIN_LOGIN / ADMIN_PASSWORD the whole panel is a plain 404.
 */
export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const isApi = pathname.startsWith("/api/");
  const mode = gateMode();

  if (mode === "closed") return new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  // the sign-in page and the sign-in API are the only open doors
  if (pathname === "/admin/login" || pathname === "/api/admin-session") return NextResponse.next();

  if (await adminAllowed(req.cookies.get(ADMIN_COOKIE)?.value)) {
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }
  if (isApi) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  const to = new URL("/admin/login", req.url);
  to.searchParams.set("next", `${pathname}${search}`);
  return NextResponse.redirect(to);
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*", "/api/admin-data/:path*", "/api/admin-account", "/api/admin-session"],
};
