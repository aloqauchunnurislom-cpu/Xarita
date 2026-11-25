import type { Metadata } from "next";
import { t } from "@/i18n";
import { RemoteGate } from "@/components/admin/AdminLogin";
import { UsersView } from "@/components/admin/UsersView";

export const metadata: Metadata = { title: t.admin.usersTitle };

export default function AdminUsersPage() {
  return (
    <RemoteGate>
      <UsersView />
    </RemoteGate>
  );
}
