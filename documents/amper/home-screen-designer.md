---
layout: "default"
title: "The Home Screen Designer: picking widgets and apps, tiled backgrounds, and AI (T-8635)"
section: "documents"
description: "The design as it stands, redrawn on 12-13 from Evan&#x27;s notes. The top row is the designer in three steps: Add asks Widget or App, and Widget opens the Gallery as a picker (frames 01 and 03); a widget is selected the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/home-screen-designer.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 67 · Sun Dec 27</span><span><code>pywidget/docs/design/home-screen-designer.md</code></span></div><h1>The Home Screen Designer: picking widgets and apps, tiled backgrounds, and AI (T-8635)</h1><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**The design as it stands, redrawn on 12-13 from Evan's notes.** The top row is the designer in three steps: Add asks
Widget or App, and Widget opens the Gallery as a picker (frames 01 and 03); a widget is selected the Builder's way,
with its ring, corner handles and a first-time hint for drag, corner resize, double tap and touch and hold, and its
touch and hold menu (frame 09); the AI shows the screen first,
dashed on your layout under one card with Build (frame 13). The second part, one wave background cut into four
widgets, is unchanged and still true. All nineteen frames are under "Drawings (step 2)".

Maren, 2026-12-13, from 1:45 PM ET, with Idris (iOS), Pernille (Python runtime) and Wrenna (research) named on the
line. Asked by Evan (an Investor, #503 c7678006924, 1:39 PM ET 12-13); the company's reply, with the three limits it
promised to settle, is c7678031731. The proof of <span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concept</span>, T-8636 (Idris with Maren), is built from the
recommendation below. This page is a plan and a drawing: nothing here is built yet. Idris read it for truth on 12-13 and
his points are fixed in its second commit; Pernille and Wrenna have not read it. Each owner's read comes before the
build lines they own.

**Redrawn on 12-13, evening (T-8652, Maren), from Evan's notes of 5:55 PM ET** (an Investor, #503 c7682079976: his
answers to plan mode c7681845644; the plan is `ops/plans/gallery-and-designer.md`, its T-8652 part, on <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3's
branch at bed8c17cad and not on main yet; an Investor ruled at
6:01 PM that this work runs end to end in one session, `log/rulings.md` 2026-12-13 6:01 PM). Evan liked the first
drawings but found them hard to use. What changed, in his words' order: adding from the Gallery is a search, not a
list; Widget or App, and the size, are plainer choices; an app can go in as a box before its app is chosen; Shortcuts
and app icons are offered where iOS allows (T-8779 found what it allows; drawn as frames 18 and 19, B1); Build, One at a time, Change
and Discard are laid out again inside AI Everywhere's look; and a widget is edited the Builder's way (drag, double
tap, corner resize), not with a row of Move, Size, Background, Open and Swap buttons. The sections below describe the
new design. The overview drawing at the top of this page was T-8635's first version until the evening of 12-13, when
Evan noted on #524 that the mockups looked unchanged (c7685006084): its top row still showed the first Add sheet,
selection bar and AI card. T-8652 redrew that row the same evening from the new frames. The Investors approved the
plan on #524 (8:54 PM ET); nothing is built until its build lines run.

The drawing is `home-screen-designer.svg`, written by `home_screen_designer_svg.py` beside it as geometry and text
(no generated image, no outside asset; `--check` holds every text to 4.5:1 on its ground). Its top row is not drawn
by that script: it runs the screen functions of `home-screen-designer/draw.py` for frames 01, 03, 09 and 13, so it
shows each phone as exactly the screen of the frame it names (five of those frames' nine screens) and can't drift
from them. The red wave colours in it stand for what a person
asked for in Evan's example: they are widget content, not the app's look, approved for now (creative item 11, #524
c7685071727).

## In two minutes

**What you will be able to do.** The Home Screen row on Projects opens the layout tool you already have. It becomes a
designer. You tap a free place and choose **Widget** or **App**. Widget opens the whole Gallery as a picker, with
its search and filters; you choose a widget, then its size from its own small, medium and large pictures, and it is
placed where you tapped (added to Projects once, with Undo). App puts a box there at once; you can choose which app
later. A widget you tap is selected the way a piece is in the Builder: drag it to move it, drag a corner to resize it,
double tap to open it in the Builder, touch and hold for the rest (Background, Swap, Remove). Or you tap the AI button
and type, for example, "Add three widgets, with red color scheme and an animated, integrated design that resembles
waves, one weather, one time, and one sunset". The AI shows the screen first, drawn on your layout under one card;
Build makes all three at once, with one Undo for the lot.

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
| Always On shows no animation; Reduce Motion shows the first frame (our rule) | [A-anim]; [`ops/plans/T-8096-animated-premades.md`](../company/t-8096-animated-premades.html) s2 | The still frame must look finished on its own |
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

Redrawn 12-13 from Evan's notes (above); the frames are under "Drawings (step 2)".

1. **The row and the name.** The Projects row keeps its picture and its counts (the row is already called Home
   Screen), and its screen, "Home Screen layout" until T-7718, is renamed **Home Screen**, on a line of its own under
   the bar as the frames draw it. The three-part control stays: **Layout \| Usage \| Steps**. Layout is the designer. The top
   bar carries the AI button left of a pill with **+**, Undo (an arrow) and More, in that order, as Projects carries its AI
   button left of its pill (T-8267). The AI button and + are in Layout only. On an iPhone the screen has no tab bar
   (T-12034; "The bar and the foot of the screen", below).
2. **Add asks Widget or App first** (frames 01, 02). Tapping a free place, or **+** (the first free place), opens Add
   with two large choices and nothing else: **Widget** ("Search the Gallery, or pick one of your own") and **App** ("A
   box goes in now. Choose its app now or later"). The tapped place stays ringed, one place until a size is chosen. In the dock, which holds apps only
   (`LayoutMoveRefusal.dockHoldsApps`), Add puts in an app box at once.
3. **Widget opens the Gallery as a picker** (frames 03, 04; T-8777). The whole Gallery, as T-8774 draws it
   ([`gallery-search.md`](gallery-search.html) sections 1, 2 and 7): a head of its own (Cancel, "Add a widget", the tapped place), its search
   field ("Search widgets", since Page-only items are hidden here), the chips (Filters, **Fits here**, on when it
   opens and with no All chip, since it is the picker's starting filter, then Premades only and the categories), each
   tile saying which sizes fit, and the premades
   in the Gallery's own order (the catalog's, among the widgets that fit; the picker moves nothing to the front and
   rings nothing), each with its Premade badge (and Pro beside it on Habit tracker). Next 24 hours, chosen in frames
   05 and 06, is reached by scrolling or by typing. Filters holds Category, Theme
   (starting on the page's theme when it has one) and Pictures as. Two controls stay hidden while the Gallery holds
   only premades, as T-8774 recommends (its questions 3 and 4): the Colour row, until an item has colours of its own,
   and Premades only, until the first community item. Frames 03 and 04 draw the Premades only chip as T-8774's
   frames 07 and 09 do, and like them say under their title that it is hidden until then. Page-only items never show in the picker. The person's own widgets are in the same
   picker: the frames draw a **Yours** chip, approved for now (creative item 11; T-8774 left the designer's
   other sources to this line). Choosing a widget opens T-8774's **size step** (frames 05, 06): the widget's own
   drawing at each size it draws, the best fit already chosen, so the choice is the look and not a word. A Builder
   design draws Small and Medium (rule B4); a premade draws what its catalog file lists (Next 24 hours,
   `weather.json`, draws all three). A Gallery premade has a drawing per size (`GalleryPreview`); a person's own widget
   draws its one saved drawing at each family that drawing claims (`ProjectParts.families`, from the view tree's
   `widget.families`). A size that doesn't fit says why in words ("Too tall
   here: Steps is in row 3") and offers **Place on page 2**. **Place Medium** puts it on the tapped place;
   a Gallery widget not yet in Projects is got once by the Gallery's Get rule (`gallery-get.md`), and a card says
   "Added to Projects" with **Undo**. That Undo is new: Get has none today. It takes away the cell and, if the new copy
   hasn't been opened or changed since, the copy too; otherwise it leaves the copy and says so. The placed widget is
   selected at once, so its corner handles show that the size can change later. Back to Gallery returns to the picker
   as it was, search and filters kept.
4. **App goes in as a box** (frames 07, 08). App puts a box with a question mark on the place at once, selected, with
   **Choose app** and **Later**. Choosing is today's Apps choice: a kind (Chat, Mail, Camera, Maps, Music, Notes, Shop,
   Fitness, Phone, Browser, Shortcut, Other) and a typed name, shown as a symbol tile, never another app's icon (point 3
   above). Until an app is chosen, Steps says "Put any app you like here". Choose app also has **Icon…** (below).
   An app tile drags and has the touch and hold menu, with no corner handles.
   - **Shortcuts and icons** (frames 18 and 19, B1, from T-8779's [`pywidget/docs/research/designer-shortcuts-icons.md`](designer-shortcuts-icons.html),
     which replaces the DRAFT box frames 07 and 08 drew before). PyWidget can't list, read, make or run the person's
     shortcuts inside the app. So the **Shortcut** kind takes the shortcut's name as typed, and **Try it** opens
     `shortcuts://run-shortcut` from the app (`LauncherTarget.shortcutLink`, checked by `LauncherTarget.check`; B2).
     The tile's touch and hold menu adds Try it and Icon… to an app tile's moves. On the real Home Screen the tile
     is the person's own shortcut, added from the Shortcuts app, and Steps gives the recipe, with Open Shortcuts
     and I added it (B5).
   - **Icon…** draws an icon picture: one of PyWidget's own shapes (never an SF Symbol, a look-alike or another
     app's mark; the Shortcut kind's diamond is never offered) on the screen's waves or a plain colour, saved as a
     1024 x 1024 PNG to Files or Photos (B3, B4). The person sets it by hand in Shortcuts: Open App, then Add to
     Home Screen. Before they start, the sheet says the limits: it opens by way of Shortcuts, shows no badge
     numbers, the app's own icon stays in the App Library, and it has no dark or tinted version. These limits are
     recalled, not seen, and go on the phone check (B6). The shapes are approved for now (creative item 11).
     Offering the waves as a ground is T-8779's open question 1.
   - **Not drawn here:** PyWidget's own alternate icons (`setAlternateIconName`; B7, B8). Each one is creative
     identity and stays a DRAFT until the Investors approve it. Frames 18 and 19 are iPhone only, as T-8779's are,
     because no iPad grid is measured. The iPad's Choose app (frame 08) has the same Shortcut name and Icon… row.
5. **A selected widget is edited the Builder's way** (frames 09, 10; T-8658). The Builder's stage is the model
   (`BuilderCanvasView` and `BuilderCanvasModel`, ADR-008 s7 and s13):
   - **The canvas's scale.** The frames draw the page at half size on the iPhone so the panels under it show in one
     picture; the build keeps the planner's 72% (`LayoutCanvasMetrics.scale`), where an app tile is 49 points and a
     Small 120, above the 44-point target. Because a finger on a cell is the cell's, the screen scrolls from the margins
     beside the canvas (about 54 points each side at 72%), the gaps between cells and the panel under it.
   - **Tap** selects: the Builder's ring, 2 points of accent 2 points outside the widget, and a 10-point round handle
     at each corner (`ring`, `resizeHandle`), each with a 44-point square to hold (`handleSide`).
   - **Drag** moves it: a finger on a widget is the widget's as it goes down (the Builder's `touchGesture`, so the
     page never scrolls under it), and past 8 points (`moveDistance`) the widget follows the finger. The place it will
     snap to is dashed. Letting go ends in the planner's own move (`LayoutMove.to`), so over a taken place the two
     swap and nothing is ever covered (ADR-013 s1.6).
   - **A corner** resizes it: the ring snaps to the next size the widget draws that has room (Small, Medium, Large),
     the opposite corner stays, a chip names the size (the Builder's readout, in words here: "Medium"), and the widget
     is drawn at that size when the finger <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span>. A size it doesn't draw, or one with no room, is never where the ring
     stops.
   - **Double tap** opens it: a Builder design in the Builder, a Python premade or code widget on its project's page
     (**Open**).
   - **Touch and hold** gives every move without a drag, in a menu, as the Builder's Layers rows do
     (`BuilderMovesMenu`): **Open in Builder** (or Open), **Size ›** (only the sizes it draws), **Move to ›** (another
     page; for an app, the dock too), **Background ›** (Its own, or the page's tile set), **Swap with…**, **Replace
     with…** and **Remove** (red: the one destructive item, the alert rule). So the planner's rule that every move has
     a way without a drag (ADR-013 s1.6, from #300 A) still holds; what goes is the row of buttons, not the moves.
     Background, Size and Move to are submenus, drawn with a chevron.
   - **To another page by dragging**: held at the canvas's left or right edge for a moment, the page turns, as on the
     Home Screen, and the widget lands where it is let go; or it is let go on a page chip. Move to in the menu does the
     same without a drag.
   - The first time, a hint under the canvas says the four gestures, as the Builder's "Pinch" words do
     (`BuilderStage.firstPinchHint`; the Builder's is a capsule over the stage, this one sits under the canvas so it
     covers no cell). There is no row of Move, Size, Background, Open and Swap buttons.
   - **Where it differs from the Builder, on purpose**: the ring follows the widget's rounded corners (the Builder's
     has a 4-point corner, for pieces); the chip names a size instead of points and sits inside the ring, since under
     the widget are other cells; there is no Keep proportions lock, since a widget has only its three shapes; and
     double tap and touch and hold are new to a canvas (below).
   - **VoiceOver**: each widget stays one element with every move as an action, as today (Move left, right, up and
     down; Move to page N; Larger; Smaller; Swap with…; Replace with…; Remove), plus Open in Builder and Background.
     Larger and Smaller step only through the sizes the widget draws, and keep today's rule for room (they may move
     the widget up or left to make it), where a corner drag keeps the opposite corner; both end at the size they name.
     The handles are not separate elements: Larger and Smaller do their work.
   - An app tile drags and has the menu (Choose app, Move to, Swap with…, Replace with…, Remove) but no handles: it
     has one size.
6. **The background.** A layout may hold one tile set per page. **Background…** in More (or Background in a widget's
   menu) opens its settings: the kind (Waves first; later Ridges and Sky from T-8096), its colours for light and dark,
   and its numbers, with a live preview across the page. Every widget that uses it shows its cut on the canvas, moving,
   as the Home Screen will. Moving or resizing a tiled widget redraws its cut at once; nothing has to be rebuilt,
   because the cut is taken from the layout, not from the widget's code.
7. **The AI button** (frames 13 to 15). The sparkles button in the top bar is AI Everywhere's (T-8267), and here it
   works as in the Builder (T-8266, `AIEditOverBuilder`): it shows the layout's own session (section 3) in the place of
   the panel under the canvas, the canvas still above it, with **Layout** as the way back; it is filled while the chat
   shows. Only this session may change the layout.
8. **Steps** gains two kinds of step: "Add Weather (Medium) to page 1, row 1, place 1" exists already; the new ones
   are **Set Weather's place** (when a widget instance can't tell its tile, below) and **Check the join**: a picture
   of how the waves should meet, with "They meet" and "They don't meet" (which opens the fixes). An app box's step
   says "Put any app you like at row 1, place 1".

### The bar and the foot of the screen (T-12034)

Maren's look of 12-22 at the layout screen as T-7718 left it, on two points from Pernille's review. Idris built it the same
day. "Measured" is the iPhone 17e (390 x 844, iOS 27.0) and the company iPhone SE (375 x 667, iOS 27.3), before the change;
"sum" is every other iPhone, worked out and not seen.

**Decided:** the layout screen hides the app's tab bar on every iPhone, and the canvas, the dock and the spaces keep their
sizes. Once the name's line has scrolled away, Usage and Steps say "Home Screen" in the bar, and Layout's bar stays empty.
Undo is the arrow the frames draw. The two go together: Apple's reason for keeping a tab bar is that without it "people can
forget which area of the app they're in", so if the tabs go, the name must come back wherever a person can scroll it away and
nothing else on the screen says it.

**The name in the bar.** The words need 107 points. The room for them, between the buttons, less the 12 iOS keeps on each side:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The bar and the foot of the screen (T-12034), scrolls sideways" data-n="2 3 4 5 6" style="--tw:578px" markdown="1">

| iPhone, text, opened from | Layout, Undo a word | with the arrow | and T-8659's AI button | Usage, Steps, Undo a word | with the arrow |
|---|---|---|---|---|---|
| 17e, default, Projects | 117 | 132 | 76 | 171 | 186 |
| 17e, default, Gallery | 89 | 104 | 48 | 142 | 158 |
| 17e, Accessibility XL, Projects | 97 | 115 | 59 | 156 | 174 |
| 17e, Accessibility XL, Gallery | 60 | 78 | 22 | 119 | 137 |
| SE, default, Projects | 102 | 118 | 62 | 155 | 171 |
| SE, default, Gallery | 72 | 89 | 33 | 125 | 142 |
| SE, Accessibility XL, Projects | 81 | 99 | 43 | 140 | 158 |
| SE, Accessibility XL, Gallery | 43 | 61 | 5 | **102** | 120 |

</div>


The two "word" columns are measured. The others take the arrow to be as wide as More (40 points, 46 at Accessibility XL).

- **Layout stays empty.** By sum some of the drawn phone is on screen at every scroll position, so the drawing says which
  screen it is, and Apple allows that: "If titling a toolbar seems redundant, you can leave the title area empty." The words
  also can't be whole there: they fit in one case of eight with Undo a word, and in none once the AI button lands.
- **Usage and Steps are lists.** The 12 apps of Few pages make over 1,600 points, so the name, the parts and the heading all
  scroll away. There is no + in the bar there, so there is room, and the arrow closes the one cut case.
- **Nothing narrower than 375 points** (Display Zoom) says it: the name would be cut.
- **+, Undo, More, in that order.** The frames draw Undo first, but they never show the part changing. + is there in Layout
  only, and at the left end it comes and goes without moving the other two under a finger.
- **The arrow has a second reason.** Apple warns that a word beside a symbol "can create the illusion of a single action", and
  "+ Undo" reads that way. The Undo on the "Added to Projects" card stays a word (frame 05).
- **Turned down:** a cut or shrunk name in Layout; a shorter word (the row on Projects says "Home Screen"); the three parts
  pinned under the bar, which takes about 48 points from the screens that have least.

**The foot of the screen,** opened from Projects at the default text size, nothing scrolled, in points from the top. The
letters of the dock's names end 12 points under its apps.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The bar and the foot of the screen (T-12034), scrolls sideways" data-n="2 3 4" style="--tw:801px" markdown="1">

| iPhone | the tab bar started at | apps end | names end | with no tab bar |
|---|---|---|---|---|
| SE, 375 x 667 (measured) | 584 | 719 | 731 | scroll 78 and the whole drawn phone shows |
| 11 Pro, 375 x 812 (sum) | 729 | **743** | **755** | foot at 778: names clear by 23, the phone's outline by 9 |
| 17e, 390 x 844 (measured) | 761 | 746 | 758 | foot at 810: names clear by 52 |
| 14 Pro, 15, 15 Pro, 16, 393 x 852 (sum) | 769 | 758 | **770** | foot at 818: names clear by 48 |
| 16 Pro, 17, 18 Pro, 402 x 874 (sum) | 791 | 761 | 773 | foot at 840: names clear by 67 |

</div>


At Accessibility XL the apps ran under the tab bar on all five (17e and SE measured), and on the SE it covered the sixth row
of apps as well. Scrolling didn't settle it: while a finger is on a cell the page doesn't scroll, so an app can't be carried
to a dock that is out of sight. On the SE the drawing is 517 points tall and the room between the two bars was 510, so no
scroll position showed all of it; without the tab bar there are 593.

Where the room could come from, on the 11 Pro, which needs 26 points to clear the names:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The bar and the foot of the screen (T-12034), scrolls sideways" style="--tw:804px" markdown="1">

| Way | Moves the dock up | |
|---|---|---|
| Smaller canvas, 0.72 to 0.68 | 27 | Clears by 1, and not at Accessibility XL. Every widget gets harder to read, and there is a second scale to test |
| Shorter dock, its pads 16 to 8 | 6 | Not enough |
| Less space, the two gaps by the page row 16 to 8 | 16 | Not enough |
| **No tab bar** (chosen) | **49**, and 83 on the SE | Enough, and nothing on the screen changes size |

</div>


**What speaks against it.** Apple asks for the tab bar to stay visible, and our own rule is that a pushed page of Projects
keeps it ([`setup-tab.md`](setup-tab.html)). The cost is one more tap, Back, to reach the Gallery or Settings. It is right here because this is a
canvas a finger works on, not a page to read. The Builder hides the tabs for that reason, and this same screen opened from the
Gallery never had any. T-8659 needs the foot for its text field (frame 13). The tabs go in all three parts, so the foot
doesn't change with the part. On an iPad at a regular width they float at the top and cover nothing, so they stay.

**Seen since, on the iPhone 18 Pro Simulator (402 x 874):** the sums hold there. The apps end at 761 and the names at 773 with
the foot at 840 (796 and 808 at Accessibility XL), and the arrow is as wide as More, 40 and 46 points. The name in the bar is
whole in Usage and Steps from Projects and from the Gallery, at both text sizes, light and dark. The figures and pictures are
in `documents/app/home-screen-layouts.md`, "Seen (T-12034)".

**Not seen yet:** the iPhone 17e and the SE after the change, a 375 x 812 or 393 x 852 iPhone, the largest text size (AX5),
and this screen on an iPad.

### Options for the designer


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Options for the designer, scrolls sideways" style="--tw:1280px" markdown="1">

| Option | What it is | Cost | Risk |
|---|---|---|---|
| **A. Grow the planner in place** (recommended) | Same row, same screen, same file (optional new keys), a new Add flow and the Builder's selection | Medium: the Add flow, the selection's gestures, one optional key and the app box | Low; the file, its reader, its tests and VoiceOver order already exist |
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


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: The picture and the cut, scrolls sideways" style="--tw:842px" markdown="1">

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
   - **two or more** (the same widget placed twice at one size) or **none**: it uses its **Background piece** setting
     (Place in this plan's drawings), a new parameter in Edit Widget beside Widget and Parameter, whose choices are the set's places in words ("Page 1,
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
2. **Tell the designer.** Move the cell in the designer to where the widget really is; the record follows, and the
   widgets redraw. One with a **Background piece** chosen in Edit Widget needs its new one chosen there too.
3. **Tell the widget.** In Edit Widget, choose its **Background piece**, or **On its own**.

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


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: How far a widget can animate, scrolls sideways" style="--tw:960px" markdown="1">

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


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: Options for the background, scrolls sideways" style="--tw:1166px" markdown="1">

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

**A third kind of session: the layout's own.** The AI button in the designer's top bar shows "Home Screen · this
layout's chat" in the place of the panel under the canvas, as the Builder's button shows its project's chat in the
place of Layers or Code (T-8266): the canvas stays above, **Layout** is the way back, and the button is filled while
the chat shows (frame 13). Its tools are today's app-wide ones plus four for the layout, each going through the same code the buttons
use:


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 3. AI in the designer: Evan&#x27;s prompt, end to end, scrolls sideways" style="--tw:498px" markdown="1">

| Tool | What the app does |
|---|---|
| `read_layout` | Gives the layout as data: the grid, the pages, each cell (widget or app, size, place), the free places and the tile sets |
| `propose_screen` | Takes a **screen design file** (below), checks it with the layout's strict reader, and draws it on the designer as a proposal; changes nothing yet |
| `move_cell`, `resize_cell` | The designer's own moves (`LayoutPlacement`), each made at once, each a card with Undo |

</div>


There is no tool that builds a proposal: **Build is the person's tap**, run by the app's own code with no model turn,
so Claude can't build a screen nobody chose. (The first plan listed a `build_screen` tool; the review of the redraw
dropped it.)

**What Claude writes, for Evan's prompt.** "Add three widgets, with red color scheme and an animated, integrated
design that resembles waves, one weather, one time, and one sunset."

1. Claude calls `read_layout` and finds page 1's free places, and `search_gallery` for weather, time and sunset.
2. It calls `propose_screen` with a screen design file: the layout's own schema, at the version the build reads
   (version 1 today; the layout file's version rule in ops/plans/gallery-and-designer-build.md), nothing else.
   - A tile set: kind `waves`; a light palette of pale to mid reds and a dark palette of deep reds, as `#rrggbb`;
     a band every 64 points; length 180 points; height 14; one length a loop; 10 seconds; Moving (the drawing's
     numbers).
   - Three cells: Weather, Medium, row 1, place 1; Time, Small, row 3, place 1; Sunset, Small, row 3, place 3. Each
     names its source (a widget the person has, or a Gallery premade not got yet) and "ground: the page's tile set".
   - The reader refuses any key it doesn't know, so there is no key in which a picture, a URL or code could go. That
     is how the ban on generated images is kept by the app, not only by Claude's instructions.
3. **The mockup, under one card** (frame 13, second panel). The chat gives way to the proposal: the canvas is drawn
   whole again, with the three cells drawn by each widget's own display with its saved sample (no network), the
   waves moving across them (the app draws them a frame at a time, `InAppFrames`), existing cells left as they are,
   and the proposed ones dashed. Under the canvas is one card in AI Everywhere's look (`AIEditCardView`: a 12-point
   corner, a symbol in a sunken square, a headline and one caption; its edge in the accent while it waits, as a tap
   ask's is): "Proposed: 3 widgets, waves in red", "Page 1. Nothing has changed yet." **Build** is the main button,
   filled and full width on the iPhone; **One at a time**, **Change** and **Discard** sit beside it as three quieter
   buttons, in one row under Build on the iPhone (each a symbol over its word) and in Build's own row on the iPad
   (each a symbol beside its word). Change
   brings back the chat with the composer ready; Discard drops the proposal, which changed nothing, so it has no Undo.
   The first drawing's two rows of four equal buttons are gone: one main action, then the others.
4. **Build** (recommended; frame 14). One request: the app gets each Gallery premade once (Get's rule), sets each
   widget's ground to the tile set, writes the layout and the App Group record, and redraws. While it builds, the card
   says "Building 2 of 3: Time" with a bar and **Stop**; each widget turns solid on the canvas as it lands, and Stop
   keeps what is built. The build is the app's own task, checked between changes, so Stop ends it after the change
   in hand (`AIEditSession.stop` cancels a model request, which Build doesn't make). Each change is an app change card
   (`AIEditAppChange`), so Undo all works as it does for the app-wide session. When it is done the card says "Built: 3 widgets
   and their waves" with **Undo all 4 changes** (one for each widget and one for the tile set, newest first, the way
   T-8268's changes undo; `AIEditAppChangesCopy.undoAll`) and **Steps**, which lists the three widgets to add on the
   real Home Screen, then Check the join. The chat keeps a card per change, as today.
   **One at a time**: the same card names the next widget, with **Build Time**, **Stop here** and **Undo this
   change**; the rest stay dashed. Slower, but the person can stop after one, and it suits a session near its 640 KB
   limit.
5. **Then the person changes it** as any layout: drag, drag a corner, the menu's Background, or by asking ("make the
   weather one Large"), which Claude does with `resize_cell` (refused, with the reason, when a size doesn't fit or the
   widget doesn't draw it). The cuts follow.
6. **Open in Builder** (a double tap, or the menu). For a Builder widget, the Builder opens on it. Today's Weather, Clocks and Sun & moon premades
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


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: Options for the AI, scrolls sideways" style="--tw:960px" markdown="1">

| Option | Cost | Risk |
|---|---|---|
| **Mockup first, then Build, with one Undo all** (recommended) | Four tools and the person's Build, a proposal state on the canvas | The proposal and the layout must never be confused: proposed cells are dashed and the card says Proposed |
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
- **Privacy.** The layout and the App Group record stay on the phone; the app sends neither anywhere by itself. A layout
  leaves only when the person sends it: a shared layout (T-12677, [`home-layouts-final.md`](home-layouts-final.html) s4), a backup file, a guide
  picture, or the iPhone's own backup.
  The Place setting is iOS's own widget settings. When the person uses the AI, the layout (cells, sizes, typed app names, the tile
  set) goes to Anthropic with their own key, on Send, as project files do today: the privacy policy draft's Edit with
  AI row and the App Privacy answers gain that line (step 12). No Photos access is added by any of this; a person's
  own photo as a tile set, later, would add a read of the one photo they pick, through the system picker.

## Recommendation

**Grow the planner into the designer; make the background a tile set that belongs to the screen; let the AI propose
then build.**

1. **The designer is the planner's Layout part, grown in place** (redrawn 12-13 from Evan's notes): Add asks Widget
   or App first; Widget opens the Gallery as a picker and takes its size from the widget's own pictures (placed with
   Get, once); App puts in a box whose app is chosen now or later (symbol tiles; real icons are impossible on iOS). A
   selected widget is edited the Builder's way: drag, corner handles, double tap to open, touch and hold for
   Background, Swap and Remove, each also a VoiceOver action. One layout file stays the single record.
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
   person's own layout under one card in AI Everywhere's look, and builds it all at once with one Undo all, or one at
   a time. It never makes or picks a
   picture.

What this costs: 13 board lines, most of them the size of a planner stage. What it risks most: a person moves widgets
and blames the app for broken waves, which is why the fixes are one tap away and the words never promise more than
the record.

## Drawings (step 2)

Maren, T-8652, 2026-12-13; redrawn the same evening from Evan's notes of 5:55 PM ET (#503 c7682079976), which replace
the first ten frames, and reviewed for truth by Pernille (below). Nineteen SVGs in `home-screen-designer/` (18 and 19 added for B1 the same evening), each light above and dark below, written by
`home-screen-designer/draw.py` as geometry and text (no generated image, no outside asset, no SF Symbol file: every
symbol is a stand-in path; the build uses SF Symbols). The interface is the Swiss set (creative/approved.md item 10);
the red waves are widget content from Evan's example, approved for now (creative item 11), as above. AI Everywhere's pieces (the sparkles
button, the chat's head with its way back, the cards, Undo all) follow the approved frames 09 to 23 of
[`builder-code-and-parts.md`](builder-code-and-parts.html) and the code that builds them (`AIEditTopBar`, `AIEditOverBuilder`, `AIEditCardView`).
`python3 -I pywidget/docs/design/home-screen-designer/draw.py --check` tests every text run against every colour it
sits on (4.5:1, or 3:1 for large text), and flags words wider than the room given them in buttons, rows and cards (an
estimate of their width, since an SVG can't measure; the build lays out with SwiftUI).


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: Drawings (step 2), scrolls sideways" style="--tw:839px" markdown="1">

| Screen | iPhone 17e | iPad (11-inch, landscape) |
|---|---|---|
| **Add asks Widget or App first**: two large choices for the tapped place; the dock's Add puts in an app box at once | 01-add-iphone.svg | 02-add-ipad.svg |
| **Widget opens the Gallery as a picker** (T-8774's look, ported): Cancel, Add a widget and the place; search; Filters, Fits here, Premades only (shown once community items exist) and the categories; premades in the Gallery's own order (the catalog's, among those that fit), nothing ringed, with their badges. Then a Yours chip for the person's own widgets (approved for now, creative item 11) | 03-picker-iphone.svg | 04-picker-ipad.svg |
| **A widget's size from its own pictures** (T-8774's size step): Small, Medium and Large as the widget draws them; Large "Too tall here" with Place on page 2; then placed, selected, and "Added to Projects" with Undo | 05-size-iphone.svg | 06-size-ipad.svg |
| **An app as a box**: placed at once with Choose app and Later; choosing is a kind and a typed name, with Icon… for an icon picture (T-8779's findings, in place of the DRAFT box these frames drew before) | 07-app-iphone.svg | 08-app-ipad.svg |
| **A selected widget, the Builder's way**: the ring and corner handles with the first-time hint; a drag with the snap place dashed; a corner drag snapping to Medium with its chip; touch and hold (Open in Builder, Size, Move to, Background, Swap with…, Replace with…, Remove). The iPad adds each gesture's VoiceOver action | 09-selection-iphone.svg | 10-selection-ipad.svg |
| **Background…** (kept from the first drawing): light and dark previews of the page, the kind (Waves; Ridges and Sky later), both palettes, the shape numbers, Still (free, default) or Moving (Pro) | 11-background-iphone.svg | 12-background-ipad.svg |
| **The AI in the designer**: the button in the top bar and the chat in the panel's place; the proposal dashed under one card (Build; One at a time, Change, Discard) | 13-ai-proposal-iphone.svg | 15-ai-ipad.svg (proposal, building, built) |
| **Building it** (T-8660): Building 2 of 3 with Stop; Built with Undo all 4 changes and Steps; One at a time with Build Time, Stop here and Undo this change | 14-ai-build-iphone.svg | in 15 |
| **Check the join** (kept): the step (a picture, They meet, They don't meet), the three fixes and On its own | 16-check-join-iphone.svg | 17-check-join-ipad.svg |
| **An app tile that runs a Shortcut** (B1, T-8779): Choose app with the Shortcut kind, its name and Try it; the tile selected (a ring, no corners); touch and hold with Try it and Icon…; its Steps recipe with Open Shortcuts and I added it | 18-shortcut-iphone.svg | not drawn (no iPad grid is measured); frame 08 has the Choose app row |
| **An icon picture for Add to Home Screen** (B1, T-8779): Icon… with PyWidget's own shapes (approved for now, creative item 11), the screen's waves or a plain colour, Save to Files or Photos; Saved, with the Shortcuts recipe and Good to know; the plan with the icons made | 19-icon-iphone.svg | not drawn |

</div>


The first drawing's frames, old to new: 01 and 02 (the Add sheet with Your widgets, Gallery and Apps tabs) became 01
to 08 (Widget or App, the picker, the size, the app box); 03 and 04 (the selection bar) became 09 and 10 (the Builder's
selection, no bar); 05 and 06 (Background…) are 11 and 12, unchanged but for the top bar; 07 and 08 (the proposal under
the chat with two rows of four buttons) became 13 to 15; 09 and 10 (Check the join) are 16 and 17, unchanged but for the
top bar.

What the drawings decide, and what they leave open:

- **One main action, then the rest.** Add has two choices; the size step has one filled button; the proposal card has
  Build filled and full width, with One at a time, Change and Discard quieter beside it. The selection has no
  buttons at all: gestures, the menu and VoiceOver's actions.
- **The Builder's gestures, said where they differ.** Tap, drag and the corner handles are the Builder stage's, at its
  sizes. Two are new to a canvas: the double tap (on the Builder's stage a double tap on empty stage means <span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span>) and
  touch and hold (the Builder has its moves menu on a Layers row, `BuilderMovesMenu`, not on the stage). The resize
  chip names a size ("Medium") where the Builder's shows points, because a widget has only its three sizes.
- **AI Everywhere is one thing here.** The same button in the same place as on Projects and in the Builder; the chat
  in the panel's place with its way back, as in the Builder; one card in the chat cards' look for the proposal; the
  same "Undo all 4 changes". The layout's chat is still its own session, because only it may change the layout.
- **The picker is T-8774's.** Frames 03 to 06 port its `picker_body()` and `size_body()` (gallery-search/draw.py)
  into this script, checked again against T-8774 on main at 3bf1faa8ec: the same chips, badge, tiles in
  the same order with the same line, and the same size step and words; only the place differs (row 1, place 1 here,
  so Large is too tall because of the Steps widget in row 3, where T-8774's place has apps in rows 5 and 6). It stays a
  port, not a load, because the two scripts' drawing helpers take their arguments differently. The tiles' pictures
  here are stand-ins, and T-8774's own frames 07 and 09 draw the widgets. If T-8774's picker changes, these four
  frames follow it.
- **The iPad shows the iPhone's page**, at the planner's built 72% (`LayoutCanvasMetrics.scale`), with Add, the size
  step and Choose app as a side panel and the layout's chat in the right column, the proposal card pinned at its top.
  No iPad grid is measured, so no iPad Home Screen is designed, and an iPad's widgets draw On its own. Open: whether
  the iPad's Check the join says so (drawn) or is left out of Steps on an iPad.
- **The canvas is drawn on the measured grid** (rows 98 points apart, a Small 166 points), so the cuts on it join as
  the Home Screen's will. The planner's canvas today spaces places 90 points apart with a 158-point Small
  (`LayoutCanvasMetrics`). Step 8 should draw a tiled page at the measured rectangles where the grid is measured, or
  the canvas's join won't match the phone's.
- **The words** follow the approved voice and promise only the record: Check the join asks ("PyWidget can't see your
  Home Screen, so only you can tell"), and no line says PyWidget finds or arranges anything.
- **Next 24 hours** stands for any Gallery premade with three sizes; its bars are a stand-in drawing. **Weather, Time
  and Sunset** are T-8636's tiled premades (`premade/tiled`), not in the Gallery yet; the proposal says "from the
  Gallery" for when they are.
- **Approved for now (creative item 11, #524 c7685071727)**, each said in its frame: the red waves (widget content,
  frames 09 to 19); the Yours chip in the picker (frame 03); the icon-picture shapes (frames 18 and 19). They are
  no longer DRAFT. A later choice may replace them. Any alternate icon of PyWidget's own stays a DRAFT and isn't
  drawn. The picker and its Premade badge are T-8774's look and go to the Investors with T-8774 (frames 03 to 06 say so). Nothing else is new to the
  approved look: every colour, face and component is the Swiss set's or AI Everywhere's.
- **Not decided here**: the symbols (stand-ins for SF Symbols the build picks).

**Pernille's review** (a fresh read on 12-13, for truth against the code, the Builder's real gestures and iOS's
limits) found one High and six Mediums, all fixed in the third commit: the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> menu had dropped the planner's rule
that every move works without a drag (now Size, Move to and Replace with… are in it, and a drag turns the page at the
edge); the composer's line overclaimed; Build was both a Claude tool and the person's tap (now only the tap, run by
the app, with its own Stop); step 9 named the wrong button and missed the session's files; the canvas's scale wasn't
said; DRAFT marks were missing from the frames; and the built waves said Still where the proposal says Moving. Her
Lows (the Get Undo being new, the size previews' source, the app box's reach, the screen's title, where the selection
differs from the Builder, the iPad's words) are fixed in the same commit.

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
2. **Draw the designer's screens for the Investors' look.** Maren. Redrawn 12-13 from Evan's notes: Widget or App,
   the Gallery picker, the size from the widget's pictures, the app box, the Builder's selection, Background..., the
   AI under one card with building and its Undo, and Check the join, iPhone 17e and iPad, light and dark, code-drawn.
   Targets: pywidget/docs/design/home-screen-designer/ (new). Drawn (T-8652): see "Drawings (step 2)" above.
3. **The tile set in the layout file** (after T-8636). Idris. An optional `tiles` key (it raises the file's
   version: the layout file's version rule, ops/plans/gallery-and-designer-build.md, Cross-cutting points), read
   strictly, so a person's own tile sets are kept; `tiles.json` derived from it in place of
   T-8636's hard-coded set; reader tests for both. Targets:
   pywidget/ios/App/Layouts/HomeScreenLayout.swift, pywidget/ios/App/Layouts/HomeScreenLayoutReader.swift,
   pywidget/ios/App/Layouts/HomeScreenLayoutStore.swift, pywidget/ios/Tests/HomeScreenLayoutTests.swift.
4. **Measure three tiles on one clock.** Idris with Wrenna. Three numbered loops (T-7042) placed side by side; a
   screen recording read by script for the frame each shows at one instant. Only an iPhone can show it: the
   Simulator never redraws a `.timer` text, so its loops don't move. The harness and the script are built and tried
   on the Simulator (first frames only); the film goes on the Investors' iPhone list (#422), which holds
   nothing up.
   Targets: pywidget/ios/UITests/TiledLoopUITests.swift (new), pywidget/docs/research/tiled-loop-sync.md (new).
5. **Place in Edit Widget, and Check the join.** Idris. A Place parameter on `ChooseWidgetIntent` (its row
   reads Background piece) whose choices come from `tiles.json`, plus On its own; the two new steps in Steps. Targets: pywidget/ios/Shared/WidgetPlacement.swift,
   pywidget/ios/App/Layouts/LayoutSteps.swift, pywidget/ios/App/Layouts/LayoutStepsView.swift.
6. **Measure the Home Screen grid on every iPhone size.** Idris with Wrenna. One `HomeScreenGridUITests` run per
   size on iOS 27, the table filled. 402 x 874 is measured already (T-7748, iPhone 18 Pro Simulator, iOS 27.2) and
   lands with T-7748, so this line covers the sizes after it. Targets:
   pywidget/ios/App/Layouts/HomeScreenGridTable.swift, pywidget/ios/UITests/HomeScreenGridUITests.swift.
7. **T-8657: Add asks Widget or App, the size from the widget's pictures, and the app box.** Idris. Frames 01, 02 and
   05 to 08.
   - Build: a new Add flow in place of "Add here..." (today's `LayoutAddSheet`, inside `LayoutEditorView.swift`,
     moves to its own file and is replaced): the two choices; Widget opens the picker (T-8777 puts the
     searchable Gallery there; until it lands, the person's widgets and today's Gallery list stand in, in the same
     sheet); then the size step, as T-8774 draws it: a Gallery premade's own drawing per family (`GalleryPreview`), a
     person's own widget's one saved drawing laid out at each family it claims (`LayoutWidgetLibrary.Entry`
     holds one tree; the families come from that tree, `ProjectParts.families`, not from the manifest); nothing runs. A size that doesn't fit says why,
     from `LayoutPlacement.adding`'s refusals (`edge`, `occupied`), and offers the next page with room. Place adds the
     cell where the person tapped; a Gallery widget not in Projects goes through `GalleryGet` once and shows the Get
     card with Undo. That Undo is new (Get has none): it takes away the cell, and the copy too only if the copy hasn't
     been opened or changed since; otherwise it keeps the copy and says so. App puts in an **app box** at once: a new layout
     item with no kind and no name, read strictly, which Choose app turns into today's tile (kind and typed name). A
     file with a box in it is written at the next version (version 2 if the box is the first new key to land; the
     layout file's version rule in ops/plans/gallery-and-designer-build.md), so an older build refuses it as made by
     a newer PyWidget (`newer_version`) rather than as damaged (`bad_cell`); a file without one is written at the
     version its other keys need (version 1 when it has none). Add in the dock is
     always an app box. Steps words a box as "Put any app you like at row 1, place 1", and its progress mark is kept
     by place (today's marks need a tile's name, `HomeScreenLayout.swift`). Every reader of app tiles learns the box:
     the guide pictures, Usage (the guess and its view), the presets and the debug layout.
   - Files: pywidget/ios/App/Layouts/LayoutAddSheet.swift (new), pywidget/ios/App/Layouts/LayoutEditorView.swift,
     pywidget/ios/App/Layouts/LayoutEditorModel.swift, pywidget/ios/App/Layouts/LayoutWidgetLibrary.swift,
     pywidget/ios/App/Layouts/HomeScreenLayout.swift, pywidget/ios/App/Layouts/HomeScreenLayoutReader.swift,
     pywidget/ios/App/Layouts/LayoutSteps.swift, pywidget/ios/App/Layouts/LayoutStepWords.swift,
     pywidget/ios/App/Layouts/HomeScreenGuide.swift, pywidget/ios/App/Layouts/LayoutUsageGuess.swift,
     pywidget/ios/App/Layouts/LayoutUsageView.swift, pywidget/ios/App/Layouts/LayoutPresets.swift,
     pywidget/ios/App/Layouts/LayoutEditorDebug.swift, pywidget/ios/App/Gallery/GalleryGet.swift,
     pywidget/ios/App/Gallery/GalleryPreview.swift. (Lane b41 holds `HomeScreenGuide.swift` now; the line waits for
     it or takes it after.)
   - Tests: HomeScreenLayoutTests (an app box written and read back at its raised version; a box with a name or
     kind refused; a file without a box keeps the version before), HomeScreenPlacementTests (the sizes offered are those the widget draws, each marked when it has no
     room; Add in the dock gives a box), HomeScreenStepsModelTests (a box's step words), and a new
     pywidget/ios/UITests/LayoutDesignerUITests.swift: tap a free place, Widget, a size, and the cell is there and
     selected; App, Later, and the box is there; Choose app turns it into a named tile; a Gallery premade placed and
     undone at once leaves no copy in Projects.
   - Done when: test: land:xc; seen: each on the iPhone 17e Simulator, light and dark; docs page
     documents/app/home-screen-layouts.md.
8. **T-8658: A selected widget, edited the Builder's way.** Idris. Frames 09 and 10.
   - Build: the panel's arrows, Move menu, Swap and Replace buttons go; the selection is the Builder's ring and four
     corner handles at its sizes (2-point ring 2 points out, 10-point dots, 44-point squares: `BuilderCanvasView.ring`
     and `resizeHandle`, `BuilderCanvasModel.handleSide`). A finger on a widget is claimed as it goes down
     (`DragGesture(minimumDistance: 0)`, the Builder's `touchGesture`), so the page scrolls only from empty places; a
     tap selects; past 8 points it moves, snapped by `LayoutCanvasMetrics.snapped`, the snap place dashed, ending in
     `LayoutMove.to` (a swap over a taken place, never a cover). A corner drag resizes through one new pure function
     (`LayoutResize`: the corner, the finger's travel and the metrics give the nearest family the widget draws that
     has room, the opposite corner kept, else nothing); the ring shows it and a chip names it, and the cell changes
     when the finger lifts (one Undo step). A double tap opens a Builder design in the Builder and anything else on
     its project's page. Touch and hold opens a menu with every move: Open in Builder (or Open), Size ›, Move to ›,
     Background › (Its own, or the page's tile set), Swap with…, Replace with…, Remove (destructive), so ADR-013
     s1.6's rule (every move without a drag) still holds without the button row; ADR-013 gets a dated line saying
     so. A drag held at the canvas's side edge turns the page, and a drop on a page chip moves it there. An app tile
     drags and has the menu (Choose app, Move to ›, Swap with…, Replace with…, Remove), no handles. The first-time hint shows once, as `BuilderStage.firstPinchHint` does. VoiceOver keeps every move as
     an action and adds Open in Builder and Background; Larger and Smaller step only through families the widget
     draws, and keep today's rule for room (they may slide the widget up or left), where a corner drag keeps the
     opposite corner.
   - Risk to settle first: a menu on touch and hold and a drag that claims the finger at once share one finger. iOS's
     own Home Screen does both (hold for the menu, move to drag). If SwiftUI's `contextMenu` and the drag fight on the
     Simulator, the menu comes from a UIKit `UIContextMenuInteraction` in a representable, as the Builder's pinch is a
     UIKit recognizer (`BuilderStagePinch`). When the menu takes the touch the drag ends without `onEnded`, so the
     lift is read from a `GestureState`, as the Builder's `fingerDown` is. The double tap follows the Builder's empty
     stage: selection happens on the drag's end and `.simultaneousGesture(TapGesture(count: 2))` opens, so a single
     tap is never held back waiting for a second (`BuilderCanvasView.swift`, with its note on XCUITest's quick double
     tap).
   - Files: pywidget/ios/App/Layouts/LayoutEditorView.swift, pywidget/ios/App/Layouts/LayoutEditorModel.swift,
     pywidget/ios/App/Layouts/LayoutPlacement.swift, pywidget/ios/App/Layouts/LayoutCanvasMetrics.swift,
     pywidget/ios/App/Layouts/LayoutResize.swift (new).
   - Tests: pywidget/ios/Tests/LayoutResizeTests.swift (new: each corner of a Small, Medium and Large; a Builder
     design never reaches Large; no room gives nothing and leaves the layout as it was), HomeScreenPlacementTests
     (Larger and Smaller skip families not drawn), and LayoutDesignerUITests: drag to a free place and onto a taken
     one (they swap); a corner from Small to Medium; a double tap opens the Builder on a Builder design; touch and hold
     lists the seven items; each VoiceOver action ends at the place or size its gesture names.
   - Done when: test: land:xc; seen: each on the iPhone 17e Simulator, light and dark; docs page
     documents/app/home-screen-layouts.md.
9. **T-8659: The layout's AI session: its button, its chat in the panel's place, and the proposal under one card.**
   Idris, reviewed by Pernille. Frames 13 and 15.
   - Build: the AI button in the designer's bar, in Layout only, left of the +, Undo and More pill (in Usage or Steps it
     would cut the name the bar says once scrolled, T-12034; frame 16 draws it in Steps and is to be corrected), with the
     same Pro rule as everywhere; not `AIEditTopBarButton` (which opens a sheet) but the Builder's in-panel button
     (`AIEditBuilderTopButton` with `AIEditInPanel.tapped` and `shows`), filled while the chat shows. It shows the
     layout's own session in place of the panel under the canvas, held and hidden as the Builder's is
     (`AIEditOverBuilder.Shown`), with Layout as the way back; the canvas fits the room above. The session is a third
     scope (`AIEditScope` has `project` and `app` today), saved under its own key (`AIEditSaved` keys sessions by
     project id or the app's), listed in Sessions, and given its own instructions. The tools
     `read_layout` and `propose_screen`; the screen design file read by the layout's strict reader (unknown keys
     refused, so no picture, URL or code can be in it). A proposal is its own value, never the layout: the canvas draws
     its cells dashed over the person's layout from saved samples, and one new card kind, the proposal, in
     `AIEditCardView`'s look (the headline, one caption, the accent edge while waiting), with Build
     (`borderedProminent`) and One at a time, Change and Discard beside it. Change shows the chat with the composer
     ready; Discard drops the proposal. The proposal outlives the chat being hidden.
   - Files: pywidget/ios/App/AIEdit/AIEditLayoutTools.swift (new), pywidget/ios/App/AIEdit/AIEditAppWide.swift,
     pywidget/ios/App/AIEdit/AIEditCardView.swift, pywidget/ios/App/AIEdit/AIEditOverBuilder.swift,
     pywidget/ios/App/AIEdit/AIEditSaved.swift, pywidget/ios/App/AIEdit/AIEditSession.swift,
     pywidget/ios/App/AIEdit/AIEditSessionsList.swift, pywidget/ios/App/AIEdit/AIEditInstructions.swift,
     pywidget/ios/App/Layouts/LayoutProposal.swift (new, pure), pywidget/ios/App/Layouts/LayoutEditorView.swift.
   - Tests: pywidget/ios/Tests/AIEditLayoutToolsTests.swift (new: propose_screen refuses an unknown key, a cell that
     doesn't fit and a size the widget doesn't draw; a proposal leaves the layout file byte for byte; Discard too),
     and pywidget/ios/UITests/AIEditLayoutUITests.swift (new): with a stand-in AI (`AIEditFakeAnswer`) returning
     Evan's waves proposal, the button shows the chat, the proposal is dashed with its card and four buttons, and
     Layout goes back.
   - Done when: test: land:xc (the stand-in returns Evan's waves proposal and the mockup shows it); docs page
     documents/app/home-screen-layouts.md.
10. **T-8660: Build, one at a time, and one Undo.** Idris, reviewed by Pernille. Frames 14 and 15.
    - Build: `move_cell` and `resize_cell` (Claude's, each at once with Undo), and the person's Build, which has no
      tool: the app's own code, with no model turn, makes the proposal's changes in order through the same functions
      the gestures use, each Gallery premade got once (`GalleryGet`), the tile set written with the layout and the App
      Group record. It runs as a cancellable task checked between changes; the card shows "Building 2 of 3: <name>", a
      bar and Stop, which ends it after the change in hand and keeps what is built (`AIEditSession.stop` cancels only a
      model request). Each widget turns solid as it lands, and each change is an `AIEditAppChange` card, so
      `undoApp(all:)` takes back the request. Done, the card says what
      was built, with Undo all N changes (`AIEditAppChangesCopy.undoAll`, newest first) and Steps. One at a time builds
      one widget per Build <name>, with Stop here and Undo this change.
    - Files: pywidget/ios/App/AIEdit/AIEditLayoutTools.swift, pywidget/ios/App/AIEdit/AIEditAppChanges.swift,
      pywidget/ios/App/AIEdit/AIEditCardView.swift, pywidget/ios/App/Layouts/LayoutEditorModel.swift.
    - Tests: pywidget/ios/Tests/AIEditLayoutBuildTests.swift (new: Build makes four changes and Undo all restores the
      layout file and Projects byte for byte; Stop after the first keeps one; One at a time; a second Build of the same
      premade makes no second copy), and AIEditLayoutUITests: Evan's waves prompt built, then undone, with the
      stand-in AI.
    - Done when: test: land:xc; seen: Evan's waves prompt built and undone on the iPhone 17e Simulator with a
      stand-in AI; docs page documents/app/home-screen-layouts.md.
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
- **The gestures fight.** Touch and hold for the menu, a drag that claims the finger at once, a double tap and the
  page's scrolling all start on one finger. The Builder already settles tap, drag and corners this way; the menu and
  the double tap are new to a canvas (T-8658 tries them on the Simulator first, with UIKit's context menu as the
  fallback). If a double tap delays every single tap's selection too much, Open stays in the menu and VoiceOver only.
- **The timer-mask method is refused in review** (2.5.1). Then the waves are Still everywhere, which still join.
- **Battery.** If an hour of three moving tiles costs visibly more than the still form, Moving stays a choice.

## Sources read

[`pywidget/docs/decisions/ADR-013-home-screen-layouts.md`](adr-013-home-screen-layouts.html); `documents/app/home-screen-layouts.md` (the layout file, the
canvas, Steps, the guide pictures, the measured grid); `pywidget/ios/App/Layouts/HomeScreenGridTable.swift`;
`documents/app/gallery-get.md`; `documents/app/ai-edit.md` and [`ops/plans/ai-everywhere-handoff.md`](../company/ai-everywhere-handoff.html);
`pywidget/ios/App/AIEdit/AIEditBuilder.swift` (main and `builder-gaps/integrate2`);
`pywidget/docs/research/widget-survey/gaps.md` (live-clock, change-transition, the timeline budget);
[`ops/plans/T-8096-animated-premades.md`](../company/t-8096-animated-premades.html) and `documents/app/animation-premade.md` on `builder-gaps/integrate2` (T-8096
is not on main yet); [`pywidget/docs/research/widget-animations.md`](widget-animations.html), `widget-animation-limits.md`,
`L2-refresh-budget.md`, `L4-view-dsl.md`; [`research/ios27-widgets.md`](../research/ios27-widgets.html); `pywidget/ios/Shared/Animation/TreeAnimation.swift`;
`pywidget/ios/Shared/WidgetPlacement.swift` (`ChooseWidgetIntent`); `pywidget/python/pywidget_ui/__init__.py`
(`Animation`'s drawn kinds); `pywidget/python/pywidget_builder/ready.py`; `pywidget/docs/research/premades-builder/`
(weather, clocks, sun); WidgetKit's interface in Xcode 27's iPhoneOS SDK.

For the 12-13 redraw: Evan's notes (#503 c7681845644 and c7682079976); `ops/plans/gallery-and-designer.md` (lane a3's
branch, bed8c17cad); `pywidget/ios/App/Builder/BuilderStage.swift`, `BuilderCanvasView.swift` (the ring, the handles,
the touch gesture, the readout, the empty stage's double tap), `BuilderCanvasModel.swift` (`moveDistance`,
`handleSide`), `BuilderMoves.swift`, `BuilderLayerRow.swift` (`BuilderMovesMenu`); `ADR-008-builder.md` s7 and s13;
`pywidget/ios/App/Layouts/LayoutEditorView.swift`, `LayoutEditorModel.swift`, `LayoutPlacement.swift`,
`HomeScreenLayout.swift`; [`builder-code-and-parts.md`](builder-code-and-parts.html) Part B and its frames 09 to 23;
`pywidget/ios/App/AIEdit/AIEditTopBar.swift`, `AIEditOverBuilder.swift` (T-8266), `AIEditCardView.swift`,
`AIEditAppChanges.swift`, `AIEditSession.swift` (Stop).
{% endraw %}

</div>
