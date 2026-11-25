import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMapPath, getSubject, isDraft, subjectStats, subjects, type SubjectStats } from "@/content";
import { t } from "@/i18n";
import { SubjectMap } from "@/components/map/SubjectMap";
import { MemberGate } from "@/components/user/MemberGate";

type Params = { subject: string };

const STAT_KEYS: (keyof SubjectStats)[] = ["levels", "topics", "prompts", "checkpoints"];

export function generateStaticParams(): Params[] {
  return subjects.map((s) => ({ subject: s.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const subject = getSubject((await params).subject);
  // og:title / og:image are inherited (title template + app/opengraph-image.tsx); don't set `openGraph`
  // here — a child's openGraph object replaces the parent's and drops the image.
  return subject ? { title: subject.title, description: subject.description } : {};
}

export default async function SubjectMapPage({ params }: { params: Promise<Params> }) {
  const subject = getSubject((await params).subject);
  if (!subject) notFound();
  const stats = subjectStats(subject);

  return (
    <MemberGate>
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="rise grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-3">{subject.audience}</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{subject.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-2">{subject.description}</p>
          <p className="mt-2 max-w-2xl text-sm text-ink-3">{t.map.howTo}</p>
        </div>
        <dl className="grid grid-cols-4 gap-3 md:w-[24rem]">
          {STAT_KEYS.map((key) => (
            <div key={key} className="flex flex-col-reverse border-l-[3px] border-ink pl-3">
              <dt className="text-xs leading-tight text-ink-3">{t.stats[key]}</dt>
              <dd className="tabular text-2xl font-extrabold text-ink sm:text-3xl">{stats[key]}</dd>
            </div>
          ))}
        </dl>
        {isDraft(subject) && (
          <p role="note" className="rounded-xl bg-warn-soft px-4 py-3 text-sm text-warn-ink md:col-span-2">
            {t.map.draftNotice}
          </p>
        )}
      </header>
      <SubjectMap subjectId={subject.id} nodes={buildMapPath(subject)} />
    </div>
    </MemberGate>
  );
}
