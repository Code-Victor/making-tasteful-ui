import { cn } from "@/lib/utils";

/*
  The mark is two paths, not a picture.

  That is the whole decision. A favicon has to survive 16 CSS pixels, a light
  tab strip and a dark one, and it has to do it from outside the document, so
  it cannot read a theme class or a CSS variable off your app. Strokes plus
  currentColor is the only form that gives you all three.

  Geometry is duplicated in src/app/icon.svg, which is the file browsers
  actually fetch. Next pins that file to app/ by convention, so it cannot live
  here, and an SVG file cannot be imported into JSX without giving up the very
  thing that makes it themeable. Two copies, one comment in each, is the
  honest version of that tradeoff. Change one and change the other.
*/
const A = "M4.2 24.6 10.4 7.4 16.6 24.4M6.9 18.9 13.9 18.5";
const F = "M21.6 24.6 21.1 8.1 28.4 7.6M21.3 16.4 27 16";

export function Monogram({
  className,
  size,
  // currentColor, so the ink is decided by whoever renders the mark. The OG
  // card overrides it, because satori has no cascade to inherit from.
  stroke = "currentColor",
}: {
  className?: string;
  size?: number;
  stroke?: string;
}) {
  return (
    <svg
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 32 32"
      width={size}
    >
      <g
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.6}
      >
        <path d={A} />
        <path d={F} />
      </g>
    </svg>
  );
}

export type Specimen = "exported" | "one-ink" | "theme-aware";

/*
  Three ways the same mark reaches a tab.

  "exported" is the actual 192px PNG off the design file, plate and all. Plain
  img rather than next/image on purpose: the point of the specimen is the
  literal asset, and an optimiser sitting in front of it would be answering a
  different question.

  "one-ink" is the fix everybody ships first. Transparent background, correct
  mark, and a hex code that only agreed with one of the two tab strips.

  "theme-aware" is the file in app/icon.svg. Here it reads the demo's own
  theme class, because these two strips are forced side by side so the room
  sees both at once. The shipped file cannot do that. It asks the operating
  system instead, which is the last line of this component and the reason the
  demo carries a live specimen underneath.
*/
function Favicon({ specimen }: { specimen: Specimen }) {
  if (specimen === "exported") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        alt=""
        className="size-6 shrink-0 rounded-[5px]"
        src="/af-exported.png"
      />
    );
  }

  return (
    <Monogram
      className={cn(
        "size-6 shrink-0",
        specimen === "one-ink"
          ? "text-[#262626]"
          : "text-neutral-800 dark:text-neutral-100",
      )}
    />
  );
}

function Tab({
  active,
  children,
  title,
}: {
  active?: boolean;
  children?: React.ReactNode;
  title: string;
}) {
  return (
    <div
      className={cn(
        "flex h-9 w-44 items-center gap-2 rounded-t-lg px-3",
        active ? "bg-background" : "text-muted-foreground",
      )}
    >
      {children ?? <span className="size-6 shrink-0 rounded-[5px] bg-border" />}
      <span className="truncate text-sm">{title}</span>
    </div>
  );
}

/**
 * Drawn at roughly 1.5x a real tab strip. Everything is scaled together, so
 * the mark is still the same fraction of the tab it would be on your machine.
 * At true size nobody past the third row can see what we are arguing about.
 */
function Chrome({
  dark,
  specimen,
}: {
  dark?: boolean;
  specimen: Specimen;
}) {
  return (
    <div className={cn("min-w-0 flex-1", dark && "dark")}>
      <div className="overflow-hidden rounded-xl border">
        <div className="flex items-end gap-1 bg-muted px-2 pt-2">
          <Tab active title="trackdd">
            <Favicon specimen={specimen} />
          </Tab>
          <Tab title="Inbox" />
        </div>
        <div className="flex items-center gap-2 border-t bg-background px-3 py-2.5">
          <span className="rounded-full bg-muted px-3 py-1 text-muted-foreground text-xs">
            trackdd.app
          </span>
        </div>
      </div>
      <p className="mt-2 text-muted-foreground text-xs">
        {dark ? "dark tab strip" : "light tab strip"}
      </p>
    </div>
  );
}

export function FaviconPane({ specimen }: { specimen: Specimen }) {
  return (
    <div className="flex flex-col gap-5 p-3">
      <div className="flex gap-4">
        <Chrome specimen={specimen} />
        <Chrome dark specimen={specimen} />
      </div>

      {/* The proof, and the only specimen here that is not being forced.
          It is the shipped file, asking the machine this is running on. */}
      <div className="flex items-center gap-3 border-t pt-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="size-6 shrink-0" src="/icon.svg" />
        <p className="text-muted-foreground text-xs">
          app/icon.svg, in your actual system theme. Change the appearance
          setting and watch this one.
        </p>
      </div>
    </div>
  );
}
