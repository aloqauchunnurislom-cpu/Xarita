import type { Metadata } from "next";
import { routeLevels, subjects } from "@/content";
import { t } from "@/i18n";
import { ProfileView } from "@/components/user/ProfileView";

export const metadata: Metadata = { title: t.profile.title };

export default function ProfilePage() {
  const subject = subjects[0];
  return <ProfileView subjectId={subject.id} subjectTitle={subject.title} levels={routeLevels(subject)} />;
}
