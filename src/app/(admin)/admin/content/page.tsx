import type { Metadata } from "next";
import { subjects } from "@/content";
import { t } from "@/i18n";
import { ContentEditor } from "@/components/admin/ContentEditor";

export const metadata: Metadata = { title: t.admin.contentTitle };

export default function AdminContentPage() {
  return <ContentEditor subjects={subjects.map((s) => ({ id: s.id, title: s.title }))} />;
}
