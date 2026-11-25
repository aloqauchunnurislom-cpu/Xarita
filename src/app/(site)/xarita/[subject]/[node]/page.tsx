import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { t } from "@/i18n";
import { mapHref } from "@/map/links";
import { getMap } from "@/map/load";
import { mapSubjects } from "@/map/registry";

type Params = { subject: string; node: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return mapSubjects.flatMap((s) => [...getMap(s.id)!.nodes.keys()].map((node) => ({ subject: s.id, node })));
}

async function find(params: Promise<Params>) {
  const { subject, node } = await params;
  const graph = getMap(subject);
  const found = graph?.nodes.get(node);
  return graph && found ? { graph, node: found } : null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const found = await find(params);
  return found ? { title: found.node.title } : {};
}

/** One station on its own page (details come in stage 3). */
export default async function GraphNodePage({ params }: { params: Promise<Params> }) {
  const found = await find(params);
  if (!found) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link href={mapHref(found.graph.subjectId)}>← {t.graph.back}</Link>
      <h1 className="mt-4 text-3xl font-extrabold text-ink">{found.node.title}</h1>
      <p className="mt-4 text-ink-3">{t.graph.lessonText}</p>
    </article>
  );
}
