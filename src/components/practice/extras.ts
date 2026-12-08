import type { MapExtra } from "@/components/reading/MapExtras";
import { conversationCount, idiomCount, practiceData, translationCount } from "@/content/practice";
import { differences } from "@/content/differences";
import { listeningCount, listeningData } from "@/content/listening";
import { readingTexts } from "@/content/reading";
import { verbsData } from "@/content/verbs";
import { t } from "@/i18n";
import { conversationHref, differencesHref, idiomsHref, listeningHref, mistakesHref, numbersHref, readingHref, themesHref, translationHref, verbsHref, vocabularyHref, writingHref } from "@/map/links";
import { vocabularyData } from "@/content/vocabulary";
import { getThemes } from "@/map/themes";

/**
 * Every practice section of a subject as sign cards (server-side): the hub page lists them all, the map page shows them
 * beside the map. Members-only pages are `gated` (guests go to sign-up first).
 */
export function practiceExtras(subjectId: string): MapExtra[] {
  const practice = practiceData(subjectId);
  const reading = readingTexts(subjectId);
  const themes = getThemes(subjectId);
  const verbs = verbsData(subjectId);
  const listening = listeningData(subjectId);
  const diffs = differences(subjectId);
  const vocab = vocabularyData(subjectId);
  const p = t.practice;
  return [
    ...(practice
      ? [
          { href: conversationHref(subjectId), title: p.conversation.title, titleEn: p.conversation.titleEn, hint: p.conversation.hint, meta: p.conversation.count(conversationCount(practice)), lineIndex: 0, code: "Q·A" },
          { href: idiomsHref(subjectId), title: p.idioms.title, titleEn: p.idioms.titleEn, hint: p.idioms.hint, meta: p.idioms.count(idiomCount(practice)), lineIndex: 1, code: "Id" },
          { href: writingHref(subjectId), title: p.writing.title, titleEn: p.writing.titleEn, hint: p.writing.hint, meta: p.writing.count(practice.writing.length), lineIndex: 2, code: "Wr" },
          { href: translationHref(subjectId), title: p.translation.title, titleEn: p.translation.titleEn, hint: p.translation.hint, meta: p.translation.count(translationCount(practice)), lineIndex: 3, code: "Tr" },
        ]
      : []),
    ...(diffs.length > 0 ? [{ href: differencesHref(subjectId), title: p.differences.title, titleEn: p.differences.titleEn, hint: p.differences.hint, meta: p.differences.count(diffs.length), lineIndex: 0, code: "≠" }] : []),
    ...(vocab.length > 0 ? [{ href: vocabularyHref(subjectId), title: p.vocabulary.title, titleEn: p.vocabulary.titleEn, hint: p.vocabulary.hint, meta: p.vocabulary.count(vocab.length, vocab.reduce((n, s) => n + s.words.length, 0)), lineIndex: 2, code: "abc" }] : []),
    ...(subjectId === "english" ? [{ href: numbersHref(subjectId), title: p.numbers.title, titleEn: p.numbers.titleEn, hint: p.numbers.hint, meta: p.numbers.count, lineIndex: 3, code: "123" }] : []),
    ...(listening ? [{ href: listeningHref(subjectId), title: p.listening.title, titleEn: p.listening.titleEn, hint: p.listening.hint, meta: p.listening.count(listeningCount(listening)), lineIndex: 1, code: "♪" }] : []),
    ...(reading.length > 0 ? [{ href: readingHref(subjectId), title: t.reading.mapLink, titleEn: t.reading.titleEn, hint: t.reading.mapLinkHint, meta: t.reading.count(reading.length), lineIndex: 2, code: "Aa" }] : []),
    ...(themes ? [{ href: themesHref(subjectId), title: t.themes.title, titleEn: t.themes.titleEn, hint: t.themes.metaDescription, meta: t.themes.count(themes.themes.length), lineIndex: 5, code: "T" }] : []),
    ...(verbs ? [{ href: verbsHref(subjectId), title: t.verbs.title, titleEn: t.verbs.titleEn, hint: t.verbs.mapHint, meta: t.verbs.count(verbs.verbs.length), lineIndex: 4, code: "V2", gated: true }] : []),
    // the learner's own wrong test answers, asked again over days (every map subject has station tests)
    { href: mistakesHref(subjectId), title: t.mistakes.title, titleEn: t.mistakes.titleEn, hint: t.mistakes.hint, meta: t.mistakes.meta, lineIndex: 0, code: "✗", gated: true },
  ];
}
