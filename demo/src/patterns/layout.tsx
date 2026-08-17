"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FilmRow } from "@/components/app/film-row";
import { Tabs, TabsList, TabsTab } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  filterFilms,
  STRAND_FILTERS,
  type StrandFilter,
} from "@/data/programme";

/** Motion wants a 4-tuple, not number[], or the ease is silently rejected. */
type Curve = { duration: number; ease: [number, number, number, number] };

// #region layout-curves
// Three jobs, three curves. Sharing one is why it felt wrong.
const LAYOUT: Curve = { duration: 0.26, ease: [0.4, 0, 0.2, 1] }; // on screen
const ENTER: Curve = { duration: 0.22, ease: [0, 0, 0.2, 1] }; // arriving
const EXIT: Curve = { duration: 0.14, ease: [0, 0, 0.2, 1] }; // leaving, quicker
// #endregion layout-curves

const ROW_MOTION = {
  initial: { opacity: 0, scale: 0.97 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.97, transition: EXIT },
  transition: { layout: LAYOUT, default: ENTER },
};

// #region layout-anim-before
export function LayoutBefore({ strand }: { strand: StrandFilter }) {
  return filterFilms(strand).map((film) => (
    <FilmRow film={film} key={film.id} />
  ));
}
// #endregion layout-anim-before

/**
 * popLayout drops exiting rows out of flow at once, so the rest start moving
 * now rather than waiting for a fade to finish.
 */
// #region layout-anim-after
export function LayoutAfter({ strand }: { strand: StrandFilter }) {
  return (
    <AnimatePresence initial={false} mode="popLayout">
      {filterFilms(strand).map((film) => (
        <motion.div className="w-full" key={film.id} layout {...ROW_MOTION}>
          <FilmRow film={film} />
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
// #endregion layout-anim-after


/**
 * coss ships this control already. TabsList is the rounded container and
 * TabsPrimitive.Indicator is the sliding background, positioned off
 * --active-tab-left and --active-tab-width. It is already 200ms ease-in-out,
 * which is the right curve for something that was on screen the whole time.
 */
function StrandTabs({
  value,
  onValueChange,
  animated,
}: {
  value: StrandFilter;
  onValueChange: (value: StrandFilter) => void;
  animated: boolean;
}) {
  return (
    <Tabs
      className={cn("mb-3", !animated && "tabs-static")}
      onValueChange={(next) => onValueChange(next as StrandFilter)}
      value={value}
    >
      <TabsList>
        {STRAND_FILTERS.map((strand) => (
          <TabsTab key={strand} value={strand}>
            {strand}
          </TabsTab>
        ))}
      </TabsList>
    </Tabs>
  );
}

/** Each pane owns its own filter so the two can be driven independently. */
export function LayoutPane({ variant }: { variant: "before" | "after" }) {
  const [strand, setStrand] = useState<StrandFilter>("All");
  return (
    <div className="relative flex flex-col">
      <StrandTabs animated={variant === "after"}
        onValueChange={setStrand} value={strand} />
      {variant === "before" ? (
        <LayoutBefore strand={strand} />
      ) : (
        <LayoutAfter strand={strand} />
      )}
    </div>
  );
}
