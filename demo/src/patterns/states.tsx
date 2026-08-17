"use client";

import { Receipt } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { TransactionList } from "@/components/app/transaction-list";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { SEED_MONTH, transactions } from "@/data/transactions";
import { useSearchParam } from "@/lib/use-search-param";

/**
 * One page of results. The request asks for this many and the placeholder
 * draws this many, so the two cannot drift apart.
 */
const PAGE_SIZE = 8;
const items = transactions.slice(0, PAGE_SIZE);

/** Long enough that loading is a state rather than a flicker. */
const LATENCY = 900;
/** How often a retry comes back with nothing. */
const EMPTY_RATE = 0.3;
/** The deck's own curve, so the demo and the slides agree on stage. */
const EASE_OUT = [0, 0, 0.2, 1] as const;

type Result = "loading" | "empty" | "data";

/**
 * The first load always resolves with data. A demo that opens on the empty
 * state has given away the punchline before the setup, and `?outcome=empty`
 * is there for the run-through where I need it on demand rather than on luck.
 */
function resolve(attempt: number, forced: string | null): Result {
  if (forced === "empty" || forced === "data") return forced;
  if (attempt === 0) return "data";
  return Math.random() < EMPTY_RATE ? "empty" : "data";
}

/**
 * One fetch, shared by both panes. The only thing that differs between before
 * and after is what gets drawn while it is in flight, and what gets drawn when
 * it comes back with nothing.
 */
function useTransactions(): { state: Result; retry: () => void } {
  const forced = useSearchParam("outcome");
  const [attempt, setAttempt] = useState(0);
  // Keyed by request rather than reset inside the effect. Setting "loading"
  // synchronously in an effect body is a cascading render, and the lint rule
  // that says so is right: the state of a request that has not come back yet
  // is derivable, so derive it. The key carries `forced` too, so flipping
  // ?outcome= mid-talk goes through loading like a real retry.
  const request = `${attempt}:${forced ?? ""}`;
  const [resolved, setResolved] = useState<{ request: string; state: Result }>({
    request: "",
    state: "loading",
  });

  useEffect(() => {
    const timer = setTimeout(
      () => setResolved({ request, state: resolve(attempt, forced) }),
      LATENCY,
    );
    return () => clearTimeout(timer);
  }, [request, attempt, forced]);

  const state = resolved.request === request ? resolved.state : "loading";

  return { retry: useCallback(() => setAttempt((n) => n + 1), []), state };
}

// #region skeleton-before
/** A spinner says wait. It does not say what for, how much is coming, or how
 *  far the page is about to move when it gets here. */
export function LoadingBefore() {
  return (
    <div className="flex min-h-72 items-center justify-center">
      <Spinner className="size-5 text-muted-foreground" />
    </div>
  );
}
// #endregion skeleton-before

// #region skeleton-after
/** Every number is copied off TransactionRow. h-5 and h-4 are the two text
 *  line boxes, not the ink in them, so the swap has nothing left to move. */
function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 px-3 py-2.5">
      <div className="min-w-0 flex-1">
        <div className="flex h-5 items-center"><Skeleton className="h-3.5 w-40" /></div>
        <div className="flex h-4 items-center"><Skeleton className="h-2.5 w-24" /></div>
      </div>
      <Skeleton className="h-4 w-14 rounded-[.25rem]" />
      <Skeleton className="h-3.5 w-32 shrink-0" />
    </div>
  );
}
// #endregion skeleton-after

// #region skeleton-list
/** PAGE_SIZE rows and one day heading, because that is the page that was
 *  asked for. A placeholder that guesses the count is a placeholder that lies. */
export function LoadingAfter() {
  return (
    <div aria-label="Loading transactions" className="flex flex-col" role="status">
      <div className="px-3 pt-6 pb-2">
        <div className="flex h-4 items-center"><Skeleton className="h-2.5 w-28" /></div>
      </div>
      {Array.from({ length: PAGE_SIZE }, (_, i) => (
        <SkeletonRow key={i} />
      ))}
    </div>
  );
}
// #endregion skeleton-list

// #region empty-state-before
/** Not incompetent, just unreviewed. It names the absence and stops, so nobody
 *  knows whether to wait, retry, or leave. Nobody proofread it either. */
export function EmptyBefore() {
  return (
    <div className="flex min-h-72 items-center justify-center">
      <p className="text-muted-foreground text-sm">No result available.</p>
    </div>
  );
}
// #endregion empty-state-before

// #region empty-state-after
/** Say what is true, say what would fill it, and put the way out in the middle
 *  of the screen, where the eye already is. */
export function EmptyAfter({ onRetry }: { onRetry: () => void }) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon"><Receipt /></EmptyMedia>
        <EmptyTitle>No transactions in July</EmptyTitle>
        <EmptyDescription>Anything you send or receive this month lands here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button onClick={onRetry} variant="outline">Try again</Button></EmptyContent>
    </Empty>
  );
}
// #endregion empty-state-after

type PaneProps = { state: Result; onRetry: () => void };

/**
 * Identical in both panes on purpose. The retry affordance is not the thing
 * under test, so it is coss out of the box in both, loading indicator and all.
 */
function Header({ loading, onRetry }: { loading: boolean; onRetry: () => void }) {
  return (
    <div className="flex items-start justify-between gap-4 px-3 pt-1">
      <div>
        <h2 className="font-heading font-semibold text-base">Transactions</h2>
        <p className="text-muted-foreground text-xs">{SEED_MONTH}</p>
      </div>
      <Button loading={loading} onClick={onRetry} size="sm" variant="outline">
        Try again
      </Button>
    </div>
  );
}

/**
 * Three boxes of three different heights swapped under one header, so every
 * resolve moves the page. Nothing here is broken. It is what you get when the
 * happy path is the only state anybody drew.
 */
function StatesBefore({ state, onRetry }: PaneProps) {
  return (
    <div className="flex flex-col">
      <Header loading={state === "loading"} onRetry={onRetry} />
      {state === "loading" && <LoadingBefore />}
      {state === "empty" && <EmptyBefore />}
      {state === "data" && <TransactionList items={items} />}
    </div>
  );
}

/**
 * One box, 31rem, whatever is in it. 31rem is the loaded list measured: a
 * 48px day heading plus eight 56px rows. Reserving it means the card never
 * resizes between the three states, which is the same rule as the layout
 * section, applied to a screen instead of a list.
 */
function StatesAfter({ state, onRetry }: PaneProps) {
  return (
    <div className="flex flex-col">
      <Header loading={state === "loading"} onRetry={onRetry} />
      <div className="flex min-h-[31rem] flex-col">
        {state === "loading" && <LoadingAfter />}

        {/* Arriving into a box that held something else, so it travels a
            little. 8px, 180ms, ease-out. */}
        {state === "empty" && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-1 flex-col"
            initial={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <EmptyAfter onRetry={onRetry} />
          </motion.div>
        )}

        {/* No travel. It is replacing something the same shape, and moving it
            would undo the entire reason the skeleton matched. */}
        {state === "data" && (
          <motion.div
            animate={{ opacity: 1 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <TransactionList items={items} />
          </motion.div>
        )}
      </div>
    </div>
  );
}

/** Owns the fetch so the regions above stay slide-sized. */
export function StatesPane({ variant }: { variant: "before" | "after" }) {
  const { state, retry } = useTransactions();
  const Pane = variant === "before" ? StatesBefore : StatesAfter;
  return <Pane onRetry={retry} state={state} />;
}
