---
layout: "default"
title: "The palette plan, held against the rulings, and one list of steps"
section: "documents"
description: "Ines, 12-24 (T-12876), a doubter&#x27;s reading of palettes-in-setup.md (&quot;the plan&quot;). Read and corrected by Pernille the same night, and joined with the additions in reach.md. Nothing here is built or run. What was wrong is\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/palette-plan-checked.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/free-look/palette-plan-checked.md</code></span></div><h1>The palette plan, held against the <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>, and one list of steps</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, 12-24 (T-12876), a doubter's reading of `palettes-in-setup.md` ("the plan"). Read and corrected by Pernille the same night, and
joined with the additions in [reach.md](reach.html). Nothing here is built or run. What was wrong is listed at the end.

## Verdict

**The rule at the top of the plan is right. The steps under it don't yet deliver it.** Keep its tasks 1 to 8 as one maker's optional
tool. Change the order and add what is missing:

1. **Nothing in the plan lets a person steer a whole look.** Task 9 takes out the one place where a hand can do so today.
2. **Work by hand waits in line behind palettes.** A Gauge's color by hand waits for six palette steps and two others.
3. **Most looks are stopped by something smaller than a palette:** a color can't be see-through, a fade has three directions and
   three colors, a shadow is black. The drawing code can already do nearly all of it. Steps E1 and E2 come first for that reason.
4. **Pages aren't covered.** Jeremy named them. The plan says so itself.
5. **Several older theme lines still describe ready-made looks.** Notes hold them back; the lines themselves need new words, or to close.
6. **"Match my Home Screen" was promised as a yes, and no step reads a color from a person's picture.**
7. **We told the Investors at 3:30 PM that the board matches the plan, and it did, in the notes.** Some lines' older text and T-11805's
   "Done when" still say otherwise: see "Board lines".

## The words that decide


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The words that decide, scrolls sideways" style="--tw:690px" markdown="1">

| Short name | Who and where | Words |
|---|---|---|
| **Free** | an Investor, c8044856215 | "the theme should be completely customizable and steerable into however the User wants" |
| **No presets** | same | "There shouldn't be preset options (such as Harbor and Clay)" |
| **No box** | same | "Widgets shouldn't be put into a box defined by a Palette (although a widget could certainly include a Palette setting ...)" |
| **Each Page** | same | "just the "default" palette (light and dark theme, essentially blank) for each widget/Page" |
| **Anything** | same | "match their widget appearance with their home screen or add whatever kinds of visual elements that they like" |
| **By hand** | an Investor, c8041352505 | "a widget's colors can be manually selected, they don't NEED to come from Setup" |
| **Setup** | an Investor, c8041144138 | "arbitrary Setup settings are preferred over set Theme options" |
| **Paper** | an Investor, c8041237377 | "I agree with the recommendations, and Paper as the default theme for new widgets" |
| **No made-up limits** | an Investor, #325 c7607213169 | no such rules "unless they are an actual technical requirement or app review concern" |

</div>


## The plan, part by part


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The plan, part by part, scrolls sideways" style="--tw:724px" markdown="1">

| Part | Ruling | Why |
|---|---|---|
| Nothing asks for a palette or a theme first; no ready-made palettes | stays | No box, By hand, No presets |
| As many options and colors as a maker likes; the 256 KB file is the only stop, said in words | stays | The reason is a real one |
| Drawings: the maker's page, Setup, Edit Widget | stay | They show a maker's own setting, not ours |
| "Let people change it in Setup" on a layer | **changes** | It always makes or joins a Palette. Offer "one color" first (No box). The design file has that kind of setting |
| Colors a person may pick in Setup | **changes** | Only the ones the maker listed. A maker should be able to allow any color. Step K |
| A color pick doesn't start a copy again | stays | an Investor asked for it |
| Any other pick does, "our limit, not the iPhone's" | **changes** | A typeface pick shouldn't lose a game. Step J |
| The theme button goes | **changes** | Right to drop the theme's name, wrong to drop whole-widget colors with it. Step A |
| New widgets start on Paper, light and dark | stays | The typeface waits for question 4 |
| Point out hard-to-read words, never refuse | **changes** | The check lives on the palette page. Words colored by hand in other widgets get no hint. Step L |
| Tinted and Clear Home Screens drop colors | stays | The iPhone does that |
| Designs without color settings compile to the same bytes | stays | Protects finished widgets |
| The four questions | stay | They are asked. Don't reword them now |

</div>


## Steering: what is there, what is lost

The Theme panel changes a whole widget in one move: background, text color, icon color and the surface under a Gauge, a Progress bar
and the refresh button, each in light and dark, and typeface and corners, one value for both. A layer with its own value keeps it.
Edit with AI can change the same values, through the theme's `look`. Task 9 gives the typeface a new home, and the background has
one. Text color, icon color, that surface and corners get none. So: take out the theme's **name**, keep the **values** (step A), and
build steering on them (step C). The mockup in this folder is where to try steering before we build it.

## The steps

One list: Ines's A to L, the additions of reach.md as E1 to E3 and M to W, and X1 to X4 from [free-look.md](free-look.html). "By eye" is a Simulator in light, dark and the largest
text. Sizes are judgments. "Waits" is an answer on #643; a dash means none.

**First group: "I can make it look how I want"**


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The steps, scrolls sideways" data-n="7" style="--tw:1979px" markdown="1">

| Step | What a person can do after it | Size | After | Files | Shown done by | Waits |
|---|---|---|---|---|---|---|
| **M** Mend the widget's fading background | See the fade they set behind the widget, not one flat color. Only a design with a theme loses it, and Paper, where new widgets start, is one | S | a look first | `TreePaint.swift` | A test of the picture, not the tree. By eye | – |
| **B** Every part's color by hand (half of T-12808) | Color a Gauge, a Divider, the refresh button; round a Gauge and a Progress bar | M | – | `blocks/divider.py`, `compiler.py`, `TreeView.swift`, `BuilderStylePanel.swift` | UI test of each, in a design with no theme and no palette | – |
| **E1** One paint, wherever a color goes | Make any color see-through, a fade at any angle with any colors, a glow, or a turn around a middle: on letters, grounds, shapes, lines, tracks and the widget | L: file half M (T-11480), screen half M (new) | M, T-12341; not T-11476, which only stops from data need | `design.py`, `BuilderDesignReader.swift`, `compiler.py`, `BuilderPaintSheet.swift` (new) | Host test of each kind in each place; UI test makes one fade by tapping. By eye | – |
| **A** Whole-widget look without a theme | Set text color, icon color, the surface under a Gauge, typeface and corners once, on the widget's own row | M | T-10080, for one shared file; the button goes after A | `BuilderThemePanel.swift`, `BuilderStylePanel.swift`, `BuilderCanvasView.swift` | UI test: one color changes each layer without its own; an old design draws the same | – |
| **E2** Settings for what is already drawn | Give a layer its own shadow (color, place, softness, more than one), blend it with what is behind, rub a shape out of what is under it, mirror, stretch, smooth its corners, pull neighbors closer, show it only in light or only in dark | M, M: the file, then the screen | T-12341, same files | `catalog.py`, `compiler.py`, `BuilderStylePanel.swift` | Host test of each key; UI test sets a red shadow. By eye | – |

</div>


**Next: the rest of the looks**


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The steps, scrolls sideways" style="--tw:2084px" markdown="1">

| Step | What a person can do after it | Size | After | Files | Shown done by | Waits |
|---|---|---|---|---|---|---|
| **L** Hard-to-read hint on any layer | See a quiet hint and an offered color, or keep theirs | S | – | `BuilderStylePanel.swift`, `ScreenTheme.swift` | Test: a pale color gets an offer and can be kept, with no palette | – |
| Theme button out; "make it red" | No theme name anywhere; the AI colors layers | S, S | A | T-12808's and T-12809's own | Theirs, less the palette half | – |
| **N** Land what is written | Narrow and wide letters, outlined letters, a fade in letters, words on a circle, own cuts, a picture's tint | done but for the run | – | T-12339 to T-12344 | A build, their tests, an iPhone 17e look | – |
| **E3** A picture or a pattern as a paint | Fill letters, bars, lines or grounds with a picture, or a tile that repeats | M | E1; with T-12354 | `design.py`, `compiler.py`, `TreePaint.swift`, `BuilderPaintSheet.swift` | Host test; memory measured with a large picture. By eye | – |
| **O** Our own Gauge and Progress bar | Change the width, ends, marks, zones and needle of each | L | the steps T-11483 names | T-11483's | Its own | – |
| **P** Corner by corner, and the outline's line | Shape each corner alone: round, cut, scooped, notched; dash the outline, move it in | S | T-12343 | `looks/cut.py`, `compiler.py`, `BuilderStylePanel.swift` | Host test; the outline and shadow follow the corner. By eye | – |
| **Q** The rest of the text settings | Underline, set space between lines, all capitals | S | – | `catalog.py`, `compiler.py`, `BuilderStylePanel.swift` | Host test; a live timer still ticks with each | – |
| **R** Chart marks | Set bar width and round ends; smooth or stepped line; a ribbon; a line for now | M | T-11484 | T-11484's | Its own | – |
| **S** Lists | A line between rows, row colors in turn, each row a step further along | S | – | `blocks/list.py`, `compiler.py`, `BuilderListBlock.swift` | Host test: no line after the last row, either way it runs. By eye | – |
| **T** Dark colors in an animation | Give a drawn animation's fills a dark color | S | – | `TreeAnimation.swift` | Test of both appearances. By eye | – |
| **K** One color in Setup, any color | A maker offers one color, which works today with a list; now a person may also pick any color at all | M | T-12802 | `BuilderSettingsFields.swift`, `SettingsPage.swift`, `WidgetSetup.swift` | UI test: a color not on the list shows on the widget | – |
| **J** Any look pick keeps your game | Change a typeface or a corner in Edit Widget and keep a saved count. The widget still runs once | M | T-12800, T-12802 | `WidgetPlacement.swift`, `WidgetSetup.swift` | Test: a look pick keeps saved data; a pick that means new data starts fresh | – |
| **C** Steer a whole look | Say or drag "warmer", "softer", "tighter", or turn the light on every shadow at once; undo one part; keep layers out | L, a design first | A, E1, E2 | `AIEditBuilder.swift`, A's files | Test: one steer, one part undone, a kept-out layer the same | – |
| **D** Keep a look, use it again, send it | Keep a widget's look under your own name; use it on another widget; send it as a file | L | A, E1, E2 | `WidgetLookFile.swift` (new), Builder, Projects | UI test: keep, use, undo; what had no place is listed; a broken file is refused in words | 1 to 3: it takes the place of theme sharing, which we said waits |
| **H1** My colors on my widgets | Pick colors and several of your own widgets, change them together, undo | M | A | Builder, Projects | UI test: two change, a third doesn't, undo restores both | 1 |
| **I** Your own font file | Add a font file you have and use it | M | a look at rights and memory | Files import, widget extension | On an iPhone: it shows on the Home Screen, and falls back when removed | – ; the rights look decides |
| **U** Letters that fit their curve or frame | Shrink a long line to fit its curve, stretch a word to its frame's height. Arched words are T-12339's | M | N | `letter_shapes.py`, `TreeLetters.swift` | Host test; a live time is refused in words. By eye | – |
| **V** Look at four effects on an iPhone | Nothing yet. It decides slant, blur, light inside an edge, and an edge that melts away; then a pressed button, a turned button's tap and three glows | S | – | a test design, `ops/runs/` | The four on the test iPhone's Home Screen, with memory | – |
| **W** Read right to left | Turn a whole widget to run from the right. Its language's digits and hours come after, and have no line yet | M | – | `design.py`, `compiler.py`, `TreeView.swift` | Host test; an Arabic widget by eye, and read by VoiceOver | – |
| **X1** Hold a layer to another | Set a note under a word and have it stay there when the word grows | M | a look first | `TreeView.swift`, `compiler.py`, `BuilderStylePanel.swift` | Host test: two layers that hold each other are refused in words. By eye | – |
| **X2** A rough or torn edge | Tear a card, crumble a title, make an outline wobble, with no points to type | S | T-12342, T-12343, P | `looks/edge.py` (new), `compiler.py`, `BuilderStylePanel.swift` | Host test: one seed, one edge. By eye | – |
| **X3** A picture in few colors or in squares | Draw a photo in pure black and white, in flat inks, or in squares | M | T-12344 | `blocks/image.py`, `compiler.py`, `TreeView.swift` | Host test of both; memory measured. By eye | – |
| **X4** Guide lines and a grid | Set their own lines or squares; a dragged layer catches on one and can be pulled off; half points | M | X1 | `BuilderCanvasModel.swift`, `BuilderDrop.swift`, `compiler.py` | UI test drags a layer onto a line and off it. By eye | – |
| **G** Colors from your own picture | Pick a picture of your wallpaper, get colors, change any of them | M | H1 | `PictureColors.swift` (new) | Known pictures give known colors; the picture isn't kept or sent | 1 |
| **F** Pages start plain and are colored by hand | Start a Page in plain light and dark, then color each piece, fields and switches too | L | tasks 5 and 6 of `pages-any.md`, on no board line yet | that design's | UI test: a field and a switch by hand. By eye, and on an iPad | 4, typeface only |
| **H2** Match the rest | Match typeface, corners and backgrounds; match a Gallery widget's own copy. Pictures and patterns stay as they are, and the result shows before it lands | L, a design first | H1, G | named by its design | As the plan's task 12 | 2 and 3 |

</div>


**On the board:** M T-12926, B T-12927, A T-12928, E1 T-12929, E2 T-12930 and T-12931, K T-12932, J T-12933, P T-12934, Q T-12935,
E3 T-12936, V T-12937, C T-12938, I T-12939, S T-12940, U T-12941, T T-12942, W T-12943, X1 T-12944, X2 T-12945, X3 T-12946, X4 T-12947,
H1 T-12948, G T-12949, D T-12951. T-12950 is an icon set's colors taken from a widget, in place of T-9278.

**Files the table leaves out.** Every step with a new key also changes `catalog.py`, `design.py`, `BuilderDesignReader.swift` and
`AIEditBuilder.swift`. Every step that changes what is drawn also changes both `ViewTreeSchema.swift` files, `viewtree.schema.json`,
`render.py` and `pywidget_ui`'s two files. The board lines name them all.

**Is the order right?** Ines's was B, A, L, then the theme button, then C, D, H1, E. Two changes. **E goes ahead of C and D:** a look
that can be steered or kept holds only what the design file can say, so building those first means building them twice. **M goes
first of all:** a tester who sets a fade behind the widget and gets a flat color will doubt everything after it. The palette tasks
(T-12800 to T-12807) run beside the first group and hold none of it up.

**The smallest first group is the five steps above.** M and B stop the app from ignoring a color. E1 and E2 open the most looks per
day of work, for the drawing code has nearly all of it. A makes it quick. With fewer, a tester still meets "why can't I?" on the
first layer. None of the five waits for an answer on #643.

**What Edit with AI should offer:** the change asked for, on the layers it touches, shown before it lands. Never a list of looks,
never a palette unless the person asks for one. Each step that adds a key adds it to what the AI is told, in the same change.

## What the design file needs

**What an older app does is the same for every new key:** its Builder won't open the design. A design file names only the catalog's
major number, so the older app can't tell that the design is newer. It says a layer "has a style the Builder can't use" (a "setting",
for a key that isn't a style). Widgets already on that phone aren't touched. E1 should add "It may come from a newer PyWidget" to those words, as `bad_block` already says.
Designs without the new keys keep their bytes.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: What the design file needs, scrolls sideways" style="--tw:519px" markdown="1">

| Step | New key and its shape |
|---|---|
| M, B's Gauge color, A, H1 | None. A keeps its values in `theme.look`. The Gauge's color is saved today and not used |
| B | Rows the block didn't take: `foreground`, `background` on `divider`; `background`, `corners` on `refresh_button`; `corners` on `gauge`, `progress` |
| E1 | Any paint may also be `{"color": "#rrggbbaa", "dark": "#rrggbbaa"}` or `{"gradient": {"kind": "linear", "angle": 30, "stops": [{"at": 0, "color": "#…", "dark": "#…"}]}}`; kinds `linear`, `radial`, `angular`. The old rows (`gradient`, `gradient_to`, and T-12341's `foreground_gradient`) are read as before |
| E2 | `shadows: [{"color", "x", "y", "radius"}]`; `blend: "multiply"` (21 words, `destinationOut` rubs out); `mirror: "x"`, `"y"` or `"both"`; `stretch: [1, 1.4]`; `corner_smooth: true`; `spacing` below 0; two new words, `"light"` and `"dark"`, for `show_in`, which has StandBy, night, Lock Screen and tinted today |
| E3 | A paint `{"picture": "<asset>", "fit": "fill"}`, `"fit"` or `"tile"`, with `"size"` for a tile |
| N | The keys those six lines have written |
| P | `corner_each: [12, 0, 12, 0]`, `corner_kind: "cut"`, `outline_dash: [4, 2]`, `outline_ends`, `outline_inset` |
| Q | `underline: true`, `line_space: 4`, `capitals: true` |
| O, R | None of their own: they are made of layers. R needs `width`, `ends` and `curve` on the Chart |
| S | On a `list`: `between: {"color", "width"}`, `grounds: [paint, …]`, `step_x: 6` |
| T | `dark` beside a fill's color in the drawn animation; no design key |
| K | `any: true` on a `color` setting. `WidgetSetup` drops a value that isn't listed, so that check changes too |
| J | None. T-12802 has the send work out which picks only change a color; look picks are marked the same way |
| D | None in a design. A file of its own: `ScreenTheme` holds four colors with their second ones, corners, one typeface, a ground and four words, and refuses the rest |
| I | A font named by its file in the project: `font_file: "Name.ttf"`. A design whose file is gone draws in the system font and says so |
| U | `letter_fit: "height"` |
| W | On the widget itself: `direction: "rtl"`; `language: "ar"` with the digits, later |
| X1 | `hold: {"to": "<layer>", "at": "top", "x": 0, "y": 0}` |
| X2 | `edge: {"kind": "torn", "amount": 3, "seed": 7, "sides": ["right"]}` |
| X3 | `picture_look: {"levels": 2, "square": 3}` on an Image |
| X4 | On the widget itself: `guides: {"x": [16, 120.5], "y": []}`, `grid: 2.5` |
| C, F, G, H2, V | Named by their designs, or none |

</div>


## Limits the looks ran into, and what opens each

From all 30 pages of `looks/notes/`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Limits the looks ran into, and what opens each, scrolls sideways" style="--tw:640px" markdown="1">

| Limit | Opened by |
|---|---|
| Other typefaces (most of the notes) | T-8763 for ones we bundle, **I** for a person's own |
| A thick or odd-shaped progress, own scale, zones, needle | T-11483 (**O**), T-11479 |
| Chart marks, paints for up and down, high and low, stems | T-11484 (**R**), which should add a shape and turn for each bar; T-11476 |
| Signs in a line, raised numbers, color and size letter by letter | T-11482, which should add width, outline and a ground of its own for one letter |
| Cuts and holes; outlines; tint; a turned layer's room; places from data; spoken words | T-12343; T-12342; T-12344; T-12350; T-11475, T-11481; T-7909 |
| Colored shadows, rubbing out, mirrored leaves, one layout in dark | **E2** |
| Chalk, crayon, stripes and pictures inside letters, bars and rings; foggy glass | **E3**; the blurred picture is saved blurred until **V** |
| Wider colors than #rrggbb | **E1** should take them: `"space": "p3"` beside a color. S, once seen on an iPhone |
| Light inside an edge, cut-in letters, relief, a melting edge, blur | **V** first. A picture drawn by Python until then |
| Letters stretched to a height | **U** |
| Ink that follows a picture | **G**, question 1 |
| All shadows from one light, scattered pieces, one size and weight for every word | **C** |
| A widget that reads right to left, with its own digits and marks | **W**. Neither the code nor the board has it |
| A chart bent into a ring, a ring that turns with the clock | T-11479 (a path from numbers), and a layer's turn from data, in the app today |
| Curved words that shrink to fit | **U** |
| A mark, a note or an arrow that stays with what it belongs to | **X1**; on a chart's point, T-11484 as well, whose points are layers |
| Torn, crumbling and wobbly edges | **X2** |
| A photo in a few flat colors, or in squares | **X3** |
| Layers held to three lines or to squares | **X4**. Letters and charts made of stitches stay a drawing |

</div>


**Nothing will open these, and we should say so:**

- *iOS owns it:* the widget's own corners and holes through to the wallpaper, a clear ground on a normal Home Screen, seeing what is
  behind the widget, the name under it, own colors on Tinted and Clear, movement between two drawings, feeling the phone tilt, a slow
  change at sunset.
- *Python or a picture does it today, and a setting would serve one look:* text in columns or flush on both sides, a big first
  letter with words around it, letters and charts made of stitches, map lines and folds, engraved patterns, a line that swells, two
  letters woven, the shape of a drip, a frame with corner pieces, glass that lights its neighbor, words that avoid a photo's busy part,
  scribbled underlines. Edit with AI can write each as a drawing. It is also the way to X1's and X3's looks until those are built.
- *Two layers do it:* a fill and an outline that don't meet.
- *Limits of the mockup, not of the app:* things moving down when a line grows, a value or a sum inside a sentence, yesterday's
  number, "in two hours" said right, a box that grows with its words, a List that runs across.

## Limits of ours with no iPhone reason

- T-11476 and T-11805: 16 entries, 8 stops, 16 steps. Both lines' notes drop them; T-11805's "Done when" still asks for a ninth stop to
  be refused.
- T-11480: 2 to 6 stops. Layer backgrounds and T-12341's letters: three colors, fixed directions. Shadows: three sizes, black.
- Edit Widget: six setting rows. iOS fixes the number when the app is built; the six is ours, and T-12851 builds on it.
- A Choice's saved value: 40 characters. A typed text may be longer.
- A pick that isn't a color starts a copy again (step J).

Each needs a measured reason in its line, or the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> goes. Accepted as written: the 256 KB file, 12 settings (memory), and a live
timer that stops inside a fade (seen on an iPhone SE, T-10616).

## Board lines the lead should change

These changes went on the board on December 25. The new steps are T-12926 to T-12951.

- **Fix the words:** T-11480, T-11805, T-12711, T-12801, T-12802, T-12804, T-12805, T-12808, T-12809, T-12810, T-8718, T-12705. The last two
  wait for #643.
- **A note is enough:** T-11476, T-11482, T-11483, T-11484, T-12691, T-9950. Nothing for T-12339, T-12341, T-12803, T-12806, T-9280.
- **Hold until #643 is answered, then close:** T-8714, T-8715, T-8716, T-8717, T-8719, T-9278, T-9279 and T-7123. The published plan says
  that most of them wait for questions 1 to 3, so each now waits on #643, with a note. T-9950 and steps D, G, H1 and Y take what was good.
- **Close after step A:** T-12872. Step A covers it, so it now waits for T-12928.
- **New lines** for every step above but L, N, O and R, which have one; H2, which waits for its design; and F, until `pages-any.md`'s tasks
  5 and 6 have lines.
- **`screen-themes.md`** needs one line at its top saying #643 overrules its ready-made set and its Gallery <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>.
- **No correction is owed to the Investors.** Our 3:30 PM reply said the board matches the plan. The old numbers were still in the text of
  T-12802, T-12803 and T-12804, but each line's notes of that afternoon already took them back.

## Not checked

- Nothing was run: no phone, no Simulator, no build. The flat background was found by reading; see it once before mending it.
- What a large background picture, a tile or a person's font costs in the widget's memory. E3 and I depend on it.
- Whether Edit Widget could offer any color at all. K may be possible only on the Setup screen.
- The words an older app shows were read in the code, not seen. Page work under way (T-12795) wasn't read.

## Read by Pernille

Right as written: all nine rulings, the board's old numbers and names, the file names, and the finding that whole-widget colors would
be lost. Wrong or out of date, and mended above:

1. "Typeface and corners, each light and dark": they have one value for both. Only the four colors have two.
2. "The one place that steers a whole look": the one place by hand. Edit with AI changes the same values.
3. "Five palette steps" ahead of the Gauge: six (T-12800 to T-12805), and T-11476 and T-11474 before them.
4. Step B "after T-10080 (same files)": B's files aren't T-10080's. Only the theme button's half shares one.
5. Step E "after T-11476": only a fade whose colors follow data needs it. A fixed one needs nothing.
6. T-9280 waits for T-9278 or T-8718: its links don't say so. Only old words in its text do.
7. The older theme lines "still hand out" looks: their notes already say not to build them as written.
8. "The theme file can hold a look a person kept": only its colors, corners and typeface. Step D needs its own file.
9. "Saved text: 40 characters": that is a Choice's value.
10. A picture behind everything: yes today, an Image layer at the back with Edge to edge on. Not seen in every size.
11. Mine, in reach.md, "What to add", 1: an older app does **not** refuse a new design as newer. It says a layer has a style it can't use.

## Held against the board by Idris

The same night, with the board and the code as they were on main at 11:40 PM ET. Mended above:

1. The board did match our 3:30 PM reply, in its notes. No correction is owed.
2. H1 and D wait for #643. What they replace is on our published page as waiting for questions 1 to 3.
3. E2 is two sessions, and its file half comes after T-12341. K comes after T-12802, not A: one color from a list works today.
4. U doesn't arch words. T-12339 does, and U shrinks a long line, which this page had asked of T-12339.
5. X1 and X3 aren't for one look each. By the notes, eight looks wanted a layer held to something, and three a picture in few colors or
   squares. So [free-look.md](free-look.html) is right to build them, and this page was wrong to leave them to Python. Its own counts,
   ten and four, take in a few looks that wanted something near it.
{% endraw %}

</div>
