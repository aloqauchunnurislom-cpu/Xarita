import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";

/** Origin of the separate Telegram bot server (docs/telegram-bot.md) — the only other host the browser may call. */
function botOrigin(): string {
  try {
    const raw = process.env.NEXT_PUBLIC_BOT_API_URL?.trim();
    return raw ? new URL(raw).origin : "";
  } catch {
    return "";
  }
}

/**
 * Content-Security-Policy. The site is static and uses no third-party scripts, styles, fonts or frames.
 * - scripts: only our own + the inline bootstrap Next.js and the theme script need ('unsafe-inline';
 *   nonces would force every page to be rendered per request). 'unsafe-eval' only in `next dev` (HMR).
 * - connect-src: our origin + the bot server + Supabase. Even if some script were injected, it could not send
 *   data (link code, admin token) anywhere else.
 * - frame-ancestors 'none': no clickjacking; object/base/form locked down.
 */
/** Origin of the Supabase project (learner statistics, admin sign-in; lib/cloud.ts). */
function supabaseOrigin(): string {
  try {
    const raw = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
    return raw ? new URL(raw).origin : "";
  } catch {
    return "";
  }
}

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  ["connect-src 'self'", botOrigin(), supabaseOrigin(), ...(dev ? ["ws:", "http://localhost:*", "http://127.0.0.1:*"] : [])].filter(Boolean).join(" "),
  "media-src 'self'",
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  ...(dev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The earlier map stays in the repo, but /maps/english leads to the main map. `?eski=1` (earlierMapHref in
  // src/map/links.ts) still opens it. Temporary (307), so browsers don't remember it. Topic pages are not redirected.
  async redirects() {
    // 2026-11-30: A1 was rebuilt (A1-01 … A1-35); old station links lead to the first station that took over the topic
    const oldA1: Record<string, string> = {
      "L0-M1": "A1-01", "L0-M2": "A1-02", "L0-M3": "A1-12", "L0-R1": "A1-R3",
      "L1-M1": "A1-18", "L1-M2": "A1-28", "L1-R1": "A1-R6", "L1-M3": "A1-29", "L1-M4": "A2-24", "L1-M5": "A1-34", "L1-R2": "A1-R7",
      // 2026-12-01: A2 and B1 were rebuilt (A2-01 … A2-38, B1-01 … B1-30)
      "L2-M1": "A2-03", "L2-M2": "A2-15", "L2-M3": "A2-17", "L2-R1": "A2-R4", "L2-M4": "A2-24", "L2-M5": "A2-22", "L2-M6": "A2-30",
      "L2-M7": "B1-06", "L2-M8": "B1-23", "L2-M9": "A2-33", "L2-M10": "A2-09", "L2-R2": "A2-R8",
      "L3-M1": "B1-04", "L3-M2": "B1-02", "L3-M3": "A2-31", "L3-R1": "B1-R1", "L3-M4": "B1-14", "L3-M5": "B1-10", "L3-M6": "B1-17", "L3-R2": "B1-R6",
    };
    return [
      // Diskret tuzilmalar left the site (2026-12-05), Linux (2026-12-08)
      { source: "/xarita/diskret/:path*", destination: "/xarita/english", permanent: false },
      { source: "/xarita/linux/:path*", destination: "/xarita/english", permanent: false },
      { source: "/maps/english", missing: [{ type: "query", key: "eski" }], destination: "/xarita/english", permanent: false },
      ...Object.entries(oldA1).map(([from, to]) => ({ source: `/xarita/english/${from}`, destination: `/xarita/english/${to}`, permanent: false })),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // never indexed, never cached by shared caches
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
      { source: "/admin", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
