/**
 * Client for the separate XARITA Telegram bot server (contract: docs/telegram-bot.md).
 * The site has no server of its own: the browser talks to the bot's HTTP API directly.
 * The link code is the only credential (bearer token); the bot token never reaches the browser.
 *
 * Configure with (see .env.example):
 *   NEXT_PUBLIC_TELEGRAM_BOT   bot username without "@", e.g. xarita_eslatma_bot
 *   NEXT_PUBLIC_BOT_API_URL    the bot server's public https address, e.g. https://bot.xarita.uz
 * Without both, the reminders card says the bot is coming soon and nothing is sent.
 */
import type { ReminderSettings } from "./reminders";

const rawBot = (process.env.NEXT_PUBLIC_TELEGRAM_BOT ?? "").replace(/^@/, "").trim();
/** Telegram usernames: 5–32 of A–Z a–z 0–9 _ (anything else is ignored rather than put into a URL). */
const BOT = /^[A-Za-z0-9_]{5,32}$/.test(rawBot) ? rawBot : "";

/** The bot server's origin. In production only https (link codes and admin tokens must not travel in clear text). */
function apiBase(): string {
  const raw = (process.env.NEXT_PUBLIC_BOT_API_URL ?? "").trim();
  try {
    const u = new URL(raw);
    const secure = u.protocol === "https:" || (process.env.NODE_ENV !== "production" && u.protocol === "http:");
    return secure && !u.username && !u.password ? u.origin + u.pathname.replace(/\/$/, "") : "";
  } catch {
    return "";
  }
}
const API = apiBase();

export const botConfigured = Boolean(BOT && API);
export const botUsername = BOT;
/** Base URL of the bot server's HTTP API ("" when not configured). */
export const botApiBase = API;

/** Opens the bot in Telegram with the link code as the /start parameter. */
export const botStartLink = (code: string) => `https://t.me/${BOT}?start=${code}`;

/**
 * What the bot needs to write a useful reminder. Versioned: the bot must ignore unknown fields.
 * IDs only, no free text: titles and links come from the site's /bot-catalog.json on the bot side,
 * so a tampered browser cannot make the bot send arbitrary words or URLs.
 */
export interface BotSnapshot {
  v: 2;
  settings: Pick<ReminderSettings, "enabled" | "time" | "days" | "tz">;
  /** One entry per subject. */
  subjects: {
    id: string;
    learned: number;
    total: number;
    /** The next unfinished topic ("chala vazifa") — its id in the catalog; null when the route is finished. */
    next: string | null;
  }[];
  /** When a topic was last marked as learned (ISO), so the bot can skip days the learner already studied. */
  lastLearnedAt: string | null;
  streak: number;
  /** Site language, for the bot's message text. */
  lang: "uz";
}

export type LinkStatus = { linked: true; chatName: string | null } | { linked: false };

async function call(path: string, code: string, init: RequestInit = {}, timeoutMs = 8000): Promise<Response> {
  if (!botConfigured) throw new Error("bot not configured");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`${API}${path}`, {
      ...init,
      signal: ctrl.signal,
      headers: { Authorization: `Bearer ${code}`, ...(init.body ? { "Content-Type": "application/json" } : {}) },
    });
    if (!res.ok && res.status !== 404) throw new Error(`bot api ${res.status}`);
    return res;
  } finally {
    clearTimeout(timer);
  }
}

export const botApi = {
  /** Has the learner pressed Start in the bot with this code? (404 = not yet) */
  async status(code: string): Promise<LinkStatus> {
    const res = await call("/v1/link", code);
    if (res.status === 404) return { linked: false };
    const data: unknown = await res.json().catch(() => null);
    const name = data && typeof data === "object" && "chatName" in data && typeof data.chatName === "string" ? data.chatName : null;
    return { linked: true, chatName: name };
  },
  /** Replace the learner's reminder settings and progress snapshot on the bot. */
  async sync(code: string, snapshot: BotSnapshot): Promise<boolean> {
    const res = await call("/v1/reminder", code, { method: "PUT", body: JSON.stringify(snapshot) });
    return res.ok;
  },
  /** Ask the bot to send a test reminder now. */
  async test(code: string): Promise<boolean> {
    const res = await call("/v1/test", code, { method: "POST" });
    return res.ok;
  },
  /** Forget this link on the bot (the chat stops getting reminders). */
  async unlink(code: string): Promise<void> {
    await call("/v1/link", code, { method: "DELETE" });
  },
};

const SURVEY_ID_KEY = "xarita:survey-id";

/**
 * Sends the welcome survey answers to the bot server for the author's statistics (admin panel).
 * Anonymous: only the answer ids and a random id of this browser (so a changed answer replaces
 * the old one instead of counting twice). No name, no profile. Best effort — never blocks the UI.
 */
export function sendSurvey(answers: Record<string, string>): void {
  if (!botConfigured) return;
  let id: string | null = null;
  try {
    id = window.localStorage.getItem(SURVEY_ID_KEY);
    if (!id || !/^[A-Za-z0-9_-]{16,64}$/.test(id)) {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      id = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
      window.localStorage.setItem(SURVEY_ID_KEY, id);
    }
  } catch {
    return; // no storage: skip rather than count the same person many times
  }
  fetch(`${API}/v1/survey`, {
    method: "POST",
    credentials: "omit",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ v: 1, id, answers }),
    keepalive: true,
  }).catch(() => {});
}
