import type { Metadata } from "next";
import { t } from "@/i18n";
import { RemoteGate } from "@/components/admin/AdminLogin";
import { BotView } from "@/components/admin/BotView";

export const metadata: Metadata = { title: t.admin.botTitle };

export default function AdminBotPage() {
  return (
    <RemoteGate bot>
      <BotView />
    </RemoteGate>
  );
}
