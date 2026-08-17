import { Clock, Radio, Signal, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metric, MetricIcon } from "@/data/station";

const ICONS: Record<MetricIcon, LucideIcon> = {
  fill: Signal,
  listeners: Users,
  onair: Clock,
  segments: Radio,
};

/**
 * One metric. The compact stack is the base state, not the fallback: a card
 * this narrow genuinely has room for a label and a number and nothing else.
 * The icon and the inline delta are what a wider card earns.
 *
 * Which of the two it gets is decided in patterns/container.css, by the card's
 * own width. The plain class names exist for that rule to hold on to.
 */
export function MetricCard({ metric }: { metric: Metric }) {
  const Icon = ICONS[metric.icon];
  return (
    <div className="metric-card min-w-0 overflow-hidden rounded-lg border bg-card p-3">
      <div className="metric-figure flex flex-col items-start gap-1.5">
        <span className="metric-icon hidden size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
          <Icon className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-muted-foreground text-xs">
            {metric.label}
          </p>
          {/* Truncated rather than left to overflow. A number that runs into
              its neighbour reads as a rendering bug. A number that is cut off
              reads as what it is: not enough room. */}
          <p className="truncate font-medium text-lg tabular-nums">
            {metric.value}
          </p>
        </div>
        <span className="metric-delta min-w-0 truncate text-muted-foreground text-xs tabular-nums">
          {metric.delta}
        </span>
      </div>
    </div>
  );
}
