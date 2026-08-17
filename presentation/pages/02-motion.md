---
layout: section
transition: view-transition
---

# Am I clicking?

<!--
Section opener. Ask it, then wait. Someone always laughs, because everyone has
shipped a button that made them ask exactly this.

The whole section answers one question: why does an interface feel dead, and
what are the four specific causes I can fix tonight.
-->

---

# Am I clicking?

<div class="why">An interface that never answers you is indistinguishable from a broken one.</div>

````md magic-move
<<< @/snippets/clicking.css#clicking-css-press
<<< @/snippets/clicking.css#clicking-css-shadow
````

<div class="aside">On mobile, go further and add haptics. haptics.lochie.me</div>

<!--
Demo live: /motion/clicking. Stand there and press it. Ask the room out loud
whether I am clicking. Let the silence run longer than is comfortable.

Then open the console. The count has been climbing the whole time. The button
was working perfectly and nobody could tell, which is the entire section in
one gesture.

Be honest that I stripped this one back. Every other before in this talk is
coss out of the box, and coss already ships press feedback. This is a plain
button element, which is what you get if you never think about states.

Note what is on the slide: no library. A press is a state the browser already
tracks. :active plus a transition is the whole fix, and reaching for a
JavaScript animation library here would be a tell.

0.97, not 0.9. At 0.9 it reads as the button running away from the finger.

[click] Plus the shadow. It sat on the surface, now it is pressed into it.
That is coss's own shape, a soft drop at rest that collapses on press.

Then the haptics line, which is the one people forget. Everything so far is
something you look at. A haptic is something you feel, and once you have felt
a good one a visual-only press reads thin.

Point them at haptics.lochie.me and leave the URL up long enough to be
photographed.

Be straight about the platform reality rather than promising parity. On the
web this is navigator.vibrate, which in practice means Android. iOS Safari
ignores it, so on iOS you are reaching for a native shell. That is the same
honesty as the press ladder slide later.
-->

---

# When it is worth a library

<div class="why">CSS has no spring. You can sample one, but you cannot simulate one.</div>

<<< @/snippets/clicking.tsx#clicking-spring ts {2|5,6|3,4|*}

<div class="aside">CSS approximates it with a generated linear() curve. Sampled, not simulated. kvin.me/css-springs</div>

<!--
Fourth stage of the same demo. Press it next to the CSS one and the difference
is the release: it overshoots slightly and settles, rather than easing back.

[click] One word, and it is the whole reason there is a library on this slide.
A spring is solved every frame. Everything else in this deck is a curve, which
is a shape decided before the animation starts.

[click] These two are the ones I actually reason about. How long it should look
like it takes, and how much it should overshoot on the way.

[click] And this is what I am not writing. stiffness, damping and mass describe
exactly the same curve without describing the decision, and I have never once
reached for them and known what I was asking for.

Now the honest part, and do not skip it. CSS can get very close. Generators
like kvin.me/css-springs sample a real spring and emit the result as a
linear() curve with dozens of stops. Visually it can be indistinguishable.

What it cannot do is carry velocity. A linear() curve is a fixed shape decided
before the animation starts, so interrupt it and it restarts. A real solver
continues from wherever it currently is at whatever speed it was already
going. Press twice quickly and you can see the difference.

So the line for me is not "CSS is worse." It is: CSS until the thing I want
stops being expressible, then a library. Interruption is where it stops.

This is also the setup for the libraries slide later. Do not spend it twice.
-->

---

# No sudden movements

<div class="why">A jump makes me find my place again. A move keeps it for me.</div>

````md magic-move
<<< @/snippets/layout.tsx#layout-anim-before
<<< @/snippets/layout.tsx#layout-anim-after
````

<div class="mt-4">

<<< @/snippets/layout.tsx#layout-curves ts {2|3|4|*}

</div>

<!--
Demo live: /motion/layout, a festival programme filtered by strand. Filter on
the before pane first, where nothing moves at all, including the control.

The before is not incompetent. It is what you get when nobody thought about
it, and that is the honest comparison to make.

[click] Two things land here. The layout prop, which measures where each row
was and where it is now and carries it. And popLayout, which is the one that
actually fixes the feel. Without it an exiting row keeps its space while it
fades, so nothing below moves until the fade finishes. That lag is exactly
what made my first attempt feel wrong, and I could not name it until I looked.

Then the curves. I had one spring doing all three jobs, which is why it read
as mush. Three jobs, so three curves, and read them one at a time.

[click] A row sliding to a new position. It was at rest and it will be at rest
again, so both ends settle. That is ease-in-out, and it is the only one of the
three that gets it.

[click] A row arriving. ease-out, because it comes in fast and settles, which
is what a thing arriving actually does.

[click] A row leaving, and the number is the point rather than the curve. 140
against 220. Nobody wants to wait for something to go.

The segmented control is coss out of the box. That sliding indicator is
theirs, in CSS, already 200ms ease-in-out. I did not build it, I just stopped
fighting it.

The runtimes drop only when a row genuinely arrives. A row that survives the
filter keeps its number still, because re-animating something that did not
change is noise.
-->

---
clicks: 1
---

# Stagger

<div class="why">30 to 50ms apart. Below 30 nobody sees it, above 50 it becomes a queue.</div>

<v-click>

<div class="warn">Stagger is multiplication. 30 items at 50ms is 1.5 seconds of nothing.</div>

</v-click>

<!--
Demo live: /motion/stagger-cap, a departures board. Twenty four rows, which is
exactly what makes the cap matter.

The number is the useful part, so it is on the slide rather than only in my
mouth.

Three stages on C, and the middle one is the whole reason there are three.

Before: everything lands at once. Reads as a page load rather than a list.

Stagger: same duration per row, one delay between them, every row getting its
own. This is what people write when they first learn the technique, and at the
top of the list it is lovely. Replay it with the button on the card and watch
the bottom instead of the top.

[click] And that is the trap that makes people give up on stagger entirely.
Point at the strip: twenty four bars marching off to the right in a staircase,
settling at 1220ms. Row twenty four does not start moving until 920ms in.

Then the third stage, and let the strip do the talking. 620ms. Eight steps and
then a block where everything past the cap starts together.

The replay button is top left on the card on both animated stages, because an
entrance you can only see once is an entrance nobody at the back caught.
-->

---

# Stagger, capped

<div class="why">Math.min is the entire fix. Everything past the cap shares one delay.</div>

<<< @/snippets/stagger.tsx#stagger-cap ts {3|4|*}

<div class="mt-4">

<<< @/snippets/stagger.tsx#stagger-after tsx {6|*}

</div>

<!--
Two regions, one idea. Read the top one first and the bottom one is obvious.

[click] Three inputs and no component in sight. I built it as a standalone
function because it is the interesting part, and I wanted it extractable
rather than buried inside a map.

[click] Math.min is the entire fix, and it is the only line on this slide worth
memorising. Everything past the cap resolves to the same number.

[click] And here is where it lands. Rows nine through twenty four all get the
same delay, so they arrive together. The list still feels alive at the top and
never turns into a slideshow at the bottom.

The two numbers to have ready, because the strip prints both. Uncapped settles
at 1220ms. Capped settles at 620ms. Same duration per row, same delay between
them, half the wait, and the only difference is one Math.min.

The middle stage of that demo is the uncapped version, so I can walk it with C
rather than describing it. If the room wants to see the boundary, the cap dial
in DialKit still moves: drag it to 24 and the third stage becomes the second
one, and the staircase comes back.
-->

---

# A hero is not a list

<div class="why">It shows the order of importance. The page tells the story instead of dumping it.</div>

````md magic-move
<<< @/snippets/hero.tsx#hero-before
<<< @/snippets/hero.tsx#hero-after
````

<div class="aside">60ms, not 30 to 50. Five blocks, and the eye has further to go between them.</div>

<!--
Demo live: /motion/stagger, and this is the one to spend time on. Three
variants, walked with C.

Show the plain one first and say out loud that nothing is wrong with it,
because nothing is. It is what you ship when nobody thought about it, and the
room will not flinch at it.

Then switch. The point is not that it is prettier. The point is that the order
is now an argument. Eyebrow, headline, what it does, what it looks like. That
is the order I would say it out loud in, and now the page says it that way too.

The before gives every block the same importance, which is none of it.

[click] Two things to land in the diff. The headline is two steps, not one,
because a sentence that turns should finish turning before the next thing
moves. And the buttons ride with the pitch rather than taking a beat of their
own. I had six beats first and the last one felt like queueing.

The number on the slide is the honest complication. I just told them 30 to 50
and here I am at 60. Say why rather than hoping nobody noticed. A list is peers
landing together, so the gap only has to be visible. A hero is a sentence being
read, and between two blocks the eye has further to travel and something to
take in when it gets there.

Under 40 it stops reading as order. Over 90 the page starts feeling like it is
loading. Drag it live in DialKit and both ends are obvious.
-->

---

# The running order, in one place

<div class="why">Read it top to bottom and you have the argument. That is what a timeline is for.</div>

<<< @/snippets/hero.tsx#hero-timeline ts {7-11|8,9|10|5|*}

<div class="aside">"&lt;" is the start of the block before it. Not the end. That is where the overlap comes from.</div>

<!--
This replaced five delay numbers scattered across five components. One
function, five lines, in the order the thing actually happens.

[click] Five beats. Read them down and that is the page talking: what it is,
what it does, what it looks like. Nobody has to assemble that from delay
numbers scattered across five components, which is what this replaced.

[click] The headline is two beats, not one. A sentence that turns should finish
turning before the line under it moves. These are the two lines SplitText
reports, which is the next slide.

[click] And the pitch is one beat carrying two blocks. The buttons are part of
the pitch, not the thing after it. I had six beats first and the last one felt
like queueing. Grouping is the editorial decision here, and it is the reason
this is a timeline rather than one gsap.from with a stagger.

[click] Now the line to stop on. "<" is the start of the previous animation, so
"<0.06" begins 60ms after that one started. Change it to "+=0.06" and every
block waits for the one before to finish, which is a slideshow. The strip under
the demo shows it: the bars stop overlapping.

The circle is on this timeline too, added on the end. It is the one beat that
does want "+=", and the strip draws it sitting on its own, well clear of the
cluster.

If someone asks why not gsap.from with a stagger, the answer is that a stagger
spaces things evenly and this hero does not want that. The pitch and the
buttons share a beat on purpose. Grouping is editorial, and a timeline is where
editorial decisions get written down.
-->

---

# Blur is what makes it depth

<div class="why">Opacity alone reads flat. Blur is what says the block came from somewhere.</div>

<<< @/snippets/hero.tsx#hero-rise ts {7,8|9|5,6|*}

<div class="aside">GSAP zeroes nothing for you. Drop the travel and the blur together, in one place.</div>

<!--
[click] The pair that does the work. `from` reads as the state the block
starts in, so this is: out of focus and transparent, cleared into focus and
opaque inside the same 300ms.

8px. Same instinct as the 2px on the blur crossfade slide, scaled to the job:
this one is an entrance rather than a swap, so it can afford more, but at 20
it stops being depth and starts being an effect.

[click] Ten pixels, and that is a settle rather than a slide. At forty it reads
as the block flying in from off screen, which is a much louder claim than this
page is making. Drag it in DialKit and the ceiling is obvious.

[click] And the timing. Under 300ms, ease-out, which is the rule from four
slides ago still holding. power2.out is GSAP's name for it.

The aside is the gotcha and it cost me an afternoon. Motion's
reducedMotion="user" zeroes transforms for you, which feels like it has you
covered. filter is not a transform, so the blur keeps pulsing on a machine that
asked for less of exactly that. GSAP zeroes nothing for you, which sounds worse
and is actually better: there is no half-covered case to be caught out by, and
both the travel and the blur get dropped in one place.

Check this on the presentation machine before the talk.
-->

---

# Circle the word that matters

<div class="why">Spend it once. <span v-mark.circle.orange="1">One word</span>, on the page that has to earn the click.</div>

<<< @/snippets/hero.tsx#hero-mark ts {9|10|4-7|*}

<div class="aside">slidevjs/rough-notation. Same library behind the circle on this slide.</div>

<!--
Third variant on /motion/stagger. Everything is neutral on that hero except
this, which is the "spend boldness in one place" rule with a visible price tag.

And the circle on this slide is the same library, so the deck is doing the
thing it is describing. Say that out loud, it lands.

[click] rough-notation draws it. Nothing surprising yet.

[click] This is the line. The circle is not a GSAP tween, and it goes on the
GSAP timeline anyway, because a timeline is a schedule rather than an animator.
That is the part people miss: you can put anything on it, including a library
that has never heard of GSAP.

And it is the one beat that wants "+=" rather than "<". Every block before it
overlapped, because the page is arriving. This waits, because it is
punctuation, and punctuation goes after the sentence. Point at the strip. Five
bars bunched together, a gap, then the circle sitting on its own.

The timing is the bug worth showing. rough-notation measures the word when you
call show, not when you create the annotation. Call it too early and it
measures the word mid travel, then draws a perfect circle around where the word
used to be, ten pixels up. Looks like a bug in the library. It is not. The
timeline is what fixes it, and I used to compute that delay by hand.

520ms for the draw against my own 300ms rule, and I want the question. 300ms is
the limit on a response to something I did. Nobody pressed this. It is a
drawing, and a drawing that appears instantly did not get drawn.

[click] Last one, and it is the tax on SplitText. It rebuilds the headline, and
it leaves an empty clone of any element it had to move. So a ref captured
before the split points at a node that is no longer on the page. Query for the
marked word after the split, and take the one that still has text in it.
-->

---
clicks: 3
---

# Micro interaction

<div class="why">Three buttons, identical at rest. Only one of them answers.</div>

<div class="line" v-click="1">Nothing. Acknowledged. Answered.</div>

<div class="line" v-click="2">Is there a state between “nothing happened” and “the result appeared”?</div>

<div class="line" v-click="3">If there isn’t, you built a picture of a button.</div>

<!--
Demo live: /motion/icon-response. Three bookmark buttons, identical at rest,
all pressable. The first does nothing. The second acknowledges the press and
changes no state. The third acknowledges and resolves to a filled state.

Let them press for a good few seconds before I say a word. They will find the
dead one immediately and they will not be able to say why it bothers them.
That gap between noticing and naming is the entire talk, happening live, in
the room, in about four seconds.

[click] Only now put names to it. Press C on the demo and the same three words
appear under the buttons.

[click] The question. There is a state in the middle and almost nobody builds
it.

[click] A picture of a button does not react to being touched.

Say the last line slowly.
-->

---
clicks: 3
---

# Animate the meaning

<div class="why">A scale pulse is what you write when you have not decided what the icon means.</div>

<<< @/snippets/icons.tsx#icon-bell-pivot ts {4|5,7|*}

<div class="line" v-click="3">This is the part that doesn’t come from a library.</div>

<!--
Demo live: /motion/icon-verb. Four icons doing the same generic thing, then
the same four each animating its own verb. Click either row to replay it. Run
the generic one twice before saying anything.

A scale pulse is the animation equivalent of lorem ipsum.

[click] One coordinate. A bell rings, it does not bounce, and the whole
difference is that the origin is the crown rather than the middle of the
glyph. Thirty seconds of work, and it is the difference between an icon that
moves and an icon that rings.

[click] Two arrays, not one, and this is the half people skip. The shell and
the clapper are separate groups, and the clapper is 30ms behind. A bell whose
insides move with the outside is a picture of a bell being shaken.

The motion is a verb. It should match the noun.

[click] This is my bridge to the AI section. A model will write the Motion
code faster than I can. Deciding that a bell should ring rather than bounce is
a taste judgment, and that is the part I still have to make.
-->

---
clicks: 2
---

# The swap needs a bridge

<div class="why">Without it the eye sees two objects, not one thing changing.</div>

````md magic-move
<<< @/snippets/icons.tsx#icon-swap-cut
<<< @/snippets/icons.tsx#icon-swap-blur
````

<div class="mt-4" v-click="2">

<<< @/snippets/icons.tsx#check-stroke-draw tsx

</div>

<!--
Demo live: /motion/icon-swap. Press the hard cut a few times first. Nothing
about it is slow and nothing is badly eased. It is instant, and instant is the
problem.

[click] Same two shapes, bridged with a scale and 2px of blur through the
midpoint. Press them next to each other.

The blur tip is Emil Kowalski's and it is the single most useful thing I
learned from his course. It works because it blends the two states instead of
cutting between them. Your eye stops reading them as separate objects.

[click] The checkmark is a different argument. There the shape is the
confirmation, so drawing the stroke on gives the confirmation a duration. It
feels earned instead of asserted.

When the shape is the message, draw it.
-->

---
clicks: 2
---

# The cost

<div class="why">Everything before this says animate more. This one says animate less.</div>

<div class="line" v-click="1">Now imagine this eighty times a day.</div>

<div class="line" v-click="2">Animate what happens rarely.<br>Leave what happens constantly alone.</div>

<!--
Demo live: /motion/icon-fatigue. A toolbar of six animated icons and a
counter. Hammer it. Get the counter into the twenties before saying a word.

Nothing on that toolbar is badly made. Every one of the six is the craft the
last three slides argued for.

[click] Emil's rule: be careful adding animation to frequently used elements.
A hover effect is nice. A hover effect on something you touch eighty times a
day is a tax.

[click] This is the restraint slide and the section is dishonest without it.
Animating less is the harder skill, and the only real way to know which is
which is to use your own product every day.

The library sweep is /motion/icons, and I step out of the deck for it. Seven
icons installed with the shadcn CLI, then three amicro buttons copied in, then
two bells side by side with no labels, and I ask the room which one I drew.

The thing to land there: amicro's Subscribe ships its notification dot at
scale 0, which is the first of the ten don'ts, sitting inside a component
somebody thought about carefully. That is not a dunk. It is what the rest of
this talk is for.
-->

---

# Don't animate from scale(0)

<div class="why">Nothing arrives from nothing. It spends the whole duration becoming recognisable.</div>

````md magic-move
<<< @/snippets/donts.css#dont-scale0-before
<<< @/snippets/donts.css#dont-scale0-after
````

<!--
0.9 reads as a move rather than an appearance. Anything from 0.9 up works.

[click] One number changes.

Every one of these six is live on /motion/dont. Flip the switch there and the
specimen beside it breaks in exactly the way the slide describes.
-->

---

# Keep animations under 300ms

<div class="why">Past 300ms it stops reading as a response and starts reading as a wait.</div>

````md magic-move
<<< @/snippets/donts.css#dont-duration-before
<<< @/snippets/donts.css#dont-duration-after
````

<!--
400 against 180. The threshold is lower than people expect, which is why the
number is on the slide.

[click] Same animation, half the time, and it reads as more expensive rather
than less.
-->

---

# Use ease-out for enter and exit

<div class="why">ease-in spends its first frames doing nothing, so the element looks late.</div>

````md magic-move
<<< @/snippets/donts.css#dont-ease-enter-before
<<< @/snippets/donts.css#dont-ease-enter-after
````

<!--
Same duration. Only the curve changes, and that is the point worth landing.

ease-out spends its speed immediately and then settles, which is what a thing
arriving actually does.

[click] Linear is out for the same reason. Nothing physical starts and stops
at a constant rate.
-->

---

# Use ease-in-out for things already on screen

<div class="why">It was at rest and it will be at rest. Both ends should settle.</div>

````md magic-move
<<< @/snippets/donts.css#dont-ease-move-before
<<< @/snippets/donts.css#dont-ease-move-after
````

<!--
The distinction people miss. ease-out is for arriving from nowhere.

An ease-out on an on-screen move looks like the element was shoved.

[click] Symmetric curve for a symmetric journey.
-->

---

# 44px minimum hit target

<div class="why">Keep the button small. Grow the reachable area, not the drawing.</div>

````md magic-move
<<< @/snippets/hit-target.css#hit-target-before
<<< @/snippets/hit-target.css#hit-target-after
````

<!--
Demo live: /motion/hit-target, and it is the one don't with a demo of its own,
because it is the only one of the six you cannot see. The other five are wrong
on screen. This one is wrong under your finger.

Three 28px icon buttons, and every press is offset by a few pixels before it is
hit-tested, which is the finger the mouse is not. Press along the row on the
before pane and roughly half of them do nothing. The tally counts them.

The number is Apple's guidance and it is not negotiable on touch.

The mistake is thinking it means drawing a 44px button. It does not. Small
controls are often the right visual answer, and the two panes of that demo are
pixel identical, which is the whole argument in one sentence.

[click] A pseudo element, centred, with a 44px minimum. Visually unchanged,
twice as easy to hit. Press the same row again and the tally stops missing.

Then hit Debug on the demo and press along the row again. Dashed box is what is
drawn, the orange box is what is reachable, and it is labelled 44x44 so nobody
has to take my word for it. Each press draws a ring where I aimed and a dot
where it landed, joined by a line. That line is the thing the rule is paying
for. Green landed on a button, red did not.

On the after pane the orange boxes are touching, which is what 44px centres
look like, and it is why the row is gap-4 rather than gap-3.

coss already does this at pointer-coarse, which is my example of the floor
being high now.
-->

---

# Use blur when nothing else works

<div class="why">Two things swapping in one box read as a cut. Blur makes it one thing.</div>

````md magic-move
<<< @/snippets/donts.css#dont-blur-before
<<< @/snippets/donts.css#dont-blur-after
````

<!--
The escape hatch. A plain crossfade stays sharp the whole way through, so the
eye reads two images rather than one becoming the other.

[click] 2px. Keep it small. At 8px it is an effect, and people notice effects.

Reach for this last, when duration and easing are already right and it still
feels wrong.

The framing of these six is Emil Kowalski's, from animations.dev. The credit
slide is at the very end of the deck, so do not spend it here. If the room
looks like it wants the source now, say his name and move on.
-->

---
clicks: 1
---

# The two screens nobody draws

<div class="why">Loading and empty. Every app has both, and the design file has neither.</div>

<v-click>

<div class="warn">They are also the first two screens a new user is guaranteed to see.</div>

</v-click>

<!--
Demo live: /craft/states. One screen, one fetch, and both of the states that
never make it into a mockup.

Start on the before and just press Try again. The fetch is 900ms on purpose,
because under about 200ms none of this matters and I would rather say that out
loud than pretend otherwise.

Press it four or five times. Roughly one in three comes back with nothing, so
the room gets to watch the same screen fall into all three states.

The thing to point at is the card resizing on every resolve. Spinner box, then
list, then one line of grey text, then list again. Three heights under one
header, and the header moves every time.

Say plainly that nothing in the before is incompetent. That is what you ship
when the happy path is the only state anybody drew. If I build an ugly before
the room stops believing me.

[click] The line that earns the section. Someone looking at data has already
decided to stay. The person staring at a spinner, or at an empty screen, is
the one who has not decided yet.
-->

---

# A spinner is not a placeholder

<div class="why">A spinner says wait. A skeleton says wait, and here is the shape of what for.</div>

````md magic-move
<<< @/snippets/states.tsx#skeleton-before
<<< @/snippets/states.tsx#skeleton-after
````

<div class="aside">Under about 200ms, show neither. A skeleton that flashes is worse than a blank.</div>

<!--
The before is a centred spinner in a 288px box. It is one line of code and it
is the reason the card jumps: 288px of nothing, replaced by 496px of list.

[click] The after is not prettier, it is measured. Every number in it was
copied off TransactionRow rather than eyeballed.

The part worth naming, because I got it wrong first and could not say why: the
placeholder wraps each bar in the text's line box, not the bar's own height.
h-5 is the line box of text-sm, h-4 is the line box of text-xs. The grey bars
inside are shorter than that, because ink is shorter than a line.

My first version stacked a 14px bar and a 12px bar with a 6px gap. It looked
right in isolation and it was four pixels short per row, so eight rows swapped
in and the whole list shifted by 32px. A placeholder that is nearly the right
shape is the worst of the three options, because it promises no movement and
then moves.

The aside is the rule people skip. Below about 200ms a skeleton appears and
disappears inside a blink, and a flash reads as a bug. Delay it or do nothing.
-->

---

# The placeholder has to be honest

<div class="why">Wrong count, wrong heights, and you have built the jump on purpose.</div>

<<< @/snippets/states.tsx#skeleton-list tsx {6-8|9-11|*}

<!--
Shape is only half of it. The other half is how many.

[click] The day heading gets a placeholder too, with the same paddings the
real one carries. It is easy to forget because it is not a row, and forgetting
it costs 48px at the top of the swap, which is the most visible place to lose
48px.

[click] And the count comes from PAGE_SIZE, the same constant the request
uses. Not a hardcoded three, not a lucky guess. The two cannot drift, because
there is only one number.

Three is the default everyone reaches for and it is almost always a lie. The
request asked for eight. Draw eight.

This is the layout slide again, applied to a screen instead of a list. Same
rule: a jump makes me find my place again, so do not build one.

The other thing on this screen and not on this slide: the after reserves one
box, 31rem, for all three states. A day heading plus eight rows measures
31rem, so the card never resizes between loading, empty and loaded. Show it by
retrying on the after pane and watching the header hold still.
-->

---

# Empty is not an error

<div class="why">Name what happened, say what would fill it, put the way out within reach.</div>

````md magic-move
<<< @/snippets/states.tsx#empty-state-before
<<< @/snippets/states.tsx#empty-state-after
````

<!--
Read the before out loud. "No result available." Singular result, and nobody
proofread it, which is the tell. That string is not a decision, it is a
placeholder somebody forgot to come back to, and it is in production
everywhere.

It also answers nothing. Is it broken. Is it still coming. Did my filter do
this. Should I wait.

[click] Three moves in the after, and none of them are decoration.

It says what is true and scoped. "No transactions in July", not "No data".

It says what would fill it. Anything you send or receive this month lands
here. That sentence turns an empty screen into a screen that is working
correctly, which is usually the truth.

And the way out is in the middle of the screen, under the sentence that
explains the problem. The retry in the top corner never moved. It is still
there in both panes and it was always reachable. It is just not where anybody
is looking, because their eye is on the empty middle of the card.

That is the whole point and it is worth saying slowly: the action is not new,
it is repositioned. Taste here cost me one button, not a feature.

Last thing. Empty, loading and error are three different states and they get
three different screens. The before uses one grey sentence for all of them,
which is how you end up with users retrying something that was never going to
fill.
-->

---

# Record your animations

<div class="why">At full speed the eye averages the motion. Frame by frame it cannot.</div>

<div class="aside">Or let DevTools do it. Animations panel, 10% speed. Specimens at animate.style</div>

<!--
The most useful thing in this section and it needs no slide.

When something feels off and I cannot say why, I record it and step through
it. The bad frame is almost always a curve or a handoff, and it is obvious
once it is still.

I demo this live: screen recording, then scrub it frame by frame.

Reason it works: taste is mostly noticing. Slowing something down is the
cheapest way to notice more.

Then the version nobody has to install, and this is the part to actually
demonstrate. Open DevTools, Cmd Shift P, type Animations. The panel captures
every CSS animation and transition that fires while it is open, clicking a
group scrubs it, and the playback control goes down to 10%.

The one honest caveat, and say it before somebody finds out the hard way: that
panel sees CSS animations, CSS transitions and the Web Animations API. It does
not see anything a library is driving frame by frame in JavaScript, which
includes most of what GSAP and Motion do. For those, record the screen. So the
two techniques are not alternatives, they are for two different kinds of
animation, and knowing which is which is the useful part.

Specimens: animate.style, which is the demo page for animate.css. Two hundred
CSS keyframes, pick one from the list and it replays on demand, so I can have
the panel open before I trigger anything.

Three worth having ready, because they are this section's own slides sitting
inside the most installed animation library on the web:

zoomIn starts at scale 0.3. That is the first don't, and at 10% you watch it
spend the first third of its life as a shape nobody can identify yet.

bounceIn goes 1.1, 0.9, 1.03, 0.97, 1. Five overshoots. Slow it down and count
them out loud, then say the difference: a spring overshoots once and settles.
This is a wobble, and it is what people mean when they say an animation feels
cheap.

backInUp holds scale 0.7 until 80% and then snaps to 1. At full speed it reads
as one move. At 10% there is a long dead middle and a jump at the end.

Two more things in that panel, if the room is enjoying it. The keyframes are
draggable, so I can retime the thing live rather than describing a fix. And the
easing next to any cubic-bezier in the Styles pane opens a curve editor, which
is where the ease-in versus ease-out slide becomes something they can drag.

Last one, and it closes a loop from the blur slide. Rendering panel, emulate
prefers-reduced-motion. That is how I check the thing I said I check.
-->

---
clicks: 4
---

# What I actually use

<v-clicks>

- motion.dev when a component animates itself
- GSAP when the running order is the decision
- Reanimated on React Native
- It runs on the UI thread, not across the JS bridge

</v-clicks>

<div class="aside">Two on the web, split by job. Neither one is the house style.</div>

<!--
Deliberately short. This is not a library tour and the moment it becomes one I
have lost the thread.

[click] motion.dev, and the capped list is the case for it. That argument is a
delay function and a spring, both of which belong on the row that is moving.
Spring physics I never tune by hand, and layout animations, which is the "no
sudden movements" slide made trivial.

[click] GSAP when the timing is the thing being decided rather than a prop on
the thing that moves. The hero is a running order, and a timeline is where a
running order gets written down. They watched me read one top to bottom.

Say the split out loud, because two animation libraries in one app looks like
indecision until it is named. It is by job, not by taste. And the press on the
first demo is neither of them, because a press is a state the browser already
tracks.

[click] Reanimated for React Native.

[click] The reason is architectural, not aesthetic. If the JS thread is busy
rendering a list, the animation does not care. That is the whole pitch.
-->

---
layout: section
---

# Go as native as possible

<!--
Section close. The gradient header story, told rather than slided.

I had a gradient header in a React Native app. On overscroll it tore: the
gradient stopped where the view stopped and left a hard edge against the
bounce.

I could have intercepted the scroll and fought it. Clamp the offset, listen to
the scroll position, redraw the gradient every frame. That is the version I
nearly built, and it would have been hundreds of lines fighting the platform.

Instead I used experimental_backgroundImage with stacked flex background
views, so native scroll kept doing exactly what native scroll does and the
gradient simply extended past the bounce.

The line to land: when the platform feels like it is fighting you, you are
holding it wrong.

I demo this live from the phone. It is a different runtime from everything
else in this talk and I say so, rather than letting the room assume the web
demo does it.
-->

<style>
.why {
  margin-top: 0.75rem;
  margin-bottom: 1.25rem;
  opacity: 0.62;
  font-size: 0.92em;
}

.warn {
  margin-top: 1.25rem;
  color: #b3261e;
  font-weight: 500;
}

/* A pointer to a resource, not an argument. Quiet, but readable enough from
   the back of a room to be photographed. */
.aside {
  margin-top: 1.25rem;
  opacity: 0.62;
  font-size: 0.85em;
}

/* The icon slides put their argument under the demo rather than above it, so
   the room presses first and reads second. Full weight, not .why's 0.62: on
   those four slides the line is the point, not the caption. */
.line {
  margin-top: 1.25rem;
  line-height: 1.3;
}

/* Two beats need to read as two beats. Adjacent lines get a wider gap than a
   line following the .why does. */
.line + .line {
  margin-top: 1.9rem;
}
</style>
