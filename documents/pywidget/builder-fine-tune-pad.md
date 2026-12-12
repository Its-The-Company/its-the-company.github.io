---
layout: "default"
title: "The Builder&#x27;s fine-tune pad, drawn (T-8247)"
section: "documents"
description: "What this answers. an Investor asked in plan mode on #503 (c7639284474, 6:54 PM ET 12-11; answers c7639416940, 7:00 PM ET). Moving or resizing a piece on the stage is hard when the finger covers the piece. The pad works\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/builder-fine-tune-pad.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 51 · Fri Dec 11</span><span><code>pywidget/docs/design/builder-fine-tune-pad.md</code></span></div><h1>The Builder's fine-tune pad, drawn (T-8247)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-11, from 7:14 PM ET (by `date`). Step 1 of [`ops/plans/builder-fine-tune-pad.md`](../company/builder-fine-tune-pad.html), part of T-4477, the Builder. The build is T-8248, and it waits for the Investors to choose from these frames.

**What this answers.** an Investor asked in plan mode on #503 (c7639284474, 6:54 PM ET 12-11; answers c7639416940, 7:00 PM ET). Moving or resizing a piece on the stage is hard when the finger covers the piece. The pad works like holding the spacebar to move the text cursor. A panel under the stage shows the chosen piece's outline, and a drag there moves or resizes the piece on the stage. The answers chose a Fine-tune button that opens the pad until it is closed (option B). The pad holds the outline, one-point nudge arrows and the live size and place (Q2 B), and a text size slider when the piece is text (Q3 A). The frames show the iPhone and the iPad together (Q5 B). They also draw option C, the pad shown whenever a piece is chosen, so the Investors can compare it with B.

**How the frames are made.** There are 12 SVG frames in `builder-fine-tune-pad/`, six on the iPhone 17e (390 x 844 pt) and the same six on an 11-inch iPad in landscape (1180 x 820 pt). `builder-fine-tune-pad/draw.py` writes them in plain Python, as geometry and text. It draws over today's Builder editing screen as `builder-layout-2/draw.py` draws it, by loading that script and using its pieces: the stage, the widget, the tool row, the size handle, the Layers \| Code picker, the Layers list, the ring and its handles, the lock and the chips. A change to those pieces therefore means running this script again, and `--check` says so if it isn't run. No image model was used, nothing was downloaded or traced, and the type uses system font names only. The five new icons are stand-in paths, and the build uses the SF Symbol named in "For the build".

- `python3 draw.py` writes the frames.
- `python3 draw.py --check` exits 1 unless every frame meets all of these:
  - it is well-formed SVG with a width, height and viewBox;
  - it matches the script's output byte for byte;
  - it embeds and links nothing;
  - it names only the system font stacks;
  - every text colour drawn reaches 4.5:1 on its ground. The lowest is 5.62:1, accent on the raised chip.

  It also prints the iPhone's layer row counts quoted below, worked out from the same numbers the frames are drawn with.

**The look.** These frames use the app's approved Swiss look (`creative/approved.md` item 10) with the [`swiss-tokens.md`](swiss-tokens.html) 2.1 values, in dark mode. The widget is the word of the day in Paper, as in builder-layout-2. Nothing here is a new colour, face or component. The pad is built from pieces the Builder already has:

- a surface card with a hairline;
- sunken tiles with a strong stroke, as the text style buttons use;
- the accent ring with square handles, as the stage draws a chosen piece;
- a round close button;
- label-and-value text in the secondary and primary greys;
- the Opacity slider from a layer's Look, with its typed field (builder-layout-2 section 10), here named Text size.

## Frames

### 1. The pad closed: a Fine-tune button beside the chosen piece (option B)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The pad closed: a Fine-tune button beside the chosen piece (option B), scrolls sideways" data-n="1 2" style="--tw:153px" markdown="1">

| iPhone 17e | iPad 11-inch, landscape |
|---|---|
|  |  |

</div>


**Why.** A button can be seen, and a gesture cannot (the plan's second risk). The button sits beside the chosen piece because that is where the eye already is. It appears only while a piece is chosen and goes when the pad opens, because the pad has its own close button. It is the outlined form of the Builder's pill button, so it reads as a tool and not as a second Save. The screen is otherwise today's: the iPhone shows six layer rows.

### 2. Moving a piece: drag inside the outline


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. Moving a piece: drag inside the outline, scrolls sideways" data-n="1 2" style="--tw:153px" markdown="1">

| iPhone 17e | iPad 11-inch, landscape |
|---|---|
|  |  |

</div>


**Why.** The finger is on the pad, so it never covers the piece. A drag anywhere inside the pad's outline moves the piece on the stage, which draws a dashed outline where the piece started until the finger <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span>. The pad's outline itself stays still, like a trackpad, so the finger never runs out of room. The readout shows the values that are changing in red. On the iPad the chosen row is open at Advanced beside the pad, and its Size and place fields change with the drag, because the pad, the stage and the row edit one frame (the plan's third risk).

### 3. Resizing a corner


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. Resizing a corner, scrolls sideways" data-n="1 2" style="--tw:153px" markdown="1">

| iPhone 17e | iPad 11-inch, landscape |
|---|---|
|  |  |

</div>


**Why.** The outline has eight handles. A corner changes width and height, and an edge changes one of them. The frames drag the top-right corner, so the top rises and Y changes too. While a handle is dragged, the stage shows what it shows today: the four handles, the size chip under the piece and the Keep proportions lock beside the top-right handle. The lock still applies, so a corner drag with the lock on keeps the shape. The pad has no lock of its own, because one model drives both (the plan's third risk).

### 4. A text piece and its text size slider


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. A text piece and its text size slider, scrolls sideways" data-n="1 2" style="--tw:153px" markdown="1">

| iPhone 17e | iPad 11-inch, landscape |
|---|---|
|  |  |

</div>


**Why.** Q3 chose a slider on the pad. It uses the slider the Look's Opacity row already uses, with a field for a typed size, so a person can drag the slider roughly and then type the exact size. The row is shown only when the chosen piece is a Text layer. Whether a Value, which also draws words, gets the row too is left for the Investors to decide (Still open, 1). On the iPhone the row costs 34 pt, and the list still shows three rows.

### 5. The live size and place, and the one-point arrows


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 5. The live size and place, and the one-point arrows, scrolls sideways" data-n="1 2" style="--tw:153px" markdown="1">

| iPhone 17e | iPad 11-inch, landscape |
|---|---|
|  |  |

</div>


**Why.** Each tap on an arrow moves the piece one point, as Q2 asked, and the readout says where the piece now is. The readout appears in every open frame (2 to 6): X and Y on the first line and W and H on the second, in points. They are the layer row's own numbers (Advanced, Size and place): X and Y are the Place, measured from where the layout puts the piece, so they read 0 until it is moved, and W and H are the Size. The iPad frames 2, 3 and 5 show the row open beside the pad with the same numbers. On the iPhone there is no room for the open row while the pad is open; it shows the same numbers once the pad is closed. The arrows are 44 x 36 pt tiles with 44 pt targets, the size Apple's guidelines ask for. A long press repeats the nudge as the system steppers do. The readout is a label and cannot be typed into, because typing an exact value is already done in the layer's row (Advanced, Size and place).

### 6. Option C: the pad whenever a piece is chosen


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 6. Option C: the pad whenever a piece is chosen, scrolls sideways" data-n="1 2" style="--tw:153px" markdown="1">

| iPhone 17e | iPad 11-inch, landscape |
|---|---|
|  |  |

</div>


**Why.** This is the option the Investors asked to see drawn. Choosing a piece opens the pad, and choosing nothing (a tap on the empty stage) closes it. There is no button and no close. It is the same pad as B, so the build has one component for both. The comparison follows.

## The room on the iPhone (the plan's named risk)

On every iPhone frame the stage, the pad and the layer list are all in view at once.

- **The pad closed (frame 1, today's screen): 6 layer rows.**
- **The pad open (frames 2, 3, 5 and C's frame 6): 3 layer rows**, with most of a fourth showing.
- **A text piece (frame 4): 3 layer rows**, exactly.

The stage keeps its usual 190 pt, because the stage is what the person is watching. The pad takes 144 pt, or 178 pt with the text size row. The preview's size handle steps aside while the pad is open and comes back when it closes. That is the only part of today's screen that moves, and it is what keeps three rows on the phone (Still open, 2). The list scrolls so that the chosen piece's row is among the three, highlighted.

On the iPad the pad sits under the stage in the left column, and the stage gives up the height. The pad takes nothing from the list on the right, which shows all eleven Medium rows (frames 1, 4 and 6) or the chosen row open at Advanced (frames 2, 3 and 5).

## B and C compared, for the Investors to choose


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: B and C compared, for the Investors to choose, scrolls sideways" style="--tw:839px" markdown="1">

| | B: a Fine-tune button (the answers' choice) | C: always shown while a piece is chosen |
|---|---|---|
| Finding it | A labelled button beside the piece, seen the first time a piece is chosen | Seen without looking for it; there is nothing to find |
| Steps | Choose the piece, then tap Fine-tune; the pad stays until closed, even when another piece is chosen | Choose the piece |
| Room on the iPhone | 6 layer rows until it is opened, 3 while it is open | 3 layer rows whenever a piece is chosen, 6 only with nothing chosen |
| Someone who never uses it | Loses nothing | Loses three rows every time they choose a piece to rename it or open its row |
| Build | The pad, the button and the close | The pad only |

</div>


**My view.** B is the better default for the phone. Choosing a piece is also how a person reaches its row's settings, and under C every one of those visits costs half the list. C's advantage is that nothing has to be found, and that matters most on the iPad, where the pad takes no rows from the list. If the Investors want both, the pad itself is the same component. B on the iPhone and C on the iPad would be one setting in the build and nothing new to draw. That is a proposal, not something the answers chose.

## For the build (T-8248)

- **Speed, the build's to try.** Q4 asked the build to try three speeds and keep the one that feels most useful: the same distance as the finger (1:1), a quarter of it, and a switch between the two. The frames draw no switch. If the switch wins, it is a two-choice picker, the same control as Small and Medium, and the pad grows by one row. The build keeps the speed in one place so the trial is cheap, and the docs record what each speed felt like.
- **VoiceOver: never drag-only.** The outline is one adjustable element, read as "Fine-tune, definition, X 0, Y 0, width 116, height 31 points". Swiping up or down moves the piece one point, and its actions are Move left, right, up and down, Wider, Narrower, Taller and Shorter. Each arrow is a button ("Move right 1 point"). The slider is the system slider, read in points, and the close button reads "Close fine-tune". Every change the pad makes can also be made in the layer's row without the pad.
- **One model.** The pad, the stage's drag and handles, Keep proportions, zoom, and the row's X, Y and size steppers all edit the same frame, so each shows the other's change at once. Undo treats a pad drag as it treats a stage drag.
- **Symbols and identifiers** (proposals; Idris confirms each at build time):


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: For the build (T-8248), scrolls sideways" style="--tw:795px" markdown="1">

| Control | Identifier *new* | Symbol |
|---|---|---|
| Fine-tune button (B) | `builder.fineTune` | `arrow.up.and.down.and.arrow.left.and.right` |
| Pad | `builder.fineTune.pad` | |
| Outline (adjustable) | `builder.fineTune.outline` | |
| Arrows | `builder.fineTune.left`, `.right`, `.up`, `.down` | `arrow.left`, `arrow.right`, `arrow.up`, `arrow.down` |
| Readout | `builder.fineTune.readout` | |
| Text size | `builder.fineTune.textSize` | |
| Close (B) | `builder.fineTune.close` | `xmark` |

</div>


## Still open

1. Should the text size row also show for a Value, which draws words too (the definition, the word)? The frames follow Q3's words and show it for a Text layer only.
2. The preview's size handle steps aside while the pad is open. Without that, the iPhone shows two layer rows with a text piece instead of three.
3. B or C, or B on the iPhone and C on the iPad: the Investors' choice, from frames 1 to 6.
{% endraw %}

</div>
