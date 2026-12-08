/** A YouTube video for listening and shadowing practice. The title is the author's own. */
export interface ListeningVideo {
  id: string;
  title: string;
  /** length in seconds */
  seconds: number;
}

export interface ListeningGroup {
  /** "short" (up to 7 minutes) or "long"; the Uzbek name comes from uz.ts */
  id: "short" | "long";
  videos: ListeningVideo[];
}

export interface ListeningData {
  channel: string;
  playlistUrl: string;
  level: string;
  groups: ListeningGroup[];
}
