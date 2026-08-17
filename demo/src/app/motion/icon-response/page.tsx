"use client";

import { MotionConfig } from "motion/react";
import { useStage } from "@/context/stage-context";
import { ResponseButton } from "@/patterns/icons";

/**
 * Three buttons, identical at rest, all pressable, each stopping at a
 * different point. Press for a good few seconds before naming anything: the
 * room finds the dead one immediately and cannot say why it bothers them, and
 * that gap between noticing and naming is the talk happening live.
 *
 * C reveals the names. Nothing else on the screen changes, because the names
 * are the only thing being added.
 */
const NAMES = ["Nothing.", "Acknowledged.", "Answered."] as const;

export default function Page() {
  const { tick } = useStage();
  const named = tick % 2 === 1;

  return (
    <MotionConfig reducedMotion="user">
      <section className="flex min-h-0 flex-1 flex-col">
        <header className="flex flex-wrap items-baseline gap-x-4 px-6 pt-8">
          <h1 className="font-heading font-semibold text-2xl tracking-tight">
            Micro interaction
          </h1>
          <p className="text-muted-foreground text-sm">
            Press all three. One of them is a picture of a button.
          </p>
        </header>

        <div className="flex flex-1 items-center justify-center gap-14 px-6 py-8">
          <div className="flex flex-col items-center gap-4">
            <ResponseButton answer="none" />
            <span className="h-5 text-muted-foreground text-sm">
              {named && NAMES[0]}
            </span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <ResponseButton answer="ack" />
            <span className="h-5 text-muted-foreground text-sm">
              {named && NAMES[1]}
            </span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <ResponseButton answer="full" />
            <span className="h-5 text-muted-foreground text-sm">
              {named && NAMES[2]}
            </span>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
