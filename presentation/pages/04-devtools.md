---
layout: section
transition: view-transition
---

# Practical tips

<!--
Section opener. Stub.

Scroll padding and DevTools. All four of these get demonstrated live. The
slides exist so people can photograph them, which is why this section is
deliberately denser than the rest of the deck.
-->

---

# The window is not the container

<div class="why">The panel got wider. The window never moved, so nothing keyed to it fired.</div>

````md magic-move
<<< @/snippets/container.tsx#container-before
<<< @/snippets/container.tsx#container-after
````

<!--
Demo live: /layout/container. Drag the handle before saying anything. The
agent panel grows, the page beside it shrinks, and the four cards keep
insisting they are four cards until there is nothing left of them but a
letter and a digit.

Say where this came from, because it is not hypothetical. Blueprint has a
resizable agent chat panel, 300 to 600 pixels, and the page beside it is the
one that pays for every pixel. The first version of that page was breakpointed
against the viewport, and the viewport is 1440 the entire time. Every rule
fires. None of them are true.

The mistake is not the numbers. md and lg are fine numbers. The mistake is
asking the window a question only the panel knows the answer to.

[click] Two changes. A wrapper that says "measure me", and breakpoints that
name it. Same grid, same counts, same file.

Worth being explicit that this is not a rewrite. It is the same component with
the prefix moved, which is why it is cheap to try on a page you already have.

Then drag it again on the after pane and let the room watch four go to two go
to one. Collapse the panel with the button and it goes back to four.
-->

---

# Same rule, one better question

<div class="why">Nothing about the rule changes except what it is asking.</div>

````md magic-move
<<< @/snippets/container.css#container-css-before
<<< @/snippets/container.css#container-css-after
````

<div class="aside">No library, no ResizeObserver, no JavaScript at all. Baseline in every browser since 2023.</div>

<!--
This is the raw primitive, for anyone not on Tailwind. Same demo, one level
further in: the strip decided how many cards fit across, and this decides what
fits inside one card.

Read the before out loud as a question. "Is the window at least 1024 wide?"
Yes. It was yes before I dragged anything and it is yes after. The rule is
answering honestly, I just asked the wrong thing.

[click] "Is the card at least 256 wide?" That one changes while I drag,
because the card is what is changing.

Land the alternative I did not build, because that is the real cost. Without
this, the answer is a ResizeObserver, a width in state, and a re-render per
frame. I have written that. It works and it is a hundred lines of JavaScript
doing a job the browser will do in three lines of CSS.

The nesting is the part people miss. Two containers here, the strip and the
card, and neither of them knows the viewport exists.
-->

---
clicks: 3
---

# Three things that bite

<v-clicks>

- `inline-size`, not `size`. Both axes means it can no longer measure itself.
- Name your containers. Unnamed, the nearest ancestor answers.
- Nothing can query itself. Style a child, never the container.

</v-clicks>

<!--
Photograph slide. Keep it quick, all three are one sentence each.

[click] size gives you height queries and takes away the element's ability to
size itself from its own children. You have to hand it a height. Inline only
is the right answer almost every time.

[click] An unnamed container is claimed by the nearest ancestor with a
container-type, which is fine until someone adds one above you. Naming it
costs one word.

[click] The last one is the one that gets everybody. You cannot set the
container's own grid from its own query. The query is answered by the box, so
the box cannot be what reacts to it. Style something inside it.
-->

<style>
.why {
  margin-top: 0.75rem;
  margin-bottom: 1.25rem;
  opacity: 0.62;
  font-size: 0.92em;
}

/* A pointer to a resource, not an argument. Quiet, but readable enough from
   the back of a room to be photographed. */
.aside {
  margin-top: 1.25rem;
  opacity: 0.62;
  font-size: 0.85em;
}
</style>
