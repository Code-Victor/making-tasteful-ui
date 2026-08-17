"use client";

import { usePathname } from "next/navigation";
import { DemoBar } from "@/components/demo-bar";
import { useSearchParam } from "@/lib/use-search-param";
import { cn } from "@/lib/utils";

/**
 * Routes that are a product rather than an object on the board.
 *
 * Everything else in this app is a specimen: a card on a dotted canvas with
 * room around it, because the point is to look at the thing. The generated
 * dashboard is the opposite. It has to read as an app someone actually ships,
 * or the copilot rearranging it proves nothing.
 */
const FULL_BLEED = ["/generated/dashboard"];

/**
 * A board, not a page. No navigation chrome at the top: the only controls are
 * previous, the demo picker and next, along the bottom edge.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  // ?chrome=off strips the bottom bar, for embedding a single demo bare.
  const chromeless = useSearchParam("chrome") === "off";
  const bleed = FULL_BLEED.includes(usePathname());

  return (
    <div
      className={cn(
        "flex min-h-screen flex-1 flex-col",
        !bleed && "demo-canvas",
      )}
    >
      <main
        className={cn(
          "flex w-full flex-1 flex-col",
          !bleed && "mx-auto max-w-7xl",
          !chromeless && !bleed && "pb-28",
        )}
      >
        {children}
      </main>
      {!chromeless && <DemoBar />}
    </div>
  );
}
