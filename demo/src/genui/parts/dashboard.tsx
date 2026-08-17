"use client";

import { motion } from "motion/react";
import { createContext, type ReactNode, useContext, useState } from "react";
import { ChartAreaInteractive } from "@/components/dashboard/chart-area-interactive";
import { DataTable } from "@/components/dashboard/data-table";
import { SectionCards } from "@/components/dashboard/section-cards";
import rows from "@/data/dashboard-rows.json";
import { cn } from "@/lib/utils";

/**
 * The panels the copilot is allowed to arrange.
 *
 * Each one wraps a component the block already shipped. Nothing here changes
 * how a panel looks, only where it sits and which slice of its own data it is
 * showing. That boundary is the whole design: the model composes, it does not
 * style.
 */

/**
 * Off switch for the layout animation.
 *
 * It lives here rather than in the library because the library file has to
 * stay importable from a route handler, which builds the system prompt from
 * it. A `createContext` call at that module's top level would make it a client
 * module and the prompt would never build.
 */
const MotionContext = createContext(true);
export const MotionProvider = MotionContext.Provider;

export function useAnimate(): boolean {
  return useContext(MotionContext);
}

/**
 * Reordering without motion is teleportation. The table is below the chart in
 * one frame and above it in the next, and the only way to know what moved is
 * to have been looking at the right part of the screen.
 *
 * `layout` interpolates the box. `layoutId` is what makes it survive the
 * re-parse: the renderer rebuilds the tree on every streamed chunk, so React
 * keys are not stable across a patch, and position-based matching would drop
 * the animation exactly when it matters. Matching on the statement id from the
 * generated program is stable by construction.
 */
export function Panel({
  children,
  id,
  span,
  animate = true,
}: {
  children: ReactNode;
  id?: string;
  span?: string;
  animate?: boolean;
}) {
  return (
    <motion.div
      className={cn("min-w-0", span === "half" ? "lg:col-span-1" : "lg:col-span-2")}
      layout={animate}
      layoutId={animate ? id : undefined}
      transition={{ type: "spring", visualDuration: 0.28, bounce: 0.12 }}
    >
      {children}
    </motion.div>
  );
}

export function DashboardGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-4 py-4 md:gap-6 md:py-6 lg:grid-cols-2">
      {children}
    </div>
  );
}

export function KpiRowPanel({ metrics }: { metrics?: string[] }) {
  return <SectionCards metrics={metrics} />;
}

/**
 * The generated program proposes a range; the person using it can overrule.
 *
 * The override is dropped whenever the program asks for something new, so
 * "show me 7 days" in the chat always lands, and a toggle press afterwards
 * always wins. Neither side gets to be permanently in charge, which is the
 * only arrangement that does not feel broken from one side or the other.
 */
export function ChartPanel({ range }: { range?: string }) {
  const [override, setOverride] = useState<string | undefined>();
  const [seenRange, setSeenRange] = useState(range);

  if (seenRange !== range) {
    setSeenRange(range);
    setOverride(undefined);
  }

  return (
    <div className="px-4 lg:px-6">
      <ChartAreaInteractive
        onRangeChange={setOverride}
        range={override ?? range}
      />
    </div>
  );
}

type Row = (typeof rows)[number];

const STATUSES: Record<string, string> = {
  done: "Done",
  "in-process": "In Process",
};

export function TablePanel({ filter }: { filter?: string }) {
  const wanted = filter ? STATUSES[filter] : undefined;
  const data: Row[] = wanted
    ? rows.filter((row) => row.status === wanted)
    : rows;

  return (
    // Remounted on filter change, on purpose. DataTable seeds its own state
    // from the prop once, which is what makes its drag-to-reorder work; keying
    // on the filter is the honest way to hand it a new dataset without
    // reaching into that state from outside.
    <DataTable data={data} key={filter ?? "all"} />
  );
}
