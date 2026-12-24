---
layout: "default"
title: "How many steps a common widget takes in the Builder"
section: "documents"
description: "Idris for Maren, T-12770, 12-24. A step is one tap, one drag or one typed entry. Every number was read and counted in the code on this branch (its Builder folder matches main). Nothing was timed or seen on a screen."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/steps.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-widget-from-layers/steps.md</code></span></div><h1>How many steps a common widget takes in the Builder</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris for Maren, T-12770, 12-24. A step is one tap, one drag or one typed entry. Every number was read and counted in the code on this branch (its Builder folder matches main). Nothing was timed or seen on a screen.

## What I found

- **30 common widgets take 2,037 steps, and the middle one takes 67.** The longest is the focus timer, at 148.
- **They are long because every layer starts empty, not because looks repeat.** Adding layers is 26% of all steps, words and data 20%, text style 16%, colours 15%, size and place 11%. Setting a look that another layer already has is only 8% (11% in the ten longest).
- **Six general changes take the ten longest from 1,069 to 741, a 31% cut. That is not half.** Only Battery and Scoreboard reach half.
- **Halving needs a finished arrangement to start from.** That would take the ten longest to about 456 (57% less), and eight of the ten would reach half.
- **A Value can't be added until the widget has data.** With none, Add's Value opens "Connect a data file" (`BuilderCanvasModel.swift:904`). A counter or a countdown needs none, so a person must connect something unneeded first. I counted that detour in five widgets.
- 13 of the 30 need no Python. 16 need 319 lines in all, and Days since needs a few more: its tap saves the time, and no ready-made action does that (corrected after the review).

## What each action costs

Files are in `pywidget/ios/App/Builder/`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What each action costs, scrolls sideways" style="--tw:914px" markdown="1">

| Action | Steps | Where |
|---|---|---|
| Add a layer | 2 | `BuilderAddPopover.swift:227`, `:368` |
| Add it inside a Row or Column just added | 0 more | `:115` |
| Go back out of a container | 2 | `BuilderParts.swift:1001` |
| Put the first layer in a Button | 2 more | `BuilderAddPopover.swift:115` |
| Pick another layer on the widget | 1 | same rule |
| Typed setting, switch or stepper | 1 | `BuilderLayerRow.swift:1344` |
| Choice from a menu | 2 | `BuilderStylePanel.swift:145` |
| Text size from the menu | 2 | `BuilderStylePanel.swift:163` |
| Exact text size, or a width | 1, once its group is open | `BuilderStylePanel.swift:526`, `:68` |
| Open Advanced, then a group | 1 each, once a session | `BuilderLayerRow.swift:550`, `BuilderRowFacts.swift:409` |
| Own colour | 3 (4 for a first background) | `BuilderLayerRow.swift:1445` |
| Theme colour, such as secondary text | not offered | `BuilderLayerRow.swift:1445` |
| Bind a Value | 2 (0 if it takes the right one itself) | `BuilderConnectData.swift:266` |
| Ready-made data from Connect | 3, with its Value | `BuilderCanvasModel.swift:1078` |
| Setup field | 3, plus 2 to reach them | `BuilderSettingsFields.swift:461` |
| List and what it repeats | 4, then its row | `BuilderListBlock.swift:339` |
| Component | 2 | `BuilderCanvasModel.swift:1119` |
| Duplicate a layer | not offered: make it again | `BuilderMoves.swift:26` |
| A different look at one size | not offered: make the layer again | `BuilderLayerRow.swift:1499` |
| Wrap one layer in a group | 2 | `BuilderMoves.swift:174` |
| Wrap several | not offered: 2, then 3 for each other | `BuilderLayerRow.swift:438` |

</div>


## The 30 widgets

One size each. "Layers" counts the widget's own. "After" is with all six changes.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The 30 widgets, scrolls sideways" data-n="3" style="--tw:684px" markdown="1">

|Widget|Function?|Layers|Today|After|Largest part|
|---|---|---|---|---|---|
|Focus timer|yes, 31 lines|19|148|102|adding layers|
|Battery|yes, 18|19|130|63|adding layers|
|Six-hour weather strip|yes, 11|14|113|73|words and data|
|Scoreboard for two|no|14|108|54|words and data|
|Habit dots|yes, 40|14|103|82|adding layers|
|Counter|no|8|101|87|words and data|
|Headlines from a feed|yes, 32|14|97|66|adding layers|
|Two-city clock|yes, 33|9|95|87|words and data|
|Month calendar|yes, 24|8|87|77|colours|
|Packing list|yes, 20|13|87|50|adding layers|
|Sticky note|no|5|84|81|colours|
|To-do list|yes, 23|12|81|50|adding layers|
|Week plan|no|11|74|64|adding layers|
|Bar chart of a week|yes, 8|9|73|50|colours|
|Weather now|yes, 22|10|68|48|adding layers|
|Line chart|yes, 8|8|66|62|colours|
|Quote card|yes, 29|11|62|44|adding layers|
|Next event|no|10|55|49|adding layers|
|App launcher of four|no|5|48|27|adding layers|
|Shared note|no|8|45|41|adding layers|
|Reading goal ring|yes, 9|5|44|31|colours|
|Days since|yes|6|40|36|adding layers|
|Progress bar with percent|yes, 3|8|40|22|adding layers|
|Run a Shortcut button|no|5|38|36|colours|
|Gradient poster, big number|no|4|37|36|colours|
|Photo with words over it|no|5|35|31|adding layers|
|Countdown to a day|no|5|34|19|adding layers|
|Clock with date|no|4|19|16|adding layers|
|Lock Screen ring|yes, 8|3|19|19|words and data|
|Dice|no|3|6|6|adding layers|
|**All 30**|16 yes|269|**2,037**|**1,509**|adding layers|

</div>


Dice is the ready-made Die component, which shows what a finished arrangement does.

## The six changes, best first

Ten longest today: 1,069. "Alone" is with only that change. "Together" adds each to those above it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The six changes, best first, scrolls sideways" data-n="3 4" style="--tw:550px" markdown="1">

|Change|Alone|Together|Status|
|---|---|---|---|
|1. Duplicate a layer or group; the copy takes the next value|917|917|new|
|2. Ready-made rows: a header row, a list row, a figure with its caption|958|821|new|
|3. Add lists your data by name, and a tap adds a Value already bound|1,019|782|new|
|4. The colour row offers the theme's colours and this widget's own|1,034|760|new|
|5. Add offers "after this Row", so nobody steps out first|1,053|745|new|
|6. "Look like...": tap it, then tap the layer to match|1,025|741|new|

</div>


"New" means I found no board line or plan for it. `linked-components.md:176` says the canvas has no Duplicate yet.

- **Look like...** saves 44 alone and 4 after the others, because a duplicate already carries its look. Matching several picked layers at once saves little more.
- **A named style** wasn't priced. It would act on the same repeated looks, so expect little from it.
- **A typed list straight into rows** saves at most about 5 steps a widget. Its real gain would be less Python in the to-do and packing lists.

## What does halve them

**Start from a finished arrangement**, then change its words, data and one colour. Setup fields still count.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: What does halve them, scrolls sideways" data-n="3 4" style="--tw:436px" markdown="1">

|Widget|Today|Six changes|Finished arrangement|
|---|---|---|---|
|Focus timer|148|102|55|
|Battery|130|63|45|
|Six-hour weather strip|113|73|53|
|Scoreboard for two|108|54|49|
|Habit dots|103|82|47|
|Counter|101|87|45|
|Headlines from a feed|97|66|42|
|Two-city clock|95|87|52|
|Month calendar|87|77|24|
|Packing list|87|50|44|
|**Ten longest**|**1,069**|**741**|**456**|

</div>


Two-city clock and Packing list still miss half, narrowly. This helps only where somebody has made the arrangement and the person accepts its look.

Reusing your own is on the board: T-7110 (keep your components) and T-11840 (place linked copies). A built-in set is new.

**My order:** Duplicate, then a built-in set of rows and arrangements, then letting a Value be added with no data (new, a small fix), then data by name in Add.

## What wasn't checked

- **The designs.** 20 are the surveys' own files, nine are ones I made up, and Dice is the component. A plainer to-do list would be shorter.
- **Finding things.** Scrolling, reading and mistakes aren't counted. A stepper counts as 1 however far it goes.
- **Dark colours.** An own colour is counted once. Setting its dark version too would add about 250 steps over the 30.
- **The six changes' own costs** are my assumptions: 2 steps to duplicate or match, 1 to pick each layer changed. Ready-made rows assume their text style is accepted.
- **More sizes.** Each other size adds layers today. T-9994 (change any setting at one size) is on the board; I didn't price it.
- **The app launcher** needs Your saved apps, which only the internal launcher build offers. Choosing the apps isn't counted.
- **The shared note** only shows the note. A button to change it isn't counted.
- **Week plan, Next event and Clock with date** use Connect's ready-made data. I didn't check that every value they name is there.
{% endraw %}

</div>
