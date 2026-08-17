"use client";

import { MotionConfig } from "motion/react";
import { useState } from "react";
import { type VerbName, VerbIcon } from "@/patterns/icons";

/**
 * The restraint screen, and the section is dishonest without it. Everything
 * before this says animate more. This says animate less, and it is the harder
 * skill.
 *
 * Nothing on this toolbar is badly made. Each of these six is exactly the
 * craft the previous demo argued for, and one of them on its own is a nice
 * detail. Six of them on a surface somebody touches all day is a tax, and the
 * counter is here so the room can feel the arithmetic rather than be told it.
 */
const NAMES: VerbName[] = [
  "bell",
  "search",
  "bookmark",
  "heart",
  "check",
  "trash",
];

export default function Page() {
  const [nonces, setNonces] = useState(() => NAMES.map(() => 0));
  const [presses, setPresses] = useState(0);

  const press = (index: number) => {
    setNonces((previous) =>
      previous.map((n, i) => (i === index ? n + 1 : n)),
    );
    setPresses((p) => p + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="flex min-h-0 flex-1 flex-col">
        <header className="flex flex-wrap items-baseline gap-x-4 px-6 pt-8">
          <h1 className="font-heading font-semibold text-2xl tracking-tight">
            The cost
          </h1>
          <p className="text-muted-foreground text-sm">
            Use the toolbar. Every control animates, every time.
          </p>
        </header>

        <div className="flex flex-1 items-center justify-center gap-12 px-6 py-8">
          <div className="flex gap-1 rounded-2xl border bg-card p-2">
            {NAMES.map((name, index) => (
              <button
                aria-label={`Press ${name}`}
                className="grid min-h-11 min-w-11 place-items-center rounded-xl p-2 transition-colors hover:bg-foreground/6"
                key={name}
                onClick={() => press(index)}
                type="button"
              >
                <VerbIcon
                  mode="verb"
                  name={name}
                  nonce={nonces[index]}
                  size={30}
                />
              </button>
            ))}
          </div>

          <p className="flex items-baseline gap-2">
            {/* Tabular, so the number stops nudging the word beside it. */}
            <span className="font-semibold text-5xl tabular-nums">
              {presses}
            </span>
            <span className="text-muted-foreground text-sm">presses</span>
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}
