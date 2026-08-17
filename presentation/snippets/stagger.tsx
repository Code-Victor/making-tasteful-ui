"use client";

import { type SpringConfig, useDialKit } from "dialkit";
import { MotionConfig, motion } from "motion/react";
import { useCallback, useState } from "react";
import { type Beat, BeatStrip } from "@/components/app/beat-strip";
import { DepartureRow } from "@/components/app/departure-row";
import { ReplayButton } from "@/components/app/replay-button";
import { PatternFrame } from "@/components/pattern-frame";
import { departures } from "@/data/departures";

// #region stagger-cap
/** Past the cap, every remaining row shares one delay. Stagger is
 *  multiplication: 24 rows x 50ms is 1.2s of watching nothing. */
export function staggerDelay(index: number, cap: number, step: number): number {
  return Math.min(index, cap) * step;
}
// #endregion stagger-cap

// #region stagger-before
export function StaggerBefore() {
  return departures.map((flight) => (
    <DepartureRow flight={flight} key={flight.id} />
  ));
}
// #endregion stagger-before

// #region stagger-after
export function StaggerAfter({ delay, cap, distance, spring }: StaggerDials) {
  return departures.map((flight, i) => (
    <motion.div key={flight.id}
      animate={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: distance }}
      transition={{ ...spring, delay: staggerDelay(i, cap, delay) / 1000 }}
    >
      <DepartureRow flight={flight} />
    </motion.div>
  ));
}
// #endregion stagger-after

export type StaggerDials = {
  /** ms between items. */
  delay: number;
  /** Stagger this many, then batch the rest. */
  cap: number;
  /** px the row rises from. */
  distance: number;
  spring: SpringConfig;
};

/**
 * Flat on purpose. No folders: this panel gets read from the back of a room.
 * The spring is handed to Motion untouched, so the live editor and what is on
 * screen never disagree.
 */
function useStaggerDials(): StaggerDials & { runId: number; replay: () => void } {
  const [runId, setRunId] = useState(0);
  // Remounting is what re-fires `initial` -> `animate`. Bumping a key is
  // cheaper and more reliable than trying to rewind a running animation. The
  // panel's action and the button on the strip both come through here.
  const replay = useCallback(() => setRunId((n) => n + 1), []);

  const { delay, cap, distance, spring } = useDialKit(
    "Stagger",
    {
      delay: [40, 0, 200, 5],
      cap: [8, 1, 24, 1],
      distance: [12, 0, 60],
      spring: { type: "spring", visualDuration: 0.3, bounce: 0.15 },
      replay: { type: "action" },
    },
    {
      onAction: (action) => {
        if (action === "replay") replay();
      },
      shortcuts: {
        delay: { key: "d", mode: "fine" },
        distance: { key: "x", interaction: "drag" },
      },
    },
  );

  // One control renders both springs and beziers, so DialKit widens the
  // return to SpringConfig | EasingConfig. This dial only ever declares a
  // spring, and Motion rejects `type: "easing"` outright, so narrow once here
  // instead of casting at the transition site.
  return { cap, delay, distance, replay, runId, spring: spring as SpringConfig };
}

/**
 * Owns the dials and the replay remount so the regions above stay slide-sized.
 *
 * MotionConfig reducedMotion="user" is deliberate. The don'ts section tells
 * people not to ignore prefers-reduced-motion, so the flagship motion demo
 * had better not. Check the presentation machine before the talk: with reduce
 * motion on, the rows fade without travelling.
 */
export function StaggerAfterPane({
  frameClassName,
  uncapped,
}: {
  frameClassName?: string;
  /**
   * The middle stage. Every row gets its own delay, which is the trap rather
   * than the fix: row twenty four waits 920ms to start. Forcing the cap to the
   * row count is the same thing as having no cap, and it means the cap dial
   * only does anything on the stage whose argument is the cap.
   */
  uncapped?: boolean;
}) {
  const { replay, runId, ...tuned } = useStaggerDials();
  const dials = uncapped ? { ...tuned, cap: departures.length } : tuned;
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-4">
        <div className="relative">
          <PatternFrame className={frameClassName}>
            <StaggerAfter key={runId} {...dials} />
          </PatternFrame>
          <ReplayButton onClick={replay} />
        </div>
        {/* The cap, drawn. Uncapped the bars march off to the right in a
            staircase. Capped, everything past the cap starts in the same
            column, which is the argument the number alone never makes. */}
        <BeatStrip beats={boardBeats(dials)} dense runKey={runId} />
      </div>
    </MotionConfig>
  );
}

/** One bar per row, so the tail piling into a single column is visible. */
function boardBeats({ cap, delay, spring }: StaggerDials): Beat[] {
  const duration = (spring.visualDuration ?? 0.3) * 1000;
  // No labels on purpose: 24 flight numbers down the side is the noise the
  // strip exists to cut through.
  return departures.map((_, i) => ({
    at: staggerDelay(i, cap, delay),
    duration,
  }));
}
