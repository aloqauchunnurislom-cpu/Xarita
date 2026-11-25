import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSubject, routeTopics, subjects } from "@/content";
import { TopicPage } from "@/components/topic/TopicPage";
import { MemberGate } from "@/components/user/MemberGate";

type Params = { subject: string; topic: string };

export function generateStaticParams(): Params[] {
  return subjects.flatMap((s) => routeTopics(s).map(({ topic }) => ({ subject: s.id, topic: topic.id })));
}

export const dynamicParams = false;

function find(params: Params) {
  const subject = getSubject(params.subject);
  if (!subject) return null;
  const route = routeTopics(subject);
  const i = route.findIndex((r) => r.topic.id === decodeURIComponent(params.topic));
  return i < 0 ? null : { subject, route, i };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const found = find(await params);
  if (!found) return {};
  const { topic, level } = found.route[found.i];
  // og:image is inherited; don't set `openGraph` here (it would replace the root one).
  return { title: `${topic.title} · ${level.code}`, description: topic.description };
}

/** A topic on its own page (members only). */
export default async function TopicRoute({ params }: { params: Promise<Params> }) {
  const found = find(await params);
  if (!found) notFound();
  const { subject, route, i } = found;
  const { topic, level, levelIndex } = route[i];
  const neighbour = (j: number) =>
    route[j] ? { id: route[j].topic.id, title: route[j].topic.title, levelCode: route[j].level.code } : null;

  return (
    <MemberGate>
      <TopicPage
        subjectId={subject.id}
        level={{ id: level.id, code: level.code, title: level.title }}
        levelIndex={levelIndex}
        topic={topic}
        position={i + 1}
        total={route.length}
        prev={neighbour(i - 1)}
        next={neighbour(i + 1)}
        levelTopics={level.topics.map((tp) => ({ id: tp.id, title: tp.title, minor: tp.importance === "minor" }))}
      />
    </MemberGate>
  );
}
