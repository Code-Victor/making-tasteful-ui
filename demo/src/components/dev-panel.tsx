"use client";

import { DialRoot } from "dialkit";
import { usePathname } from "next/navigation";
import { useSearchParam } from "@/lib/use-search-param";

/** Routes that want the panel as part of the composition, not a floating bubble. */
const INLINE_ROUTES = new Set(["/motion/feel"]);

/**
 * DialRoot is mounted once, as a SIBLING of the app tree. Wrapping {children}
 * fails silently: the panel renders but no dial ever registers.
 *
 * productionEnabled defaults to false, so the panel disappears in production
 * builds. Presenting from `next dev`, so that is fine.
 */
export function DevPanel() {
  const pathname = usePathname();
  // ?chrome=off strips the floating panel so a slide iframe shows only the
  // pattern. The inline routes keep theirs, because there the panel is the point.
  const chromeless = useSearchParam("chrome") === "off";

  const inline = INLINE_ROUTES.has(pathname);

  if (inline) {
    return (
      <div className="pointer-events-none fixed inset-y-0 right-0 z-40 flex w-80 items-start justify-stretch border-l bg-background p-3 [&>*]:pointer-events-auto">
        <DialRoot defaultOpen mode="inline" theme="system" />
      </div>
    );
  }

  if (chromeless) return null;

  // Top-right, not bottom-right: the Next button owns the bottom-right corner.
  return <DialRoot defaultOpen={false} position="top-right" theme="system" />;
}
