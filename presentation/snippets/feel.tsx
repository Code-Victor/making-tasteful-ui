"use client";

import { type EasingConfig, useDialKitController } from "dialkit";
import { CloudSun, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Preset = "default" | "tasteful" | "wrong";

type PresetValues = {
  press: number;
  duration: number;
  ease: [number, number, number, number];
  shadow: { offsetY: number; blur: number };
};

/**
 * Three named states so the room can hear the difference described and then
 * see it, rather than watching a slider move and taking my word for it.
 */
const PRESETS: Record<Preset, PresetValues> = {
  // Roughly what you get if you never think about it: CSS `ease`, no press.
  default: {
    press: 1,
    duration: 200,
    ease: [0.25, 0.1, 0.25, 1],
    shadow: { offsetY: 2, blur: 6 },
  },
  tasteful: {
    press: 0.97,
    duration: 180,
    ease: [0, 0, 0.2, 1],
    shadow: { offsetY: 8, blur: 16 },
  },
  // Deliberately bad: slow, ease-in, and no acknowledgement at all.
  wrong: {
    press: 1,
    duration: 400,
    ease: [0.4, 0, 1, 1],
    shadow: { offsetY: 24, blur: 48 },
  },
};

// #region feel-easing
/**
 * DialKit's easing config is NOT a Motion transition. Motion has no
 * `type: "easing"`, so handing the object over untouched throws it away.
 * Pass the values straight through and drop only the discriminator, and the
 * bezier you drag stays the bezier that runs.
 */
export function toMotionTransition(easing: EasingConfig) {
  return { duration: easing.duration, ease: easing.ease };
}
// #endregion feel-easing

export function FeelCard() {
  const [refreshedAt, setRefreshedAt] = useState(0);
  const applied = useRef<Preset | null>(null);

  const { values, setValues } = useDialKitController(
    "Feel",
    {
      press: [0.97, 0.9, 1],
      duration: [180, 60, 600, 10],
      easing: {
        type: "easing",
        duration: 0.18,
        ease: [0, 0, 0.2, 1],
      },
      shadow: {
        offsetY: [8, 0, 32],
        blur: [16, 0, 64],
      },
      blur: [0, 0, 8],
      preset: {
        type: "select",
        options: ["default", "tasteful", "wrong"],
        default: "default",
      },
    },
    {
      shortcuts: {
        press: { key: "p", mode: "fine" },
        duration: { key: "t", mode: "normal" },
        blur: { key: "b", mode: "fine" },
      },
    },
  );

  const { press, duration, shadow, blur, preset } = values;
  // One control renders both springs and beziers, so DialKit widens the return
  // to SpringConfig | EasingConfig. This dial only ever declares an easing.
  const easing = values.easing as EasingConfig;

  // Picking a preset writes the other four controls, so the panel always shows
  // the state the card is actually in.
  useEffect(() => {
    const next = preset as Preset;
    if (applied.current === next) return;
    applied.current = next;
    const p = PRESETS[next];
    setValues({
      press: p.press,
      duration: p.duration,
      easing: { type: "easing", duration: p.duration / 1000, ease: p.ease },
      shadow: p.shadow,
    });
  }, [preset, setValues]);

  // One direction only: the millisecond slider writes into the easing config,
  // never the reverse. The easing config stays the single source of truth for
  // the transition, so there is no loop to fight.
  useEffect(() => {
    if (Math.abs(easing.duration * 1000 - duration) < 1) return;
    setValues({
      easing: { type: "easing", duration: duration / 1000, ease: easing.ease },
    });
  }, [duration, easing.duration, easing.ease, setValues]);

  const transition = toMotionTransition(easing);

  return (
    <motion.button
      animate={{
        boxShadow: `0 ${shadow.offsetY}px ${shadow.blur}px rgb(0 0 0 / 0.18)`,
        filter: `blur(${blur}px)`,
      }}
      className="w-[22rem] rounded-3xl border bg-card p-7 text-left"
      onClick={() => setRefreshedAt((n) => n + 1)}
      transition={transition}
      type="button"
      whileTap={{ scale: press }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-muted-foreground text-sm">Kigali</p>
          <p className="mt-1 font-heading font-semibold text-6xl tabular-nums tracking-tight">
            21°
          </p>
          <p className="mt-2 text-muted-foreground text-sm">
            Partly cloudy. Feels like 22°.
          </p>
        </div>
        <CloudSun className="size-10 text-muted-foreground" />
      </div>

      <div className="mt-7 flex items-center justify-between border-t pt-4 text-muted-foreground text-xs">
        <span className="inline-flex items-center gap-1.5">
          <RefreshCw className="size-3.5" />
          {refreshedAt === 0 ? "Tap to refresh" : `Refreshed ${refreshedAt}x`}
        </span>
        <span className="tabular-nums">14:32</span>
      </div>
    </motion.button>
  );
}
