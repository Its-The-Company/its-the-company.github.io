---
layout: "default"
title: "Short lists in the Builder: Add, and a button&#x27;s choices"
section: "documents"
description: "Show what most widgets need first, and keep the rest one tap away under More. Nothing is removed. Logic beyond these choices belongs in Python or in Edit with AI, not in more rows here."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-short-lists.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 69 · Tue Dec 29</span><span><code>pywidget/docs/design/builder-short-lists.md</code></span></div><h1>Short lists in the Builder: Add, and a button's choices</h1><div class="byline"><span>By Maren, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
*Maren, 2026-12-29, T-14718 (part of T-4477), for #688. Add is built (T-14719, 12-31);
the button's choices are not built yet (T-14720); "Ask Edit with AI" is drawn in T-14664 and built by T-14721.*

## The rule

**Show what most widgets need first, and keep the rest one tap away under More.** Nothing is removed. Logic beyond
these choices belongs in Python or in Edit with AI, not in more rows here.

## The pictures

Each picture holds four iPhones, and the first is today's app drawn from its code. All are drawn in code
(`builder-short-lists/shoot.py`), on the same base as `own-cards/`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The pictures, scrolls sideways" style="--tw:429px" markdown="1">

| | Light | Dark |
|---|---|---|
| Add | add-light.png | add-dark.png |
| A button's choices | button-light.png | button-dark.png |
| A saved value's name | name-light.png | name-dark.png |

</div>








## Why these four

`builder-short-lists/count.py` sorts what the function buttons in our own 185 designs do. By number of designs:
their own rules in Python (19), Refresh in the corner (17), online game (9), On and Off (9), Set to (6), Add 1 (5),
shared data (5), Next (3), Copy Words (1), Open Amper (0), Post score (0). So Refresh, On and Off, Set to and Add 1 are the ready-made jobs our designs use most that a
widget can do by itself. Shared data ties with Add 1, but needs other people and a shared box first. The 17 for
Refresh are the corner Refresh button, a layer of its own; Refresh leads this list because it is what a new Button
already does.

Two limits of this count. The Gallery's 23 widgets hardly use the ready-made jobs: only one has On and Off, and none has
Add 1 or Set to. And these are our designs, not what people made.

The six in Add are the ones #688 promised, and the count does not back all of them: of the Gallery's 23 widgets, 20 hold a
Row and 20 a Column, but 7 hold a Button and none an Image. I kept the six, on my judgment that a person changing a
widget by hand wants a thing to see or tap before a thing that arranges others. If Row and Column turn out to be missed,
they are the first two to move up.

## Taps for each common job

Counted from the code, not timed. The Builder is open; for a button's job, the button is selected.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Taps for each common job, scrolls sideways" style="--tw:846px" markdown="1">

| Job | Today | As drawn |
|---|---|---|
| Add Text, Value, Image, Shape or Symbol | 2 | 2 |
| Add a Button | 2, after a long scroll | 2, no scroll |
| Add a Row, Column, Layers, List, Line, Space, Python, Refresh button or Map | 2, after a scroll | 3 |
| Add a Chart or another component | 2, after a long scroll | 3 |
| Add calendar or weather data (Connect) | 3 | 3 |
| Button: Refresh | 0, already chosen | 0 |
| Button: Add 1, or On and Off | 2, after a scroll | 2, no scroll |
| Button: Set to a number | 3 | 3 |
| Button: Next, Open Amper, Copy Words, Post score, shared data | 2 | 3 |
| Button: Play online, in a widget with a game | 2 | 2 |
| Start an online game in a widget that has none | 2, on a button you have | 3: Add, More, Online game, which brings its buttons |
| Button: run your own function | 2 | 2 |
| Name a new saved value | 2, typed as code | 3, in plain words |
| Use a value another button changes | type the same name exactly | 2, no typing |

</div>


**No common job gets fewer taps.** What gets shorter is the reading: Add goes from about 25 things to 7, and a button
from 14 choices to 5. What moved costs one tap more; Search in Add takes the same taps as today.

## What a builder must know

**Add (T-14719).** `BuilderAddPopover.swift` and `BuilderAddComponents.swift`.

- First page: the six, two across, then one More row. The Layers and Connect tabs and Search stay where they are.
- More is a page inside the same panel, with a back arrow, made the way the panel's `patterns` page is made now. It holds
  Row, Column, Layers, List, Line, Space; then Python, Refresh button, Map; then Components, the person's own first.
- The Pattern layer (`builder.add.pattern`, in today's first group) stands under Also, after Map, until T-14546 moves it
  into Components. The pictures show the list after that move. The Ready-made patterns row stays last in Components, and
  its page's back arrow returns to More, not to the first page. QR Code is still found by Search only.
- Every `builder.add.*`, `builder.component.*` and `builder.data.*` identifier stays. New: `builder.add.more` and
  `builder.add.more.back`. UI tests that tap something moved must open More first (nine files, found by searching
  `UITests` for `builder.add.` and `builder.component.`).

**A button's choices (T-14720).** `BuilderPalette.swift` (`actionSheet`), `BuilderRulesActions.swift`, and a third file
the board line doesn't name, `BuilderMatchActions.swift`.

**Changed 12-30 (#688, 2:11 AM ET; #726):** the first page is Refresh, the project's own functions and Ask Edit with AI.
Add 1, On and Off, Next and Set to are not offered, and there is no step for naming a saved value.

- First page: Refresh, Add 1, On and Off, Set to; then the project's own functions, if any; then the place for Ask Edit
  with AI; then More. The dashed box in the pictures is only that place and is never built as drawn. T-14721 replaces the
  `def name(state, args)` line there; until then the line stays.
- **What a button does now always shows on the first page with its tick,** even if it lives under More.
- The four online game choices show only when the widget holds a game: a button with one of those four actions, a value
  from the Game Center match, or the Online game component. A leaderboard alone doesn't count, so Post score stays under
  More. To start a game from nothing: Add, More, Online game, which brings its buttons.
- Every `builder.button.action.*` identifier stays, and no action changes what it does. Two UI test files tap one that
  moves and must open More first: `BuilderComponentsUITests` and `BuilderButtonFunctionUITests`.

**A saved value's name (needs its own line).** Two steps.

1. In T-14720: the field becomes a row that opens a list of the widget's saved values, and a new one can be typed in any
   words. The app makes the key once: small letters, accents dropped, anything else an underscore, at most 32; a free
   name such as `value` when no letter fits (Japanese, for one), and `_2` when it is taken. Until step 2 the words shown
   are made from the key (`glasses_of_water` reads "Glasses of water"), and there is no pencil.
2. Its own line: keep the exact words, and the pencil. **The words change; the key never does,** so saved data, values,
   formulas and Python keep working. The words need a new optional part of the design file, so `BuilderDesignReader.swift`,
   `BuilderDocument.swift`, `design.py`, `catalog.py` and the sharing check in `community.py` all change.

The Value's data menu shows the same words. The small "In code" line is for Python and Edit with AI.

## What stays

Checked against `log/rulings.md`: the two-across Add, its search and tabs, the grouped cards and the row that reads
"Saved Value" are as approved on #664 (an Investor, 27 December); only places inside them move. The stopped If and
Add a Step (#721) are not drawn. Accessibility checks wait until near launch (Evan, 29 December). Add has not been tried on a phone; the button's choices are not built.
{% endraw %}

</div>
