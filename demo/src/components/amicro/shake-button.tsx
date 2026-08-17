"use client";

/*
 * amicro, "Delete / Shake Interaction". Copied from amicro.vercel.app.
 * Adapted for this app: motion/react instead of framer-motion, app tokens
 * instead of hardcoded dark values, and 400ms brought back to 280ms. See the
 * README beside this file.
 *
 * Worth pointing at on stage next to the hand-built trash at
 * /motion/icon-verb. This one shakes the whole glyph. That one lifts the lid
 * off the can. Neither is wrong, and only one of them is about a bin.
 */

import { motion } from "motion/react";
import { Trash2 } from "lucide-react";
import { useState } from "react";

const SHAKE = { duration: 0.28, ease: [0, 0, 0.2, 1] } as const;

export default function ShakeButton() {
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
        <motion.div
          animate={{
            y: isHovered ? [0, -2, 0, -2, 0] : 0,
            rotate: isHovered ? [0, -10, 10, -10, 0] : 0,
          }}
          transition={SHAKE}
        >
          <Trash2 className="size-4 text-red-500" />
        </motion.div>
      </div>
      <span className="ml-2.5 font-medium text-[13px] text-red-500 tracking-tight">
        Delete
      </span>
    </motion.button>
  );
}
