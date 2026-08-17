"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

export const FILTERS = ["All", "Food", "Transport", "Airtime"] as const;

export type Filter = (typeof FILTERS)[number];

export function FilterRow({
  value,
  onValueChange,
  className,
}: {
  value: Filter;
  onValueChange: (value: Filter) => void;
  className?: string;
}) {
  return (
    <ToggleGroup
      aria-label="Filter transactions by category"
      className={cn("px-3", className)}
      onValueChange={(next) => {
        // Base UI clears the array when you press the active item. A filter
        // row should never end up with nothing selected.
        const selected = next[0] as Filter | undefined;
        if (selected) onValueChange(selected);
      }}
      value={[value]}
      variant="outline"
    >
      {FILTERS.map((filter) => (
        <ToggleGroupItem key={filter} size="sm" value={filter}>
          {filter}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
