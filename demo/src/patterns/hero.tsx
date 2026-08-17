"use client";

import { useGSAP } from "@gsap/react";
import { annotate, type RoughAnnotationConfig } from "@slidev/rough-notation";
import { type EasingConfig, useDialKit } from "dialkit";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { useCallback, useMemo, useRef, useState } from "react";
import { type Beat, BeatStrip } from "@/components/app/beat-strip";
import { ReplayButton } from "@/components/app/replay-button";
import {
  HeroActions,
  HeroEyebrow,
  HeroHeadline,
  HeroLead,
  HeroShot,
  HeroStack,
} from "@/components/app/hero-copy";
import { PatternFrame } from "@/components/pattern-frame";

gsap.registerPlugin(useGSAP, SplitText, CustomEase);

/**
 * A hero, revealed in reading order.
 *
 * The list version of this pattern is in stagger.tsx, where the argument is
 * about a queue: twenty four peers, and a cap so the tail does not turn into a
 * slideshow. A hero is the other half of the same idea. Five blocks, no cap
 * needed, and a different reason to stagger at all. Order is the argument
 * here. It says what matters first, and it lets the page tell the story in the
 * sequence I would tell it out loud.
 *
 * GSAP rather than Motion, and the reason is the room. A timeline is read top
 * to bottom in the order the thing happens, which is the same order the strip
 * under the demo draws. Declarative props scattered across five components ask
 * a beginner to assemble the sequence in their head first.
 *
 * Markup lives in components/app/hero-copy.tsx so the regions below stay
 * slide-sized.
 */

/**
 * 60ms, not the 30 to 50 a list wants.
 *
 * A list is peers landing together, so the gap only has to be visible. A hero
 * is a sentence being read, and between two blocks the eye has further to
 * travel and something to take in when it arrives. Under 40 the order stops
 * reading as order. Over 90 the page starts feeling like it is loading.
 */
const GAP = 0.06;

/** The strip labels its rows from this, in the same order the timeline runs.
 *  The sixth only exists on the marked variant, which is why it is last. */
const BEAT_LABELS = [
  "eyebrow",
  "headline 1",
  "headline 2",
  "lead + buttons",
  "screenshot",
  "circle",
];

/** 520ms for the draw, against the deck's own 300ms ceiling, and that is not a
 *  cheat. 300ms is the limit on a response to something I did, and nobody
 *  pressed this. It is a drawing, and a drawing that appears instantly did not
 *  get drawn. */
const DRAW = 0.52;

// #region hero-rise
/** One block arriving. `from` reads as the state it starts in, so: ten pixels
 *  low, transparent, out of focus, all cleared inside the same 300ms. Opacity
 *  alone reads flat. The blur is what says the block came from somewhere. */
const RISE: gsap.TweenVars = {
  duration: 0.3,
  ease: "power2.out",
  filter: "blur(8px)",
  opacity: 0,
  y: 10,
};
// #endregion hero-rise

// #region hero-timeline
/** "<" is the start of the block before it, so "<0.06" means 60ms after that
 *  one STARTED, not after it finished. The overlap is why this reads as one
 *  page arriving rather than five things queueing. */
function heroTimeline(lines: Element[], gap: number, rise: gsap.TweenVars) {
  const next = `<${gap}`;
  return gsap.timeline()
    .from("[data-beat=eyebrow]", rise)
    .from(lines[0], rise, next)
    .from(lines[1], rise, next)
    .from("[data-beat=pitch]", rise, next)
    .from("[data-beat=shot]", rise, next);
}
// #endregion hero-timeline

/**
 * GSAP zeroes nothing for you, and that turns out to be the honest default.
 * Motion's reducedMotion="user" handles transforms and quietly leaves filter
 * running, which is a gap that cost me an afternoon. Here both are dropped in
 * one place, because nothing was ever going to drop them for me.
 */
function reduced(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function riseFor(tuned: gsap.TweenVars): gsap.TweenVars {
  return reduced()
    ? { ...RISE, ...tuned, filter: "blur(0px)", y: 0 }
    : { ...RISE, ...tuned };
}

/**
 * The strip draws the timeline itself rather than a second list that has to be
 * kept in step with it. getChildren reports what GSAP actually scheduled, so
 * the picture cannot disagree with the animation it is a picture of.
 */
function beatsFrom(tl: gsap.core.Timeline): Beat[] {
  return tl.getChildren(false, true, false).map((child, i) => ({
    at: child.startTime() * 1000,
    duration: child.duration() * 1000,
    label: BEAT_LABELS[i],
  }));
}

type HeroProps = {
  gap?: number;
  /** Adds the circle as a sixth beat. Its own ref, not the pane's: React has
   *  not attached a parent ref yet when a child layout effect runs. */
  marked?: boolean;
  tuned?: gsap.TweenVars;
  onTimeline?: (tl: gsap.core.Timeline) => void;
};

/** The markup, identical in both stages. Nothing here knows about timing. */
function Hero() {
  return (
    <HeroStack>
      <div data-beat="eyebrow">
        <HeroEyebrow />
      </div>
      <HeroHeadline />
      <div data-beat="pitch">
        <HeroLead />
        <HeroActions />
      </div>
      <div data-beat="shot">
        <HeroShot />
      </div>
    </HeroStack>
  );
}

// #region hero-before
/** Nothing is wrong with it. It is just over before you have looked up, so
 *  every block claims the same importance, which is none. */
export function HeroBefore() {
  return <Hero />;
}
// #endregion hero-before

// #region hero-after
/** Same markup, one hook. Everything the page does, in the order it does it. */
export function HeroAfter({ gap = GAP, marked, tuned, onTimeline }: HeroProps) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const split = SplitText.create("[data-beat=headline]", { type: "lines" });
    const tl = heroTimeline(split.lines, gap, riseFor(tuned ?? {}));
    const undo = marked ? markBeat(tl, root.current) : null;
    onTimeline?.(tl);
    return () => { undo?.(); split.revert(); };
  }, { dependencies: [gap, marked, tuned], scope: root });
  return <div ref={root}><Hero /></div>;
}
// #endregion hero-after

/**
 * Two passes, because one reads as a shape and three reads as scribble.
 *
 * Padding is [vertical, horizontal] and the two are not the same number. An
 * ellipse round a wide word bulges sideways, so horizontal padding buys almost
 * no clearance and a lot of collision with the word before it. Vertical is
 * where the room is.
 */
const MARK: RoughAnnotationConfig = {
  animationDuration: DRAW * 1000,
  class: "hero-circle",
  iterations: 2,
  padding: [10, 4],
  strokeWidth: 3,
  type: "circle",
};

// #region hero-mark
/** Not a GSAP tween, and still on the timeline: a timeline is a schedule, not
 *  an animator. "+=" not "<", because punctuation waits for the sentence. */
export function markBeat(tl: gsap.core.Timeline, scope: HTMLElement | null) {
  const marks = scope?.querySelectorAll<HTMLElement>("[data-mark]");
  // SplitText leaves an empty clone of anything it moved, so take the marked
  // span that still has text, and take it after the split rather than before.
  const word = [...(marks ?? [])].find((el) => el.textContent?.trim());
  if (!word) return null;
  const circle = annotate(word, { ...MARK, animate: !reduced() });
  tl.to({}, { duration: DRAW, onStart: () => circle.show() }, "+=0.16");
  return () => circle.remove();
}
// #endregion hero-mark

/**
 * Flat on purpose, like the stagger dials. Both animated variants share this
 * panel, so the presenter tunes once and the two stages never disagree.
 */
function useHeroDials() {
  const [runId, setRunId] = useState(0);
  // Remounting is what re-runs the timeline from zero. The panel's replay
  // action and the button on the strip both land here, so there is one way to
  // restart a run and not two that can disagree.
  const replay = useCallback(() => setRunId((n) => n + 1), []);

  const { blur, distance, gap, easing } = useDialKit(
    "Hero",
    {
      blur: [8, 0, 24],
      distance: [10, 0, 48],
      gap: [60, 0, 200, 5],
      // easeOutCubic, which is what GSAP's power2.out is. The dial and the
      // authored default have to agree or opening the panel changes the feel.
      easing: { type: "easing", duration: 0.3, ease: [0.215, 0.61, 0.355, 1] },
      replay: { type: "action" },
    },
    {
      onAction: (action) => {
        if (action === "replay") replay();
      },
      shortcuts: {
        blur: { key: "b", mode: "fine" },
        gap: { key: "g", mode: "normal" },
        replay: { key: "r" },
      },
    },
  );

  const { duration, ease } = easing as EasingConfig;

  // A cubic-bezier is one segment of an SVG path, which is exactly what
  // CustomEase eats. That is what keeps the dial live now that the authored
  // ease is a GSAP keyword rather than four numbers.
  //
  // Memoised on the numbers, not the objects. useGSAP takes this as a
  // dependency and rebuilds the timeline when it changes, which reports fresh
  // beats to the strip, which re-renders: an unmemoised object here is an
  // infinite loop, not a slow render.
  const easePath = `M0,0 C${ease[0]},${ease[1]} ${ease[2]},${ease[3]} 1,1`;
  const tuned = useMemo<gsap.TweenVars>(
    () => ({
      duration,
      ease: CustomEase.create("hero-dial", easePath),
      filter: `blur(${blur}px)`,
      y: distance,
    }),
    [blur, distance, duration, easePath],
  );

  return { gap: gap / 1000, replay, runId, tuned };
}

/** The frame moves inside the pane so the strip can sit outside it. Clipping
 *  the hero is the point of that frame; clipping the strip would not be. */
type PaneProps = { frameClassName?: string };

function HeroPane({
  frameClassName,
  marked,
}: PaneProps & { marked?: boolean }) {
  const { gap, replay, runId, tuned } = useHeroDials();
  const [beats, setBeats] = useState<Beat[]>([]);

  return (
    <div className="flex flex-col gap-4">
      {/* The button hangs off this wrapper, not off the card. The card clips,
          which is the point of it, and a control inside it would be clipped
          with everything else. */}
      <div className="relative">
        <PatternFrame className={frameClassName}>
          {/* HeroAfter reports the finished timeline, circle included, so the
              strip draws six bars here and five on the plain variant. */}
          <HeroAfter
            gap={gap}
            key={runId}
            marked={marked}
            onTimeline={(tl) => setBeats(beatsFrom(tl))}
            tuned={tuned}
          />
        </PatternFrame>
        <ReplayButton onClick={replay} />
      </div>
      <BeatStrip beats={beats} runKey={runId} />
    </div>
  );
}

export function HeroStaggerPane({ frameClassName }: PaneProps) {
  return <HeroPane frameClassName={frameClassName} />;
}

export function HeroMarkedPane({ frameClassName }: PaneProps) {
  return <HeroPane frameClassName={frameClassName} marked />;
}
