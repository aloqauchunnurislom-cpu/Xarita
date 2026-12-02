import type { Metadata } from "next";
import { t } from "@/i18n";
import { LoginView } from "@/components/user/LoginView";

export const metadata: Metadata = { title: t.login.title };

export default function LoginPage() {
  // the welcome survey asks the level after sign-up, so the form doesn't
  return <LoginView />;
}
