"use client";

import {
  Contrast,
  Crop,
  Droplet,
  Eraser,
  RotateCw,
  Type as TypeIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/** An editor toolbar: six icons, no labels, so the tooltips carry the meaning. */
const TOOLS = [
  { icon: Crop, label: "Crop" },
  { icon: RotateCw, label: "Rotate" },
  { icon: Contrast, label: "Contrast" },
  { icon: Droplet, label: "Saturation" },
  { icon: Eraser, label: "Heal" },
  { icon: TypeIcon, label: "Add text" },
];

function Toolbar({ instant }: { instant: boolean }) {
  return (
    // delay opens the first one slowly. closeDelay keeps the group "warm", so
    // moving sideways to a neighbour counts as instant rather than as new.
    <TooltipProvider closeDelay={instant ? 300 : 0} delay={600}>
      <div className="flex items-center gap-1 rounded-xl border bg-card p-1.5">
        {TOOLS.map((tool) => (
          <Tooltip key={tool.label}>
            <TooltipTrigger
              render={
                <Button aria-label={tool.label} size="icon" variant="ghost">
                  <tool.icon />
                </Button>
              }
            />
            <TooltipPopup>{tool.label}</TooltipPopup>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}

/**
 * Before: every tooltip in the row animates, every time. Sweeping across six
 * icons plays six 125ms animations and reads as lag.
 */
export function TooltipBefore() {
  return <Toolbar instant={false} />;
}

/**
 * After: the group stays warm, so Base UI sets data-instant on the neighbours
 * and craft.css drops their duration to zero. The first one still eases in.
 */
export function TooltipAfter() {
  return <Toolbar instant />;
}

export function TooltipPane({ variant }: { variant: "before" | "after" }) {
  return (
    <div className="flex flex-col items-center gap-4 py-16">
      {variant === "before" ? <TooltipBefore /> : <TooltipAfter />}
      <p className="text-muted-foreground text-xs">
        Sweep across all six without stopping.
      </p>
    </div>
  );
}
