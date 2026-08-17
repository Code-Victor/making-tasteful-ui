"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useSearchParam } from "@/lib/use-search-param";

/**
 * One stage on screen at a time, never side by side. Two things at once invites
 * the room to hunt for differences. One thing, switched under them, makes the
 * difference land as a change they felt.
 *
 * The context only counts presses. Each demo decides how many stages that
 * wraps around, so most have two and a few have more.
 */
type StageContextValue = {
  /** Monotonic press count. Wrap it against your own stage count. */
  tick: number;
  advance: () => void;
  reset: () => void;
};

const StageContext = createContext<StageContextValue | null>(null);

function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

/** ?stage=N opens straight into a later stage. */
function requestedStage(param: string | null): number {
  const n = Number(param);
  return Number.isInteger(n) && n > 0 ? n : 0;
}

export function StageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const stageParam = useSearchParam("stage");

  const [tick, setTick] = useState(0);
  const [seenPath, setSeenPath] = useState(pathname);
  const [seenParam, setSeenParam] = useState<string | null>(null);

  // Adjusting state during render, not in an effect. React re-renders before
  // committing, so there is no second paint and no cascading render.
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setSeenParam(null);
    setTick(0);
  } else if (stageParam !== null && seenParam !== stageParam) {
    // Arrives on hydration, after the server's null snapshot.
    setSeenParam(stageParam);
    setTick(requestedStage(stageParam));
  }

  const advance = useCallback(() => setTick((t) => t + 1), []);
  const reset = useCallback(() => setTick(0), []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "c" && event.key !== "C") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTyping(event.target)) return;
      event.preventDefault();
      advance();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [advance]);

  const value = useMemo(
    () => ({ advance, reset, tick }),
    [advance, reset, tick],
  );

  return (
    <StageContext.Provider value={value}>{children}</StageContext.Provider>
  );
}

export function useStage(): StageContextValue {
  const context = useContext(StageContext);
  if (!context) {
    throw new Error("useStage must be used inside <StageProvider>");
  }
  return context;
}
