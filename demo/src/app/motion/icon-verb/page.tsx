"use client";

import { MotionConfig } from "motion/react";
import { useState } from "react";
import { Compare } from "@/components/compare";
import { type VerbName, VerbIcon } from "@/patterns/icons";

/**
 * The same four icons twice. Once with one animation applied to all of them,
 * once with each animating the thing it actually is.
 *
 * A bell rings, it does not bounce. Getting the pivot on the crown instead of
 * the centre is thirty seconds of work and it is the difference between an
 * icon that moves and an icon that rings.
 */
const NAMES: VerbName[] = ["bell", "trash", "heart", "search"];

/**
 * One nonce per icon, not one for the row. Replaying all four together makes
 * them read as a set piece. Pressing one at a time is how anybody actually
 * meets an icon, and it is the only way to compare a bell against a bell.
 */
function Row({ mode }: { mode: "pulse" | "verb" }) {
  const [nonces, setNonces] = useState(() => NAMES.map(() => 0));

  const replay = (index: number) =>
    setNonces((previous) => previous.map((n, i) => (i === index ? n + 1 : n)));

  return (
    <div className="flex w-full items-center justify-center gap-8 rounded-2xl border bg-card py-10">
      {NAMES.map((name, index) => (
        <button
          aria-label={`Replay ${name}`}
          className="grid min-h-11 min-w-11 place-items-center rounded-xl p-3 transition-colors hover:bg-foreground/6"
          key={name}
          onClick={() => replay(index)}
          type="button"
        >
          <VerbIcon mode={mode} name={name} nonce={nonces[index]} />
        </button>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <Compare
        description="Click any icon to replay just that one."
        stages={[
          { label: "generic", node: <Row mode="pulse" />, note: "one scale pulse, four times" },
          { label: "specific", node: <Row mode="verb" />, note: "each icon animates its own verb" },
        ]}
        title="Animate the meaning"
        width="max-w-2xl"
      />
    </MotionConfig>
  );
}
