---
layout: "default"
title: "Any widget, from layers"
section: "documents"
description: "Finish the Layers work already planned, then add five general things, and no single-purpose blocks. The five are: a List that picks its own rows, the date and time as data, a saved value that remembers its days, weather\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/any-widget-from-layers.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-widget-from-layers.md</code></span></div><h1>Any widget, from layers</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, with Idris, T-12770, 2026-12-24. For an Investor and Evan. A plan with drawings: **nothing new here is built, and every verdict was reached on paper, by reading the code.**

## What we recommend

**Finish the Layers work already planned, then add five general things, and no single-purpose blocks.** The five are: a List that picks its own rows, the date and time as data, a saved value that remembers its days, weather with sun and moon, and tables with sets of pictures.

We tried 416 kinds of widget on paper with the Builder as it is on main today.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What we recommend, scrolls sideways" data-n="2 3" style="--tw:438px" markdown="1">

| | Widgets made with no Python | Of all |
|---|---|---|
| Today | 130 | 31% |
| When the 29 things already on the board have landed | 235 | 56% |
| With our five as well | 347 | 83% |
| With every new thing we found | 376 | 90% |

</div>


Of the rest today, 265 need a little Python and 21 can't be made at all. Ten will stay impossible, because Apple doesn't let a widget do them, and 30 should keep a function: a game's rules are clearer in Python than in any menu.

Three findings carry the plan.

1. **What is missing is data more than drawing.** Most widgets that need Python need it to answer "which of these is next?", "what day is it?" or "how did last week go?". Few need a new way to draw, and the planned work covers most of those.
2. **The planned work and the five need each other.** The planned work alone reaches 235 and the five alone 172. Together they reach 347, since one widget often lacks one of each.
3. **Being possible isn't being quick.** The middle one of 30 common widgets takes 67 steps, and the longest 148. Six general changes cut the ten longest by 31%, not by half. Starting from a finished arrangement does halve them.



*Dark. New: each of the eight needs a function today. The words under each name the new thing that makes it; the month also needs the planned grid, and the clock the planned Follows.*

## What is missing, by how many need it

A widget may need several things, so the rows don't add up.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What is missing, by how many need it, scrolls sideways" data-n="2" style="--tw:543px" markdown="1">

| Missing | Widgets that need it | Coming or new |
|---|---|---|
| Small formulas: days left, a share, this or that | 43 | coming, T-9946 on |
| Richer saved values: tick a row, start again each day | 41 | coming, T-9934 |
| Follows: any setting follows a value | 36 | coming, T-11473 on |
| Web data form: read an open address | 26 | coming, T-6737 |
| A formula on every row | 21 | coming, T-11894 |
| Which rows: a test and an order | 20 | **new** |
| One a day | 18 | **new** |
| A saved value that remembers its days | 18 | **new** |
| Now: the time to the minute, and the date in parts | 17 | **new** |
| Repeat in a grid | 15 | coming, T-9933 |
| A table as data | 12 | **new** |
| Numbers in a settings list | 11 | coming, T-12349 |
| Time sums | 10 | **new** |
| Weather numbers | 10 | **new** |

</div>


The planned formulas already know today and the hour, so Now is counted only where a widget needs more. Ten of the 18 that remember their days are ten looks of one design, pages read each day, so that row is thinner than it seems.

The ranking comes from the table of widgets by a short script, so anyone can change a verdict and see it move. The board's letter and picture gaps (widths, curves, gradients, glass) each serve one to three of the 416. They matter for beauty, not for count.

**One planned item deserves to move up: the Web data form (T-6737).** The part underneath is built, but Connect has no way in, so nobody can use it. Nine widgets wait for that form alone.

## The five general things

[The details a builder needs](general-things.html) have a file of their own. Added in this order after the planned work, they take the count from 235 to 260, 290, 306, 325 and 347.

### 1. Which rows: 38 widgets

A List gets three settings: **Only rows where**, **In order of**, and **A new one each day**. They make the lesson on now, the next boat, tonight's dinner, the thirstiest plant and a question a day.



*Dark. New: the three rows under Which rows. Today the List shows the first three boats of the day, all day.*



*Dark. New: a test is three menus, with a line that says how many rows pass at this moment.*

### 2. Now, Days, and dates your way: 35 widgets

**Now** gives the minute, the week, and how much of the day or year has gone, with no formula to type. **Days** is a week, a month or a year as a list, for a calendar or a row of dots. A date can be written as only its weekday, day or month.



*Dark. New: every row marked New. The web address belongs to T-6737.*



*Dark. New: Written. Today a date has one form, the phone's own.*

### 3. A saved value remembers its days: 18 widgets

Every streak, week of dots and "how am I doing" chart needs yesterday's number, and today only the latest is kept. One menu, **Remembers**, keeps the last 7 days, 30 days or a year, on the phone.



*Dark. New: Remembers. Starts again is planned (T-9934).*

### 4. Weather, sun and moon: 19 widgets

Our ready-made weather and sun widgets already have these numbers, so no new service is needed. They become data any layer can use.

### 5. Tables, sets of pictures, longer web lists: 22 widgets

A table typed, pasted or read from a file; the person's own pictures as a list; and more than ten numbers from a web address, enough for a chart.



*Dark. New: the form, which T-6737 already asks for, and a list of 24 numbers where today ten items are kept.*

## Making it quick

We [counted every tap](steps.html) for 30 common widgets: 2,037 in all. They are long because each layer starts empty: adding layers is 26% of the steps, words and data 20%, text style 16%, colours 15%.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Making it quick, scrolls sideways" style="--tw:484px" markdown="1">

| Change, added one after another | The ten longest take |
|---|---|
| Today | 1,069 |
| Duplicate, where the copy takes the next value | 917 |
| Rows people use, ready-made | 821 |
| Add lists your data by name | 782 |
| Theme colours in the colour row | 760 |
| Add "after this Row", and "Look like…" | 741 |
| *Or: start from a finished arrangement* | *456* |

</div>


**So "half" is honest only for the last line.** Eight of the ten longest halve that way. A person inventing something gets the 31%.



*Dark. New: five finished rows under the layers, and a Value that works before any data is connected.*



*Dark. New: Duplicate. Today no layer can be copied, so each hour is built again.*

## The settings panel

We read the panel rebuilt on 12-23 against its design and [listed 44 faults](settings-panel.html): 13 settings missing, 6 hidden, 14 badly named and 11 that don't say what they do. 33 are new to the board. The worst:

- **Tint on a Tinted Home Screen** is written and the guide describes it, but no screen shows it.
- **Colour** does nothing on a Shape that has a fill or a line.
- **A number out of range goes back without a word,** and an arc turns only 15° at a time.
- **Choices "from data" vanish when no data is connected,** with no reason given.
- **Line** and **Motion** each mean several things, sometimes on one layer.



*Dark. New: a typed angle that names its limits, the tint switch, and rows named for what they change. The Colour that did nothing is gone.*

## Other ways we looked at

- **A block for each kind: Calendar, Habit, Timetable, Weather.** Faster for those four, and useless for a school rota or a bin day. A List's test and order alone serve 20 kinds.
- **More formulas instead of settings.** `filter(boats, leaves > now)` would do the work of Which rows, but asks someone who came to avoid code to write some. The planned formulas stay for sums.
- **Let AI write the function.** It works today, and stays the way for the 30 that keep one. But the person can't read what they got, or change it by tapping.
- **The board's letter and picture gaps before data.** More widgets would be beautiful and few more possible.
- **Every new thing we found.** From 347 to 376 takes 14 more features, most serving one to five widgets. A shared list (8) and a QR code (4) come first when we get there.

## Question only you can answer

**May PyWidget ask the iPhone for Home accessories, or for the music playing?** Each makes one of the 416 possible, and each is one more permission to explain. *We recommend no for now.*

## Tasks in the order to build them

Files are in `pywidget/`: the Builder's in `ios/App/Builder/` and `python/pywidget_builder/`, the widget's in `ios/Shared/`, `ios/App/Runtime/` and `python/pywidget_ui/`. T-6737 should move up beside task 1. S is up to a day, M a few days, L more than a week. **A** means the three files each of these also touches, with their tests: design.py, BuilderDesignReader and community.py (or the Gallery refuses it).


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Tasks in the order to build them, scrolls sideways" data-n="1 3" style="--tw:1300px" markdown="1">

| # | Task | Size | Files | What comes first | Done when |
|---|---|---|---|---|---|
| 1 | Settings that do nothing, hide or go silent | M | BuilderStylePanel, BuilderLayerRow, BuilderShapeSection, BuilderBindings, BuilderAccentToggle, compiler.py | nothing | Faults 1, 14 to 18, 20, 21, 23, 26, 30: a test and a screen of each |
| 2 | A Value with no data connected | S | BuilderCanvasModel, BuilderAddPopover | nothing | A screen: Add, Value, no sheet opens |
| 3 | Which rows: tests and order in a List | L | blocks/list.py, _time.py, bound.py, pywidget_ui, compiler.py, catalog.py, BuilderListBlock, A | nothing | A timetable in a test clock, across midnight; a tap and a tick still reach their own row after one leaves; a boat leaves on the phone |
| 4 | Now, as ready-made data, offered by a new Value | M | ready.py, BuilderAddConnect, A | 2 | Tested at midnight, year end and both clock changes; redraws counted on the phone |
| 5 | Dates written your way | M | blocks/value.py, compiler.py, TreeView, TreeRules, BuilderRowFacts, A | nothing | Nine forms in three languages, tested |
| 6 | A new one each day | S | blocks/list.py, BuilderListBlock, A | 3 | 400 days in a test, no repeat while the list stays the same |
| 7 | Settings' names, and small settings missing | M | the files in settings-panel.md | 1 | Faults 2, 3, 8 to 12, 28, 29, 32 to 44; old names gone; the guide matches |
| 8 | Duplicate, taking the next value | M | BuilderMoves, BuilderLayerRow, BuilderCanvasModel | nothing | Four forecast hours from one, on screen |
| 9 | Weather numbers | M | ready.py, weather.py, A | nothing | Hours and days from a saved answer; the credit still shown |
| 10 | Days as a list | M | ready.py, BuilderAddConnect, A | T-9933 for the grid | Months starting on each weekday, and a leap year, tested |
| 11 | A saved value remembers its days | L | pywidget_ui, bound.py, compiler.py, BuilderSavedState, WidgetStateCommit, A | T-9934, 10 | Taps over 40 made-up days, two zones; a week of dots on the phone |
| 12 | Rows people use, in Add | M | ready.py, BuilderAddPopover | 8, 9, 11, T-9934 | Each row added in two taps; every layer in it can be changed |
| 13 | A table, and a set of pictures, as lists | L | ready.py, BuilderSettingsFields, BuilderAddConnect, A | nothing | The most rows that fit, measured first; ten pictures, one a day, on the phone |
| 14 | Sun and moon | M | ready.py, sun.py, A | nothing | Five places and twelve dates against a published table |
| 15 | Time sums, and longer web lists | M | the formula files, ready.py, web data | T-9946, T-11891, T-11892, T-6737 | A tea timer with no function; 30 web numbers in a Chart |

</div>


Finished arrangements are the first ten minutes plan's work (T-12773), and are not repeated here.

## What the reviewers found

Three reviewers who wrote none of this tried to break it ([verdicts](review-verdicts.html), [new or planned](review-new-or-planned.html), [the plan](review-plan.html)). Of 40 random verdicts, 34 held. The wrong ones mostly made today's Builder look weaker than it is, so we corrected those and others like them, 34 rows in all. All 12 faults sampled held, and three step counts came within three.

They also broke parts of the design, now fixed in the details: a tap could reach the wrong row, a day can't be closed at midnight, and a fast-moving List keeps far fewer updates than we said.

## How we counted, and what we did not check

The 416 are the 121 of the widget survey, 28 designs from the style check, and 267 kinds we thought of. **The 267 are our own list, so the shares say how the Builder covers this list, not how many people want each.** In the survey's 121 alone, Now is the most needed new thing.

Not checked: nothing was built or seen on a phone; no person was watched; how often iOS redraws a widget that reads the minute; whether a home server on the person's own network can be reached; sizes are estimates.
{% endraw %}

</div>
