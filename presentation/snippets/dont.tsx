"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

type Dont = {
  id: string;
  title: string;
  why: string;
  /** Class on the specimen. Rules live in donts.css, one region per side. */
  spec: string;
  /** Replaying the entrance is what makes the mistake visible. */
  replays?: boolean;
};

const DONTS: Dont[] = [
  {
    id: "scale0",
    title: "Don't animate from scale(0)",
    why: "Nothing arrives from nothing. Start at 0.9 and it reads as a move.",
    spec: "spec-scale0",
    replays: true,
  },
  {
    id: "duration",
    title: "Keep animations under 300ms",
    why: "Past that it stops reading as response and starts reading as delay.",
    spec: "spec-duration",
    replays: true,
  },
  {
    id: "ease-enter",
    title: "Use ease-out for enter and exit",
    why: "Same duration, opposite feel. ease-in makes an entrance sluggish.",
    spec: "spec-ease-enter",
    replays: true,
  },
  {
    id: "ease-move",
    title: "Use ease-in-out for things already on screen",
    why: "It was at rest and it will be at rest. Both ends should settle.",
    spec: "spec-ease-move",
  },
  {
    id: "hit-target",
    title: "44px minimum hit target",
    why: "Keep the button small. Grow the reachable area with a pseudo element.",
    spec: "spec-hit-target",
  },
  {
    id: "blur",
    title: "Use blur when nothing else works",
    why: "Two things swapping in one box read as a smear rather than a cut.",
    spec: "spec-blur",
    replays: true,
  },
];

function Specimen({ dont, broken }: { dont: Dont; broken: boolean }) {
  const [run, setRun] = useState(0);
  const [shifted, setShifted] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Anything with an entrance replays on a loop, otherwise the mistake is a
  // single frame nobody at the back of the room catches.
  useEffect(() => {
    if (!dont.replays) return;
    timer.current = setInterval(() => setRun((n) => n + 1), 1400);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [dont.replays]);

  useEffect(() => {
    if (dont.id !== "ease-move") return;
    const id = setInterval(() => setShifted((s) => !s), 1200);
    return () => clearInterval(id);
  }, [dont.id]);

  const className = cn("spec", dont.spec, broken && "wrong");

  return (
    <div
      className={className}
      data-shifted={dont.id === "ease-move" && shifted ? "" : undefined}
      key={run}
    >
      {broken ? "wrong" : "right"}
    </div>
  );
}

// #region dont-list-before
export function DontBefore() {
  const [broken, setBroken] = useState<string[]>([]);
  const flip = (id: string) => setBroken(toggle(broken, id));
  return (
    <ScrollArea className="h-[24rem]" scrollbarGutter>
      {DONTS.map((d) => (
        <DontRow broken={broken.includes(d.id)} dont={d} key={d.id}
          onCheckedChange={() => flip(d.id)} />
      ))}
    </ScrollArea>
  );
}
// #endregion dont-list-before

/** Same list. The switches are the comparison, so both panes are identical. */
export const DontAfter = DontBefore;

function toggle(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}

function DontRow({
  dont,
  broken,
  onCheckedChange,
}: {
  dont: Dont;
  broken: boolean;
  onCheckedChange: () => void;
}) {
  return (
    <label
      className="flex items-center gap-4 rounded-lg px-3 py-3 hover:bg-accent/50"
      data-slot="label"
    >
      <div className="min-w-0 flex-1">
        <p className="font-medium text-sm">{dont.title}</p>
        <p className="text-muted-foreground text-xs">{dont.why}</p>
      </div>
      <Specimen broken={broken} dont={dont} />
      <Switch checked={broken} onCheckedChange={onCheckedChange} />
    </label>
  );
}
