import { parseSiteTexts } from "@/lib/site-texts";
import { guardLocal, json, readJson, readProjectJson, writeProjectJson } from "@/lib/server/local-admin";

/** Admin site-texts editor, LOCAL ONLY (see lib/server/local-admin.ts): `src/i18n/editable.json`. */
export const dynamic = "force-dynamic";
const FILE = "src/i18n/editable.json";

export async function GET(req: Request) {
  const denied = guardLocal(req, false);
  if (denied) return denied;
  return json({ texts: await readProjectJson(FILE) });
}

export async function PUT(req: Request) {
  const denied = guardLocal(req, true);
  if (denied) return denied;
  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return json({ errors: ["Notoʻgʻri yoki juda katta JSON"] }, 400);
  }
  const { texts, errors } = parseSiteTexts(body);
  if (!texts) return json({ errors }, 422);
  await writeProjectJson(FILE, texts);
  return json({ ok: true });
}
