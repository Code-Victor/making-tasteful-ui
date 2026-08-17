"use client";

import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Enter } from "./shell";

export type FilmData = {
  id?: string;
  title?: string;
  year?: number;
  rating?: number;
  minutes?: number;
  certificate?: string;
  genres?: string[];
  director?: string;
  cast?: string[];
  plot?: string;
  palette?: [string, string] | string[];
};

const FALLBACK_PALETTE = ["#6b7280", "#1f2937"] as const;

/**
 * The poster.
 *
 * No image, and not as a compromise. Every poster in this demo would be a
 * remote request that can fail on conference wifi, and a card with a broken
 * image in it is worse than a card that never promised one. A two stop
 * gradient with a highlight reads as art direction rather than as a
 * placeholder, costs nothing, and cannot fail.
 *
 * Purely graphic on purpose: the title is a heading in the card body, and
 * printing it here as well would be the same word twice at two sizes.
 */
function Poster({
  palette,
  certificate,
  className,
}: {
  palette?: FilmData["palette"];
  certificate?: string;
  className?: string;
}) {
  const [from, to] = palette?.length === 2 ? palette : FALLBACK_PALETTE;
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-md",
        "after:absolute after:inset-0 after:rounded-md after:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)]",
        className,
      )}
      style={{ backgroundImage: `linear-gradient(155deg, ${from}, ${to})` }}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(120% 70% at 22% 8%, rgb(255 255 255 / 0.32), transparent 60%)",
        }}
      />
      {certificate ? (
        <span className="absolute bottom-1 left-1 rounded-sm bg-black/35 px-1 py-px font-medium text-[9px] text-white/90 leading-tight backdrop-blur-sm">
          {certificate}
        </span>
      ) : null}
    </div>
  );
}

/** "2h 46m" reads faster than "166 min" at every size that matters. */
function runtime(minutes?: number): string | null {
  if (!minutes) return null;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours ? `${hours}h ${rest}m` : `${rest}m`;
}

/**
 * Ratings are the one figure on screen that changes between cards while
 * staying the same width. Proportional digits would make every card's rating
 * sit a pixel or two off its neighbour's, which is exactly the wobble the
 * typography section is about.
 */
function Rating({ value, large }: { value?: number; large?: boolean }) {
  if (typeof value !== "number") return null;
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1 tabular-nums",
        large ? "text-lg" : "text-sm",
      )}
    >
      <Star
        aria-hidden
        className={cn(
          "translate-y-px fill-warning text-warning",
          large ? "size-4" : "size-3.5",
        )}
      />
      <span className="font-medium">{value.toFixed(1)}</span>
      <span className="text-muted-foreground text-xs">/10</span>
    </span>
  );
}

export function FilmCard({ film, note }: { film?: FilmData; note?: string }) {
  if (!film?.title) return <FilmCardSkeleton />;

  return (
    <Enter>
      <article className="flex min-w-0 gap-4 rounded-xl border bg-card p-4">
        <Poster
          certificate={film.certificate}
          className="h-[126px] w-[84px]"
          palette={film.palette}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex min-w-0 items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate font-heading font-medium text-base leading-snug">
                {film.title}
              </h3>
              <p className="truncate text-muted-foreground text-xs tabular-nums">
                {[film.year, runtime(film.minutes), film.director]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <Rating large value={film.rating} />
          </div>

          {film.genres?.length ? (
            <div className="flex flex-wrap gap-1.5">
              {film.genres.map((genre) => (
                <Badge key={genre} size="sm" variant="secondary">
                  {genre}
                </Badge>
              ))}
            </div>
          ) : null}

          {film.plot ? (
            <p className="text-pretty text-muted-foreground text-sm">
              {film.plot}
            </p>
          ) : null}

          {film.cast?.length ? (
            <p className="truncate text-muted-foreground text-xs">
              {film.cast.join(", ")}
            </p>
          ) : null}

          {note ? (
            <p className="border-t pt-2 text-foreground/80 text-xs">{note}</p>
          ) : null}
        </div>
      </article>
    </Enter>
  );
}

/**
 * The skeleton is the card with the text taken out, not a stack of grey bars
 * that happens to be about the right height. Same padding, same poster size,
 * same two column split, so the swap to real content moves nothing.
 */
export function FilmCardSkeleton() {
  return (
    <div className="flex min-w-0 gap-4 rounded-xl border bg-card p-4">
      <Skeleton className="h-[126px] w-[84px] shrink-0 rounded-md" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-2/3" />
          </div>
          <Skeleton className="h-4 w-14" />
        </div>
        <div className="flex gap-1.5">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    </div>
  );
}

export function FilmList({
  films,
  title,
}: {
  films?: FilmData[];
  title?: string;
}) {
  const rows = films?.filter((film) => film?.title) ?? [];

  return (
    <div className="flex min-w-0 flex-col gap-2 rounded-xl border bg-card p-2">
      {title ? (
        <p className="px-2 pt-1 font-medium text-muted-foreground text-xs uppercase tracking-wide">
          {title}
        </p>
      ) : null}
      {rows.length === 0
        ? // Three rows, not one. A single skeleton row followed by six real ones
          // is a jump; three is close enough to any answer this tool returns.
          Array.from({ length: 3 }, (_, i) => <FilmRowSkeleton key={i} />)
        : rows.map((film, i) => (
            <Enter
              // Capped at 6. Past that the stagger stops being a flourish and
              // starts being a queue the room has to wait in.
              delay={Math.min(i, 6) * 0.03}
              key={film.id ?? `${film.title}-${i}`}
            >
              <FilmRow film={film} />
            </Enter>
          ))}
    </div>
  );
}

function FilmRow({ film }: { film: FilmData }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-accent">
      <Poster
        className="h-14 w-10"
        certificate={film.certificate}
        palette={film.palette}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-sm">{film.title}</p>
        <p className="truncate text-muted-foreground text-xs tabular-nums">
          {[film.year, runtime(film.minutes), film.genres?.[0]]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
      <Rating value={film.rating} />
    </div>
  );
}

function FilmRowSkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-lg px-2 py-1.5">
      <Skeleton className="h-14 w-10 shrink-0 rounded-md" />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <Skeleton className="h-3.5 w-2/5" />
        <Skeleton className="h-3 w-1/3" />
      </div>
      <Skeleton className="h-3.5 w-12" />
    </div>
  );
}
