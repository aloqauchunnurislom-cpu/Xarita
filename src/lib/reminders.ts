/**
 * Telegram reminders: what the learner chose (time, days) and how this browser is linked to the bot.
 * Plain module (no React, no network) — the store and the bot client both use it.
 * The contract with the bot server is in docs/telegram-bot.md.
 */

/** ISO weekdays: 1 = Monday … 7 = Sunday. */
export const WEEKDAYS = [1, 2, 3, 4, 5, 6, 7] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export interface ReminderSettings {
  /**
   * Secret that ties this browser to a Telegram chat (sent once as the bot's /start parameter,
   * afterwards as a bearer token). Never shown, never put in backups.
   */
  linkCode: string;
  /** The bot confirmed the link (the learner pressed Start). */
  linked: boolean;
  /** Telegram name the bot reported, shown as "Ulangan: …". */
  chatName: string | null;
  /** Reminders on/off (the link stays). */
  enabled: boolean;
  /** Local time "HH:MM", 24 h. */
  time: string;
  days: Weekday[];
  /** IANA time zone of this device, e.g. "Asia/Tashkent". */
  tz: string;
}

export const DEFAULT_TIME = "20:00";

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const CODE_RE = /^[A-Za-z0-9_-]{16,64}$/;

export const isTime = (v: unknown): v is string => typeof v === "string" && TIME_RE.test(v);

export function deviceTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

/** 32 random characters, safe for a Telegram deep link (`start` allows A–Z a–z 0–9 _ -, max 64). */
export function newLinkCode(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function defaultReminders(): ReminderSettings {
  return { linkCode: newLinkCode(), linked: false, chatName: null, enabled: true, time: DEFAULT_TIME, days: [...WEEKDAYS], tz: deviceTimeZone() };
}

const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Stored value → valid settings, or null. */
export function sanitizeReminders(v: unknown): ReminderSettings | null {
  if (!isRecord(v) || typeof v.linkCode !== "string" || !CODE_RE.test(v.linkCode)) return null;
  const days = Array.isArray(v.days) ? [...new Set(v.days.filter((d): d is Weekday => WEEKDAYS.includes(d as Weekday)))].sort((a, b) => a - b) : [...WEEKDAYS];
  return {
    linkCode: v.linkCode,
    linked: v.linked === true,
    chatName: typeof v.chatName === "string" ? v.chatName.slice(0, 64) : null,
    enabled: v.enabled !== false,
    time: isTime(v.time) ? v.time : DEFAULT_TIME,
    days,
    tz: typeof v.tz === "string" && v.tz.length <= 64 ? v.tz : deviceTimeZone(),
  };
}

/**
 * Short code shown BOTH on the site and in the bot's confirmation message ("AB12-CD"), so a person
 * pressing Start can see the request really came from the page in front of them (stops someone
 * sending a victim their own t.me/…?start=<code> link). = first 6 hex chars of SHA-256(code), uppercase.
 * The bot computes the same from the code it received (docs/telegram-bot.md §3.1).
 */
export async function confirmCode(code: string): Promise<string> {
  try {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(code));
    const hex = Array.from(new Uint8Array(digest).slice(0, 3), (b) => b.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();
    return `${hex.slice(0, 4)}-${hex.slice(4)}`;
  } catch {
    return ""; // no WebCrypto (insecure context): the bot still asks for confirmation
  }
}
