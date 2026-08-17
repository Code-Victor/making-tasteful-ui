import { Badge } from "@/components/ui/badge";
import type { Film, Strand } from "@/data/programme";
import { cn } from "@/lib/utils";

const STRAND_VARIANT: Record<Strand, "secondary" | "info" | "success" | "warning"> = {
  Documentary: "info",
  Fiction: "secondary",
  Shorts: "success",
  Animation: "warning",
};

export function FilmRow({
  film,
  className,
}: {
  film: Film;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-lg bg-card px-3 py-2.5 hover:bg-accent/50",
        className,
      )}
      data-slot="film-row"
    >
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-sm">{film.title}</p>
        <p className="truncate text-muted-foreground text-xs">
          {film.director} · {film.country}
        </p>
      </div>
      <Badge size="sm" variant={STRAND_VARIANT[film.strand]}>
        {film.strand}
      </Badge>
      <span className="w-12 shrink-0 text-right text-muted-foreground text-xs tabular-nums">
        {film.minutes}m
      </span>
      <span className="w-16 shrink-0 text-right text-muted-foreground text-xs">
        {film.venue}
      </span>
    </div>
  );
}
