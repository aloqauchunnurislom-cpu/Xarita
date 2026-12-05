import type { Metadata } from "next";
import { t } from "@/i18n";
import { AuthCallback } from "@/components/user/AuthCallback";

export const metadata: Metadata = { title: t.auth.callbackBusy, robots: { index: false, follow: false } };

/** Google sign-in returns here (src/lib/auth.ts, CALLBACK_PATH). */
export default function LoginCallbackPage() {
  return <AuthCallback />;
}
