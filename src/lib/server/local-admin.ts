import "server-only";
import { randomBytes } from "node:crypto";
import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Guard + file helpers for the admin panel's LOCAL editors (content, site texts).
 * They write files in this project, so they work only:
 *   - in `next dev` (NODE_ENV=development) — in production the routes answer 404;
 *   - when the dev server is bound to this computer (`npm run dev` = -H 127.0.0.1); `npm run dev:lan` sets
 *     XARITA_LAN=1 and turns writing off, because then anyone on the network could reach the server;
 *   - for requests addressed to localhost (Host check against DNS rebinding) and, for writes, sent by the
 *     admin page itself (Origin check + JSON content type → cross-site pages cannot forge them).
 */
const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\])(:\d{1,5})?$/;
export const MAX_BODY = 2_000_000;

export function localAdminAllowed() {
  return process.env.NODE_ENV === "development" && process.env.XARITA_LAN !== "1";
}

const deny = (status: number, error: string) => Response.json({ errors: [error] }, { status, headers: { "Cache-Control": "no-store" } });

/** null = allowed; otherwise the Response to return. */
export function guardLocal(req: Request, write: boolean): Response | null {
  if (!localAdminAllowed()) return new Response("Not found", { status: 404 });
  const host = req.headers.get("host") ?? "";
  if (!LOCAL_HOST.test(host)) return deny(403, "Faqat localhost orqali ochilgan admin paneldan.");
  if (req.headers.get("sec-fetch-site") && req.headers.get("sec-fetch-site") !== "same-origin") return deny(403, "Boshqa saytdan kelgan soʻrov.");
  if (write) {
    const origin = req.headers.get("origin");
    if (!origin || origin !== `http://${host}`) return deny(403, "Soʻrov manbasi (Origin) mos emas.");
    if (!(req.headers.get("content-type") ?? "").startsWith("application/json")) return deny(415, "JSON kutilgan.");
  }
  return null;
}

/** Reads a JSON request body with a size limit. */
export async function readJson(req: Request): Promise<unknown> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > MAX_BODY) throw new Error("too large");
  const text = await req.text();
  if (text.length > MAX_BODY) throw new Error("too large");
  return JSON.parse(text);
}

/** Absolute path of a file inside the project (the caller passes fixed, whitelisted relative paths only). */
export const projectFile = (rel: string) => path.join(process.cwd(), rel);

export async function readProjectJson(rel: string): Promise<unknown> {
  return JSON.parse(await readFile(projectFile(rel), "utf8"));
}

/** Atomic write: a temp file next to the target, then rename (no half-written content file). */
export async function writeProjectJson(rel: string, data: unknown) {
  const file = projectFile(rel);
  const tmp = `${file}.${randomBytes(6).toString("hex")}.tmp`;
  await writeFile(tmp, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await rename(tmp, file);
}

export const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
