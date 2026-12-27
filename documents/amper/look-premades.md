---
layout: "default"
title: "The thirty looks as Weather and Time widgets (T-13135)"
section: "documents"
description: "These are drawings made in a browser. The app hasn&#x27;t made any of them yet. The verdicts below come from the study (free-look.md) and from the Builder&#x27;s own list of settings on main, not from an iPhone."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/look-premades.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 67 · Sun Dec 27</span><span><code>pywidget/docs/design/look-premades.md</code></span></div><h1>The thirty looks as Weather and Time widgets (T-13135)</h1><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**DRAFT, mockups only.** an Investor, December 25, 12:31 PM ET (#503)):

> "Evaluate whether all of these widgets can be made in the Builder with Layers, and for those that can't, what the gaps are. There's already a study for this, so don't do any duplicate investigation. When done, please make all of these as premades– use the same styles, but build them as Weather and Time widgets– not Tide. Address the gaps as you come across them. Make mockups for these first before implementing."

**These are drawings made in a browser. The app hasn't made any of them yet.** The verdicts below come from the study ([free-look.md](free-look.html)) and from the Builder's own list of settings on main, not from an iPhone.



The first ten on their own: first-ten.jpg. Look 14 is faint on purpose: its wish was a widget you hardly notice.

## The short answer

- **Can Layers make them all?** Not yet. Five can be built today in the same style: 08, 09, 11, 27 and 30. Twenty-three more can be built once the gaps named here are closed; for 19 and 28 that rests on a trial on an iPhone (T-12937). Two can be built only in part: 14 and 16.
- **What is missing most?** The iPhone's own typefaces, such as Chalkduster, Didot and Marker Felt. Sixteen looks can't live without one, and for seven it is the only thing missing. The Builder offers four system styles and no others. T-8763 brings in the two typefaces approved on #523, not the ones every iPhone already has. Those are T-13198.
- **Weather or Time?** Each look became the widget that suits it: a full-size number suits the time, a comic's "RAIN FROM 9 PM!" suits the weather. It came out at fifteen of each.

## What is drawn

Two content widgets, each in Small, Medium and Large, in light and in dark. All thirty looks are drawn in all three sizes.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What is drawn, scrolls sideways" style="--tw:724px" markdown="1">

| Widget | What it says | Where the facts come from |
|---|---|---|
| Weather | place, temperature now, high and low, when rain starts, how much, the driest hours, 24 hours of temperature and rain, "Data from MET Norway" | the Weather premade; it has no sky condition, wind or humidity, so no look shows one |
| Time | place, time, date, sunrise, sunset, time left until sunset, the sun's height over the day, three other cities | the Time, sun and world clock premades; it knows nothing about the moon, so no look shows one |

</div>


The day drawn is April 15 in New York at 2:02 PM. Each look was also drawn with its longest words (San Francisco, -18°, 12:58 PM, Wednesday, September 23). Small leaves out what doesn't fit.

**Who checked them.** Someone other than its maker judged each finished drawing on two questions: is it the look, and is it a good widget? Every look passed the first. On the second, 25 were a yes and 5 a "nearly": 14, faint because its wish asks for it; 30, half empty because its wish asks for that; and 11, 20 and 29, each with one fault that had to be mended. Those three faults are mended and Maren has looked at the new pictures; the judges haven't seen them again. All of this was judged from pictures, not on an iPhone.

**A widget's own fading background** was drawn flat when the study was made. It is drawn as a fade since T-12926 (December 27, `TreeBackground` in `pywidget/ios/Shared/TreePaint.swift`), so a look no longer needs a Shape from edge to edge for that.

## The thirty looks

**Now**: the same style can be built with what Layers on main can do. **After**: it needs the task named, or one of two proposals below that only the Builder has to change for (typefaces, more points), and then it is the same. **In part**: iOS doesn't allow what it needs, or we don't know that it can. "Nicer" marks a gap the look can live without. "Typefaces" is the first gap in the list further down; where a look's own note says T-8763 for a typeface iOS has, it means that gap. A paint is whatever fills a layer, a stop is one color of a fade, and a path is a line drawn through points. Layers are counted at Medium.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The thirty looks, scrolls sideways" style="--tw:1549px" markdown="1">

| Look | Widget | Layers | What Layers can make today | Gaps | When |
|---|---|---|---|---|---|
| 01 Bakery chalkboard | Time | Text 3, Value 3, Chart 1, Shape 2, Image 1 | The board, its frame, the wiped minute and the sun's day; in system letters it is a clean sign, not chalk | Chalkduster, Bradley Hand and Snell Roundhand (typefaces); flecks in the letters T-12936. Nicer: blur T-12937, a sun on the line T-11484 | After typefaces and T-12936 |
| 02 One number | Time | Value 1 | Medium, nearly as drawn: one Value that shrinks to fit the width | Digits stretched to fill the height, for Small and Large: T-12931 or T-12941, or the digits as a path from data, which nobody has tried. Nicer: DIN Condensed (typefaces). Before it ships: spoken words T-7909 | After T-12931 |
| 03 Torn ticket | Time | Text 3, Value 3, Symbol 1, Chart 1, Shape 4, Row 1, Image 1 | The paper, holes, steps and tilt; the time must be smaller in a system letter | DIN Condensed and Avenir Next Condensed (typefaces). Nicer: a turned layer's room T-12350, a torn edge T-12945, grain over the words T-12936 | After typefaces |
| 04 Music page | Weather | Text 11, Shape 11, Symbol 1, Pattern 1 | Every note, stem and staff, as paths from the 24 temperatures | Baskerville (typefaces). Nicer: a fade to the edges T-11480, an hour held to its note T-12944. Before it ships: spoken words T-7909 | After typefaces |
| 05 Stair window | Time | Text 2, Value 2, Shape 31 | Every piece of glass, the lead and the sun, as paths; a plain fade in each | A fade out from a point I choose: T-11480 and T-12929. Nicer: paths that move with the sun T-11479, church-window letters (typefaces) | After T-11480 and T-12929 |
| 06 Engine room | Weather | Text 13, Value 1, Shape 26, Pattern 1 | Dials, needles, arcs and plates, about ten Shapes to a dial | A color that sweeps round the brass rims: T-11480 and T-12929. Nicer: a gauge as one block T-11483, scooped corners T-12934, a dip inside an edge T-12937, one light for every shadow T-13061 | After T-11480 and T-12929 |
| 07 Courtyard tiles | Time | Text 4, Value 4, Shape 13, Divider 1 | The arch, its tiles and the star, as paths; the tiled border has too many points for that and would be one still picture, not tried. **No one who reads Arabic has checked the words** | Damascus (typefaces). Nicer: tiles as a paint T-12936, right to left T-12943 | After typefaces |
| 08 Big and plain | Weather | Text 8, Value 1, Chart 1 | All of it, in the system letters it was drawn with | Nicer: round bars T-11484, line spacing T-12935 | Now |
| 09 Not by color | Weather | Text 8, Value 1, Shape 11 | All of it; the widget's Python works out the stripes and the steps | Nicer: a pattern as a paint T-12936, a stepped chart T-11484, Avenir Next (typefaces). Before it ships: spoken words for the marks T-7909 | Now |
| 10 Day and night | Time | Text 4, Value 6, Shape 7, Image 1 | Either half alone, in system letters | A layer shown only in light or only in dark: T-12930 saves it, T-12931 shows it in the list; American Typewriter and Didot (typefaces). Nicer: a glow T-12937, marks on a chart T-11484 | After typefaces and T-12931 |
| 11 Off the grid | Weather | Text 8, Value 1, Chart 2, Shape 2, Symbol 1, Pattern 1, Layers 1 | All of it, turned cards included | Nicer: a small tilt for each figure T-11482, a turned layer's room T-12350, holding a layer T-12944, a thicker line T-11484, Avenir Next (typefaces) | Now |
| 12 Letters only | Weather | Text 10 | The page in the system's monospaced letters | Courier New (typefaces). Nicer: closer lines T-12935. Before it ships: spoken words T-7909 | After typefaces |
| 13 My own photo | Time | Text 6, Value 1, Chart 1, Shape 3, the photo behind | The photo under one flat, see-through color | A fade that goes clear over the photo: T-12929, which needs T-11480. Nicer: a dot on the line T-11484, a colored shadow T-12931, dimmed only in the dark T-12930, Avenir Next (typefaces) | After T-12929 |
| 14 Nearly nothing | Time | Value 1, Chart 1 | The time and the sun's line, over a picture of your own wallpaper | No ground at all: iOS puts one behind a widget, except on a Clear or tinted Home Screen. Also see-through white T-12929 and a thread of shade T-12931. Nicer: a thinner line T-11484. Before it ships: spoken words T-7909 | In part: iOS |
| 15 Ugly on purpose | Weather | Text 8, Value 2, Chart 1, Shape 11, Pattern 2, Symbol 1 | The colors, borders, burst and bars; iOS rounds the odd corners | Stretched and squashed letters T-12931; five clashing typefaces (typefaces). Nicer: slanted chips T-12937, letters on a wave T-12941 | After typefaces and T-12931 |
| 16 Small print | Weather | Text 15, Value 1, Chart 2, Shape 5, Symbol 1 | The columns, notes, rules and charts, uneven on the right | Paragraphs even on both edges (no task). Nicer: styles inside a paragraph T-11482, closer lines T-12935, Charter (typefaces). Before it ships: spoken words T-7909 | In part: even edges |
| 17 Cross-stitch | Time | Text 1, Value 1, Shape 9 | Plain square stitches from one Python function, but not all of them: the red thread needs over 1,000 points on Large and gets about 340 | More points for paths (no task); the linen over them, a small see-through tile repeated: T-12936. Nicer: drawing on squares T-12946, guides T-12947, American Typewriter (typefaces). Before it ships: spoken words T-7909 | After more points and T-12936 |
| 18 Neon sign | Time | Text 1, Value 5, Chart 1, Symbol 1, Shape 3, Row 1, the wall behind | Thin colored letters and lines on plain bricks | Glow round letters and lines T-12931; brick and rain laid over each other T-12936; light that fades to clear T-12929, T-11480; tubes lit only in the dark T-12930. Nicer: clips that follow sunrise T-11479 | After T-12931, T-12936, T-12929, T-11480 |
| 19 Engraved silver | Time | Text 6, Value 5, Shape 11 | The plates, the ring's words and the engraved lines, in gray, flat; the still engraving has too many points for paths and would be one picture, not tried | Copperplate, Didot and Snell Roundhand (typefaces); a bright edge under each cut T-12931; shade inside a cut T-12937; silver that swings round the lid T-11480, T-12929. Nicer: the ring's cuts as a chart T-11484, a path from Python today | After typefaces, T-12931, T-12937 and T-12929 |
| 20 Crayon on the fridge | Weather | Text 7, Value 1, Shape 14, Pattern 1 | The crooked paper, magnet, hill, umbrella and rain, in plain color | Chalkboard SE (typefaces); letters of different sizes and heights T-11482. "hi" and "lo" can follow their marks today. Nicer: wax specks T-12936 | After typefaces and T-11482 |
| 21 Fogged window | Weather | Text 7, Value 1, Shape 17, Image 1 | The foggy garden, the drops and a plain dark temperature | A picture as the paint of letters and lines T-12936, stored once for its 17 or so uses T-12354; Bradley Hand (typefaces); another picture for the dark T-12930, T-12931. Nicer: a layout per size T-9994 | After typefaces, T-12936 and T-12931 |
| 22 Gold frame | Time | Text 4, Value 1, Chart 1, Shape 27 | The frame, beads, scrolls and dial, as paths; the gold reads as mustard | Didot and Baskerville (typefaces); gold with five stops at an angle T-11480, T-12929. Nicer: scales as a fill T-12936, corners mirrored T-12931, a sunburst on the chart T-11484 | After typefaces, T-11480 and T-12929 |
| 23 Hill map | Weather | Text 21, Value 1, Chart 2, Shape 19 | The walk, lake, numbers and charts, with fewer height lines and a flat tint behind the words | More points for paths (no task); a close pale shadow round words that cross the lines T-12931; Gill Sans and Baskerville (typefaces). Nicer: real folds T-12929, T-11480, hatching T-12936, a layout per size T-9994 | After typefaces, more points and T-12931 |
| 24 Cut-out letters | Weather | Text 37, Shape 23 | Fixed words, each letter its own Text, set by hand | Words that cut themselves up, each letter with its own typeface, scrap and turn: in T-11482's notes; eleven typefaces (typefaces). Nicer: dots and stripes on a scrap T-12936, torn edges T-12945 | After typefaces and T-11482 |
| 25 Loud comic | Weather | Text 7, Shape 15, Image 2 | Panels, burst, drops and printed dots, with the system's round letters | Marker Felt (typefaces). Nicer: dots that grow (no task), color slipped off its line (no task), hard shadows T-12931, a tail that follows T-12944, bars T-11484 | After typefaces |
| 26 Book spines | Weather | Text 22, Value 1, Shape 57 | Books, heights, bands and turned titles, all from one publisher | Didot, Baskerville and four more (typefaces). Nicer: cloth as a paint T-12936, rounder backs T-12929, close shadows T-12931 | After typefaces |
| 27 One weight | Time | Text 7, Value 1, Chart 1, Shape 2, Divider 2 | All of it; the steps are a path from Python. iOS rounds the corners | Nicer: a stepped chart T-11484, guides T-12947, Helvetica Neue (typefaces) | Now |
| 28 Boiled sweets | Time | Text 7, Value 2, Shape 21, Pattern 1 | Every sweet as a circle or a capsule, in the system's round letters, but flat | Shade inside an edge, which makes a sweet plump T-12937. Nicer: four stops T-11480, white that fades to clear T-12929, colored shadows T-12931 | After T-12937 |
| 29 Messy notebook | Weather | Text 9, Value 1, Chart 1, Shape 13 | The page, tape, scrap, ring and lines; torn teeth as a path | Marker Felt, Bradley Hand and Noteworthy (typefaces). Nicer: soft shadow T-12931, words that follow the edge T-12941, a scrap that turns with what is on it T-12350 | After typefaces |
| 30 All round | Time | Text 5, Value 1, Shape 9 | All of it; the ring and dots are paths from Python, the words follow a circle, and a word's place can follow the dial | Nicer: colors in steps T-11476, words fitted to a curve T-12941. Before it ships: spoken words T-7909 | Now |

</div>


## The gaps, by how many looks each opens

"Opens" means the look can't be called the same without it. A look can need more than one.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The gaps, by how many looks each opens, scrolls sideways" data-n="3" style="--tw:1337px" markdown="1">

| Gap | Task | Opens | Looks | Nicer for (the main ones) |
|---|---|---|---|---|
| **Typefaces the iPhone already has.** Proposal: let a Text or a Value use a typeface that iOS brings with it, so nothing is bundled. We haven't tried it in a widget on an iPhone yet | T-13198: 22 of them, the `typeface` style in `documents/app/builder-blocks.md` (T-8763 is the two bundled ones) | 16 | 01, 03, 04, 07, 10, 12, 15, 19, 20, 21, 22, 23, 24, 25, 26, 29 | 02, 05, 09, 11, 13, 16, 17, 27 |
| Shadows in any color and size, stretching, and the light or dark choice in the list | T-12931, which needs T-12930 first | 8 | 02 (or by T-12941), 10, 14, 15, 18, 19, 21, 23 | 13, 22, 25, 26, 28, 29 |
| Fades with stops, an angle, a chosen point, or round a circle, and fades that go clear | One step in two halves: T-11480 saves them, T-12929 is the sheet where a person sets them | 7 | 05, 06, 13, 14, 18, 19, 22 | 04, 23, 26, 28 |
| A picture or pattern as a paint | T-12936, which needs T-12929 and T-12354 first | 4 | 01, 17, 18, 21 | 03, 07, 09, 20, 22, 23, 24, 26 |
| Shade inside an edge, blur, slant | T-12937, a trial on an iPhone; the build follows only if it draws there | 2 | 19, 28 | 01, 06, 10, 15 |
| Styles for parts of a word, down to one letter | T-11482; its notes ask for a typeface, ground and turn for each letter, and what doesn't fit comes back as a task | 2 | 20, 24 | 11, 16 |
| **More points for paths.** The Builder shares about 8,000 points among all the paths of a widget, its three sizes together. By our count of the drawings 23 needs about 11,000, and 17's long threads get too small a share. 07 and 19 go over too, unless their still patterns become one picture each. Proposal: a bigger budget, or one for each size, after measuring it on an iPhone | **No task yet** | 2 | 17, 23 | |
| **Even edges.** Proposal: a Text whose lines fill the width, with hyphens. The study believes iOS has no such setting; nobody has tried | **No task yet** | 1 | 16 | |
| No ground behind a widget | iOS doesn't allow it on an ordinary Home Screen | 1 | 14 | |
| **Dots that grow.** Proposal: one more pattern, printed dots that grow from one color to the other | **No task yet** | 0 | | 25 |
| **Color off its line.** Proposal: a fill that sits a point or two away from its outline | **No task yet** | 0 | | 25 |
| A chart's marks, steps and thickness | T-11484 | 0 | | 01, 08, 09, 10, 11, 13, 14, 19, 22, 25, 27 |

</div>


Before they ship, looks 02, 04, 09, 12, 14, 16, 17 and 30 also need words for VoiceOver (T-7909).

## The order to build the premades in

1. **08, 11, 27, 09, 30**: nothing is in the way of the picture. 09 and 30 need their spoken words first.
2. **03, 04, 07, 12, 25, 26, 29**, once the iPhone's own typefaces can be chosen. This one gap opens the most. 07 also waits for a reader of Arabic.
3. **05, 06, 13**, then **22**, after T-11480 and T-12929.
4. **02, 15, 10**, after T-12931, and **23** once paths may have more points.
5. **01, 21**, after T-12936, then **18**, which needs T-12931 as well, and **17** once paths may have more points.
6. **20 and 24**, after T-11482.
7. **28** if the trial in T-12937 works, and **19** last, as it needs the most.
8. **14 and 16** in part, or left out until their own gaps are closed: an Investor's choice.
{% endraw %}

</div>
