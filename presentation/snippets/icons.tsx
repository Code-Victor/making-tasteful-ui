"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useImperativeHandle, useState } from "react";
import {
  BELL_BODY,
  BELL_CLAPPER,
  BELL_STEM,
  BOOKMARK,
  CHECK,
  EASE_OUT,
  EASE_OUT_CSS,
  HEART,
  PAUSE_BAR,
  PLAY,
  SEARCH_HANDLE,
  SEARCH_LENS,
  T,
  TRASH_CAN,
  TRASH_HANDLE,
  TRASH_LID,
  pivot,
} from "@/lib/icon-paths";

/**
 * Hand-built animated icons. Original geometry, original choreography, all of
 * it inside the talk's own 300ms budget with ease-out on the way in.
 *
 * Four demos live here, one per slide in the icons run:
 *   /motion/icon-response   three buttons, three amounts of answer
 *   /motion/icon-verb       one generic animation against four specific ones
 *   /motion/icon-swap       a hard cut, a blur bridge, and a drawn check
 *   /motion/icon-fatigue    the same craft applied six times too often
 *
 * The library answer is /motion/icons and it is deliberately separate.
 */

/** One weight, one box, every icon in this file. */
const SVG = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: 2,
  viewBox: "0 0 24 24",
} as const;

export type VerbName =
  | "bell"
  | "trash"
  | "heart"
  | "search"
  | "bookmark"
  | "check";

/* -------------------------------------------------------------------------
   Shared plumbing
   ------------------------------------------------------------------------- */

/**
 * Heart, bookmark and check do not travel, they resolve, and a transform
 * cannot express any of the three. They are CSS transitions on a clip radius,
 * a clip inset and a dash offset, which also means Motion's own reduced
 * motion handling would miss all three. Hence the explicit check below.
 *
 * Clearing first and waiting a frame is what makes a second press replay
 * rather than land on a value that is already final.
 */
function useResolve(nonce: number): boolean {
  const [on, setOn] = useState(false);
  const [seen, setSeen] = useState(nonce);

  // Adjusting state during render rather than in an effect. React re-renders
  // before committing, so there is no second paint and no cascade. Same
  // pattern as context/stage-context.tsx.
  if (seen !== nonce) {
    setSeen(nonce);
    setOn(false);
  }

  useEffect(() => {
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setOn(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [nonce]);

  return on;
}

/* -------------------------------------------------------------------------
   Slide 1. Three buttons, three amounts of answer.
   ------------------------------------------------------------------------- */

export type Answer = "none" | "ack" | "full";

/**
 * Identical at rest is the premise, so nothing about the three differs except
 * what happens when a finger lands.
 *
 *   none  a drawing of a button
 *   ack   the press is heard and then forgotten
 *   full  the press is heard and it resolves to a saved state
 *
 * Driven from pointer events rather than whileTap, because the middle one has
 * to acknowledge and then deliberately not commit, and that distinction is
 * the entire demo.
 */
export function ResponseButton({
  answer,
  size = 76,
}: {
  answer: Answer;
  size?: number;
}) {
  const [held, setHeld] = useState(false);
  const [saved, setSaved] = useState(false);
  const reduce = useReducedMotion();

  const fillMs = reduce ? 0 : T.fill * 1000;

  return (
    <button
      aria-label={`Bookmark, ${answer}`}
      className="grid size-28 place-items-center rounded-2xl border transition-colors hover:bg-foreground/4"
      onClick={() => answer === "full" && setSaved((s) => !s)}
      onPointerCancel={() => setHeld(false)}
      onPointerDown={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onPointerUp={() => setHeld(false)}
      type="button"
    >
      <motion.svg
        {...SVG}
        animate={
          answer !== "none" && held ? { scale: 0.88, y: 2 } : { scale: 1, y: 0 }
        }
        height={size}
        transition={{ duration: T.press, ease: EASE_OUT }}
        width={size}
      >
        <path d={BOOKMARK} />
        {answer === "full" && (
          <path
            d={BOOKMARK}
            fill="currentColor"
            stroke="none"
            style={{
              // Ink running down from the fold, not a shape swelling in.
              clipPath: saved ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
              transition: `clip-path ${fillMs}ms ${EASE_OUT_CSS}`,
            }}
          />
        )}
      </motion.svg>
    </button>
  );
}

/* -------------------------------------------------------------------------
   Slide 2. The motion is a verb.
   ------------------------------------------------------------------------- */

// #region icon-bell-pivot
// A bell rings. It does not bounce, and the difference is one coordinate.
// pivot(12, 3) is the crown. The default origin is the middle of the glyph,
// and a bell swinging about its middle is a bell that wobbles.
const CROWN = pivot(12, 3);
const RING = { rotate: [0, -11, 9, -5, 0] };
// The clapper is its own group so it can lag the shell. 30ms, 270ms all in.
const SWING = { rotate: [0, 9, -7, 4, 0] };
const RING_T = { duration: T.verb, ease: EASE_OUT };
const SWING_T = { ...RING_T, delay: 0.03 };
// #endregion icon-bell-pivot

function RingBell({ nonce }: { nonce: number }) {
  return (
    <>
      <motion.g
        animate={RING}
        key={`shell-${nonce}`}
        style={CROWN}
        transition={RING_T}
      >
        <path d={BELL_BODY} />
        <path d={BELL_STEM} />
      </motion.g>
      <motion.g
        animate={SWING}
        key={`clapper-${nonce}`}
        style={CROWN}
        transition={SWING_T}
      >
        <path d={BELL_CLAPPER} />
      </motion.g>
    </>
  );
}

/** The lid comes off the can. It hinges on the left end of the bar. */
function LiftLid({ nonce }: { nonce: number }) {
  return (
    <>
      <path d={TRASH_CAN} />
      <motion.g
        animate={{ rotate: [0, -24, 0], y: [0, -1.6, 0] }}
        key={nonce}
        style={pivot(4.4, 6.3)}
        transition={RING_T}
      >
        <path d={TRASH_LID} />
        <path d={TRASH_HANDLE} />
      </motion.g>
    </>
  );
}

/** Outward from the middle, rather than a filled heart swelling into place. */
function FillHeart({ nonce }: { nonce: number }) {
  const on = useResolve(nonce);
  const reduce = useReducedMotion();

  return (
    <>
      <path d={HEART} />
      <path
        d={HEART}
        fill="currentColor"
        stroke="none"
        style={{
          clipPath: on ? "circle(66% at 50% 52%)" : "circle(0% at 50% 52%)",
          transition: `clip-path ${reduce ? 0 : T.fill * 1000}ms ${EASE_OUT_CSS}`,
        }}
      />
    </>
  );
}

/** The glass sweeps. It pivots on the end of the handle, where a hand is. */
function SweepGlass({ nonce }: { nonce: number }) {
  return (
    <motion.g
      animate={{ rotate: [0, -15, 7, 0] }}
      key={nonce}
      style={pivot(20.7, 20.7)}
      transition={RING_T}
    >
      <circle cx={SEARCH_LENS.cx} cy={SEARCH_LENS.cy} r={SEARCH_LENS.r} />
      <path d={SEARCH_HANDLE} />
    </motion.g>
  );
}

function FillBookmark({ nonce }: { nonce: number }) {
  const on = useResolve(nonce);
  const reduce = useReducedMotion();

  return (
    <>
      <path d={BOOKMARK} />
      <path
        d={BOOKMARK}
        fill="currentColor"
        stroke="none"
        style={{
          clipPath: on ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
          transition: `clip-path ${reduce ? 0 : T.fill * 1000}ms ${EASE_OUT_CSS}`,
        }}
      />
    </>
  );
}

// #region check-stroke-draw
export function DrawCheck({ drawn, ms }: { drawn: boolean; ms: number }) {
  // pathLength normalises the geometry to 1, so one dash covers the whole
  // stroke however long the real path is. The offset holds it out of sight.
  return (
    <path d={CHECK} pathLength={1} strokeDasharray={1}
      strokeDashoffset={drawn ? 0 : 1}
      style={{ transition: `stroke-dashoffset ${ms}ms ${EASE_OUT_CSS}` }} />
  );
}
// #endregion check-stroke-draw

function DrawnCheck({ nonce }: { nonce: number }) {
  const on = useResolve(nonce);
  const reduce = useReducedMotion();
  return <DrawCheck drawn={on} ms={reduce ? 0 : T.draw * 1000} />;
}

/** The still drawing, for the row that animates all four the same way. */
function StillGlyph({ name }: { name: VerbName }) {
  if (name === "bell") {
    return (
      <>
        <path d={BELL_BODY} />
        <path d={BELL_STEM} />
        <path d={BELL_CLAPPER} />
      </>
    );
  }
  if (name === "trash") {
    return (
      <>
        <path d={TRASH_CAN} />
        <path d={TRASH_LID} />
        <path d={TRASH_HANDLE} />
      </>
    );
  }
  if (name === "heart") return <path d={HEART} />;
  if (name === "search") {
    return (
      <>
        <circle cx={SEARCH_LENS.cx} cy={SEARCH_LENS.cy} r={SEARCH_LENS.r} />
        <path d={SEARCH_HANDLE} />
      </>
    );
  }
  if (name === "bookmark") return <path d={BOOKMARK} />;
  return <path d={CHECK} />;
}

function VerbGlyph({ name, nonce }: { name: VerbName; nonce: number }) {
  if (name === "bell") return <RingBell nonce={nonce} />;
  if (name === "trash") return <LiftLid nonce={nonce} />;
  if (name === "heart") return <FillHeart nonce={nonce} />;
  if (name === "search") return <SweepGlass nonce={nonce} />;
  if (name === "bookmark") return <FillBookmark nonce={nonce} />;
  return <DrawnCheck nonce={nonce} />;
}

/**
 * One icon, drawn once, animated two ways.
 *
 * The pulse is the generic move. It is here to be compared against, not
 * copied: it is what you write when you have not decided what the icon means,
 * the animation equivalent of lorem ipsum.
 */
export function VerbIcon({
  mode,
  name,
  nonce,
  size = 64,
}: {
  mode: "pulse" | "verb";
  name: VerbName;
  nonce: number;
  size?: number;
}) {
  return (
    <svg {...SVG} height={size} width={size}>
      {mode === "pulse" ? (
        <motion.g
          animate={{ scale: [1, 1.18, 1] }}
          key={nonce}
          style={pivot(12, 12)}
          transition={RING_T}
        >
          <StillGlyph name={name} />
        </motion.g>
      ) : (
        <VerbGlyph name={name} nonce={nonce} />
      )}
    </svg>
  );
}

/* -------------------------------------------------------------------------
   Slide 3. The swap.
   ------------------------------------------------------------------------- */

function PlayGlyph() {
  return <path d={PLAY} fill="currentColor" stroke="none" />;
}

function PauseGlyph() {
  return (
    <>
      <rect
        fill="currentColor"
        height={PAUSE_BAR.h}
        rx={PAUSE_BAR.rx}
        stroke="none"
        width={PAUSE_BAR.w}
        x={PAUSE_BAR.left}
        y={PAUSE_BAR.y}
      />
      <rect
        fill="currentColor"
        height={PAUSE_BAR.h}
        rx={PAUSE_BAR.rx}
        stroke="none"
        width={PAUSE_BAR.w}
        x={PAUSE_BAR.right}
        y={PAUSE_BAR.y}
      />
    </>
  );
}

// #region icon-swap-cut
export function SwapCut({ playing, size }: { playing: boolean; size: number }) {
  // Two sharp shapes in consecutive frames. Nothing here is slow, and nothing
  // is badly eased. It is instant, and instant is what makes the eye file
  // them as two objects instead of one thing changing.
  return (
    <svg {...SVG} height={size} width={size}>
      {playing ? <PlayGlyph /> : <PauseGlyph />}
    </svg>
  );
}
// #endregion icon-swap-cut

// #region icon-swap-blur
// 2px, not 8. Past about four it stops bridging and starts being an effect
// people notice. The shape changes at the midpoint, where neither state is
// sharp, so the eye reads one thing turning rather than two things trading.
const BLURRED = { scale: 0.86, filter: "blur(2px)", opacity: 0 };
const BRIDGE = {
  initial: BLURRED,
  exit: BLURRED,
  animate: { scale: 1, filter: "blur(0px)", opacity: 1 },
  transition: { duration: T.swap, ease: EASE_OUT },
};
// #endregion icon-swap-blur

export function SwapBlur({
  playing,
  size,
}: {
  playing: boolean;
  size: number;
}) {
  return (
    // Both states are on screen together for 130ms, so the box is reserved by
    // the parent. Without that the row twitches on every press.
    <AnimatePresence initial={false}>
      <motion.svg
        {...SVG}
        {...BRIDGE}
        className="absolute inset-0"
        height={size}
        key={String(playing)}
        width={size}
      >
        {playing ? <PlayGlyph /> : <PauseGlyph />}
      </motion.svg>
    </AnimatePresence>
  );
}

/** The check gets a ring so there is something to press before it is drawn. */
export function CheckStage({ nonce, size }: { nonce: number; size: number }) {
  const on = useResolve(nonce);
  const reduce = useReducedMotion();

  return (
    <svg {...SVG} height={size} width={size}>
      <circle cx="12" cy="12" opacity="0.28" r="10.4" />
      <DrawCheck drawn={on} ms={reduce ? 0 : T.draw * 1000} />
    </svg>
  );
}

/* -------------------------------------------------------------------------
   The bell that stands next to the library's, at the bottom of /motion/icons
   ------------------------------------------------------------------------- */

export type HandBellHandle = {
  startAnimation: () => void;
  stopAnimation: () => void;
};

/**
 * Takes the same handle as every lucide-animated icon, on purpose. It sits in
 * an identical wrapper next to theirs, unlabelled, so the room can be asked
 * which is which without the markup around it answering first.
 */
export function HandBell({
  ref,
  size = 40,
}: {
  ref?: React.Ref<HandBellHandle>;
  size?: number;
}) {
  const [nonce, setNonce] = useState(0);

  useImperativeHandle(ref, () => ({
    startAnimation: () => setNonce((n) => n + 1),
    // Nothing to unwind: the ring returns to zero on its last keyframe.
    stopAnimation: () => undefined,
  }));

  return (
    <svg {...SVG} height={size} width={size}>
      <RingBell nonce={nonce} />
    </svg>
  );
}
