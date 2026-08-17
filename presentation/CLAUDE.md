# Building Tasteful UI in the Age of AI and the Future of UI

Constraints for this deck. Read this before touching any slide.

## Voice

- No em dashes anywhere, in slides or in notes. Use periods or commas.
- Sentence case for headings. Never Title Case.
- Slide text is a headline, not a paragraph. If a slide has more than about
  15 words of body copy, it belongs in presenter notes instead.
- Presenter notes go in every slide, in `<!-- -->` as the last block.

## Visual direction

- This is a talk about taste, so the deck itself is evidence. Generic reads as
  hypocrisy.
- Do NOT use any of these AI-default looks:
  - warm cream background with a high-contrast serif and a terracotta accent
  - near-black with a single acid green or vermilion accent
  - broadsheet layout with hairline rules and zero border radius

  If you find yourself reaching for one, pick something else and say why.
- Propose a token system first: 4 to 6 named hex values, a display face, a body
  face, and a mono face for code. Show the plan before writing any CSS.
- Spend boldness in exactly one place. Everything else stays quiet.
- Max 3 type sizes per slide.

## Animation libraries

Two, on purpose, and the split is by job rather than by taste.

- **GSAP** for choreography. `/motion/stagger` builds the hero on a timeline,
  because a timeline is read top to bottom in the order the thing happens, and
  that is the order the timing strip under the demo draws. SplitText gets the
  headline as lines. Both ship in the free package as of 3.13.
- **Motion** (`motion/react`) for the list at `/motion/stagger-cap`, where the
  argument is a delay function and a cap rather than a running order.
- **CSS** for anything a state already covers. The press on `/motion/clicking`
  is `:active` and a transition, and reaching for a library there is a tell.

If the icon-fatigue slide gets used to argue against carrying two animation
libraries, that slide is about paying for a dependency you barely use. Both of
these are load bearing. Say which job each one has and the point survives.

"What I actually use" in the motion section names both, and the closing credits
list both. That slide used to say "everything in this demo is built on"
motion.dev, which stopped being true the moment the hero moved to GSAP, three
slides after the room had watched a `gsap.timeline()` go by. Any future change
to which library does which job has to update those two slides in the same
commit or the deck starts contradicting its own code.

## Motion

- Every animation in this deck must obey the rules the deck is teaching.
  Under 300ms. ease-out for enter and exit. No scale(0) origins.
- Default slide transition is `slide-left`. Section openers use
  `transition: view-transition` with `comark: true` so the section title morphs
  across.
- Use `v-click` for reveals. Use `v-motion` for anything that needs to travel.
- `clickAnimation: up` is the deck default preset.
- Never stack more than 4 clicks on one slide.

## Code slides

- All code comes from `<<< @/snippets/...#region` imports. Never hand-type code
  into a slide.
- Use ````md magic-move (four backticks) for before and after code
  progressions.
- Line highlighting via `{1|2-4|*}` on the fence. Every standalone fence gets a
  multi-step walk, never a single dump: the room includes beginners who cannot
  assemble an argument out of a screen of code on their own. One `[click]` in
  the notes per `|`, and the total per slide stays inside the 4 click cap.
  Magic-move pairs are exempt, because the animated diff is already the focus
  mechanism.
- Line numbers in a highlight expression count from the first line **inside**
  the region. Slidev strips the `#region` and `#endregion` markers, so line 1
  is whatever follows the opening marker.
- Still un-walked, and only one of them for a reason: `check-stroke-draw` sits
  inside a `v-click="2"` wrapper on "The swap needs a bridge", and highlight
  steps registered inside a click-gated element are the same class of problem
  as the `v-motion` gotcha below. Test before adding one.

## Attribution

- Several motion principles come from Emil Kowalski's animations.dev course.
  Use his framing of the principle, never his examples. Every example must be
  original and drawn from my own work.
- The credit lives on the closing slide, `pages/06-generated-ui.md`, which is
  the last slide in the deck. It used to be a standalone statement slide inside
  the motion section. It moved so it sits under the thank you and stays on
  screen through Q and A. If a slide anywhere in the deck starts leaning on his
  framing, that closing slide is the thing that has to be updated.

## How this repo is wired

Operational notes, so the constraints above are actually enforceable.

**The demo app is the only source of truth for code.**
`/demo/src/patterns/*.tsx` is real, running code. `/presentation/snippets/` is a
generated mirror of it. Never hand-edit `snippets/`. Edit the pattern in
`/demo`, and `npm run sync:snippets` (which `predev`, `prebuild` and `preexport`
run for you) copies it across byte for byte, so `#region` markers and line
numbers stay aligned with what runs.

**Two files are mirrored from outside `patterns/`.** `src/app/icon.svg` and
`src/app/opengraph-image.tsx` are shipped artifacts that Next's file
conventions pin to `app/` by name, and the details section has to quote the
real ones. They are listed by hand in `ARTIFACTS` at the top of
`scripts/sync-snippets.mjs`. Adding a third is a decision, not a glob.

`icon.svg` is the one snippet with no `#region` in it. Slidev matches regions
on `//` comments and XML has none, so that slide imports the whole file and
leans on line highlighting instead. Keep the file short enough to project.

**Region markers must be line-anchored.** Slidev matches
`^\s*//\s*#?region\b`, so a JSX comment like `{/* #region name */}` will never
resolve. Regions wrap whole component functions in the pattern files. A region
is what fits on a slide: 12 lines maximum.

**Region names follow the route**, with a `-before` and `-after` pair each:
`stagger`, `layout-anim`, `press-scale`, `tabular-balance`, `scroll-padding`,
`measure`, `pairing`, `empty-state`, `skeleton`, `dont-list`, `og`,
`icon-sets`, `hit-target`.

The hero adds two beyond its `-before` / `-after` pair, because the timing is
worth two slides on its own: `hero-timeline` is the GSAP running order, and
`hero-rise` is the tween values one block arrives with. `hero-mark` is the
circle. There is no `hero-reveal` any more; that region belonged to the Motion
version and its slide now imports `hero-rise`.

`hit-target` exists twice on purpose, as `dont-hit-target-*` in `donts.css` and
as `hit-target-*` in `hit-target.css`. They are the same six lines of CSS
applied to two different specimens: a chip in the six-don'ts list, and a real
28px icon button in `/motion/hit-target`. The 44px slide imports the
`hit-target.css` pair, so the slide and the demo it now cues are the same code.
The `donts.css` pair stays because the chip on `/motion/dont` still uses it.

The 44px slide is the one don't with a demo of its own, and that is the
argument for it: the other five are wrong on screen and this one is only wrong
under a finger. Its notes describe the Debug overlay, so they have to track it.
Dashed box is drawn, orange box is reachable and labelled, a ring is where the
press aimed and a dot is where it landed.

Two regions in the details section are single rather than paired, because they
have no before worth showing: `og-card` is the poster's canvas, and `og-route`
is the six lines that hand it to satori.

A pattern may add a third region when one idea deserves its own slide.
`stagger-cap` is the first: the capping function on its own, 5 lines.
`skeleton-list` is the second: the row count and the day heading, which is a
separate argument from the row's metrics.

**One route may carry two region pairs.** `/craft/states` is the case:
`states.tsx` holds `skeleton-*` and `empty-state-*` both, because loading and
empty are one screen in the demo and two slides in the deck. The region names
still track the idea rather than the route, which is what keeps them readable
on a slide.

**File layout.**

- `slides.md` carries headmatter and `src:` imports only. No content.
- `pages/01-taste.md` through `pages/06-generated-ui.md` hold every slide.
- `pages/03b-details.md` is the details section, inserted between typography
  and practical tips. The letter suffix avoids renumbering three files that
  were being edited at the time. Order lives in `slides.md`, not in the
  filenames, so renumber the run whenever it is quiet.
- `styles/index.css` is auto-loaded by Slidev. Deck motion lives there.
- `components/` holds custom Vue components.
- `global-top.vue` is the live reaction layer, a canvas particle system. A
  single instance above all slides, so marks in flight survive advancing the
  deck.
- `public/react.html` is the audience page, served at `/react.html`. Both
  Netlify and Vercel resolve real static files before the SPA catch-all, so it
  does not need a redirect rule.

**Gotcha.** `v-motion` and `v-click` only cooperate on the same element. If they
are nested, the motion silently does not fire. Use `v-if="$clicks > 2"` instead
of a wrapping `v-click`.

**Gotcha.** Slidev scales slides with a CSS transform, and `ResizeObserver` does
not fire on transform changes. Anything sizing a canvas from the rendered rect
has to re-measure on its own schedule. `global-top.vue` calls `resize()` every
frame for this reason: the observer's single callback can land while the slide
still measures zero, and a zero-size backing store never recovers.

**Live reactions.** The deck build is static, so the socket lives in
`/reactions-server`, a Worker plus one Durable Object per room. The audience
POSTs, the deck holds a WebSocket and receives frames batched every 50ms. See
that folder's README for deploy and tuning.

The layer is a canvas particle system, technique borrowed from
[lochie/web-haptics](https://github.com/lochie/web-haptics) `useParticles`:
glyphs rasterised once and reused, physics per particle, elastic collisions so
marks jostle instead of overlapping. Five things matter if you touch it:

- The six emoji are allowlisted **server side**. The audience URL is public and
  unauthenticated, and whatever it accepts renders on the projected screen.
- There is **no rate limit**, on purpose. The room is a dozen people. The only
  ceiling is `MAX_ACTIVE` on the deck, which protects the frame budget, not the
  server.
- **One tap, one mark.** `PER_TAP` is 1 and stays 1. The screen shows exactly
  what the room did, so counting marks counts taps. Spawning several per tap
  looks livelier and is a lie about how many people reacted.
- The pop is `s += (1 - s) * 0.3` from `0.2`. That is an exponential approach
  with no overshoot: ~98% of full size inside 170ms. It satisfies the deck's own
  rules, an ease-out under 300ms that does not start at `scale(0)`. The
  bubbliness comes from the physics after the pop, not from a bouncy curve.
- Damping and buoyancy are tuned so marks travel ~250px up and ~100px sideways
  and then fade in place. The reference accelerates without bound, which is
  right for particles born at a fingertip and wrong for ones with a whole slide
  to cross. Retune `DRAG_Y`, `DRAG_X` and `BUOYANCY` together or they fly off.

Taps carry the emoji in the query string with no custom headers, which keeps
them CORS simple requests. Adding a JSON body or a header would reintroduce a
preflight and double the round trips between a tap and the screen.

## Figures, everywhere they appear

Tabular figures equalise the **advance of a digit**, not the **count of them**.
Any demo that claims a layout stops moving has to hold the character count
still as well, or the click visibly fails to fix anything and the section's
best slide argues against itself.

Three places carry a changing number and all three are now constrained:

- `pages/03-type.md`, the hand-written jitter. Six values, all seven characters.
  65.10px of proportional spread, 0.00px tabular, measured in Inter 500 at
  `--t-5`. The old set crossed a million and left 72.37px of jitter *after* the
  fix.
- `demo/src/app/type/page.tsx`, the count-up the type cue slide points at. It
  renders every integer between two steps, so the whole band has to stay six
  digits, not just the steps.
- `demo/src/patterns/figures.tsx`, the burst. Five digits throughout.

Re-measure both numbers when changing any of them.

## Open, do not guess

- The token system is not approved yet, so no colour or type CSS exists.
  `theme: default` is a provisional neutral substrate, not a decision.
  This is why `global-top.vue` and `public/react.html` set no colour of their
  own. The emoji carry it, and the audience page is neutral greys. Both are
  waiting on the tokens, not making a call ahead of them.
- `duration: 35min` is set, but the planned material runs 45 to 60 minutes.
- Skills content for the AI workflow section has not been supplied.
- Scope of the Paradigm material has not been decided.
