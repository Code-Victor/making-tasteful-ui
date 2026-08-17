# Slidev Build Prompts
### Building Tasteful UI in the Age of AI

Everything here assumes a repo with `/presentation` (Slidev) and `/demo` (the live app).

---

## Part 0: Three setup moves before you prompt anything

These three things change every prompt that follows. Do them first.

### 1. Install the official Slidev skill

```bash
npx skills add slidevjs/slidev
```

Slidev ships an official Agent Skill that teaches your agent the syntax, click animations, transitions, magic-move, layouts, and components. Once it is installed, your prompts stop being "here is how Slidev works" and start being "here is what I want to say." That is a large quality jump.

This is also a free moment in your talk. You are using a skill to build the slides for the section about skills. Say that out loud on stage.

### 2. Wire the MCP server

With the dev server running:

```bash
claude mcp add --transport http slidev http://localhost:3030/__mcp
```

Now the agent can inspect, edit, reorder, and navigate slides instead of guessing at file state. Worth the 20 seconds.

### 3. Write the constraints file

This is the one that actually matters, and it is the one most people skip. Create `/presentation/CLAUDE.md`. Every prompt below inherits it, so you never repeat yourself.

Prompt 0 below generates it.

---

## Part 1: The architecture decision

Your slides and your demo must not drift. If a slide shows code that no longer matches `/demo`, you will find out live, on stage.

Slidev solves this. You can import code straight from a file, and you can scope the import to a named region:

```md
<<< @/snippets/stagger.tsx#stagger-list ts {2-5}
```

So the rule is: **the demo app is the only source of truth. Slides import from it. Slides never contain hand-typed code.**

Concretely:

```
/demo
  src/patterns/stagger.tsx        <- real, running code with // #region markers
  src/patterns/layout-shift.tsx
  src/patterns/press-feedback.tsx
/presentation
  slides.md                       <- headmatter + `src:` imports only
  pages/01-taste.md
  pages/02-motion.md
  pages/03-typography.md
  pages/04-devtools.md
  pages/05-ai-workflow.md
  pages/06-generated-ui.md
  snippets/                       <- symlink or copy step from /demo/src/patterns
  styles/
  components/
```

Two more structural calls:

**Split slides by section using `src:`.** A slide that is only frontmatter with `src: ./pages/02-motion.md` pulls that file in. This is what lets you work batch by batch without a 900-line `slides.md`.

**Build ONE demo app, not fifteen examples.** A single small screen (a transaction list is the obvious one given trackdd) with a `before` / `after` toggle. Every principle in the talk gets applied to the same screen. The audience watches one thing get better for forty minutes instead of watching fifteen unrelated widgets. This is much stronger and it is less work.

---

## Prompt 0: Setup (run once)

```
I'm building a conference talk called "Building Tasteful UI in the Age of AI
and the Future of UI" as a Slidev deck in /presentation with a companion demo
app in /demo.

Do three things:

1. Read the Slidev skill you have installed. Confirm the version of Slidev in
   my package.json and flag anything in my existing setup that conflicts with
   what I describe below.

2. Set up the deck structure:
   - slides.md contains headmatter and a series of `src:` imports only
   - pages/01-taste.md through pages/06-generated-ui.md as separate files
   - snippets/ wired so I can use `<<< @/snippets/...` imports
   - styles/ for custom vclick presets and transitions
   Leave the page files as stubs with just a section-title slide each.

3. Write /presentation/CLAUDE.md with the design constraints below. Then stop
   and show it to me before touching anything else.

CONSTRAINTS TO PUT IN CLAUDE.md:

Voice
- No em dashes anywhere, in slides or notes. Use periods or commas.
- Sentence case for headings, never Title Case.
- Slide text is a headline, not a paragraph. If a slide has more than about
  15 words of body copy, it belongs in presenter notes instead.
- Presenter notes go in every slide, in `<!-- -->` at the end.

Visual direction
- This is a talk about taste, so the deck itself is evidence. Generic reads as
  hypocrisy.
- Do NOT use any of these AI-default looks: warm cream background with a
  high-contrast serif and a terracotta accent; near-black with a single acid
  green or vermilion accent; broadsheet layout with hairline rules and zero
  border radius. If you find yourself reaching for one, pick something else
  and tell me why.
- Propose a token system first: 4 to 6 named hex values, a display face, a body
  face, and a mono face for code. Show me the plan before you write CSS.
- Spend boldness in exactly one place. Everything else stays quiet.
- Max 3 type sizes per slide.

Motion
- Every animation in this deck must obey the rules the deck is teaching.
  Under 300ms. ease-out for enter and exit. No scale(0) origins.
- Default slide transition: `slide-left`. Section openers use
  `transition: view-transition` with `comark: true` so the section title
  morphs across.
- Use `v-click` for reveals, `v-motion` for anything that needs to travel.
- Use `clickAnimation: up` as the deck default preset.
- Never stack more than 4 clicks on one slide.

Code slides
- All code comes from `<<< @/snippets/...#region` imports. Never hand-type code
  into a slide.
- Use ````md magic-move (four backticks) for before/after code progressions.
- Line highlighting via {1|2-4|*} on the fence.

Attribution
- Several motion principles come from Emil Kowalski's animations.dev course.
  Use his framing of the principle, never his examples. Every example must be
  original and drawn from my own work. There is a credit slide at the end of
  the motion section.
```

---

## Part 2: The reusable batch template

Use this shape for every section. Fill the four blocks.

```
Working on /presentation/pages/[FILE].md and /demo/src/patterns/[FILE].tsx.
Read CLAUDE.md first.

SECTION: [name]
GOAL: [what the audience should be able to do afterward]

SLIDES: [numbered list of slides, each with the headline text and what
         happens on each click]

DEMO: [what to build in /demo, with the #region markers to expose]

Build the demo first so the snippet imports resolve. Then the slides.
Then run the dev server and screenshot slides [N-M] so I can see them.
Don't add slides I didn't ask for.
```

That last line matters more than it looks. Agents pad decks.

---

## Part 3: Motion section prompts

Four batches. Run them in order.

### Batch M1: Section opener and the four foundations

```
Working on /presentation/pages/02-motion.md and /demo. Read CLAUDE.md first.

SECTION: Motion
GOAL: The audience leaves able to name why an interface feels dead, and can
      fix four specific causes.

SLIDES:

1. Section opener. Headline: "Am I clicking?"
   transition: view-transition. Nothing else on the slide.

2. "No sudden movements"
   click 1: a subhead, "If it exists before and after, it should move, not blink"
   click 2: the demo iframe on the right showing a list reordering with no
            animation
   click 3: same list, animated
   Use layout: two-cols.

3. "Stagger"
   click 1: subhead "One at a time. 30 to 50ms apart."
   click 2: live demo, 8 items entering together
   click 3: same 8 items staggered
   click 4: a red warning line, "Stagger is multiplication. 30 items x 50ms
            = 1.5 seconds of nothing." Cap the stagger after 8 items.

4. "Micro interaction"
   click 1: "Is there a state between nothing happened and the result appeared?"
   click 2: a row of three buttons, dead / scale-only / scale + haptic label
   click 3: the rule, "If there isn't, you built a picture of a button."

5. "Feedback"
   Long-press-to-drag as the case study. Three clicks, one per stage:
   press registers (haptic), item lifts (scale 1.03 + shadow), now draggable.
   click 4: "Most people animate the result. Animate the acknowledgment."

DEMO: /demo/src/patterns/ with four files, each exporting a `before` and
`after` variant behind a toggle:
  - layout-shift.tsx     region: #layout-anim
  - stagger.tsx          region: #stagger-list, #stagger-cap
  - press-feedback.tsx   region: #press-scale
  - drag-handle.tsx      region: #long-press-lift

Use the real trackdd transaction row shape: merchant name, amount, date,
category chip. Not lorem ipsum, not generic cards.

Build the demo first. Then slides. Then screenshot slides 1 through 5.
```

### Batch M2: The don'ts (Emil's headers, your examples)

```
Same files. Read CLAUDE.md, especially the attribution rule.

SECTION: Motion, part 2. The don'ts.
GOAL: A checklist the audience can run against their own product tonight.

Build these as a rapid-fire sequence. Each is ONE slide, two clicks max:
click 1 shows the wrong version, click 2 shows the right one. Use magic-move
for the CSS diff where there is one.

  1. Don't animate from scale(0)          -> start at 0.9 or higher
  2. Keep animations under 300ms          -> 180ms vs 400ms, side by side
  3. ease-out for enter and exit          -> same duration, different feel
  4. ease-in-out for elements already on screen
  5. Don't animate keyboard interactions  -> arrow-key list navigation
  6. Make popovers origin aware           -> transform-origin from the trigger
  7. Fix hover flicker                    -> animate a child, not the parent
  8. 44px minimum hit target              -> ::before pseudo-element trick
  9. Disable hover on touch               -> @media (hover: hover)
 10. Use blur when nothing else works     -> 2px blur across a crossfade

CRITICAL: These principles are from Emil Kowalski's animations.dev. Use the
principle and the header. Every single example must be original and built on
the trackdd transaction UI. Do not reproduce his examples, his copy, or his
specific demo scenarios.

Then one credit slide: "These principles come from Emil Kowalski's
animations.dev. The examples are mine. The course is worth your money."

DEMO: extend /demo with a /dont route. One page, ten toggleable rows.
```

### Batch M3: The two shaky ones

```
Same files.

Two slides that need care:

1. "Fix shaky animations"
   The 1px shift from GPU/CPU handoff, fixed with will-change: transform.
   This one is hard to see from the back of a room. Build the demo at 4x scale
   with a vertical guide line so the shift is visible on a projector.
   magic-move: the CSS before and after adding will-change.

2. "Record your animations"
   The tip is: when something feels off and you can't say why, record and
   scrub. Build this as a slide with an embedded video element playing a
   recording of one of my own animations, with a scrub control I can drag
   live during the talk. Not an autoplay gif. I want to scrub it on stage.

   Use a custom Vue component in /presentation/components/ScrubPlayer.vue.
   Props: src, poster. Keyboard: left/right arrows step one frame.
```

### Batch M4: Libraries and the close

```
Same files. Two slides.

1. "What I actually use"
   motion.dev for web, Reanimated for React Native. One line each on what
   they buy you: motion.dev for the spring physics and layout animations,
   Reanimated because it runs on the UI thread instead of the JS bridge.
   Keep it to 4 clicks total. This is not a library tour.

2. Section close
   Headline: "Go as native as possible."
   Presenter note should contain my gradient-header overscroll story:
   I could have intercepted the scroll and fought it. I used
   experimental_backgroundImage and stacked flex background views instead, so
   native scroll kept doing what native scroll does. The principle is: when
   the platform feels like it's fighting you, you're holding it wrong.

   Put a before/after screen recording of that bug on the slide.
```

---

## Part 4: Prompts for the remaining sections

Shorter, since you have the template now. Fill in the same four blocks.

### Typography

```
SECTION: Typography
GOAL: The audience can fix the five things that make text look amateur.

SLIDES:
 1. Measure. 45 to 75 characters. Live demo with a draggable width control.
 2. Leading. 1.4 to 1.6 for body, close to 1.0 for display. Show the pair
    relationship: wider measure wants more leading.
 3. Type scale. Base times ratio. Show why a gentler ratio below the base
    stops small text from collapsing.
 4. Vertical rhythm. Everything a multiple of one unit. Show the same column
    on-grid and off-grid.
 5. Tabular figures. THIS ONE IS THE MONEY SLIDE for me: an animating balance
    counter in trackdd, jittering with proportional figures, then steady with
    font-variant-numeric: tabular-nums.
 6. text-wrap: balance for headings, text-wrap: pretty for body.
 7. Font pairing. Three pairs that work and why. One that doesn't and why.

DEMO: /demo/src/patterns/typography.tsx with live controls for measure,
leading, and scale ratio. Use DialKit for the controls if it fits.
```

### Scroll and DevTools

```
SECTION: Practical tips
GOAL: Two things they can do in the next five minutes.

SLIDES:
 1. scroll-behavior: smooth and scroll-padding-top. Show the anchor-jump
    problem where a sticky header eats the heading, then the one-line fix.
 2. scroll-margin on the target as the alternative, and when to prefer it.
 3. Forcing :hover and :active in Chrome DevTools. This slide is a screenshot
    walkthrough of the Styles pane :hov toggle, but I will do it LIVE, so keep
    the slide to a single labeled screenshot as a fallback.
 4. Pausing JS animations with the debugger so you can inspect a mid-flight
    frame. Also mention the Animations panel and playback rate slider.

These four are demonstrated live. The slides are only there so people can
photograph them. Keep them dense and screenshot-friendly, which is the
opposite of the rest of the deck. That is deliberate.
```

### AI workflow

```
SECTION: Giving your agent taste
GOAL: They leave knowing that taste can be encoded, not just possessed.

SLIDES:
 1. The problem. AI writes UI that looks generated. Show a real example.
 2. Skills. [I will paste my skills content here - hold this slide]
 3. DialKit. Real-time parameter tuning in the running app. Spacing, blur,
    scale, spring physics, animation timing. This is the last 20% of craft,
    the part that is hard to prompt because it is felt visually.
 4. Agentation. Leave feedback directly on the running site, agent picks it up.
 5. Visual plan skill. See what the agent intends before it writes.
 6. The synthesis slide: taste that lives only in your head does not scale.
    Taste written into a skill file ships in every session, on every machine.

Keep 3, 4, 5 to two clicks each. This section can easily bloat into a tool
review and it should not. The point is the pattern, not the products.
```

---

## Part 5: Syntax cheat sheet

For checking the agent's output without opening docs.

```md
---
theme: default
transition: slide-left
clickAnimation: up
comark: true
---
```

| Need | Syntax |
|---|---|
| Reveal on click | `<div v-click>` or `<v-click>` |
| Reveal a list | `<v-clicks>` around it, `every="2"` for pairs |
| Reveal with previous | `v-after` |
| Hide on click | `v-click.hide` |
| Absolute click position | `v-click="3"` |
| Relative click position | `v-click="'+2'"` (quotes required) |
| Show only between clicks | `v-click="[2, 4]"` |
| Animation preset | `v-click.scale`, `.fade`, `.up`, `.none` |
| Move an element | `v-motion :initial="{x:-80}" :enter="{x:0}" :click-2="{y:30}"` |
| Force click count | `clicks: 6` in frontmatter |
| Code morph | ` ````md magic-move ` (four backticks) around 2+ fences |
| Line highlight steps | ` ```ts {1\|2-4\|*} ` |
| Import code | `<<< @/snippets/file.tsx#region ts {2-5}` |
| Import a slide file | `src: ./pages/02-motion.md` in frontmatter |
| Section transition | `transition: view-transition` |
| Notes | `<!-- ... -->` as the last block in the slide |

Gotcha worth knowing: `v-motion` and `v-click` only cooperate when both are on the same element. If the agent nests them, the motion silently will not fire. The workaround is `v-if="$clicks > 2"` instead of a wrapping `v-click`.

---

## What I still need from you

1. **The skills content** for the AI workflow section. You said you'd send it.
2. **Dashboard Redirect.** Still don't know what you mean by this.
3. **How much of Paradigm you can show publicly.**
4. **Your talk length.** Right now this is 45 to 60 minutes of material. If you have 30, the don'ts batch (M2) is the first thing to cut down to a single checklist slide.
