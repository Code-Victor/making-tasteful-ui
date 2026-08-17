"use client";

import { Ruler } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/utils";

// Fixed sequence, not random: the same digits have to land in the same order
// every run or the before/after stops being a comparison. Every value is five
// digits, so the character count never changes. Whatever moves is glyph width
// and nothing else, which is the only claim this demo is making.
//
// The digits are picked, not invented. In Inter at this size a 1 advances
// 11.95px and every other digit sits between 16.5 and 19.3, so the whole
// spread is 1 against the rest. Ticks alternate between 1-heavy and 1-free
// values, which swings the box about 20px each time while the count still
// climbs the way a real traffic spike would.
const TICKS = [
  11_118, 11_904, 12_111, 12_406, 13_117, 13_490, 14_111, 14_806, 15_112,
  15_940, 16_111, 16_408, 17_115, 17_904, 18_111, 18_940,
];

/** Fast enough to read as one live burst, slow enough to watch a digit land. */
const TICK_MS = 110;

/** One press plays the whole sequence, one value every TICK_MS. */
function useBurst() {
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }, []);

  // A burst left running past unmount would setState on a dead component.
  useEffect(() => stop, [stop]);

  const run = useCallback(() => {
    stop();
    setIndex(0);
    let step = 0;
    timer.current = setInterval(() => {
      step += 1;
      setIndex(step);
      if (step >= TICKS.length - 1) stop();
    }, TICK_MS);
  }, [stop]);

  return { run, value: TICKS[index] };
}

/**
 * Live width of the number's own box. The shift is only a few pixels per tick,
 * which is exactly why it is easy to miss and worth measuring out loud.
 *
 * ResizeObserver rather than a measurement keyed on the value: it catches any
 * cause of the box changing width, including the font-variant-numeric swap the
 * next prompt adds, without that swap having to be declared as a dependency.
 */
function useMeasuredWidth(enabled: boolean) {
  const [node, setNode] = useState<HTMLSpanElement | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!(enabled && node)) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled, node]);

  return { ref: setNode, width };
}

function LiveStat({
  value,
  /** Hook for the tabular-figures section to swap the numeric style. */
  valueClassName,
}: {
  value: number;
  valueClassName?: string;
}) {
  const [guides, setGuides] = useState(false);
  const { ref, width } = useMeasuredWidth(guides);

  return (
    <div className="w-fit px-3">
      <div className="flex items-center gap-2">
        <p className="text-muted-foreground text-sm">Active users</p>
        <Button
          onClick={() => setGuides((on) => !on)}
          size="xs"
          variant={guides ? "secondary" : "ghost"}
        >
          <Ruler />
          Guides
        </Button>
      </div>

      {/* Block, not inline: the tint and the edge rules have to trace the
          number's own box, so the box cannot be the full width of the card. */}
      <p className="mt-1">
        <span
          className={cn(
            "relative inline-block font-heading font-semibold text-3xl tracking-tight",
            guides && "bg-chart-1/12",
            valueClassName,
          )}
          ref={ref}
        >
          {formatCount(value)}
          {guides && (
            <>
              {/* The left rule is the control. It never moves, so the right one
                  moving is the width changing and not the whole block sliding. */}
              <span className="-inset-y-1.5 pointer-events-none absolute left-0 w-px bg-chart-1" />
              <span className="-inset-y-1.5 pointer-events-none absolute right-0 w-px bg-chart-1" />
            </>
          )}
        </span>
      </p>

      {/* Swapped rather than added, so turning guides on does not change the
          height of the card and muddy what is actually moving. */}
      {guides ? (
        <p className="mt-1 font-mono text-chart-1 text-sm tabular-nums">
          {width.toFixed(1)} px wide
        </p>
      ) : (
        <p className="mt-1 text-muted-foreground text-sm">
          In the last 5 minutes
        </p>
      )}
    </div>
  );
}

// #region tabular-balance-before
export function FiguresBefore() {
  const { run, value } = useBurst();
  return (
    <div className="flex flex-col items-start gap-5 p-4">
      <LiveStat value={value} />
      <Button onClick={run}>Simulate traffic</Button>
    </div>
  );
}
// #endregion tabular-balance-before

// One declaration, nothing else. Tabular figures give every digit the same
// advance, so the box stops resizing and the count holds still while it moves.
// #region tabular-balance-after
export function FiguresAfter() {
  const { run, value } = useBurst();
  return (
    <div className="flex flex-col items-start gap-5 p-4">
      <LiveStat value={value} valueClassName="tabular-nums" />
      <Button onClick={run}>Simulate traffic</Button>
    </div>
  );
}
// #endregion tabular-balance-after
