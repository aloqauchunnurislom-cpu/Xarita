import type { StationLesson } from "./types";
import toBe from "./english/A1-01";

/**
 * Lessons of main-map stations, keyed by subject → graph node id. The station page (server) picks one and passes it
 * to the client component as a prop, so a page only ships its own lesson.
 */
const lessons: Record<string, Record<string, StationLesson>> = {
  english: {
    "A1-01": toBe,
  },
};

export const stationLesson = (subjectId: string, nodeId: string): StationLesson | undefined => lessons[subjectId]?.[nodeId];
export type { StationLesson } from "./types";
