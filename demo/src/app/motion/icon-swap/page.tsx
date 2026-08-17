"use client";

import { MotionConfig } from "motion/react";
import { useState } from "react";
import { Compare } from "@/components/compare";
import { CheckStage, SwapBlur, SwapCut } from "@/patterns/icons";

/**
 * Three stages, walked with C.
 *
 * The hard cut is not slow and it is not badly eased. It is instant, and
 * instant is the problem: two sharp shapes in consecutive frames get filed as
 * two objects. The bridge blends the states instead of cutting between them.
 *
 * The check is a different argument. There the shape carries the meaning, so
 * drawing the stroke on gives the confirmation a duration.
 */
const SIZE = 72;

function Stage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-64 items-center justify-center rounded-2xl border bg-card">
      {children}
    </div>
  );
}

function CutToggle() {
  const [playing, setPlaying] = useState(true);

  return (
    <Stage>
      <button
        aria-label="Toggle play and pause"
        className="grid size-28 place-items-center rounded-xl transition-colors hover:bg-foreground/6"
        onClick={() => setPlaying((p) => !p)}
        type="button"
      >
        <SwapCut playing={playing} size={SIZE} />
      </button>
    </Stage>
  );
}

function BridgeToggle() {
  const [playing, setPlaying] = useState(true);

  return (
    <Stage>
      <button
        aria-label="Toggle play and pause"
        className="grid size-28 place-items-center rounded-xl transition-colors hover:bg-foreground/6"
        onClick={() => setPlaying((p) => !p)}
        type="button"
      >
        {/* The box is reserved here, because both states are on screen
            together for 130ms and the layer inside is absolutely placed. */}
        <span
          className="relative block"
          style={{ height: SIZE, width: SIZE }}
        >
          <SwapBlur playing={playing} size={SIZE} />
        </span>
      </button>
    </Stage>
  );
}

function CheckToggle() {
  const [nonce, setNonce] = useState(0);

  return (
    <Stage>
      <button
        aria-label="Draw the check"
        className="grid size-28 place-items-center rounded-xl transition-colors hover:bg-foreground/6"
        onClick={() => setNonce((n) => n + 1)}
        type="button"
      >
        <CheckStage nonce={nonce} size={SIZE} />
      </button>
    </Stage>
  );
}

export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <Compare
        description="Press each one a few times."
        stages={[
          { label: "before", node: <CutToggle />, note: "two shapes, one blink" },
          { label: "after", node: <BridgeToggle />, note: "same two shapes, 2px of blur" },
          { label: "after", node: <CheckToggle />, note: "the shape is the message" },
        ]}
        title="The swap needs a bridge"
        width="max-w-xl"
      />
    </MotionConfig>
  );
}
