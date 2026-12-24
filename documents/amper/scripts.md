---
layout: "default"
title: "The scripts: what becomes Layers today, what stays Python, what is lost"
section: "documents"
description: "T-12771. Pernille and Idris, 2026-12-24. Every script here was written by the company for this test. Idris wrote 130 of the 131 before knowing which way would be chosen."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/scripts.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-python-to-layers/scripts.md</code></span></div><h1>The scripts: what becomes Layers today, what stays Python, what is lost</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12771. Pernille and Idris, 2026-12-24. Every script here was written by the company for this test. Idris wrote 130 of the 131 before knowing which way would be chosen.

## What was tried

**131 scripts in 12 groups** ([one row each](scripts-table.html), all numbers). 105 draw a widget. 26 don't: they print, save a file, ask, serve, make a picture, or are something other than a widget. Of those 26, 16 were run on this Mac and 10 were judged by reading (they need matplotlib, numpy, Pillow or a window, ask a question, or never end).

**20 more widgets and 20 edits** (`blind/`) were written later the same morning by a helper who hadn't seen the plan, and run once the plan stood (numbers, the edits' numbers). 56 more edits by helpers and 26 by reviewers followed; [the rules](rules.html), section 4, has them. Of the 20, a copy holds with other data for 2, looks right for one moment for 8, comes over in part for 3, and 7 stay Python. As a Python layer all 20 draw the same, at all 39 sizes. That is close to what the 131 gave.

Together with the 41 scripts of the study of 12-22, the 131 are 172. Its three designs by hand and its table of losses stand in [its own page](python-to-builder.html) and aren't repeated.

`try_scripts.py` runs in about 30 seconds and tries four ways on each script that draws:

- **Safe by reading:** views the study's reader could turn into a layer without running anything. The view is always drawn, and its look is typed as plain values.
- **Copied: same or close:** the script is run once, and its finished drawing written as a Builder design with every word typed in. "Close" is under a point off (11 of the 107).
- **Copy holds later:** the same copy against the script's other scenes (other data, another hour), the words left aside, since they could be read from data. A scene is written in the script itself, as `SCENES`.
- **Places:** the spots in the code that make pieces, and how many of them make more than one at a size.
- **Python layer the same:** the script as one Python layer, by the app's own end of a run, against the script alone.

## The result in one table


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The result in one table, scrolls sideways" data-n="2 5" style="--tw:1035px" markdown="1">

| Group | Scripts | Views safe by reading | Sizes copied the same or close | Copies that hold with other data | Python layer the same |
|---|---|---|---|---|---|
| Words | 10 | 23 of 64 | 18 of 19 | 4 | 19 of 19 |
| Lists | 10 | 27 of 107 | 13 of 19 | 0 | 19 of 19 |
| Conditions | 10 | 37 of 101 | 15 of 19 | 0 | 19 of 19 |
| Charts and shapes | 10 | 28 of 73 | 7 of 17 | 0 | 17 of 17 |
| Live data | 10 | 27 of 103 | 7 of 17 | 0 | 17 of 17 |
| Taps and saved values | 10 | 28 of 81 | 6 of 16 | 0 | 13 of 16 |
| Dates and time | 10 | 21 of 75 | 11 of 19 | 3 | 19 of 19 |
| Ways of writing (classes, decorators, recursion) | 15 | 32 of 60 | 10 of 25 | 0 | 25 of 25 |
| Sizes and themes | 10 | 50 of 94 | 11 of 27 | 9 | 18 of 27 |
| Written the way an AI or a beginner writes | 10 | 44 of 142 | 9 of 20 | 1 | 18 of 20 |
| **All that draw** | **105** | **317 of 900** | **107 of 198** | **17** | **184 of 198** |

</div>


**Read by script,** as a one-off copy into ordinary layers:

- **4 become layers whose look goes on being right** (their words would still have to be read from data): countdown, day_progress, four_designs, size_table.
- **50 become layers for one moment.** They look right, and are wrong as soon as the data or the day changes.
- **6 come over in part:** one size and not another.
- **45 stay Python:** no size comes over the same.

## What stays the same as a Python layer

99 of 105 scripts draw exactly as by themselves. The other six:

- **random_fact** draws at random, so two runs are rarely alike. In the stored run they happened to be, so the numbers say 100 scripts and 186 sizes there.
- **lap_counter, walk_picker:** the saved value is written into the drawing as its words or its choice, where the script alone leaves a slot for it. The app draws a widget again after a tap, so the number should follow; that is read, not seen on a phone.
- **animated_loop, four_designs:** a background that fades is drawn in the layer's own box and not behind the whole widget. For the person who builds the layer (T-11691) to look at.
- **lock_screen_set:** not compared. Our comparison needs a Home Screen size, and it has none.

## What a copy loses

The most frequent losses, by sizes, of 198:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What a copy loses, scrolls sideways" style="--tw:724px" markdown="1">

| Lost | Sizes | Is it the Builder or the trial? |
|---|---|---|
| A see-through colour (as a fill 23, a background 13, an outline 4, a text 4) | 33 | The Builder's: a paint is a role or a full colour. **No board line names it** |
| A piece kept to a shape | 12 | The Builder's: T-11692 |
| A colour that fades, as a fill | 10 | Partly the trial's: the Builder has a fading background, not a fading fill |
| A piece that fills the height | 10 | The Builder's: T-11481 |
| A shadow in a colour of its own | 8 | The Builder's |
| Not explained by the trial | 7 | Not known |
| A gauge's own tint; a piece laid over another's box | 6 each | The Builder's; T-11481 for the second |
| A rounded rectangle behind a piece | 5 | Not looked into |
| A board of squares | 4 | Partly the trial's: the Builder has a Board |

</div>


The see-through colour alone would bring the sizes from 107 to 121. That row is worth having whatever is decided about converting, because AI-written widgets use it all the time: it stands in the way in three of the ten in that group (music_player, space_launch_card, study_dashboard), the three with the most places.

## What can't be a widget, and what the person is offered


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What can&#x27;t be a widget, and what the person is offered, scrolls sideways" data-n="2" style="--tw:713px" markdown="1">

| Kind | Scripts | What the app says and offers |
|---|---|---|
| Prints, saves a file or returns a value | 13 | "What should the widget show?" (frame 07) |
| Asks a question (`input()`) | 1 | A widget can't ask while it draws. Run it in the app (frame 08) |
| Never ends (a server, a window, a clock in a loop) | 3 | It would never finish drawing. Run it in the editor; a function in it can be a layer |
| Makes a finished picture | 5 | One layer, which can be placed, sized and given corners (frame 06) |
| Is a Control, a Page or a Live Activity | 3 | It is that already. Open it there |
| Sends a notification | 1 | There is nothing to draw. Run it from a button |

</div>


## What this doesn't show

- The scripts are ours. Idris wrote the last group the way AI and beginners write, but no AI and no beginner outside the company wrote one. The repeated test needs both.
- Nothing ran on an iPhone or in a Simulator, and no drawing was compared as a picture. "The same" means the same finished description of the drawing.
{% endraw %}

</div>
