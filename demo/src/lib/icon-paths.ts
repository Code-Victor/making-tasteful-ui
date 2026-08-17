/**
 * Icon geometry, drawn for this talk on a 24x24 box with a 2px stroke.
 *
 * Not lucide's paths. The animated icon demos exist to show the anatomy of an
 * animated icon, and you cannot show anatomy with a path you pasted. The
 * library answer lives at /motion/icons and is a different argument.
 *
 * Every shape is split at the joint that has to move. The bell is a body, a
 * clapper and a stem, so the ring can pivot on the crown instead of the
 * centre. The trash is a can and a lid, so the lid can lift. Merged into one
 * path each they would draw identically and animate as a lump, which is
 * exactly the difference these demos are about.
 */

/** A ribbon with a notch cut out of the bottom edge. */
export const BOOKMARK =
  "M6.2 4.6a1.6 1.6 0 0 1 1.6-1.6h8.4a1.6 1.6 0 0 1 1.6 1.6V21l-5.8-4.1L6.2 21Z";

/** Dome and skirt. The stem is separate so the crown reads as a pivot. */
export const BELL_BODY =
  "M6.5 9.7a5.5 5.5 0 0 1 11 0c0 4 1 5.9 2.3 7.3H4.2C5.5 15.6 6.5 13.7 6.5 9.7Z";
export const BELL_CLAPPER = "M9.9 20.1a2.1 2.1 0 0 0 4.2 0";
export const BELL_STEM = "M12 4.2V2.7";

/** Can, then lid bar and handle. The lid is the half that moves. */
export const TRASH_CAN =
  "M6.6 8.9h10.8l-.9 11a1.7 1.7 0 0 1-1.7 1.6H9.2a1.7 1.7 0 0 1-1.7-1.6Z";
export const TRASH_LID = "M4.4 6.3h15.2";
export const TRASH_HANDLE =
  "M9.6 6.3V4.8a1.3 1.3 0 0 1 1.3-1.3h2.2a1.3 1.3 0 0 1 1.3 1.3v1.5";

/** Two quarter arcs for the lobes, two curves down to the point. */
export const HEART =
  "M12 20.7C12 20.7 3.4 15.6 3.4 9.9A4.9 4.9 0 0 1 8.3 5c1.8 0 3.1 1 3.7 2.1C12.6 6 13.9 5 15.7 5a4.9 4.9 0 0 1 4.9 4.9c0 5.7-8.6 10.8-8.6 10.8Z";

/** Lens at 10.6/10.6 r6.9. The handle leaves it on the diagonal. */
export const SEARCH_LENS = { cx: 10.6, cy: 10.6, r: 6.9 };
export const SEARCH_HANDLE = "M15.5 15.5 20.7 20.7";

export const PLAY = "M8.8 5.2 18.9 12 8.8 18.8Z";
export const PAUSE_BAR = {
  y: 5.2,
  w: 2.8,
  h: 13.6,
  rx: 1.4,
  left: 8.2,
  right: 13,
};

export const CHECK = "M4.9 12.7 9.5 17.3 19.1 6.9";

/**
 * transform-box: view-box puts transform-origin in viewBox units, so the
 * numbers read straight off the path data above. Without it the origin
 * resolves against each element's own bounding box, and "the crown of the
 * bell" quietly becomes "the middle of whatever this group holds".
 */
export function pivot(x: number, y: number) {
  return {
    transformBox: "view-box",
    transformOrigin: `${x}px ${y}px`,
  } as const;
}

/** The deck's own curve, as control points rather than the CSS string. */
export const EASE_OUT = [0, 0, 0.2, 1] as const;
export const EASE_OUT_CSS = "cubic-bezier(0, 0, 0.2, 1)";

/**
 * Seconds, because Motion wants seconds. Read the numbers as a budget: no
 * icon in this section spends more than 300ms, delays included.
 */
export const T = {
  press: 0.09,
  verb: 0.24,
  fill: 0.2,
  swap: 0.13,
  draw: 0.26,
} as const;
