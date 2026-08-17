# /demo Bootstrap Prompts
### coss ui + DialKit + Motion, wired for the Slidev deck

---

## Read this before you run anything

### The narrative idea this unlocks

coss ui is not a look to copy. It is an installable design system from the Cal.com team, built on Base UI, distributed through the shadcn CLI. You own the source. That changes the demo from "clone a nice website" to something much better.

**Make `before` = coss ui straight out of the box. Make `after` = coss ui plus your taste.**

Out of the box, coss ui is already competent. Good shadows, accessible, sane defaults. That is the point. The floor is high now, and it is high for everyone including whoever is prompting an agent in the audience.

Then `after` shows what taste adds on top of a competent floor: the stagger, the 0.97 press, the origin-aware popover, the tabular figures, the 180ms instead of 400ms. Nothing in `after` is about making ugly things pretty. It is about making competent things feel alive.

That demo proves your entire thesis without you having to argue for it. Tools raise the floor. Taste raises the ceiling. Do not build an ugly "before." An ugly before is a strawman and the room will know.

### The lucky alignment with Emil's course

coss ui is built on Base UI. Emil's tooltip and popover tips are written against Base UI specifically: the `data-instant` attribute for skipping subsequent tooltip animations, and `var(--transform-origin)` for origin-aware popovers. Those exact techniques work natively in your demo with no adaptation. That is two slides that write themselves.

### The problem you need to know about

**The coss docs assume Next.js. You have Vite.**

Specifically: the font setup in their Get Started uses `next/font/google` and `layout.tsx`. None of that exists in Vite. The shadcn CLI does support Vite, but you will handle fonts yourself with either Fontsource or a `@font-face` block. The prompt below handles this explicitly. If you skip that instruction the agent will happily write `next/font` imports into a Vite app and you will lose twenty minutes.

Two smaller ones:
- coss ui requires **Tailwind CSS v4**. Not v3. Check before you start.
- coss ui and Base UI are both in early access. Pin your versions before the talk. Do not `update` the week of.

### Two skills to install first

```bash
npx skills add cosscom/coss      # all 53 primitives, styling conventions, particle examples
npx skills add slidevjs/slidev   # from the deck prompts
```

The coss skill is worth calling out on stage during your AI workflow section. A component library that ships an agent skill is the exact pattern you are teaching.

---

## Prompt D0: Wipe and bootstrap

This is long on purpose. Paste it whole.

```
I'm rebuilding /demo from scratch. It's currently an empty Vite app with
nothing worth keeping. This demo is the live companion to a conference talk
called "Building Tasteful UI in the Age of AI." Every principle in the talk
gets demonstrated on this one app.

Before you write anything, confirm you have the cosscom/coss skill available.
If not, tell me and stop.

=== STEP 1: CLEAR AND CONFIRM STACK ===

Delete the contents of /demo/src except the entry point. Then confirm and
report back:
- Vite version
- React version
- Whether Tailwind CSS v4 is installed. coss ui REQUIRES v4. If it's v3 or
  missing, install/upgrade v4 with the Vite plugin (@tailwindcss/vite) before
  continuing and tell me what you changed.

CRITICAL: This is a VITE app, not Next.js. The coss ui docs assume Next and
use next/font/google and layout.tsx. Do NOT write any next/font imports, do
NOT create a layout.tsx, do NOT use next/image. Fonts get handled in step 3
with Fontsource. If you find yourself writing Next-specific code, stop and
flag it.

=== STEP 2: INSTALL COSS UI ===

Initialize with the coss style preset:

  pnpm dlx shadcn@latest init @coss/style

This installs the UI primitives, the neutral color system, sidebar variables,
and base styles. Then verify these token groups exist in the global stylesheet
and report which ones are missing:
  --destructive-foreground
  --info / --info-foreground
  --success / --success-foreground
  --warning / --warning-foreground

If the CLI's Vite support puts files in unexpected places, adapt paths and
tell me exactly what you moved.

Add these components specifically (I need them for talk sections):
  button, card, badge, skeleton, empty, tooltip, popover, drawer, sheet,
  toast, number-field, scroll-area, separator, switch, tabs, spinner

=== STEP 3: FONTS (VITE WAY) ===

coss expects three CSS variables: --font-sans, --font-mono, --font-heading.
The theme aliases --font-heading to --font-sans by default.

Install via Fontsource, not next/font:
  Inter variable  -> --font-sans
  Geist Mono      -> --font-mono

Import them in main.tsx and wire the CSS variables in the global stylesheet.
Verify the variable names match exactly what coss expects. A common failure
is a starter defaulting to --font-geist-sans, which coss will not pick up.

Leave --font-heading aliased to --font-sans for now. There's a font pairing
section in the talk where I'll break that alias deliberately, so make it a
one-line change when I get there.

=== STEP 4: DIALKIT ===

  npm install dialkit motion

Wire it up:
- Import 'dialkit/styles.css'
- Mount <DialRoot /> as a SIBLING alongside {children} in the root, NOT
  wrapping it. This is the documented gotcha and it fails silently if you
  get it wrong.
- Position: 'bottom-right'
- defaultOpen: false
- theme: 'system'

Note for later: productionEnabled defaults to false, so the panel disappears
in production builds. I'm presenting from dev, so that's fine, but add a
comment in the code saying so, because I will forget.

=== STEP 5: THE APP ITSELF ===

One screen. A transaction list from my expense tracker, trackdd. Real domain,
not lorem ipsum:

  Transaction row: merchant name, amount (RWF), date, category chip, and an
  optional note. Categories: Food, Transport, Airtime, Rent, Transfer.
  Merchants should be plausibly Rwandan: MTN MoMo, Simba Supermarket,
  Bourbon Coffee, YEGO, Kigali Heights parking. Amounts in RWF with proper
  thousand separators.

  Above the list: a header with the month, a total balance figure, and a
  filter row (All / Food / Transport / Airtime).

Seed 24 transactions across three days with realistic clustering. Put the
seed data in src/data/transactions.ts so it's stable across reloads.

=== STEP 6: THE ARCHITECTURE THAT MATTERS ===

Every pattern in this app exists in two variants behind one toggle:

  BEFORE = coss ui straight out of the box. Correct, accessible, competent.
           Default transitions, default easing, no stagger, no press feedback.
           This must NOT look bad. It should look like a good developer
           shipped it without thinking about motion. That's the honest
           comparison.

  AFTER  = the same thing with taste applied.

Build a <Compare> component that renders both side by side with a labeled
divider, plus a keyboard shortcut (press C) to collapse to just one so I can
go full-screen on either during the talk.

Global state for which variant is showing goes in a tiny context, not prop
drilling, because I'll be toggling from the slide deck later.

=== STEP 7: ROUTE STRUCTURE ===

Routes named after talk sections so I can deep-link from Slidev:

  /                      the full app, after-variant only, as the opener
  /motion/layout         no sudden movements
  /motion/stagger        stagger
  /motion/press          micro interaction, the 0.97 press
  /motion/drag           long press to drag
  /motion/dont           the ten don'ts, as a scrollable list of toggles
  /type/measure          measure and leading
  /type/figures          tabular figures on the animating balance
  /type/pairing          font pairing
  /craft/empty           empty states
  /craft/skeleton        skeleton loaders
  /scroll                scroll-behavior and scroll-padding

Use a hash-free router. Every route renders inside the same app shell so the
context never resets.

=== STEP 8: REGION MARKERS FOR THE SLIDE DECK ===

My Slidev deck imports code from this repo using:
  <<< @/snippets/file.tsx#region-name

So EVERY pattern file needs VS Code region markers around the part I'll show
on a slide. Format:

  // #region stagger-list
  ...the 6-12 lines that actually matter...
  // #endregion stagger-list

Rules for regions:
- A region is what fits on a slide. 12 lines maximum. If the concept needs
  more, that's two regions.
- Region names match the route: stagger-list, press-scale, layout-anim,
  long-press-lift, tabular-balance, scroll-padding.
- Wrap ONLY the meaningful lines. No imports, no boilerplate, no closing
  braces of outer functions.
- Every before/after pair gets two regions: name-before and name-after.

=== STEP 9: DON'T ===

- Don't add animations yet. Step 5-7 ships the BEFORE variants only, plus
  empty AFTER shells. I want to build the after-variants one at a time in
  later prompts so I understand each one.
- Don't add a dark mode toggle. coss ships theming; I'll wire it if I need it.
- Don't add routing for sections I haven't listed.
- Don't install a component library other than coss ui.
- Don't write a README.

=== DELIVERABLE ===

When done, run the dev server and give me:
1. A tree of /demo/src
2. The exact contents of the global stylesheet's token block
3. Confirmation that DialRoot is a sibling, not a wrapper
4. A screenshot of / and of /motion/stagger
5. A list of anything you had to adapt because of Vite vs Next, with reasons
```

---

## Prompt D1: First DialKit-tuned pattern

Run this after D0 succeeds. It establishes the pattern you will repeat.

```
Working on /demo/src/patterns/stagger.tsx.

Build the AFTER variant of the stagger pattern, and wire DialKit so I can tune
it live on stage.

BEHAVIOR:
Transaction rows enter with a staggered fade and rise. Items after the 8th
enter together rather than continuing the stagger, so a long list never
becomes a slideshow.

DIALKIT CONFIG:
Use useDialKit with the name 'Stagger'. Expose:

  delay:      [40, 0, 200, 5]      // ms between items
  cap:        [8, 1, 24, 1]        // stagger this many, then batch the rest
  distance:   [12, 0, 60]          // px the row rises from
  spring: {
    type: 'spring',
    visualDuration: 0.3,
    bounce: 0.15,
  }
  replay: { type: 'action' }       // re-trigger the entrance

Wire onAction so 'replay' remounts the list. I need to be able to fire this
repeatedly while talking.

SHORTCUTS (I want to tune without looking at the panel):
  delay:    { key: 'd', mode: 'fine' }
  distance: { key: 'x', interaction: 'drag' }

Group nothing into folders yet. Flat is easier to read from the back of a room.

REGIONS:
  // #region stagger-after   -> the map with the computed delay, 12 lines max
  // #region stagger-cap     -> just the capping logic, 5 lines

The cap logic is the interesting part and it deserves its own slide, so keep
it extractable as a standalone function.

Then screenshot the panel open next to the list.
```

---

## Prompt D2: The DialKit spring-tuning moment

This one is for the stage, not the repo. Worth building deliberately.

```
Add a route /motion/feel that exists purely as a live tuning demo.

One transaction card, centered, large. DialKit in mode="inline" pinned to the
right side of the viewport at 320px wide, so it's part of the composition
rather than a floating bubble. I'm going to project this and tune it while
the audience watches.

Expose exactly five controls, no more, because five is what a room can follow:

  press:    [0.97, 0.9, 1]          // scale on :active
  duration: [180, 60, 600, 10]      // ms
  easing: {
    type: 'easing',
    duration: 0.18,
    ease: [0, 0, 0.2, 1],           // ease-out
  }
  shadow: {
    offsetY: [8, 0, 32],
    blur:    [16, 0, 64],
  }
  blur:     [0, 0, 8]               // the "use blur when nothing works" tip

The easing editor is the point of this slide. I want to drag the bezier
handles from ease-out to ease-in live and let the room feel the difference
without me explaining it. Make sure the card's transition actually consumes
the easing config so the change is instant.

Add a preset selector so I can jump between three named states:
  'default'  - the coss out-of-box values
  'tasteful' - what I'd actually ship
  'wrong'    - 400ms, ease-in, scale 1.0, so I can demo the bad version
Use { type: 'select', options: [...], default: 'default' }.
```

---

## Prompt D3: Base UI freebies

```
Two patterns that come nearly free because coss ui is built on Base UI.

1. /craft/tooltip
   Tooltips have an opening delay to prevent accidental activation, but once
   one is open, moving to a sibling tooltip should open instantly with no
   delay and no animation.

   Base UI exposes a data-instant attribute for exactly this. Style the
   tooltip so:
     - default: 125ms transform + opacity, scale from 0.97
     - [data-instant]: transition-duration 0ms

   Build a row of six icon buttons with tooltips so the difference is obvious
   when I sweep across them.

   Region: // #region tooltip-instant  (the CSS, not the JSX)

2. /craft/popover
   Popovers should scale in from their trigger, not from their own center.
   Base UI exposes var(--transform-origin) for this.

   Build a popover triggered from a button in the bottom-right of the
   viewport, so a center origin looks obviously wrong.

   Add a DialKit toggle 'originAware' that switches between
   transform-origin: center and transform-origin: var(--transform-origin),
   with keyboard shortcut 'o'. I want to flip it mid-sentence.

   Region: // #region popover-origin

Both of these come from Emil Kowalski's animations.dev course. The principles
are his, the implementation and examples here are mine. Don't reproduce his
demo scenarios.
```

---

## DialKit reference

Kept here so you can sanity-check what the agent writes.

**Setup**
```jsx
import { DialRoot } from 'dialkit'
import 'dialkit/styles.css'

// SIBLING, not wrapper
<>
  {children}
  <DialRoot />
</>
```

**Config shorthand**

| You write | You get |
|---|---|
| `[24, 0, 100]` | slider, default 24, range 0 to 100 |
| `[3, 1, 6, 1]` | slider with step |
| `1.18` | slider, range auto-inferred |
| `true` | on/off segmented toggle |
| `'#ff5500'` | color picker |
| `'Hello'` | text input |
| `{ type: 'select', options: [...] }` | dropdown |
| `{ type: 'spring', visualDuration, bounce }` | spring editor, time mode |
| `{ type: 'spring', stiffness, damping, mass }` | spring editor, physics mode |
| `{ type: 'easing', duration, ease: [...] }` | bezier editor with preview |
| `{ type: 'action' }` | button, fires `options.onAction` |
| `{ nested: {...} }` | folder, `_collapsed: true` to start closed |

**Shortcuts**
```js
{ shortcuts: {
    blur:          { key: 'b', mode: 'fine' },        // B + scroll
    scale:         { key: 's', interaction: 'drag' },  // S + drag
    darkMode:      { key: 'm' },                       // press to toggle
    'shadow.blur': { key: 'd', mode: 'fine' },         // dot notation for nested
}}
```
Modes: `fine` / `normal` / `coarse`. Interactions: `scroll` / `drag` / `move` / `scroll-only`.

**DialRoot props**: `position`, `defaultOpen`, `mode` (`popover` | `inline`), `theme`, `productionEnabled`.

**The three that will bite you**
1. `<DialRoot />` wrapping children instead of sitting beside them. Fails silently.
2. `productionEnabled` is false by default. Build for prod, panel vanishes.
3. Spring and easing configs are passed straight to Motion's `transition` prop. If you transform them first, the live editor stops matching what you see.

---

## Pre-flight checklist for the week of the talk

- [ ] Pin `@coss/ui`, `@base-ui/react`, `dialkit`, and `motion` to exact versions. Both coss and Base UI are pre-1.0 and shipping breaking changes.
- [ ] Commit a `demo-frozen` branch and present from it.
- [ ] Confirm the panel opens on the projector resolution, not just your laptop.
- [ ] Test every DialKit keyboard shortcut on the presentation machine. Shortcuts auto-disable when a text input is focused, and conference wifi login pages love to steal focus.
- [ ] Screenshot every route as a fallback, in case the dev server dies mid-talk.
- [ ] Verify the Slidev `<<<` snippet imports still resolve after any refactor. A renamed region breaks the slide, not the app, so the build stays green and you find out on stage.

---

## Open question

Your demo is React on Vite. Your talk has a "go as native as possible" section anchored on a React Native story (the gradient header overscroll fix). Those are two different runtimes and you cannot demo the RN one live in this app.

Two options: keep the RN section as a screen recording and be explicit that it is a different platform, or drop the native section and fold "don't fight the platform" into the motion section as a principle rather than a demo. I'd take the recording. The story is too good to cut, and a recorded before/after of a real overscroll bug is more convincing than a live demo anyway.
