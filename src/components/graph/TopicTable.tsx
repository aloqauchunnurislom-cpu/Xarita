import Link from "next/link";
import { t } from "@/i18n";
import type { Topic } from "@/map/types";

export interface TopicTableRow {
  topic: Topic;
  /** The module that teaches it (in reviews). */
  home?: { number: string; title: string; href: string };
}

/** A station's grammar topics as a real table: topic · CEFR (and where the map places it) · status (design plan D4). */
export function TopicTable({ rows, lang, caption, subjectId }: { rows: TopicTableRow[]; lang: string; caption: string; subjectId?: string }) {
  // a subject that is not CEFR-levelled (Diskret tuzilmalar) names the column and the statuses its own way
  const own = subjectId ? t.graph.topicLabels[subjectId] : undefined;
  const status = own?.status ?? t.graph.status;
  return (
    <table className="mt-2 w-full border-collapse text-left text-sm">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-rule text-xs uppercase tracking-[0.12em] text-ink-3">
          <th scope="col" className="py-2 pr-3 font-semibold">{t.graph.colTopic}</th>
          <th scope="col" className={`py-2 pr-3 font-semibold ${own?.syntax ? "w-[45%]" : "w-24 sm:w-36"}`}>{own?.col ?? t.graph.colCefr}</th>
          <th scope="col" className="w-20 py-2 font-semibold sm:w-24">{t.graph.colStatus}</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-rule">
        {rows.map(({ topic, home }) => (
          <tr key={topic.id} className="align-top">
            <td className="py-3 pr-3">
              <span lang={lang} className="font-semibold text-ink">
                {topic.name}
              </span>
              {home && (
                <Link href={home.href} title={home.title} className="mt-0.5 block text-ink-3 underline underline-offset-4 hover:text-ink">
                  {t.graph.taughtIn(home.number)}
                  <span className="sr-only">: {home.title}</span>
                </Link>
              )}
            </td>
            {own?.syntax ? (
              // Linux: the command's form instead of the guide's chapter (user request 2026-12-06)
              <td className="py-3 pr-3">
                {topic.syntax ? (
                  <code className="block break-words font-mono text-[0.8rem] font-semibold leading-snug text-ink">{topic.syntax}</code>
                ) : (
                  <span className="text-ink-3">{own.syntax}</span>
                )}
              </td>
            ) : (
              <td className="tabular py-3 pr-3 text-ink-2">
                {topic.cefr}
                {topic.placed_at && topic.placed_at !== topic.cefr && <span className="block text-xs text-ink-3">{t.graph.placedAt(topic.placed_at)}</span>}
              </td>
            )}
            {/* parked topics are dropped by load.ts, so every status left has a label */}
            <td className="py-3 text-ink-2">{status[topic.status as keyof typeof status]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
