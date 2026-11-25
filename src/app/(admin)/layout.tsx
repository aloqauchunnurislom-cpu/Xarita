import type { Metadata } from "next";
import { t } from "@/i18n";
import { AdminShell } from "@/components/admin/AdminShell";

/**
 * Admin panel (user request 2026-11-24): content + site texts editors (local, `npm run dev`),
 * users / survey statistics and bot management (bot server, Telegram sign-in). Never indexed,
 * not linked from the site. Real protection lives in the local API and the bot server.
 */
export const metadata: Metadata = {
  title: { default: t.admin.metaTitle, template: `%s — ${t.admin.metaTitle}` },
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AdminShell>{children}</AdminShell>;
}
