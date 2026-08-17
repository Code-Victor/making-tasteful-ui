"use client";

import { Delete } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

const LABEL = "Pay 12,500 RWF";

/**
 * The clicks are landing the whole time. This is the only place that says so,
 * which is the point: open the console and the count has been climbing while
 * the room decided nothing was happening.
 */
function useClickLog() {
  const count = useRef(0);
  return () => {
    count.current += 1;
    console.log(`[am-i-clicking] click ${count.current}`);
  };
}

// #region clicking-dead
export function ClickDead() {
  const log = useClickLog();
  return (
    <button className="btn-click" onClick={log} type="button">
      {LABEL}
    </button>
  );
}
// #endregion clicking-dead

/** Press, in CSS. See clicking.css #clicking-css-press. */
export function ClickPress() {
  const log = useClickLog();
  return (
    <button className={cn("btn-click", "btn-press")} onClick={log} type="button">
      {LABEL}
    </button>
  );
}

/** Press and shadow, still CSS. See clicking.css #clicking-css-shadow. */
export function ClickShadow() {
  const log = useClickLog();
  return (
    <button
      className={cn("btn-click", "btn-shadow")}
      onClick={log}
      type="button"
    >
      {LABEL}
    </button>
  );
}

/**
 * The one place Motion earns its keep on this slide.
 *
 * Everything above is a state the browser already tracks, so :active plus a
 * transition covers it. A spring is different: CSS has no primitive for it.
 */
// #region clicking-spring
const PRESS_SPRING = {
  type: "spring",
  // How it should feel, not what the physics are. stiffness and damping
  // would describe the same curve without describing the decision.
  visualDuration: 0.18,
  bounce: 0.42,
} as const;
// #endregion clicking-spring

export function ClickSpring() {
  const log = useClickLog();
  return (
    <motion.button className="btn-click" onClick={log} type="button"
      whileTap={{ scale: 0.97 }} transition={PRESS_SPRING}>
      {LABEL}
    </motion.button>
  );
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];

// #region clicking-keypad
export function Keypad({ onKey }: { onKey: (key: string) => void }) {
  return KEYS.map((key, i) => (
    <button className="key btn-press btn-shadow" disabled={key === ""}
      key={`${key}-${i}`} type="button"
      // On press, not on click. The haptic acknowledges the finger landing,
      // not the result arriving. Android in practice; iOS Safari ignores it.
      onPointerDown={() => navigator.vibrate?.(8)}
      onClick={() => onKey(key)}>
      {key === "del" ? <Delete className="size-5" /> : key}
    </button>
  ));
}
// #endregion clicking-keypad

function Dots({ length }: { length: number }) {
  return (
    <div className="mb-5 flex justify-center gap-3">
      {[0, 1, 2, 3].map((i) => (
        <span
          className={cn(
            "size-3 rounded-full border",
            i < length ? "bg-foreground" : "bg-transparent",
          )}
          key={i}
        />
      ))}
    </div>
  );
}

/** The last stage. Everything above, on something you press repeatedly. */
export function KeypadStage() {
  const [code, setCode] = useState("");
  const log = useClickLog();

  const onKey = (key: string) => {
    log();
    if (key === "del") setCode((c) => c.slice(0, -1));
    else setCode((c) => (c.length >= 4 ? c : c + key));
  };

  return (
    <ClickingStage>
      <div className="w-full max-w-56 py-6">
        <p className="mb-3 text-center text-muted-foreground text-sm">
          Enter passcode
        </p>
        <Dots length={code.length} />
        <div className="grid grid-cols-3 gap-2">
          <Keypad onKey={onKey} />
        </div>
      </div>
    </ClickingStage>
  );
}

export function ClickingStage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-72 items-center justify-center rounded-2xl border bg-card">
      {children}
    </div>
  );
}
