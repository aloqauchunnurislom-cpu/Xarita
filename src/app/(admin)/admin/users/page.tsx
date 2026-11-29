import type { Metadata } from "next";
import { subjects } from "@/content";
import { t } from "@/i18n";
import { RemoteGate } from "@/components/admin/AdminLogin";
import { UsersView, type AdminCatalog } from "@/components/admin/UsersView";

export const metadata: Metadata = { title: t.admin.usersTitle };

export default function AdminUsersPage() {
  // learners send topic/level ids only; the titles come from here
  const catalog: AdminCatalog = {
    subjects: subjects.map((s) => ({
      id: s.id,
      title: s.title,
      levels: Object.fromEntries(s.levels.map((l) => [l.id, l.code])),
      topics: Object.fromEntries(s.levels.flatMap((l) => l.topics.map((tp) => [tp.id, tp.title]))),
    })),
  };
  return (
    <RemoteGate>
      <UsersView catalog={catalog} />
    </RemoteGate>
  );
}
