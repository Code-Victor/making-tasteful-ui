---
class: care
---

<div class="care-body">

<blockquote class="care-quote">
<p>People can sense <span class="lit">care</span><br>and can sense <span class="lit">carelessness</span>.</p>
<cite class="attrib">Jony Ive</cite>
</blockquote>

</div>

<!--
The hinge of the talk. Read it, then stop. Let it sit for a beat before saying
anything.

The word doing the work is sense. Not see, not notice. Nobody opens a tab and
thinks about your favicon. Nobody praises an alt attribute. They come away with
a feeling about whether anyone was home.

Everything before this slide was a mechanism I can point at: a curve, a
duration, a container query. Everything after it is something no user will ever
file a bug about, and every user registers.

Then the turn: three of them, all at the edge of the product, all cheap.
-->

---
clicks: 3
---

# Nobody asks for any of this

<v-clicks>

- The icon in the tab, in the theme they actually use
- The card that appears when they paste your link
- The icons, and whether anyone chose them

</v-clicks>

<!--
Photograph slide. Say all three quickly, because the demos are the argument.

[click] The tab strip is the only part of your product that renders inside
somebody else's interface all day.

[click] The link preview is the only part of your product that most people
will ever see. Say that plainly, it is the strongest line in the section.

[click] And the icons, which is the one people think they already did.

Worth naming the shared property before moving on: all three are cheap. None
of this is a redesign. It is an afternoon.
-->

---

# Half the room is in dark mode

<div class="why">A mark exported with its own background is a sticker on the tab strip.</div>

<!--
Demo live: /craft/favicon. Two tab strips at once, light and dark, so nobody
has to remember what the other one looked like.

Start on exported. That is the actual PNG off my design file, 192 pixels,
rounded corners, light plate baked in. In the light strip it is fine. In the
dark strip it is a white postage stamp glued to the chrome, and once you have
seen it you cannot unsee it.

Press C. One ink. Transparent now, correct mark, and I have hardcoded the
stroke to my foreground colour, which is the fix everybody ships first. It is
right in one strip and gone in the other. This is the honest middle step and I
show it because I shipped it for about a year.

Press C again. Theme aware.

Then the bit that makes it real: the row underneath is not being forced. That
is app/icon.svg asking this laptop what appearance it is set to. Flip the
system setting live and let the room watch it change.
-->

---
clicks: 1
---

# One file, two themes

<div class="why">The favicon renders outside your document. It cannot see your theme class, only the machine.</div>

<<< @/snippets/icon.svg xml {*|3-8}

<!--
Thirteen lines, and eleven of them are the mark.

Read the constraint out loud first, because it is the part people get wrong.
Everywhere else in your app, dark mode is a class on the html element. The
favicon is not in your document. The browser fetches it as an image and renders
it in its own chrome, so there is no class to read, no CSS variable to inherit,
and no cascade to sit in. It gets exactly one question: what is this machine
set to.

[click] Which is why the answer is a media query inside the file. Six lines.
Every browser that takes an SVG favicon at all supports this.

Two things worth saying about the mark itself. It is strokes rather than a
filled export, because currentColor cannot recolour a picture. And it is drawn
to survive 16 pixels, which is a different drawing from the one on the website.
My first version had a crossbar that closed up entirely at tab size.

One caveat, say it before somebody catches it: browsers cache favicons hard.
When you change this, a reload is often not enough.
-->

---
clicks: 4
---

# What to actually ship

<v-clicks>

- `icon.svg`, the one that adapts
- `favicon.ico`, for anything that will not take an SVG
- `apple-icon.png` at 180px, with no transparency
- `theme-color`, so the browser chrome stops fighting your header

</v-clicks>

<!--
Four files. This is the photograph slide of the favicon material.

[click] The SVG does the work.

[click] The ICO is the fallback and it costs nothing. In Next both of these are
file names, not configuration. Drop them in app/ and the link tags are written
for you.

[click] Apple is the one that bites. iOS composites your icon onto a solid
background, so transparency comes back black. Ship it flattened, at 180, or
your app on somebody's home screen is a dark square with a hole in it.

[click] theme-color is the cheapest of the four. One meta tag and the browser
chrome above your page stops being a colour you did not choose.

If anyone asks about the manifest, the answer is yes, and it is the same four
assets pointed at from one more file.
-->

---

# Your link is the first thing they see

<div class="why">Almost nobody decides on your site. They decide in somebody else's chat.</div>

<!--
Demo live: /craft/og.

Set it up before pressing anything. This is a chat, it is not my product, and
none of my styling applies inside it. Whatever shows up there is decided by
four meta tags and nothing else.

Before pane. Title, Create Next App. Description, generated by create next app.
Let the room read it. That is not a mistake anybody made, it is the absence of
a decision, and it is sitting in production on an enormous number of sites
right now, being pasted into group chats.

Point at what it does to the sender. They shared something they built. What
arrived was a grey box that says somebody used a template.

Press C. Same link, same app, four tags.

The last thing to point at is the size of the thing. That card is 300 pixels
wide. Everything in it has to survive that.
-->

---

# A sentence you did not write

<div class="why">Nobody chose the before. It shipped in the template and stayed.</div>

````md magic-move
<<< @/snippets/og.tsx#og-before
<<< @/snippets/og.tsx#og-after
````

<!--
These are the two objects the demo renders. The before is not a straw man, it
is what create-next-app hands you.

[click] Five things in the after and each one is there for a reason.

metadataBase is the one that actually breaks people. Open Graph URLs have to be
absolute. If you write a relative path, every crawler resolves it against
whatever host it feels like, and it works perfectly on localhost right up until
it does not work in the chat.

type and siteName are what put your product's name above the card instead of a
bare domain. locale matters if you have more than one.

And twitter card, summary_large_image. Without that line X renders the small
square variant, which crops a 1200 by 630 image into something nobody designed.
-->

---

# A poster, not a screenshot

<div class="why">A React component that never runs in a browser.</div>

<<< @/snippets/og.tsx#og-card ts {2-3|4-5|*}

<div class="aside">Satori does flexbox and a subset of CSS. No grid, no class names, no cascade.</div>

<!--
This is the part people enjoy, so take a moment on it.

The card is a component. Next hands it to satori, which rasterises it to PNG at
build time. It never touches a browser, and it renders in the demo's chat mock
too, scaled down, so the thumbnail on the previous slide cannot drift from the
file a crawler fetches. One composition, two renderers.

[click] Fixed size in pixels, because there is no viewport here. Responsive is
not a concept. The canvas is always 1200 by 630.

[click] Every display is stated. Satori has no block layout to fall back on, so
a div with two children and no display set is an error rather than a stack.
That trips up everybody once.

The temptation this slide exists to kill: do not put a screenshot of your app
in here. At 300 pixels wide your interface is grey mush. Type at 92 pixels
survives the shrink. A sidebar does not.

Font note if it comes up: satori reads ttf, otf and woff, and every font in
this app is woff2. So the card leans on scale and contrast instead of shipping
a second copy of my typeface. That is a real tradeoff, not an oversight.
-->

---

# The image carries its own words

<div class="why">Alt text next to the picture, not in a list somewhere else.</div>

<<< @/snippets/opengraph-image.tsx#og-route tsx {1|2,3|5-7|*}

<!--
Six lines, and three of them are exports.

[click] Alt text on an OG image is the detail nobody does. It is read out when
the preview lands in a screen reader, and it is the difference between hearing
your headline and hearing the word image.

Do not describe the picture. Say the sentence the picture is there to say. That
string is the headline, not a description of a card.

[click] Size and content type, stated once. This is the reason to use the file
convention rather than a URL in the metadata object: they live beside the thing
they describe, so there is exactly one place to change the image and exactly
one place to change what it says. A second list somewhere else is the one that
goes stale.

[click] And the work, all three lines of it. The card from the previous slide,
handed to satori at the size declared above it.
-->

---

# An emoji is not an icon

<div class="why">You did not choose that colour, that weight, or how it draws on their phone.</div>

<!--
Demo live: /craft/icon-sets. Start on the emoji stage.

Let the room look at it before saying anything. Five rows, one 20 pixel box
each, and the emoji will not sit in the middle of any of them. They are
different weights, they are carrying four colours nobody in this palette chose,
and the gear is a different size from the bell.

Then the part the demo cannot show, so say it. That is what they look like on
my machine. On an Android phone they are Google's drawings. On Windows they are
Microsoft's. Your interface has a set of glyphs in it that you have never seen
and cannot change.

Three more, quickly. They cannot inherit currentColor, so they will not go
quiet when the row is disabled. They cannot take a stroke, so they will never
match your type. And a screen reader reads the emoji's name, so your alerts row
announces itself as bell.

Then press C and let the relief land.
-->

---

# Same box either way

<div class="why">One size, one stroke, stated once. Swap the set and nothing else moves.</div>

````md magic-move
<<< @/snippets/icon-sets.tsx#icon-sets-before
<<< @/snippets/icon-sets.tsx#icon-sets-after
````

<!--
Short slide. The code is almost boring, which is the point.

[click] The thing to name is SIZE and STROKE being constants rather than
numbers typed into each row.

Sets disagree about defaults. Tabler and Lucide ship at stroke 2, Hugeicons at
1.5, Iconsax carries a variant axis instead. Left alone, changing your icon set
changes the weight of every row at once, and the review says the app got
heavier rather than the icons changed.

State the weight once, make every set meet it, and what is left is the
difference actually worth choosing between.
-->

---
clicks: 4
---

# Lucide is good, and it is everywhere

<v-clicks>

- It is the shadcn default, so it is every generated UI's default too
- Hugeicons, Iconsax, Tabler, Phosphor, Nucleo, Solar
- Same job, different hand. Rounder, squarer, more air, less
- Pick one and stay in it. A mixed set reads worse than a common one

</v-clicks>

<!--
Careful with the tone here. Lucide is genuinely good and I use it. This is not
a criticism of the library.

[click] It is the default in shadcn, and shadcn is what a model reaches for
when you ask it for a component. So the icons are one of the tells. If your
product and the demo somebody generated in a browser tab this morning share a
set, that is not neutral, it is a signal.

[click] Cycle the demo through these while saying the names. All free except
Nucleo, all with React packages, all one install.

[click] Land the point that they are not interchangeable. Hugeicons has more
air inside the glyph. Tabler has squarer corners and longer terminals. Iconsax
ships six variants including a filled one, which matters the moment you need a
selected state.

[click] And the rule that outranks all of it. One set. Mixing two is more
obviously wrong than picking the common one, because a bell from one hand next
to a wallet from another is a thing people feel without being able to name.
-->

---
clicks: 3
---

# How to pick one

<v-clicks>

- Does it have the forty icons you need, not the four on its homepage
- Does its stroke sit at the weight of your type, or shout over it
- Can you get the raw SVG, so you can fix the one that is wrong

</v-clicks>

<!--
Three questions, thirty seconds, then move on.

[click] Coverage is the one that hurts later. Every set looks complete on its
homepage. You find out it is missing your domain's noun in week six, and then
you are drawing one glyph in a style you did not design.

[click] Weight is the one nobody checks. A 2px stroke next to a 400 weight
text face is an icon shouting over its own label. Hold them up together before
you commit.

[click] And raw SVG access, because one icon in every set is wrong for your
product and you will want to nudge it.

Close the section here and hand back to the through line: none of these three
things took an afternoon, and all of them are the difference between an
interface somebody made and an interface somebody shipped.
-->
