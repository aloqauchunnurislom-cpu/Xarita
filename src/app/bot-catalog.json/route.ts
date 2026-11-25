import { subjects } from "@/content";
import { topicHref } from "@/content/links";
import { site } from "@/lib/site";

/**
 * Public catalog for the Telegram bot server (docs/telegram-bot.md §3): subjects → levels → topics with
 * their titles and page URLs. The bot takes every title and link it puts in a message from HERE, never
 * from what a browser sends — so nobody can make the bot send arbitrary text or links in our name.
 * Static (built once per deploy); the bot re-fetches it e.g. hourly.
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json({
    v: 1,
    site: site.url,
    subjects: subjects.map((s) => ({
      id: s.id,
      title: s.title,
      levels: s.levels.map((l) => ({
        id: l.id,
        code: l.code,
        topics: l.topics.map((tp) => ({ id: tp.id, title: tp.title, url: `${site.url}${topicHref(s.id, tp.id)}` })),
      })),
    })),
  });
}
