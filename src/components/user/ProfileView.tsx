"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { t } from "@/i18n";
import { earlierMapHref, mainMapHref, mistakesHref } from "@/map/links";
import { PASS, dueMistakes, quizActions, subjectOf, useQuizData } from "@/lib/quiz-store";
import { useVocabData, vocabActions } from "@/lib/vocab-store";
import { lineColor, softLine } from "@/lib/lines";
import { currentStreak, useHydrated, useUserData, userActions } from "@/lib/user-store";
import type { MapRoute } from "@/map/route";
import { nextStep, routeProgress } from "@/lib/next-step";
import { Avatar } from "@/components/ui/Avatar";
import { LineBullet } from "@/components/ui/LineBullet";
import { ProfileForm } from "./ProfileForm";
import { ReminderCard } from "./ReminderCard";
import { botApi, botConfigured } from "@/lib/bot-api";
import { OPEN_SURVEY_EVENT } from "./Onboarding";
import { SURVEY_ORDER } from "@/lib/survey";
import { authConfigured, useAuthUser } from "@/lib/auth";
import { signOutOfAccount } from "@/lib/account";
import { GoogleButton } from "./GoogleButton";

interface Props {
  /** The main map as a route: progress, next station and per-line progress follow it (src/map/route.ts). */
  route: MapRoute;
}

const panel = "rounded-2xl border border-rule bg-card";
const btn = "rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink";
const btnPrimary = "inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-opacity hover:opacity-85";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-yil ${d.getDate()}-${t.profile.months[d.getMonth()]}`;
}

/**
 * Save everything to a JSON file and restore it later (another browser, or after
 * clearing site data). The only way to move progress until a backend exists.
 */
function BackupCard() {
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function download() {
    const blob = new Blob([userActions.exportBackup()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `xarita-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setStatus(null);
  }

  async function restore(file: File | undefined) {
    if (!file) return;
    let added: number | null = null;
    try {
      if (file.size < 1_000_000) added = userActions.importBackup(await file.text());
    } catch {
      // unreadable file (removed, no permission): reported as invalid below
    }
    setStatus(added === null ? { ok: false, text: t.profile.backupInvalid } : { ok: true, text: t.profile.backupImported(added) });
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="p-5">
      <h3 className="font-semibold text-ink">{t.profile.backupTitle}</h3>
      <p className="mt-1 text-sm text-ink-3">{t.profile.backupText}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={download} className={btn}>
          {t.profile.backupExport}
        </button>
        <button type="button" onClick={() => fileRef.current?.click()} className={btn}>
          {t.profile.backupImport}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          tabIndex={-1}
          aria-hidden="true"
          className="hidden"
          onChange={(e) => restore(e.target.files?.[0])}
        />
      </div>
      <p role="status" className={`mt-2 min-h-5 text-sm ${status?.ok ? "text-ok" : "text-danger"}`}>
        {status?.text}
      </p>
    </div>
  );
}

function ResetCard({ disabled }: { disabled: boolean }) {
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="p-5">
      <h3 className="font-semibold text-ink">{t.profile.resetTitle}</h3>
      <p className="mt-1 text-sm text-ink-3">{t.profile.resetText}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {confirm ? (
          <>
            <button
              type="button"
              onClick={() => {
                userActions.resetProgress();
                quizActions.clear();
                vocabActions.clear();
                setConfirm(false);
              }}
              className="rounded-full bg-danger px-4 py-2 text-sm font-semibold text-paper transition-opacity hover:opacity-85"
            >
              {t.profile.resetConfirm}
            </button>
            <button type="button" onClick={() => setConfirm(false)} className={btn}>
              {t.auth.cancel}
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setConfirm(true)}
            disabled={disabled}
            className="rounded-full border border-danger px-4 py-2 text-sm font-semibold text-danger transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t.profile.reset}
          </button>
        )}
      </div>
    </div>
  );
}

/** The mistakes notebook in short (lib/quiz-store): how many questions, how many today, which tests to take again. */
function MistakesCard({ subjectId }: { subjectId: string }) {
  const data = useQuizData();
  const total = Object.values(data.mistakes).filter((m) => subjectOf(m.src) === subjectId).length;
  const due = dueMistakes(data, subjectId).length;
  const weak = Object.entries(data.results).filter(([k, r]) => subjectOf(k) === subjectId && r.best < r.n * PASS).length;
  return (
    <section aria-labelledby="mistakes-title" className={`${panel} flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6`}>
      <div className="min-w-0 flex-1">
        <h2 id="mistakes-title" className="font-bold text-ink">
          {t.mistakes.profileTitle}
        </h2>
        <p className="mt-1 text-sm text-ink-2">{t.mistakes.profileText(total, due)}</p>
        {weak > 0 && <p className="mt-1 text-sm font-semibold text-danger">{t.mistakes.profileWeak(weak)}</p>}
      </div>
      <Link href={mistakesHref(subjectId)} className={`${due > 0 ? btnPrimary : btn} self-start sm:self-center`}>
        {t.mistakes.open} <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}

/**
 * The account panel (separate from the public site): who you are, what is next,
 * progress per level, and settings. Plain on purpose — no decorative motion.
 */
export function ProfileView({ route }: Props) {
  const hydrated = useHydrated();
  const { profile, progress, survey, reminders } = useUserData();
  const account = useAuthUser();
  const quiz = useQuizData();
  const vocab = useVocabData();
  const [editing, setEditing] = useState(false);
  const [leaving, setLeaving] = useState(false);

  // Nothing is known until the browser's storage has been read.
  if (!hydrated) return <div className="min-h-[60vh]" aria-busy="true" />;

  if (!profile) {
    return (
      <div className="mx-auto max-w-xl space-y-4 px-4 py-12 sm:px-6">
        <div className={`${panel} p-8 text-center`}>
          <h1 className="text-2xl font-extrabold text-ink">{t.profile.guestTitle}</h1>
          <p className="mt-3 text-ink-2">{t.profile.guestText}</p>
          <Link href="/login" className={`${btnPrimary} mt-6`}>
            {t.profile.guestCta}
          </Link>
          <GoogleButton next="/profile" className="mx-auto mt-4 max-w-xs" />
        </div>
        {/* A new device: bring the profile and progress over from a backup file */}
        <div className={panel}>
          <BackupCard />
        </div>
      </div>
    );
  }

  const done = progress[route.progressKey] ?? {};
  const { learned, total } = routeProgress(route.levels, done);
  const percent = total ? Math.round((learned / total) * 100) : 0;
  const streak = currentStreak(progress);
  const myLevel = route.profileLevels.find((l) => l.id === profile.levelId) ?? null;
  const next = nextStep(route.levels, done, profile.levelId ? route.startLine[profile.levelId] : null);

  const stats = [
    { value: `${learned}/${total}`, label: t.profile.statsLearned },
    { value: `${percent}%`, label: t.profile.statsPercent },
    { value: String(streak), label: t.profile.statsStreak },
    { value: String(profile.goalMinutes), label: t.profile.statsGoal },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-8 sm:px-6 sm:py-10">
      {/* Who */}
      <section className={`${panel} relative overflow-hidden p-5 pt-6 sm:p-6 sm:pt-7`}>
        {/* the learner's own line: a stripe in their avatar colour */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: lineColor(profile.avatar).base }} />
        {editing ? (
          <>
            <h1 className="mb-6 text-xl font-extrabold text-ink">{t.auth.editTitle}</h1>
            <ProfileForm
              levels={route.profileLevels}
              initial={profile}
              submitLabel={t.auth.submitSave}
              onSaved={() => setEditing(false)}
              onCancel={() => setEditing(false)}
            />
          </>
        ) : (
          <div className="flex flex-wrap items-center gap-4">
            <Avatar name={profile.name} index={profile.avatar} size="lg" />
            <div className="min-w-0 flex-1">
              <h1 className="break-words text-2xl font-extrabold text-ink">{t.account.hello(profile.name)}</h1>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-3">
                <span className="rounded-full bg-card-2 px-2.5 py-0.5 font-semibold text-ink-2">
                  {myLevel
                    ? myLevel.title === myLevel.code
                      ? myLevel.code
                      : `${myLevel.code} · ${myLevel.title}`
                    : profile.levelId
                      ? profile.levelId.toUpperCase()
                      : t.profile.levelUnknown}
                </span>
                {t.profile.joined(formatDate(profile.createdAt))}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setEditing(true)} className={btn}>
                {t.profile.edit}
              </button>
              <button
                type="button"
                disabled={leaving}
                onClick={async () => {
                  // the bot forgets this chat too (best effort; the link code is removed here anyway)
                  if (botConfigured && reminders?.linked) botApi.unlink(reminders.linkCode).catch(() => {});
                  if (account) {
                    setLeaving(true);
                    await signOutOfAccount();
                    setLeaving(false);
                  } else userActions.signOut();
                }}
                title={account ? t.profile.signOutAccountHint : t.profile.signOutHint}
                className="rounded-full border border-rule-2 px-4 py-2 text-sm text-ink-2 transition-colors hover:border-danger hover:text-danger"
              >
                {t.profile.signOut}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Next step */}
      <section className={`${panel} flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6`}>
        {next ? (
          <>
            <LineBullet index={next.levelIndex} code={next.level.code} size="lg" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-3">{t.profile.continueEyebrow}</p>
              <h2 className="mt-1 text-xl font-bold text-ink">{next.topic.title}</h2>
              <p className="text-sm text-ink-3">
                {next.level.code} · {next.level.title}
              </p>
            </div>
            <Link href={next.topic.href ?? mainMapHref} className={`${btnPrimary} self-start sm:self-center`}>
              {t.profile.continueCta} <span aria-hidden="true">→</span>
            </Link>
          </>
        ) : (
          <div>
            <h2 className="text-xl font-bold text-ink">{t.profile.allDoneTitle}</h2>
            <p className="mt-1 text-ink-2">{t.profile.allDoneText}</p>
          </div>
        )}
      </section>

      <MistakesCard subjectId={route.subjectId} />

      {/* Numbers */}
      <ul className={`${panel} grid grid-cols-2 md:grid-cols-4`}>
        {stats.map((s, i) => (
          <li
            key={s.label}
            className={`px-5 py-4 ${i % 2 ? "border-l border-rule" : ""} ${i > 1 ? "border-t border-rule md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
          >
            <p className="tabular text-2xl font-extrabold text-ink">{s.value}</p>
            <p className="mt-0.5 text-sm text-ink-3">{s.label}</p>
          </li>
        ))}
      </ul>

      {/* Progress by level */}
      <section aria-labelledby="progress-title" className={`${panel} p-5 sm:p-6`}>
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="progress-title" className="font-bold text-ink">
            {t.profile.progressTitle}
          </h2>
          <p className="text-sm text-ink-3">{route.title}</p>
        </div>
        <ul className="mt-4 divide-y divide-rule">
          {route.levels.map((level, i) => {
            const n = level.topics.filter((tp) => done[tp.id]).length;
            return (
              <li key={level.id}>
                <Link href={`${mainMapHref}#level-${level.id}`} className="group flex items-center gap-4 py-3">
                  <LineBullet index={i} code={level.code} size="sm" />
                  <span className="w-28 shrink-0 truncate text-sm font-medium text-ink group-hover:underline sm:w-40">{level.title}</span>
                  {/* the level as a small line: one dot per topic, filled when learned */}
                  {/* long lines (20+ stations) shrink their dots instead of overflowing a phone screen */}
                  <span aria-hidden="true" className="relative flex min-w-0 flex-1 items-center">
                    <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full" style={{ background: softLine(lineColor(i)) }} />
                    {level.topics.map((tp) => (
                      <span key={tp.id} className="relative flex min-w-0 flex-1 justify-center first:justify-start last:justify-end">
                        <span
                          title={tp.title}
                          className="block aspect-square w-full max-w-3.5 rounded-full border-2 sm:border-[3px]"
                          style={{ borderColor: lineColor(i).base, background: done[tp.id] ? lineColor(i).base : "var(--card)" }}
                        />
                      </span>
                    ))}
                  </span>
                  <span className="tabular w-12 shrink-0 text-right text-sm font-semibold text-ink-2">
                    {t.profile.levelProgress(n, level.topics.length)}
                    <span className="sr-only"> {t.progress.doneLabel}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Telegram reminders */}
      <ReminderCard />

      {/* Welcome survey answers */}
      <section aria-labelledby="survey-title" className={`${panel} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="survey-title" className="font-bold text-ink">
            {t.survey.profileTitle}
          </h2>
          <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SURVEY_EVENT))} className={btn}>
            {survey ? t.survey.profileEdit : t.survey.profileAnswer}
          </button>
        </div>
        {survey ? (
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {SURVEY_ORDER.map((q) => {
              const qq = t.survey.questions[q];
              const answer = (qq.options as Record<string, { label: string }>)[survey.answers[q]]?.label;
              return (
                <div key={q} className="rounded-xl bg-card-2 px-4 py-3">
                  <dt className="text-xs leading-snug text-ink-3">{qq.title}</dt>
                  <dd className="mt-1 font-semibold text-ink">{answer}</dd>
                </div>
              );
            })}
          </dl>
        ) : (
          <p className="mt-2 text-sm text-ink-3">{t.survey.profileEmpty}</p>
        )}
      </section>

      {/* Settings */}
      <section aria-labelledby="settings-title" className={panel}>
        <h2 id="settings-title" className="border-b border-rule px-5 py-4 font-bold text-ink">
          {t.account.settingsTitle}
        </h2>
        <div className="divide-y divide-rule">
          {authConfigured && (
            <div className="p-5">
              <h3 className="font-semibold text-ink">{t.auth.accountTitle}</h3>
              <p className="mt-1 break-words text-sm text-ink-3">{account ? t.auth.accountOn(account.email) : t.auth.accountOff}</p>
              {!account && <GoogleButton next="/profile" label={t.auth.googleLink} className="mt-3 max-w-xs" />}
            </div>
          )}
          {/* with an account the results are saved there; the file is for profiles kept only in this browser */}
          {!account && <BackupCard />}
          <ResetCard disabled={learned === 0 && Object.keys(quiz.results).length === 0 && Object.keys(quiz.mistakes).length === 0 && Object.keys(vocab).length === 0} />
        </div>
      </section>

      <p className="text-right">
        <Link href={earlierMapHref} className="text-xs text-ink-3 underline underline-offset-4 hover:text-ink">
          {t.account.earlierMap}
        </Link>
      </p>
    </div>
  );
}
