import { Badge } from "@/components/ui/badge";
import type { Departure, Status } from "@/data/departures";
import { cn } from "@/lib/utils";

type BadgeVariant = "secondary" | "success" | "info" | "warning" | "outline";

const STATUS_VARIANT: Record<Status, BadgeVariant> = {
  "On time": "secondary",
  Boarding: "success",
  "Final call": "info",
  Delayed: "warning",
  Departed: "outline",
};

export function DepartureRow({
  flight,
  className,
}: {
  flight: Departure;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-lg px-3 py-2 hover:bg-accent/50",
        // A board is a column of numbers. Tabular figures keep the flight
        // codes and times from shuffling sideways row to row.
        "tabular-nums",
        flight.status === "Departed" && "opacity-56",
        className,
      )}
      data-slot="departure-row"
    >
      <span className="w-18 shrink-0 font-mono text-muted-foreground text-xs">
        {flight.code}
      </span>
      <p className="min-w-0 flex-1 truncate font-medium text-sm">
        {flight.city}
        <span className="ml-2 font-mono font-normal text-muted-foreground text-xs">
          {flight.iata}
        </span>
      </p>
      <span className="w-12 shrink-0 text-right font-mono text-sm">
        {flight.time}
      </span>
      <span className="w-7 shrink-0 text-right text-muted-foreground text-xs">
        {flight.gate}
      </span>
      <Badge
        className="w-22 justify-center"
        size="sm"
        variant={STATUS_VARIANT[flight.status]}
      >
        {flight.status}
      </Badge>
    </div>
  );
}
