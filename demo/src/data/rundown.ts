export const SEGMENT_KINDS = ["Talk", "Music", "News", "Ad"] as const;

export type SegmentKind = (typeof SEGMENT_KINDS)[number];

export type Segment = {
  id: string;
  title: string;
  kind: SegmentKind;
  /** Planned duration in seconds. */
  seconds: number;
};

/**
 * A radio show rundown. Producers reorder these constantly and under time
 * pressure, which is exactly when a drag interaction has to feel certain.
 */
export const rundown: Segment[] = [
  { id: "s-1", title: "Cold open", kind: "Talk", seconds: 90 },
  { id: "s-2", title: "Headlines", kind: "News", seconds: 150 },
  { id: "s-3", title: "Track: opener", kind: "Music", seconds: 215 },
  { id: "s-4", title: "Interview, part one", kind: "Talk", seconds: 480 },
  { id: "s-5", title: "Sponsor read", kind: "Ad", seconds: 45 },
  { id: "s-6", title: "Track: listener request", kind: "Music", seconds: 198 },
  { id: "s-7", title: "Interview, part two", kind: "Talk", seconds: 420 },
  { id: "s-8", title: "Traffic and weather", kind: "News", seconds: 75 },
];

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
