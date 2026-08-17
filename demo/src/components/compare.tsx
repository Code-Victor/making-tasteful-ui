"use client";

import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import { useStage } from "@/context/stage-context";
import { cn } from "@/lib/utils";

export type Stage = {
  /** The big handwritten word. Keep it to one word where you can. */
  label: string;
  /** Small annotation naming the technique, e.g. "scale 0.97, css". */
  note?: string;
  node: React.ReactNode;
  /** Marks a stage that has not had taste applied yet. */
  pending?: boolean;
};

type CompareProps = {
  title: string;
  description?: string;
  /**
   * Tailwind max-w class for the demo frame. Some demos are one small object
   * and read better narrow. The handwritten label anchors to this, so it
   * follows the frame rather than drifting off to the left.
   */
  width?: string;
} & (
  | {
      /** Three or more stages. C walks them in order and wraps. */
      stages: Stage[];
      before?: never;
      after?: never;
      afterPending?: never;
    }
  | {
      stages?: never;
      before: React.ReactNode;
      after: React.ReactNode;
      afterPending?: boolean;
    }
);

export function Compare(props: CompareProps) {
  const { title, description, width = "max-w-3xl" } = props;
  const { tick } = useStage();

  // The two-stage form is the common case, so it stays the plain API and gets
  // normalised into the same shape here.
  const stages: Stage[] = props.stages ?? [
    { label: "before", node: props.before },
    { label: "after", node: props.after, pending: props.afterPending },
  ];

  const index = tick % stages.length;
  const current = stages[index];

  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 px-6 pt-8">
        <h1 className="font-heading font-semibold text-2xl tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="text-muted-foreground text-sm">{description}</p>
        )}
        <span className="ml-auto text-muted-foreground text-xs">
          <Kbd>C</Kbd> to switch
        </span>
      </header>

      {/* One stage, centred. Switching unmounts one and mounts the next, so
          any entrance animation replays on C. */}
      <div className="flex flex-1 items-center justify-center px-6 py-8">
        <div className={cn("relative w-full", width)}>
          {/* Annotation, not a heading. It sits behind the demo and is clipped
              by it, the way marker sits behind a screenshot. */}
          <span className="stage-label">{current.label}</span>

          {(current.note || current.pending || stages.length > 2) && (
            <div className="absolute right-1 bottom-full mb-3 flex items-center gap-2">
              {current.note && (
                <span className="stage-note">{current.note}</span>
              )}
              {current.pending && (
                <Badge size="sm" variant="outline">
                  shell
                </Badge>
              )}
              {stages.length > 2 && (
                <span className="flex items-center gap-1.5">
                  {stages.map((stage, i) => (
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        i === index ? "bg-foreground" : "bg-foreground/24",
                      )}
                      key={stage.label + i}
                    />
                  ))}
                </span>
              )}
            </div>
          )}

          {/* Opaque and above, so it does the clipping. */}
          <div className="relative z-10">{current.node}</div>
        </div>
      </div>
    </section>
  );
}
