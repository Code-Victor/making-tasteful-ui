"use client";

import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Droplets,
  Sun,
  Wind,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { type Sky, skyFor } from "@/lib/weather";
import { cn } from "@/lib/utils";
import { Enter } from "./shell";

export type WeatherDayData = {
  day?: string;
  code?: number;
  condition?: string;
  high?: number;
  low?: number;
};

export type WeatherData = {
  place?: string;
  country?: string;
  tempC?: number;
  feelsLike?: number;
  condition?: string;
  code?: number;
  humidity?: number;
  windKph?: number;
  high?: number;
  low?: number;
  hourly?: number[];
  days?: WeatherDayData[];
  live?: boolean;
};

const ICONS: Record<Sky, LucideIcon> = {
  clear: Sun,
  cloud: Cloud,
  fog: CloudFog,
  rain: CloudRain,
  snow: CloudSnow,
  storm: CloudLightning,
};

/**
 * A tint, not a picture.
 *
 * The card has to say "rain" from the back of the room before anyone reads
 * the word. It also has to sit next to a film card without turning the page
 * into a weather app, so the colour is carried at 10% and the card keeps the
 * same border and radius as everything else.
 */
const TINT: Record<Sky, string> = {
  clear: "from-warning/14",
  cloud: "from-muted-foreground/12",
  fog: "from-muted-foreground/10",
  rain: "from-info/14",
  snow: "from-info/10",
  storm: "from-chart-4/16",
};

function WeatherIcon({ code, className }: { code?: number; className?: string }) {
  const Icon = ICONS[skyFor(code ?? 3)];
  return <Icon aria-hidden className={className} />;
}

/** Degrees are always tabular. A temperature that shifts as it updates is a bug you can see. */
function Deg({ value, className }: { value?: number; className?: string }) {
  if (typeof value !== "number") return null;
  return (
    <span className={cn("tabular-nums", className)}>
      {Math.round(value)}
      <span className="text-muted-foreground">°</span>
    </span>
  );
}

export function WeatherNow({ report }: { report?: WeatherData }) {
  if (typeof report?.tempC !== "number") return <WeatherNowSkeleton />;
  const sky = skyFor(report.code ?? 3);

  return (
    <Enter>
      <article
        className={cn(
          "relative min-w-0 overflow-hidden rounded-xl border bg-card bg-gradient-to-br to-transparent p-4",
          TINT[sky],
        )}
      >
        <div className="flex min-w-0 items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="truncate font-heading font-medium text-base">
              {report.place}
            </h3>
            {report.country ? (
              <p className="truncate text-muted-foreground text-xs">
                {report.country}
              </p>
            ) : null}
          </div>
          <WeatherIcon className="size-8 shrink-0 text-foreground/70" code={report.code} />
        </div>

        <div className="mt-3 flex items-end gap-3">
          {/* Optical, not metric: the degree sign hangs right of the digits, so
              the number is nudged left by its own tracking to sit flush with
              the label under it. */}
          <Deg className="-ml-0.5 font-heading font-medium text-5xl leading-none" value={report.tempC} />
          <div className="pb-1 min-w-0">
            <p className="truncate font-medium text-sm">{report.condition}</p>
            <p className="truncate text-muted-foreground text-xs tabular-nums">
              H {Math.round(report.high ?? 0)}° · L {Math.round(report.low ?? 0)}°
            </p>
          </div>
        </div>

        <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 border-t pt-3 text-xs">
          <Fact icon={Droplets} label="Humidity" value={`${report.humidity ?? 0}%`} />
          <Fact icon={Wind} label="Wind" value={`${report.windKph ?? 0} km/h`} />
          {typeof report.feelsLike === "number" ? (
            <Fact label="Feels like" value={`${Math.round(report.feelsLike)}°`} />
          ) : null}
        </dl>

        {report.live === false ? (
          // Honesty over polish. If the network went, the card says so rather
          // than presenting last week's Kigali as today's anywhere.
          <p className="mt-2 text-[11px] text-muted-foreground">
            Offline sample. Not a live reading.
          </p>
        ) : null}
      </article>
    </Enter>
  );
}

function Fact({
  icon: Icon,
  label,
  value,
}: {
  icon?: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-1.5">
      {Icon ? <Icon aria-hidden className="size-3.5 text-muted-foreground" /> : null}
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium tabular-nums">{value}</dd>
    </div>
  );
}

export function WeatherNowSkeleton() {
  return (
    <div className="min-w-0 rounded-xl border bg-card p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-1 flex-col gap-1.5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-16" />
        </div>
        <Skeleton className="size-8 rounded-md" />
      </div>
      <div className="mt-3 flex items-end gap-3">
        <Skeleton className="h-12 w-20" />
        <div className="flex flex-1 flex-col gap-1.5 pb-1">
          <Skeleton className="h-3.5 w-20" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <div className="mt-4 flex gap-5 border-t pt-3">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}

/**
 * The week.
 *
 * The bar is the whole point of this component. Seven pairs of numbers is a
 * table you have to read; seven bars laid on one shared scale is a shape you
 * can see. Each bar is positioned inside the week's own min and max, so a flat
 * week looks flat and a cold snap looks like a cold snap.
 */
export function WeatherWeek({ days }: { days?: WeatherDayData[] }) {
  const rows = days?.filter((d) => typeof d?.high === "number") ?? [];
  if (rows.length === 0) return <WeatherWeekSkeleton />;

  const lows = rows.map((d) => d.low ?? d.high ?? 0);
  const highs = rows.map((d) => d.high ?? 0);
  const floor = Math.min(...lows);
  const ceiling = Math.max(...highs);
  // Guard the degenerate case: a week with one temperature all through would
  // divide by zero and every bar would be NaN wide.
  const spread = Math.max(ceiling - floor, 1);

  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-xl border bg-card p-2">
      {rows.map((day, i) => {
        const low = day.low ?? day.high ?? 0;
        const high = day.high ?? 0;
        return (
          <Enter delay={Math.min(i, 6) * 0.03} key={`${day.day}-${i}`}>
            <div className="flex items-center gap-3 rounded-lg px-2 py-1.5">
              <span className="w-9 shrink-0 text-muted-foreground text-xs">
                {day.day}
              </span>
              <WeatherIcon
                className="size-4 shrink-0 text-muted-foreground"
                code={day.code}
              />
              <Deg className="w-8 shrink-0 text-right text-muted-foreground text-xs" value={low} />
              <div className="h-1.5 min-w-0 flex-1 rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-info to-warning"
                  style={{
                    marginInlineStart: `${((low - floor) / spread) * 100}%`,
                    width: `${Math.max(((high - low) / spread) * 100, 6)}%`,
                  }}
                />
              </div>
              <Deg className="w-8 shrink-0 text-right font-medium text-xs" value={high} />
            </div>
          </Enter>
        );
      })}
    </div>
  );
}

export function WeatherWeekSkeleton() {
  return (
    <div className="flex flex-col gap-1 rounded-xl border bg-card p-2">
      {Array.from({ length: 5 }, (_, i) => (
        <div className="flex items-center gap-3 px-2 py-1.5" key={i}>
          <Skeleton className="h-3 w-9" />
          <Skeleton className="size-4 rounded-sm" />
          <Skeleton className="h-3 w-8" />
          <Skeleton className="h-1.5 flex-1 rounded-full" />
          <Skeleton className="h-3 w-8" />
        </div>
      ))}
    </div>
  );
}

/**
 * Twenty four readings in the width of a card. No axes, no grid, no tooltip:
 * a sparkline answers "which way is it going" and anything else on it is
 * answering a question nobody asked of a chart this size.
 */
export function WeatherHours({
  temps,
  label,
}: {
  temps?: number[];
  label?: string;
}) {
  const values = temps?.filter((t) => typeof t === "number") ?? [];
  if (values.length < 2) {
    return <Skeleton className="h-20 w-full rounded-xl" />;
  }

  const floor = Math.min(...values);
  const ceiling = Math.max(...values);
  const spread = Math.max(ceiling - floor, 1);
  const step = 100 / (values.length - 1);

  const points = values.map((value, i) => ({
    x: i * step,
    // SVG y grows downward, so the warmest reading has to land nearest zero.
    y: 30 - ((value - floor) / spread) * 26 - 2,
  }));

  const line = points.map((p) => `${p.x},${p.y}`).join(" ");
  const area = `0,30 ${line} 100,30`;

  return (
    <Enter>
      <div className="min-w-0 rounded-xl border bg-card p-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="truncate font-medium text-muted-foreground text-xs uppercase tracking-wide">
            {label ?? "Next 24 hours"}
          </p>
          <p className="shrink-0 text-muted-foreground text-xs tabular-nums">
            {Math.round(floor)}° to {Math.round(ceiling)}°
          </p>
        </div>
        <svg
          aria-hidden
          className="mt-3 h-16 w-full overflow-visible"
          preserveAspectRatio="none"
          viewBox="0 0 100 30"
        >
          <polygon className="fill-info/12" points={area} />
          <polyline
            className="stroke-info"
            fill="none"
            points={line}
            strokeLinecap="round"
            strokeLinejoin="round"
            // vector-effect keeps the stroke 1.5px after the non uniform scale
            // that preserveAspectRatio="none" applies. Without it the line is
            // squashed thin and the chart looks unfinished.
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </Enter>
  );
}
