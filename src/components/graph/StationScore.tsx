"use client";

import { t } from "@/i18n";
import { PASS, useQuizData } from "@/lib/quiz-store";
import { useHydrated, useUserData } from "@/lib/user-store";
import { mapProgressKey, stationKey } from "@/map/progress";

/**
 * The station's saved test result beside "Oʻrgandim" (lib/quiz-store). A station marked as learned whose test was never
 * passed says so: the mark is the learner's own word, the test is the proof.
 */
export function StationScore({ subjectId, nodeId }: { subjectId: string; nodeId: string }) {
  const hydrated = useHydrated();
  const { profile, progress } = useUserData();
  const { results } = useQuizData();
  if (!hydrated || !profile) return null;
  const r = results[`${subjectId}:${stationKey(nodeId)}`];
  const done = Boolean(progress[mapProgressKey(subjectId)]?.[stationKey(nodeId)]);
  const chip = "inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-2 text-sm text-ink";
  if (!r) return done ? <p className={`${chip} border border-dashed border-rule-2 text-ink-2`}>{t.graph.score.notTaken}</p> : null;
  const passed = r.best >= r.n * PASS;
  return (
    <p className={chip} title={t.graph.score.title(r.last, r.n)}>
      <span aria-hidden="true" className={passed ? "text-ok" : "text-danger"}>
        {passed ? "✓" : "!"}
      </span>
      <span className="tabular font-semibold">{t.graph.score.best(r.best, r.n)}</span>
      {!passed && <span className="text-ink-2">· {t.graph.score.retry}</span>}
    </p>
  );
}
