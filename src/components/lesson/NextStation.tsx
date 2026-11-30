"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { t } from "@/i18n";
import { userActions } from "@/lib/user-store";
import { mapProgressKey, stationKey } from "@/map/progress";

export interface LessonNav {
  subjectId: string;
  nodeId: string;
  /** The next station on the line (learning order); none at the end of the map. */
  next?: { href: string; title: string; number: string };
}

/**
 * After the test: go on to the next station. With a good result the station is marked as learned on the way
 * ("Oʻrgandim — keyingi bekatga"); otherwise it is only a link, the mark stays the learner's own decision.
 */
export function NextStation({ nav, passed }: { nav: LessonNav; passed: boolean }) {
  const router = useRouter();
  const markAndGo = () => {
    userActions.setTopicDone(mapProgressKey(nav.subjectId), stationKey(nav.nodeId), true);
    if (nav.next) router.push(nav.next.href);
  };
  if (!nav.next)
    return passed ? (
      <button type="button" onClick={markAndGo} className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper">
        {t.lesson.markDone}
      </button>
    ) : null;
  return passed ? (
    <button type="button" onClick={markAndGo} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper">
      {t.lesson.markAndNext} <span aria-hidden="true">→</span>
    </button>
  ) : (
    <Link href={nav.next.href} className="inline-flex items-center gap-2 rounded-full border border-rule-2 px-4 py-2 text-sm font-semibold text-ink hover:border-ink">
      {t.lesson.nextStation} <span aria-hidden="true">→</span>
    </Link>
  );
}
