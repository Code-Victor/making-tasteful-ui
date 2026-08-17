"use client";

import { Ruler, Search, SlidersHorizontal, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { SEED_MONTH } from "@/data/transactions";
import { cn } from "@/lib/utils";

/**
 * Fixed, not random: the room has to be able to press the same button twice
 * and get the same answer, and the before and after have to be handed the
 * identical scatter or the tally is not a comparison.
 *
 * These are the gap between where a finger is aimed and the contact point the
 * browser is actually handed. Real touch error runs a few millimetres, which
 * at these sizes is most of a 28px button and almost none of a 44px one.
 */
const WOBBLE: [number, number][] = [
  [-4, 6],
  [13, -9],
  [-8, -5],
  [7, 14],
  [-9, -16],
  [15, 4],
  [3, -8],
  [-14, 11],
  [6, 9],
  [-6, -13],
  [16, -7],
  [-12, 3],
  [8, 9],
  [-11, -15],
];

const TOOLS = [
  { icon: Star, label: "Star this month" },
  { icon: Search, label: "Search transactions" },
  { icon: SlidersHorizontal, label: "Filter" },
];

type Press = {
  id: number;
  /** Where the press was aimed. */
  aim: { x: number; y: number };
  /** Where the browser was told the finger landed. */
  real: { x: number; y: number };
  hit: boolean;
};

/**
 * The scatter shows the last few presses only, or it turns into a smear and
 * reads as noise. The tally counts every one of them, which is why the two are
 * separate pieces of state rather than one array with a length.
 */
const TRAIL = 10;

/**
 * The reachable box, read back out of CSS rather than hardcoded, so the debug
 * layer cannot drift from the rule it is drawing. A pseudo element does not
 * show up in getBoundingClientRect, which is the entire reason this bug is so
 * easy to ship: the box you can measure is not the box that gets pressed.
 */
function reachableRect(el: HTMLElement): DOMRect {
  const box = el.getBoundingClientRect();
  const pseudo = getComputedStyle(el, "::before");
  if (pseudo.content === "none") return box;
  const w = Math.max(box.width, Number.parseFloat(pseudo.minWidth) || 0);
  const h = Math.max(box.height, Number.parseFloat(pseudo.minHeight) || 0);
  return new DOMRect(
    box.x + (box.width - w) / 2,
    box.y + (box.height - h) / 2,
    w,
    h,
  );
}

function HitTargetDemo({ tight }: { tight?: boolean }) {
  const surface = useRef<HTMLDivElement>(null);
  const [trail, setTrail] = useState<Press[]>([]);
  const [score, setScore] = useState({ hits: 0, total: 0 });
  const [lit, setLit] = useState<string | null>(null);
  const [debug, setDebug] = useState(false);
  const [boxes, setBoxes] = useState<{ drawn: DOMRect; reach: DOMRect }[]>([]);

  const measure = useCallback(() => {
    const root = surface.current;
    if (!root) return;
    const origin = root.getBoundingClientRect();
    const shift = (r: DOMRect) =>
      new DOMRect(r.x - origin.x, r.y - origin.y, r.width, r.height);
    setBoxes(
      [...root.querySelectorAll<HTMLElement>("[data-hit]")].map((el) => ({
        drawn: shift(el.getBoundingClientRect()),
        reach: shift(reachableRect(el)),
      })),
    );
  }, []);

  // The deck gets projected at a resolution nobody authored against, so the
  // boxes have to survive the layout moving under them.
  useEffect(() => {
    if (!debug) return;
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [debug, measure]);

  const press = (event: React.PointerEvent<HTMLDivElement>) => {
    const root = surface.current;
    if (!root) return;
    // Everything is driven off our own hit test, so a real click landing on
    // the small box cannot quietly count as a hit the finger never scored.
    event.preventDefault();

    // Indexed off the running total, not off the trail, or the sequence
    // freezes on one offset the moment the trail hits its cap.
    const wobble = WOBBLE[score.total % WOBBLE.length];
    const real = { x: event.clientX + wobble[0], y: event.clientY + wobble[1] };
    const under = document.elementFromPoint(real.x, real.y);
    // elementFromPoint, not arithmetic: the pseudo element is hit-tested by
    // the browser, so the demo is asking the real question.
    const target = under?.closest<HTMLElement>("[data-hit]") ?? null;

    const origin = root.getBoundingClientRect();
    const toLocal = (p: { x: number; y: number }) => ({
      x: p.x - origin.x,
      y: p.y - origin.y,
    });

    setTrail((prev) =>
      [
        ...prev,
        {
          aim: toLocal({ x: event.clientX, y: event.clientY }),
          hit: Boolean(target),
          id: score.total,
          real: toLocal(real),
        },
      ].slice(-TRAIL),
    );
    setScore((prev) => ({
      hits: prev.hits + (target ? 1 : 0),
      total: prev.total + 1,
    }));

    if (target) {
      setLit(target.dataset.hit ?? null);
      setTimeout(() => setLit(null), 140);
    }
  };

  const { hits, total } = score;

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center gap-2">
        <p className="text-muted-foreground text-sm">
          Press the icons. Each press lands a few pixels off, the way a finger
          does.
        </p>
        <Button
          className="ml-auto"
          onClick={() => {
            const next = !debug;
            setDebug(next);
            if (next) measure();
          }}
          size="xs"
          variant={debug ? "secondary" : "ghost"}
        >
          <Ruler />
          Debug
        </Button>
      </div>

      {/* biome-ignore lint/a11y/noStaticElementInteractions: the surface is the
          instrument. Presses are hit-tested here on purpose, and the buttons
          inside stay real buttons for anyone arriving by keyboard. */}
      {/* The border lives on the card inside, never on the measured element.
          getBoundingClientRect returns a border box, but an absolutely
          positioned child is laid out against the padding box, so a border
          here would offset the whole debug layer by exactly its width. */}
      <div
        className={cn("relative touch-none", debug && "pb-5")}
        onPointerDown={press}
        ref={surface}
      >
        <div className="rounded-xl border bg-card">
          <header className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-muted-foreground text-xs">{SEED_MONTH}</p>
              <p className="font-heading font-semibold text-lg tracking-tight">
                Transactions
              </p>
            </div>
            {/* gap-4, not gap-3. 28px icons 16px apart put the centres exactly
              44px away from each other, which is the closest they can sit
              before the reachable areas start overlapping and a press near the
              seam goes to whichever button happens to be on top. The rule is
              about spacing as much as it is about size. */}
            <div className="flex items-center gap-4">
              {TOOLS.map((tool) => (
                <button
                  aria-label={tool.label}
                  className={cn("hit-btn", tight && "is-tight")}
                  data-hit={tool.label}
                  data-lit={lit === tool.label ? "" : undefined}
                  key={tool.label}
                  type="button"
                >
                  <tool.icon className="size-4" />
                </button>
              ))}
            </div>
          </header>
        </div>

        {debug && (
          <div className="pointer-events-none absolute inset-0">
            {boxes.map((box, i) => (
              <div key={TOOLS[i]?.label ?? i}>
                {/* Drawn box dashed, reachable box solid. When they are the
                    same rectangle that is the bug, stated as a picture. */}
                <span
                  className="absolute rounded-lg border border-foreground/24 border-dashed"
                  style={rectStyle(box.drawn)}
                />
                <span
                  className="absolute rounded-lg border border-chart-1 bg-chart-1/10"
                  style={rectStyle(box.reach)}
                />
                {/* Centred on the box rather than flush to its left edge, so
                    a row of labels reads as one row. */}
                <span
                  className="-translate-x-1/2 absolute font-mono text-[10px] text-chart-1 leading-none"
                  style={{
                    left: box.reach.x + box.reach.width / 2,
                    top: box.reach.y + box.reach.height + 5,
                  }}
                >
                  {Math.round(box.reach.width)}×{Math.round(box.reach.height)}
                </span>
              </div>
            ))}

            {/* Aim ring to contact dot, one line each. That gap is the thing
                the 44px rule is paying for. Older presses fade so the newest
                press is findable in the scatter. */}
            <svg className="absolute inset-0 size-full overflow-visible">
              <title>Where each press landed</title>
              {trail.map((p, i) => (
                <g
                  className={p.hit ? "text-chart-2" : "text-destructive"}
                  key={p.id}
                  opacity={(i + 1) / trail.length}
                >
                  <line
                    stroke="currentColor"
                    strokeDasharray="2 2"
                    x1={p.aim.x}
                    x2={p.real.x}
                    y1={p.aim.y}
                    y2={p.real.y}
                  />
                  <circle
                    cx={p.aim.x}
                    cy={p.aim.y}
                    fill="none"
                    r={3}
                    stroke="currentColor"
                  />
                  <circle
                    cx={p.real.x}
                    cy={p.real.y}
                    fill="currentColor"
                    r={3.5}
                  />
                </g>
              ))}
            </svg>
          </div>
        )}
      </div>

      {debug && <Legend />}

      <div className="flex items-center gap-3">
        <p className="font-mono text-sm tabular-nums">
          <span className="text-chart-2">{hits} hit</span>
          <span className="text-muted-foreground"> / </span>
          <span className={cn(total > hits && "text-destructive")}>
            {total - hits} missed
          </span>
        </p>
        <Button
          className="ml-auto"
          disabled={total === 0}
          onClick={() => {
            setTrail([]);
            setScore({ hits: 0, total: 0 });
          }}
          size="xs"
          variant="outline"
        >
          Reset
        </Button>
      </div>
    </div>
  );
}

function rectStyle(r: DOMRect): React.CSSProperties {
  return { height: r.height, left: r.x, top: r.y, width: r.width };
}

/**
 * A scatter of coloured dots means nothing to a room seeing it for the first
 * time, and the presenter should not have to narrate a key. It ships with the
 * overlay or the overlay is decoration.
 */
function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <svg
          aria-hidden="true"
          className="shrink-0 text-foreground/56"
          height="9"
          width="28"
        >
          <line
            stroke="currentColor"
            strokeDasharray="2 2"
            x1="3.5"
            x2="24"
            y1="4.5"
            y2="4.5"
          />
          <circle cx="3.5" cy="4.5" fill="none" r="3" stroke="currentColor" />
          <circle cx="24" cy="4.5" fill="currentColor" r="3.5" />
        </svg>
        aimed → landed
      </span>
      {/* Same two words the tally uses, so the dots and the score read as one
          thing rather than two vocabularies. */}
      <span className="flex items-center gap-1.5">
        <span className="size-2 shrink-0 rounded-full bg-chart-2" />
        hit
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2 shrink-0 rounded-full bg-destructive" />
        missed
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 shrink-0 rounded-[3px] border border-foreground/24 border-dashed" />
        drawn
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 shrink-0 rounded-[3px] border border-chart-1 bg-chart-1/12" />
        reachable
      </span>
    </div>
  );
}

// #region hit-target-before
export function HitTargetBefore() {
  // is-tight cancels the pseudo element, so the reachable area collapses back
  // onto the drawing. Nothing on screen moves. The tally is the only tell.
  return <HitTargetDemo tight />;
}
// #endregion hit-target-before

// #region hit-target-after
export function HitTargetAfter() {
  // Same 28px icons, same layout, 44px of reachable area behind each one.
  return <HitTargetDemo />;
}
// #endregion hit-target-after
