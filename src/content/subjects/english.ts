/**
 * English for Uzbek speakers — the data lives in `english.json` (edited in the admin panel,
 * /admin/content, or by hand). It is checked by `validate.ts` when the registry loads.
 *
 * A1–A2: four tenses, one week each (Present Simple, Present Continuous, Past Simple → A1;
 * Present Perfect → A2). Structure, subtopics, CEFR levels and textbook units come from the
 * source maps in `manba/` (Destination A1/A2, Murphy, Eastwood) and the NotebookLM answer
 * `manba/javob.txt`. Still "draft": not reviewed by a teacher.
 * B1–C1: ⚠️ placeholder SAMPLE content — replace in Stage 3.
 *
 * Before 2026-11-24 this file was TypeScript with prompt helpers; the original is kept in
 * `manba/english-ts-zaxira-2026-11-24.txt`, the helpers in `../templates.ts`.
 */
import type { Subject } from "../types";
import data from "./english.json";

export const english = data as Subject;
