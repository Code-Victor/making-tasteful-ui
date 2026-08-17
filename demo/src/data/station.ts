export type MetricIcon = "listeners" | "fill" | "segments" | "onair";

export type Metric = {
  id: string;
  label: string;
  value: string;
  delta: string;
  icon: MetricIcon;
};

/**
 * Tonight's numbers for the station dashboard. Four, because four is the count
 * that survives a wide page and breaks a narrow one, which is the whole demo.
 */
export const metrics: Metric[] = [
  {
    id: "m-1",
    label: "Live listeners",
    value: "12,480",
    delta: "+4.2%",
    icon: "listeners",
  },
  { id: "m-2", label: "Ad fill", value: "94%", delta: "+1.1%", icon: "fill" },
  {
    id: "m-3",
    label: "Segments",
    value: "8",
    delta: "planned",
    icon: "segments",
  },
  { id: "m-4", label: "On air in", value: "18:04", delta: "on time", icon: "onair" },
];

export type ChatTurn = {
  id: string;
  from: "you" | "agent";
  text: string;
};

/**
 * The agent lives beside the page rather than on top of it, so it is only ever
 * as wide as someone drags it. Short turns on purpose: a transcript that
 * scrolls is a different demo.
 */
export const conversation: ChatTurn[] = [
  { id: "t-1", from: "you", text: "We are ninety seconds long. What goes?" },
  {
    id: "t-2",
    from: "agent",
    text: "Trim the sponsor read to 0:30 and drop the listener request. That lands you at 18:02.",
  },
  { id: "t-3", from: "you", text: "Do the first one." },
  { id: "t-4", from: "agent", text: "Done. Sponsor read is now 0:30." },
];
