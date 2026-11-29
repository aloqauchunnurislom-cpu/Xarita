import type { Metadata } from "next";
import { GateLogin } from "@/components/admin/GateLogin";
import { t } from "@/i18n";

export const metadata: Metadata = { title: t.admin.loginTitle };

export default function AdminLoginPage() {
  return <GateLogin />;
}
