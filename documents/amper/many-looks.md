---
layout: "default"
title: "Patterns, Dice and widgets with many looks (T-12988)"
section: "documents"
description: "No, and it shouldn&#x27;t. Dice today is one display with 242 layers, up to 11 levels deep. It holds three arrangements (dice, coin, both) for two sizes, each with its own copy of every die. Each die holds six outlines\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/many-looks.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/many-looks.md</code></span></div><h1>Patterns, Dice and widgets with many looks (T-12988)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-25, second pass, corrected after Idris's reading. **Nothing here is built.** Pictures: `many-looks/index.html`.

It answers Evan's message of 12-25, 1:19 AM ET (#503 c8058232029). "Read" below means read in the code. "Measured" means a
number somebody already took on an iPhone. "Counted" means worked out on the Mac from the app's own code. "Guess" means none of
these, and names the check that settles it. Nothing was measured on an iPhone for this plan.

## In short


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: In short, scrolls sideways" style="--tw:526px" markdown="1">

| Asked | Answer |
|---|---|
| 1. One widget per pattern | **Yes, fifteen**, 3D Model included. Setup shows four rows first, the rest under More |
| 2. In the Gallery | **One Patterns card that opens to all fifteen.** Get one, or Get All. Search still finds each one |
| 3. "Add Widget" and "Get" | **Only "Get".** A widget you have opens its Gallery Preview, and Open leads to your copy |
| 4. Frame rate and blinking | Three causes of extra reloads found in our own code, all ours to fix. Which one Evan sees isn't proven |
| 5. Dice | **One widget, dice or coins**, with count, faces and color, then speed. The short roll is a known fault, moved to P0 |
| 6. Many looks in Layers | **One layer that settings change.** Displays only when a widget rearranges itself. No layer deeper than level 4 |

</div>


Nothing here needs the Investors: no new identity and no money. One thing they should know: point 3 changes a choice Jeremy
asked for on 12-01.

## 1. One widget per pattern

**Pick: fifteen widgets, each one or two layers.** Today "Patterns" is one widget that holds 14 pictures, seven still and
seven moving, in one stack, and shows one of them (read: `patterns.blocks.json`). So its Setup can't offer Petals: that means
nothing to the other six.

*Left out:* one widget with all fifteen in a menu. Every number of every pattern would need a row, over the limit of 12
settings (read: `python/pywidget_builder/catalog.py:301`), and most rows would do nothing.

### The rows

Four rows show first. **More** opens the rest. These four are also the first that iOS lists under Edit Widget, which has room
for six.

1. **Drawing**, a color.
2. **Background**, a color.
3. **Frame Rate**: Still, 8, 15 or 30 a second. It takes the place of Motion. A rate that is too heavy is lowered, and the page
   says so ("How fast each can go", below).
4. **The pattern's main number**, in the table.

Under More, for all: **Speed** (one loop in 2, 5 or 10 seconds, the three lengths the loop can have) and **Line Width**.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The rows, scrolls sideways" data-n="1" style="--tw:1034px" markdown="1">

| # | Widget | Main row | Also under More | Starts as |
|---:|---|---|---|---|
| 1 | Ridges | Lines, 2 to 24 | Roughness; Another One | Colors by time of day, as Sky ridges today |
| 2 | Rose | Petals, 1 to 12 | Divider, Middle | Colors by time of day, as Day rose today |
| 3 | Solid | Faces: 4, 6, 8, 12 or 20 | Tilt, 1 to 90 degrees | 20 faces |
| 4 | Snowflake | Level, 1 to 4 | | Level 2 |
| 5 | Harmonograph | First Swing, 1 to 8 | Second Swing, Fade | 2 and 3 |
| 6 | Tiles | Tiles Across, 2 to 10 | Another One | 5 |
| 7 | Gravel | Squares Across, 2 to 10 | Disorder; Another One | 5 |
| 8 | Lissajous | Across, 1 to 12 | Down, Offset | 3 and 2 |
| 9 | Loops | Ring, 2 to 12 | Wheel, Pen | 7 and 3 |
| 10 | Tree | <span title="How much room the idea has to grow. It moves the grade up or down a step or two.">Depth</span>, 1 to 9 | Spread, Shrink | 6 |
| 11 | Sunflower | Dots, 10 to 300 | Dot Size, Twist | 90 |
| 12 | Moiré | Rings, 4 to 40 | Apart | 12 |
| 13 | Hypercube | Tilt, 1 to 90 degrees | Depth | 24 degrees |
| 14 | Orbits | Planets, 1 to 6 | Roundness | 3 |
| 15 | 3D Model | Model: opens the model picker, in the app only | Draw as edges or faces, Up, Tilt | A cube |

</div>


The first seven are in Patterns today. The other eight can be drawn today, but only in the Builder. The words are the ones the
Builder already uses, so Setup and Layers say the same thing.

*Renamed, T-13119:* this plan first called number 9 Spirograph, and its pictures still do. That is a toy's brand name as far as we
know (not looked up), so the widget and the Builder's word for it are Loops.

**Two rows that Setup can't hold yet:** 3D Model's **Model** and the button **Another One**, which draws a new version from
chance. Setup has no field that holds a model, and none that is a button (read: `SETTING_KINDS` in `catalog.py`). So version one
leaves both out. 3D Model starts as a cube, and its model is picked in Layers, as today. T-13003 adds both.

### Colors that change

Drawing and Background each open one page: a color, then **Changes With: Nothing, Light and Dark, or Time of Day.** Time of
Day shows five colors (night, dawn, morning, afternoon, dusk) that begin as the sky's own. Any other condition, such as rain, is
set in Layers and not in Setup, where it can say more than a menu can. If the two colors are too close to tell apart, a line says
so and nothing is refused.

What works today: a color setting can already paint a layer and the whole background (read: `foreground_from`,
`background_from`, `SETTING_KINDS`), and the sky's colors already come from a data function. The person picks from a list we
make. The list isn't held to twelve; only its size in the file limits it (read: `catalog.py:305`). A free color is T-12932,
already on the board. Light and Dark, and the Time of Day page, are new.

What doesn't: a pattern's numbers, frame rate, loop length and line width can't follow a setting yet (read:
`blocks/pattern.py`). So this comes in two steps: colors and Still or Moving first, then the numbers.

### How fast each can go

A loop has a drawing limit: 30,000 path pieces for all its pictures together (read: `PATTERN_DRAWN_MOST` in
`blocks/pattern.py`). So a busy pattern gets fewer pictures a second, and a long loop gets fewer still. Counted, as pictures a
second, in loops of 2, 5 and 10 seconds:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: How fast each can go, scrolls sideways" style="--tw:669px" markdown="1">

| Pattern | At its usual number | At its largest |
|---|---|---|
| Solid, Hypercube, Orbits | 150, 60, 30 | The same |
| Lissajous, Rose | 150, 60, 30 | At 12, usual detail: the same |
| Tiles, Moiré | 125 or more, 50, 25 | 37, 15, 7 |
| Harmonograph, Loops | 99 or more, 39, 19 | At the usual detail: the same |
| Gravel, Ridges | 120 or more, 48, 24 | Gravel 30, 12, 6. Ridges, at the usual detail: 36, 14, 7 |
| Tree | 119, 47, 23 | 14, 6, 3 |
| Snowflake | 150, 60, 30 | 19, 8, 4 |
| Sunflower | 33, 13, 7 | 10, 4, 2 |

</div>


This is the drawing limit only. What a loop weighs in memory isn't measured, and may be the tighter limit (section 4). We
offer 30 at most, whatever the table allows.

**The rule:** the page always offers Still, 8, 15 and 30. When the limit gives fewer, the widget runs at what it gives, and a
line under the row says it: "This many dots runs at 7 a second." A shorter loop or a smaller number brings the rate back.

### Patterns somebody already has

- **A copy in Projects stays exactly as it is.** It is that person's, with its own design file and edits.
- **The old Patterns is hidden in the Gallery, not deleted,** when the fifteen arrive. Two things still need it. One placed on a
  Home Screen before copies existed still draws from it (read: `WidgetWriter.swift`, `offeredPremades`). And the Setup of every
  copy reads its rows from the Gallery's own entry (read: `ios/App/Projects/WidgetSetupFile.swift:19`). T-12849, on the board,
  changes the second.
- Nobody is moved to the new ones without asking.

## 2. Projects in the Gallery

**Pick: one Patterns card.** It shows four of the patterns and says "15 widgets". It opens to a page of all fifteen.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 2. Projects in the Gallery, scrolls sideways" style="--tw:632px" markdown="1">

| | One card (picked) | Fifteen separate tiles |
|---|---|---|
| Browsing | One place among 23 | 15 of 37 tiles would be patterns |
| Getting several | One page, or Get All | Fifteen visits |
| Finding one by name | Search finds "Rose" itself | The same |
| In Projects afterwards | One project, "Patterns" | Up to fifteen projects |

</div>


- **The page:** Get All at the top, then the fifteen, each with its own Get. A tap on a picture opens that one's Preview.
- **Get one** puts it in a project called Patterns. The next goes into the same project. The app knows it by where it came from,
  not by its name, so a rename breaks nothing. If the project was deleted, Get makes a new one.
- **Get All** gets the ones you don't have. With three got, it reads "Get the Other 12" and the card says "3 of 15 added".
  A got one shows Added and keeps your changes.
- **Search** shows a pattern as its own result, with "In Patterns" under it. "Patterns" finds the card.
- **Filters:** the card stays if any of its widgets match. Its page then shows only those, with "Show all 15".
- **Size:** the Gallery has no size filter today, though every widget's sizes are stored (read: `GalleryFacts.swift`). If one
  comes, it follows the filter rule above. I don't propose one now.
- **Get All has a price:** iOS's Widget list under Edit Widget then has fifteen more names. So single Get buttons are plain to
  see, and Get All is never done for you.

**What the app lacks for this.** A project remembers one Gallery widget as its origin, and "do I have it?" asks the project
(read: `ios/App/Gallery/GalleryGet.swift:202`). Fifteen widgets in one project need an origin for each widget. The Builder can
already add a widget to a project (read: `BuilderNewPart.addWidget`, `ios/App/Builder/BuilderParts.swift:392`), so T-12997 joins
the two. It comes before the card.

**The rule for the Gallery:** two or more widgets that share a subject and are likely to be wanted together get a card. Today that
is only Patterns. Weather and Sun and Moon stay separate: people want one, not the set.

## 3. One word: Get

**Pick: "Get" is the only button that brings a widget in.** Today the Preview has two, "Get" and "Add widget", and the second
gets the widget first anyway (read: `GalleryView.swift`, `addWidget()`).

- Before: **Get**.
- After: the same place says **Added**, with **Open** (your copy in Projects) and **Put It on the Home Screen** (the steps that
  "Add widget" showed).
- **A second copy** stays possible. The app offers it today as "Add another copy as “Rose 2”" (read: `GalleryView.swift:58`). It
  becomes a quiet line under the two buttons, "Get another copy".
- **A tap on a widget you have opens its Gallery Preview**, always. Your copy is one more tap away, at Open.

This last one changes a <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>. On 12-01, 12:29 PM ET (#325 c7319390637), Jeremy asked that a got widget open in Projects, and
T-6652 built it. Evan's message is newer and asks for the opposite, so it wins. The answer says so, for Jeremy to see.

**Every place to change** (read):


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 3. One word: Get, scrolls sideways" style="--tw:640px" markdown="1">

| Where | What |
|---|---|
| `ios/App/Store/pro-strings.json` "e.add" | "Add widget" goes |
| `ios/App/Gallery/GalleryView.swift`, the foot of the Preview | The second button goes; Added, Open and the steps take its place |
| `GalleryView.swift`, `select(_:)` and `GalleryTile.openSheet` | Always open the Preview: one branch in each goes |
| `GalleryView.swift`, `add.t` | "Add {name}" becomes "Put {name} on the Home Screen" |
| `GalleryView.swift`, `get.again` | "Get another copy", under the two buttons |
| `ios/App/GalleryTileRule.swift` | It names the same string |
| `documents/app/gallery.md`, `gallery-get.md` | Two buttons in two places, and VoiceOver's "Get and Add widget" |

</div>


**Where the words stay:** iOS has its own button called "Add Widget", and our steps quote it (`GalleryAdd.swift`,
`AIEditInstructions.swift`, `AIEditRegister.swift`, `Localizable.xcstrings`). Changing those would send a person looking for a
button that isn't there.

## 4. Frame rate, blinking and reloading

A moving pattern doesn't need a reload to move. iOS turns through its stored pictures, and the loop keeps its place by the clock,
so a reload shouldn't start it over (read: `TreeAnimation.swift`, `TimerMaskView.swift`). What a person sees as "loading" is then
most likely the reloads around it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 4. Frame rate, blinking and reloading, scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| | Cause | How we know | What we do |
|---|---|---|---|
| A | A moving copy of Patterns, and a copy of Dice, asks iOS for a new picture **every 15 minutes**, though nothing in it changes: up to 96 asks a day. Dot, Distance, Steps, Storage and the five games ask as often | Read, and in the table of `documents/app/timed-screens.md` | One that can't change by itself asks for nothing. A tap or a new setting still runs it. **Built 25 December (T-12992):** a moving pattern, Dice, Dot and the games played on one phone; Distance, Steps, Storage and online games still ask |
| B | **A tap on one widget, or an update PyWidget makes, reloads the others too.** iOS reloads by kind and ours share one. A widget that iOS updates by itself in the background does *not* do this | Read: `ios/App/Bridge/WidgetWriter.swift:60`; `ios/Shared/ExtensionLane.swift:321` | Ask for no reload when the picture is the same |
| C | **Opening PyWidget runs every placed widget, one after another, and each asks for its own reload** of them all. At most once in 30 seconds | Read: `ios/Shared/Bridge/RunResultSink.swift:149`; `WidgetWriter.swift:1178` | One ask at the end, and none if nothing changed |
| D | The pattern looks choppy because **we chose 8 to 10 pictures a second** for six of the seven. Solid has 15 | Read: `patterns.py` | Raise it after the weight is measured |
| E | iOS may stop a widget that is too heavy, and show an old or empty picture | Guess. The 30 MB limit is known; the weight of these loops isn't measured | The same measurement |
| F | A reload of an unchanged loop may show as a blink or a fade | Guess. The one-time animation turns iOS's fade off, the loop doesn't (read) | The film below. If it fades, turn that off |

</div>


**A, B and C are equally likely, and none is proven to be what Evan sees.** All three are worth fixing without waiting: each
asks iOS for work that changes nothing. Nothing skips an unchanged picture today: every run that wrote one asks for a reload
(read: `RunResultSink.swift:149`). A tap already keeps the other widgets' own code from running again for 20 seconds (T-10126,
`ios/Shared/TapReloadMark.swift`), but they are still drawn again.

**The check that settles F, and says which of A to C matters:** film one moving pattern on the company iPhone for two minutes
alone, then while another PyWidget widget is tapped, then while PyWidget is opened. iOS may also merge several asks into one,
which the same film shows. It is a step of T-7015, already on the board. It waits for the iPhone: on 12-25 at 12:40 AM ET it
refused the test app, because its certificate isn't trusted there. Someone has to trust it by hand in Settings.

**What we can promise:**

- No reloads that come from our own needless asks, once A, B and C are done.
- **Not** a widget that never reloads. iOS decides when, and gives a widget people look at often about 40 to 70 reloads a day.
- **Not** 30 a second everywhere. The drawing limit already rules it out for the busiest patterns (section 1). And a loop holds
  all its pictures at once: 30 for 2 seconds is 60 pictures, 30 for 10 seconds is 300, the most a loop may hold. We aim for 15
  as the usual rate and 30 where it fits our line of 28 MB. Both are aims until measured. (Measured 12-27, T-13007: at the
  numbers and loop lengths they start with, all fifteen fit at 30: [`lighter-animations/phone-measurements.md`](phone-measurements.html).)
- With Reduce Motion or on the Always On screen, a pattern is still. That is right, and stays.

## 5. Dice

**Pick: one widget. A widget holds dice or coins, never both.** Someone who wants both puts two on the Home Screen.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 5. Dice, scrolls sideways" style="--tw:454px" markdown="1">

| Row | Choices |
|---|---|
| **Kind** | Dice or Coins |
| **How Many** | 1 to 4, or fewer if four don't fit |
| **Faces** | 4, 6, 8, 10, 12 or 20. Only for dice |
| **Color** | The piece's color |
| More: **Numbers** | Color of the pips, numbers and letters |
| More: **Background** | A color, as in Patterns |
| More: **Speed** | Fast, Normal or Slow: 0.3, 0.6 or 1 second |
| More: **Total** | On or off. For coins it counts heads |

</div>


The coin is a piece with two faces, so the same layers draw it. Copies people already have stay as they are. The three speeds are
lengths the tap animation already has (read: `ANIMATION_PRESS_SECONDS`, `blocks/animation.py:63`), but the length can't follow a
setting yet. T-13004 adds that.

**Limits.** Four dice weighed 28.1 to 28.8 MB (measured, T-12610; `lighter-animations.md:46`), over our line of 28. Most of that
is the still picture, not the roll. **So four isn't promised, not even standing still.** Three hasn't been measured. T-12994
measures one to four on the iPhone and offers the most that stays under 28. Setup then never shows a count that doesn't fit. Faces
hardly matter to the weight: it goes by the number of pieces and pictures. That last part is a guess, and T-12731's own
measurement settles it.

**Frame rate** isn't a row here. A tap animation holds seven pictures in all (read: `FlipbookFrames.swift:27`), so 15 or 30 a
second can't be offered.

**The lost animation.** It isn't a new fault, and it isn't fully mended.

- T-12610 (done) mended a picture iOS refused. Its films on the iPhone SE show what is left: the first Roll and the first Flip
  only fade; the next Rolls show one turned picture for about half a second.
- **T-12731 is the line that brings the real roll back.** It was P1 and is now P0, and it is built on the new Dice.
- It waits for T-12830, where iOS turns the piece itself. That works only if the first measurement on the iPhone says iOS will do
  it. If it says no, the fallback is fewer pictures: one or two pieces roll, and more don't.
- T-12741 is the same animation in the Builder's own preview. It is a separate fault, and stays P1.

## 6. Widgets with many looks

### The answer to "is it using Displays?"

**No, and it shouldn't.** Dice today is one display with 242 layers, up to 11 levels deep. It holds three arrangements (dice, coin,
both) for two sizes, each with its own copy of every die. Each die holds six outlines, seven pips and a number, all switched on and
off by conditions. That is why they lie over each other in Layers.

Displays are for a widget that rearranges itself. They are the wrong tool for a look a person picks: three kinds, four counts and
six shapes would be dozens of displays, each edited by hand. Also, the editor that says when a display shows isn't built (T-6732),
so one added today never appears.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: The answer to &quot;is it using Displays?&quot;, scrolls sideways" style="--tw:858px" markdown="1">

| Way | For the person using it | For the person editing it |
|---|---|---|
| **Settings that change one layer** | One short list. Every mix is there | One layer to restyle, and all looks follow |
| **One repeated layer** | A count they can change | Edit one die, and all change |
| **Displays** | The widget changes by itself | One clear picture for each state; but shared parts are edited once per display |
| **Separate widgets** | Pick by picture; only rows that matter | Each is small; but a shared change is made in each |
| *Layers with conditions, as today* | *Fine* | *Everything on one spot, 11 levels down* |

</div>


**Pick: settings and one repeated layer inside a widget, separate widgets across a project.**

### The rule

Ask these in order, and stop at the first yes.

1. **Would choosing this look make more than one other row in Setup useless?** Make it its own widget, in the same project.
2. **Is it the same thing several times?** Make one layer and repeat it.
3. **Is only a color, number, word or picture different?** Make it a setting that one layer follows.
4. **Does the widget rearrange itself, by time or by what it finds?** Make it a display.

And two limits for our own widgets: **no layer deeper than level 4**, and **never more than two layers taking turns on one spot.**
Level 1 is a layer straight in the widget.

- **Patterns:** changing the pattern makes every number useless. So question 1: fifteen widgets in one project.
- **Dice or coins:** only Faces drops out. So one widget; the pieces repeat; color is a setting.
- **A project or one complicated widget?** For Patterns, a project of simple widgets. For Dice, one widget, because it stops being
  complicated.

**Dice after: 12 layers at 4 levels, in place of 242 at 11.** Counted, from a design with this shape that the app's own compiler
accepts in all eight sizes. It hasn't been drawn.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: The rule, scrolls sideways" data-n="1" style="--tw:379px" markdown="1">

| Level | Layers |
|---:|---|
| 1 | Roll; Pieces, a repeat; Total |
| 2 | Piece |
| 3 | Outline; Pips, a repeat; Number; Tumble |
| 4 | Dot, in Pips; Cover, Tile and Face, in Tumble |

</div>


- **The outline can come from data inside a repeat.** That was open in the first pass. It has room for 254 points standing still
  (counted), and a die or a coin needs far fewer.
- **It can't be what rolls.** Tumble holds a picture for each moment, piece and size, and shared among all those an outline gets 4
  points, so every die would be a triangle (counted). So Tumble keeps today's way: a cover hides the piece and a plain tile turns
  over it.
- **If iOS will turn a piece itself** (T-12830), Tumble and its three layers go: **8 layers at 4 levels.**
- **Two-by-two in Small and one row in Medium** need no second set of layers: each piece takes its place from data. T-12994 checks
  that first. If it fails, T-9933's grid does it.

### The other widgets we make

Counted by `many-looks/layer_depth.py` from the design files. Layers indents each level by 20 points, so level 11 starts 220 points
in, on a screen about 390 wide.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: The other widgets we make, scrolls sideways" data-n="2 3 4 5 6 7" style="--tw:518px" markdown="1">

| Widget | Layers | Levels deep | Below level 5 | Only sometimes | On one spot | Twice or more |
|---|---:|---:|---:|---:|---:|---:|
| dice | 242 | 11 | 184 | 131 | 14 | 74 |
| storage | 138 | 6 | 5 | 21 | 7 | 84 |
| distance | 124 | 6 | 7 | 21 | 10 | 49 |
| steps | 105 | 6 | 5 | 15 | 10 | 24 |
| sun | 175 | 6 | 13 | 38 | 7 | 45 |
| tictactoe | 99 | 6 | 6 | 59 | 2 | 30 |
| checkers | 60 | 6 | 6 | 32 | 1 | 6 |
| chess | 50 | 6 | 14 | 20 | 1 | 9 |
| wordduel | 27 | 6 | 4 | 10 | 1 | 0 |
| weather | 166 | 5 | 0 | 21 | 6 | 50 |
| countdown | 158 | 5 | 0 | 40 | 12 | 66 |
| day_phases | 91 | 5 | 0 | 46 | 4 | 0 |
| progress | 91 | 5 | 0 | 8 | 8 | 24 |
| clocks | 63 | 5 | 0 | 14 | 8 | 0 |
| claims | 24 | 5 | 0 | 10 | 1 | 0 |
| quote | 34 | 4 | 0 | 5 | 5 | 0 |
| our_list | 28 | 3 | 0 | 0 | 0 | 0 |
| pixel_canvas | 9 | 3 | 0 | 1 | 0 | 0 |
| thinking_of_you | 7 | 2 | 0 | 4 | 0 | 0 |
| dot | 2 | 2 | 0 | 2 | 1 | 0 |
| patterns | 15 | 1 | 0 | 15 | 15 | 0 |

</div>


"Only sometimes": the layer has a condition, or only some sizes. "On one spot": the most such layers in one group. "Twice or more":
layers inside a part that the same design holds again, word for word.

T-13008 took out 24 columns that each held one layer and only said at which sizes it shows; the layer says that itself now. Before it,
Storage had 144 layers with 25 below level 5, Distance 133 with 35, and Steps 114 with 14. Three stacks with one layer stay: Storage's
left column at Extra Large, which sets a width of 240, and Distance's two on the Lock Screen, which show their list only with a place
to show.

The deep ones share three causes, and three cures:


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: The other widgets we make, scrolls sideways" style="--tw:640px" markdown="1">

| Cause | Cure |
|---|---|
| Each size is a whole branch, with the same parts written again | One linked component for each part (T-11840), used by every size |
| Inside each size, one group for each state: working, no place, no data | A display for each state, once their editor exists (T-6732) |
| Columns and stacks that hold one layer and do nothing | Remove them. Done in Storage, Distance and Steps (T-13008) |

</div>


## Which widgets change

No picture on a Home Screen changes in T-13008 to T-13012: the same widget, with a list a person can read.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: Which widgets change, scrolls sideways" style="--tw:1010px" markdown="1">

| Widget | Changes? | How | Line |
|---|---|---|---|
| patterns | Yes | Becomes fifteen widgets in one project; the old one is hidden in the Gallery | T-12995, T-12996, T-13001 to T-13003 |
| dice | Yes | One repeated piece, dice or coins | T-12994, T-12731, T-13004 |
| storage, distance, steps | Yes | Empty wrappers out (T-13008): 7 levels deep before, 6 now. Next, one component per part | T-13008, T-13009 |
| sun | Yes | It had no empty wrapper: 6 levels deep, as before. Next, one component per part | T-13009 |
| weather, countdown, progress | Yes | One component per part; states become displays | T-13010, T-13011 |
| clocks, day_phases | Yes | States or sizes become displays; one level less | T-13010, T-13011 |
| tictactoe, checkers, chess, wordduel, claims | Yes | One square, repeated; one board for every size | T-13012 |
| quote | No | At level 4. Five layers share one spot, one for each size, so it follows the rule when next edited | |
| our_list, pixel_canvas, thinking_of_you, dot | No | Inside the limits | |
| altitude, github, habits, shortcuts, sites | Not yet | Python only, so they have no layers; the rule holds when they get some | |
| The launchers, and sunset, time and weather (tiled) | No | They have no design file of their own to nest | |
| The eight under More widgets | Not judged | T-9863 opens them in Layers; the rule holds there | T-9863 |

</div>


Fewer reloads (T-12991, T-12992) reach every widget, and T-12992 changes what Patterns, Dice, Dot, Distance, Steps, Storage and the
games ask of iOS.

## The build, in order

On the board since 12-25. Each line there has its full "Done when". Every line is P0 unless it says otherwise.

**Can start now**


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: The build, in order, scrolls sideways" style="--tw:561px" markdown="1">

| Line | What | Who |
|---|---|---|
| T-12991 | One reload for each opening of PyWidget, and none for the same picture (causes B and C) | Idris with Pernille |
| T-12992 | No 15-minute ask from a widget that can't change by itself (cause A) | Pernille with Idris |
| T-12993 | "Get" everywhere, and the Preview of a widget you have | Idris with Maren |
| T-12994 | Dice from one repeated piece, with today's roll kept | Pernille with Idris |
| T-12995 | The seven patterns we have, as widgets with their colors | Pernille with Maren |
| T-13008 | Empty wrappers out of Storage, Distance, Steps and Sun. P1 | Pernille with Maren |

</div>


**Then, for what Evan asked**


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: The build, in order, scrolls sideways" style="--tw:724px" markdown="1">

| Line | What | Waits for |
|---|---|---|
| T-12731 | The real roll, on the new Dice. Raised from P1 | T-12994, T-12830 |
| T-12996 | The other eight patterns, 3D Model included | T-12995 |
| T-12997 | Several Gallery widgets in one project | T-12993, T-12995 |
| T-12998 | The Patterns card and its page. It ships the fifteen and hides the old Patterns | T-12996, T-12997 |
| T-12999 | Search and filters for the card | T-12998 |
| T-13000 | Get All | T-12998 |
| T-13001 | A pattern's own numbers in Setup | T-12996, T-11474, T-11475, T-11476, T-11477, T-11896 |
| T-13002 | Frame Rate, Speed and Line Width in Setup | T-13001 |
| T-13003 | 3D Model's Model row, and Another One. P1 | T-13001 |
| T-13004 | Dice's Speed, number color and background | T-12994, T-12731 |
| T-13005 | A color for light and one for dark | T-12995, T-12932 |
| T-13006 | A color for each time of day | T-13005 |
| T-13007 | Raise the patterns' frame rate | T-12995, T-12829 |
| T-7015 | The film (section 4). P1, as it was; the step is noted there | The iPhone |

</div>


**Last, the other widgets**


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: The build, in order, scrolls sideways" style="--tw:540px" markdown="1">

| Line | What | Waits for |
|---|---|---|
| T-13009 | One component per part in Storage, Distance, Steps and Sun. P1 | T-13008, T-11840 |
| T-13010 | The same in Weather, Countdown, Progress, Clocks and Day Phases. P2 | T-13009 |
| T-13011 | Their states become displays. P2 | T-13010, T-6732 |
| T-13012 | The five games. P2 | T-13009 |
| T-13013 | A test that holds our widgets to the two limits. P2 | T-12994 |

</div>


**Lines already open that this plan leans on, and doesn't repeat:** T-12932 (any color in Setup), T-12711 (Patterns in a person's
own colors: T-12995 gives the new widgets theirs, so what is left there is the old copies and Claims), T-12849 (a copy's own rows
in Setup), T-6732 (the page that says when a display shows).

## Not established

1. Whether iOS shows a blink when it redraws an unchanged loop, and whether it merges several asks into one (the film, T-7015).
2. Which of causes A, B and C is the one Evan sees. Settled since the first pass: nothing in our code skips an unchanged picture.
3. What a loop weighs at 15 or 30 a second (T-12829, measurement 5).
4. Whether iOS will turn a stored picture itself, which Dice's real roll needs (T-12829, measurement 1).
5. What three dice weigh, and whether four fit in any form (T-12994).
6. Which UI tests lean on "Add widget" or on a got widget opening in Projects. About fourteen files hold those words (T-12993).
{% endraw %}

</div>
