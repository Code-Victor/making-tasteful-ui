"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Restarts an entrance that only fires on mount.
 *
 * Top left, on the card rather than beside it. A page arriving is read from the
 * top left, so that is where the room is already looking when the run ends, and
 * the control reads as belonging to this specimen rather than to the app around
 * it. It is also the one corner a hero leaves empty.
 *
 * Deliberately not on every demo. Everything in this app that answers a press
 * already has a replay, which is the press: the icons on /motion/icon-verb are
 * their own replay buttons, the six specimens on /motion/dont loop themselves,
 * and Try again on /craft/states is a real product control doing the same job.
 * Adding one of these next to any of those would be a second way to do the same
 * thing, which is the tax the icon-fatigue slide is about.
 */
export function ReplayButton({
  className,
  onClick,
}: {
  className?: string;
  onClick: () => void;
}) {
  return (
    <Button
      aria-label="Replay the animation"
      // 32px drawn, and coss gives it 44px of reachable area on a coarse
      // pointer for free. Pressed repeatedly, from a standing position, while
      // talking, so it wants a corner rather than a position to hunt for.
      className={cn("absolute top-2 left-2 z-20", className)}
      onClick={onClick}
      size="icon"
      variant="outline"
    >
      <RotateCcw />
    </Button>
  );
}
