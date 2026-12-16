---
layout: "default"
title: "General layers: a plan for a Builder that needs no one-purpose piece"
section: "documents"
description: "Not done: no widget was drawn or run again (the survey&#x27;s verdicts are quoted, not re-measured); no Swift was read, so the cost words below are the survey&#x27;s weights (none 1, one row 2, one Add-menu block 4, a new panel\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/general-layers-plan.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 55 · Tue Dec 15</span><span><code>pywidget/docs/design/general-layers-plan.md</code></span></div><h1>General layers: a plan for a Builder that needs no one-purpose piece</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, 2026-12-15, T-9905 (Investor an Investor, #503, 3:54, 4:07 and 4:22 PM ET 12-15). Everything below is a **proposal** unless it says "today". Counts are from the files in this copy at `b137c29f06`: the catalog (`pywidget/python/pywidget_builder/catalog.py`, `blocks/`, `ready.py`), the survey (`pywidget/docs/research/widget-survey/`, 120 widgets), the premade port page ([`pywidget/docs/design/premades-in-builder.md`](premades-in-builder.html), 23 premades) and `documents/app/builder-blocks.md`. The Investor's "report for the atomic layers" is section 3; section 0 is the plain summary to paste on #503.

## 0. Plain summary (to paste on #503)

- **Today:** 19 kinds of layer. Thirteen are everyday; six each serve one kind of widget (Board, Chart, Gauge, Progress, Pattern, Flipbook).
- **Twelve basic pieces** build everything a widget shows or does. Seven are complete; five have a hole each (grid repeat with taps, taps that follow data, saved values, relative sizes, outside data).
- **Components (proposal):** a new sheet beside Layers, eight parts for 1.0. Two are built from layers today; five are today's one-purpose layers moved there; the Board joins once the grid repeat exists.
- **Layers keeps 13 pieces**, each justified by use across the 120 study widgets (Value 102, Text 78, Shape 48).
- **Connect (proposal):** Game Center, Calendar and other outside features get their own sheet; ten exist as plain Python in the Code tab. Keys or money wait for the Investors.
- **Stays code:** game rules and fetching.
- **Order:** re-measure the study, Components, taps, grid repeat, saved values, Connect. No date promised.
- **Lines:** T-9883, T-9887, T-9840 fold into those steps; T-9892 stays.
- **Never buildable:** continuous animation, typing in a widget, swipes, sound.

## 1. What I read, and what I did not

Read: the catalog and its 19 blocks; `ready.py` (10 ready-made data rows, 2 components); the survey's README totals and `gaps.md` (43 gaps); the premade port page; `builder-blocks.md`'s sections on Board, List, Button, rules, state looks and ready-made data; `pywidget_ui` (26 node types, 48 modifiers); the board lines named in the task. I counted block use across the 120 survey `design.json` files and the 15 shipped premade `*.blocks.json` files (the 12 in the premade folder and its patterns folder, and the 3 shared premades) with a short script (block names found anywhere in a file, once per file).

Not done: no widget was drawn or run again (the survey's verdicts are quoted, not re-measured); no Swift was read, so the cost words below are the survey's weights (none 1, one row 2, one Add-menu block 4, a new panel 8) and a size guess, not an estimate; Idris, Pernille and Maren were not asked. Their views in section 8 are my reading of their own documents and the code, to be checked with them. [`pywidget/docs/design/test-suites.md`](test-suites.html) (T-9864) is not on this base, so the suites are not used here. The premade page has N1 to N7; N8 to N10 appear only on the board lines (T-9839, T-9840) and I did not see their text. T-9839's eleven chart settings are not in this copy: Chart counts here are without them.

## 2. The Builder today, counted

- Catalog major 1, minor 38. 19 blocks; 7 of them hold other layers (layers, row, column, button, animation, board, list). 55 look rows; 22 rows that follow data (`*_from`); 12 settings-field kinds, up to 12 fields. Shape has 11 kinds, Chart 4, Pattern 14, Value 10 formats. A Button has 14 actions.
- Ready-made data (today): last_updated, dice, sky, weather_colours, saved_apps, battery, calendar, device, gc_match, gc_scores = 10. Components (today): die, online_game = 2.
- The runtime (`pywidget_ui`) has 26 node types, one of them Board (one tap region per cell, outside the Button <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>; a Board in a Board and a tap in a tap are refused). A widget's saved-value rules have 5 operations (set, toggle, add, cycle, clear), at most 8 per tap; the Builder offers 4 of them (Add, On and off, Next, Set to a whole number).
- Study (120 widgets): 73 build, 37 build with a small difference, 6 need a feature, 4 are beyond iOS (README totals; unchanged on the 12-15 recheck, which skips the 6).
- Premades (23): the port page's table at its second slice counts BUILDS 2 (quote, progress), NEEDS 7, NOT TRIED 14.

**Finding: the survey's gap list is mostly built.** `gaps.md` ranks 43 gaps. Of the 18 whose widgets column is 2 or more, 17 are in the catalog today (shared data, live clock, list-row tap, change between redraws, timeline budget, image, game match actions, typed shared input, Lock Screen backdrop, strikethrough, gradient, per-size board rows, button args, web link, calendar events, device facts, state looks); the 18th, gc-leaderboard, is built in the runtime and short only in the Builder (`gc_scores` reads a board; `match.post_score(board, score)` submits a score, Swift handles the "score" op, and the Word duel premade calls it, but no Builder row or Button action reaches it). Three of the 6 NEEDS widgets name gaps that now exist (Sky: gradient and root ground; Headlines: web link; Battery and storage: device data), so those verdicts are stale until the study is re-measured. That re-measure is step 0 of the build order. The survey therefore cannot say what is still missing for "total flexibility"; section 3.2 asks that question another way.

## 3. The report: the 12 basic pieces

A "piece" here is smaller than a layer: what remains when a layer is taken apart. Every one of the 19 blocks is built from them (3.1). Status: **there** = a person can do it today with Layers alone; **hole** = something a feature needs is missing (named, with its F number in section 7).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 3. The report: the 12 basic pieces, scrolls sideways" data-n="1" style="--tw:848px" markdown="1">

| # | piece | what it is | what it builds (existing layers folded in, then named widgets) | today |
|---|---|---|---|---|
| 1 | **Words** | typed or data words, numbers, dates, timers, clocks, percents, currency | Text, Value. Quote, Day progress, every dashboard. | there |
| 2 | **Shape** | circle, ellipse, rectangle, rounded, capsule, polygon, line, arc, path from points or data, Lock backdrop; fill, stroke, dash, gradient | Divider (a line), Gauge ring (an arc), board squares and pieces, maps. Sun arc, iss-world-map, word-clock cells. | there |
| 3 | **Symbol** | an SF glyph, size and weight, from data | Symbol, a button's icon, weather and status glyphs. | there |
| 4 | **Picture** | an image from a file or an address | Image. Photo frames, art-frame, QR card. | there |
| 5 | **Stack** | across, down, over; flexible space | Row, Column, Layers, Space. Every design. | there |
| 6 | **Repeat** | one template drawn once per item of a list, down, across or over | List. Planners, leaderboards, feeds. **Hole F1:** no grid (rows by columns with a tap on each item), no "repeat N times" without a list, no built-in item fields (index, row, column, odd/even). | hole |
| 7 | **Look** | size, place, turn, padding, ground, outline, shadow, opacity, priority on every layer | the 55 look rows. **Hole F5:** a size cannot be a share of the container (`width_from` is points), so a bar or ring built from shapes cannot fill a fraction; a bar that fills between two dates is only the Progress block. | hole |
| 8 | **Follow** | any look row, the text, the colour, the place, the angle, the shape kind, whether it shows, can follow data, a setting or the saved state; "shows at" sizes and modes | Value, Show when, 22 `*_from` rows. Analog clock (turn from data), heatmaps, state looks. | there |
| 9 | **Time** | live clock, timers, fills between dates, a change between redraws, flipbook frames by clock or tap | Animation, Progress's self-fill, the live Value. Pocket pet, d20-roll. Continuous motion is not possible (platform). | there |
| 10 | **Tap** | a tap on a layer: open a page or address, run a function with arguments, change a saved value, refresh, copy, a game or shared action | Button, Refresh button, link on any layer, per-row and per-cell taps. **Hole F2:** the function cannot follow data (local game vs online match), and the tap address is one for every size. | hole |
| 11 | **Keep** | values the widget remembers and layers read | the four rules actions, state looks. **Hole F3:** one number or on/off per key, fixed values only: no Clear, no "set to what I tapped", no key per item, no list. | hole |
| 12 | **Connect** | data and actions from outside the widget: a function in the Code tab, a settings field, a ready-made connector | Settings, Connect a data file, the 10 ready-made rows, Game Center and shared actions. **Hole F4:** no one place for connectors; no Builder row or Button action reaches the runtime's score submit (`match.post_score`), so only a function in the Code tab can post a score; no web data connector. | hole |

</div>


Seven there (1 to 5, 8, 9); five with a hole (6, 7, 10, 11, 12).

### 3.1 Every block as a mix of pieces

layers = Stack(over). row, column = Stack. space = Stack(gap). divider = Shape(line). text = Words. value = Words + Follow. symbol = Symbol. image = Picture. shape = Shape. gauge = Shape(arc) + Words + Follow. progress = Shape x2 + Look(share) + Time(fill). chart = Repeat + Shape + Follow + Look(share). board = Repeat(grid) + Tap + Look + Follow. list = Repeat. button = Tap + Stack (its face). refresh_button = Tap(refresh). animation = Time + Stack(over). pattern = Shape(path) + Repeat + a function that works out the points (Connect).

### 3.2 Do twelve pieces cover "every conceivable feature"? A check

Sixteen feature families, with the study widgets that already show it (verdict as the survey gave it: ok = BUILDS, close = BUILDS-CLOSE, needs = NEEDS) and the pieces they use. "Needs code" means the person's own function does the thinking; the layers do not.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3.2 Do twelve pieces cover &quot;every conceivable feature&quot;? A check, scrolls sideways" style="--tw:1003px" markdown="1">

| family | pieces | shown by | status |
|---|---|---|---|
| dashboards of numbers and words | 1, 5, 8, 12 | api-dashboard-xl ok, sports-scoreboard ok | there |
| clock faces | 2, 8, 9 | analog-clock ok, word-clock ok, lissajous-clock close | there |
| calendars and planners | 5, 6, 1, 8 | month-calendar ok, week-planner-xl ok | there |
| progress and rings | 2, 7, 9 | day-progress ok, rank-ring close | there as blocks; from shapes needs F5 |
| charts and heatmaps | 6, 2, 7, 8 | chart-over-time ok, weather-hourly-strip ok, github-contrib-heatmap ok | there as the Chart block; from shapes needs F5 |
| counters, checklists, habit grids | 10, 11, 8 | tally-counter close, todo-checklist close, habit-checkins close, water-tally close | rules cover counters; checklists and habit grids use a function today (F3 may free some) |
| boards of cells (local games) | 6, 10, 11, 8 | slide-eight close, merge-tiles close, pair-match close, bloom-grid close, fence-lines ok | there as the Board block, rules in code; from layers needs F1 |
| online turn games | 6, 10, 12 | claim-many needs, word-duel needs, tictactoe premade | F1, F2; rules in code (word duel posts its score from its own function) |
| leaderboards | 6, 12 | friends-board needs, score-table ok | F4 (a no-code way to submit; the runtime call exists) |
| shared lists and boards | 6, 10, 12 | shared-list ok, pixel-commons ok | there (shared box) |
| feeds and status | 6, 1, 12 | rss-headlines needs (web link now exists), chart-over-time ok | there once re-measured; web connector is F4 |
| maps and drawings | 2, 8 | iss-world-map close, art-frame close | there |
| generative art | 2, 6, 12 | 17 designs use Pattern (aesthetic category) | the Pattern block; rebuilding the 14 kinds from pieces needs a points function (code) |
| launchers and shortcuts | 6, 10, 12 | launcher-dial ok | there |
| controls | 10 | control-toggle ok | there |
| pets and animated pieces | 9, 10, 11 | pocket-pet close, d20-roll ok | there (flipbook, taps in code) |

</div>


Reading the table: no family needs a thirteenth piece. What differs is how much of the thinking the layers can do without code. The honest limit is **rules**: who wins a game, what a feed means, how a score is worked out. Those are functions in the Code tab (written by the person or by Edit with AI). The goal is that layout, looks, data binding and simple taps need no code; rules always may.

**Taps and code, counted.** 37 of the 120 survey designs name a function a tap runs (Button or Board); 29 of the 32 designs that hold a Button use the Run a function action, 4 use Add 1, 2 On and off, 1 Copy (a design can hold several). How many of the 37 could be saved-value rules is **not counted**: I tried statements per function and dropped it, because short functions often just call a helper (merge-tiles' four moves call `_move`; bill-split's six call `_step`). Step 4 reads each of the 37 and sorts them. Also, 16 of 120 data files call outside the phone through a pywidget call (shared 8, match 4, feed 3, http 1).

**What no piece can build** (platform, from `gaps.md` and the README): a sweeping hand or continuous animation, a text field in a widget, swipes, sound, live sensors (bubble-level), reading the Clock app's alarms (next-alarm), reaction timing (quick-tap), lava-lamp motion. 4 PLATFORM widgets in the survey. Outside the survey: Live Activities and Watch are other products.

## 4. Existing blocks and settings, mapped

### 4.1 The Layers list (proposal)

Admission test for a place in Layers: **common** (a large share of widgets use it) or **first-reach** (the thing a new designer looks for first). Everything else is a Component or a row.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 4.1 The Layers list (proposal), scrolls sideways" data-n="2 3" style="--tw:899px" markdown="1">

| block | study designs (of 120) | premade designs (of 15) | verdict | why |
|---|---|---|---|---|
| layers | 120 | 15 | keep | every design's root; how pieces overlap |
| value | 102 | 8 | keep | data in a widget is words; most-used piece after the root |
| column | 98 | 8 | keep | stacks |
| row | 86 | 7 | keep | stacks |
| text | 78 | 4 | keep | typed words |
| space | 75 | 3 | keep | the easy way to push pieces apart |
| symbol | 59 | 3 | keep | icons, status glyphs |
| shape | 48 | 2 | keep | the general drawing piece; folds Divider's line, Gauge's ring, Progress's bar, board squares |
| list | 44 | 0 | keep (shown as Repeat once F1 lands) | the second general piece after Shape |
| button | 32 | 6 | keep | every tap; 29 of those 32 designs run a function |
| divider | 15 | 1 | keep, first to go if the menu must shrink | first-reach: a line between rows; a Shape line underneath |
| image | 0 | 0 | keep | the Investor names images; 0 only because it is new (T-8551, 12-13) |
| refresh_button | 0 | 12 | keep | the corner control in 12 of the 15 premade designs (not the 3 shared ones); a Button's refresh action draws the same glyph, so this could fold later |
| board | 23 | 4 | **move to Components** | a game grid; after F1 built from layers |
| pattern | 17 | 7 | **move to Components** | generative art; the 14 kinds are formulas, not pieces |
| chart | 11 | 0 | **move to Components** | built from Repeat and Shape once F5 lands; stays a block until then |
| progress | 9 | 1 | **move to Components** | a bar; Shape plus F5 |
| gauge | 5 | 1 | **move to Components** | a ring and a number |
| animation | 4 | 0 | **move to Components** | a flipbook |

</div>


13 stay, 6 move; 19 in all. Counts are blocks named anywhere in a design file, once per file. The survey designs were written before Image and the 14 December settings existed.

### 4.2 Moving is Add-menu placement, not a file change (proposal A)

Of the 15 shipped premade design files (12 in the premade folder, its patterns folder included, and 3 shared premades), 12 name `board`, `pattern`, `gauge` or `progress` (board 4, pattern 7, gauge 1, progress 1 files), and an older or newer app refuses a block it does not know (`bad_block`). So the six stay in the catalog and the file format; only where the Add sheet offers them changes. Option B, a migration that rewrites old files into layers, would need picture-equality held on every one of them (`test_premade_builder`) and a catalog minor: not for 1.0. A design file that holds one of the six keeps working and keeps its Layers row, with a small "from Components" tag.

### 4.3 Niche settings, folded

- **Board's 20 settings:** rows, columns, rows_from, columns_from, spacing, the five per-size row counts, column_sizes, row_sizes (12) go to the grid Repeat; bind (1) is Repeat's list; function (1) is the Tap; ground, light, dark, picked, marked, ring (6) become per-item looks from data inside the Board Component, and stay readable in old files.
- **List's per-size row counts (5)** and Board's (5) become one set on Repeat.
- **Button's 14 actions:** refresh, open_app, function and copy (4) stay on Button. Add, On and off, Next, Set (4) become one "Change a saved value" choice with the operation picked (and gain Clear, F3). quick_match, new_game, check_game, leave_game (4) and shared_save, shared_type (2) move to the connector they belong to (section 6): they show in a Button's list only once that connector is on the widget.
- **Value's 10 formats, Shape's 11 kinds, Image, Symbol, Text:** unchanged; they are general already.
- **Chart (12), Gauge (9), Progress (3), Pattern (14), Animation (12):** unchanged, now inside Components. No new chart or board option is added unless it passes the admission test in section 7.4.
- **Drop:** nothing from the format. Hide Board's six looks in the new Board Component (its cells carry them).

## 5. Components (proposal)

**What one is.** A ready-made group of ordinary layers, with the data it reads and the settings fields it needs, inserted from a **Components** sheet that sits beside Layers (and beside Connect) in the Add menu. It is picked, shown with an icon, a name and one line (the Add menu's current Components do this already for the Die and the Online game). It is **built from blocks**: after insertion it is plain layers, the group's top Layers block named for it, and every part is editable.

**Two ways to build it, and the cost of each.**
- **A. Expand on insert (recommended for 1.0).** What the Die does today. No new format, no catalog minor, no older-app refusal, nothing for the Swift reader or canvas to learn beyond the sheet. Cost: no "update the component" and no Component panel; the knobs are the layers' own rows plus the design's Settings fields (rows, columns, colours), as Dot does with its Grid choice.
- **B. A linked container with exposed settings.** A tagged group with named knobs and a Detach. Gives Components a real identity in Layers. Cost: a catalog minor, the reader in both Python and Swift, canvas and Edit with AI rules, the older-app refusal (`bad_setting`) for any design that uses it, and a parameter system. Not before A has shown people cannot find the knobs.

**The small ready-made set for 1.0 (8).**


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 5. Components (proposal), scrolls sideways" style="--tw:755px" markdown="1">

| component | built from | work |
|---|---|---|
| **Board** (first) | grid Repeat with a tap per item; each item a square, a piece, a ring when picked, a dot when a target; checkered by the item's odd/even; the function from data (local or online) | new: needs F1 and F2; until then the Board block under this name |
| Chart | the Chart block | placement only (T-9839, T-9892 finish its options) |
| Progress bar | the Progress block | placement only |
| Ring gauge | the Gauge block | placement only |
| Pattern | the Pattern block | placement only |
| Flipbook | the Animation block | placement only |
| Die | Value + Roll button (exists) | none |
| Online game | status, problem, Play online, Check, Leave (exists; uses the Game Center connector) | none |

</div>


**Plainly, for 1.0:** 2 of the 8 are built from layers today (Die, Online game); 5 are the existing one-purpose blocks placed under the new heading; the Board is one of those until the grid step, then it becomes layers. The Investor's "built from blocks" is true of all 8 only after step 3.

Later, not 1.0 (each is built from the pieces and the study shows it can be): Counter, Checklist, Leaderboard, Month grid, Habit grid, Scoreboard.

The Board Component's grid is a Repeat with these built-in fields on every item: `index`, `row`, `column`, `odd` (row plus column), `first`, `last`. So a checkered ground needs no data and Chess's cell needs only its piece, its ring and its dot from the function.

## 6. Functions and connectors (proposal; Investor's 4:22 PM question)

**How the Code tab works today.** Three kinds of file: data functions in `sources/` (`read()`, connected to a layer through "Connect a data file"), button functions (`def name(state, args):` in a file in the project's folder, chosen by a Button's "Run a function"), and helpers. A function's place (in the widget or in PyWidget) is shown and can be sent to PyWidget ([`function-place.md`](function-place.html)). Ready-made data rows already write **plain Python into `sources/`**, saved with a sample, editable in the Code tab (`builder-blocks.md`, "Ready-made layers, data and components"). Game Center is the example: `gc_match` (status, my_turn, seat, players, game_state, problem, online) and `gc_scores` (scores, top, my_rank, board_problem) are such files; four Button actions (`quick_match`, `new_game`, `check_game`, `leave_game`, with `game`, `seats`, `turn_hours`) are the actions; the person's own `play` and `tap` functions use `pywidget.match`.

**The proposal: a Connect sheet, separate from Layers and Components.** A connector has four parts:
1. **Reads**: data rows, written into `sources/` as plain Python (exists).
2. **Actions**: the calls it offers, listed in the Code tab as read-only "provided by" entries so a person writing a function sees what it may call (`pywidget.match`, `pywidget.shared`). The Button's action list shows a connector's actions only once the connector is on the widget (section 4.3).
3. **Setup**: the settings fields it adds (game name, seats, turn limit, leaderboard).
4. **Permission and place**: what iOS asks and whether it runs in the widget or PyWidget; Game Center and Calendar run in PyWidget.

**The 1.0 list.** Today (10): Game Center match and scores, Calendar, Battery, Device, Shared box (CloudKit), Saved apps, Sky colours, Weather colours, Last updated, Dice. Proposed additions, each with its source in the files: a **score submit action** for Game Center leaderboards (the runtime already has `match.post_score` and Word duel calls it from code; this adds the Builder way to reach it, for friends-board and any leaderboard built without code); a **Web data** connector (JSON or a feed from an address; 4 survey data files use `feed` or `http` by hand, and the github and sites premades read the web); **Place** (the location <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> that sun, altitude and distance need); **Steps** (the pedometer the Steps premade reads). Weather stays held by ADR-008 section 24.3 (a data function cannot meet MET Norway's terms).

**Limits and gates.** Only leaderboards PyWidget has set up in App Store Connect can be read (`gc_scores`); a person's own leaderboard needs that setup, which is the Investors' to sign in to. Any connector needing a key, an account or a payment is **gate 3**: the Investors approve it. Keys are planned to go to the Keychain, not into a file (T-9805, open).

**How a connector meets a Layer.** A layer reads a connector's value by its bind name, as it reads any data. A Button runs its action. A Component (the Online game) is layers plus one connector. That is the whole join, and it is the same one the Builder uses for a person's own function.

## 7. Gaps, ranking, build order, lines

### 7.1 The gaps


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 7.1 The gaps, scrolls sideways" data-n="1" style="--tw:764px" markdown="1">

| F | gap | piece | hole |
|---|---|---|---|
| F1 | Repeat in a grid, with a tap on each item, item ground from data, built-in item fields, repeat N times | 6 | the Board cannot be built from layers |
| F2 | A tap's function that follows data; a tap address per size | 10 | local or online play; Shortcuts and Habits |
| F3 | Richer saved values: Clear, copy the tapped item's value, a key per item | 11 | checklists and habit grids need code today (how many of the 37 designs it frees is for step 4 to count) |
| F4 | The Connect sheet; score submit; Web data; Place; Steps | 12 | leaderboards, feeds, location |
| F5 | A size as a share of the container; a bar that fills between dates as a Shape row | 7 | Progress, Gauge, Chart cannot be rebuilt from shapes |
| F6 | A per-size override on any row | 8 | convenience: a layer can be shown at each size today |
| F7 | A linked Component (B in section 5) | none | identity, knobs |
| F8 | Several steps in one tap, with an if | 10, 11 | the longer tap functions; a panel |
| F9 | Computed values in a design (a small formula) | 8, 12 | simple widgets without a data file |

</div>


Not Builder pieces, owned elsewhere: the premades' Page settings carried into designs (N5: 10 premades; T-9777 started it), kept readings (5 table rows name kept history: steps, storage, altitude, github, sites; T-8032), the location lane (sun, altitude, distance), the weather terms (1).

### 7.2 Ranked

Two scores, both as in `gaps.md` (divide by the cost weight: none 1, one row 2, one Add-menu block 4, a new panel 8; the weights are a judgement). **Unlocks** = widgets that cannot be built exactly today and are named as needing the gap: premades named by T-9840, T-9883 or T-9887 (the three lines that name them) and survey widgets whose verdict file names the gap. **Simplifies** = study designs that hold the niche block the gap would let people build from layers (counted in 4.1). Ranked by unlocks, then simplifies.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 7.2 Ranked, scrolls sideways" data-n="1 4" style="--tw:1378px" markdown="1">

| rank | F | unlocks | unlock score | simplifies | simplify score | weight | for the Components sheet? |
|---|---|---|---|---|---|---|---|
| 1 | F2 | 4 premades (claims, wordduel by T-9883; shortcuts, habits by T-9887) | 2.0 | 0 | 0 | 2 | yes: the Board's online switch |
| 2 | F1 | 3 premades (claims, wordduel, checkers by T-9840) | 0.75 | 23 (designs with a Board) | 5.75 | 4 | yes: the Board Component |
| 3 | F5 | 0 | 0 | 25 (progress 9, gauge 5, chart 11) | 12.5 | 2 | no: the three stay blocks; only if rebuilt from shapes |
| 4 | F4 | 0 (the score submit call exists; Word duel is not blocked on it; friends-board's verdict predates it and is stale until re-measured) | 0 | 0 | 0 | 4 | yes: the Investor's 4:22 PM ask (the Connect sheet and a Builder way to post a score) |
| 5 | F3 | 0 | 0 | not counted (up to 37 designs with a tap function; step 4 sorts them) | not scored | 4 | no |
| 6 | F6 to F9 | 0 | 0 | 0 | 0 | 2, 8, 8, 8 | no |

</div>


Reading it: F2 is the cheapest thing that unblocks premades. F1 unblocks fewer premades but is the heart of the Investor's ask (the Board built from layers). F5 would simplify the most designs but unblocks none, so it waits. The premades the port page blocks on other things (Page settings, kept readings, location, weather terms) are not Builder pieces and are not scored.

### 7.3 Build order (proposal; sizes are guesses for Idris to replace)

0. **Re-measure the study on today's Builder** (the 43 CLOSE and NEEDS designs), and update the README and the premade page's verdicts. Small. It turns the stale NEEDS into facts and shows what is truly open.
1. **F2 first slice: a tap address per size** (T-9887). Small; unblocks Shortcuts and Habits.
2. **The Components sheet, expand on insert** (section 5): 8 entries, all 8 exist in some form (2 built from layers, 6 one-purpose blocks placed there). Small to medium; gives the Investor the structure he asked for in 1.0 and moves the six blocks. The Layers list becomes 13.
3. **F2 second slice: a function that follows data** (T-9883), and **F1: the grid Repeat** with per-item tap, ground from data and item fields (T-9840, on T-8418's template). Medium to large. The Board Component is rebuilt from layers; port Claims, Word duel, Tic-tac-toe, Checkers and Chess as the tests (T-9811).
4. **F3: richer saved values.** Medium. First read the 37 tap-function designs and sort which fall to rules; build the operations those need, no more.
5. **F4: the Connect sheet** with the 10 existing rows regrouped, then a Builder way to post a score (the runtime call exists), then Web data. Medium. Place and Steps follow with the premades that need them.
6. **F5** only if Chart, Gauge or Progress are to be rebuilt from shapes. **F6 to F9** wait for evidence.

Each step is done when a named widget is built with no one-purpose piece and a picture test holds it: step 3's is "Tic-tac-toe drawn from layers equals the premade at every size it claims".

### 7.4 Admission rule for any new block or block-only option (proposal)

A new one-purpose block, or an option that only one block takes, needs: (1) two or more widgets, premades or study, that need it; (2) a written reason no mix of the 12 pieces makes it; (3) the piece it extends named. Otherwise it is a Component or a row on a piece.

### 7.5 The open lines


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 7.5 The open lines, scrolls sideways" style="--tw:881px" markdown="1">

| line | now | what happens |
|---|---|---|
| T-9883 board local/online switch | open | **fold** into F2: a Button's or Board's function follows data. Keep the line as the acceptance (Claims and Word duel held equal). No Board-only setting. |
| T-9887 tap per size | open | **fold** into step 1 (F2 first slice): the line is that step's work and its acceptance; the same row mechanism as the other per-size rows. Acceptance: Shortcuts and Habits held equal. |
| T-8418 Board cells that hold layers | open, partial (seen check owed) | **keep as the cell mechanism** F1 builds on; no new Board settings; finish its owed check only. |
| T-9840 board cells as the premades draw them | open | **fold** into F1 (ground from data, a cell drawn wholly by its template). |
| T-9839 charts as the premades draw them | open | **keep, frozen** at the three premades' needs (Steps, Storage, Altitude); lands inside the Chart Component. |
| T-9892 chart controls | open | **keep**: Pernille's lows are safety (L1 controls for the new settings and kind change, L2 VoiceOver tie, L3 clamps), not niche growth. |
| T-7993 Game Center | open | **keep**: it is the Game Center connector. Add one line for a Builder way to post a score through `match.post_score` (F4). |
| T-9811 port the untried premades | open | **keep**: it is the plan's acceptance test; re-run the 14 NOT TRIED after step 3. |
| T-8025 drawn animation on a tap; T-8244 and T-8031 gauge value | open | the Animation block has `starts` and `press_seconds` and the Gauge has `value_from` and `value_symbol` at this commit: **check at HEAD and close** if met. |
| Fourteen older lines marked "partial" in `builder-blocks.md` (T-6732, T-7803, T-8026, T-8027, T-8029, T-8030, T-8420, T-8550, T-8551, T-8787, T-8790, T-8791, T-9429, and T-8418 above) | open | **keep**: they are general rows (one-edge padding, link on any layer, time zone, turn from data, a point editor), not niche pieces. Each owes only its seen check. |

</div>


New lines this plan would add (the board's `add` assigns IDs; none is numbered here): the study re-measure; the Components sheet; the grid Repeat with per-item tap; richer saved values; the Connect sheet; Game Center score submit; Web data connector. F5 to F9 only when asked.

## 8. Views, from their documents

These are my reading, not their words.

- **Idris** ([`premades-in-builder.md`](premades-in-builder.html), `builder-blocks.md`): holds designs to a picture test and refuses "a weaker match"; every new row costs the Python reader, the Swift reader, the canvas and Edit with AI, and his "Not done here" notes show the Swift lags the Python. He would ask for step 3 to be split (tap first, grid second) and for the refusals (no Board in a Board, no tap in a tap) to stay. The plan keeps both.
- **Pernille** (the runtime, T-9892's L1 to L3, `pywidget_ui`): the Board node's tap regions sit outside the Button cap and must not be rebuilt as many Buttons (one name has at most 2*32*32 = 2,048 instances); a tap is at most 8 state operations; the tree has a time budget. She would insist the grid Repeat compile to the Board node, and that F3's per-item keys stay within the state-key shape (the Builder's own key rule, `[a-z][a-z0-9_]{0,31}`; the runtime's `_is_state_key` is `[a-z_][a-z0-9_]{0,31}` and also accepts a leading underscore, which the Builder does not offer). The plan keeps the node and the Builder's narrower shape.
- **Maren** (`gaps.md`, "Balancing full function with a simple Builder"): build the no-UI and one-row gaps first, add the one new block people meet in the Add menu, hold panels back until more than one widget needs them. The plan has one new sheet (Components), one regrouping (Connect), rows elsewhere, and defers the two panels (F7, F8). She will want the names: "Repeat" for List, whether Text and Value stay two entries, and the sheet's words; those are hers.

## 9. Decisions needed

1. Components in 1.0: expand on insert (A, recommended) or a linked container (B). Mine to rule once Idris has costed B.
2. Moving six blocks out of Layers into Components, with the file format unchanged (4.2). Mine, reported afterwards.
3. Any connector that needs a key, an account or money (Web data with a paid source, a leaderboard created in App Store Connect): the Investors (gate 3).
4. Whether the study re-measure (step 0) runs before step 1. I recommend yes; it is cheap and it makes every count above current.
{% endraw %}

</div>
