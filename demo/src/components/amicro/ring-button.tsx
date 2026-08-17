"use client";

/*
 * amicro, "Subscribe / Ring Interaction". Copied from amicro.vercel.app.
 * Adapted for this app: motion/react instead of framer-motion, app tokens
 * instead of hardcoded dark values, and two timing corrections. See the
 * README beside this file for the full list and the reasoning.
 */

import { AnimatePresence, motion } from "motion/react";
import { Bell, BellRing } from "lucide-react";
import { useState } from "react";

// Stated as feel rather than physics, and inside the deck's 300ms budget.
// The original was stiffness 600 / damping 25, which settles nearer 320ms.
const SWAP = { type: "spring", visualDuration: 0.18, bounce: 0.2 } as const;

// Original: initial={{ scale: 0 }}, damping 15, delay 0.1. Nothing arrives
// from nothing, and 0.1 plus a 600ms settle is a long wait for a dot.
const BADGE = {
  type: "spring",
  visualDuration: 0.16,
  bounce: 0.25,
  delay: 0.04,
} as const;

export default function RingButton() {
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
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
              exit={{ rotate: 15, scale: 0.8, opacity: 0 }}
              initial={{ rotate: -15, scale: 0.8, opacity: 0 }}
              key="ringing"
              transition={SWAP}
            >
              <BellRing className="size-4 text-orange-500" />
              <motion.div
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 size-1.5 rounded-full bg-red-500"
                initial={{ scale: 0.6 }}
                transition={BADGE}
              />
            </motion.div>
          ) : (
            <motion.div
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
              exit={{ rotate: 15, scale: 0.8, opacity: 0 }}
              initial={{ rotate: -15, scale: 0.8, opacity: 0 }}
              key="resting"
              transition={SWAP}
            >
              <Bell className="size-4" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <span className="ml-2.5 font-medium text-[13px] tracking-tight">
        Subscribe
      </span>
    </motion.button>
  );
}
