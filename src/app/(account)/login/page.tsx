import type { Metadata } from "next";
import { subjects } from "@/content";
import { t } from "@/i18n";
import { LoginView } from "@/components/user/LoginView";

export const metadata: Metadata = { title: t.login.title };

export default function LoginPage() {
  // Levels of the first (main) subject are offered as "your current level".
  const levels = subjects[0].levels.map((l) => ({ id: l.id, code: l.code, title: l.title }));
  return <LoginView levels={levels} />;
}
