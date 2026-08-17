"use client";

/*
 * amicro, "Search / Morph Interaction". Copied from amicro.vercel.app.
 * Adapted for this app: motion/react instead of framer-motion, app tokens
 * instead of hardcoded dark values, and the spring stated as feel rather than
 * physics so it lands inside 300ms. See the README beside this file.
 *
 * The same swap the deck argues about, solved a third way. Mine bridges with
 * a 2px blur, this one bridges with scale and opacity alone. Both beat a hard
 * cut, and the two are worth pressing next to each other.
 */

import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useState } from "react";

// Original: stiffness 600 / damping 25, which settles nearer 320ms.
const SWAP = { type: "spring", visualDuration: 0.18, bounce: 0.2 } as const;

export default function MorphButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      className="relative flex h-9 cursor-pointer items-center justify-center rounded-full border bg-foreground/4 px-6 text-foreground transition-colors duration-150 hover:bg-foreground/6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
    >
      <div className="relative flex size-4 shrink-0 items-center justify-center">
        <AnimatePresence initial={false} mode="popLayout">
          {isHovered ? (
            <motion.div
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
              exit={{ scale: 0.5, opacity: 0 }}
              initial={{ scale: 0.5, opacity: 0 }}
              key="close"
              transition={SWAP}
            >
              <X className="size-4" />
            </motion.div>
          ) : (
            <motion.div
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
              exit={{ scale: 0.5, opacity: 0 }}
              initial={{ scale: 0.5, opacity: 0 }}
              key="search"
              transition={SWAP}
            >
              <Search className="size-4" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <span className="ml-2.5 font-medium text-[13px] tracking-tight">
        Search
      </span>
    </motion.button>
  );
}
