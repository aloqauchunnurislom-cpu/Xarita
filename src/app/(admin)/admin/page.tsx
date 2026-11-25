import { subjects } from "@/content";
import { Dashboard, type ContentSummary } from "@/components/admin/Dashboard";

export default function AdminHome() {
  const content: ContentSummary[] = subjects.map((s) => {
    const topics = s.levels.flatMap((l) => l.topics);
    return {
      id: s.id,
      title: s.title,
      levels: s.levels.length,
      topics: topics.length,
      prompts: topics.reduce((n, tp) => n + tp.prompts.length, 0),
      resources: new Set(topics.flatMap((tp) => tp.resources.map((r) => r.url))).size,
      drafts: topics.filter((tp) => tp.status === "draft").length,
    };
  });
  return <Dashboard content={content} />;
}
