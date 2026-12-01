"use client";

import { QuizPanel } from "@/components/lesson/QuizPanel";
import type { QuizQuestion } from "@/content/lessons/types";
import { t } from "@/i18n";
import type { LineColor } from "@/lib/lines";

/** The questions of a reading text: the station test panel, whose "back" button returns to the text. */
export function ReadingQuiz({ questions, c, textId }: { questions: QuizQuestion[]; c: LineColor; textId: string }) {
  const back = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(textId)?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  };
  return <QuizPanel quiz={questions} c={c} onRules={back} backLabel={t.reading.backToText} />;
}
