"use client";

import Link from "next/link";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import { nextStep, routeProgress, type RouteLevel } from "@/lib/next-step";
import { useUserData } from "@/lib/user-store";
import { LineBullet } from "@/components/ui/LineBullet";

interface Props {
  /** Progress key in the browser store: the main map's "<subject>-xarita". */
  progressKey: string;
  subjectTitle: string;
  levels: RouteLevel[];
  /** Profile level → line id to start from. */
  startLine: Record<string, string>;
}

/**
 * "Continue where you stopped" for returning learners. Renders nothing for a first
 * visit (no profile, nothing learned) and on the server, so new visitors see the plain page.
 */
export function ResumeCard({ progressKey, subjectTitle, levels, startLine }: Props) {
  const { profile, progress } = useUserData();
  const done = progress[progressKey] ?? {};
  const { learned, total } = routeProgress(levels, done);
  if (!profile && learned === 0) return null;

  const next = nextStep(levels, done, profile?.levelId ? startLine[profile.levelId] : null);
  const c = lineColor(next?.levelIndex ?? levels.length - 1);
  const percent = total ? (learned / total) * 100 : 0;

  return (
    <section aria-labelledby="resume-title" className="rise mx-auto max-w-6xl px-4 sm:px-6">
      {/* a ticket: the stub on the left (line + progress), perforation, the journey on the right */}
      <div className="ticket relative flex flex-col overflow-hidden rounded-2xl border border-rule bg-card sm:flex-row">
        <div className="flex items-center gap-4 border-b border-dashed border-rule-2 p-5 sm:w-56 sm:flex-col sm:items-start sm:border-b-0 sm:border-r">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-3">{t.home.ticket}</p>
          {next && <LineBullet index={next.levelIndex} code={next.level.code} size="lg" />}
          <p className="tabular ml-auto text-sm font-semibold text-ink-2 sm:ml-0">{t.home.resumeProgress(learned, total)}</p>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
          <div className="min-w-0 flex-1">
            <h2 id="resume-title" className="font-bold text-ink">
              {profile ? t.home.resumeGreeting(profile.name.split(" ")[0]) : t.home.resumeGuest}
            </h2>
            <p className="mt-0.5 text-sm text-ink-3">{subjectTitle}</p>
            {next ? (
              <p className="mt-2 text-ink-2">
                {t.home.resumeNext}: <span className="font-semibold text-ink">{next.topic.title}</span>
              </p>
            ) : (
              <p className="mt-2 font-semibold text-ok">{t.home.resumeDone}</p>
            )}
            <div aria-hidden="true" className="mt-3 h-1.5 overflow-hidden rounded-full bg-card-2">
              <div className="h-full rounded-full" style={{ width: `${percent}%`, background: c.base }} />
            </div>
          </div>
          {next && (
            <Link
              href={next.topic.href ?? "/"}
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-ink px-5 py-2.5 font-semibold text-paper transition-opacity hover:opacity-85 sm:self-center"
            >
              {t.home.resumeCta} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
