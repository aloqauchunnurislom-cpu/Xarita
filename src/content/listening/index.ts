import { englishListening } from "./english.ts";
import type { ListeningData } from "./types.ts";

export type { ListeningData, ListeningGroup, ListeningVideo } from "./types.ts";

/** Listening videos by subject (2026-12-08). Server-side data. */
const data: Record<string, ListeningData> = { english: englishListening };

export const listeningSubjects = Object.keys(data);
export const listeningData = (subjectId: string): ListeningData | undefined => data[subjectId];
export const listeningCount = (d: ListeningData) => d.groups.reduce((n, g) => n + g.videos.length, 0);

/** The video's own topic without the playlist's repeated tags («English shadowing», «Level A1», …). */
export const shortTitle = (title: string) =>
  title
    .split("|")
    .map((s) => s.trim())
    .filter((s) => s && !/^(english shadowing|level a1|how to improve english|a1 (english )?shadowing( practice)?)$/i.test(s))
    .join(" · ") || title;

export const videoHref = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const duration = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
