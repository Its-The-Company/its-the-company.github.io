---
layout: "default"
title: "The Follows row and an opened Progress bar: mockups"
section: "documents"
description: "python3 -I draw.py draws the 12 frames in light and dark, 390 by 844 pt, then checks them. --check checks and writes nothing. Each frame is two files: &lt;name&gt;-light.svg and &lt;name&gt;-dark.svg. The grey ring is a finger and\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/atomic-layers-readme.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/atomic-layers/README.md</code></span></div><h1>The Follows row and an opened Progress bar: mockups</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-22 (T-11472, step 1 of [../atomic-layers.md](atomic-layers.html) section 7). **Nothing here is in the app yet.** Ines reviewed the frames on 22 December and passed the pattern, and every change she asked for is in them (section 9 there). Steps 4, 5b, 8, 12a and 12b build from these.

`python3 -I draw.py` draws the 12 frames in light and dark, 390 by 844 pt, then checks them. `--check` checks and writes nothing. Each frame is two files: `<name>-light.svg` and `<name>-dark.svg`. The grey ring is a finger and isn't part of the app. There is no frame 10: it showed the design's first sentence beside 08, and 08 was chosen. The others keep their numbers, because the steps name them.

## Decided in the review

Section 9 has each decision in full.

1. **One line per case (08), in place of the design's sentence.** Each line is one case, in percent, with a small picture of the bar. The file stores the same four numbers.
2. **One Follows row for the whole Progress bar (03).** It changes every layer inside that follows that value, is worked out from the layers and adds nothing to the file. Full at is under it, and reads "Mixed" where the layers' numbers differ. Step 12a builds both.
3. **System look is stored as the old block,** behind a switch on the group (step 12b). Whether it exists at all is for the Investors (section 8, item 1). It isn't drawn.
4. **A new line is 12 pt (06).** The Builder writes that when a person taps Line or Arc (step 8). The catalog's own default stays 2.
5. **A group's order (03):** Name, Align, Follows and Full at, its layers, Follows Data, Advanced options. The last two are below the screen.

## The frames


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The frames, scrolls sideways" style="--tw:519px" markdown="1">

| Frame | What the person does |
|---|---|
| `01-components` | Opens +, scrolls to Components and taps Progress bar |
| `02-progress-bar-opened` | Sees what they got: Track, Fill and Percent in the Layers list, the new pieces ringed on the widget |
| `03-progress-bar-one-value` | Opens the Progress bar and changes its value, or the number it is full at, once for all its layers |
| `04-blank-add-shape` | Starts blank: opens + and taps Shape |
| `05-blank-choose-line` | Reads that a bar is a Line, and taps Line |
| `06-blank-follow` | Taps Follow… beside Length |
| `07-blank-pick-value` | Taps Battery level. With nothing there to pick, they would tap Connect more data… |
| `08-number` | Has a bar that follows the battery: at 80, the sample's number, it is 80% long |
| `09-number-try` | Drags Try to 35 and sees the bar at 35%. Back to 80 ends it |
| `11-colour-try` | Makes the line red at 20 or less and blue at 50 or more, blended between, and tries 15 |
| `12-choice-try` | Makes a Symbol a triangle below 20, an information sign below 50 and a check mark otherwise, and tries 15 |
| `13-problems` | Reads what is wrong, in words, under the line that is wrong. The bar stays as it was |

</div>


Step 8 builds Length, so every frame that shows it waits for that step. A bar started blank has no pale track and no percent; those come with the Component.

## What I chose where the design left it open


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What I chose where the design left it open, scrolls sideways" style="--tw:734px" markdown="1">

| Frame | What I drew | Why |
|---|---|---|
| 03, 06, 08 | "Follow…" at the end of a row; the Follows row appears once the setting follows | A Follows row under every setting would undo the compact panel of T-10085 |
| 03 | VoiceOver's hint on Follows and on Full at: "Changes Fill and Percent together." | It takes the place of a caption, so that all three layers show |
| 06 | The eleven kinds fold to one row once one is chosen, with Length next | The grid is about 260 pt tall and would push Length off the screen |
| 07 | Values grouped by data file, each with its sample number; only numbers are listed | A person knows a value by its number. A Gauge lists only numbers today |
| 07 | "Nothing", at the top, stops the setting following | "Its own", today's word, doesn't say what happens |
| 07 | "Connect more data…" last, with a plus, under the note on what is listed | A widget with no numbers had no way on |
| 08 | "or less" and "or more" | They say what happens past the two ends (the design's `clamp`, which has no row) |
| 08 | The lines come filled in, guessed from the sample | Empty fields would stop a beginner |
| 08 | "No value" is the setting's own number. Length's becomes 0% when a value is picked, and 100% again with Nothing | A full bar with no data would mislead |
| 08, 11, 12 | The same kind of lines for a number, a colour and a choice | Learned once |
| 08, 09 | Try stays at the foot of the panel | It moves the value, so every layer that follows it moves, and a long list never hides it |
| 09 | "Trying 35" and "Back to 80" beside the widget; nothing is saved | The widget is showing a number that isn't real |
| 11 | Each colour stop is a row; the strip over Try is only a picture | On a strip, two close stops can't both be 44 pt to touch |
| 11 | Red and blue are plain colours that match the Paper theme's, each with its dark twin | No new colour, and a stop can't be a theme colour (section 3), so changing the theme leaves them as they are |
| 12 | Symbols the app offers now | `battery.25`, the design's example, isn't in its list |
| 13 | "Make the first number smaller than the second." The bar stays at 80% | These lines have no Lowest and Highest to name. A range that can't work isn't written, so the last good one stays |
| 13 | "The widget has no data called level. Choose another value.", for the design's "Follows Used, but the widget has no data called Used yet." | The Follows row above it already says what is followed; the second sentence says what to do |
| 08 | A setting that follows leaves the Follows Data section; Show when and VoiceOver says stay there | One setting never has two rows |
| 01, 04 | My drafts: the short lines for Needle gauge, Bar chart, Line chart and Python | T-11691 names the Python layer |
| 01 | The design's seven first, in its order. The seven pattern figures, Die and Online game stay, below Flipbook | Today the Board is first. A bar is the plainest part to start from |
| 04 | Today's groups. Symbol stays in the last one, Also | The design doesn't say how its eight layers are grouped |
| 01 | No "Pro" on Flipbook, no lock beside Edit with AI | an Investor, #503, 16 December: "please don't refer to anything as a Pro feature from now on" |

</div>


The app keeps its words Layers and List, because no step renames them. The widget is in Paper and the app in its approved look: no new colour, font or voice.

## What the check holds

- Text contrast of 4.5:1 at every size, and 3:1 for icons. Last run: 574 texts, the lowest at 4.72:1.
- A tap area of 44 by 44 pt or more for the panel, menu and toolbar controls, none over another. Last run: 466 areas, the smallest 44 by 44. Five are listed by name instead: iOS's own stepper, segmented control, slider and search field, and the preview's handle, which is drawn small and takes touches over 44 pt in the app. The four corner handles of the ring on the widget are today's and have no tap area in the files, so the check can't see them.
- No word cut off, covered or crossed by a finger. The title in 05 is half covered as in the app, and the check says so.
- No colour outside the two approved token sheets, and no image, script or link.

Proved on these 12 frames on 22 December, in memory. "Name" in the outline grey: 6 contrast problems. A number field's tap area at 36 pt: 44 problems. As they are: none. Each run also breaks one of each in memory and fails if either gets through.

## Not drawn, not checked

- The largest text size, and an old `_from` row shown as it is. Section 9 and step 4 say how each reads.
- iPad, Increase Contrast and VoiceOver's order.
- An end that is another value, such as Total, inside Fill's own lines. It shows that value's name, and typing a number replaces it (section 9, decision 1).
- "Mixed" in Full at, and System look's switch (steps 12a and 12b).
- The notice that an older PyWidget can't open the design (its words are in step 4), and a way to add Frames once Animation leaves the menu (step 14).
- Nothing was built or run on an iPhone. The screen is measured from the app's picture of 21 December. The panel, the new Shape and the ring round it are drawn from the Swift, because I found no picture of them, so small differences are likely.

Two things I noticed in today's app: in light, a Paper widget has no visible edge on the white canvas; and the Shape section has two rows called Line, the colour and the dash (06 calls them Line colour and Line style, and step 4 changes them).
{% endraw %}

</div>
