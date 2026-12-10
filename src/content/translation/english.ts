import type { TranslationTopic } from "../practice/types.ts";
import { a1Translation } from "./a1.ts";
import { a2Translation } from "./a2.ts";
import { b1Translation } from "./b1.ts";
import { b2Translation } from "./b2.ts";

/**
 * Translation practice by topic (user request 2026-12-10, replaces the 200 mixed sentences per level): one topic per grammar
 * station of the map (A1–B1) in the map's order, six topics for B2. Each topic has at least 20 sentences Uzbek → English and
 * 20 English → Uzbek that use only its own grammar and what comes before it. Criteria: docs/daraja-mezoni.md §5; checked by
 * `npm run validate:practice`.
 */
export const englishTranslation: TranslationTopic[] = [...a1Translation, ...a2Translation, ...b1Translation, ...b2Translation];
