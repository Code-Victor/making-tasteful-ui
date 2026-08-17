# Building Tasteful UI in the Age of AI

A talk about the difference between an interface somebody made and an interface
somebody shipped, and about which half of that is now transferable to an agent.

Taste is the ability to tell which version is better and say why. Both halves
are trainable, and the naming half is the one you can write down and hand to a
machine. That is the argument.

## What is in here

| | |
| --- | --- |
| `presentation/` | The deck. Slidev. |
| `demo/` | The app every before and after in the talk was recorded from. Next 16. |
| `reactions-server/` | Live audience reactions. A Worker, plus one Durable Object per room. |
| `prompts/` | Working notes from building the thing. |

## Running it

Both halves use [bun](https://bun.sh). Run them in two terminals, because the
talk moves between them.

```bash
cd demo && bun install && bun dev              # localhost:3000
cd presentation && bun install && bun dev      # localhost:3030
```

Neither needs a key or an account. The generated UI section falls back to
scripted answers with no `ANTHROPIC_API_KEY` set, and says so on screen. Copy
`demo/.env.example` if you want the real thing.

## The demos

`demo/src/lib/demos.ts` is the running order. Press `[` and `]` to walk it, `C`
to switch stages on any comparison, and look for a **Debug** or **Guides**
button on the card: several demos can draw their own measurements.

A few worth your time even without the talk:

- `/motion/stagger` builds a hero on a GSAP timeline and draws the timeline
  underneath it, so you can watch five blocks overlap rather than queue.
- `/motion/stagger-cap` is the same idea on 24 rows, in three stages. The
  middle one is the trap.
- `/motion/hit-target` offsets every press by a few pixels, the way a finger
  does, and keeps score. Two panes, pixel identical, very different hit rates.
- `/type/figures` measures its own number box live, so the case for tabular
  figures is a number rather than a claim.

## One rule worth knowing before you edit

The demo app is the only source of truth for code. `presentation/snippets/` is
a generated mirror of `demo/src/patterns/`, so **never hand-edit `snippets/`**.
Edit the pattern, and `bun run sync:snippets` copies it across byte for byte.
That is what stops a slide from drifting away from code that actually runs.

`presentation/CLAUDE.md` has the rest of the constraints.

## Credit

The six don'ts, the blur escape hatch and the rule about frequently used
elements are **Emil Kowalski's**, from [animations.dev](https://animations.dev).
The framing is his. Every example, specimen and line of code here is mine.

Full list on the closing slide.
