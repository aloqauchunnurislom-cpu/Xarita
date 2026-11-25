import type { Metadata } from "next";
import { subjectResources, subjects } from "@/content";
import { t } from "@/i18n";
import { ResourceLibrary } from "@/components/resources/ResourceLibrary";
import { MemberGate } from "@/components/user/MemberGate";

export const metadata: Metadata = { title: t.resourcesPage.title };

export default function ResourcesPage() {
  const subject = subjects[0];
  // Most widely recommended first.
  const items = subjectResources(subject)
    .map(({ resource, topics }) => ({
      resource,
      topics: topics.map(({ topic, level, levelIndex }) => ({
        id: topic.id,
        title: topic.title,
        levelCode: level.code,
        levelIndex,
      })),
    }))
    .sort((a, b) => b.topics.length - a.topics.length);

  return (
    <MemberGate>
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="rise max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-3">{subject.title}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.resourcesPage.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-2">{t.resourcesPage.text}</p>
      </header>
      <ResourceLibrary subjectId={subject.id} items={items} />
    </div>
    </MemberGate>
  );
}
