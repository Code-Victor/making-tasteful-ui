<template>
  <div class="slidev-layout question">
    <div class="question-heading">
      <slot />
    </div>
    <div class="question-below">
      <slot name="below" />
    </div>
  </div>
</template>

<style>
/*
  Used by exactly two slides: the one that asks "What is taste?" and the one
  that answers it. Its only job is to make those two headings land on the same
  pixels, so the loop closes without anyone being able to say why.

  view-transition cannot do this. Slidev connects view transitions between
  consecutive slides only, and two slides sit in between.

  So the guarantee is structural instead. Both regions are absolutely
  positioned against the slide box, which means the heading's geometry is a
  function of this file alone. Slide 4 fills the slot, slide 1 leaves it
  empty, and neither can move the heading because the heading is not in the
  same flow as the slot. Nothing here reads content.

  Every value that could differ between the two renders is stated once, here:
  position, width, size, weight, leading, tracking, and margin. Inheriting any
  of them would reintroduce the risk this layout exists to remove.
*/

.slidev-layout.question {
  position: relative;
  padding: 0;
  overflow: hidden;
}

.slidev-layout.question .question-heading {
  position: absolute;
  top: var(--q-top);
  left: var(--q-left);
  right: var(--q-left);
  margin: 0;
}

/* Stated, not inherited. See the note above. */
.slidev-layout.question .question-heading h1 {
  margin: 0;
  padding: 0;
  border: 0;
  font-family: var(--face-display);
  font-weight: 500;
  font-size: var(--t-6);
  line-height: 0.95;
  letter-spacing: -0.03em;
  color: var(--text);
  text-align: left;
  text-wrap: nowrap;
}

.slidev-layout.question .question-below {
  position: absolute;
  top: var(--q-slot-top);
  left: var(--q-left);
  right: var(--q-left);
}

/* Slide 1 is the whole deck's first impression and it is nearly empty. Make
   sure nothing the theme adds later creeps into that emptiness. */
.slidev-layout.question .question-below:empty {
  display: none;
}
</style>
