/**
 * A "return to" address from the URL (e.g. `/login?next=…`) is attacker-controlled: only a path on
 * THIS site may come out. String checks like startsWith("/") are not enough — browsers drop tabs and
 * newlines and read "\" as "/", so "/\t/evil.com" or "/\\evil.com" become "//evil.com". Instead the
 * value is resolved exactly like the browser would and must stay on our origin.
 */
export function safeLocalPath(raw: string | null | undefined, origin: string, fallback: string): string {
  if (!raw || raw.length > 2000 || !raw.startsWith("/")) return fallback;
  try {
    const url = new URL(raw, origin);
    if (url.origin !== origin) return fallback;
    const path = `${url.pathname}${url.search}${url.hash}`;
    // after resolution it must still be a plain absolute path ("//x" would again be another host)
    return path.startsWith("/") && !path.startsWith("//") ? path : fallback;
  } catch {
    return fallback;
  }
}
