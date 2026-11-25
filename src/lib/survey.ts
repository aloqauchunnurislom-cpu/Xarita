/**
 * The welcome survey asked once, right after a profile is created (the envelope).
 * Answers are stored as stable ids (not text), so they can be counted and sent later
 * (see docs/sorovnoma.md — sending is the next step). Texts live in `t.survey`.
 */
export const SURVEY_VERSION = 1;

export const SURVEY_QUESTIONS = {
  aiUse: ["daily", "weekly", "rarely", "never"],
  duration: ["starting", "lt6m", "6to12m", "1to3y", "gt3y"],
  selfLevel: ["a1", "a2", "b1", "b2", "c1", "unsure"],
} as const;

export type SurveyQuestion = keyof typeof SURVEY_QUESTIONS;
export type SurveyAnswers = { [Q in SurveyQuestion]: (typeof SURVEY_QUESTIONS)[Q][number] };

/** Order the questions are asked in. */
export const SURVEY_ORDER: SurveyQuestion[] = ["aiUse", "duration", "selfLevel"];

export interface SurveyRecord {
  version: number;
  answers: SurveyAnswers;
  /** ISO date-time the answers were given. */
  answeredAt: string;
}

/** True when `value` is one of the allowed answers of `question`. */
export function isAnswer<Q extends SurveyQuestion>(question: Q, value: unknown): value is SurveyAnswers[Q] {
  return typeof value === "string" && (SURVEY_QUESTIONS[question] as readonly string[]).includes(value);
}
