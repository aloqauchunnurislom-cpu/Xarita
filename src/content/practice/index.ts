import { englishConversation } from "../conversation/english.ts";
import { englishIdioms } from "../idioms/english.ts";
import { englishTranslation } from "../translation/english.ts";
import { englishWriting } from "../writing/english.ts";
import type { ConversationSection, Idiom, PracticeLevel, TranslationTopic, WritingSample } from "./types.ts";

/**
 * Practice content by subject (user requests 2026-12-01 / 02): conversation pairs, idioms, translation sentences and
 * writing samples.
 * Server-side: pages pass the data to their client components as props.
 */
export interface PracticeData {
  conversation: ConversationSection[];
  idioms: Record<PracticeLevel, Idiom[]>;
  translation: TranslationTopic[];
  writing: WritingSample[];
}

const data: Record<string, PracticeData> = {
  english: { conversation: englishConversation, idioms: englishIdioms, translation: englishTranslation, writing: englishWriting },
};

export const practiceSubjects = Object.keys(data);
export const practiceData = (subjectId: string): PracticeData | undefined => data[subjectId];
export const conversationCount = (d: PracticeData) => d.conversation.reduce((n, s) => n + s.pairs.length, 0);
export const idiomCount = (d: PracticeData) => Object.values(d.idioms).reduce((n, l) => n + l.length, 0);
export const translationCount = (d: PracticeData) => d.translation.reduce((n, s) => n + s.toEn.length + s.toUz.length, 0);
export const translationTopic = (subjectId: string, id: string): TranslationTopic | undefined => data[subjectId]?.translation.find((x) => x.id === id);
/** the translation topic of a map station (shown on its page) */
export const translationOfStation = (subjectId: string, nodeId: string): TranslationTopic | undefined => data[subjectId]?.translation.find((x) => x.station === nodeId);
