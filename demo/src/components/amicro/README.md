# amicro

Three components from [amicro.vercel.app](https://amicro.vercel.app), by Syed
Subhan. MIT. Shown at `/motion/icons` next to the lucide-animated set, as the
second half of the "here is what a library gives you" screen.

## Why they are copied in rather than installed

The site documents a CLI:

    npx @subhanhq/amicro@latest init
    npx @subhanhq/amicro@latest add subscribe

`@subhanhq/amicro@1.0.1` on npm has no `bin` field. The published tarball is
the website's own Vite build, `dist/index.html` plus assets, so `npx ... add`
resolves to a package with nothing to execute. The site's real distribution
mechanism is the "Copy interaction code" button on each card, which is what
these three came from. Re-check the package before the talk in case a CLI has
since shipped.

## What was changed on the way in

Recorded here rather than left silent, because the talk's whole argument is
that the defaults are worth reading.

1. **`framer-motion` to `motion/react`.** Same API, and the rest of this app
   is already on `motion`.
2. **Theme.** The originals hardcode `text-white`, `bg-white/[0.04]` and
   `border-white/5`, which assume a dark surface. This demo is light, so they
   read against the app's own tokens instead. The red on Delete and the orange
   on Subscribe are kept: those carry meaning rather than theme.
3. **Timing.** Delete ran at 400ms. The springs elsewhere were
   `stiffness: 600, damping: 25`, which is `zeta` around 0.5 and settles near
   320ms, and Subscribe's badge was `damping: 15` with a 100ms delay, which
   settles past 600ms. All of them are now stated as `visualDuration` and
   `bounce` and all of them land inside the deck's 300ms budget.
4. **`initial={{ scale: 0 }}`** on Subscribe's notification dot. That is the
   first of the ten don'ts in this talk: nothing arrives from nothing, it just
   spends the whole duration becoming recognisable. It starts at 0.6 here.

Point 4 is the useful one on stage. It is not a criticism of the library, it
is the same call every one of us makes on a Tuesday, sitting in a shipped
component that somebody thought about carefully.
