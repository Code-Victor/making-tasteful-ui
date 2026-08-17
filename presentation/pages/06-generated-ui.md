---
layout: section
transition: view-transition
---

# The future of UI

<!--
Section opener. Stub. Closing section.

Scope not decided yet. Open question in the prompt file: how much of Paradigm
can be shown publicly.
-->

---
layout: statement
class: credits
---

# Thank you

<div class="credit-lead">

The don'ts, the blur tip and the frequently-used-elements rule are
**Emil Kowalski's**, from animations.dev. Framing his. Examples mine.

</div>

<div class="repo">
<span class="repo-label">This deck, every demo, and the code behind both</span>
<span class="repo-url">github.com/Code-Victor/making-tasteful-ui</span>
</div>

<div class="credit-list">

- Haptics on the web. haptics.lochie.me
- CSS spring generator. kvin.me/css-springs
- coss ui, on Base UI. Every before in this talk, out of the box
- motion.dev and GSAP on the web. Reanimated on native
- Slidev, and slidevjs/rough-notation for the circle
- The reaction layer borrows lochie/web-haptics

</div>

<!--
Last slide. Leave it up for the whole Q and A, because it is the one people
photograph.

Say the Emil line out loud rather than letting it sit there. The ten don'ts
became six in this deck, but every one of the six is his framing, and so is
the blur escape hatch and the rule about frequently used elements. The
examples, the specimens and the code are all mine, built on the demo app.

The course is worth your money. I am not affiliated with it. I paid for it and
it changed how I ship.

Then point at the repo line and say what is in it, because "slides are on
GitHub" is a much smaller offer than the truth. The deck is in there, and so is
the app every single before and after in this talk was recorded from. Anybody
can clone it, run both, and press the buttons I pressed.

Say it once and leave it up. This slide stays on screen through Q and A, which
means the URL does too, which is the whole reason it goes here rather than on a
slide they have already scrolled past.

The rest of the list is the stuff people ask about in the hallway afterwards,
so it may as well be on the screen instead of in my mouth.

If GSAP comes up, the useful fact is that the whole plugin set went free with
3.13, SplitText included. It used to be the paid one, and a lot of people still
think it is.

Then thank them properly and stop talking.
-->

<style>
/* The statement layout centres its slot, so both blocks need auto margins or
   a max-width leaves them sitting left with their text centred inside. */
.credits .credit-lead {
  margin: 2.5rem auto 0;
  max-width: 46ch;
  font-size: 1.2rem;
  line-height: 1.55;
}

/* The takeaway, and the only thing on this slide somebody has to be able to
   type in afterwards. It sits under the attribution rather than over it, and
   above the resource list rather than under it: credit first, then the thing
   the room actually wants, then the quiet tail.

   Two existing sizes, so the slide still holds to three. The label borrows the
   list's 0.95rem and the URL borrows the lead's 1.2rem. What separates them is
   face and opacity, not a fourth step on the scale. */
.credits .repo {
  margin: 2.25rem auto 0;
  max-width: 52ch;
}

.credits .repo-label {
  display: block;
  opacity: 0.62;
  font-size: 0.95rem;
}

/* Mono at full opacity, because this one is an address rather than prose and
   it has to survive being photographed from the back row. */
.credits .repo-url {
  display: block;
  margin-top: 0.4rem;
  font-family: var(--face-mono);
  font-size: 1.2rem;
  letter-spacing: -0.01em;
}

/* The quiet step. Photographable from the back of a room, and never in
   competition with the two lines above it. */
.credits .credit-list {
  margin: 2.25rem auto 0;
  max-width: 52ch;
  opacity: 0.62;
  font-size: 0.95rem;
  line-height: 2;
}

.credits .credit-list ul {
  list-style: none;
  padding: 0;
}
</style>
