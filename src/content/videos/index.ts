import type { StationVideo } from "./types.ts";
import { englishVideos } from "./english.ts";

export { CHANNEL, PLAYLIST_URL } from "./english.ts";
export type { StationVideo } from "./types.ts";

const videos: Record<string, Record<string, StationVideo[]>> = { english: englishVideos };

/** Videos for one station of a subject (empty when none are attached). */
export const stationVideos = (subjectId: string, nodeId: string): StationVideo[] => videos[subjectId]?.[nodeId] ?? [];

export const videoHref = (id: string) => `https://www.youtube.com/watch?v=${id}`;
