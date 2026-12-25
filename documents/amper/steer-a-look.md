---
layout: "default"
title: "Steer a whole look (T-12938)"
section: "documents"
description: "#643 has four questions open. Where this design hangs on one, it says [Q1] to [Q4]. No build step waits for an answer."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/steer-a-look.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/steer-a-look.md</code></span></div><h1>Steer a whole look (T-12938)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-25. A design; nothing here is in the app. The pictures come from a working model in `steer-a-look/`:
`steer.py` changes a real design file, the app's own reader and compiler accept the result, and `draw.py` draws it in
HTML. They aren't iPhone screenshots, and their text is a little wider, so it cuts off sooner. This is step C of
[`free-look/palette-plan-checked.md`](palette-plan-checked.html).

Jeremy, #643, 2026-12-24: "the theme should be completely customizable and steerable into however the User wants. There
shouldn't be preset options", with "complete freedom over visual design as a key tenet".


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" data-n="3" style="--tw:669px" markdown="1">

| Asked | Answer | Section |
|---|---|---|
| Steerable any way | By hand, in words, or by showing it on one layer. All three can change any row on any layers | 1 |
| No preset options | Nothing is named and nothing is on offer. A steer is an amount, and starts from the widget as it is | 1 |
| One light for every shadow | A sun you drag around the widget | 2 |
| What each part did; undo one | A list with a switch for each part, and each layer inside it | 3 |
| Keep a layer out | "Leave Alone" on a layer or a group | 3 |
| Deep widgets; a person's own setting | Every layer at any depth. A color that Setup or data gives is never touched | 4 |
| What it stores and costs | Ordinary rows, and one new kind of color | 5 |

</div>


**#643 has four questions open.** Where this design hangs on one, it says **[Q1]** to **[Q4]**. No build step waits for an answer.

## How it is today

Read on main at e0e959e1f7.

- The Builder changes one layer at a time. Only the theme button reaches the whole widget, and it is going (T-12808).
- **A theme can't steer.** Most layers in our widgets name their own color. I changed the theme's text color to red and
  compiled: nothing changed in Weather, Quote or Countdown, 3 lines in Steps and Clocks, 6 in Storage, 8 in Dice. So a
  steer has to change the layers.
- Each change is a save: `change(_:say:)`, `commit()` and one Undo (`BuilderCanvasModel.swift` 747, 780, 1224).
  `documents/app/builder-canvas.md` has 60 ms on the Simulator and 1.58 s on an Investor's iPhone (build 19). That is too
  slow for each step of a drag.
- Edit with AI lands a change at once, with "Undo this change" after (`AIEditAppChanges.swift` 150).
- A ready shadow has three sizes and falls straight down. Its own place and softness is T-12930.
- A color is a role, or a hex with a dark twin, never both (`design.py` 403).

## 1. Three ways in, one engine



**By hand: "Whole widget",** from the widget's own row in Layers, beside T-12928's rows. The widget stays in sight above.

- **Every color** is a wheel. The middle is the widget as it is. Drag any way, as far as you like: toward orange is
  warmer, toward blue is cooler, and so is every direction between. Beside it: Paler to Stronger, Less contrast to More.
- **Space and shape:** Tighter to Looser, Squarer to Rounder. The middle is always now.
- **One Light for Every Shadow** (section 2).
- **Any Other Row, on Every Layer** lists every row the Builder has (letter weight, typeface, line width, see-through and
  the rest), then which layers. This keeps the sheet from being a list of what we thought of.
- **Hold to see before** shows the widget as it was. Undo takes back a whole drag.



**In words:** Edit with AI turns the request into the same moves, so words can ask for any direction, such as "a rainy
evening". The change shows on the widget first, with **Keep** and **Put It Back**. A name such as "Rainy evening" is only
the title of that answer; it isn't kept as a look or offered again. Without a key, the other two ways do everything here.



**By showing it:** change one layer any way, then **Do the Same to the Rest**, offered in that layer's settings until you
leave it. It copies the change, not the color: orange turned to plum turns every other color as far, and white stays white.

**Under all three: five moves,** each on any row and any set of layers.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Three ways in, one engine, scrolls sideways" style="--tw:645px" markdown="1">

| Move | Does | "Warmer", "softer", "tighter" |
|---|---|---|
| Color | Pushes toward any direction or color; stronger, paler, more or less contrast | Warmer: 65° at any amount |
| Scale | Multiplies a number | Tighter: gaps and margins × 0.8 |
| Step | Up or down an ordered list | Softer may take one weight off |
| Set | Writes one value | Softer may set rounded letters |
| Light | Turns, lengthens, softens or darkens shadows | – |

</div>


"Softer" isn't one thing, so by hand there is no Softer control. In words it becomes several parts, each listed and each
with its own switch. Colors move in OKLab, a color space where equal steps look equal.

A steer starts from the widget as it is now. **[Q4]** settles only how plain a new widget is before that.
**[Q1, Q2]** "Match my Home Screen" would be one more source for the same moves. This page doesn't draw it.

## 2. One light



A sun sits on a ring around the widget. Drag it and every shadow turns away from it. Below: Shorter to Longer, Sharper to
Softer, Fainter to Darker, and **Give Another Layer a Shadow**.

- It writes each shadow's own place, softness and color, so it needs T-12930. Nothing about a light is stored: one layer's
  shadow can still be set by hand after.
- The compiler draws a shadow after the layer's own turn, so only the turns *around* a layer are corrected for. A layer
  inside something that turns with data stays as it is and is listed under "Stays".
- On a dark ground a shadow barely shows (picture 03, dark). The sheet then says "Shadows are hard to see on a dark widget."

## 3. What it did



**Parts, not layers.** Lines are grouped by what changed: Ground, Backs, Words, Symbols, Shapes and Lines, each by its old
color, then Corners, Gaps, Margins, Letter weight, Typeface, Shadows. In picture 07, Dice has 243 layers and 15 lines.

- **A switch undoes one part.** Later steers stay, because the widget is worked out again from the start without that
  part. `check.py` tries it on seven widgets: a part switched off goes back, it stays off when an earlier steer's part
  goes too, and with every part off the whole design is the start, byte for byte.
- **A part is named by the color its rows have in the start,** not by the color a steer gave them. Named the other way, a
  part that was off came back on when an earlier one was switched off (found by Idris).
- **Open a part** for its layers, each with a switch.
- **Your own later edit wins.** A row changed by hand after a steer is left as it is by any switch. So is one changed
  by Edit with AI, in the Code tab or on another device (section 5).
- **Leave Alone** is on a layer's menu and in this list. On a group it covers everything inside. It lasts until it is
  turned off, and it stops steers only: the layer can still be edited.
- **Warning colors stay** (success, warning, danger), since they mean something. A switch at the
  foot of the list steers them too: "Colors That Say Something" (not drawn).

**Hard to read.** A steer never quietly changes a color it was asked for. It counts words under 4.5 to 1, light and dark,
in every option a setting offers and every state, and says "6 Layers Now Hard to Read, Show". Show offers a color of the
same hue, and Keep Mine. Drawing "old arcade machine" found the real case: the new dark ground made the amber "Last read"
line 3.1 to 1. It shows only when data is old, so a person wouldn't have seen it. In words, Claude gets the same count
and mends what it may first. Warning colors and layers left alone stay, so the card counts them: all 11 in picture 05.
Words with no color of their own count too, in the theme's color. Words on a fade wait for T-12810.

## 4. Deep widgets and a person's own colors



- **Every size, every state, every depth.** Dice is 12 levels deep, the most a design may have, and most of it isn't
  showing at any one time. All of it is steered. "This Size Only" is a switch at the foot of the list (not drawn).
- **Inner corners follow outer ones:** no rounder than the outer corner less the gap, or half the layer's short side.
- **See-through and turns add up** through groups, so those are set only on the layers picked, never on a group *and* its
  insides.



**A color from Setup, Edit Widget or data is never steered,** nor its fallback, nor the choices on offer. It is listed
under **Stays** with who gives it. To change it, a maker opens Setup from that line. The order stays as it is: a copy's own
pick, then Setup's value, then the default. Words over such a color are checked against every choice.

**Also under Stays:** a row that follows a value (T-12796), with its fallback; a layer drawn by its own Python, whose colors are
in code; and the colors inside a chart's series, until T-11480.

**A linked copy** (T-12796's second half): a steer gives that copy values of its own, so those rows no longer follow the
original. The sheet says so and offers to steer the original instead.

**What the app's engine does and the model doesn't:** a design with several displays, all of them; parts set for one size
only; amounts held to the lowest and highest the row may have, with an amount that isn't a number refused; the
design's own theme, not always Paper and Studio.

**[Q3]** Someone else's widget: this works on a copy you own, as any edit does. Whether a widget may be steered when its
maker didn't offer it waits for the answer.



## 5. What it stores and costs

**In the design: ordinary rows.** Numbers, weights and typefaces are saved as if set by hand. No new top-level key.

**One new kind of color: a color that keeps its role,** `{"role": "text.secondary", "color": "#5c4a3a", "dark": "#c9b8a6"}`.
It draws the color. The role is for the two times iOS or a person changes the rules:

- **Tinted and Clear.** iOS draws by strength, not color. A role keeps its strength (second-level text is 66%); a bare
  color goes to full, and everything flattens to one level.
- **Increase Contrast.** The color moves as far as its role would.



The drawing keeps today's color with the role's name beside it. An older app's Builder won't open a design that has one, and
says "It may come from a newer PyWidget" (T-11480's words). Undoing the parts brings back the plain roles.

**Beside the design, on the phone only:** the steers in order, the start, and what is left alone, in Application Support
next to `builder-copies` (`BuilderCopies.swift`). It isn't in an export, a backup or a shared widget. There the widget
looks the same, but the list is empty and "Leave Alone" is forgotten. That is a loss, and I chose it over a design file
that carries its own history.

**When the design changed somewhere else** (Edit with AI, the Code tab, an iPad), the record would be out of date, and the next
switch would wipe that change. So the record holds a fingerprint of its last result, and a switch looks at it first:

- **Same layers, other values:** the change goes on the end of the list as one more entry, and it wins. It never goes into the
  start, or the steers would move it a second time.
- **Layers added or gone:** today's design is the new start and the list is empty. It says "The layers changed, so this list
  starts again."
- A linked copy's own-value marks are left out of the fingerprint, since every save writes them again.

**Measured with the model,** a full warmer, 20% tighter and rounder, on one Mac:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 5. What it stores and costs, scrolls sideways" data-n="2 3 4" style="--tw:746px" markdown="1">

| Widget | Layers | Changed | Lines | Design | Drawing it sends |
|---|---|---|---|---|---|
| Sticky Note | 5 | 4 | 6 | same | same |
| Habit Streak | 12 | 9 | 7 | same | same |
| To-do Note | 12 | 9 | 10 | same | +1% |
| Steps | 115 | 72 | 11 | +4%, +9% with roles | +19% |
| Weather | 167 | 117 | 14 | +5%, +12% | +22% |
| Countdown | 159 | 136 | 8 | +5%, +11% | +28% |
| Dice | 243 | 190 | 17 | +5%, +13% | +23%, to 192 KB of the 512 KB allowed |

</div>


- The drawing's growth is hex colors in place of role names. With the role kept it will be a little more; not measured.
- **Compile time:** no change I could see on a quiet Mac (Weather 37 ms, Dice 80 ms before and 79 after).
- **While a finger drags,** nothing is saved. The engine runs at each step, and the app compiles and draws the newest result
  as often as the phone can, keeping the last picture until the next one is ready. When the finger <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> it saves once: one
  save, one Undo. This shows corners, gaps and weights too, and `commit()` already lets a newer design replace a waiting
  one. How often a picture comes on an iPhone isn't known: the 1.58 s was the whole way from lift to drawing, never split up.
  Step 9 measures it before the sheet is built. Only if that is too slow, Swift recolors the drawing it already has, matching
  each piece to its layer by `k`; that can show colors and nothing else.
- **Widget memory** (30 MB) isn't measured either. The likely cost is shadows: a soft one needs its layer drawn off
  screen, and by arithmetic a full Large widget is about 5 MB. One Light adds no shadow by itself. Step 6 measures it.

## 6. Reading it another way

- **VoiceOver:** the wheel is one control: "Every color, toward orange, 80 percent". Two adjustable values, Direction and
  How far, are in its actions. The sun is "Light from the upper left", adjustable by 15°. A line in the list reads "Words,
  dark brown to red brown, 20 layers, on", which also tells three Words lines apart. "See before" is a toggle there.
- **Largest text:** the wheel goes above its sliders and slider ends stack. The widget keeps its place; the sheet scrolls.
- **Reduce Motion:** the widget changes with the finger in any case. Hold to See Before switches with no fade.
- **Color blindness:** direction is always written in words, never shown by the wheel alone.

## 7. Tried and dropped


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 7. Tried and dropped, scrolls sideways" style="--tw:640px" markdown="1">

| Tried | Why not |
|---|---|
| **A `steer` in the design, worked out when the widget compiles** | One layer's color would no longer be what its row says. Older apps refuse the file. Python kept from the design would need the engine |
| **One table for the widget: "this role is now this color"** | Smallest file. But it can't leave one layer alone or undo one, and a hex color has no role |
| **Ten fixed sliders and nothing else** | Clear, and still a box. Kept as the top of the sheet, with "Any Other Row" and "Do the Same" to get out of it |
| **Claude rewriting the design file** | Can touch anything, so nobody can list what it did or undo a part. Slow on 243 layers |
| **Plain hex colors** | Tinted goes flat (picture 09) |
| **Copying a hand change exactly** | Made every color one plum. Copying its full change in lightness turned white words gray |
| **Undo a part by putting its last value back** | Wrong as soon as a later steer has touched the same row |
| **Quietly holding colors at 4.5 to 1** | Then the wheel stops moving and nobody says why |

</div>


## Build steps

Each is one board line. Every file not marked new is on main. **Held** means a session had it changed in its own copy at
6:03 AM ET on 12-25; bold marks the five files the Builder work is known to hold. Paths are under `pywidget/` except `documents/`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Build steps, scrolls sideways" data-n="1 3" style="--tw:1251px" markdown="1">

| # | Line | Size | Files | Needs | Held |
|---|---|---|---|---|---|
| 1 | **The engine:** five moves, parts, undo one, leave alone, "stays", hard to read | M | `ios/App/Builder/SteerColor.swift`, `Steer.swift` (both new, with links in `ios/Core/Sources/PyWidgetCore/`, as its neighbors have); `ios/Tests/Core/SteerTests.swift` (new); `tests/builder/steer_cases.json` (new, written from `steer.py`) | – | none |
| 2 | **A color that keeps its role** | M | `python/pywidget_builder/design.py`, `compiler.py`, `catalog.py`; `ios/Core/Sources/PyWidgetCore/BuilderDesignReader.swift`; `ios/Shared/TreePaint.swift`; `tests/builder/test_paint_keeps_role.py` (new); `documents/app/builder-blocks.md` | T-12926, T-11480, T-12796 | **compiler.py, catalog.py**, design.py, BuilderDesignReader |
| 3 | **Show it while dragging:** begin, preview, end; compile and draw without saving; one save, one Undo | M | `ios/App/Builder/BuilderSteerPreview.swift` (new); `ios/App/Builder/BuilderCanvasModel.swift`; `ios/Tests/BuilderSteerPreviewTests.swift` (new) | 1 | **BuilderCanvasModel** |
| 4 | **"Whole widget" by hand** | L | `ios/App/Builder/BuilderSteerPanel.swift`, `BuilderSteerWheel.swift` (both new); `ios/App/Builder/BuilderCanvasView.swift`; `ios/UITests/BuilderSteerUITests.swift` (new); `documents/app/builder-canvas.md` | 2, 3, 9, T-12928 | **BuilderCanvasView** |
| 5 | **"What it did", Leave Alone, and the record,** with changes made elsewhere and linked copies | L | `ios/App/Builder/BuilderSteerList.swift`, `BuilderSteerStore.swift` (both new); `ios/App/Builder/BuilderLayerRow.swift`; `ios/Tests/BuilderSteerStoreTests.swift` (new) | 4 | BuilderLayerRow |
| 6 | **One light,** and widget memory with 0, 5 and 20 soft shadows on the iPhone SE | M | `ios/App/Builder/BuilderSteerLight.swift` (new); `ios/App/Builder/Steer.swift` | 5, T-12930, T-12931 | none |
| 7 | **Do the Same to the Rest** | S | `ios/App/Builder/BuilderSteerSame.swift` (new); `ios/App/Builder/BuilderStylePanel.swift` | 5 | BuilderStylePanel |
| 8 | **In words:** one tool, shown before it lands | M | `ios/App/AIEdit/AIEditSteerTool.swift` (new); `AIEditTools.swift`, `AIEditOverBuilder.swift`, `AIEditChatView.swift`, `AIEditBuilder.swift` there; `ios/Tests/AIEditSteerTests.swift` (new); `documents/app/ai-edit.md` | 5, T-12809 | **AIEditBuilder** and the other three |
| 9 | **Measure a drag on the company iPhone SE:** the engine, the compile and the drawing, each on its own | S | `ios/Tests/BuilderSteerTimeTests.swift` (new); `documents/app/builder-canvas.md` | 3 | none |

</div>


**Order.** 1 can start now and touches nothing anyone holds. Then 3, then 9, before the sheet is built on it; 2 can run beside
any of them, once what it needs is in. 4 then 5. After that 6, 7 and 8 share no file with each other.

**Held files get small hooks only:** three calls in BuilderCanvasModel (3), one case in BuilderCanvasView (4), one paragraph
in AIEditBuilder (8). Step 2 is the exception: it changes both readers and compiler.py for real, so it waits for T-11480 and for
the Follows rule (T-12796), which is changing the same files.

**"Hard to read"** shares its check with T-12810. Whichever is built second uses the first one's.

## Test plan


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Test plan, scrolls sideways" style="--tw:512px" markdown="1">

| Case | Where |
|---|---|
| The Swift engine gives what `steer.py` gives, on seven widgets and six steers | 1, on the Mac |
| **One part off, a later steer still on; every part off is the start, byte for byte.** This one catches the likeliest mistake | 1, on the Mac |
| A left-alone group is the same at every depth; `_from` rows, fallbacks and choices are the same | 1, on the Mac |
| A color with its role: right color in full color, the role's strength in Tinted and Clear; a design without one compiles to the same bytes; both readers agree | 2, on the Mac and by eye |
| The preview's last picture is the saved picture, piece by piece; nothing is saved before the lift | 3, in the app |
| Drag, lift, one Undo; close and open the Builder: the list is still there | 4 and 5, on screen |
| **Edit with AI changes a color, then one switch is turned: that color is still there.** Step 5 isn't done without it | 5, in the app |
| A shadow inside a tilted note falls the same way as one outside | 6, by eye |
| "Warmer, but leave the temperature alone": the temperature is the same, Put It Back leaves no trace | 8, with a made-up answer |
| The engine under 16 ms at each step, and how often a new picture comes; memory under 30 MB | 9 and 6, iPhone SE |

</div>


The control always moves with the finger. The widget under it follows as often as the phone can draw it.

## Open questions

**For the Investors, already on #643:** Q1 and Q2 (where matching comes from, and what can match), Q3 (a widget that isn't
yours), Q4 (how plain Paper is). Nothing new here needs them.

**Least sure of:**

1. **The list stays on the phone.** Send a widget to your iPad and "What it did" is empty there. Saving it in the project is
   possible later, but then a shared widget shows its maker's every try.
2. **How often a new picture comes while dragging.** Compiling at each picture keeps one thing that knows how a row looks.
   If an iPhone SE is too slow for it, colors move live and the rest shows at the lift.
3. **Warning colors stay by default.** It keeps their meaning, and it is also what made "Last read" hard to read.
{% endraw %}

</div>
