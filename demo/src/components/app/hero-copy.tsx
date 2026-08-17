import { ArrowRight } from "lucide-react";
import type React from "react";
import { Button } from "@/components/ui/button";

/**
 * Cue, a broadcast planning tool that does not exist. The shape of a landing
 * hero is common property. The words are not, so these are ours.
 *
 * Everything in this file is presentation only. It lives outside
 * patterns/hero.tsx so the #region blocks there stay down to the motion worth
 * putting on a slide.
 */

/** Three sizes on the whole hero. Display, body, and the small print. */
export const HEADLINE =
  "mt-7 font-heading font-semibold text-4xl leading-[1.06] tracking-[-0.03em] sm:text-5xl";

/**
 * Authored line breaks, not measured ones. The reveal beat belongs where the
 * sentence turns, and a break found by the viewport puts it wherever the
 * window happens to be wide.
 *
 * SplitText honours a <br>, so splitting by line reports these exact two lines
 * at every width. The idiomatic API and the authored break, both.
 */
export function HeroHeadline() {
  return (
    <h1 className={HEADLINE} data-beat="headline">
      The running order for
      <br />
      shows that go out <span data-mark="">live</span>
    </h1>
  );
}

/**
 * No gap. Every block carries its own top margin instead, so the animated and
 * the static variants space identically no matter what wraps each block.
 */
export function HeroStack({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col px-8 pt-11 sm:px-12 sm:pt-14">{children}</div>
  );
}

export function HeroEyebrow() {
  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border bg-card py-1 pr-2.5 pl-1 text-xs shadow-xs/5">
        <span className="rounded-full bg-primary px-2 py-0.5 font-medium text-[0.6875rem] text-primary-foreground">
          Cue 4
        </span>
        <span className="text-muted-foreground">Live timing, every desk</span>
        <ArrowRight className="size-3 text-muted-foreground" />
      </span>
    </div>
  );
}

export function HeroLead() {
  return (
    <p className="mt-5 max-w-lg text-base text-muted-foreground leading-relaxed sm:text-lg">
      One timeline for scripts, beds and talent. Every desk in the building runs
      off the same clock, down to the second.
    </p>
  );
}

export function HeroActions() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <Button size="lg">Start a rundown</Button>
      <Button size="lg" variant="outline">
        Watch a 90 second tour
      </Button>
    </div>
  );
}

/**
 * Stands in for the product shot, and stays a stand-in on purpose. A real
 * screenshot here becomes the thing everyone looks at, and this demo is about
 * the order things arrive in.
 *
 * Cut off by the bottom of the card rather than fitted inside it. A hero shot
 * running past the fold is what the real ones do, and it buys back the height.
 */
export function HeroShot() {
  return (
    <div className="hero-shot mt-12 h-72 overflow-hidden rounded-t-2xl border border-b-0">
      <div className="flex h-9 items-center gap-1.5 border-b bg-card/64 px-3.5">
        <span className="size-2.5 rounded-full bg-foreground/12" />
        <span className="size-2.5 rounded-full bg-foreground/12" />
        <span className="size-2.5 rounded-full bg-foreground/12" />
      </div>
    </div>
  );
}
