import { englishConversation } from "../conversation/english.ts";
import { englishIdioms } from "../idioms/english.ts";
import { englishTranslation } from "../translation/english.ts";
import type { ConversationSection, Idiom, PracticeLevel, TranslationSet } from "./types.ts";

/**
 * Practice content by subject (user request 2026-12-01): conversation pairs, idioms and translation sentences.
 * Server-side: pages pass the data to their client components as props.
 */
export interface PracticeData {
  conversation: ConversationSection[];
  idioms: Record<PracticeLevel, Idiom[]>;
  translation: TranslationSet[];
}

const data: Record<string, PracticeData> = {
  english: { conversation: englishConversation, idioms: englishIdioms, translation: englishTranslation },
};

export const practiceSubjects = Object.keys(data);
export const practiceData = (subjectId: string): PracticeData | undefined => data[subjectId];
export const conversationCount = (d: PracticeData) => d.conversation.reduce((n, s) => n + s.pairs.length, 0);
export const idiomCount = (d: PracticeData) => Object.values(d.idioms).reduce((n, l) => n + l.length, 0);
export const translationCount = (d: PracticeData) => d.translation.reduce((n, s) => n + s.toEn.length + s.toUz.length, 0);
