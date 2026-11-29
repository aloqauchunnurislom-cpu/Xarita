import type { Metadata } from "next";
import { t } from "@/i18n";
import { AdminShell } from "@/components/admin/AdminShell";
import { gateMode } from "@/lib/server/admin-gate";

/**
 * Admin panel (user request 2026-11-24): content + site texts editors (local, `npm run dev`),
 * users / survey statistics (Supabase via /api/admin-data) and bot management. Never indexed, not linked
 * from the site. Locked on the server by src/middleware.ts (ADMIN_LOGIN / ADMIN_PASSWORD).
 */
export const metadata: Metadata = {
  title: { default: t.admin.metaTitle, template: `%s — ${t.admin.metaTitle}` },
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AdminShell gate={gateMode()}>{children}</AdminShell>;
}
