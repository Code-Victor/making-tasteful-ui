"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type Beat = {
  /** Left gutter text. Omitted on the list, where 24 of them would be noise. */
  label?: string;
  /** ms from the start of the run. */
  at: number;
  /** ms this block spends moving. */
  duration: number;
};

/**
 * Sweeps 0 to the end of the run once per replay.
 *
 * Keyed on runKey alone, with the total read through a ref: dragging the gap
 * dial changes the total on every pointer move, and restarting the sweep each
 * time would make the strip flicker while it is being tuned.
 */
function usePlayhead(total: number, runKey: number) {
  const [elapsed, setElapsed] = useState(0);
  const still = useReducedMotion();
  const totalRef = useRef(total);
  useEffect(() => {
    totalRef.current = total;
  }, [total]);

  useEffect(() => {
    if (still) {
      setElapsed(totalRef.current);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = now - start;
      setElapsed(t);
      if (t < totalRef.current) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [runKey, still]);

  return elapsed;
}

/** Nice round axis ticks, whatever the dials have been dragged to. */
function ticksFor(total: number): number[] {
  const step = total > 1600 ? 400 : total > 800 ? 200 : 100;
  const out: number[] = [];
  for (let t = 0; t <= total; t += step) out.push(t);
  return out;
}

/**
 * The choreography, drawn.
 *
 * Code can say `delay: step * gap` and be completely honest without ever
 * showing the one thing that makes a stagger read as flow rather than as a
 * queue: the bars overlap. Block two starts while block one is still moving.
 * That is invisible in source and obvious in a picture, which is the whole
 * reason this component exists.
 */
export function BeatStrip({
  beats,
  runKey,
  className,
  dense,
}: {
  beats: Beat[];
  /** Bump to replay the sweep. Pass the same key that remounts the animation. */
  runKey: number;
  className?: string;
  /** Thin rows and no labels. For the list, where there are two dozen. */
  dense?: boolean;
}) {
  const total = Math.max(...beats.map((b) => b.at + b.duration), 1);
  const elapsed = usePlayhead(total, runKey);
  const labelled = beats.some((b) => b.label);
  const pct = (ms: number) => `${(ms / total) * 100}%`;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-stretch gap-3">
        {labelled && (
          <div className="flex w-28 shrink-0 flex-col gap-1 text-right">
            {beats.map((beat) => (
              <span
                className="font-mono text-[11px] text-muted-foreground leading-none"
                key={beat.label}
              >
                {beat.label}
              </span>
            ))}
          </div>
        )}

        <div className="relative min-w-0 flex-1">
          {/* Axis first, so the bars read as sitting on top of a scale. */}
          {ticksFor(total).map((t) => (
            <span
              className="absolute inset-y-0 w-px bg-border"
              key={t}
              style={{ left: pct(t) }}
            />
          ))}

          <div className={cn("relative flex flex-col", dense ? "gap-px" : "gap-1")}>
            {beats.map((beat, i) => {
              const into = elapsed - beat.at;
              const progress = Math.max(0, Math.min(1, into / beat.duration));
              return (
                <span
                  className={cn(
                    "relative overflow-hidden rounded-[3px] bg-chart-1/16",
                    dense ? "h-1" : "h-2.5",
                  )}
                  key={beat.label ?? i}
                  style={{ marginLeft: pct(beat.at), width: pct(beat.duration) }}
                >
                  {/* Each bar fills as its own block moves. Five fills running
                      at once is the overlap, stated without a word. */}
                  <span
                    className="absolute inset-y-0 left-0 bg-chart-1"
                    style={{ width: `${progress * 100}%` }}
                  />
                </span>
              );
            })}
          </div>

          <span
            className="absolute inset-y-0 w-px bg-foreground/40"
            style={{ left: pct(Math.min(elapsed, total)) }}
          />
        </div>
      </div>

      <div className="flex gap-3">
        {/* The readout goes in the gutter, which is empty on this row. On the
            axis it collided with the last tick at every gap value. */}
        {labelled && (
          <span className="w-28 shrink-0 text-right font-mono text-[10px] text-muted-foreground leading-none">
            settles {Math.round(total)}ms
          </span>
        )}
        <div className="relative min-w-0 flex-1">
          {ticksFor(total)
            // A label this close to the end runs off the plot, and the total
            // is already spelled out in the gutter.
            .filter((t) => t / total < 0.93)
            .map((t) => (
              <span
                className="absolute font-mono text-[10px] text-muted-foreground leading-none"
                key={t}
                style={{ left: pct(t) }}
              >
                {t}
              </span>
            ))}
          {/* With no gutter to put it in, the readout goes hard right. On the
              list this is the punchline, so it does not get dropped. */}
          {!labelled && (
            <span className="absolute right-0 font-mono text-[10px] text-muted-foreground leading-none">
              settles {Math.round(total)}ms
            </span>
          )}
          {/* Reserves the line the absolutely positioned labels sit on. */}
          <span className="invisible block font-mono text-[10px] leading-none">
            0
          </span>
        </div>
      </div>
    </div>
  );
}
