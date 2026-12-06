import type { Metadata } from "next";
import { HabitYear } from "@/components/habits/HabitYear";
import { t } from "@/i18n";

export const metadata: Metadata = { title: t.habits.title, description: t.habits.text };

/** «Yoʻl 2027» (user request 2026-12-06): 12 habits, one per month, marked day by day (src/content/habits/2027.ts). */
export default function HabitsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="rise">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{t.habits.title}</h1>
        <p lang="en" className="mt-1 text-lg italic text-ink-3">
          {t.habits.titleEn}
        </p>
        <p className="mt-4 max-w-2xl text-ink-2">{t.habits.text}</p>
      </header>
      <HabitYear />
    </div>
  );
}
