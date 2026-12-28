---
layout: "default"
title: "T-14007, a List that repeats for each day: what is made, and what is left"
section: "documents"
description: "Idris, 27 December 2026, on branch personal/a5. Drawings: pywidget/docs/design/builder-days-and-people. For people: documents/app/builder-ready-made-data.md, &quot;A List can repeat for each day&quot;. Paths start at pywidget/\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-14007-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 67 · Sun Dec 27</span><span><code>ops/plans/T-14007-handoff.md</code></span></div><h1>T-14007, a List that repeats for each day: what is made, and what is left</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 27 December 2026, on branch `personal/a5`. Drawings: `pywidget/docs/design/builder-days-and-people`. For people:
`documents/app/builder-ready-made-data.md`, "A List can repeat for each day". Paths start at `pywidget/` unless they say otherwise.

## Made

- **0. The engine (T-12819's own, on main)**: a saved value that remembers its days, `_saved_days.py` and
  `WidgetSavedDays.swift`, over one shared table.
- **1. The tap**, 313a8f95f4. `ios/Shared/WidgetDayTap.swift`: a rules tap runs no Python, so the extension keeps the day in the same save
  as the value. The tree says which values (`saved`). A `When` on `state.<key>` takes a `day`.
- **2. The design and its drawing**, 3a2feac262. List settings `days_of`, `days_show`, `week_starts` (minor 55); `pywidget_ui/_day_rows.py`
  lays the days out and says what a row holds. Today is drawn both ways, so the tap shows without a run.
- **3. The panel**, `ios/App/Builder/BuilderListDays.swift` and `BuilderListBlock.swift`: "Walk, each day" in Repeats, Which Days, Week Starts.
- **4. The docs page and its diagram** (`documents/app/builder_list_days_svg.py`), and the picture test
  `ios/Tests/BuilderListDaysPictureTests.swift`, which draws `tests/bridge/fixtures/builder_blocks/list_days_trees.json`
  (`python3 -B tests/builder/test_list_days.py --write` makes it again).

## Run

- In the app, on the MacBook's Simulator, 27 December 11:51 AM ET, job J-20261227-1144-land-chk-a5ab71-2-5146aa: 139 tests in nine
  classes, 0 failures. `BuilderListDaysTests` 15, `BuilderListDaysPictureTests` 2.
- Python: `tests/builder` 2,359, `tests/dsl` 853, green. `tests/bridge` 999 with one error (see Learned).

- The run of 2:09 PM ET (job J-20261227-1409-land-chk-a5ab71-2-12b80a) was red on one test. The cause was this branch's own (now
  313a8f95f4): the tree's schema got a `maxProperties`, which the Python checker was taught and `ios/Shared/ViewTreeSchema.swift` was
  not, so the app refused the whole schema, and with it the tree of every widget a run draws. Mended in 39787ce345, with a case in
  `ViewTreeSchemaCheckTests`. The run at that mend, before the join with main, ended at 3:06 PM ET, green: 336 tests in 16 classes, 0
  failures.
- **Joined with main at 5aa422f0ef, 27 December, 3:15 PM ET** (`tools/lane_settle.py`; the ids on this page are the new ones). Three files
  met: the bridge contract's history (both kept, this one v5.53), `BuilderListBlock.swift` (Repeats takes main's "New Python Function"
  and this branch's saved values) and the catalog's stored digest (written by its tool; against main only the "catalog export" line
  differs). Main had taken catalog minor 54, so this is minor 55.
- The joined tree's Python, at 7e6c14fc93 and the test after it, 3:32 PM ET: `tests/builder` 2,460, `tests/dsl` 864,
  `test_builder_blocks_split.py` 3, and the four other suites in `tests/` that read the catalog, all green. `tests/bridge` 1,027 with
  the one error under Learned; `test_bound_state.py` by itself, 8, green. The changed Swift files and their tests compile against the
  app's module, with no errors.
- **The joined tree in the app, at a8a71a0d6d (e4adc60a45 then), 27 December, 4:23 PM ET**, job J-20261227-1609-land-chk-a5ab71-5-1667e0: 442 tests in 19
  classes, 0 skipped, 0 failures, and all 14 pictures. `tests/builder` there: 2,462, green.
- 4f072c8460 (the rings of a year) came after that run. `tests/builder` 2,463, green. In the app, 4:50 PM ET, job
  J-20261227-1632-land-chk-a5ab71-2-0574a9: the two List of days classes, 19 tests, 0 failures, and 14 pictures. The other 17 classes
  weren't run again.

## Next

1. **Done (Maren, 27 December): the pictures are on the docs page**, "Its pictures". All 14, light and dark, are of 4f072c8460 and in
   `/Volumes/SANDISK SSD/company-scratch/T-14007-idris/shots4`. Week, month and both panels were put beside `2-habits-*.png` and
   `4-mood-*.png`: they differ only as "Can wait" says. The year in Medium showed a fault at a8a71a0d6d: the first missed day of each
   month, and today before its tap, were rings nearly twice as wide as the others. The ring stood beside a blank word, and that word's
   line height gave it more room. Mended in 4f072c8460 (`test_a_year_s_rings_have_no_empty_words_beside_them`) and seen in the new
   pictures; those of the week, the month and the panels are the same as before, byte for byte. To make them again:
   `tools/xc_run.sh T-14007 --local --out FILE -- -scheme PyWidget -destination "platform=iOS Simulator,name=iPhone 18 Pro" -resultBundlePath DIR/pics.xcresult -only-testing:PyWidgetTests/BuilderListDaysPictureTests -only-testing:PyWidgetTests/BuilderListDaysTests test`,
   then `python3 tools/xcresult_shots.py DIR/pics.xcresult OUT --match t14007`. They are saved in
   `documents/app/builder-list-days-seen/` (named in Targets), with links on the docs page.
2. Done: Odalys has read all of it to ba6c32ed1c, the last two code commits among it. No musts; one thing that can follow, in "Can wait":
   a person's own row whose ring a year leaves out.
3. Done: Maren on all 14 pictures and on "Can wait" below. No musts.
4. **Put on main three times more, 27 December, 5:01, 5:13 and 5:50 PM ET** (`tools/lane_settle.py`; now on ca9a27e5df). Each time,
   and at the landing, the commits get new ids, so an id on this page may be an older one: find the commit by its subject. Four small
   meetings, both sides kept in each: with T-11849's Animation pictures, the sample documents' skips in
   `pywidget_builder/checks.py`; with T-14042's new picture, `setPicture` beside `repeatEachDay` in `BuilderCanvasModel.swift`; the
   catalog's stored digest, written by its tool, one line; and with T-12794's new words, the docs page's summary and its list of what isn't done. The minor stays 55 and the contract v5.53.
5. The merge (`land:xc`), which runs the app's tests on the main it lands on. Two catalog settings may
   share a minor (T-7956); if another change takes the contract's v5.53 first, this one takes the next.

## Chosen where the drawings leave it open

- Up to 366 days are always kept, so changing Which Days loses nothing. A widget's values share 24 KB: six On and Offs keep the whole
  year, ten about 230 days.
- One List of This year fits a widget, or eight of This month. `Days.weigh` refuses more in the Builder, from the first drawing, by the
  heaviest a day can be. A year at that limit still has its entry at midnight. Every drawing counts: a List whose spacing, row or days
  differ in one size is written once more for that size, and a List inside a day of another counts for each day. So a year that differs
  between Medium and Large (336 KB, no midnight entry), in four sizes (671 KB, over the 512 KB a widget has) or in each day of a week
  (1.3 MB) is refused; a year that is the same in every size is written once.
- A value whose Buttons only turn it on or off (On and Off, and Set to 0 or 1, so a Reset too) starts each day off. A count or a
  mood goes on from the day before.
- "Like this iPhone" is told to a run as `PYWIDGET_WEEK` (bridge contract v5.53). With none: Monday, and English letters.
- A month and a year are always a grid, so the Items menu isn't shown for them. A year is twelve lines.
- A List with nothing in it gets the dot. A List with layers keeps them.
- Which Rows isn't shown for a List of days.

## Known edges

- A value begins to remember at its first tap after "each day" is chosen. The drawings' README says from the day it is chosen: that
  needs the Builder to write a start day into the saved state, so the docs page says the first tap. Maren's to decide.
- A year beside a lot else (four weeks of dots, say) has no room for its midnight entry. The widget then asks iOS for a run at midnight
  (`_time.py`), so today moves when iOS runs it, which may be later than midnight.
- A year takes 0.8 s on the Mac from design to checked tree (0.7 before its midnight was kept). A run has 2.0 s, and nobody has timed a
  phone. If its first drawing passes 0.8 s there, the midnight entry goes and the run at midnight stands in for it.
- In a low space the lines of a month or a year shrink, so a year of dots and its title fit a Medium (before, the year ran over and cut
  the title). Seen only in a SwiftUI drawing on the Mac, where a month and a Large year came out the same as before, pixel for pixel.
- The dot a List starts with takes 97% of the room a year may have. A year whose row has more in it is refused in the Builder.
- A Control's switch goes off when iOS next asks for it after midnight. iOS decides when; nobody has seen it on a phone.
- "Its value" for today is as of the last update; Done, Missed and the dot turn at the tap.
- A value that was already on when it began to remember shows today as not tapped.
- Flown west, a tap dated tomorrow shows at the next tap or update.
- A Button inside a day's row draws its face and does nothing, as a saved value's Button does in any List (T-7931). It still
  counts when the compiler asks whether the value starts again each day.

- A month in Medium and a year in Large, of one List, is refused too (it needs 109% of the room by the heaviest days). Its real tree is
  184 KB, and before this it drew with a run at midnight in place of the entry. If people want that pair, the limit is where to look.
- A List of days inside a List of something else (rows from Python, say) counts once, however many rows it has.
- VoiceOver reads what a past day kept ("Mood, Good.", "Glasses, 6."). Today reads "done" or "not yet" for every value, since a tap
  shows with no run and the tree can't know the new word. A count that was put back to 0 reads "Glasses, 0.", not "no tap".

## Odalys's two lows, mended in 7e6c14fc93

- A sender's design with a List of days was refused in the preview before Make It Mine ("The sender's design can't be shown."), since
  its view has a second import. That one import, the bundle's own `_day_rows`, is let through now, and no other.
- The sandbox that runs Claude's previews writes its own request, which left out `week`: its weeks began on Monday, in English letters.
  It says the phone's now (`BridgeWeek`, in `ios/Shared/Bridge/BridgeLimits.swift`, which both builds have).

## With main's own new things

- **New Python Function (T-13112)** on a List of days: the List would have kept its days and never drawn the function's items. It lets
  go of the three settings now, as picking a list does, and the function starts from three days, with the fields the row reads. Undo
  brings the days back (`BuilderMadeFunctionsTests.testAListOfDaysFollowsItsNewFunction`).
- **Changes to pieces of a script (T-12826)** in a day's row are on every day, those drawn both ways for a tap among them
  (`test_python_layer_pieces.py`, `test_in_a_list_of_days`). No code had to change.

## Can wait (Maren's reading, 27 December)

**Maren's decision, 27 December, on all 14 pictures of 4f072c8460, light and dark: no musts. It can land, and everything below can
follow.** One line each, in the order below:

- Today's letter, grey before the tap: can follow. The thick ring already says today.
- The names in the middle: can follow. It is the picture's own Button, and nothing is misread.
- Items with no words at its left: can follow. "Items side by side" says what it is.
- Today done has no mark of its own in a year: can follow. It is the last full dot before the small ones.
- Lines of dots not evenly spaced: can follow. The month in Small shows it in the app too: the middles of its lines are 21.5 to
  26 points apart, and a line with a missed day takes the most room.
- "Weekday" blank in a month or a year: can follow, first of these. A person who adds that layer sees nothing and isn't told why.
- One VoiceOver sentence for a whole List: can follow. Each day is read, and rightly.
- The switch Starts Again Each Day: can follow. The sentence under Which Days says what happens.
- From "Known edges", a value that begins to remember at its first tap: can follow. The days between show a dash, never a miss, so
  nobody is told they missed a day; the docs page says the first tap.

Not in any picture: The last 7 days (what a List starts with), a List just made, Large, a month over six lines. Look at the first
two when a List of days is next opened on a phone.

What each line above is about:

- Today's letter, before its tap, is grey; the drawing has it white and bold. It needs a layer of its own in the first row (Swift's
  and `list_days.json`'s) and a `mark` that is blank for today, so it isn't a small change.
- The habits' names are centered in the picture; the drawing has them at the left. It is the picture's own Button, 74 points wide
  (`test_list_days.py`), and a Button in a row has no setting for that yet.
- Items has no words at its left in the panel, unlike the rows above it (`BuilderListBlock.swift`).
- In a year, today done has no mark of its own, in any size: it is a full dot like the other done days. Before 3:55 PM it kept the
  row's inner ring with its padding of 3, and that made it 6 points wide in Small beside days of 3.7 (Odalys found it; measured again in
  a SwiftUI copy, `T-14007-idris/yeardot`). `_day_rows._fine` leaves that ring out now
  (`test_a_year_s_today_done_is_no_larger_than_the_other_days`). The cost: in Large, where the ring fitted, it is gone too.
- In Large, a month of a year with no missed day may stand closer to the next one than a month with a miss, since a missed day's ring
  takes all the height it is given and a full dot doesn't. Seen only in that SwiftUI copy, not in the app.
- A row a person made themselves, with a disc behind today (`is_today`) and a padded ring on done days, shows no change in a year when
  today is tapped: `_day_rows._fine` leaves that ring out. The tap is kept, and VoiceOver says it. The row a List starts with, and an
  unpadded ring, are right (Odalys, `T-14007-idris/review/od4_e.py tip`).

- "Weekday", in a layer of a month or a year, is blank: the day's `letter` is given in a week alone.
- The drawings' one sentence for a whole List, "Walk, this week: 2 of 4 days.", isn't made: VoiceOver reads each day by itself.
- The drawings' switch Starts Again Each Day isn't made. The design's Buttons decide it, and the panel now says so in words.

## Left out

The people half (T-14008); changing a day that has passed; "Days in a Row" (`in_a_row` is there, no formula calls it); days in a Chart;
a Day row under a Value; erasing or renaming days (T-13168); one VoiceOver sentence for a whole row; a color for each word of a mood.

## Learned

- `tests/run.sh` finds only suites in `tests/`; the app's Python suites run by path or by `unittest discover`.
- Run in one process, `tests/bridge` leaves something behind that `test_bound_state`'s played chess game trips on. By itself it is green.
- The tap's Swift needs only Foundation. A Mac test bundle over the app's own files gave 25 real test runs while the queue was full:
  `/Volumes/SANDISK SSD/company-scratch/T-14007-idris/rig/run.sh`.
- After changing what the AI is told: `python3 -I documents/app/edit_with_ai_reads.py`.
{% endraw %}

</div>
