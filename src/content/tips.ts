import raw from "../../data/maslahatlar.json" with { type: "json" };

/** A tip / quote on /maslahatlar (data/maslahatlar.json — newest first). */
export interface Tip {
  id: string;
  date: string;
  author: string;
  title?: string;
  text: string;
}

/** Strict shape check: a broken file fails the build instead of showing half a page. */
function parse(v: unknown): Tip[] {
  const items = (v as { items?: unknown }).items;
  if (!Array.isArray(items)) throw new Error("data/maslahatlar.json: items must be a list");
  const ids = new Set<string>();
  return items.map((it, i) => {
    const r = it as Record<string, unknown>;
    const where = `data/maslahatlar.json item ${i + 1}`;
    if (typeof r.id !== "string" || !/^[a-z0-9-]{2,64}$/.test(r.id) || ids.has(r.id)) throw new Error(`${where}: bad or repeated id`);
    ids.add(r.id);
    if (typeof r.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(r.date)) throw new Error(`${where}: date must be YYYY-MM-DD`);
    if (typeof r.author !== "string" || !r.author.trim()) throw new Error(`${where}: author is required`);
    if (typeof r.text !== "string" || r.text.trim().length < 10) throw new Error(`${where}: text is required`);
    if (r.title !== undefined && typeof r.title !== "string") throw new Error(`${where}: title must be text`);
    return { id: r.id, date: r.date, author: r.author.trim(), title: (r.title as string | undefined)?.trim() || undefined, text: r.text.trim() };
  });
}

export const tips: Tip[] = parse(raw);
