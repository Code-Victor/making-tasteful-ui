"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Every generated node enters through here.
 *
 * A generated interface arrives one statement at a time, so things appear on
 * screen that were not there a frame ago. Without an entrance that reads as an
 * arrival, the screen looks like it is glitching rather than filling in. This
 * is the same rule as the stagger section, applied to a list whose length the
 * model decides at runtime.
 *
 * 200ms, ease-out, 6px. Small on purpose: this fires on dozens of nodes in a
 * few seconds, and anything showier turns a page load into a title sequence.
 */
export function Enter({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={cn("min-w-0", className)}
      initial={{ opacity: 0, y: 6 }}
      transition={{ delay, duration: 0.2, ease: [0, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** The root. One column, generous gap, nothing else. */
export function Screen({ children }: { children: ReactNode }) {
  return <div className="flex w-full min-w-0 flex-col gap-4">{children}</div>;
}

/**
 * Side by side, and the only horizontal container in the library.
 *
 * `basis-64 grow` rather than a grid with a column count: the model does not
 * know how wide the viewport is, so it must not be allowed to choose one. Two
 * cards fill the row, five wrap to two rows, and neither case needs the model
 * to have been right about anything.
 */
export function Row({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full min-w-0 flex-wrap gap-4 [&>*]:min-w-0 [&>*]:grow [&>*]:basis-64">
      {children}
    </div>
  );
}

export function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div className="flex min-w-0 flex-col gap-0.5">
        <h2 className="truncate font-heading font-medium text-base">{title}</h2>
        {subtitle ? (
          <p className="truncate text-muted-foreground text-sm">{subtitle}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

const TONE: Record<string, string> = {
  body: "text-foreground text-sm",
  lead: "text-base text-foreground sm:text-lg",
  muted: "text-muted-foreground text-sm",
};

export function Text({ text, tone = "body" }: { text: string; tone?: string }) {
  return (
    // max-w-prose, not max-w-full. The model writes as much as it likes and the
    // measure stays readable, which is the typography section's rule enforced
    // at the one place the model cannot argue with it.
    <p className={cn("max-w-prose text-pretty", TONE[tone] ?? TONE.body)}>
      {text}
    </p>
  );
}

const NOTE_VARIANT: Record<string, string> = {
  info: "border-info/25 bg-info/8 text-info-foreground",
  success: "border-success/25 bg-success/8 text-success-foreground",
  warning: "border-warning/25 bg-warning/8 text-warning-foreground",
};

export function Note({
  text,
  variant = "info",
}: {
  text: string;
  variant?: string;
}) {
  return (
    <p
      className={cn(
        "rounded-lg border px-3 py-2 text-sm",
        NOTE_VARIANT[variant] ?? NOTE_VARIANT.info,
      )}
    >
      {text}
    </p>
  );
}
