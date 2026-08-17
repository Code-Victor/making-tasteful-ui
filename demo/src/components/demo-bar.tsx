"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { DEMO_SECTIONS, DEMOS, demoIndex } from "@/lib/demos";

/**
 * Solid in every state. The canvas is dotted, so anything translucent here
 * lets the dots through and the control stops reading as a control.
 *
 * Two coss defaults have to be overridden: `disabled:opacity-64`, which makes
 * the whole button see-through at the first and last demo, and the outline
 * variant's `bg-clip-padding`, which stops the fill at the padding box and
 * leaves the border ring transparent. Disabled is carried by text colour
 * instead.
 */
const CONTROL =
  "bg-clip-border! disabled:opacity-100! disabled:text-muted-foreground";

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

export function DemoBar() {
  const pathname = usePathname();
  const router = useRouter();

  const index = demoIndex(pathname);
  const prev = index > 0 ? DEMOS[index - 1] : null;
  const next =
    index >= 0 && index < DEMOS.length - 1 ? DEMOS[index + 1] : null;

  const go = useCallback(
    (href: string | null) => {
      if (href) router.push(href);
    },
    [router],
  );

  // Brackets always work. Arrows only when nothing is focused, so they cannot
  // steal the keyboard specimen on /motion/dont or a clicker mid-demo.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTyping(event.target)) return;

      const bare = document.activeElement === document.body;
      const back =
        event.key === "[" || (bare && event.key === "ArrowLeft");
      const forward =
        event.key === "]" || (bare && event.key === "ArrowRight");

      if (back) {
        event.preventDefault();
        go(prev?.href ?? null);
      } else if (forward) {
        event.preventDefault();
        go(next?.href ?? null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, prev, next]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 px-6 pb-6">
      <div className="pointer-events-auto flex-1">
        <Button
          aria-label={prev ? `Previous demo: ${prev.label}` : "Previous demo"}
          className={CONTROL}
          disabled={!prev}
          onClick={() => go(prev?.href ?? null)}
          size="lg"
          variant="outline"
        >
          <ChevronLeft />
          Previous
        </Button>
      </div>

      {/* Focus must not come back to the trigger when the popup closes.
          Base UI runs typeahead on a *closed* select, so a focused trigger
          swallows C and jumps to the first demo whose label starts with it,
          which is "Choosing an icon set" or "Container queries". It also
          parks activeElement off the body, which kills the arrow keys. */}
      <div className="pointer-events-auto shrink-0">
        <Select
          items={DEMOS.map((demo) => ({ label: demo.label, value: demo.href }))}
          onValueChange={(value) => go(value as string)}
          value={index >= 0 ? pathname : null}
        >
          <SelectTrigger className={cn("w-64", CONTROL)} size="lg">
            <SelectValue placeholder="Pick a demo" />
          </SelectTrigger>
          <SelectPopup align="center" finalFocus={false} side="top">
            {DEMO_SECTIONS.map((section) => (
              <SelectGroup key={section}>
                <SelectGroupLabel>{section}</SelectGroupLabel>
                {DEMOS.filter((demo) => demo.section === section).map(
                  (demo) => (
                    <SelectItem key={demo.href} value={demo.href}>
                      {demo.label}
                    </SelectItem>
                  ),
                )}
              </SelectGroup>
            ))}
          </SelectPopup>
        </Select>
      </div>

      <div className="pointer-events-auto flex flex-1 justify-end">
        <Button
          aria-label={next ? `Next demo: ${next.label}` : "Next demo"}
          className={CONTROL}
          disabled={!next}
          onClick={() => go(next?.href ?? null)}
          size="lg"
          variant="outline"
        >
          Next
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
