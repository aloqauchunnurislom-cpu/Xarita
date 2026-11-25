import Link from "next/link";
import { t } from "@/i18n";
import type { Topic } from "@/map/types";

/** One grammar topic with its CEFR and status labels. `home`: the module that teaches it (in reviews). */
export function TopicRow({ topic, lang, home }: { topic: Topic; lang: string; home?: { number: string; title: string; href: string } }) {
  // parked topics are dropped by load.ts, so every status left has a label
  const status = t.graph.status[topic.status as keyof typeof t.graph.status];
  const tag = "rounded-full border border-rule-2 px-2.5 py-0.5 text-xs font-semibold text-ink-2";
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
      <span className="min-w-0">
        <span lang={lang} className="font-semibold text-ink">
          {topic.name}
        </span>
        {home && (
          <Link href={home.href} title={home.title} className="mt-0.5 block text-sm text-ink-3 underline underline-offset-4 hover:text-ink">
            {t.graph.taughtIn(home.number)}<span className="sr-only">: {home.title}</span>
          </Link>
        )}
      </span>
      <span className="flex flex-wrap gap-1.5">
        <span className={tag}>{t.graph.cefr(topic.cefr)}</span>
        {topic.placed_at && <span className={tag}>{t.graph.placedAt(topic.placed_at)}</span>}
        <span className={tag}>{status}</span>
      </span>
    </li>
  );
}
