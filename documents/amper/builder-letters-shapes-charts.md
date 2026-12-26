---
layout: "default"
title: "New letter, shape, picture and chart options in the Builder"
section: "documents"
description: "T-12374, Idris, 2026-12-23. One design for twelve lines (T-12339 to T-12349, and T-12351) from Maren&#x27;s Builder stress test (T-8908). They change the same files, so they are planned here as five steps and not twelve."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-letters-shapes-charts.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 63 · Wed Dec 23</span><span><code>pywidget/docs/design/builder-letters-shapes-charts.md</code></span></div><h1>New letter, shape, picture and chart options in the Builder</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12374, Idris, 2026-12-23. One design for twelve lines (T-12339 to T-12349, and T-12351) from Maren's Builder stress
test (T-8908). They change the same files, so they are planned here as five steps and not twelve.

**Written since, on 24 December:** the letters (T-12340 to T-12342, T-12339), the cut (T-12343) and the picture's colours
(T-12344), as `documents/app/builder-blocks.md` tells. Where a number differs, that page and the code are right. The rest
is a plan. Each claim is marked:

- **Settled**: read in the code at 3b8a828201, or tried by a small program on the Mac. The program is named;
  the three (`letters.swift`, `tone.swift`, `schema_try.py`) are in the task's scratch folder, not in the repository.
- **Guess**: to be seen on a phone or built before anyone relies on it.

No Simulator, MacBook or phone was used. Every word a person would see is a DRAFT for Maren.

## 1. What holds for all twelve

### Older designs

Every new row or setting is optional and has a default of "not set". `look()` skips a row at its default, and a new
setting is left out in the same way. So a design saved before the step compiles to the same bytes. The proof is that
no existing entry in `goldens.json` changes; each step adds entries and edits none.

### Older versions of the app

No public version exists, only test builds. "An older app" can mean three things:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Older versions of the app, scrolls sideways" style="--tw:640px" markdown="1">

| What the older app meets | What happens (settled) |
| --- | --- |
| A design file with a row it doesn't know | It refuses the file and leaves it alone |
| A `.py` file that calls an argument its `pywidget_ui` lacks | The run fails; the widget keeps its last drawing |
| A drawing (view tree) already stored by a newer app | An unknown modifier or key is skipped; an unknown node draws nothing |

</div>


An app also checks its own new drawings against `viewtree.schema.json`. I ran one sample of each candidate through the
checker as it is today:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Older versions of the app, scrolls sideways" style="--tw:496px" markdown="1">

| Addition | Today's schema |
| --- | --- |
| A new node (`CurvedText`) | refuses the whole drawing |
| A new modifier (`pictureTint`) | refuses the whole drawing |
| `clipShape` with a new shape name (`Path`) | refuses the whole drawing |
| `width` inside a font | passes |
| A new key in a Text's or an Image's `p` | passes |
| A `path` key beside a shape name it knows | passes |

</div>


**Decision: add only optional keys to nodes and modifiers that exist.** Add no node, no modifier and no shape name.
Each key is still declared in the schema, so a wrong value is refused.

### Oldest iOS

The app supports iOS 18.0. Every call below exists there. `glassEffect` (iOS 26) is not used.

### What Apple says widgets draw

From Apple's page "SwiftUI views for widgets" (WidgetKit), fetched 2026-12-23 9:43 AM ET and saved in
`research/inbound/apple/developer.apple.com/`:

- "Widgets can use many, but not all, SwiftUI views", followed by a list. Text, Image, Path, Canvas, the shapes and the
  three gradients are on it.
- Widgets can't use wrapped UIKit views (`UIViewRepresentable`).
- **Material is not on the list.** The page doesn't say it fails.
- The page says nothing either way about modifiers such as `clipShape`, `mask` or `blur`.

In the tinted and clear Home Screen looks (accented), and on the Lock Screen (vibrant), colour is lost and opacity is
kept. A design that tells two things apart only by colour stops working there.

### Two traps every step must avoid

- **A theme can undo a row.** A theme writes `font_design` and may write `foreground` as a named role. Where a new row
  needs one of those, the Builder writes it too, in the same edit.
- **Helper files.** `_block_files()` treats every `blocks/<name>.py` and every `block_<name>.py` as a block. A file of
  shared code goes elsewhere: a `looks/` folder and `chart_series.py`, both in `pywidget_builder/` (settled).

## 2. The gaps

### T-12340 Narrow and wide letters

**A person sees:** on Text and Value, under Fitting, a row "Width": Compressed, Narrow, Standard, Wide.

**Data:** look row `font_width`, a choice of `compressed`, `condensed`, `expanded`. Default none, which is Standard.

**Only the System typeface has widths** (settled on the Mac, `letters.swift`; an iPhone is expected to match). Width of
"Days 27" in 40 pt bold:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: T-12340 Narrow and wide letters, scrolls sideways" data-n="2 3 4 5" style="--tw:386px" markdown="1">

| Face | Compressed | Narrow | Standard | Wide |
| --- | --- | --- | --- | --- |
| System | 89 | 109 | 149 | 179 |
| Rounded | 141 | 141 | 149 | 141 |
| Serif | 131 | 131 | 142 | 131 |
| Monospaced | 173 | 173 | 173 | 173 |

</div>


So picking a width also writes `font_design: "default"`; otherwise it would do nothing on a themed Value. A block's own
value beats the theme's in `themed()`, even when it is the default (settled). The Builder must keep that value in the
file and not drop it as a default (to check in step 3). With another typeface chosen, the row is off and says "Only
the System typeface has widths."

**Drawing:** the font in the tree gets an optional `width`. `ui.Font.system` and `ui.Font.text_style` take `width=`.
`TreeFont` in `TreePaint.swift` adds `.width(...)`. `TreeView.swift` doesn't change. An older renderer draws the
standard width.

**Edit with AI learns:** the row, its three values, and that it needs the System typeface.

**Test that would fail:** the compiled code holds `width="condensed"` in the font call; a Swift test renders the same
words in each width and compares the measured widths, so a dropped width fails.

### T-12341 Letters filled with a gradient

**A person sees:** on Text and Value, under Colour, the background's own "Fade" row, with its words: One colour, Fades
down, Fades across, Glows out from the middle; then "Fades to" and "Add a middle colour".

**Data:** `foreground_gradient` (`down`, `across`, `out`; default none), `foreground_to` and `foreground_via` (colours).

**Drawing:** nothing new. `foregroundStyle` already takes a gradient in the tree, and `TreeForeground` already draws it
(settled). `fill()` in the compiler does this for backgrounds and is made to serve both. Older renderers draw it too.

**Trap:** gradient stops are colours, never theme roles. Picking a fade writes the colour now shown as a fixed
`foreground`. If a role is still there, the compiler draws the flat colour.

**Guesses to see on a phone:** a live timer filled with a gradient; whether a fade runs across all the lines of a long
text or each line. In tinted looks expect one flat tone.

**Edit with AI learns:** the three rows, and that the stops must be colours.

**Test that would fail:** a golden for each direction, plus a role with a fade, which must give the flat colour.

### T-12342 Outline letters, and T-12339 words on a curve

These share one new Swift file, because both need the letters as shapes.

**A person sees:** on Text and Value:

- "Outline": Off, or a colour, then "Thickness" and "Fill inside" (off gives hollow letters).
- "Curve": Straight, Round a circle, or Bend; then "Starts at" (degrees), "Bend" (degrees) and "Letters face" (Out, In).

**Data**, all none by default: `letter_outline` (colour), `letter_outline_width` (0.5 to 1,000 points, 1 when unset),
`letter_outline_fill` (yes or no); `curve` (`circle`, `bend`), `curve_start`, `curve_bend` (-360 to 360), `curve_face`.
The circle's size comes from the piece's frame, so it needs no radius row.

**Python:** two new methods on `ui.Text`: `.letter_outline(paint, width=1, fill=False)` and
`.letter_curve(kind, start=0, bend=None, face="out")`.

**Drawing:** they write one optional key in the Text's `p`: `letters: {outline: {...}, curve: {...}}`. An older renderer
draws ordinary straight, filled words. Outlined and curved letters take the width row and, where they are filled, the
colour or gradient of T-12341.

A new file, `ios/Shared/TreeLetters.swift`, builds a SwiftUI `Shape` from Core Text glyph outlines:

- It draws paths, which are on Apple's list. It is not a UIKit view.
- On iOS 26 and later it asks iOS which font SwiftUI would draw a Text with there (`Font.resolve`), bold, italic and an
  inherited font included. Before iOS 26 a SwiftUI `Font` can't be turned into glyph outlines, so the font is made from
  the node's own modifiers, by SwiftUI's rules as measured. UIKit's bold and italic traits don't follow them: they lose
  the letters' width and a serif's weight.
- A text style's font has space between lines (2 points at body). A Text puts it between its lines and none under the
  last, and so do the letters.
- Letters are laid along the arc by each glyph's own width.
- **Outlines are normalized before stroking.** Glyph shapes overlap themselves, so a plain stroke shows lines inside
  the letter. That affected 11 of the characters I tried in the System face, 17 in Serif, 5 in Monospaced and 1 in
  Rounded (settled on the Mac, `letters.swift`). `CGPath.normalized` is available from iOS 16.
- VoiceOver reads the words as one label. The size follows Dynamic Type through the same scaled font.

**When it falls back to ordinary words:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: T-12342 Outline letters, and T-12339 words on a curve, scrolls sideways" style="--tw:640px" markdown="1">

| Case | What it draws |
| --- | --- |
| A live date, timer or clock (iOS makes the words, so there are no letters to outline) | ordinary text; the row is off, with "A live time can't be outlined or curved." |
| An emoji (no outline) | on a curve, the emoji itself, turned; with an outline, the emoji filled |
| Words longer than the circle | shrinks to the piece's smallest text size, then ends with "..." |
| More than one line on a curve | the lines are joined into one |

</div>


**Guesses:** the cost of glyph paths in the widget's memory; right-to-left and joined scripts on a curve. Until the
second is seen, a text with a joined script stays straight.

**Edit with AI learns:** both sets of rows, and that they don't work on live times.

**Test that would fail:** Swift tests on the path itself. For a curve, the first and last glyphs sit at the expected
angles and every glyph is the same distance from the centre. For an outline, "8" in Serif has the contour count of its
normalized path. Then one rendered picture of each, and the live timer fallback.

### T-12343 Cut to any shape

**A person sees:** on every block that has Corners, a row "Cut to": None, Circle, Capsule, Polygon (with "Sides"),
Star (with "Points"), Arch, My own points. The last opens the Shape block's point editor.

**Data:** `cut` (choice, default none), `cut_sides` (3 to 1,000, 6 when unset), `cut_points` (type `points`, as on a
Shape). `cut_sides` is also a star's number of points. When `cut` is set, `corners` is not drawn, and neither are the
corners a theme adds.

**Python:** `.clip_shape(ui.Path(...))`. Today `clip_shape` refuses a Path, because it isn't in `_SHAPES` (settled).
It learns to take one with no fill, stroke or modifiers, in unit space, and writes the form below.

**Drawing:** `clipShape` keeps a legal name and gains an optional `path`:
`{"m": "clipShape", "shape": "Rectangle", "path": [...]}`. The path uses the unit-square commands `TreePathShape`
already draws, so the Swift is one branch. An older renderer cuts to the plain rectangle, so the picture shows uncut.

- The outline row strokes the same path, and the shadow comes after the cut, so both follow it. Half the stroke falls
  outside the edge, as on a Shape (guess: Maren may want it inside).
- `encode()` in `design.py` writes a list of points on one line only for a Shape's `points`. `cut_points` sits in the
  look rows, so `_points_marked` must learn it, or a large outline goes over the file limit. It has the same limit of
  2,000 points. The app takes its saved bytes from Python, so Swift needs no copy of this rule (settled).
- T-8563 lets a point carry a bend, `[x, y, bx, by]`. Built after it, `cut_points` takes curved outlines too.

**Edit with AI learns:** the row, its values, points from 0 to 1, and that a cut replaces corners.

**Test that would fail:** a rendered picture of a red square cut to a hexagon, over a photo, checked at a corner (the
photo shows) and at the middle (red); and a design with 2,000 cut points that saves and reads back.

### T-12344 Tint a picture

**A person sees:** on an Image, "Tint": None, One colour, Two colours; then "Dark parts" and "Light parts". One colour
runs from black to that colour.

**Data:** Image settings `tint_dark` and `tint_light` (colours, default none). Only `tint_light` set means one colour.

**Python:** a new method on an Image, `.tones(dark, light)`. For one colour the compiler writes black as `dark`.

**Drawing:** it writes an optional `tones: {dark, light}` in the Image's `p`. An older renderer draws the picture in its own
colours. A new file, `ios/Shared/TreePictureTint.swift`, makes the tinted picture as it is decoded: a grey picture whose
256 shades are looked up in a palette between the two colours. It doesn't rely on blend modes, which Apple's page
doesn't mention.

Settled on the Mac (`tone.swift`, a test picture with clear, black and white parts):

- Black came out as exactly the dark colour and white as exactly the light one. Clear stayed clear.
- It takes 2 bytes a pixel, or 1 with no clear parts, against 4 for the original.

**Guesses:** the same result inside a widget; the tinted Home Screen look, where iOS recolours the picture itself.

**Edit with AI learns:** the two settings, and that a photo stays in its own colours without them.

**Test that would fail:** a Swift test of that three-part picture, checking the three colours; then a fixture that draws
a tree with `tones`.

### T-12345 Frosted glass

**A person sees:** on a layer or group, not on the widget itself, "Frosted glass": None, Light, Medium, Heavy.

**Data:** look row `glass` (`thin`, `regular`, `thick`; default none), written where the background goes and in its
place.

**Drawing:** nothing new. The tree already carries materials and Swift already draws them (settled).

**The open question** is whether iOS blurs a widget's own content behind a material. Material isn't on Apple's list,
and a Simulator picture won't settle it. This needs a phone look before any code: a hand-written widget with
`ui.Material("thin")` over a photo runs on today's build.

**If the phone shows a flat grey panel, drop this line.** A see-through background colour already gives that.

**Edit with AI learns:** the row, if it is built.

**Test that would fail:** a golden for the compiled row. A test can't prove the blur, so the phone picture is the proof.

### T-12346, T-12347 and T-12348: more charts

All three are Python that draws with `ui.Path` and `ui.Text`, as today's Chart does. The view tree, the schema and
`TreeView.swift` don't change (settled: every part they need is already drawn).

**One shape of data for all of them.** The Chart's data is a list of items, and a new setting says which numbers to
read from each:

```
data      [{"day": "Mon", "run": 4, "walk": 2}, {"day": "Tue", "run": 0, "walk": 5}]
series    [{"field": "run", "label": "Running", "paint": "#FF6B35"}, {"field": "walk", "label": "Walking", ...}]
```

`series` is a new setting type of up to 100 entries. Empty, the default, means a plain list of numbers, drawn as today.
`None` in a field is a gap. Two more settings name fields of each item, both none by default:

- `name_field`, the item's own name: `day` in the example. It names a pie's slices and the words under stacked bars.
- `paint_field`, the item's own colour, for a pie's slices.

Field names are plain text and **not** type `bind`: `_reads_bind` would count one as the name of a data function
(Board's `column_sizes` is the precedent for a plain text setting).


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: T-12346, T-12347 and T-12348: more charts, scrolls sideways" style="--tw:727px" markdown="1">

| Line | A person sees | New settings (default) |
| --- | --- | --- |
| T-12346 | with two or more series, "Bars": Stacked, Side by side | `grouping` (`stacked`) |
| T-12347 | "Draw as" gains Pie and Donut | `kind` gains `pie`, `donut`; `ring_width` sets a donut's thickness |
| T-12348 | "Draw as" gains Points; "Across" picks one number and "Up" the other; "Mark the axes" | `kind` gains `points`; `x_field` (none) is Across; `series` is Up; `x_min`, `x_max` (none); `axes` (off) |
| all three | "Show a key"; "Names from" | `key` (off); `name_field` (none) |

</div>


**What a pie draws:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: T-12346, T-12347 and T-12348: more charts, scrolls sideways" style="--tw:1213px" markdown="1">

| Its data | Slices | Names | Colours |
| --- | --- | --- | --- |
| items, one series | one an item | `name_field`; none, and the key can't be shown | `paint_field`; none, the series' colour in steps of opacity |
| one or more items, two or more series | one a series, its total over the items | the series' `label` | the series' `paint` |
| a plain list of numbers | one a number | none, so no key | the block's colour in steps of opacity |

</div>


As built, 12-24: several items with two or more series were to be refused. They are added up instead, so a pie of
several numbers doesn't stop when its data grows past one item.

Rules:

- **Without colour:** slices and stacked parts have a gap between them, so they still read apart in the tinted and Lock
  Screen looks. Each series also steps down in opacity, and the key shows the same opacity. Seen in Tinted (T-13477): over
  light glass the first two of four slices are the same white, and only the third and the fourth differ from them.
- **Negative numbers:** a pie or a stack refuses them, in words that name the field: "A pie needs numbers of 0 or more;
  'run' has -3."
- **Axis words:** Python doesn't know the chart's size in points. So the labels are lowest, middle and highest, spread
  evenly by stacks. Labels at exact marks wait for T-11481.
- **Shapes:** a point is a zero-length line with a round end, so it stays round in a wide chart. Pie and donut hold an
  aspect ratio of 1.
- **Limits:** 2,000 values in all, counted across the series. As built, a chart takes at most 100 series or
  slices (`PARTS_MOST`), not the 24 slices first planned.
- **VoiceOver:** each series' label with its total; a pie's shares in per cent; for Points, the count and both ranges.

**Code:** the drawing goes in a new file, `pywidget_builder/chart_series.py`, as its own helper text. The older helpers
(`CHART_HELPER`, `_MORE`, `_LINE`, `_FORM`) are each a text patch on the one before. This adds no fifth patch, and a
view with no `series` or new kind keeps the helper it has.

**Beside the atomic-layers plan:** T-11484 would remake the bar and line charts as Components, and it needs steps that
aren't built (T-11478 among them). These three stay in the Chart block and keep its settings names, so a later move has
one block to translate.

**Edit with AI learns:** `series` and `name_field` with one worked example, the three kinds, `axes`, and that a series'
field must be a number.

**Test that would fail:** Python tests on the drawn paths: stacked parts meet end to end and sum to the item's total;
the slice angles add to 360; a point's position matches its two numbers against the scale. Then a golden for each kind,
and the old goldens unchanged.

### T-12349 Numbers in a settings list

**A person sees:** when adding a field to a settings list's items, a new kind "Number". In the widget's settings it is
a box that takes decimals and a minus sign. iOS's decimal pad has no minus key, so the box uses the
`numbersAndPunctuation` keyboard. A box left empty is a gap in the chart.

**Data:** item kind `number`, saved as a JSON number, or `null` when empty. The Swift value already has a number form
(settled). Only inside a list's items for now; a single number setting is a separate line.

**Drawing:** none. Two readers learn it, `design.py` and `BuilderDesignReader.swift`. A Chart bound to the list reads
the number through `series` and the item's words through `name_field`. That ends today's error "A chart drawn from data
needs numbers". Both halves are in step 2.

**Edit with AI learns:** the kind, and that a chart over a settings list names its field in `series`.

**Test that would fail:** both readers accept a `number` field and refuse words in it; a saved 2.5 reaches the view as
2.5 and not "2.5"; a comma-decimal keyboard saves the same number.

### T-12351 Say when a List hides rows

**A person sees:** beside "Rows at each size", one line for each size that hides any: "Medium shows 3 of 7", and a
button "Show all 7".

**Data and drawing:** neither changes. It is Swift in the Builder only. `BuilderListBlock.swift` already has the number
for each size and the count in the sample (settled).

- With no sample yet, it says nothing, because the count isn't known.
- A settings list has no sample, so it says "Shows the first 3 items a person adds." (`count(_:)` reads only the samples
  of data functions.)
- "Show all" sets the size's number to the count, up to the List's own limit. It doesn't promise that they fit.

A "+4 more" on the widget itself is left out. It is a different feature, and T-11478 may bring it.

**Edit with AI learns:** nothing new. Its rules could already set the row counts; add one sentence to compare them with
the sample.

**Test that would fail:** a Swift test with 7 sample items and 3 rows finds the words; with 7 rows, or no sample, it
finds none.

## 3. Build steps


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 3. Build steps, scrolls sideways" style="--tw:894px" markdown="1">

| Step | Lines | Waits for | Who |
| --- | --- | --- | --- |
| 1. Hidden rows | T-12351 | nothing | Pernille with Maren |
| 2. Charts | T-12349, then T-12346, T-12347, T-12348 | nothing | Pernille |
| 3. Letters: width and gradient | T-12340, T-12341 | T-12338 on main | Idris |
| 4. Shapes and pictures | T-12343, T-12344 | step 3, and T-8563 on main | Idris |
| 5. Letters: outline and curve | T-12342, T-12339 | step 3 | Idris |
| Held | T-12345 | the phone look | Idris |

</div>


**Side by side:** 1, 2 and 3 can run together. After 3, steps 4 and 5 can run together. They still share some files,
listed below, but in different functions. If the glass passes its phone look, it joins step 4 as one more row.

### Each step's main files

A file named in two rows is changed in different functions.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: Each step&#x27;s main files, scrolls sideways" data-n="1" style="--tw:692px" markdown="1">

| Step | New files | Existing files |
| --- | --- | --- |
| 1 | none | `BuilderListBlock.swift`, `BuilderListBlockTests.swift`; one sentence in `AIEditBuilder.swift` |
| 2 | `pywidget_builder/chart_series.py`, `BuilderChartSeriesSection.swift`, `tests/builder/test_chart_series.py` | `blocks/chart.py`, `BuilderChartSection.swift`, `design.py` (settings kinds, `series`), `compiler.py` (`chart_lines()`), `BuilderDesignReader.swift`, `BuilderSettingsFields.swift`, `Pages/SettingsPage.swift`, `Pages/PremadeSettings.swift` |
| 3 | `pywidget_builder/looks/__init__.py` and `looks/letters.py`, `AIEditBuilderLooks.swift`, `tests/builder/test_letter_looks.py` | `compiler.py` (`look()`'s font and foreground branches, `fill()`), `TreePaint.swift`, `BuilderStylePanel.swift` |
| 4 | `looks/cut.py`, `TreePictureTint.swift`, `tests/builder/test_cut.py` | `compiler.py` (`look()`'s corners branch, `clips()`), `blocks/image.py`, `design.py` (`_points_marked`), `TreeView.swift` (the `clipShape` case), `TreeNodes.swift` (`TreeImage`), `BuilderImageSection.swift`, `BuilderShapePointsSheet.swift` |
| 5 | `looks/letter_shapes.py`, `TreeLetters.swift`, `BuilderLetterSection.swift`, `tests/builder/test_letters.py` | `compiler.py` (where a Text is made), `TreeView.swift` (the `Text` case only) |

</div>


Step 3 makes the `looks/` folder, one file for each family of rows, as `blocks/` has one for each block. A file holds
its rows, the blocks that take them, and the code that writes them. `catalog.py` finds the files by itself, and
`look()` calls them from the branch where the row belongs. Steps 4 and 5 then each add a file.

### Files that nearly every step shares

The steps are **not** fully apart. These need small edits each time, so whoever lands second merges by hand:

- `compiler.py` (steps 2 to 5), `design.py` (2 and 4) and `TreeView.swift` (4 and 5), in different functions
- `catalog.py`: `_sinces()`, LIMITS and the minor number
- `community.py`: its written-out lists refuse a row or setting they don't name
- `AIEditBuilder.swift`, held to the catalog by `tests/dsl/test_ai_edit_builder.py`
- `BuilderRowFacts.swift` and `Localizable.xcstrings`
- `goldens.json`, `builder_blocks_split.json`, `test_catalog_minor.py`, `test_limits.py`
- `docs/guide/builder-limits.md` and `documents/app/builder-blocks.md`

`AIEditBuilder.swift` holds all its rules in one long text. Step 3 moves the letter rules to a new file,
`AIEditBuilderLooks.swift`, for steps 4 and 5 to add to. `test_ai_edit_builder.py` reads only the first file today, so
step 3 makes it read both.

Steps 3, 4 and 5 add keys to the tree, so they also share `viewtree.schema.json`, `pywidget_ui/__init__.py`, its
`.pyi`, `API.md`, the host renderer `docs/design/widgets/render.py`, and ADR-002.

**Catalog number:** main is at 43 and T-8563 takes 44. Each step takes the next free number when it lands, not before.
Step 1 takes none.

### Work already going on in the same functions


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: Work already going on in the same functions, scrolls sideways" style="--tw:881px" markdown="1">

| Line | What it changes | What to do |
| --- | --- | --- |
| T-12338 (Align) | `look()`'s `width` branch; the frame in `root()` | No step here touches either. Step 3 starts after it lands, since `look()` is the same function. |
| T-8563 (curved shapes) | `SHAPE_HELPERS`, `_sinces()`, `choices_since`, `design.py`'s point rule, `BuilderShapePointsSheet.swift`, `AIEditBuilder.swift` | Step 4 needs its point type and sheet. Step 2 also adds to `choices_since` (the new kinds), so whichever lands second merges it. |
| T-11480 (gradients on a Shape) | the Shape's paint rows; it may want `fill()` (guess) | If it lands after step 3, use the shared version. |
| T-11482 (styled runs in a Text) | the `Text` case and the schema | Not beside step 5. |

</div>


### What to see on a phone

**One pass before any code**, with hand-written widgets on today's build:

1. `ui.Material("thin")` over a photo: does iOS blur it (T-12345)?
2. A gradient on a plain text, a long text and a live timer (T-12341).

**After each step**, in full colour, tinted and clear:


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: What to see on a phone, scrolls sideways" data-n="1" style="--tw:379px" markdown="1">

| After step | Look at |
| --- | --- |
| 2 | a stack, a pie and a points chart |
| 3 | the four widths |
| 4 | a hexagon cut with an outline and a shadow; a two-colour photo |
| 5 | an outlined word in Serif; words round a circle, with an emoji |

</div>


## 4. Settled and guessed, in short

**Settled:** older designs keep their bytes if defaults are left out; new nodes, modifiers and shape names are refused
by today's schema and optional keys pass; gradient letters and materials are already drawn; widths work only in the
System face; letter outlines must be normalized; a two-colour picture keeps its clear parts; charts need no Swift
drawing; the hidden-row count is already in the Builder.

**Guessed:** anything inside a real widget; the material blur; gradients on live timers and long texts; memory for
letter paths; joined scripts on a curve; where a cut's outline should sit; every word on screen.

**Dropped or held:** only T-12345, until the phone look. Left out inside the others: a "+4 more" row on the widget,
exact axis marks, and a single number setting outside a list.
{% endraw %}

</div>
