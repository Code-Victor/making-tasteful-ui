---
layout: default
class: type
---

# Watch the number

<div class="jitter">
  <div class="counter">
    <span style="--i: 0">811,110</span>
    <span style="--i: 1">847,200</span>
    <span style="--i: 2">861,114</span>
    <span style="--i: 3">890,470</span>
    <span style="--i: 4">911,118</span>
    <span style="--i: 5">964,850</span>
  </div>
  <div class="counter is-tabular" v-click="1">
    <span style="--i: 0">811,110</span>
    <span style="--i: 1">847,200</span>
    <span style="--i: 2">861,114</span>
    <span style="--i: 3">890,470</span>
    <span style="--i: 4">911,118</span>
    <span style="--i: 5">964,850</span>
  </div>
</div>

<div v-click="2">

```css {1}
font-variant-numeric: tabular-nums;
```

</div>

<div class="verdict" v-click="3">
A 1 is narrower than an 8.<br>
If the number changes, the layout moves.
</div>

<!--
Say nothing for ten seconds on click 1. Someone will spot it. The gap between
seeing it and naming it is the whole talk.

That is one balance, cycling. Nothing is wrong with the code. The digits are
just different widths, so the number breathes in and out while it counts.

[click] Same values, same loop, one declaration different. It stops moving.

[click] That is the whole fix.

[click] Proportional figures are correct in body copy. They are wrong in
anything that changes, animates, or sits in a column you scan. A balance, a
timer, a price list, a table of amounts.
-->

---
layout: default
class: type
---

# They come as a pair

<p class="reading" :class="{ 'is-narrow': $clicks === 1 || $clicks === 2, 'is-loose': $clicks >= 3 }">
A MoMo statement is not a document anyone sits down to read. It is a thing you
scan at a moto stop with one hand, looking for the line that says Simba
Supermarket, and the job of the type is to get you back to the left margin
without landing on the line you just finished.
</p>

<div class="rule" v-if="$clicks === 2">
45 to 75 characters.&nbsp;&nbsp;<code>max-width: 66ch</code>
</div>

<div class="caption" v-click="3">
Wider lines need more leading. The eye travels further back.
</div>

<!--
People learn measure and never learn that leading moves with it. Wide and tight
is the worst combination, and it is the default.

[click] Same words, capped. Nothing else changed.

[click] 45 to 75 characters. One property.

[click] Now the part nobody gets told. This is the wide version again, with the
leading opened up, and it is readable. Measure and leading are one decision
made twice.

1.4 to 1.6 for body. Near 1.0 for display, because a headline is read as a
shape, not as lines.
-->

---
layout: default
class: type
---

# Pick a ratio

<div class="scale" :class="{ 'on-scale': $clicks >= 1 }">
  <div class="row" style="--a: 13px; --s: 12.6px"><span class="spec">Caption</span><span class="tag">12.6 &middot; base &divide; 1.125&sup2;</span></div>
  <div class="row" style="--a: 14px; --s: 14.2px"><span class="spec">Label</span><span class="tag">14.2 &middot; base &divide; 1.125</span></div>
  <div class="row" style="--a: 15px; --s: 16px"><span class="spec">Body</span><span class="tag">16 &middot; base</span></div>
  <div class="row" style="--a: 22px; --s: 20px"><span class="spec">Lead</span><span class="tag">20 &middot; &times;1.25</span></div>
  <div class="row" style="--a: 24px; --s: 25px"><span class="spec">Card title</span><span class="tag">25 &middot; &times;1.25&sup2;</span></div>
  <div class="row" style="--a: 30px; --s: 31.3px"><span class="spec">Section</span><span class="tag">31.3 &middot; &times;1.25&sup3;</span></div>
  <div class="row" style="--a: 41px; --s: 39.1px"><span class="spec">Page title</span><span class="tag">39.1 &middot; &times;1.25&#8308;</span></div>
  <div class="row" style="--a: 44px; --s: 48.8px"><span class="spec">Display</span><span class="tag">48.8 &middot; &times;1.25&#8309;</span></div>
</div>

<div class="caption" v-if="$clicks === 0">Chosen individually.</div>

<div class="verdict" v-click="2">
And go gentler below the base, or your small text collapses.
</div>

<!--
Base times ratio, like musical intervals. A larger ratio reads editorial, a
tighter one reads utilitarian.

[click] Same eight roles, one number generating all of them.

[click] A 1.5 ratio downward hits 10px fast and your captions become
unreadable. The steps below the base are 1.125, not 1.25.

Tailwind ships twelve sizes. Having them is not using them.
-->

---
layout: default
class: type
---

# Two properties, zero effort

<h2 class="wrap-h" :class="{ 'is-balanced': $clicks >= 1 }">
Send money to any MTN MoMo number in Rwanda
</h2>

<p class="wrap-p" :class="{ 'is-pretty': $clicks >= 3 }" v-click="2">
Every transfer clears against the same opening balance, so a payment made on
Monday and a refund posted on Thursday resolve to one number rather than two
competing ones.
</p>

<div class="caption" v-click="4">
The heading you are reading right now is balanced.
</div>

<!--
Two of the highest ratio properties in CSS. One line each, no JavaScript.

That heading breaks badly. One word is stranded.

[click] balance. It evens the lines out and the stranded word goes.

[click] Here is a paragraph, and it ends on an orphan.

[click] pretty. Same fix, different algorithm, tuned for body copy rather than
headings.

[click] And now point at my own slide. The deck is the evidence.

balance on headings, pretty on body. That is the whole rule.
-->

---
layout: default
class: type
---

# Pairing

<div class="pairs">
  <div class="pair">
    <div class="p-h fighting-h">Money moved</div>
    <div class="p-b fighting-b">Simba Supermarket, 42,800 RWF</div>
    <div class="p-l">Inter with system sans</div>
    <div class="caption" v-if="$clicks === 0">These are fighting.</div>
  </div>
  <div class="pair" v-click="1">
    <div class="p-h contrast-h">Money moved</div>
    <div class="p-b contrast-b">Simba Supermarket, 42,800 RWF</div>
    <div class="p-l">Cabinet Grotesk 800 with Inter 400. This deck.</div>
  </div>
  <div class="pair" v-click="2">
    <div class="p-h family-h">Money moved</div>
    <div class="p-b family-b">Simba Supermarket, 42,800 RWF</div>
    <div class="p-l">Cabinet Grotesk at 800 and 500. One family.</div>
  </div>
</div>

<div class="verdict" v-click="3">
Pair on contrast, or pair on family.<br>
Never in between.
</div>

<!--
The failure is two faces different enough to notice and similar enough to look
like a mistake. The eye reads it as an error, not as a choice.

[click] Contrast. A characterful display face against a neutral body. Loud, and
it works. This is what the deck you are looking at is set in.

[click] Family. One superfamily doing both jobs. Quiet, and it works.

[click] The middle is where everything goes wrong.
-->

---
layout: default
class: type type-small
---

# Eight one-liners

| Uppercase labels look cramped     | `letter-spacing: 0.05em`        |
| --------------------------------- | ------------------------------- |
| Three dots instead of an ellipsis | Use the … character             |
| Straight quotes and apostrophes   | Curly. “ ” and ’                |
| Ranges written with a hyphen      | En dash. 2024–2026              |
| Numbers in a column don’t scan    | Right align plus tabular-nums   |
| Button label sits off-centre      | `text-box-trim: trim-both`      |
| Filename truncates before .pdf    | Truncate in the middle          |
| Underlines on non-link text       | Reserve underlines for links    |

<div class="trunc" v-click="1">
<div class="trunc-row"><span class="trunc-tag">Before</span><span class="trunc-val">Final_quarterly_report_v3_FINAL_revi…</span></div>
<div class="trunc-row"><span class="trunc-tag">After</span><span class="trunc-val">Final_quarterly…reviewed.pdf</span></div>
</div>

<div class="verdict" v-click="2">
None of these take longer than a minute.<br>
All of them separate typeset from typed.
</div>

<!--
Rapid fire. Do not explain each one, they are there to be photographed.

text-box-trim is the one worth calling out. Fonts reserve vertical space for
ascenders and descenders that a short label does not have, so a centred button
label very often is not centred. Recent Chromium only.

[click] Middle truncation is the least familiar of the eight. The end of a
filename is the part carrying the information, and the default throws it away.

[click] A minute each.
-->

---
layout: default
class: type type-cue
---

<img class="cue-shot" src="/type-demo.png" alt="" />

<div class="cue">
  <div class="cue-label">Live demo</div>
  <div class="cue-url">localhost:3000/type</div>
</div>

<!--
Switch to the demo window here.

Three things. The balance counter with the tabular toggle. Measure and leading
tuned together with DialKit, both dials moving at once so the room sees they
are one decision. And the font pair switcher on the transaction list.

Two minutes. Then back to the deck.

If the demo is dead, talk over the screenshot behind this text and nobody
knows.
-->
