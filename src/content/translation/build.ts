import type { PracticeLevel, ToEnItem, ToUzItem, TranslationTopic } from "../practice/types.ts";

/** Uzbek → English: the first answer is shown, the rest are accepted too; "~answer" is accepted but never shown. */
export const u = (uz: string, ...en: string[]): ToEnItem => ({ uz, en });
/** English → Uzbek. */
export const e = (en: string, uz: string): ToUzItem => ({ en, uz });

export const topic = (id: string, level: PracticeLevel, station: string | null, toEn: ToEnItem[], toUz: ToUzItem[], title?: string, titleUz?: string): TranslationTopic => ({
  id,
  level,
  station,
  ...(title ? { title, titleUz } : {}),
  toEn,
  toUz,
});
