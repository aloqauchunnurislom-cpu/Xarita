"use client";

import { QuizPanel } from "@/components/lesson/QuizPanel";
import { MemberGate } from "@/components/user/MemberGate";
import type { QuizQuestion } from "@/content/lessons/types";
import { t } from "@/i18n";
import { lineColor } from "@/lib/lines";
import type { QuizTrack } from "@/lib/quiz-store";

/**
 * The test of one difference (members only, like every practice mode). An option like "'ll get" joins the word before
 * the gap ("I'll get"), so its prompt loses the space before `___`. "Qoidaga qaytish" scrolls back to the forms.
 */
export function DiffQuiz({ quiz, levelIndex, rulesId, track }: { quiz: QuizQuestion[]; levelIndex: number; rulesId: string; track: QuizTrack }) {
  const questions = quiz.map((q) => (q.options.some((o) => o.startsWith("'")) ? { ...q, prompt: q.prompt.replace(/\s___/g, "___") } : q));
  const back = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(rulesId)?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  };
  return (
    <MemberGate>
      <QuizPanel quiz={questions} c={lineColor(levelIndex)} onRules={back} backLabel={t.practice.differences.backToRules} track={track} />
    </MemberGate>
  );
}
