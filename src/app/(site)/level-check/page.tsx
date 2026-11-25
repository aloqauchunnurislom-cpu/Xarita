import type { Metadata } from "next";
import { t } from "@/i18n";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";

export const metadata: Metadata = { title: t.levelCheck.title };

export default function LevelCheckPage() {
  return <PlaceholderPage title={t.levelCheck.title} text={t.levelCheck.text} note={t.levelCheck.note} />;
}
