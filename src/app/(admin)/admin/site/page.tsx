import type { Metadata } from "next";
import { t } from "@/i18n";
import { SiteTextsEditor } from "@/components/admin/SiteTextsEditor";

export const metadata: Metadata = { title: t.admin.siteTitle };

export default function AdminSitePage() {
  return <SiteTextsEditor />;
}
