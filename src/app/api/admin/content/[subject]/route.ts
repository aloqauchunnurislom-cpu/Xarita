import { subjects } from "@/content";
import { parseSubject } from "@/content/validate";
import { guardLocal, json, readJson, readProjectJson, writeProjectJson } from "@/lib/server/local-admin";

/**
 * Admin content editor, LOCAL ONLY (see lib/server/local-admin.ts): read / replace one subject's JSON file.
 * Only registered subjects, only their fixed file `src/content/subjects/<id>.json`.
 */
export const dynamic = "force-dynamic";

const fileOf = (id: string) => (subjects.some((s) => s.id === id) ? `src/content/subjects/${id}.json` : null);

export async function GET(req: Request, { params }: { params: Promise<{ subject: string }> }) {
  const denied = guardLocal(req, false);
  if (denied) return denied;
  const file = fileOf((await params).subject);
  if (!file) return json({ errors: ["Bunday fan yoʻq"] }, 404);
  return json({ subject: await readProjectJson(file) });
}

export async function PUT(req: Request, { params }: { params: Promise<{ subject: string }> }) {
  const denied = guardLocal(req, true);
  if (denied) return denied;
  const id = (await params).subject;
  const file = fileOf(id);
  if (!file) return json({ errors: ["Bunday fan yoʻq"] }, 404);
  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return json({ errors: ["Notoʻgʻri yoki juda katta JSON"] }, 400);
  }
  const { subject, errors } = parseSubject(body);
  if (!subject) return json({ errors }, 422);
  if (subject.id !== id) return json({ errors: ["Fan id’sini oʻzgartirib boʻlmaydi"] }, 422);
  await writeProjectJson(file, subject);
  return json({ ok: true });
}
