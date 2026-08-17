"use client";

import { ArrowUp, PanelRightClose, PanelRightOpen, Sparkles } from "lucide-react";
import { useState } from "react";
import { MetricCard } from "@/components/app/metric-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDuration, rundown } from "@/data/rundown";
import { conversation, metrics } from "@/data/station";
import { cn } from "@/lib/utils";

// #region container-before
export function MetricsBefore() {
  return (
    <div className="metrics-fixed">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>
    </div>
  );
}
// #endregion container-before

// #region container-after
export function MetricsAfter() {
  return (
    <div className="metrics-adaptive @container/strip">
      <div className="grid grid-cols-1 gap-3 @sm/strip:grid-cols-2 @2xl/strip:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>
    </div>
  );
}
// #endregion container-after

const MIN_WIDTH = 300;
const MAX_WIDTH = 600;
const DEFAULT_WIDTH = 380;

/** Drag past this and the panel gives up rather than becoming a sliver. */
const COLLAPSE_AT = MIN_WIDTH - 40;

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

/**
 * Skeleton of Blueprint's resizable agent panel. The real one writes the width
 * through a motion value straight to the DOM, so a drag never re-renders
 * React. This is plain state, because the point of the demo is what the width
 * does to the layout beside it, not how the number gets there.
 */
function useDragWidth() {
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  const [dragging, setDragging] = useState(false);

  const onPointerDown = ({ clientX: startX }: React.PointerEvent) => {
    const startWidth = width || MIN_WIDTH;
    setDragging(true);
    // The cursor belongs to the document during a drag. Leave it on the handle
    // and it flips back the moment the pointer outruns an 8px strip.
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    const onMove = (event: PointerEvent) => {
      const next = startWidth - (event.clientX - startX);
      setWidth(next < COLLAPSE_AT ? 0 : clamp(next, MIN_WIDTH, MAX_WIDTH));
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      setDragging(false);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp, { once: true });
  };

  return {
    dragging,
    onPointerDown,
    reset: () => setWidth(DEFAULT_WIDTH),
    toggle: () => setWidth((w) => (w === 0 ? DEFAULT_WIDTH : 0)),
    width,
  };
}

function ResizeHandle({
  dragging,
  onDoubleClick,
  onPointerDown,
}: {
  dragging: boolean;
  onDoubleClick: () => void;
  onPointerDown: (event: React.PointerEvent) => void;
}) {
  return (
    <div
      aria-label="Resize agent panel"
      aria-orientation="vertical"
      className={cn(
        "relative w-px shrink-0 cursor-col-resize touch-none bg-border transition-colors",
        // Drawn 1px, grabbable at 8. A hairline you have to aim at is the
        // fastest way to make a resize feel broken.
        "after:absolute after:inset-y-0 after:-left-1 after:w-2",
        dragging ? "bg-foreground/40" : "hover:bg-foreground/24",
      )}
      onDoubleClick={onDoubleClick}
      onPointerDown={onPointerDown}
      role="separator"
    />
  );
}

function AgentPanel({
  dragging,
  width,
}: {
  dragging: boolean;
  width: number;
}) {
  return (
    <aside
      className={cn(
        "flex shrink-0 flex-col overflow-hidden bg-muted/40",
        // Width is a layout property, so this costs a layout pass per frame.
        // It only ever runs on collapse and restore. During a drag it is off,
        // where 200ms of catching up would read as lag.
        !dragging && "transition-[width] duration-200 ease-out",
      )}
      style={{ width }}
    >
      {/* Held at the minimum so the contents slide out of view rather than
          reflowing on the way to zero. */}
      <div className="flex h-full w-full min-w-[300px] flex-col">
        <header className="flex items-center gap-2 border-b px-3 py-2.5">
          <Sparkles className="size-4 text-muted-foreground" />
          <p className="font-medium text-sm">Producer</p>
          <Badge className="ml-auto" size="sm" variant="outline">
            {width}px
          </Badge>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-3">
          {conversation.map((turn) => (
            <p
              className={cn(
                "max-w-[85%] rounded-xl px-3 py-2 text-sm",
                turn.from === "you"
                  ? "self-end bg-primary text-primary-foreground"
                  : "self-start bg-card",
              )}
              key={turn.id}
            >
              {turn.text}
            </p>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t p-3">
          <Input placeholder="Ask about the rundown" size="sm" />
          <Button aria-label="Send" size="icon-sm" variant="default">
            <ArrowUp />
          </Button>
        </div>
      </div>
    </aside>
  );
}

/** Four rows of the rundown, so the page has something under the strip. */
function SegmentList() {
  return (
    <div className="flex shrink-0 flex-col gap-1">
      {rundown.slice(0, 4).map((segment) => (
        <div
          className="flex items-center gap-3 rounded-lg border bg-card px-3 py-2"
          key={segment.id}
        >
          <p className="min-w-0 flex-1 truncate text-sm">{segment.title}</p>
          <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
            {formatDuration(segment.seconds)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function ContainerPane({ variant }: { variant: "before" | "after" }) {
  const { dragging, onPointerDown, reset, toggle, width } = useDragWidth();

  return (
    <div className="flex h-[420px] overflow-hidden rounded-xl border bg-background">
      {/* The page scrolls. Fewer columns means a taller strip, and a page that
          clips its own content at one panel width is not adaptive, it is just
          broken somewhere else. */}
      <main className="flex min-w-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
        <header className="flex shrink-0 items-center gap-3">
          <div className="min-w-0">
            <p className="truncate font-medium text-sm">Evening show</p>
            <p className="truncate text-muted-foreground text-xs">
              Tonight, 18:00
            </p>
          </div>
          <Button
            aria-label={width === 0 ? "Open agent panel" : "Close agent panel"}
            className="ml-auto"
            onClick={toggle}
            size="icon-sm"
            variant="ghost"
          >
            {width === 0 ? <PanelRightOpen /> : <PanelRightClose />}
          </Button>
        </header>

        <div className="shrink-0">
          {variant === "before" ? <MetricsBefore /> : <MetricsAfter />}
        </div>
        <SegmentList />
      </main>

      <ResizeHandle
        dragging={dragging}
        onDoubleClick={reset}
        onPointerDown={onPointerDown}
      />
      <AgentPanel dragging={dragging} width={width} />
    </div>
  );
}
