---
layout: "default"
title: "Premades in the Builder (T-7158)"
section: "documents"
description: "&quot;Limit necessary?&quot; asks whether the Builder&#x27;s limit is necessary (ruling c7401494266)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/premades-builder.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/premades-builder.md</code></span></div><h1>Premades in the Builder (T-7158)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, 2026-12-10 (written 2:02 AM ET). Board line T-7158. Sources:

- an Investor #325 c7401494266 (11:39 PM ET 12-03): every premade, new and old, must be buildable from scratch in the Builder and use the premade themes. New premades are built fast first, then fitted to the Builder's format. Where a premade doesn't fit, say why and whether the Builder's limit is necessary: if it is, rework the premade; if not, extend the Builder. Theming comes last.
- an Investor #325 c7561790958 (1:36 PM ET 12-09): analyse every premade in parallel, then build what the Builder lacks. The analyses are `pywidget/docs/research/premades-builder/*.md` (19 files). Chess was analysed the same morning as its first Builder design (T-7894; `pywidget/tests/widgets/test_premade_chess_design.py`, docstring). The combined list is #325 c7562110117 (12 Partly, 7 Not; effort 4 S, 13 M, 2 L).
- Later <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> that shape the order (log/rulings.md):
  - The Builder goes ahead of the premades (an Investor c7503027127, 9:12 PM ET 12-07).
  - The analysis lines are top priority (an Investor c7562172165, 1:50 PM ET 12-09).
  - One theme with a light and a dark mode (an Investor c7568200882, 5:38 PM ET 12-09; built as T-7954).
  - One catalog file per premade (c7568561554; T-7955).
  - Game Center and CloudKit are in 1.0, and every premade so far is a proof of <span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concept</span>, not a final product decision (an Investor c7575277706 and c7575523790, 11:41 PM and 11:55 PM ET 12-09).
- T-7839 ships each premade as a Builder design, in this file's order.

## Builder extended

Verdict, in one word per premade:

- **Builder extended:** the premade needs features the Builder lacks, and the Builder's limit isn't necessary.
- **Premade reworked:** the Builder's limit is necessary, so the premade changes to fit it.
- **Fits:** no change is needed.

Today **no premade fits as is**, and every one is "Builder extended". Two small premade reworks ride inside T-7839 and get no line of their own:

- Dice's 1 pt rule becomes the Builder's Divider.
- Tic-tac-toe's marks stay drawn, now that the shape block (T-7933) is on main.

The Builder lines in the table are open unless marked done:

- **Done:** T-7928 and T-7954 (themes), T-7933 (shape block), T-7935 (several displays and every size, the compiler half).
- **Built or in review, not yet merged:** T-7931 (list block, built in its copy) and T-7934 (chart block, in review).
- **Pairs marked "same work"** on the board (one is built, not both): T-7907 and T-7914 (Board block), T-7908 and T-7929 (looks bound to data), T-7909 and T-7927 (spoken labels), T-7911 and T-7932 (saved state).
- **Added by this plan** on 12-10: T-8025 to T-8034.

"Limit necessary?" asks whether the Builder's limit is necessary (ruling c7401494266).

**Order** is T-7839's: the new premades first (rows 1 to 6), then the rest, small effort first (rows 7 to 22), then the launcher set (row 23). Theming comes last for all of them (row 24).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Builder extended, scrolls sideways" data-n="1" style="--tw:1979px" markdown="1">

| Order | Premade | Analysis file | Verdict | Why | Board lines | Limit necessary? |
|---|---|---|---|---|---|---|
| 1 | Chess (`chess`, new, T-7004) | `pywidget/tests/widgets/test_premade_chess_design.py` (docstring; T-7894) | Builder extended | Its design is a picture only (T-7894 done: "Chess layers" opens on Layers). To be playable it needs a Board block whose squares take taps, looks and spoken words per square, an outline, saved state, and Large. | T-7914 with T-7907, T-7908, T-7909, T-7910, T-7911, T-7926; move animation T-7005 (P3, conditional) uses T-8025; multiplayer T-7992, T-7993 | No. The Builder's per-size button <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> stays; the Board block replaces 64 buttons |
| 2 | Tic-tac-toe (`tictactoe`, new, T-6891) | `tictactoe.md` (Partly, S) | Builder extended (marks drawn with the shape block, inside T-7839) | It needs a tappable board, saved state, looks and symbols bound to data, spoken labels and line limits. | T-7907/T-7914, T-7932/T-7911, T-7929/T-7908, T-7927/T-7909; T-7933 done; multiplayer T-7992, T-7993 | No |
| 3 | Dot (`dot`, new, T-7006) | `dot.md` (Not, S) | Builder extended | The whole face is tap regions, the dot's place is saved state, and the grid size is a setting. Large isn't compiled. | T-7907/T-7914, T-7932/T-7911, T-7929/T-7908, T-7926, T-7910, T-7927; T-7933 done | No |
| 4 | Checkers (`checkers`, new, T-6891) | `checkers.md` (Not, M) | Builder extended | It is Large only (Medium squares would be about 15 pt, too small for a finger). It needs a Board block, saved state, bound looks and symbols, shapes, an outline and spoken labels. | T-7926, T-7907/T-7914, T-7932/T-7911, T-7929/T-7908, T-7910, T-7927/T-7909; T-7933 done; multiplayer T-7992, T-7993 | No. Large only is the premade's own choice and stays |
| 5 | Dice and coin (`dice`, new, T-7003) | `dice.md` (Partly, M) | Builder extended (1 pt rule becomes the Divider, inside T-7839) | It needs saved state, settings, a bound symbol, show when, repeat (list), the shape block, an animation started by a tap, and a button around a group. | T-7932/T-7911, T-7929, T-7931, **T-8025**, **T-8026**; T-7933 done; its own fix T-7003 waits on T-7406 | No |
| 6 | Widget pet (new, T-6890, not built yet) | none yet: the premade isn't built. T-7839 covers it once it is in the Gallery | Builder extended (expected) | Its line asks for an idle loop, timed changes and a walk to a tapped cell, which are the same gaps as rows 3 and 5. | T-6890 first, then T-7907/T-7914, T-7930, T-7932, **T-8025**; T-7933 done | No |
| 7 | Quote of the day (`quote`) | `quote.md` (Partly, S) | Builder extended | It needs Large and the Lock Screen, more text styles, timeline data and spoken labels. | T-7926, T-7927, T-7930 | No |
| 8 | Shortcuts launcher (`shortcuts`) | `shortcuts.md` (Not, S) | Builder extended | It needs settings the data reads, a link on a tile, a list, a bound symbol, several displays, Large and the Lock Screen. | T-7929, **T-8027**, T-7931, T-7926, T-7927 | No |
| 9 | Day progress (`progress`) | `progress.md` (Partly, M) | Builder extended | It needs timer bars, live dates, timeline data, Extra Large and the Lock Screen, and a value inside the gauge. | T-7930, T-7926, T-7927, **T-8031** | No |
| 10 | Countdown (`countdown`) | `countdown.md` (Partly, M) | Builder extended | It needs the saved events, timeline entries, a timer bar, several displays, a list, a bound symbol and five more sizes. | T-7929, T-7930, T-7926, T-7931, T-7927 | No |
| 11 | Overlap clocks (`clocks`) | `clocks.md` (Not, M) | Builder extended | It needs a list of places, a chart bar per place, live times in each place's zone, timeline data, displays, one-edge padding and the Lock Screen. | T-7931, T-7934, **T-8029**, T-7930, T-7926, **T-8030**, T-7927, T-7929 | No |
| 12 | Habit tracker (`habits`) | `habits.md` (Not, M) | Builder extended | It needs settings, a list, shapes, a per-item style, a link on each row, a value inside the gauge, Large, the Lock Screen, displays and timeline data. | T-7929, T-7931, T-7908, **T-8027**, **T-8031**, T-7926, T-7930, T-7927; T-7933 done | No |
| 13 | Storage (`storage`) | `storage.md` (Partly, M) | Builder extended | It needs a store for its history, a ring and a chart, displays, a bound symbol, a value inside the gauge, Extra Large and the Lock Screen. | **T-8032**, T-7934, T-7926, T-7929, **T-8031**, T-7927 | No |
| 14 | Steps and floors (`steps`) | `steps.md` (Partly, M) | Builder extended | It needs bar charts, a list, per-item style, a stale mark, live dates, a kept store, displays, Large and the Lock Screen. | T-7934, T-7931, T-7929/T-7908, T-7930, **T-8032**, T-7926, T-7927 | No |
| 15 | Altitude (`altitude`) | `altitude.md` (Partly, M) | Builder extended | It needs a line chart, today's readings kept between runs, settings, a stale mark, live dates, displays, Extra Large and the Lock Screen. | T-7934, **T-8032**, T-7929, T-7930, T-7926, T-7927 | No. The widget's no-write rule (ADR-007 s8) is necessary and stays; T-8032 respects it |
| 16 | Distance (`distance`) | `distance.md` (Partly, M) | Builder extended | It needs the saved places, an arrow turned by the bearing, a bound symbol, a list, a stale mark, displays, Extra Large and the Lock Screen. | T-7929, **T-8028**, T-7931, T-7930, T-7926, T-7927 | No |
| 17 | GitHub repository (`github`) | `github.md` (Partly, M) | Builder extended | It needs a cached fetch and a kept star history, settings, a line chart, show when, a bound symbol, live dates, displays, Extra Large and the Lock Screen. | **T-8033**, **T-8032**, T-7929, T-7934, T-7930, T-7926, T-7927 | Only the fetch rules: they are necessary, so the Builder gets a helper that keeps them (T-8033) |
| 18 | Site status (`sites`) | `sites.md` (Not, M) | Builder extended | It needs a cached fetch (only in the app) and a kept 24-hour history, a list, per-item style, a status strip, displays, one-edge padding, Large and the Lock Screen. | **T-8033**, **T-8032**, T-7931, T-7908, T-7934, T-7930, T-7926, **T-8030**, T-7927 | As row 17 |
| 19 | Next 24 hours (`weather`) | `weather.md` (Not, M) | Builder extended | The chart is the widget. The forecast can't be fetched by a data function within MET Norway's terms (ADR-008 s24.3), and it also needs one-edge padding, Large and the Lock Screen. | **T-8033**, T-7934, T-7929, T-7930, T-7926, **T-8030**, T-7927 | Yes for MET Norway's terms: they stay. The Builder gets T-8033's terms-keeping helper, not a looser fetch |
| 20 | Sun (`sun`) | `sun.md` (Partly, L) | Builder extended | The arc and the moon are paths drawn from data. Its times are live times in the place's zone, and it needs timeline entries, displays, Large and the Lock Screen. | T-7933 done (path from data), **T-8029**, T-7930, T-7929, T-7926, T-7927 | No |
| 21 | Day phases (`day_phases`) | `day_phases.md` (Partly, L) | Builder extended | It has five displays at five sizes, the MTA feed through the Mac mini's server, settings, time formats, a timer bar, a list and show when. | T-7926, **T-7923**, T-7929, T-7930, T-7931, T-7927 | No |
| 22 | Chess move animation (T-7005; a change to Chess, not a premade) | none | Builder extended | It uses the tap-started animation of row 5. It is P3, and goes ahead only if the dice result (T-7003) shows it fits the limits. | T-7005, **T-8025** | No |
| 23 | Six launcher premades (`launcher/`: Pegboard, Dial, Now, Words, Mosaic, Prompt; unreleased, held by #192's gate) | `launcher.md` (Prompt Partly S, Now Partly M, Words Partly M, Pegboard Partly M, Mosaic Not M, Dial Not L) | Builder extended | All six need the saved apps in a data function, a link from data on each tile, and a Symbol's exact size; Mosaic, Dial and Pegboard's own layout need a place and a size from data. | **T-8027**, T-7927/T-7909; three new lines proposed in `launcher.md` (saved apps, place and size from data, Symbol size) | No. The release gate (#192, #41 c6653117254) is necessary and stays; the 44 pt tap floor stays in the data function |
| 24 | Theming, every premade above | n/a | Theme kits later | Each design starts on the combined Paper (light) and Studio (dark) theme (T-7954 done). The theme kits for every part come last, per the 12-03 and 12-09 theme rulings. | T-7123 (P3), T-7448 | n/a |

</div>


Not in this table: the test widgets (T-5662 and the rest). an Investor #325 c7091558334 keeps them "distinct from pre-made widgets". The CloudKit premades (T-7997) and Game Center premades (T-7998) are built in the Builder from the start, so they need no row here.

New lines (from T-7158, added 2026-12-10 by `tools/board_tick.py add`, one per Builder change):

- **T-8025:** an animation started by a tap (dice, pet, Chess move).
- **T-8026:** a button around a group of layers (dice).
- **T-8027:** a link on any layer (habits, shortcuts).
- **T-8028:** a rotation from data (distance).
- **T-8029:** a time in another time zone (sun, clocks).
- **T-8030:** padding on one edge (clocks, sites, weather).
- **T-8031:** a value inside a gauge (habits, progress, storage).
- **T-8032:** a data function's kept file (altitude, steps, storage, github, sites).
- **T-8033:** a fetch that keeps a service's terms (weather, github, sites).
- **T-8034:** the launcher analysis.

Every other gap in the 19 analyses already has a line, listed in the table.

## Order: widgets that need it (T-8134)

an Investor #325 c7606012828 (8:02 PM ET 12-10) and c7606721944 (8:38 PM ET): every open app feature is top priority, ordered by how many widgets need it, most first. The counts are the premades (rows of the table above, 24 rows) whose Board lines cell names the line, done lines left out. The Operator set the board to this order at 8:41 PM ET 12-10 (`board_tick.py move --prio 0`), every line P0, placed after the tap-delay lines T-7406 and T-7890.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Order: widgets that need it (T-8134), scrolls sideways" data-n="1 4" style="--tw:536px" markdown="1">

| Place | Line | What it adds | Widgets that need it |
|---|---|---|---|
| 1 | T-8133 | Text fitting (split from T-7927) | 18 |
| 2 | T-7931 | List block | 9 |
| 3 | T-8032 | A data function's kept file | 5 |
| 4 | T-8025 | Animation started by a tap | 4 |
| 5 | T-7993 | Game Center play anywhere | 3 |
| 6 | T-7910 | Outline a layer | 3 |
| 7 | T-8031 | A value inside a gauge | 3 |
| 8 | T-8030 | Padding on one edge | 3 |
| 9 | T-8033 | A fetch on a service's terms | 3 |
| 10 | T-8027 | A link on any layer | 2 |
| 11 | T-8029 | A time in another time zone | 2 |
| 12 | T-7005 | Chess move animation (still only if T-7003's result fits the limits) | 2 |
| 13 | T-8026 | A button around a group of layers | 1 |
| 14 | T-7003 | Dice and coin animation at the tap | 1 |
| 15 | T-6890 | Widget pet | 1 |
| 16 | T-8028 | A rotation from data | 1 |
| 17 | T-7923 | The Mac mini server | 1 |
| 18 | T-8034 | The launcher analysis | 1 |
| 19 | T-7448 | Theme picker | 1 |
| 20 | T-7123 | Theme kits | 1 |

</div>


Left out: T-7927's spoken labels and T-7909 (VoiceOver words) wait for launch (an Investor 6:58 PM ET 12-10 ruling). T-7907, T-7908 and T-7911 were built today by their "same work" twins T-7914, T-7929 and T-7932 (done), so they get no new place.

## Release estimates

**Asked by:** an Investor #325 c7427493752 (6:47 PM ET 12-04): "specific time estimates for their release assuming we target using the full usage limits".

**Read against:** his c7427682106 ten minutes later (6:57 PM ET 12-04; `ops/state.md`). That message stops exact-day estimates of the **overall** release. It keeps "expected build times for features". So it doesn't cancel this ask.

**What these are:** single-feature build estimates, one per new premade. There is no overall release date here.

**They replace** the Operator's rough 12-04 estimate (c7427547671), which said:

- Dice and Tic-tac-toe likely in a build Mon 12-07.
- The rest of the new set likely Mon 12-14.

**What happened since:**

- The playable Python versions of Tic-tac-toe, Checkers, Chess and Dot merged on 12-07 (456dd1b79e, 16b30adcf3, 05d561bccd). So did part of the dice fix (T-7003, 416eedb8cb).
- All of them were on main before build 16's number (ad0abc1f1b). Build 16 was in the Investors' hands by 12:45 AM ET 12-09 (c7541723391).

**What's estimated below:** the step left for each, its Builder design, playable and editable on Layers (T-7839). For dice and Chess it also includes their open Python work.

**How the estimates were made:**

- **Slot hours** are hours of one worker session on that premade alone.
  - Measure: Chess's Builder picture (T-7894) took 1.9 slot hours over 4 sessions, about 79 blocks (`ops/runs/personal-tick-a.log`, "session on T-7894" to "elapsed").
  - Measure: Tic-tac-toe and Checkers together took at most about 8.2 slot hours: the 4 T-5795 sessions on 12-07 that landed them (same log). Those sessions also carried some Day phases work, so 8.2 is an upper bound.
  - Scaling: each analysis gives an effort size (S about 30 blocks, M 40 to 85).
  - One app merge check adds a median of 22 minutes (`ops/metrics/merge.jsonl`, 56 app merges since 12-08, median 1,333 s).
- **The shared Builder lines** come first, and their wait is in the dates, not the slot hours.
  - The new premades wait on 8 unstarted lines: Board block, bound looks, spoken labels, outline, saved state, the Swift half of Large, T-8025 and T-8026. T-7931 (list) is built and T-7934 (chart) is in review.
  - Pace: from 1:50 PM ET 12-09 to 12:52 AM ET 12-10, four Builder lines merged (T-7935 and T-7928 in `ops/metrics/merge.jsonl`; T-7954 and T-7933 in the coordinator's 12:52 AM entry in `log/events.jsonl`). That is about one every 2.75 hours, with every account working.
  - At that pace the 8 lines take about 22 hours. CloudKit (T-7996) and Game Center (T-7993) are now P0 for the same sessions, which is why the ranges run late.
- **TestFlight builds:**
  - Recent builds: 13 (12-03), 14 (12-05), 15 and 16 (12-08), and 17 planned for 5:30 AM ET 12-10 (an Investor c7574494900). That is about one every two days.
  - A "likely build" date is the first build after the work merges, assuming that cadence holds.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Release estimates, scrolls sideways" style="--tw:1648px" markdown="1">

| Premade (line) | Left to do | Slot hours (its own) | Waits on | Likely TestFlight build | Range |
|---|---|---|---|---|---|
| Chess (T-7004, T-7914) | Playable on Layers. Its Python premade still needs its iOS 26 run and peak memory (T-7004) | 3 (2 to 5) | T-7907/T-7914, T-7908, T-7909, T-7910, T-7911, T-7926 | Sat 12-12 | Fri 12-11 to Tue 12-15 |
| Tic-tac-toe (T-6891, done in Python) | Builder design (S) | 1.5 (1 to 3) | Board block, saved state, bound looks, spoken labels | Sat 12-12 | Fri 12-11 to Mon 12-14 |
| Dot (T-7006) | Builder design (S). The Python line's seen test (committed 9:04 PM ET 12-09) is on main; the line isn't ticked yet | 1.5 (1 to 3) | Board block, saved state, settings (T-7929), Large (T-7926), outline | Sat 12-12 | Fri 12-11 to Tue 12-15 |
| Checkers (T-6891, done in Python) | Builder design (M, about 85 blocks) | 3 (2 to 5) | As Chess | Mon 12-14 | Sat 12-12 to Wed 12-16 |
| Dice and coin (T-7003) | Builder design (M). Python: the no-pause part waits on T-7406 (P0); whole corners need a phone film | 3 (2 to 5) | T-7929, T-7931, T-7932, T-8025, T-8026, T-7406 | Mon 12-14 | Sat 12-12 to Thu 12-17 |
| Widget pet (T-6890) | Not started: the Python premade (with Maren's code-drawn pet), then its Builder design | 9 (6 to 15): about 6 in Python, 3 in the Builder | T-7006's tick; behind the Builder P0s (ruling c7503027127); Board block, T-7930, T-7932, T-8025 | Wed 12-16 | Mon 12-14 to Mon 12-21 |
| Chess move animation (T-7005) | P3, and only if the dice result shows it fits | 2 (1 to 4) | T-7003, T-7004, T-8025 | Not dated: it may be ruled out | n/a |

</div>


Risks that move these dates later:

- The merge road and test queue (rulings 12-08 and 12-09). One stuck runner stops every app merge.
- The new P0 lines (CloudKit, Game Center) taking the same Builder sessions.
- A real-phone check finding what the Simulator didn't.

If the Investors want a premade sooner, the fastest one is Tic-tac-toe. It needs no Large and no new animation.

Posted on #325 as c7578146600 (2:04 AM ET 12-10): (private)
{% endraw %}

</div>
