import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { t } from "@/i18n";
import { ProfileView } from "@/components/user/ProfileView";
import { mapRoute } from "@/map/route";

export const metadata: Metadata = { title: t.profile.title };

export default function ProfilePage() {
  const route = mapRoute("english");
  if (!route) notFound();
  return <ProfileView route={route} />;
}
