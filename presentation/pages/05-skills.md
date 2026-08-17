---
clicks: 4
class: skills
---

# Agents don’t have taste

<div class="quote" v-click="1">
“Coding agents don’t quite know what great feels like.”
<span class="attrib">Emil Kowalski</span>
</div>

<!--
  The swap slot is a fixed height so the block does not jump between click 2
  and click 3. Both fences are the same six lines, so the only thing that
  moves on screen is the token. That is the deck's own "no sudden movements"
  rule applied to the deck.

  These two fences are hand-written rather than imported from @/snippets,
  which is the one place in the deck that breaks the snippet rule. The rule
  exists so slide code cannot drift from running code. This block is an
  exhibit of an agent's output, not a pattern the demo implements, so there is
  nothing for it to drift from. The nearest demo regions, dont-ease-enter-before
  and -after, are a three line override against an eight line rule with a
  `.wrong` class in the selector, so they cannot be "the same block, one token
  changed", and the class name gives the verdict away before click 3 lands.
-->

<div class="swap">

<div v-if="$clicks === 2">

```css
.toast-enter {
  animation: rise 220ms cubic-bezier(0.4, 0, 1, 1);
}
@keyframes rise {
  from { translate: 0 12px; opacity: 0; }
}
```

</div>

<div v-if="$clicks >= 3">

```css {2}
.toast-enter {
  animation: rise 220ms cubic-bezier(0, 0, 0.2, 1);
}
@keyframes rise {
  from { translate: 0 12px; opacity: 0; }
}
```

</div>

</div>

<div class="line" v-click="4">
I taught you that rule twenty minutes ago.<br>
The agent still gets it wrong.
</div>

<!--
Section opener in everything but layout. The last forty minutes were the setup
for this slide, and the room does not know that yet.

[click] Emil's line, and it is the honest version. Not "agents are bad at
this". They do not know what great feels like, which is a different claim and
a fixable one.

[click] This is real output. Nothing in it is broken. It runs, it animates, it
would pass review on most teams.

[click] One token. cubic-bezier 0.4, 0, 1, 1 to 0, 0, 0.2, 1. That is the
ease-out slide from forty minutes ago, the one I said was the single cheapest
fix in the section.

[click] Say this one flat, no complaint in the voice. Agents reach for ease-in
on enters, solid borders where a shadow belongs, a scale pulse where a verb
belongs. None of them are fatal alone. They compound, and what you ship is an
app where nothing is wrong and nothing is right either.

This is where the room realises the last forty minutes were a spec, not
nostalgia.
-->

---
clicks: 3
class: skills
---

# Everything I just taught you

<div v-click="1">

```text
| Buttons feel unresponsive       | scale(0.97) on :active      |
| Element appears from nowhere    | Start from scale(0.95)      |
| Shaky animations                | will-change: transform      |
| Hover causes flicker            | Animate child, not parent   |
| Popover scales from wrong point | transform-origin to trigger |
| Sequential tooltips feel slow   | Skip delay after first      |
| Small buttons hard to tap       | 44px minimum hit area       |
| Something still feels off       | Subtle blur under 20px      |
```

<div class="credit">Practical Tips. Emil Kowalski, animations.dev</div>

</div>

<div class="line" v-click="2">
Eight of the ten rules from the motion section.<br>
Someone already wrote them down.
</div>

<div class="line accent" v-click="3">Taste you can articulate is taste you can ship.</div>

<!--
The reveal. This is the slide the section is built around.

[click] Do not talk over this. Let them read it and let them recognise it.
Count to eight in my head if I have to. Every row on that table is a slide I
just gave them, in their own words, before I said any of it.

[click] Now name what they are looking at. Eight of the ten don'ts. Not
similar to, the same. I did not find this file and then write the talk. I
wrote the talk and then found the file, and that is worse and more useful.

Say the second half slowly. Someone already wrote them down. Which means the
knowledge was never the scarce thing.

[click] The payoff, and it is the whole reason the taste section came first.
A feeling cannot be installed. A named rule can. This version loads in one
second and applies itself to every project I open for the rest of my life.

Credit is on the slide, so I do not have to spend a sentence on it. Say his
name once out loud anyway, because attribution you can hear is worth more than
attribution you can photograph.
-->

---
clicks: 4
class: skills
---

# Teaching an agent to notice

<div v-click="1">

```text
better-ui             better-typography    better-colors
better-accessibility  better-layout        better-writing
better-interface
```

<div class="credit">Jakub Krehel, interfaces.dev</div>

</div>

<div class="line" v-click="2">That’s the table of contents of this talk.</div>

<div class="pull" v-click="3">
“Replay motion at 10% speed and walk every state.<br>
What feels off at 10% speed is what’s subtly wrong at full speed.”
<span class="attrib">better-ui</span>
</div>

<div class="line" v-click="4">Its review output includes a field called <code>rejected candidates</code>.</div>

<!--
[click] Seven files. Read the names down the list and stop.

[click] Then say it. That is the table of contents of this talk, written by
someone I have never met. Typography, colour, layout, accessibility, writing.
I did not order them the same way and it does not matter.

I came into this assuming only half of taste was transferable. You can write
down the naming. You cannot write down the noticing, because noticing is the
part that took years.

[click] This is someone doing exactly that, and it is the line that changed my
mind. Read it off the slide, both halves.

It does not give the agent a rule. It gives it a method for finding what is
wrong. Slow down and look. That is what I have been telling this room to do
for forty minutes, and it is sitting in a markdown file in a public repo.

The record-your-animations slide earlier in this deck is the same instruction
in my own words. I had no idea.

[click] And this is the part I did not expect. Its review output has a field
called rejected candidates. The agent reports what it considered and chose
against.

That is taste as a decision you can audit, not a result you accept. Every
design review I have ever been in wanted that field and never had it.
-->

---
clicks: 3
class: skills
---

# People are shipping their taste

<div v-click="1">

<div class="repo"><code>pbakaus/impeccable</code></div>

<div class="verbs">polish. critique. bolder. delight. distill. quieter.</div>

</div>

<div v-click="2">

```text
anthropics/skills    vercel-labs/agent-skills    expo/skills
coss ui              transitions.dev             Slidev
agentation.com
```

</div>

<div class="pull" v-click="3">
“Use web-design-guidelines for correctness.<br>
Use the impeccable skills for taste.”
<span class="attrib">skills.sh</span>
</div>

<!--
Keep this fast. It is a survey, not a shopping list, and the moment I start
describing individual repos I have lost it.

[click] Bakaus's are not rules, they are operators. Point one at a design and
it pushes in a direction. Make it quieter. Distill it. Be bolder.

Say two of the six out loud and let the room hear that they are verbs. That is
why they are set differently on the slide. Nobody names a package "quieter".

[click] Do not read this list. Just let it sit there for three seconds. The
point is the length of it, not the entries. Anthropic, Vercel, Expo, and the
component library and the animation site and the tool this deck is built in.
It is not a trend, it is infrastructure.

[click] This is from the registry's own documentation. Correctness and taste,
named as two separate things, by the thing that hosts them both.

I did not have to make that argument. It is already load-bearing.
-->

---
clicks: 3
class: skills
---

<div v-click="1">

```text {4}
references/
  animations.md
  controls.md
  gradients.md           CSS gradients via experimental_backgroundImage
  icons.md
  visual-effects.md
```

<div class="credit">expo/skills</div>

</div>

<div class="line" v-click="2">I spent a day on that.</div>

<div class="line accent" v-click="3">Now it’s a line in a file that 58,700 people have installed.</div>

<!--
No heading on this one on purpose. The file listing is the slide, and a
heading would tell them what to feel about it before they have looked.

Callback to the gradient header story from the end of the motion section. Do
not re-tell it, just re-point at it. The overscroll tore, I stacked flex
background views with experimental_backgroundImage instead of fighting the
scroll, and I was pleased with myself for a week.

[click] Give them a second to find the highlighted line themselves.

[click] I spent a day on that. Working out that the answer was to let native
scroll keep doing what native scroll does.

[click] Now it is one line in an official Expo skill, and anyone's agent knows
it without ever having had the bug.

There are two ways to feel about that and I will give them both. My knowledge
got commoditised. Or the floor came up for everybody, including me, and I get
to spend that day on something harder.

I pick the second. It stung for about an hour first, and saying that out loud
is what makes the second half believable.

Check the install number before the talk. It is a live figure and a stale one
is the kind of thing someone in the third row will correct me on.
-->

---
clicks: 4
class: skills
---

# What a skill can’t do

<div class="line" v-click="1">A skill can only contain what you already know.</div>

<div class="quote" v-click="2">
“The more creative part of the job is still up to you.”
<span class="attrib">Emil Kowalski</span>
</div>

<div class="line" v-click="3">It doesn’t give you taste. It makes your taste portable.</div>

<div v-click="4">

<p class="named-mid">Notice, then name.</p>

<div class="line">A skill is the naming, written down.</div>

</div>

<!--
The limit, said plainly, so the last four slides do not sound like an advert.

[click] You cannot write a skill for something you have not noticed. That is
not a caveat, it is the whole shape of the thing. A skill is downstream of
someone's years.

[click] Emil's own line, and I want it in his voice rather than mine, because
otherwise it reads as me protecting my job.

Every rule in that file exists because he built interfaces at Vercel and
Linear until the wrong ones started to hurt. The file is the residue. The
years are the thing.

[click] Say this one slowly and stop after it. It does not give you taste. It
makes your taste portable.

[click] Same words, same treatment, as the taste section forty minutes ago.
The room will feel the loop close without being able to say why, which is the
correct way for a callback to work.

Order does not change. Notice, then name. What changed is that the naming now
scales past me.

Then straight into the closing section. Do not summarise this one, the
callback is the summary.
-->
