---
layout: "default"
title: "The Home Screen Designer: picking widgets and apps, tiled backgrounds, and AI (T-8635)"
section: "documents"
description: "The drawing is home-screen-designer.svg, written by home_screen_designer_svg.py beside it as geometry and text (no generated image, no outside asset; --check holds every text to 4.5:1 on its ground). The red wave\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/home-screen-designer.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 53 · Sun Dec 13</span><span><code>pywidget/docs/design/home-screen-designer.md</code></span></div><h1>The Home Screen Designer: picking widgets and apps, tiled backgrounds, and AI (T-8635)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-13, from 1:45 PM ET, with Idris (iOS), Pernille (Python runtime) and Wrenna (research) named on the
line. Asked by Evan (an Investor, #503 c7678006924, 1:39 PM ET 12-13); the company's reply, with the three limits it
promised to settle, is c7678031731. The proof of <span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concept</span>, T-8636 (Idris with Maren), is built from the
recommendation below. This page is a plan and a drawing: nothing here is built yet. Idris read it for truth on 12-13 and
his points are fixed in its second commit; Pernille and Wrenna have not read it. Each owner's read comes before the
build lines they own.



The drawing is `home-screen-designer.svg`, written by `home_screen_designer_svg.py` beside it as geometry and text
(no generated image, no outside asset; `--check` holds every text to 4.5:1 on its ground). The red wave colours in it
stand for what a person asked for in Evan's example: they are widget content, not the app's look, and they are a
DRAFT for the Investors' look, as T-8096 marked its sky palettes.

## In two minutes

**What you will be able to do.** The Home Screen row on Projects opens the layout tool you already have. It becomes a
designer. You tap a free place and choose what goes there: one of your own widgets, a widget from the Gallery you
haven't added yet (it is added as you place it), or an app. You can select a widget and move it, make it Small,
Medium or Large, give it the screen's shared background, or open it in the Builder. Or you tap the AI button and
type, for example, "Add three widgets, with red color scheme and an animated, integrated design that resembles waves,
one weather, one time, and one sunset". The AI shows the screen first, drawn on your layout, and then builds all
three at once, with one Undo for the lot.

**The shared background.** One picture of waves is laid behind the whole Home Screen. Each widget shows the piece of
it that sits under the widget, so the waves run from one widget into the next. The waves move in a slow loop, and
every widget's loop is timed from the same moment, so each is scheduled to show the same frame at the same time and
the waves are meant to stay joined while they move. Whether iOS really draws them in step on a phone is not measured yet (step 4).

**Three things iOS decides, said plainly.**

1. **iOS never tells a widget where it is.** So the designer's own layout is the record. When you build a screen in
   the designer and place the widgets where it says, the waves join. If you later move a widget on the real Home
   Screen, the waves no longer meet. You fix it in a few seconds: move the widget back, move it in the designer to
   where it really is, or pick its place in the widget's own settings (Edit Widget).
2. **A widget can't run a free animation.** It can loop a fixed, planned sequence of frames, and the phone plays it
   with none of our code running. Jeremy reported that this kind of loop plays smoothly at 30 frames a second on
   his iPhone (TestFlight build 11, a loop of 150 frames in 5 seconds); that is a report, not a measurement. At 5 a
   second (build 10) Evan found it choppy, so the waves use 30. Their loop of 300 frames in 10 seconds is the code's
   <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> and has not been seen on a phone. It pauses on the Always On screen and with Reduce Motion, where the first
   frame shows. On the clear Home Screen style and in StandBy, iOS takes away every widget's background, so there the
   waves are drawn as thin lines instead. Whether the tinted style takes the background away too
   is unchecked.
3. **No app can show another app's real icon,** because iOS gives no app the list of apps on a phone or their icons,
   and drawing other companies' icons is not ours to do. So an app you add shows as a tile with a symbol for its
   kind (Chat, Mail, Camera...) and the name you type, as the planner's tiles do today. Nothing else is possible here,
   and I would rather say so than pretend.

**What the AI may make.** The AI writes design files: the screen's layout, the background's numbers (colours, wave
height and length, speed) and each widget's settings. Our code draws everything from those numbers. The AI never
makes or picks a picture.

**What I recommend.** Grow the planner you have into the designer, not a second tool. Make the background one shared
"tile set" that belongs to the screen, drawn by the widget from its place in the layout. Let the AI show a mockup
first and then build everything at once. The first build is T-8636: three widgets (weather, time, sunset) sharing
one moving wave background on the iPhone 17e. The whole plan is 13 board-sized steps, listed at the end.

## What iOS allows, and what it decides

Each of these is either a saved Apple page the repo already quotes or our own measurement. No Apple page was fetched
again for this plan.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What iOS allows, and what it decides, scrolls sideways" style="--tw:960px" markdown="1">

| Fact | Where it is from | What it decides |
|---|---|---|
| No app can read or rearrange the Home Screen; only the person moves icons | ADR-013 s1.8; `documents/app/home-screen-layouts.md` "What iOS allows" | The designer shows where; the person places. Store text never says we arrange anything (2.3.1, 2.5.8) |
| A placed widget is told its kind, its size family, its `displaySize` and its settings, never its position | WidgetKit's interface in Xcode 27 (`TimelineProviderContext.displaySize`, `WidgetLocation`: home screen, lock screen, StandBy and others, no coordinates); `WidgetCenter.currentConfigurations` as the Steps part reads it | The layout is the record of position; a widget looks itself up in it |
| Apple documents no Home Screen icon positions; we measured the iPhone 17e class (390 x 844) on iOS 27, and 402 x 874 on the iPhone 18 Pro Simulator (iOS 27.2), which lands with T-7748 | `HomeScreenGridTable.swift`, T-7492; T-7748 (d7be9364e3, reviewed, not on main yet) | Tiles join exactly only on measured sizes; elsewhere each widget draws a whole tile of its own |
| A change between two timeline entries animates for at most 2 s; entries should be about 5 minutes apart or more | [A-anim], [A3] in [`pywidget/docs/research/widget-animations.md`](widget-animations.html) | A timeline alone gives a picture that changes in steps, never a loop |
| The timer-mask method loops a fixed set of frames with no reload and no budget; every widget's loop counts from one reference date, 2026-01-01 12:00 AM UTC | M6 in `widget-animations.md`; `widget-animation-limits.md`; `Shared/Animation/TreeAnimation.swift` (`TreeAnimation.reference`) | Each tile is scheduled to show the same frame at the same moment, with no shared clock between widgets; whether iOS draws them in step is not measured, and only an iPhone can show it (step 4) |
| Jeremy reported a 30-a-second loop (150 frames in 5 s) smooth on his iPhone (build 11), a report, not a measurement; the Simulator never redraws a `.timer` text, so no loop moves there; battery is not measured | `widget-animation-limits.md` | 30 a second is the default; 300 frames in 10 s is only the code's cap (`TreeAnimation.maxFrames`), not seen on a phone; the rate and battery are phone checks before release |
| Always On shows no animation; Reduce Motion shows the first frame (our rule) | [A-anim]; `ops/plans/T-8096-animated-premades.md` s2 | The still frame must look finished on its own |
| The system removes the container background in StandBy, on the iPad Lock Screen and on the clear Home Screen; the tinted Home Screen arrives as accented rendering, and whether it removes the background too is unchecked | [`pywidget/docs/research/L4-view-dsl.md`](l4-view-dsl.html) (containerBackground, rendering modes); [`research/ios27-widgets.md`](../research/ios27-widgets.html) | Wherever the background is gone (`showsWidgetContainerBackground` false) the waves draw as tinted lines in the content, not as a filled ground |
| 40 to 70 reloads a day for a widget seen often; reloads asked while the app is in front don't count | [`pywidget/docs/research/L2-refresh-budget.md`](l2-refresh-budget.html), [`research/ios27-widgets.md`](../research/ios27-widgets.html) | Moving a widget in the designer redraws every widget for free; the loop itself spends nothing |
| No app can list the installed apps or read their icons | ADR-013 s1.5 (findings s1, s3) | App tiles stay a symbol and a typed name |

</div>


## 1. The designer

### What exists today

The planner (ADR-013, T-7486 to T-7493) is one screen with three parts, Layout, Usage and Steps, opened from the Home
Screen row pinned atop Projects. Its layout file, `pywidget.layout` version 1, is read strictly
(`HomeScreenLayoutReader`) and kept in the app's Application Support (`pywidget/home-screen/layout.json`). The Layout
part draws a 4 by 6 grid and a dock; a widget cell is the Builder's own display at its real size; an app tile is an SF
Symbol and a typed name in the approved ink. Every move has a button (`LayoutPlacement`: arrows, To page N, Swap
with..., Smaller, Larger, Remove), and a drag snaps into the same moves. Empty places offer "Add here...": an app (a
kind and a name) or one of the person's widgets (a size). The Gallery has a Layouts <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> with Get. Steps walks the
person through placing it by hand, and the guide pictures and their shortcut set a wallpaper that shows each place.

So most of the designer exists. What Evan asks for adds three things: the Gallery as a source, a selection with more
actions (resize, background, open in the Builder), and the AI.

### What changes on screen, step by step

The drawing's top row shows these three moments.

1. **The row and the name.** The Projects row keeps its picture and its counts, and its screen is renamed **Home
   Screen** (it already is). The three-part control stays: **Layout \| Usage \| Steps**. Layout is the designer.
2. **Add, from three places.** Tapping an empty place (or **+** in the bar) opens one sheet, **Add**, with three
   tabs:
   - **Your widgets**: every output of every project, drawn small as it looks now (the preview cache, else the saved
     sample), with the sizes it draws at. This is today's "Add here..." list, with pictures.
   - **Gallery**: the Gallery's widgets, grouped as on the Gallery, each with "Not in Projects yet" under its name
     when the person hasn't got it. Choosing one places it and does the Gallery's Get once (the Get rule in
     `gallery-get.md`: a second copy is never made by accident); the card the designer shows then says "Added
     Weather to Projects" with Undo. Pro premades show their Pro tag and open the Pro screen, as on the Gallery.
   - **Apps**: a list of kinds (Chat, Mail, Camera, Maps, Music, Notes, Shop, Fitness, Phone, Browser, Shortcut,
     Other), each with its starting symbol, and a name field. The tile shows at once on the grid. It is never another
     app's icon (section "What iOS allows").
   A widget is placed at the first size that fits the place; if none fits, the sheet says so and offers the next free
   place that does.
3. **Select.** Tapping a cell selects it (the accent ring, as today). The bar under the phone becomes the selection
   bar: **Move** (the arrows and the Move menu as now), **Size** (Small, Medium, Large, only those the widget draws;
   a Builder widget draws Small and Medium, rule B4), **Background** (Its own, or the screen's tile set, with a small
   picture of the cut), **Open in Builder** (or **Open** for a widget that is not a Builder design: the project's page),
   **Swap with...** and **Remove**. Moving or resizing a tiled widget redraws its cut at once; nothing has to be
   rebuilt, because the cut is taken from the layout, not from the widget's code.
4. **Drag.** Press and drag still snaps to cells and ends in the same moves (built in the snapping rules, not yet
   seen on a phone). A resize by drag is not offered: Size is three buttons, because a widget has only three sizes.
5. **The background.** A layout may hold one tile set per page. **Background...** in the More menu opens its
   settings: the kind (Waves first; later Ridges and Sky from T-8096), its colours for light and dark, and its
   numbers, with a live preview across the page. Every widget that uses it shows its cut on the canvas, moving, as
   the Home Screen will.
6. **The AI button.** The sparkles button in the bar opens the layout's own session (section 3), not the app-wide
   one, because only this session may change the layout.
7. **Steps** gains two kinds of step: "Add Weather (Medium) to page 1, row 1, place 1" exists already; the new ones
   are **Set Weather's place** (when a widget instance can't tell its tile, below) and **Check the join**: a picture
   of how the waves should meet, with "They meet" and "They don't meet" (which opens the fixes).

### Options for the designer


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Options for the designer, scrolls sideways" style="--tw:1280px" markdown="1">

| Option | What it is | Cost | Risk |
|---|---|---|---|
| **A. Grow the planner in place** (recommended) | Same row, same screen, same file (optional new keys), new Add sheet and selection bar | Medium: the Add sheet, the bar, one optional key | Low; the file, its reader, its tests and VoiceOver order already exist |
| B. A second "Designer" tool beside the planner | A new screen with its own file | Large: a second grid, a second file, a second Steps | Two records of one Home Screen that can disagree; a person can't tell which one the tiles follow |
| C. Inside the Builder, as a multi-widget canvas | The Builder edits several widgets on one phone | Large: the Builder is one widget's editor today | Mixes pages, apps and docks into the Builder; the Builder's rules (B4 sizes) would limit the whole screen |

</div>


**Apps.** Real icons are impossible (no API lists apps or gives their icons, and other companies' marks are not ours
to draw; ADR-013 s1.5). Two possible alternatives were considered and are not recommended: the person's own screenshot
behind the grid (it would put other companies' icons into our screen and would need the Investors' view on marks and
Photos access) and a bigger palette for tiles (new creative identity, the Investors' approve; ADR-013 s3.1). Symbol
tiles with a typed name are what the planner already ships.

## 2. Tiled backgrounds

### The picture and the cut

A **tile set** is a small record of numbers: a kind (`waves`), a light and a dark palette, and the kind's numbers
(for waves: how many bands, their length and height, how far each band runs in one loop, the loop's seconds). The
picture it describes covers one whole Home Screen page, in the screen's points (390 x 844 on the iPhone 17e). It is
never stored as a picture: each widget draws its own piece of it from the numbers.

A widget's piece is the rectangle the widget covers on the screen, from the measured grid. On the iPhone 17e
(`HomeScreenGridTable`): widgets start at x 22 or 202; a Small is 166 x 166, a Medium 346 x 166, a Large 346 x 362;
a widget's top is its first row's icon top, so rows start at 65, 163, 261, 359, 457 and 555. The drawing's four
placements are:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The picture and the cut, scrolls sideways" style="--tw:842px" markdown="1">

| Widget | Size | Place in the layout | Its piece of the page (x, y, w, h, points) |
|---|---|---|---|
| Weather | Medium | row 1, place 1 | 22, 65, 346, 166 |
| Time | Small | row 3, place 1 | 22, 261, 166, 166 |
| Sunset | Small | row 3, place 3 | 202, 261, 166, 166 |
| Calendar (a fourth, to show the rule) | Small | row 5, place 3 | 202, 457, 166, 166 |

</div>


The widget draws the whole page's waves shifted by its own x and y and clipped to its own size; the system's
rounded corners clip it as they clip any widget.

### How a widget knows its place

iOS gives no API for it, so the record is ours, in three parts:

1. **The layout says where.** The designer's layout already holds every widget's page, row, place, size, project id
   and output name.
2. **The App Group says it to the widgets.** The layout file stays in the app's Application Support, which the
   widget extension can't read. So on every save the app writes a second, derived file to the App Group
   (`group.app.pywidget`), `home-screen/tiles.json`: the grid it was made for (the screen size and the measured
   table's id), each tile set's numbers, and each tiled widget's project id, output, size, page and rectangle. It
   holds no code, no names the person typed and nothing from outside the phone, and it is written only by the app.
   Then the app asks WidgetKit to reload every widget, which costs no budget while the app is in front.
3. **The widget looks itself up.** A placed PyWidget widget already knows which widget it shows (the "Widget"
   setting of `ChooseWidgetIntent`) and its size family. When it draws a tiled ground, the renderer (in the widget
   extension, in Swift) finds the entries for its own project, output and size:
   - **exactly one**: that is its place, and it draws that cut;
   - **two or more** (the same widget placed twice at one size) or **none**: it uses its **Place** setting, a new
     parameter in Edit Widget beside Widget and Parameter, whose choices are the set's places in words ("Page 1,
     row 3, left"), plus **On its own**;
   - **On its own**, or no record at all: it draws the whole picture fitted to itself, so a widget that has lost its
     place still looks finished, never broken.

The Python run doesn't need to know the place: the widget's tree says "the screen's tile set", and the Swift renderer
fills in the cut when it draws. So moving a widget in the designer redraws its ground without running its code.

### When the record is wrong

If the person drags widgets around on the real Home Screen after placing them, our record is wrong and the waves no
longer meet. We can't see it: WidgetKit answers with kinds and sizes, never places. So the fixes are the person's, and
each is short:

1. **Put it back.** Steps and the guide pictures still show where the designer put it.
2. **Tell the designer.** Move the cell in the designer to where the widget really is; the record follows, and every
   widget redraws.
3. **Tell the widget.** In Edit Widget, choose its **Place**, or **On its own**.

The designer's **Check the join** step shows how the join should look and asks; it never claims to know. Nothing in
the app or the store text says the widgets "find" their place.

### Seams across the gaps, per device grid

The gaps between widgets are not equal. On the iPhone 17e two Smalls side by side are 14 points apart (202 less
22 + 166), and a widget two rows below another starts 30 points after it ends (261 less 65 + 166). Two ways to cut:

- **Window** (recommended): the picture runs on behind the gaps, and each widget is a window onto it. A wave leaving
  one widget comes back into the next at the height it would have after crossing the gap, so its slope carries on.
  This is how a single picture behind glass reads, and it is exact whatever the gaps are, as long as the grid is
  measured.
- **Butt join**: the gaps are cut out of the picture, so a wave leaves one widget and enters the next at the same
  height. On a wave 180 points long and 14 high, the steepest slope is about 0.5, so across a 14-point gap the two
  cuts differ by about 7 points. On the window cut the wave comes back about 7 points lower, where its slope says it
  should be, so the eye reads one line passing behind the gap; on the butt join it comes back at the same height and
  the line kinks. This argument is for the 14-point gap across, where one wave line runs from one widget into the
  next. It does not carry to the 30-point gap down: the bands run across the screen, so that gap hides a 30-point
  strip of the picture (about half a band, at a band every 64 points), and a band edge inside it shows in neither
  widget. Whether that still reads as one picture is a look on the phone, not a sum.

The wave numbers are chosen so the window cut reads as one picture: bands that run across the screen (gaps are 14
points across but 30 down), a length of at least about six times the widest gap, and heights that stay small. The
drawing uses those numbers.

**Other iPhones.** On main only the 17e class (iPhone 17e, 16e, 14, 13 Pro, 13, 12 Pro, 12) is measured. The
402 x 874 size is measured too: T-7748 (d7be9364e3, reviewed, about to merge) read it on the iPhone 18 Pro
Simulator, iOS 27.2, with `HomeScreenGridUITests`, and it joins the table when T-7748 lands. On every unmeasured size, with Display Zoom on, on
an iOS whose grid isn't measured (the same rule as the guide pictures, `HomeScreenGuide.target`) and on iPad, the
widgets draw **On its own**: the same colours and the same loop, timed from the same date, but each a whole picture, so the set still
goes together without joining. Large icons (an iOS setting we have found no way to read) move the grid too; Check the join is the
answer there. Measuring each further size is one run of `HomeScreenGridUITests` on that Simulator, as T-7748's was.

**Pages.** A tile set belongs to one page; a widget on another page draws that page's set, or its own.

### Light, dark, tinted, clear and StandBy

- **Light and dark** use the same geometry with two palettes from the tile set, so the join holds in both and every
  widget switches at the same moment as the system does. The text on a widget is checked against every band colour
  it can sit on (the drawing's check does this for its example palette).
- **Clear Home Screen, StandBy, the iPad Lock Screen**: iOS removes the widget's background (`L4-view-dsl.md`). The
  waves are then drawn as two or three lines in the content, in the system's tint (`widgetAccentable`), so the shape
  still joins across widgets.
- **Tinted Home Screen**: unchecked. It arrives as accented rendering, as the clear one does (`L4-view-dsl.md`);
  whether it removes the background too we have not checked. The widget reads `showsWidgetContainerBackground`, so it
  draws the lines if the ground is gone; a look on a phone settles which it is.
- **Always On**: the first frame, still. **Reduce Motion**: the first frame, still. The still is designed to be the
  nicest frame, not a frozen moment in a motion.

### How far a widget can animate


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: How far a widget can animate, scrolls sideways" style="--tw:960px" markdown="1">

| Way | What it gives | Used here |
|---|---|---|
| Timeline entries | A new picture at each entry's time, at least about 5 minutes apart, from one run; a change may animate for up to 2 s ([A-anim], [A3]) | For data: weather, the sunset time, the minute (see Time below) |
| Transitions between redraws | A slide, fade or numbers rolling when an entry or reload changes something, up to 2 s ([A-anim]) | Numbers change with a roll (`contentTransition`); the waves don't depend on it |
| Live time text (`Text(date, style: .timer)` and its kin) | A count that ticks every second with no reload | Underneath the loop: the timer-mask method |
| **Timer-mask loop** | A fixed set of frames, each under a timer text in a font of boxes, played by iOS with none of our code running, counted from 2026-01-01 for every widget (M6; T-5640) | **The moving waves** |
| Free-running drawing | Not possible: nothing runs our code while a widget is on screen | Not used |

</div>


**The waves loop.** One loop is 10 seconds; in it each band moves exactly one wave length, so the last frame leads
back into the first with no jump (the Investors' standing rule: "perfectly smooth in-and-out"). Because every widget
counts from the same reference date, the third second of Weather's loop is due on screen at the same moment as the
third second of Time's, so the bands are meant to stay joined while they move. Whether two widgets on one screen ever show different
frames at one instant (a lag of one frame is 33 ms at 30 a second) is not measured; only an iPhone can measure it, with the
numbered frames T-7042 built (step 4).

**How the frames are made.** Two routes:

- **Drawn by the renderer** (recommended): a new drawn kind beside the ones `ui.Animation` already has ("breathing",
  "rings", "bars", "squircle", "strip"), drawn in Swift in the widget extension from the tile set's numbers and the
  widget's cut. A loop costs the Python view tree no room (the extension's own views are the unmeasured limit, below), so it can
  have 300 frames (30 a second for 10 seconds, which is the drawn
  loops' limit today, `ANIMATION_MAX_FRAMES`). This is slice 5 of the T-8096 plan, made for waves.
- **Pattern frames in the tree** (T-8096's Pattern layer, on `builder-gaps/integrate2`, not on main yet): the frames
  are paths in the widget's tree, held to the tree's budget, at most 50 frames (5 a second over 10 seconds), which
  Evan called "very choppy" on the build 10 test widget (#325 c7279261760). Fine for a still, too slow for waves.

**Time.** A ticking wall clock is still an open gap (`gaps.md`, live-clock: "Check first that WidgetKit's date text
can show a live wall clock"). Until that check, the Time widget is minute entries (the premade clocks' way; at most
60 entries a run, so an hour per run before the next run) or the timer counted from midnight (live, but with seconds
and 24-hour only). This limits the Time widget's face, not the waves.

### Battery and refresh

- **The loop spends no refresh budget.** "The widget performs an animation" is on Apple's list of reloads not counted
  ([A3], as the T-8096 plan quotes it).
- **The data does.** Weather keeps its own schedule inside the 40 to 70 reloads a day; Sunset needs one run a day;
  Time as above. Redraws asked by the designer while the app is in front are free.
- **Battery is not measured.** The extension held about 23 MB with 1,201 timers on the Simulator; no phone figure
  for power exists. Before the moving set ships, an hour on an iPhone with three moving tiles, against the same hour
  with the still form, decides whether Moving is a default or a choice (step 13). Low Power Mode is not measured
  either.
- **Pro.** A moving loop is the Animation component, which the Investors put in Pro; every premade must work for
  everyone (#41). So, as T-8096 did for Patterns: the tile set's **Still** is free and the default, **Moving** is a
  choice that shows the Pro card on a free account, unless the Investors rule otherwise.

### Options for the background


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Options for the background, scrolls sideways" style="--tw:1166px" markdown="1">

| Part | Options | Recommended | Why |
|---|---|---|---|
| Where the place comes from | (a) the designer's record, looked up by the widget, with a Place override; (b) a Place setting only, no designer; (c) a screenshot the person shares, read for widget frames | **(a)** | (b) is the fallback and the fix, but asking for every widget's place by hand is slow and easy to get wrong; (c) reads a picture of the person's screen, needs Photos access and is fragile |
| The cut | window; butt join | **window** | Exact on a measured grid; the slope carries across the gap |
| The motion | renderer-drawn loop; Pattern frames in the tree; timeline steps only | **renderer-drawn loop**, still as the free default | 30 a second with no tree cost; Pattern frames are 5 a second; timeline steps don't loop |
| The picture | code-drawn kinds (Waves, then Ridges and Sky); the person's own photo, cut the same way | **code-drawn first**; the person's own photo later, still only | Code-drawn is ours to ship and the AI can set its numbers. A person's own photo is their content, picked by them from Photos; the AI never picks or makes one |

</div>


## 3. AI in the designer: Evan's prompt, end to end

Today's AI is "Edit with AI everywhere" (T-8267 to T-8270, `documents/app/ai-edit.md` "Across the app"): Pro, the
person's own Anthropic key, requests straight from the phone to Anthropic, and Claude runs no code. The app-wide
session can make, rename and file projects and search the Gallery, but changes no project's files; a project's session
writes its files, and on a Builder project only by the Builder's rules (B1 to B5). There is no layout tool yet.

**A third kind of session: the layout's own.** The AI button on the designer opens "Home Screen · this layout's
chat". Its tools are today's app-wide ones plus five for the layout, each going through the same code the buttons
use:


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 3. AI in the designer: Evan&#x27;s prompt, end to end, scrolls sideways" style="--tw:498px" markdown="1">

| Tool | What the app does |
|---|---|
| `read_layout` | Gives the layout as data: the grid, the pages, each cell (widget or app, size, place), the free places and the tile sets |
| `propose_screen` | Takes a **screen design file** (below), checks it with the layout's strict reader, and draws it on the designer as a proposal; changes nothing yet |
| `build_screen` | Builds a proposal the person chose to build (below) |
| `move_cell`, `resize_cell` | The designer's own moves (`LayoutPlacement`), each a card with Undo |

</div>


**What Claude writes, for Evan's prompt.** "Add three widgets, with red color scheme and an animated, integrated
design that resembles waves, one weather, one time, and one sunset."

1. Claude calls `read_layout` and finds page 1's free places, and `search_gallery` for weather, time and sunset.
2. It calls `propose_screen` with a screen design file: version 1 of the layout's own schema, nothing else.
   - A tile set: kind `waves`; a light palette of pale to mid reds and a dark palette of deep reds, as `#rrggbb`;
     a band every 64 points; length 180 points; height 14; one length a loop; 10 seconds; Moving (the drawing's
     numbers).
   - Three cells: Weather, Medium, row 1, place 1; Time, Small, row 3, place 1; Sunset, Small, row 3, place 3. Each
     names its source (a widget the person has, or a Gallery premade not got yet) and "ground: the page's tile set".
   - The reader refuses any key it doesn't know, so there is no key in which a picture, a URL or code could go. That
     is how the ban on generated images is kept by the app, not only by Claude's instructions.
3. **The mockup.** The designer shows the proposal on the person's own layout: the three cells drawn by each widget's
   own display with its saved sample (no network), the waves moving across them (the app draws them a frame at a
   time, `InAppFrames`), existing cells left as they are, and the proposed ones dashed. The card under the chat reads
   "Proposed · 3 widgets · Waves, red · page 1" with **Build all**, **One at a time**, **Change** and **Discard**.
   This is the drawing's second frame.
4. **Build all** (recommended). One request: the app gets each Gallery premade once (Get's rule), sets each widget's
   ground to the tile set, writes the layout and the App Group record, and redraws. One card per widget and one
   for the tile set, and under the last **Undo all 4 changes**, newest first, the way T-8268's changes undo. Then Steps lists the three widgets
   to add on the real Home Screen, and Check the join.
   **One at a time**: the same, a widget per card, each with Keep; slower, but it lets the person stop after one, and
   it suits a session near its 640 KB limit.
5. **Then the person changes it** as any layout: select and move, Size, Background, or by asking ("make the weather
   one Large"), which Claude does with `resize_cell` (refused, with the reason, when a size doesn't fit or the widget
   doesn't draw it). The cuts follow.
6. **Open in Builder.** For a Builder widget, the Builder opens on it. Today's Weather, Clocks and Sun & moon premades
   are Python, not Builder designs, and the premades-builder research says the Builder can't draw them yet
   (`pywidget/docs/research/premades-builder/`: weather "Not", clocks "Not", sun "Partly"). So for those **Open**
   shows the project's page, and a widget made new by the AI is a Builder design only when the Builder can draw what
   it needs (step 11 adds the tiled ground to the Builder, with its rule for the AI).

**New widgets, not from the Gallery.** When the person asks for a widget no project or premade has, Claude makes a
project (`create_project`) and writes its Builder design file (`blocks/<output>.blocks.json`) by the Builder's rules,
in that project's session, as today. On main, rule B1 forbids the AI to add an animation; on `integrate2` the Pattern
layer lets it write a loop (Pro). The tiled ground becomes one more root setting the rules describe.

**The ban.** No generated image anywhere: the AI writes numbers and names into files the app reads strictly, and
the widgets draw from them in code. A person's own photo as a tile set (later) is chosen by them in Photos; the AI is
never given a tool to pick, fetch or make a picture.

### Options for the AI


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Options for the AI, scrolls sideways" style="--tw:958px" markdown="1">

| Option | Cost | Risk |
|---|---|---|
| **Mockup first, then Build all with one Undo all** (recommended) | Five tools, a proposal state on the canvas | The proposal and the layout must never be confused: proposed cells are dashed and the card says Proposed |
| One at a time only | Smaller per step | Slow for "three widgets"; the joined background only shows once all three exist |
| Mockup only (the person builds by hand) | Smallest | Doesn't meet "build all the widgets at once" |
| Build straight away, no mockup | Smallest flow | A wrong guess costs Undo all; the person never sees the screen before it changes |

</div>


## 4. App Review and privacy

- **2.3.1 (accurate metadata) and 2.5.8.** No word says PyWidget arranges, reads or detects the Home Screen or a
  widget's place. The Steps line already says "Only you can move icons on your Home Screen." Check the join asks; it
  doesn't claim.
- **2.3.1 (a).** The designer, the tile sets and the layout's AI tools are described specifically in the Notes for
  Review when they first ship (`review-notes-draft.md`).
- **2.3.3 (screenshots) and 2.3.4 (previews).** Store screenshots of joined waves must be real captures of widgets a person
  placed by hand on a measured iPhone, not composites; a preview video may only use screen captures of the app. The Simulator never redraws a
  `.timer` text, so a loop never moves there (`widget-animation-limits.md`), and a moving capture comes from a
  phone.
- **4.2 (minimum functionality).** The designer does real work in the app (a layout, a shared background, the
  steps), beyond what a widget alone does; it adds to the case, it doesn't risk it.
- **2.5.1 (public APIs).** The timer-mask method uses public APIs only, in a way Apple doesn't describe; the repo
  rates it Medium and names it in the review notes (`widget-animations.md` s2.6). The waves loop adds no new method.
- **5.2 (intellectual property).** No other app's icon, logo or name as artwork; app tiles are symbols.
- **Privacy.** The layout and the App Group record stay on the phone; neither is sent anywhere. The Place setting
  is iOS's own widget settings. When the person uses the AI, the layout (cells, sizes, typed app names, the tile
  set) goes to Anthropic with their own key, on Send, as project files do today: the privacy policy draft's Edit with
  AI row and the App Privacy answers gain that line (step 12). No Photos access is added by any of this; a person's
  own photo as a tile set, later, would add a read of the one photo they pick, through the system picker.

## Recommendation

**Grow the planner into the designer; make the background a tile set that belongs to the screen; let the AI propose
then build.**

1. **The designer is the planner's Layout part, grown in place**: one Add sheet with Your widgets, Gallery (placed
   with Get, once) and Apps (symbol tiles; real icons are impossible on iOS), and a selection bar with Move, Size,
   Background, Open in Builder (or Open), Swap and Remove. One layout file stays the single record.
2. **A tiled background is a tile set of numbers per page**, written by the app into the App Group as
   `home-screen/tiles.json`. Each widget finds its own place there by its widget, output and size, or by a Place
   setting in Edit Widget when that is ambiguous, and otherwise draws **On its own**. The cut is a window onto one
   page-sized picture, exact on measured grids (the iPhone 17e class on main; 402 x 874 when T-7748 lands); other devices draw On its own until
   measured. Check the join and three short fixes cover a widget the person moved.
3. **The waves move as a 10-second loop drawn by the renderer**, 30 frames a second, counted from the one reference
   date so every tile is scheduled to show the same frame at the same moment (whether iOS draws them in step is an
   iPhone check, step 4). Still is the free default; Moving is Pro; wherever iOS removes the background (clear, StandBy; tinted unchecked) the waves draw as lines;
   Always On and Reduce Motion draw the still.
4. **The AI writes a screen design file** that the layout's strict reader checks, shows it as a mockup on the
   person's own layout, and builds it all at once with one Undo all, or one at a time. It never makes or picks a
   picture.

What this costs: 13 board lines, most of them the size of a planner stage. What it risks most: a person moves widgets
and blames the app for broken waves, which is why the fixes are one tap away and the words never promise more than
the record.

## Drawings (step 2)

Maren, T-8652, 2026-12-13: the designer's screens for the Investors' look. Ten SVGs in `home-screen-designer/`, each
light above and dark below, written by `home-screen-designer/draw.py` as geometry and text (no generated image, no
outside asset, no SF Symbol file: every symbol is a stand-in path; the build uses SF Symbols). The interface is the
Swiss set (creative/approved.md item 10); the red waves are widget content from Evan's example, a DRAFT, as above.
`python3 -I pywidget/docs/design/home-screen-designer/draw.py --check` tests every text run against every colour it
sits on (4.5:1, or 3:1 for large text), and flags words wider than the room given them in buttons, rows and cards
(an estimate of their width, since an SVG can't measure; the build lays out with SwiftUI).


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: Drawings (step 2), scrolls sideways" style="--tw:718px" markdown="1">

| Screen | iPhone 17e | iPad (11-inch, landscape) |
|---|---|---|
| **The Add sheet**: Your widgets (with a size that doesn't fit offering the next free place), Gallery (real catalog names; Habit tracker, the one Pro premade, with its tag), Apps (kinds, a typed name, a symbol tile) | 01-add-sheet-iphone.svg | 02-add-sheet-ipad.svg |
| **The selection bar**: a Python premade (Open), a Builder design (Open in Builder; Size lists Small and Medium only, B4), Background (Its own or the page's tile set, each with its picture) | 03-selection-iphone.svg | 04-selection-ipad.svg |
| **Background...**: light and dark previews of the page, the kind (Waves; Ridges and Sky later), both palettes, the shape numbers, Still (free, default) or Moving (Pro) | 05-background-iphone.svg | 06-background-ipad.svg |
| **The AI's proposal**: the mockup (dashed, Build all, One at a time, Change, Discard), after Build all (four cards, Undo all 4 changes), One at a time (Keep) | 07-ai-proposal-iphone.svg | 08-ai-proposal-ipad.svg |
| **Check the join**: the step (a picture, They meet, They don't meet), the three fixes and On its own | 09-check-join-iphone.svg | 10-check-join-ipad.svg |

</div>


What the drawings decide, and what they leave open:

- **The iPad shows the iPhone's page**, at the planner's built 72% (`LayoutCanvasMetrics.scale`), with the Add sheet,
  the selection and Background... as a side panel and the layout's chat beside the canvas. No iPad grid is measured,
  so no iPad Home Screen is designed, and an iPad's widgets draw On its own. Open: whether the iPad's Check the join
  says so (drawn) or is left out of Steps on an iPad.
- **The canvas is drawn on the measured grid** (rows 98 points apart, a Small 166 points), so the cuts on it join as
  the Home Screen's will. The planner's canvas today spaces places 90 points apart with a 158-point Small
  (`LayoutCanvasMetrics`). Step 8 should draw a tiled page at the measured rectangles where the grid is measured, or
  the canvas's join won't match the phone's.
- **The words** follow the approved voice and promise only the record: Check the join asks ("PyWidget can't see your
  Home Screen, so only you can tell"), and no line says PyWidget finds or arranges anything.
- **Weather, Time and Sunset** are T-8636's tiled premades (`premade/tiled`), not in the Gallery yet; the proposal
  says "from the Gallery" for when they are. The Gallery tab shows today's catalog names.
- **Not decided here**: the symbols (stand-ins for SF Symbols the build picks), and the sizes on Your widgets and
  Gallery rows, which the build reads from each output's families.

## Build steps

Board-line-sized, in order. Owners are a suggestion for the Operator; every line's code is reviewed by someone other
than its author (Commandment 13). Steps that read T-8096's work say "after integrate2 lands".

1. **Daily widgets that share one animated background** (T-8636, already on the board). Idris with Maren. Weather,
   Time and Sunset premades in `premade/tiled`, a renderer-drawn `waves` ground cut by a window, a minimal
   `tiles.json` written from the layout on save (one hard-coded tile set, no new layout key), and the lookup by
   widget, output and size; seen joined on the iPhone 17e Simulator, light and dark (the loop's motion and rate
   are phone checks: the Simulator never redraws a `.timer` text). It also counts the views three moving tiles
   need and the extension's memory on the Simulator; the Simulator has no extension memory limit, so the phone's
   limit is an iPhone check that goes on the Investors' iPhone list (#422, which holds nothing up; below, "What would make this fail"). Targets on the board: pywidget/widgets/premade/tiled (new),
   pywidget/ios/App/Layouts/LayoutPlacement.swift; the Operator should add pywidget/ios/Shared/TiledGround.swift
   (new), pywidget/python/pywidget_ui/__init__.py and pywidget/ios/App/Layouts/HomeScreenLayoutStore.swift (where a
   save is written).
2. **Draw the designer's screens for the Investors' look.** Maren. The Add sheet, the selection bar, Background...,
   the proposal state and Check the join, iPhone 17e and iPad, light and dark, code-drawn. Targets:
   pywidget/docs/design/home-screen-designer/ (new). Drawn (T-8652): see "Drawings (step 2)" above.
3. **The tile set in the layout file** (after T-8636). Idris. An optional `tiles` key (version stays 1, as
   `progress` did), read strictly, so a person's own tile sets are kept; `tiles.json` derived from it in place of
   T-8636's hard-coded set; reader tests for both. Targets:
   pywidget/ios/App/Layouts/HomeScreenLayout.swift, pywidget/ios/App/Layouts/HomeScreenLayoutReader.swift,
   pywidget/ios/App/Layouts/HomeScreenLayoutStore.swift, pywidget/ios/Tests/HomeScreenLayoutTests.swift.
4. **Measure three tiles on one clock.** Idris with Wrenna. Three numbered loops (T-7042) placed side by side; a
   screen recording read by script for the frame each shows at one instant. Only an iPhone can show it: the
   Simulator never redraws a `.timer` text, so its loops don't move. The harness and the script are built and tried
   on the Simulator (first frames only); the film goes on the Investors' iPhone list (#422), which holds
   nothing up.
   Targets: pywidget/ios/UITests/TiledLoopUITests.swift (new), pywidget/docs/research/tiled-loop-sync.md (new).
5. **Place in Edit Widget, and Check the join.** Idris. A Place parameter on `ChooseWidgetIntent` whose choices come
   from `tiles.json`, plus On its own; the two new steps in Steps. Targets: pywidget/ios/Shared/WidgetPlacement.swift,
   pywidget/ios/App/Layouts/LayoutSteps.swift, pywidget/ios/App/Layouts/LayoutStepsView.swift.
6. **Measure the Home Screen grid on every iPhone size.** Idris with Wrenna. One `HomeScreenGridUITests` run per
   size on iOS 27, the table filled. 402 x 874 is measured already (T-7748, iPhone 18 Pro Simulator, iOS 27.2) and
   lands with T-7748, so this line covers the sizes after it. Targets:
   pywidget/ios/App/Layouts/HomeScreenGridTable.swift, pywidget/ios/UITests/HomeScreenGridUITests.swift.
7. **The designer's Add sheet: Your widgets, Gallery, Apps.** Idris. Gallery choices place and Get once, with Undo.
   Targets: pywidget/ios/App/Layouts/LayoutAddSheet.swift (new), pywidget/ios/App/Layouts/LayoutEditorView.swift,
   pywidget/ios/App/Layouts/LayoutWidgetLibrary.swift, pywidget/ios/App/Gallery/GalleryGet.swift.
8. **The selection bar: Size, Background, Open in Builder or Open.** Idris. Each a button and a VoiceOver action, as every
   move is. Targets: pywidget/ios/App/Layouts/LayoutEditorView.swift, pywidget/ios/App/Layouts/LayoutEditorModel.swift,
   pywidget/ios/App/Layouts/LayoutPlacement.swift.
9. **The layout's AI session: read_layout, propose_screen and the mockup.** Idris, reviewed by Pernille. Targets:
   pywidget/ios/App/AIEdit/AIEditLayoutTools.swift (new), pywidget/ios/App/AIEdit/AIEditAppWide.swift,
   pywidget/ios/App/Layouts/LayoutEditorView.swift.
10. **Build all, one at a time, and Undo all.** Idris, reviewed by Pernille. build_screen, move_cell, resize_cell;
    Get once; one Undo for the request. Targets: pywidget/ios/App/AIEdit/AIEditLayoutTools.swift,
    pywidget/ios/App/AIEdit/AIEditAppChanges.swift.
11. **The tiled ground as a Builder setting, with its rule for the AI** (after integrate2 lands). Pernille with Idris.
    A root setting "the screen's tile set" in the catalog, the compiler and the reader; the Swift section; the
    rules text Claude is given. Targets: pywidget/python/pywidget_builder/catalog.py,
    pywidget/python/pywidget_builder/compiler.py, pywidget/ios/App/AIEdit/AIEditBuilder.swift.
12. **Store words, review notes and privacy lines.** Maren. 2.3.1, 2.3.3, 2.3.4, 2.5.1 and 5.2 points; the AI row's new
    line on the layout. Targets: pywidget/docs/release/review-notes-draft.md,
    pywidget/docs/release/privacy-policy-draft.md, documents/app/home-screen-layouts.md.
13. **An hour on an iPhone: battery and frame rate of three moving tiles.** Wrenna writes the check; an Investor's
    iPhone runs it (Moving against Still, same hour). Decides whether Moving may become the default. Targets:
    pywidget/docs/research/tiled-battery.md (new).

Not in these steps, and named so they aren't forgotten: Builder designs of Weather, Clocks and Sun (the
premades-builder research's gaps, including a ticking clock) so they open in the Builder; Ridges and Sky as tile sets
(after integrate2 lands); a person's own photo as a still tile set; iPad layouts, whose grid changes with rotation.

## What would make this fail

- **Three moving tiles are too many views for the widget extension.** Not measured. The figures we have are 1,201
  timers for the breathing circle (one shape a frame) and the strip test frame stopping at 1,001 frames, which is 54,000
  to 60,000 drawn cells at 60 a frame (`widget-animation-limits.md`). A wave frame is four to six filled paths, so 300 frames is about 1,500 shapes a
  widget, and three widgets may draw in one extension process. T-8636 counts the views on the Simulator, but the Simulator has no extension
  memory limit, so it can't find the phone's: that needs an iPhone and goes on the Investors' iPhone list (#422), which holds nothing up. The fallbacks are fewer frames
  (150, 15 a second) or each frame drawn as one Canvas.
- **People move widgets and think the app broke the waves.** The words and Check the join carry this; if it is common
  in TestFlight, On its own becomes the default after a move is suspected.
- **Two widgets on one screen show different frames at one instant.** Then the bands step at the seams while moving.
  Step 4's iPhone film finds out before Moving ships; if so, the moving form is offered only where the lag is under a frame.
- **The measured grid moves with an iOS update.** The table is re-checked with each iOS (T-7492's rule); an
  unmeasured iOS draws On its own.
- **The timer-mask method is refused in review** (2.5.1). Then the waves are Still everywhere, which still join.
- **Battery.** If an hour of three moving tiles costs visibly more than the still form, Moving stays a choice.

## Sources read

[`pywidget/docs/decisions/ADR-013-home-screen-layouts.md`](adr-013-home-screen-layouts.html); `documents/app/home-screen-layouts.md` (the layout file, the
canvas, Steps, the guide pictures, the measured grid); `pywidget/ios/App/Layouts/HomeScreenGridTable.swift`;
`documents/app/gallery-get.md`; `documents/app/ai-edit.md` and [`ops/plans/ai-everywhere-handoff.md`](../company/ai-everywhere-handoff.html);
`pywidget/ios/App/AIEdit/AIEditBuilder.swift` (main and `builder-gaps/integrate2`);
`pywidget/docs/research/widget-survey/gaps.md` (live-clock, change-transition, the timeline budget);
`ops/plans/T-8096-animated-premades.md` and `documents/app/animation-premade.md` on `builder-gaps/integrate2` (T-8096
is not on main yet); [`pywidget/docs/research/widget-animations.md`](widget-animations.html), `widget-animation-limits.md`,
`L2-refresh-budget.md`, `L4-view-dsl.md`; [`research/ios27-widgets.md`](../research/ios27-widgets.html); `pywidget/ios/Shared/Animation/TreeAnimation.swift`;
`pywidget/ios/Shared/WidgetPlacement.swift` (`ChooseWidgetIntent`); `pywidget/python/pywidget_ui/__init__.py`
(`Animation`'s drawn kinds); `pywidget/python/pywidget_builder/ready.py`; `pywidget/docs/research/premades-builder/`
(weather, clocks, sun); WidgetKit's interface in Xcode 27's iPhoneOS SDK.
{% endraw %}

</div>
