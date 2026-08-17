"use client";

import { useDialKitController } from "dialkit";
import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  OPENING_BALANCE,
  SEED_MONTH,
  transactions,
} from "@/data/transactions";
import { formatAmount, formatBalance } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * One route, three sections, one trip. The typography section of the talk is
 * a single scroll rather than three /type/* pages, because the argument is
 * that figures, measure and pairing are the same skill applied three times.
 *
 * Nothing here is imported by the deck. The slides are type, code blocks and
 * CSS illustrations; this is the only place the ideas are interactive, and
 * the cue slide points at it by URL.
 */

// ---------------------------------------------------------------------------
// Figures
// ---------------------------------------------------------------------------

// A fixed sequence, not random. The same digits have to land in the same order
// every run or a second pass in front of the room stops being a comparison.
// Chosen for the 1s and 8s: a 1 is the narrowest glyph in Inter's proportional
// set and an 8 is among the widest, so consecutive steps swing the width hard.
//
// Every step stays inside the six digit band, and that is the constraint the
// whole section rests on. This is a count-up, so it renders every integer in
// between: cross a million and the string grows a digit and a comma, which
// tabular figures do nothing about. The toggle would then still leave the
// layout breathing and the demo would be arguing against itself.
const STEPS = [964_850, 911_118, 890_470, 861_114, 847_200, 811_110, 918_140];

const TICK_MS = 90;

function Figures() {
  const { values } = useDialKitController("Figures", {
    tabular: true,
    rightAlign: true,
    duration: [1200, 300, 4000, 100],
  });

  const tabular = values.tabular as boolean;
  const rightAlign = values.rightAlign as boolean;
  const duration = values.duration as number;

  const [run, setRun] = useState(0);
  const [balance, setBalance] = useState(STEPS[0]);

  // A count-up rather than a set of discrete steps: the jitter is a per frame
  // artefact, so it only reads if the digits actually churn. `duration` is the
  // whole traversal, not a per step delay, which is what the slider means.
  useEffect(() => {
    if (run === 0) return;
    const from = balance;
    const to = STEPS[run % STEPS.length];
    const frames = Math.max(1, Math.round(duration / TICK_MS));
    let frame = 0;
    const id = setInterval(() => {
      frame += 1;
      const t = frame / frames;
      // Linear on purpose. An eased count-up crowds its changes at one end and
      // the room reads the easing instead of the width.
      setBalance(Math.round(from + (to - from) * Math.min(1, t)));
      if (frame >= frames) clearInterval(id);
    }, TICK_MS);
    return () => clearInterval(id);
    // `balance` is the starting point captured once per run, not a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, duration]);

  const replay = useCallback(() => setRun((r) => r + 1), []);

  const numeric = tabular ? "tabular-nums" : "proportional-nums";

  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        title="Figures"
        blurb="A balance that moves, and a column you scan. Toggle tabular and watch the layout stop breathing."
      />

      <div className="flex flex-wrap items-start gap-12">
        <div>
          <p className="text-muted-foreground text-sm">{SEED_MONTH}</p>
          <p
            className={cn(
              "mt-1 font-heading font-semibold text-5xl tracking-tight",
              numeric,
            )}
            style={{ fontVariantNumeric: numeric }}
          >
            {formatBalance(balance)}
          </p>
          <p className="mt-2 text-muted-foreground text-sm">
            {formatAmount(balance - OPENING_BALANCE)} against opening
          </p>
          <Button className="mt-5" onClick={replay} variant="secondary">
            Replay
          </Button>
        </div>

        <div className="min-w-[22rem] flex-1">
          {transactions.slice(0, 8).map((tx) => (
            <div
              className="flex items-center gap-4 rounded-lg px-3 py-2 hover:bg-accent/50"
              key={tx.id}
            >
              <span className="min-w-0 flex-1 truncate font-medium text-sm">
                {tx.merchant}
              </span>
              <Badge size="sm" variant="secondary">
                {tx.category}
              </Badge>
              <span
                className={cn(
                  "w-36 shrink-0 text-sm",
                  rightAlign ? "text-right" : "text-left",
                )}
                style={{ fontVariantNumeric: numeric }}
              >
                {formatAmount(tx.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Reading
// ---------------------------------------------------------------------------

const COPY = `A MoMo statement is not a document anyone sits down to read. It is a thing you scan at a moto stop with one hand, looking for the line that says Simba Supermarket, and the job of the type is to get you back to the left margin without landing on the line you just finished. Measure decides how far the eye travels. Leading decides how reliably it finds its way home. Tune one without the other and you have moved the problem rather than fixed it: a wide column at tight leading is the default every framework ships, and it is the worst combination of the two.`;

function Reading() {
  // Shortcuts are the point of this section on stage. m and l on fine mode so
  // both dials can be nudged live while talking, without hunting for a slider.
  const { values } = useDialKitController(
    "Reading",
    {
      measure: [66, 35, 120, 1],
      leading: [1.5, 1.0, 2.0, 0.05],
      size: [17, 12, 28, 1],
    },
    {
      shortcuts: {
        measure: { key: "m", mode: "fine" },
        leading: { key: "l", mode: "fine" },
      },
    },
  );

  const measure = values.measure as number;
  const leading = values.leading as number;
  const size = values.size as number;

  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        title="Reading"
        blurb="Press m and l and move them together. They are one decision made twice."
      />

      <p
        style={{
          maxWidth: `${measure}ch`,
          lineHeight: leading,
          fontSize: `${size}px`,
        }}
      >
        {COPY}
      </p>

      <p className="font-mono text-muted-foreground text-xs">
        max-width: {measure}ch &middot; line-height: {leading.toFixed(2)}{" "}
        &middot; font-size: {size}px
      </p>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Pairing
// ---------------------------------------------------------------------------

/**
 * Four pairs, including the deck's own. The faces are real: --font-display is
 * Cabinet Grotesk, loaded in layout.tsx at the same two weights the deck
 * ships. Naming a face in the label and letting it fall back to whatever the
 * machine has is the one mistake this section cannot afford to make on stage.
 *
 * `weight` and `bodyWeight` are only set where the pair's argument is weight.
 * Cabinet Grotesk ships 500 and 800 here and nothing between, so the family
 * pair has to state 500 on the body rather than let a default 400 get
 * synthesised into something the deck does not actually use.
 */
const PAIRS = {
  "Aliased (both Inter)": {
    heading: "var(--font-sans)",
    body: "var(--font-sans)",
    note: "The default. --font-heading is aliased to --font-sans.",
  },
  "Contrast (Cabinet Grotesk 800 with Inter 400)": {
    heading: "var(--font-display)",
    body: "var(--font-sans)",
    weight: 800,
    note: "This deck's own pair. Characterful display, neutral body.",
  },
  "Family (Cabinet Grotesk at 800 and 500)": {
    heading: "var(--font-display)",
    body: "var(--font-display)",
    weight: 800,
    bodyWeight: 500,
    note: "One family. The disagreement is weight, not skeleton.",
  },
  "In between (Inter with system sans)": {
    heading: "var(--font-sans)",
    body: "ui-sans-serif, system-ui, sans-serif",
    note: "Different enough to notice, similar enough to look like a mistake.",
  },
} as const;

type PairName = keyof typeof PAIRS;

function Pairing() {
  const [pair, setPair] = useState<PairName>("Aliased (both Inter)");
  const chosen: {
    heading: string;
    body: string;
    weight?: number;
    bodyWeight?: number;
    note: string;
  } = PAIRS[pair];

  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        title="Pairing"
        blurb="Same list, four pairs. Three of them are decisions and one is an accident."
      />

      <Select onValueChange={(v) => setPair(v as PairName)} value={pair}>
        <SelectTrigger className="w-[22rem]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.keys(PAIRS).map((name) => (
            <SelectItem key={name} value={name}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="max-w-2xl">
        <p className="text-muted-foreground text-sm">{SEED_MONTH}</p>
        <h3
          className="mt-1 font-semibold text-3xl tracking-tight"
          style={{ fontFamily: chosen.heading, fontWeight: chosen.weight }}
        >
          Money moved
        </h3>
        <div
          className="mt-4"
          style={{ fontFamily: chosen.body, fontWeight: chosen.bodyWeight }}
        >
          {transactions.slice(0, 6).map((tx) => (
            <div
              className="flex items-center gap-4 rounded-lg px-3 py-2"
              key={tx.id}
            >
              <span className="min-w-0 flex-1 truncate text-sm">
                {tx.merchant}
              </span>
              <span
                className="w-36 shrink-0 text-right text-sm"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {formatAmount(tx.amount)}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-muted-foreground text-xs">
          {chosen.note}
        </p>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------

function SectionHead({ title, blurb }: { title: string; blurb: string }) {
  return (
    <header>
      <h2 className="font-heading font-semibold text-2xl tracking-tight">
        {title}
      </h2>
      <p className="mt-1 max-w-[60ch] text-muted-foreground text-sm">{blurb}</p>
    </header>
  );
}

export default function Page() {
  return (
    <div className="flex flex-1 flex-col gap-20 px-6 py-12">
      <Figures />
      <Reading />
      <Pairing />
    </div>
  );
}
