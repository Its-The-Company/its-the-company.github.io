---
layout: "default"
title: "What PyWidget can do today, for every part of a look"
section: "documents"
description: "T-12876, Pernille, 2026-12-24. The short answers are in reach.js; this page has the proof and what to add first."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/reach.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/free-look/reach.md</code></span></div><h1>What PyWidget can do today, for every part of a look</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12876, Pernille, 2026-12-24. The short answers are in `reach.js`; this page has the proof and what to add first.

**How this was checked:** by reading the code of this branch (the app's code in it is the same as main's tonight). Nothing was run on
an iPhone, in the Simulator or in the app's tests for this page. "From memory, not run" marks what I say about SwiftUI without a record
of ours. "Written, waits" means the code exists on Idris's branch (head d5b795378a, reviewed by reading, never compiled there) and is
not in the app.

Paths, all under `pywidget/`: **C** `python/pywidget_builder/catalog.py`, **D** `python/pywidget_builder/design.py`, **W**
`python/pywidget_builder/compiler.py`, **B/** `python/pywidget_builder/blocks/`, **U** `python/pywidget_ui/__init__.py`, **V**
`ios/Shared/TreeView.swift`, **N** `ios/Shared/TreeNodes.swift`, **P** `ios/Shared/TreePaint.swift`, **L**
`docs/design/builder-letters-shapes-charts.md`.

Size of an addition: **S** a day or less, **M** some days, **L** a week or more or an open question. These are my estimates.

## The five things to know first

1. **The drawing side is ahead of the Builder.** The renderer already draws angled and round fades, colored shadows, mixing, mirror and
   stretch. The Builder has no setting for them. A Python widget has.
2. **A widget's own fading background is drawn flat (a fault, found by reading, not run).** `P:351-366` draws one color or the tiles as
   the widget's own background; anything else, a fade included, becomes the plain surface color. The Builder offers the fade
   (`C:562-564`, `W:515-544`), `documents/app/builder-blocks.md:1688` says it works, and the tests look only at the file, not at a
   picture (`tests/builder/test_look_rows.py:188`). It hits a widget with a theme, or one whose background color comes from data as a
   fade. The way round: a Shape or Layers with the fade behind everything, with Edge to edge on. I found no board task for it.
3. **A picture gets through almost anywhere.** Whatever can't be set can be drawn into a picture. The cost: 512 KiB for a widget's
   whole drawing (`ios/App/Runtime/_pywidget_runtime/limits.py:29`), 64 KB for a picture held inside the drawing (`U:86`), 1 MiB and
   1.5 million pixels for a picture file, and memory on the iPhone (T-12355, not measured). Words in a picture are not words any more:
   VoiceOver needs a label, and a live time can't be one. Pillow and numpy are not in the app yet (T-12842, T-12843).
4. **iOS decides three things:** the widget's outer corners, no colors on Tinted and Clear Home Screens
   (`docs/research/phone-look-tinted-pictures.md`, `P:113-120`), and the sizes themselves.
5. **A live time takes less than a Text.** Any setting that works by drawing the letters ourselves (outline, curve, pattern in the
   letters) can't follow a time iOS counts by itself.

## The table

"Builder" is a design made by hand. "Python" is a widget in code. "Draws" is whether the renderer does it.

### Color


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Color, scrolls sideways" style="--tw:1697px" markdown="1">

| Part | Builder | Python | Draws | The smallest addition | Size, task |
|---|---|---|---|---|---|
| Solid color, light and dark | yes, D:399-410 | yes, Color.rgb | yes, P:113 | none | |
| See-through color | no, `#rrggbb` only, D:399-410 | yes, `opacity` | yes, P:115 | allow `#rrggbbaa` in a design | S, none found |
| Fade on a ground | down, across, out; 2 or 3 colors, evenly spaced, C:487, C:562-564 | any, U:720, U:728 | yes, N:54-62 | one paint value `{linear, angle, stops}` | S, none found (T-11480 is for a Shape) |
| Fade round a point (conic) | no | yes, U:738 | yes, N:61 | the same paint value | S, T-11480 on a Shape |
| Fade in letters | no; down and across written, waits | yes, U:891 | yes, N:54-62 | the same paint value | S, T-12341 |
| Fade in a Shape's fill or line | no, D:399-410 | yes | yes | the same paint value | S, T-11480 |
| Fade on the widget itself | offered, drawn flat, P:351-366 | the same | **no** | draw the fade in TreeBackground | S, none found |
| Pattern as a paint | no; a Pattern layer behind (14 figures, B/pattern.py:36) | shapes by hand, or a picture | no | a paint `{texture}` drawn as one tile, repeated | M, none found |
| Picture as a paint | no; an Image layer behind, B/image.py:173 | the same | no | a paint `{picture}`: fill, fit, tile | M, none found; T-12343 cuts a picture to a shape |
| Several paints in one place | no; layers over one another | several `background` calls, V:879 | one at a time | a list of paints | S after the ones above |
| `track` | from the theme only, W:1834 | `background_style`, U:898 | yes, N:398 | a color setting | S, T-11483 |
| `ink` of Gauge, Progress bar, Refresh button | only with a theme, W:1614 | `tint`, U:894 | yes, N:396, V:1203 | write the tint always | S, T-12808 |
| `ink` of a Divider | no, B/divider.py:6 | no, U:1261 | always gray, N:509-517 | a color on Divider | S, T-12808 |
| Two or three colors in a symbol | no | yes, U:1076 | yes | a setting | S, none found |
| Tint a picture | no; written, waits | no | no | written | T-12344 |
| `opacity` | yes, C:524 | yes, U:959 | yes | none | |
| `blend` | no | 21 ways, U:152, U:980 | yes, V:929 | a setting | S, none found |

</div>


### Letters


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Letters, scrolls sideways" style="--tw:1571px" markdown="1">

| Part | Builder | Python | Draws | The smallest addition | Size, task |
|---|---|---|---|---|---|
| Typeface | four, C:156 | the same four; any other name is refused, U:92, U:760 | four | the font file in the app | M, T-8763. One font drew in a widget in the Simulator (`docs/investigations/t4286-font-probe-result.md`); no iPhone yet |
| Size, thickness | 1 to 1,000, C:223; nine steps, C:221 | yes | yes | thickness in between: only with a font file made for it (from memory, not run) | |
| Narrow or wide | no; three widths written, waits | no | no | written; not in between | T-12340 |
| Italic, spacing, struck through | yes, C:521, C:537, C:570 | yes, U:993, U:1027, U:996 | yes | none | |
| Underline | no | no | no | `.underline` (from memory, not run) | S, none found |
| Space between lines | no | no | no | `.lineSpacing`, looser only (from memory, not run). Tighter: one Text per line | S, none found |
| Capitals | type them | in code | n/a | `.textCase`, or change the words as they are written | S, none found |
| Side | left, center, right, C:522 | the same, U:1017 | yes, V:939 | none; SwiftUI's Text has no both-edges setting (from memory) | |
| Digits | equal width, C:536 | yes, U:1003 | yes | old-style digits: a font file with them | T-8763 |
| Lines, shrink to fit | yes, C:538-539 | yes | yes | growing to fit: a big size with shrink on does it | none |
| Outline | no; written, waits | no | no | written; not on live times | T-12342 |
| On a circle or a bend | no; written, waits | no | no | written | T-12339 |
| On any drawn line | no | no | no | a path in place of the bend | M, on T-12339 |
| Letter by letter | no | one Text per letter in a row | yes | parts of a Text with their own look | M, T-11482 |
| Bent letters (warp) | no | a picture | no | bend the outline points T-12342 already gets | L, none found |

</div>


### Shape


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Shape, scrolls sideways" style="--tw:1634px" markdown="1">

| Part | Builder | Python | Draws | The smallest addition | Size, task |
|---|---|---|---|---|---|
| One corner size | yes, C:523; not on Gauge, Progress bar, Divider, Refresh button | yes, U:921 | yes, V:897 | the four left out | S, T-12808 |
| Four corner sizes, or cut, scoop, notch | no | no | no | `corner_each` and `corner_kind`, as one cut path | S on T-12343 |
| Smooth corners | no | `continuous`, U:132 | yes, V:899 | a setting | S, none found |
| The widget's own corners | no | no | iOS | none. Our records: `docs/design/swiss-tokens.md:197`, builder-blocks.md:1489 | |
| Cut to circle, oval, own path | no; written, waits | circle, oval, capsule, U:921 | yes, V:897 | written | T-12343 |
| Line around a layer | one solid, whole points, centered on the edge, W:1755, C:542-543 | any paint, half points | yes | an inset number; fade, dash and ends | S, T-11480 for the fade |
| Dash and ends on a Shape's or a chart's line | dashed or dotted, B/shape.py:229, B/chart.py:96; three ends on a Shape | own lengths, U:1525 | yes, N:215-251 | none | |
| Shadow | three sizes, straight down, gray, C:465-466, W:1790 | any color, place, softness; several, U:969 | yes, V:916-928 | own color, x, y, softness | S, none found |
| Shadow inside | no | no | no | `.shadow(.inner)` on a Shape's fill (from memory, not run) | S to M, none found |
| Blur of a layer | no | no | no | `.blur` (from memory, not run; L:55-62 says Apple's page doesn't name it) | S to add, needs an iPhone look |
| Frosted glass | no | asks for it, U:664 | asks iOS | needs an iPhone look first | T-12345 |

</div>


### Place


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Place, scrolls sideways" style="--tw:1364px" markdown="1">

| Part | Builder | Python | Draws | The smallest addition | Size, task |
|---|---|---|---|---|---|
| Move, width, height | whole points, C:514, C:525 | yes, U:864, U:879 | yes | a share of the widget | M, T-11481 |
| Space inside | each side, 0 or more, C:358 | below 0 too, U:858 | yes | allow below 0 | S, none found |
| Turn | any angle, C:545 | yes, U:962 | yes; neighbors leave the unturned room | the turned size | T-12350 |
| Stretch, mirror | no | yes, U:965 | yes, V:913 | two settings | S, none found |
| Slant | no | no | no | `.transformEffect` (from memory, not run) | S, none found |
| In front, behind, hidden | order in the list; hidden at a size (`show_on`, C:892) or by data | in code | yes | none | |

</div>


### Marks


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Marks, scrolls sideways" style="--tw:1571px" markdown="1">

| Part | Builder | Python | Draws | The smallest addition | Size, task |
|---|---|---|---|---|---|
| Symbol, own drawing | yes; a Shape point by point, B/shape.py:231 | yes, U:1525 | yes | none | T-8563 (curves, partly in) |
| Chart: line, area, bars, points, ring, pie | yes, B/chart.py:87-109 | any, with ui.Path | yes | none | |
| Chart: steps, ribbon, smooth line, line width, round bars, own dots | no; a line is always 2 points, B/chart.py:211 | any, with ui.Path | yes | settings; the drawing helper is Python only | S to M, T-11484 |
| Mark for now | dot or stronger bar, B/chart.py:95-97, :107 | any | yes | a line down the chart | S, T-11484 |
| Gauge | iOS's five, B/gauge.py:14 | the same | iOS's own, N:319-325; no thickness | our own ring as an arc | M, T-11483 |
| Needle, marks, filling up | Shapes: turn, width and height can follow data | the same | yes | Components | M, T-11483, T-11479 |
| Progress bar | one, 4 points, B/progress.py:11 | the same | N:367-383, `height: 4` | height, ends, marks. A timer bar is iOS's own and stays so, N:421 | S, T-11483 |
| Divider | one gray line | the same | N:509-517 | use a Shape | T-12808 |

</div>


### A List, the widget itself, sizes and dark


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: A List, the widget itself, sizes and dark, scrolls sideways" style="--tw:1223px" markdown="1">

| Part | Today | Where | The smallest addition | Size, task |
|---|---|---|---|---|
| Space between rows | yes, 0 or more | B/list.py:60 | none | |
| Line between rows | a line in the row, also under the last | B/divider.py | "between rows" on a List | S, none found |
| Each row further along | only with places from data | B/list.py:30 | a number on a List | S, none found |
| A ground per row | one color, or one from data per row | C:528 | colors taken in turn | S, none found |
| Frame | one solid line, inside the margins unless Edge to edge | W:1971 | the line additions above | S |
| Space at the edges | yes | C:513, W:1975 | none | |
| Laid over everything | a layer on top | C:512 on | blend, above | S |
| Dark | Builder: colors only. Python: anything, with `When` on `colorScheme` | D:399-410, U:72, U:2313 | "Only in dark" beside "Only at a size" | S, none found |
| Each size | part of the settings; for the widget itself only its tap | C:897, C:888-898 | the rest | M, T-9994 |
| Animations in dark | the colors that `ui.Animation` fills with have no dark | `ios/Shared/Animation/TreeAnimation.swift:174-180` | read `dark` as every other color does | S, none found |

</div>


## What to add, biggest gain first

1. **One paint value, everywhere a color goes.** Solid, see-through, fade at any angle, glow and conic, on letters, grounds, fills,
   lines, tracks and the widget itself. The renderer has all of it but one switch (the flat background, above). Opens the most looks for
   the least work: S for the Builder's file and compiler, S for the renderer, M for the editor's screen. T-11480 and T-12341 are two
   pieces of it and should be made as this one thing. The Builder's catalog version goes up with it, so an older app refuses such a design in words.
2. **Settings for what is already drawn:** own shadow (color, place, softness), blend, mirror, stretch, smooth corners, space below 0,
   and "only in dark". Each S. No renderer work.
3. **What is written and waits:** widths, outlined letters, fades in letters, words on a circle, own cuts, picture tint (T-12339 to
   T-12344). No new design. It needs a compile, a test run and an iPhone look.
4. **A pattern or a picture as a paint, with tiling.** M. SwiftUI has `ImagePaint` for this (from memory, not run). One small tile
   repeated costs little; T-12354 (store a repeated picture once) should come with it.
5. **Our own Gauge, Progress bar and Divider,** drawn as paths with width, ends, marks and any paint. M. T-11483, T-12808. A timer
   bar that moves by itself stays iOS's.
6. **Corner by corner,** and cut, scoop and notch, as ready answers on T-12343's cut. S. The line and its inset follow the same path.
7. **Text settings SwiftUI has and we don't pass on:** underline, line space, capitals. S each.
8. **Chart: width, smooth, steps, ribbon, round bars, a line for now.** S to M, Python only. T-11484.
9. **Slant and blur.** S to write, but only after a look on an iPhone: we have no record of either in a widget.
10. **Font files.** M, waits for the Investors (T-8763).
11. **Bent letters, and words along any line.** L. Until then, a picture.

## The limits in `palettes-in-setup.md`, held against the code


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: The limits in palettes-in-setup.md, held against the code, scrolls sideways" style="--tw:640px" markdown="1">

| It says | Does it hold today? |
|---|---|
| A Divider has no color or background | Yes. B/divider.py:6, N:509-517 |
| A refresh button has no background or corners | Yes, B/refresh_button.py:10. Python can color its disc. A Button that refreshes has both |
| A Gauge and a Progress bar have no corners | Yes, B/gauge.py:47, B/progress.py:11. They do have a background, a fade and an outline |
| Those three have no color without a theme | Yes for the marks, W:1614. The color is saved and not used. Python can set it |
| Animations have no dark colors (it says "not rechecked") | Yes, for the colors an Animation fills with. Frames made of layers keep their layers' own dark colors |

</div>


Task 9 there (T-12808) closes the first four. No task covers the last.

## Not checked

- No row was tried on an iPhone or in the Simulator for this page. The flat background should be seen once before it is mended.
- Whether iOS draws a blur, a slant or an inner shadow in a widget: nothing in our records.
- Memory for a widget with many shadows, blends or tiles: not measured.
{% endraw %}

</div>
