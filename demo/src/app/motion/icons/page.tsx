"use client";

import { MotionConfig } from "motion/react";
import { type ReactNode, type Ref, useRef } from "react";
import MorphButton from "@/components/amicro/morph-button";
import RingButton from "@/components/amicro/ring-button";
import ShakeButton from "@/components/amicro/shake-button";
import { BellIcon } from "@/components/ui/bell";
import { BookmarkIcon } from "@/components/ui/bookmark";
import { CheckIcon } from "@/components/ui/check";
import { HeartIcon } from "@/components/ui/heart";
import { PauseIcon } from "@/components/ui/pause";
import { PlayIcon } from "@/components/ui/play";
import { SearchIcon } from "@/components/ui/search";
import { HandBell } from "@/patterns/icons";

/**
 * The libraries, on their own terms. This is the one place in the talk where
 * the answer is an install command and not a path I drew, and it is
 * deliberately a full screen rather than a slide: I step out of the deck.
 *
 * Both sets were retimed on the way in. lucide-animated ships between 400ms
 * and 1s, amicro between 280ms and past 600ms, and the deck's rule is under
 * 300ms with ease-out. The shapes and the choreography are theirs, the
 * durations are mine, and every file says so at the top.
 *
 * That is the honest version of the "here is what a library gives you"
 * moment. It gives you a great deal, and it does not give you the decision.
 */

/** Every lucide-animated icon exposes the same two methods. */
type IconHandle = {
  startAnimation: () => void;
  stopAnimation: () => void;
};

/**
 * Attaching a ref is what switches these from hover-triggered to controlled,
 * so the click below is the only thing that plays them. Stopping first and
 * starting on the next frame is what makes the second click replay instead of
 * landing on an animation that already finished.
 */
function Replay({
  label,
  render,
}: {
  label?: string;
  render: (ref: Ref<IconHandle>) => ReactNode;
}) {
  const ref = useRef<IconHandle>(null);

  const replay = () => {
    ref.current?.stopAnimation();
    requestAnimationFrame(() => ref.current?.startAnimation());
  };

  return (
    <button
      aria-label={label ? `Replay ${label}` : "Replay"}
      className="flex flex-col items-center gap-3 rounded-xl px-4 py-5 transition-colors hover:bg-foreground/6"
      onClick={replay}
      type="button"
    >
      {render(ref)}
      {label && (
        <span className="font-mono text-muted-foreground text-xs">{label}</span>
      )}
    </button>
  );
}

const SIZE = 40;

export default function Page() {
  return (
    // reducedMotion="user" covers every transform below. It does not touch
    // pathLength or opacity, which is the honest limit of the one-liner.
    <MotionConfig reducedMotion="user">
      <div className="flex flex-1 flex-col px-6 py-12">
        <header className="mb-8">
          <h1 className="font-heading font-semibold text-2xl tracking-tight">
            lucide-animated
          </h1>
          <p className="mt-1 text-muted-foreground text-sm">
            Installed with the shadcn CLI. Click any of them to replay.
          </p>
        </header>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          <Replay
            label="bell"
            render={(ref) => <BellIcon ref={ref} size={SIZE} />}
          />
          <Replay
            label="heart"
            render={(ref) => <HeartIcon ref={ref} size={SIZE} />}
          />
          <Replay
            label="search"
            render={(ref) => <SearchIcon ref={ref} size={SIZE} />}
          />
          <Replay
            label="bookmark"
            render={(ref) => <BookmarkIcon ref={ref} size={SIZE} />}
          />
          <Replay
            label="play"
            render={(ref) => <PlayIcon ref={ref} size={SIZE} />}
          />
          <Replay
            label="pause"
            render={(ref) => <PauseIcon ref={ref} size={SIZE} />}
          />
          <Replay
            label="check"
            render={(ref) => <CheckIcon ref={ref} size={SIZE} />}
          />
        </div>

        {/* Worth knowing before standing in front of it: there is no trash can
            in the set. 464 icons and not the one the previous slide used. */}
        <p className="mt-4 text-muted-foreground text-xs">
          464 icons in the set, and no trash can among them.
        </p>

        <hr className="my-10 border-border" />

        <header className="mb-6">
          <h2 className="font-heading font-semibold text-2xl tracking-tight">
            amicro
          </h2>
          <p className="mt-1 text-muted-foreground text-sm">
            Copied in, not installed. These are whole buttons rather than
            icons, and they answer to hover rather than to a click.
          </p>
        </header>

        <div className="flex flex-wrap items-center gap-3">
          <RingButton />
          <ShakeButton />
          <MorphButton />
        </div>

        {/* The one to point at. It is not a criticism of the library, it is
            the same call any of us makes on a Tuesday, sitting inside a
            component somebody thought about carefully. */}
        <p className="mt-4 text-muted-foreground text-xs">
          Subscribe shipped its notification dot at{" "}
          <code className="font-mono">initial=&#123;&#123; scale: 0 &#125;&#125;</code>
          , which is the first of the ten don&apos;ts. Corrected on the way in,
          along with three durations. See components/amicro/README.md.
        </p>

        <hr className="my-10 border-border" />

        {/* No labels, and the same wrapper on both, so nothing but the motion
            can answer the question. One of these two came from the library. */}
        <div className="flex items-center gap-6">
          <Replay render={(ref) => <HandBell ref={ref} size={56} />} />
          <Replay render={(ref) => <BellIcon ref={ref} size={56} />} />
        </div>
      </div>
    </MotionConfig>
  );
}
