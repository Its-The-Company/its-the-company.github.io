---
layout: "default"
title: "T-12794: new ready-made data and richer Lists (state file and shared brief)"
section: "documents"
description: "Session of 2026-12-24 from 1:13 PM ET, branch personal/a, from main 91cd9d5291. Plan: ops/plans/heavy-wave-1224.md, its rules and part 2. Design, until it is on main: git show\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12794-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/T-12794-handoff.md</code></span></div><h1>T-12794: new ready-made data and richer Lists (state file and shared brief)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Session of 2026-12-24 from 1:13 PM ET, branch personal/a, from main 91cd9d5291. Plan: ops/plans/heavy-wave-1224.md, its
rules and part 2. Design, until it is on main: `git show personal/a21:pywidget/docs/design/any-widget-from-layers.md` and
`git show personal/a21:pywidget/docs/design/any-widget-from-layers/general-things.md` (never edit those files).

## Who owns which file (two helpers never edit one file at the same time)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Who owns which file (two helpers never edit one file at the same time), scrolls sideways" style="--tw:640px" markdown="1">

| Slice | Files |
|---|---|
| A. Now, Days (plan 4, 10) | ready.py; pywidget_builder/ready_time.py (new); tests/builder/test_ready_time.py (new) |
| B. Weather numbers (9) | pywidget_builder/ready_forecast.py (new); tests/builder/test_ready_forecast.py (new) |
| C. Sun and moon (14) | pywidget_builder/ready_sun.py (new); tests/builder/test_ready_sun.py (new) |
| D. Which rows, a new one each day, in Python (3, 6) | blocks/list.py, design.py, compiler.py, catalog.py, goldens.json; pywidget_ui/_rows.py (new), pywidget_ui/_time.py, bound.py; tests/builder/test_list_which.py (new) |
| E. The same in Swift | App/Builder/BuilderListWhich.swift (new), the List's options view, BuilderDesignReader.swift; its unit tests (new file) |
| F. Dates written your way (5) | blocks/value.py, pywidget_ui/__init__.py, its .pyi and API.md, Shared/TreeView.swift, Shared/TreeRules.swift, BuilderRowFacts.swift; tests of their own (new files) |
| G. A Value with no data, and Connect (2, and the new rows' groups) | BuilderCanvasModel.swift, BuilderAddPopover.swift, BuilderAddConnect.swift, their tests |

</div>


community.py, Edit with AI's facts, the documents and every file not named here are joined last, by one helper: a
slice reports the exact lines it needs there and edits none of them.

## Contracts

- **Ready-made data.** Each new module has `DATA`, a list of rows in ready.py's own DATA shape, and `CREDITS`, a dict in
  ready.CREDITS' shape. Slice A joins all three modules to ready.py. Row names: `now`, `days`, `weather_numbers` (not `weather`, changed 1:30 PM ET: projects have their
  own source of that name; its label stays "Weather"), `sun_moon`.
  Existing rows and their sources stay byte for byte.
- **Which rows** (settled by D, 1:24 PM) is a setting of the List, in its `set` beside `bind` (so a size may have its own
  in `by_size`, which takes the whole place of the block's), written only when used: `which`, of the new type "which"
  with `max` 3, `since` 46; a refused one is bad_setting on the List.
  `{"only": [test, ...1 to 3], "order": {"by": field, "last_first": true}, "daily": "in_order" | "shuffled"}`, each part
  optional, one at least there; `last_first` only as `true`. A test is `{"field": f, "is": c, "value": v}`; c is `is`,
  `is_not`, `before`, `after`, `at_least`, `at_most`, `has`; or `{"field": f, "is": "empty"}`; or
  `{"field": f, "is": "on_now", "to": f2}`, f the start and f2 the end. v is exactly one of `{"text": s}`,
  `{"number": n}`, `{"state": key}`, `{"bind": name}`,
  `{"clock": "now" | "today" | "weekday" | "tomorrow_weekday" | "month"}` (not with `has`). Any other key is refused.
  Limits: f, f2 and `by` are any words of 1 to `screens.value_max` scalars with no control character ("Due date",
  "dueDate"; not a bind name's shape, for the items come from tables, web lists and people's own functions); s the same
  but may be empty; n within `screens.line_limit`; key and name a bind name's shape (STATE_KEY is the same pattern).
  Both readers read `pywidget/tests/bridge/fixtures/builder_blocks/list_which.json`.
  What it means: a field the row hasn't got fails its test, whichever it is; `empty` is a field that is there and null,
  "" or an empty list. Now compares to the minute; "7:40" means today where the person is; a date with no time compares
  as a day. Rows with no value of the ordering field come last, either way round. A row's button and its place count
  from the data, never from the shown list. With no data yet the one sample row is drawn, and `which` does nothing.
  A test against a weekday's or a month's name passes only for a row whose value reads as one (`is_not` passes else).
  For the last join, from D (tried in a copy: test_design, test_limits, the compiler's documents and the List's half of
  test_community pass with them):
  - checks.py, in `block`, after the `pattern` skip: `if (row["name"], spec["name"]) == ("list", "which"): continue`,
    with no draw of rng, so the documents stay as before.
  - test_design.py `Catalog.test_rows`: `elif (b["name"], s["name"]) == ("list", "which"): self.assertFalse(s["required"])`.
  - community.py: `"list": ("which",)` in REFUSED_SETTINGS (refused until a decision adds it: a test holds words and the
    names of saved values), and a line on it in the comment above.
  - docs/guide/builder-limits.md, after `blocks.list.LIST_TAPS_MOST`: the row of `blocks.list.LIST_TESTS_MAX`, its kind
    and reason as catalog.LIMITS has them.
  - pywidget_ui/_layer.py `_plan_values`, after `inner.plan`: `lists = getattr(widget, "_lists", None)`, and when it is
    not None `lists.begin(state)` and `data = lists.dated(data, now)`. Without it a Builder view held as a layer of
    another design draws such a List right at the outer design's dates only; a test for it goes in
    tests/bridge/test_python_layer.py.
  - AIEditBuilder.swift's rules, for Edit with AI: `; which (which)` at the end of the list's `set:` line, `which` among
    the kinds of value, and a paragraph on it; tests/dsl/test_ai_edit_builder.py: `"which"` after `"mesh"`. The words are a
    first draft and no model has been asked with them.
  - All of it as one patch, which `git apply --check` takes on 4d3a's tree of 2:03 PM ET:
    `/Volumes/SANDISK SSD/company-scratch/T-12794-d/join-d.patch`.
- **Dates** is a Value setting `written`: `auto` (the default, today's drawing), `weekday`, `weekday_short`, `day`,
  `month`, `month_short`, `month_day`, `weekday_day`, `year`. It acts only on the Date format.

## Done, owed, next

- B is committed (529f811362), 34 tests on made-up forecasts; no real MET Norway answer has been read.
- Owed: Weather colours and Weather on one widget ask MET Norway twice an hour; only feed.py could share the answer.
- B's row is renamed (de57169efb), 35 tests. For the last join: community.py DATA_RULES (`weather_numbers`, value None) and
  test_community.py's `allowed`; the name lists in BuilderReadyDataTests:59, LauncherBuilderAppsTests:110 and 113 and
  BuilderConnectSheetUITests:99; the goldens made again (slice D).
- G is committed (a1c73f96f5): Add's Value opens no sheet and stores `bind: "no_data"`, which draws "--"; Connect lists the
  four new rows. The app files, unit tests and UI tests compile, its helper says; nothing has run in Xcode. The words are
  drafts for Maren; largest text, VoiceOver and right-to-left are unseen. `tools/swift_typecheck.sh` failed for G in this
  copy (`SettingsValue`, TreePresence.swift, a file no slice has changed), so G's check used the coordinator's copy: the
  Xcode run here is the real check.
- For the last join, from G:
  - BuilderPalette `valueSection`: `let unfed = BuilderValueStart.unfed(block, names: model.followNames)`;
    `now = unfed ? "" : ...`; first in its VStack `if unfed { BuilderValueConnect(model: model, id: id) }`. Until then a
    Value with no data has no way shown to connect it.
  - BuilderRowFacts `detailParts` (slice F's file): an unfed Value says `BuilderValueStart.Words.none`.
  - BuilderAddConnectUITests and BuilderConnectStepsUITests: the Connect tab and `builder.connect.own` in place of
    `builder.add.value`; both fail until then.
  - The strings file: the new words of BuilderAddConnect and BuilderAddPopover.
- For the group's Xcode run, from G: BuilderAddConnectTests, BuilderConnectSheetTests, BuilderValueStartTests,
  BuilderValueNoDataSeenUITests, BuilderAddConnectUITests, BuilderConnectStepsUITests.
- A is committed (73b89b0ed6, and 42ae126535 joins weather_numbers and sun_moon to ready.py). Its helper's own runs:
  ready_time 19, ready 21, data_test 41 (one older test there failed once under load); no Xcode or Simulator run, and the
  whole Builder suite not run again since the other slices' commits. Now plans 288 updates a day, Days 1; the app's Test
  saves the value shown now, never the steps.
- For the last join, from A:
  - community.py DATA_RULES: `now`, `days`, `weather_numbers` and `sun_moon`, each None; test_community fails until then.
  - BuilderReadyDataTests:59 to 60: the four names.
  - AIEditBind.swift `sampleText` works out types itself: a value given as steps is typed "list" there, not as what it
    shows now.
- E is committed (5967c71e15): under a List's data, Only rows where, In order of, and A new one each day
  (BuilderListWhich.swift). Its helper's own checks: the four files type-check, 19 logic tests pass on the Mac, and the rows
  that pass agree with _rows.py on 164,312 cases. No Xcode or Simulator run; nobody has seen the screens; VoiceOver, largest
  text and right-to-left untried; the words are drafts for Maren.
- For the last join, from E:
  - `python3 tools/xcstrings_add.py --write pywidget/ios/App/Builder/BuilderListWhich.swift`, after Maren's words.
  - BuilderLayerDataFiles.swift `binds`: count the `{"bind": name}` inside a List's `which` too.
  - BuilderRowFacts: a short summary of `which`, if it reads well.
  - UI test identifiers: `builder.list.which.add`, `.test.<i>`, `.<i>.field`, `.is`, `.value`, `.typed`, `.to`, `.remove`,
    `.passes`; `builder.list.which.passes`, `.order`, `.direction`, `.daily`; pickers' rows `builder.dataMenu.<name>`.
- For the group's Xcode run, from E: BuilderListWhichTests, BuilderListBlockTests, BuilderDesignReaderTests.
- F is committed (bba58e6f36): a Value's date can show one part of itself. Its helper's own checks: the Builder, dsl, a11y,
  guide and prompts Python suites pass on its files with its join lines; WrittenDateTests and BuilderValueWrittenTests pass
  on the Mac, not in Xcode. Nobody has seen the menu or the nine forms; the words are drafts. A written date does not
  change by itself at midnight, only with the next entry or run, as a date does today; one from Now or Days does.
  Join lines: `/Volumes/SANDISK SSD/company-scratch/T-12794-F/join.diff`, shared between the two halves below.
- C is committed (d9e754bad1): sun and moon. Measured by its helper against the US Naval Observatory for 2027, five places,
  Tromso included: rise, set, first and last light at most 1 minute off; moon phases 0.7 minutes; lit part 0.011. Planned
  updates in 24 hours: Boston 59 on December 24 and 95 on June 21, midnight sun 144, no place 4 or 5. test_ready_sun 19 pass
  on Python 3.9, 3.13 and 3.15. The whole Builder suite on 3.13: 1 failure in 1,556, in test_community.py while its table was
  being edited: to run again after the join.
- The documents are committed (73d003ec2c): documents/app/builder-ready-made-data.md, its diagram, lines in
  builder-blocks.md and builder-canvas.md, and ops/plans/T-12794-words.md. The words: Python ones to a new helper, Pernille, Swift
  ones to the Swift join. After both, the page's diagram is drawn again.
- What Maren found where the build falls short of the design:
  - Fahrenheit could not be chosen in the Builder. Fixed in 48cfa09748 (Pernille), with Maren's Python words: a Choice of any
    name whose value is exactly a metric or imperial word picks the units, and one named `units` decides alone. A Text
    setting holding only "Imperial" counts too, since a run doesn't carry a setting's kind. Tests there: ready 21,
    forecast 38, sun 19, time 19, community 43, compiler 85, catalog_minor 8.
  - Adding Weather or Sun and moon doesn't add the Place setting they need; they say "Add a place", as Weather colours does.
    A Place added by hand gets the key `place`, which they read; a second one (`place_2`) is read by no row. Owed.
  - The range of Days, and how often Now and the sun change, are set only in Code. Owed.
  - Forecast words and `days_range` are English only. Owed.
- The Builder's catalog.json is made at build time and never checked in, so there is no export to commit.
- The Swift words and strings are in (90434bedb3, 68d501f853). Second round of documents, started 2:25 PM ET (Maren): the
  Fahrenheit lines, the page's diagram again, and builder_connect_svg.py, whose `--check` fails (KeyError 'now') because it
  doesn't know the four new rows; builder-components.svg has the Value's old line.
- The second round of documents is in (ec44c825f7): the page says how to choose Fahrenheit, and the three diagrams are drawn
  again. Its helper's runs: 53 `--check` scripts, site_documents 105, report_assets 87 and 13 pywidget suites pass. Owed: the
  page's pictures.
- The review's findings so far (Odalys, read at 4363c2cef6 and 41ad856cc6; "not yet" until 1 and 2 are fixed). 1 to 6 are with
  slice D's helper, 7 with the Swift join:
  1. ordering by a field that mixes true/false and words raises, and the widget draws nothing (_rows.py:335);
  2. far dates such as "9999-12-31" raise (_rows.py:168, pywidget_ui/__init__.py:2642 and 2656);
  3. and 6. "shuffled" with a test on now shuffles again at every change: 1.68 s of a run's 2.0 s with 1,440 rows;
  4. Days, run at 11:30 PM before the 23-hour day, moves "today" a day late for the last 31 minutes of its 24 hours;
  5. a List of more than 2,047 rows draws its last rows with no tap, even when a test leaves only two (blocks/list.py);
  7. "changes at midnight" is untrue for a new one each day with a test on now.
- Group 3 (plan tasks 13, 7, 8) is not started: all three edit Swift files the join holds (BuilderCanvasModel,
  BuilderLayerRow, BuilderAddConnect), and would put off the Xcode run and the review of groups 1 and 2. They go on the board.
- The review of the whole change: Odalys, started 2:15 PM ET on what is committed, the rest as it is joined.
- `written` was numbered 49 and `which` 46; main's minor is 45, so both become 46. Other branches (T-12340, T-12342, T-12343,
  T-12346) use 46 or 47 for their own: whichever lands second takes the next number and makes the goldens again.
- The last join is in two halves with no file in common: the Python and the documents' limit row by D's helper (its patch,
  community.py, goldens, catalog.json, AIEditBuilder.swift's words and its test); the Swift, the UI tests, the pictures and
  the Xcode run by one new helper (Idris). Started 2:05 PM ET.
- Asked of D (2:02 PM ET): `import bisect` in _rows.py fails test_bound_screens_t6731's LaneScan; goldens and the exported
  catalog again after ready.py is still.
- Three tests under tests/bridge fail on Python 3.15 and pass on 3.13, A says; which three, and whether main has them
  too, is for the host-suite run to say.

## Second session, December 24 from 3:45 PM ET (branch personal/a)

- The first session's 34 commits (refs/archive/<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a/20261224-144511-40444) are replayed onto main at 52468c60b9. The
  replay clashed in BuilderAddConnect.swift, AIEditBuilder.swift, edit-with-ai-reads.md and builder-connect.svg: the Weather
  colours line keeps main's words ("in a city you pick"), a 3D model's rule keeps main's "here or copied into another
  output's design", and the drawing is made again. Eleven Python suites pass on that tip.
- Pernille: the review's findings 1 to 6, the fixed-clock table, the wider Python suites.
- Idris: finding 7, the first Xcode run, the UI tests, the pictures in light and dark.
- Odalys: a first reading of the whole change; the review record comes after the last app commit.
- Next: Maren puts the pictures on the page; then the review record, the land check, and the tick.
- Not in this task, each on its own line: a table or pictures as a List (T-12820), the next value on Duplicate (T-12822),
  settings' names (T-12824).

## Third session, December 24, Python (Pernille)

- Finding 5, the exact rule for a test's words, the same in _rows.py and BuilderListWhich.swift, pinned by the shared table
  tests/bridge/fixtures/builder_blocks/list_which.json:
  1. The words are a weekday or a month only when they are its whole English name, trimmed, in any case, with no full stop
     ("Thursday", "march"). The app's picker writes the whole name.
  2. Then a row counts by its name, in any case, a full stop at its end or not: a weekday's by the names listed in
     _WEEKDAYS (English and 16 other languages, short or whole), a month's in English only (its first three letters, its
     first four, or whole). It also counts by its number (text too: 1 to 7, 1 to 12), and for a weekday only, by a date
     that falls on one. A row that is no weekday or month passes "is not" and nothing else.
  3. Any other words ("Mar", "Thu", "MA", "jeudi") are compared as words: "Mar" matches "Mar", never 3, 2 or "March".
- Findings 1, 2 and 4 are mended (25d928ba94, 3c6b898b2f, 5ac98d54b3): the reviewer's scripts agree, but for the one that
  counts updates (finding 2). It names its source "src", where only a row bound under its own name is narrowed; the
  mended way is tested by UnshownTest in test_ready_time.py.
- Finding 3 is a limit, not mended whole: a widget that shows minutes or a sky plans many updates, and drawing stops after
  0.8 s, so on a slow phone midnight may need a later run. The document must not say that nothing has to run at midnight.
- Finding 6 is mended in 25d928ba94: a day with a hole in its hours keeps the low and high of those it has.
- Finding 7 is mended in 45a2641e7e: a List in a plain List plans updates only for the outer rows its largest size shows.
  An outer List that picks its own rows, a Board or an Animation still counts all of its rows, since any may be shown.
- Finding 8 needs no change: the longest answer, a year or 366 days, is about 50 KB of the 64 KB the app's Test may
  save. test_ready_time.py now holds it under the limit on the worst days.
- Fixed clocks: added the days' range at both clock changes and the rain left on the 23-hour and 25-hour days.

## Fourth session, December 24 from 6:15 PM ET (branch personal/a)

- All earlier work is one commit, 6f2b54896e, replayed on main 0b111d7f6e with no clash (its steps' own commits are on
  refs parked/a/20261224-180021-37572).
- MacBook run J-20261224-1712: 219 unit tests, 2 red, both mended in 471625dcd5 (inside 6f2b54896e) and not run since. No UI
  test and no picture of this task has run yet.
- Idris: the unit classes again, the five UI test classes, the pictures. Pernille: the Python suites on this main, the
  fixed clocks. Odalys: the second reading (findings-2.md in the T-12794-odalys scratch folder). Maren: the page's words.
- Then: the reading's must-mends, the pictures on the page, the review record after the last app commit, the land check, and
  this note removed in the last commit.

## State at 9:05 PM ET, December 24 (Operator; replaces the "Then" list above)

- Done: all the code, joined with main's charts (the two settings are minor 47); the Python suites (landcheck at 6bfb4e9f36:
  31 suites, 6,104 tests, no failure); four readings by Odalys; the review record for the app code at d97b8d8365
  (ops/reviews/25cbd1b72bee….md, commit 9932fcb7d5). **Any later change to app code needs that record made again.**
- The unit tests passed on the MacBook on the tree before the join: 278 tests, no failure (J-20261224-1831-land-chk-a5ab71-2-2787ec).
- Owed, in this order: 1. the unit classes on the joined tree (asked for three
  times, never started); 2. the five UI test classes,
  with the seen test of each new row; 3. the pictures, light and dark, into documents/app/builder-ready-made-data-seen/, then
  on the page (its "Pictures" and "What is not done" sections); 4. landcheck, this note removed, the finishing commit.
- Why it stopped: the Mac mini's Simulator run waited 4,169 s and gave up at 8:14 PM with its CPU 0% idle; no test ran.
- The same evening: the unit classes asked three times for a place on the MacBook and got none (exit 75); the four seen
  tests of the new rows were third in the Mac mini's Simulator queue when they were stopped at 9:04 PM. On the joined
  code, 59 shared-logic tests and 26 of BuilderListWhichTests passed in small Mac programs, not in the app; that class's
  last two tests need the app. The UI test files were last compiled before the join.
- The filters for the unit classes: `python3 tools/lane_landcheck.py --classes`. The new or changed ones are the files under
  pywidget/ios/Tests and UITests in `git diff --name-only main...HEAD`. Start with BuilderListWhichSeenUITests for pictures.
- To look at in the pictures: "Show when" lists the raw name `thismonth` (Maren); the names of settings are on T-12824.
- On the board from this task: T-12862, T-12863, T-12864, T-12868. None holds up the merge.
- Closing landcheck, 9:05 to 9:53 PM ET, on 831c0130 (this branch on main 5bcd8a6d4c): owned ok, rebase clean, then "red" only because it ran
  out of time after waiting for the MacBook and for a slot here; no suite finished, none failed. The MacBook job
  J-20261224-2105-host-<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-831c0130-h-48b70b kept its place and may still give the Python result. Run landcheck again.

## State at 7:50 AM ET, December 25 (Idris; replaces the "Owed" list above)

- The code is on main (through ee26733d23).
- The unit classes are green on the landed code: J-20261225-0621-land-chk-a5ab71-2-58d6e7 at d9a084fa84, the whole unit target,
  6,167 run, 0 failed, 7 skipped, all 124 tests of the task's eleven classes passed. Of the task's 71 files under pywidget/, only
  a Python test fixture differs between that tree and this branch at 52201f2b3e. Main has since changed four of the app files
  (BuilderCanvasModel, BuilderLayerRow, ProjectsView, the strings) with other tasks.
- The UI tests and the pictures: see the next section.

## State at 10:20 AM ET, December 25 (Idris; what is owed now)

- **Green:** the connect sheet's three classes, 5 run, 0 failed (J-20261225-0817-xc-test-2 at 1869be7717, 8:56 AM). Done; don't
  run them again.
- **Red:** the picture job, 17 tests, 1 passed, 16 failed, each twice (J-20261225-0817-xc-test at 1869be7717, 9:28 AM).
  - The 13 of BuilderListWhichSeenUITests: the test was wrong. A project's card opens its page since T-10079 and the
    Builder opens on Setup since T-10080. `open` now goes that way. No test in it has got past `open` yet, so later steps
    may have faults of their own.
  - Mended after Odalys's reading (10:20 AM, type-checked, not run): at the largest text `open` scrolls down to the project's
    card and the widget's row, and leaves the drawing folded to one line, as the app opens it, so the settings have the
    room; its first picture is `which-three-tests-layers-largest`. `reach` drags the scroll view that holds builder.layers (the
    tool row's came first in a tree from J-20261224-0255-xc-test). The Written menu's choice is found by "Weekday: ", and
    the menu's button must say Thursday after the pick: before, a menu that only closed was enough.
  - 3 of BuilderValueNoDataSeenUITests: the app didn't answer at line 51, as the new widget opened in the Builder. Likely cause, not
    proven: files read on the main thread, mended on main in dfcd48ca48 (T-12836), which the tested commit didn't have.
- **No picture came back**, not even the passed test's four: the runner returns at most 120 attachment files
  (tools/macbook-runner/runner.py, ATTACH_MAX_FILES), and the red tests' debug texts filled them.
- **Tried, not run:** three of the red tests on main 9782882b1d with the test mend (the copy is
  "/Volumes/SANDISK SSD/company-scratch/T-12794-idris/try"). The MacBook's queue gave no place in 1,195 s (exit 75, 10:00 AM);
  the second ask was stopped at about 10:10 AM with ten ahead of it.
- **Queued:** the same 17 tests as four small jobs with a result bundle, "the ready-made data pictures, 1 of 4" to "4 of 4"
  (ops/lane-outbox/). They are made on main when this branch lands, so with the freeze mend and the test mends.
- **The iPhone 17e is still owed.** The four jobs' pictures come from an iPhone 18 Pro on iOS 27.2: every Simulator the runner
  lists is one (runner/checkin.json, "simulators_own", 10:13 AM, version 67). A job's `device` field doesn't help: the runner makes
  no device for a job, and runs one that names a 17e on the 18 Pro as "closest" (runner.py, device_match). The Mac mini
  has a 17e, so the board line's look needs a run there (`XC_LOCAL=here XC_TASK=T-12794 tools/xc.sh ...`; it can still be sent to the
  MacBook, tools/xc_route.py's head says when, so read in its log where it ran), best after the four are green.
- **Expect lost pictures if two tests or more fail in one job.** The red run left 953 files for its 16 red tests, about 60 a
  test (each is tried twice), and the runner sends the first 120 by file name, which is random. One red test leaves room for
  the pictures; two lose some, four more than half. Not split further: a job took about 15 minutes to build and start before its
  first test (J-20261225-0817-xc-test-2). Run again only the tests whose pictures are missing.
- **Next:** read the four jobs. A job made by tools/jobs.py leaves its pictures in
  ops/runs/macbook-jobs/<job>/attachments/, and tools/xcresult_shots.py reads that
  folder only when it holds a macbook-job.json: copy it to a scratch folder and add one holding `{}` there, then
  `python3 tools/xcresult_shots.py <the copy> <folder> --match t12794-`. Look at every picture, the good ones into
  documents/app/builder-ready-made-data-seen/, then the page, then the finishing commit (this note removed).
- A change to app code needs a new review record. None was made on December 25: only the test file changed.
- T-13101 is the raw field names in the menus (`thismonth`), read in the code and not seen.

## State at 2:25 PM ET, December 25 (Idris; the tests walked by reading while the four jobs wait)

- **The four jobs still wait:** J-20261225-1311-xc-test, -2, -3 and -4, at 011d1460. They don't have the test mends below, so a
  red one may be a fault already mended here. No other run was asked for.
- **Every step of both classes was read against the app on this branch.** Mended, in the test files only (4c9b736e13; type-checked clean at 302bbc3f21, 2:51 PM), never run:
  - `says` (BuilderListWhichSeenUITests) passed "3 of 6" as "2 of 6", because the time, 2:05 PM, has a 2. It reads "2 of 6" now.
    A green of the queued jobs doesn't prove the On now count, so read it in the picture `which-on-now-open`.
  - Both `reach` helpers start a drag up above the home indicator (`listFloor`).
  - `reach` in BuilderValueNoDataSeenUITests drags the scroll view that holds builder.layers, not the first on the screen.
  - The four rows' drags start under the Add panel's tabs, not at 0.8 of the screen, which can be beside the popover.
- **All 15 seeds compile** on the Mac's Python, read out of BuilderListWhichSeed.swift, and each ready-made one reads only names
  its row gives (/Volumes/SANDISK SSD/company-scratch/T-12794-idris/seeds.py). That is the compiler, not the app.
- **No row these tests need is in the files T-12929 and T-12930 are changing** (BuilderStylePanel, BuilderShapeSection,
  BuilderThemePanel), as they stood at 2 PM. The List's rows and Written are in the layer's own settings. BuilderLayerRow changes
  too (T-12930's color rows, read at 2:24 PM, not committed yet): they add rows under Color and Corners, and move none of these.
- The page lists the 90 pictures by name, each with what it is meant to show, and claims none of them seen.

## Faults seen in the first job's pictures, 3:36 PM ET, December 25 (Maren)

J-20261225-1311-xc-test at 011d1460: 6 tests of 6 passed, 34 pictures (17 screens, light and dark), iPhone 18 Pro Simulator on
iOS 27.2. All 34 opened. **8 good** (`3-choose-data`, `5-connect-now`, `5-connect-days`, `ready-sun-widget`), in
documents/app/builder-ready-made-data-seen/ at 600 wide. **26 not put forward.** Every fault is in both light and dark, unless its line says so. No app
code was changed by this look; "Which faults are mended", under the list, has what came after. Names are without `t12794-` and `-light`/`-dark`. Worst first.

In the app:

1. **The refresh button hides the widget's own content.** `ready-now-widget`: the time reads "2:0", a disc, "M".
   `ready-week-widget`: Thursday's low and high are hidden. `ready-weather-widget`: "New York" is hidden in the middle.
   `ready-days-widget`: the 6th is gone. Every widget the Builder makes starts with this button, top right
   (BuilderCanvasLayout.swift); the layers under it are the test's (BuilderListWhichSeed.swift), so a person meets this with
   any layer that reaches that corner.
2. **The wrong day is marked as today.** `ready-days-widget` marks the 25th. The sample marks the 24th (`_sample_days`,
   ready_time.py) and the test holds the clock on the 24th. The run was on the 25th. Cause not found: either the Builder
   used the phone's real day here, or the mark is one cell late. Find out which first; the second would be wrong for everyone.
3. **A new layer lands on top of the first text.** `1-value-no-data`, `4-value-now` and all four `6-added-*`: the new Value
   and the starter text (the project's name) are drawn over each other in the middle, and neither can be read.
4. **Samples look real.** `6-added-sun_moon` says "Sunset 4:33 PM" and `6-added-weather_numbers` says "6°, partly cloudy"
   with "Data from MET Norway", though no place is set and nothing was asked of MET Norway. `4-value-now` and `6-added-now` say 2:05 PM
   when the phone's clock says 2:52 to 2:58. Nothing in sight says "sample" or asks for a place.
5. **Raw data names** (T-13101, now seen, and in more places than its menus). At the top of the settings: "From days_range"
   (`6-added-days`), "From sun_words" (`6-added-sun_moon`), "From forecast_summary" (`6-added-weather_numbers`). In the list of
   layers: those, "From forecast_place" (`ready-weather-widget`) and "From lowtext" (`ready-week-widget`). "From now" and "From
   day" are the same fault, and "From now" reads as "starting now".
6. **Choose data is far down.** `1-value-no-data` says "No data yet" and offers no way to get any on that screen;
   `2-value-settings` has scrolled past all the text styling and still hasn't reached the button.
7. **An uneven row of hours.** `ready-weather-widget`: the 3 PM temperature sits higher than the other five, likely because
   the cloud symbol over it is shorter than the rain and sun ones.
8. **Faint by eye, not measured:** Unit's grey example text (`1-value-no-data`, worse in dark), and the disc behind today
   in dark (`ready-days-widget`).

In the tests and their layouts:

9. `5-connect-sun_moon`: Sun and moon isn't in sight; the list ends at Calendar. The test likely took its row as
   reachable when only its edge showed.
10. `5-connect-weather_numbers`: Weather's description is cut in half at the panel's bottom edge.
11. `2-value-settings`: stops with "No data yet" cut in half and Choose data below the screen.
12. `ready-now-widget`: four rings with no names under them, so a person can't tell day from week. `ready-sun-widget`
    (kept as good): a thin crescent stands beside "Waning gibbous 99%". Both are the test's layout, not the app's.

### Which faults are mended, 4:05 PM ET, December 25 (Idris)

On personal/a5, in code only. The changed Swift files parse; none was type-checked, built or run when this was written, and no
new picture has been taken. The 34 pictures above are from before all of this.

- **2, the wrong day: mended, e4985630c1.** The Builder used the phone's real day; the mark is not a cell late. A design with a
  Board calls its data functions live, and they read the phone's clock (the 25th) while the test held the Builder's clock on
  the 24th. The number and the disc are in one cell: `test_a_months_board_marks_the_day_of_the_run_in_that_days_own_cell`
  (test_ready_time.py, passes) draws the sample with the 24th marked and a run on the 25th with the 25th marked. So it was
  right for every person and wrong only in the pictures. A held clock now draws the sample. The Swift test of that
  (BuilderBoardBlockTests) calls a new function, so it was never seen red.
- **3, a new layer on the starter text: mended, 55124b767d**, for a Text, a Value and the other small layers: it lands in the
  nearest free place, and one Undo takes it away. Rows, columns, shapes, pictures, Lists, charts and components keep today's
  place, and so does everything when there is no room. The design notes settle only the order in the list
  (builder-layout-2.md), which is kept. The credit "Data from MET Norway" isn't a layer, so a new one can still come near it.
- **4, samples look real: half mended, 43ae34611f.** "Saved sample", the Preview page's own words, stands beside the size's
  name while a layer shows a sample's value. The credit is kept. **The other half: built, 3b11b49302** (Maren's part 4,
  below): a layer that shows the sun or the weather says "No place yet." and leads to Setup.
- **9, 10, 11 and 12: mended, a11c4813c6.** The tests scroll until the whole row is in sight, the rings have their names under
  them, and the moon is a waning gibbous.
- **6, Choose data far down: built, 542df869d6.** It is the first thing under a Value's name.
- **7, the uneven row of hours: built, ad3a7ab0a5**, in the test's two layouts, "Hours" and "Days".
- **8, the faint grays: built, 73ccfcff9b.** Unit's words are drawn in `text.secondary`, and today's disc has a ring.
- 1 is T-12526's and T-12283's, and 5 is T-13101's.

6, 7, 8 and the other half of 4 (4:40 PM ET) only parse too: no type check, build, run or picture yet. What was found in
building them is at the end of this file.

**When job 2, 3 or 4 comes:** read it as under "State at 10:20 AM" (Next), look at each picture, put the good ones in the folder at
600 wide, and add its group to "Seen so far" on the page.

## Settled by Maren, 4:30 PM ET, December 25

Faults 6, 7, 8 and the open half of 4. All four are decided; nothing here is built. I read the code and the 34 pictures and
measured the grays with a script. Every place on a screen below is worked out from the code and those pictures, not seen, so each
one needs a new picture. Swift files are in `pywidget/ios/App/Builder/` unless a path is given.

### 6. A Value with no data: Choose data moves to the top of its settings

**Decision.** Move what is there. For a **Value with no data only**, the button "Choose data" is the first thing under the
layer's name, above Text style and Unit. A Value with data, and every other layer, keeps today's order (own options, then data:
an Investor, #503 c7792628734). This is the one exception, because a Value with nothing to show has nothing to style yet. Only
the Value has the gap: a List, Chart, Gauge, Board, Shape and Pattern say theirs beside their own data picker.

- **Change** `BuilderLayerRow.swift`, `BuilderRowSettings.body`: before `if !own.isEmpty`, draw
  `BuilderValueConnect(model: model, id: id)` when the layer is unfed (`BuilderValueStart.unfed`, the test `valueSection` uses).
- **Change** `BuilderPalette.swift`, `valueSection`: take out `if unfed { BuilderValueConnect(...) }`. The "Shows" picker and
  "Connect another data file…" stay where they are.
- **Words:** none new. Button "Choose data" with its plus. The sentence `No data yet, so it shows “--”.` is already in the
  layer's name row just above, so `BuilderValueConnect` (`BuilderAddConnect.swift`) draws its own copy only when
  `typeSize.isAccessibilitySize`, where the name row cuts it to one line.
- **VoiceOver:** the name row, with that sentence, then "Choose data, button. Offers ready-made data, or your own." Unchanged.
  After a pick the button goes and today's "connected" announcement stays.
- **Largest text:** sentence, then button, each wrapping, no line limit.
- **iPhone SE:** by the picture's measures the button would end near 535 pt of the SE's 667, so in sight without scrolling.
- **Test:** `UITests/BuilderValueNoDataSeenUITests.swift`, lines 103 to 112, looks for `builder.value.connect.none` whole. At the
  ordinary size look for the sentence in the name row instead, and check that the button is in sight **without** `reach`.

### 4. Sun and weather with no place: say so, and lead to the place

**Decision.** The control exists: the row **"Choose a Place"** on the **Setup** tab (`App/Pages/SettingsPage.swift`). But a
Builder widget has that row only after someone adds a Place setting, so the button adds it. It stands in the same first slot
as 6 (never both: this layer has data).

- **Words:** `No place yet. Your widget needs one to show this.` (footnote, `text.secondary`). Button: `Add a place`, the words
  the widget itself draws. Both go in `Localizable.xcstrings`.
- **Not "to see yours".** The Layers stage draws the sample even after a place is set, so that would be untrue there.
  "Saved sample" stays too, for the same reason. The person's own values show in the picture on Setup.
- **Who gets it:** a layer that itself reads one of these (`BuilderLayerData.binds` and `sources`, `BuilderLayerDataFiles.swift`):
  - `sun_moon`: `sun_words`, `sunrise`, `sunset`, `first_light`, `last_light`, `sun_highest`, `day_length`, `day_hours`,
    `sun_part`, `sun_up`, `sun_zone`. **Not** the moon's five (`moon_name`, `moon_part`, `moon_lit`, `next_full`, `next_new`):
    they need no place.
  - `weather_numbers` and `weather_colours`: every value but `forecast_credit`.
- **When it goes:** the widget has a setting with the key `place` and `model.savedSettings()["place"]` holds a `lat` and a `lon`.
  It comes back if the place or the setting is removed.
- **What the button does:** no setting with the key `place`: add one, then open Setup. One is there, `model.settingsFull` is
  true, or a data value is already called `place`: only open Setup.
- **The trap: set the key by hand.** The Python reads only the key `place`, but `BuilderSettingsFields.newKey` makes a key from
  the label: a setting named "Home" becomes `home`, one added again after removal can become `place_2`, and both feed nothing.
  So: `var f = BuilderSettingsFields.newField(.place, taken: [])`, then `f.key = "place"`, then
  `await model.setSettingsFields(model.settingsFields + [f])`, which is one Undo.
- **Files:** a small view, `BuilderPlaceAsk`, beside `BuilderValueConnect` in `BuilderAddConnect.swift` and drawn like it; drawn
  from `BuilderRowSettings.body`. To reach Setup, add an environment value beside `builderOpenInEditor`
  (`BuilderLayerDataFiles.swift`), set in `BuilderScreen.swift` in both places that one is set, calling
  `chooseKeepingTyping(.setup)`. Where it is nil (a test's bare canvas), draw the sentence without the button.
- **VoiceOver:** the sentence, then "Add a place, button. Opens Setup, where you choose it." (the hint is new, same file).
- **Largest text and iPhone SE:** as in 6: both wrap. The sentence adds about 20 pt, so the button would end near 560 of 667.
- **Test:** a Value on `sun_moon.sunset` shows it; on `moon_name` it doesn't; after the button there is one setting with the key
  `place`; with a saved place it is gone; one Undo takes the setting away.

### 7. The 3 PM temperature: the layout's fault, not the renderer's

**Decision.** The renderer is right: each column starts at the top, and the symbol in it is as tall as its own drawing. A cloud
is shorter than a cloud with rain, so the number under it rises. The layout must give the symbols one size. `width` and `height`
on a Symbol are a frame round it (`TreeView.swift`, "frame"): it stays centred and isn't stretched.

- **Change** `BuilderListWhichSeed.swift`, `ready_weather`, List "Hours", the symbol's look:
  `"look":{"font":"caption","width":20,"height":16}`.
- **Change** `ready_week`, List "Days", the same line: `"look":{"font":"caption","width":20}`. Its picture has the same fault
  sideways: "Partly cloudy" starts about 2 pt right of "Light rain".
- These are the test's layouts. The app ships none with these Lists, so nothing in the app or the renderer changes. Anyone who
  builds one sets the same two numbers under the Symbol's size.
- **Largest text:** the frame doesn't grow, and the symbol isn't cut but can come nearer its neighbours. Look at that picture.
- **VoiceOver:** no change. **iPhone SE:** no change to the Builder's screen.

### 8. The two faint grays, measured

Measured from the pictures by `/Volumes/SANDISK SSD/company-scratch/T-12794-maren/contrast.py`. Text needs 4.5, a shape that
carries meaning needs 3.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 8. The two faint grays, measured, scrolls sideways" data-n="4" style="--tw:677px" markdown="1">

| What | Light | Dark | Passes |
|---|---|---|---|
| Unit's example text | 1.72 (#C5C5C7 on #FFFFFF) | 2.23 (#464649 on #000000) | no |
| The label "Unit", beside it | 7.00 | 8.02 | yes |
| Today's disc on the card | 1.20 (#E4EBF8 on #FFFFFF) | 1.22 (#2A2A2A on #191919) | no |
| Today's number on the disc | 14.37 | 12.60 | yes |

</div>


**Unit's example text changes**, though the gray is iOS's own: "Up to 8 letters, after the value" is the only place the limit
is said, so it is a rule and not an example.

- **Change** `BuilderLayerRow.swift`, `BuilderUnitField.field`: `TextField(BuilderRowWords.unit, text: $text,
  prompt: Text(BuilderRowWords.unitHint).foregroundStyle(theme.color(.textSecondary)))`. Token `text.secondary`: 7.00 light,
  9.57 dark on the field. The words stay.
- Other fields whose gray text is only an example keep iOS's own. I didn't go through all of them.
- **VoiceOver:** still "Unit, text field"; listen that the limit is still read. **Largest text and iPhone SE:** a one-line field
  can cut the end of the words, as today; the colour changes nothing there.

**Today's disc gets a ring.** Filling it with `accent` would leave the number at 2.3 to 2.4, so keep the fill and add a line.

- **Change** `BuilderListWhichSeed.swift`, `ready_days`, the circle's set:
  `{"kind":"circle","fill":{"role":"accent.soft"},"stroke":{"role":"accent"},"line_width":1.5}`.
- Token `accent`: 7.38 light and 6.40 dark on the card, worked out from the theme's colours. A thin line draws a little fainter,
  so run the script on the new picture. The number's contrast doesn't change.
- **VoiceOver:** no change; the ring is only for the eye. **Largest text and iPhone SE:** the ring keeps the disc's size.

**Still owed:** a picture, light and dark, of 6, 4, "Hours", "Days", the Unit field and today's disc, with 6 and 4 also at the
largest text and on an iPhone SE.

### Built, 4:40 PM ET, December 25 (Idris): where the code differs from the notes above

6 is 542df869d6, 7 is ad3a7ab0a5, 8 is 73ccfcff9b and 4 is 3b11b49302. 7 and 8 are as written. In 6 and 4:

- **4, who gets the button.** `BuilderLayerData.binds` also counts the layers inside a layer, so every Row or Column round a
  sunset, and the whole widget, would have asked. The code asks `BuilderBlock.dataNames`, which reads the layer alone. It also
  finds a layer that is only shown while a value says so ("shown while the sun is up"), which `binds` leaves out. The rule is
  `BuilderPlaceNeed` in BuilderAddConnect.swift.
- **4, if the setting can't be added** (the design takes no change just then), the button stays on Layers, where the reason is
  shown, and doesn't open Setup. VoiceOver says "Place added to Setup" when it is added.
- **4, a corner left as written.** A Text setting the person named "Place" also has the key `place`. The button then only opens
  Setup, where there is no place to choose. Maren's words for it are in `ops/plans/part15-words.md`, section 12.
- **6, at the larger ordinary text sizes** (below the accessibility ones) the name row can also cut "No data yet, so it shows
  “--”.", by my count of its letters on an iPhone SE. Look at one picture there before changing the rule.
- **Tests:** `BuilderValueStartTests` has four new ones for the rule, the key, the saved place, one Undo and a full widget.
  `BuilderValueNoDataSeenUITests` checks Choose data and Add a place in sight with nothing scrolled, taps Add a place, and keeps
  the new pictures `7-place-sun_moon` and `7-place-weather_numbers`. None has run, so none was seen red.

## Faults seen in jobs 2 and 4, 4:22 PM ET, December 25 (Maren, the picture reader)

J-20261225-1311-xc-test-2 (4 tests of 4 passed, 18 pictures) and -4 (3 of 3, 12 pictures), both at 011d1460, before every mend
above. Originals: `/Volumes/SANDISK SSD/company-scratch/T-12794-pictures/out2` and `out4`. File names below leave out `t12794-`.
Job 3 (-3), with its 4 tests and 26 pictures, has a section of its own at the end.

**Good, 9 of 30.** Job 2, 8 of 18: `which-no-list-settings`, `written-settings`, `written-menu` and `written-weekday`, light and
dark. Job 4, 1 of 12: `written-menu-largest`. The four light ones and the last are on the page. They still show 5 ("From day")
and 8 (Unit's hint).

**Fault 1 again, 10 pictures:** the refresh button covers the top of 2:20 PM (`which-one-test-widget`, `-closed`, `-open`, `-with`)
and of "Dec 24" (`written-nine-forms`). Nothing else in them is wrong but 5, 19 and 20. Every count and date in the 30 is right.

**New faults.** Swift files are in `pywidget/ios/App/Builder/`. The causes named are read from the code, not tried.

At the largest text size:

13. **Written says the wrong thing.** `written-settings-largest`: the button says only "December" while Automatic is picked, so it
    reads as the choice Month. It should say all of "Automatic: December 24, 2026". The menu picker is in
    `BuilderWrittenPicker.swift`, lines 33 to 35. The worst of these, because it is untrue.
14. **The top bar is cut** (every `-largest`): the widget's name is "wi…", the size is "S…", and the sparkles stick out of their
    circle, under the lock.
15. **Words cut in the settings:** "The d…order" for "The data's own order" (`which-three-tests-4-largest`), "3 inside · Only…"
    (`which-three-tests-layers-largest`) and "3 inside ·…" (`which-three-tests-1-largest` to `-4-largest`).
16. **Little room for the settings:** the top bar, the folded drawing and the layer's name stay fixed and take about half the
    screen (`which-three-tests-1-largest` to `-4-largest`).
17. **The widget breaks words in the middle:** "Bos-ton" (all five `which-three-tests-…-largest`) and "Decem-ber 24, 2026"
    (`written-settings-largest`). With 8: Unit's hint also stays small at this size (both `written-` pictures).

Right to left:

18. **Arrows and a corner that don't turn round.** The back arrows, in the top bar and by the layer's name, and the arrows at the
    ends of rows point as in English (all five `-rtl`). `chevron.left` (`BuilderTopLine.swift` 108, `BuilderLayerRow.swift` 77)
    and `chevron.right` (`BuilderLayerRow.swift` 281 and 604) never mirror; `chevron.backward` and `chevron.forward` do. The
    refresh button's row says "Top right corner" while it is drawn at the top left (`which-three-tests-widget-rtl`): the words
    are fixed for `.topTrailing` in `BuilderMoves.swift` 333.

Everywhere, small:

19. **Menus out of line:** "Is after" starts further in than Field and With (`which-one-test-open`), and "Off" further in than its
    neighbours (`which-three-tests-3-rtl`, `-4-rtl`, `-4-largest`).
20. **"Remove This Test"** has capitals and "Add a test", beside it, doesn't (`which-one-test-open`).

Fault 5 again: "From to", "From leaves", and "trains" in Repeats under a heading that says "Trains".

In the test: `which-three-tests-2-rtl` shows the same screen as `-1-rtl`, without the third test, and `-4-rtl` the same as `-3-rtl`.
It looks like 9's cause, so a11c4813c6 may have mended it; a new picture must show that.

## Faults seen in job 3, 4:52 PM ET, December 25 (Maren)

J-20261225-1311-xc-test-3 (4 tests of 4 passed, 26 pictures), at 011d1460, before every mend above. Originals:
`/Volumes/SANDISK SSD/company-scratch/T-12794-pictures/out3`. That is all 90 pictures seen: 31 good, 18 of them on the page.

**Good, 14 of 26**, each in light and dark: `which-three-tests-widget`, `-1`, `-3` and `-4`, `which-on-now-widget`,
`which-daily-widget`, `which-shuffled-widget`. On the page, light: the first, `-1`, `-3`, on-now and shuffled. Every count, order
and time in the 26 agrees with the sample trains.

**Seen again, not new:** 1, the refresh button over the top of 12:30 PM (`which-order-widget`, `which-order-settings`, 4 pictures);
5, 19 and 20.

New (numbers follow on from 20):

21. **At the ordinary text size, the open layer's second line is cut:** "3 inside · A new one each d…" (`which-daily-settings`,
    `which-shuffled-settings`, 4 pictures). Cause: `BuilderLayerRow.swift` 341, `detail ? 1 : 2` lines. Today's mend frees only the
    largest sizes. Mend: 2 lines in the settings' head too.
22. **The total reads as part of the third rule** (`which-three-tests-3`, `-4`; small). "1 of 6 rows pass every test" stands right
    under "5 of 6 rows pass", in the same gray and size. Cause: `BuilderListWhich.swift` 1069, the same `count` as each rule's own at
    1067. Mend: `ThemeSpacing.step8` above the total.
23. **"Remove This Test" is pale in light:** 3.57 on white, under 4.5; 5.12 in dark (`which-on-now-open`; measured from the
    pictures). Cause: `BuilderListWhich.swift` 1143, `role: .destructive` takes iOS's own red. That is Apple's convention, so it
    may stay as it is; if it is mended, mend every destructive button the same way, not this one alone.

In the test (`BuilderListWhichSeenUITests.swift`), 4 pictures miss their mark:

- `which-three-tests-2` is the same screen as `-1`, without the third rule: 9's cause again, so a11c4813c6 may have mended it.
- `which-on-now-open` has the Field row cut in half under the layer's name: it scrolls a little too far.
- `which-three-tests-4` can't differ from `-3` while the daily row is already in sight at `-3` (lines 139 to 141). One of the two
  can go.

## State at 7:20 PM ET, December 25 (Idris; read this first)

The faults above that Maren wanted mended are mended in code, up to fe2cac60a4, and the picture tests with them, up to
913376a407. **No unit test and no screen test has run on any of it, and no new picture exists.**

- **Type check:** no errors at 913376a407 in the app's module, the bodies of the app files this branch changes, its changed unit
  tests and all 168 screen test files (ended 7:24 PM). The commits after it change no Swift.
- **Unit classes, 60 of them:** asked for on the MacBook from about 5:50 PM, four times, each wait ending in exit 75. That is a wait,
  not a red. To ask again and keep the place, within an hour of the last ask, run the same command from
  `/Volumes/SANDISK SSD/company-scratch/T-12794-idris/try` (its `tools/xc_run.sh`, `--local`, the filters in
  `../s10-classes.txt`). If app files have changed since 913376a407, move `try` to the new head first.
- **Pictures:** four small MacBook jobs, "the ready-made data pictures after the mends, 1 of 4" to "4 of 4", are made on main when this
  branch lands. Read their results in `ops/jobs` and `ops/runs` first, and queue no second run while they wait. They come from an
  iPhone 18 Pro. The iPhone 17e run is still owed: the Mac mini never came near the idle share its Simulator needs.
- **Look at first in the pictures:** `which-three-tests-1` to `-3` and `which-on-now-open` (does the open test fit from Field to its
  count?), `7-place-*` (new), the Unit field, `which-three-tests-*-rtl`, and the largest text.

**Added at 8:45 PM ET; this comes first where it differs from the lines above.**

- **On today's main:** the branch was replayed on f7575b58fd at 8:16 PM. `BuilderCanvasModel.draw` met main's Try (T-11475) in two
  commits; both sides are kept: during Try nothing is called live, and "Saved sample" is off (b3281e73c0), or the size's name would
  stand under "Back to 80".
- **Read, not run:** Pernille read the whole app change at 29230801ec, the replayed one at 32eeeaac75 and the last mend at
  b3281e73c0. Nothing must be mended; the record is 71ae7b20c7. Findings:
  `/Volumes/SANDISK SSD/company-scratch/T-12794-pernille/findings-final.md`.
- **Open and low:** Add a place follows only a data value named `place`, not `place_2` (`BuilderAddConnect.swift`, about line 374). A
  name inside a List or Board that matches a data name can bring up the place or the sample words. Three more from Pernille's
  reading on December 26 (`/Volumes/SANDISK SSD/company-scratch/T-12794-pernille/findings.md`): a component added with Add can land
  on other layers (`placeComponent` doesn't ask `offOthers`); the free place doesn't read a width, height, font size or turn set for
  one size only (`by_size`); and "Saved sample" can be said on a size whose own `by_size` name replaces the sample's (not a small
  mend: the names would have to be worked out for each size). Closed: "Saved sample" coming back at once when Try ends. Two more
  from her reading of the change on today's main (`findings-review-1226b.md`, same folder): Web data with a credit line is added as
  a column, so it gets no free place and can cover layers already there, as on main; and Web data can name a value `place`, and then
  Add a place opens Setup with nothing to choose (`BuilderAddConnect.swift`, line 391).
- **Python tests:** each group passed on 3.13 this evening. The Builder's and the app source groups passed again on the MacBook on
  the replayed branch; the runtime groups (widgets, bridge) were cut there by the clock, and this branch doesn't touch them.
- **Still owed by T-12794:** see START HERE below.
- **Compiles on today's main:** the type check of b3281e73c0 ended about 9 PM with 0 errors in the app's module, the 8 changed unit
  test files, all 171 screen test files and the changed app files.
- **START HERE (December 30, 4:40 PM ET). The work is finished but for one line of "Done when": not every screen has been seen on the
  iPhone 17e. The last four tests passed on an iPhone 18 Pro. No 17e job is queued for this task. Nothing in the app or tests changed.**
  - **Head tested:** 3ba086854ef on branch `T-12794-finish` (copy `/Volumes/SANDISK SSD/company-scratch/T-12794-idris/wt`), main at
    941fe8541e3 merged in. The finishing commit on top changes only documents and this file.
  - **Python, on that tree:** `test_ready_time`, `test_ready_forecast`, `test_ready_sun`, `test_list_which`, `test_value_written`:
    151 run, all passed.
  - **Screen tests, 4:18 to 4:24 PM:** job J-20261230-1606-land-chk-a5ab71-5-279c8f, 4 tests, 0 failures, "asked for iPhone 18 Pro; ran
    on iPhone 18 Pro, iOS 27.2": `testThreeTestsAndOnNow` and `testAValueWithNoData`, Light and Dark. The one iPhone 17e on the
    MacBook was taken. The 7:35 AM note's "next" job, and the two 17e job files of 3:46 PM, were deleted on the coordinator's word;
    the board note of 3:20 PM that says the four are asked again on main is out of date.
  - **"Done when", point by point.** Tests on fixed clocks at midnight and both clock changes: the Python files above hold them
    (by their names; I did not check row by row), and they pass. The merge's own `land:xc` run is still to come. "Seen: each on the
    iPhone 17e, light and dark": **not met.** Never on the 17e: three rules, the trains on their way now. On the 17e only on
    December 26, older code: a Value with no data and Choose data, and the widgets with ready-made data. Docs page: done.
  - **If the 17e line is wanted whole:** `testThreeTestsAndOnNow` of `BuilderListWhichSeenUITests` and `testAValueWithNoData` of
    `BuilderValueNoDataSeenUITests`, Light and Dark, on an iPhone 17e. Whether to tick the line without it is the coordinator's call.
  - **For Maren, the pictures to look at** (`/Volumes/SANDISK SSD/company-scratch/T-12794-idris/`, `17e-1230/LIST.md` and
    `18pro-1230/LIST.md`; the page shows 27). `written-settings` and `written-weekday` (17e): the font button is cut, "Theme (Serif
    in light, Ro…", and "Thursday" stands in the middle with Left chosen. `1-value-no-data` (18 Pro): the same cut button, and the
    line under the layer's name is cut. `which-one-test-*` and `written-nine-forms` (17e): the refresh button lies on a time and on
    "Dec 24" (known, T-12526). `which-three-tests-2`, `-3` and `which-on-now-open` (18 Pro): nothing I'd change. The page changed
    under your name today; read it once.
- **As it was on December 30, 7:35 AM ET. Eight of the ten tests have passed on the iPhone 17e, four of them this morning.**
  - **Passed on the MacBook, 6:50 to 7:02 AM, on ca35e3e0870 (main at 466005d4d36, two commits of notes on it):** job
    J-20261230-0617-land-chk-a5ab71-1-5639c3, 4 tests, 0 failures, "ran on iPhone 17e, iOS 27.2 (made for this job)": `testDatesDark`
    (93 s), `testDatesLight` (102 s), `testNoListAndOneTestDark` (169 s), `testNoListAndOneTestLight` (129 s). The four of December 29
    are on 3a4c1620114, older code.
  - **Their 18 pictures, for Maren:** `/Volumes/SANDISK SSD/company-scratch/T-12794-idris/17e-1230/` and `LIST.md` in it. I looked at each,
    light and dark. What they should show is there. One fault, known: the refresh button lies on the first row's time in the four
    `which-one-test-*`, and on "Dec 24" in `written-nine-forms` (T-12526). Two small things with no board line that I found, for Maren to
    judge: the font button is cut ("Theme (Serif in light, Ro…"), and "Thursday" stands in the middle with Left chosen.
  - **Next: read one MacBook job's result; ask for nothing by hand while it waits** (Operator, 7:38 AM ET). It is made on main when this
    branch lands, task T-12794, purpose "the ready-made data pictures on the iPhone 17e, the last tests": the two owed tests, and
    `testAValueWithNoDataLight` and `...Dark` for Choose data before a scroll, on an iPhone 17e with iOS 27.2, with the result bundle. It
    stands in the runner's line by itself, so no session has to wait for it. Look for it in `ops/jobs` and `ops/runs/macbook-jobs`. The
    asks made this morning for the two (`mb-three-1230*.log`) ended with exit 75; nothing of them is queued.
  - **If that job is dropped or its iPhone 17e can't be made:** ask with `tools/xc_run.sh` and the command below. Such an ask is read back
    only from the same whole tree (`same_check` in `tools/land_xc.py`), so ask and read from one copy with no commit in between.
  - **Then:** the pictures of those two into the same folder and list, whether `which-three-tests-3` repeats `-2`, Maren's page, the
    finishing commit.
  - **Choose data before a scroll: none of the ten tests shows it.** Only `BuilderValueNoDataSeenUITests/testAValueWithNoDataLight` and
    `...Dark` check it. They passed on the iPhone 17e on December 26 at b01336e0fe, not on today's code, and haven't been asked for since.
  - **The Mac mini wasn't used:** `only_when_down` in `ops/xc_gate.json` keeps a run the MacBook can take off it while the MacBook is up.
  - **Job J-20261229-2327-land-chk-a5ab71-1-167fe7 gave no result:** dropped as overdue at 12:26 AM.
- **As it was on December 30, 12:10 AM ET. Four of the ten tests have passed on the iPhone 17e, light and dark, and their 32 pictures are
  out, looked at and listed. Weather just added in "Rain" is good. The other six have not run on this code.**
  - **Passed on the MacBook, December 29, 11:17 AM to 11:40 PM, on 3a4c1620114:** job J-20261229-2256-land-chk-a5ab71-2-27433f, 4 tests, 0
    failures: `testOrderAndDailyDark` (151 s), `testOrderAndDailyLight` (145 s), `testTheFourRowsDark` (142 s), `testTheFourRowsLight`
    (158 s). It says "ran on iPhone 17e, iOS 27.2 (made for this job)". No code changed in this session.
  - **The mended scroll loops:** each of those tests took under 3 minutes of its 15 or 20. That is on the MacBook, which was less loaded; it
    doesn't measure the Mac mini.
  - **Pictures and list for Maren:** `/Volumes/SANDISK SSD/company-scratch/T-12794-idris/17e-1229/` and `LIST.md` in it. Weather just added
    is clear of the name, of the refresh button and of "Data from MET Norway", light and dark. Faults seen, all on the board already: the
    refresh button over the first time in `which-order-*` (T-12526), the Search field in light (T-14481), "Sky colours" (T-14488).
  - **Next, first: the four of job J-20261229-2327-land-chk-a5ab71-1-167fe7,** `testNoListAndOneTest...` and `testDates...`, Light and Dark. It
    was queued at 11:27 PM and had not started at 12:09 AM, with one job ahead of it. My ask ended there with exit 75; the job itself
    stays queued. Look for its result
    first; the same command reads it, or asks again:
    `tools/xc_run.sh T-12794 --local --exact-model --by Idris --out <log> -- -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e'
    -resultBundlePath "/Volumes/SANDISK SSD/company-scratch/T-12794-idris/mb-list-1229.xcresult"
    -only-testing:PyWidgetUITests/BuilderListWhichSeenUITests/testNoListAndOneTestLight` and the same for `testNoListAndOneTestDark`,
    `testDatesLight` and `testDatesDark`, in that order, then `test`.
  - **Then `testThreeTestsAndOnNowLight` and `...Dark`,** not asked for yet: the same command with another log and bundle name.
  - **Reading a wait:** the asker ends with exit 75 while the job still runs; the same command then reads the result. "failed twice:
    ProStoreTests/testBuyGrantsFinishesAndUnlocksProPremades" in the wait's line is the runner warming the new Simulator, not a test of
    this task: the job's own result has 4 tests and none failing.
  - **The Mac mini:** the build of 3a4c1620114 is whole since 11:24 PM (it took 57 minutes), in
    `~/Library/Developer/Xcode/CompanyDerivedData/ios-e64e855d/Build/Products`, for `test-without-building` from copy a2 while `pywidget/` is
    unchanged. No screen test was asked for there: its load was 35 to 195.
  - **The older job J-20261228-1743-xc-test** (iPhone 18 Pro, 0f53c1cb52, before the short name) passed, 2 tests. It doesn't stand for the 17e.
  - **After the six:** their pictures into the same folder and list, Maren's page, then the finishing commit.
- **As it was on December 28, 8:55 PM ET. The Weather screen test now has a widget with a short name, and a fault in the screen tests'
  own scroll loops is mended (63f927b27d). None of the ten tests has passed on this code yet. A new build comes first; none exists.**
  - **The test change, d35474f419, test code only:** `testTheFourRowsLight` and `testTheFourRowsDark` add Weather to a widget called
    "Rain", the usual case, and check that Weather is clear of the name and of the refresh button. The other three rows keep their long
    names. The check can miss an overlap of a few points (a small layer's element is grown to 44 points); it doesn't read the credit,
    which has no element, so look at that in the picture. `BuilderCanvasPlaceTests` holds both exactly. Pernille read it: cc73c31553.
  - **The first run, 7:56 to 8:23 PM, on a build of d35474f419 (6:55 PM), no result to keep.** Of four List tests, `testDatesDark` ran past
    its 15 minutes and failed on that; I stopped the run in `testDatesLight`, and the two NoListAndOneTest never started. The bundle
    `list-g1-1228.xcresult` can't be read, so there are no pictures. The Mac mini's load was 40 to 167. The run had waited an hour.
  - **The cause, a fault in the test code:** `for _ in 0..<30 where !inSight()` skips turns, it doesn't end the loop, so with the row in
    sight it still looked at the screen 30 times, several seconds each at that load. 63f927b27d leaves the loops with `break`, in the
    List tests and in `testTheFourRows...`. No app code changed. Pernille read it, nothing to mend: 2b9c4793c9. The Operator puts the
    same form in the other screen tests on the board; they aren't touched here.
  - **Measured or inferred:** measured in the run's log (`ops/runs/xcodebuild-20261228-195605.log`, in copy a): `testDatesDark` looked
    31 times at the Value's row from second 350 to 676, then 18 times at Written from second 706 to 987, with no drag in either and
    the same steps in every look. So about 600 of its seconds went to these two loops. Inferred, from the code: that both rows were
    in sight from the first look (one that wasn't would log more steps), and that the test fits in its 15 minutes without the
    repeats. No run has shown that yet. The high load made each look slow, so it had a part in it too.
  - **The build, the first step:** asked for at 8:24 PM, it waited its 30 minutes for the Xcode lock behind T-9960's run on the company
    phone and ended at 8:54 PM with exit 75; nothing was built. Ask again: `tools/xc_run.sh T-12794 -- -scheme PyWidget
    -destination 'platform=iOS Simulator,name=iPhone 17e' build-for-testing`. In copy a
    `~/Library/Developer/Xcode/CompanyDerivedData/ios-4b24763e/Build/Products` holds the build of d35474f419, whose tests are the slow ones:
    don't run on it. The first build there took 15 minutes once it had the lock.
  - **Then the tests, one light and dark pair to a run,** so a finished pair keeps its bundle if the next one is stopped.
  - **Owed, in this order:** the eight tests of `BuilderListWhichSeenUITests` (NoListAndOneTest, Dates, ThreeTestsAndOnNow and
    OrderAndDaily, each Light and Dark), then the two `BuilderValueNoDataSeenUITests/testTheFourRows...` for Weather's pictures; the
    pictures out of each bundle with `tools/xcresult_shots.py` into `/Volumes/SANDISK SSD/company-scratch/T-12794-idris/17e-1228b/`; a
    look at each, light and dark; Maren's page; then the finishing commit. The page also says plainly that under a name of three lines
    Weather still lies on the first text in Small (pictures in `17e-1228/`).
  - **The parked commits (`parked/a5/20261226-184245-67269`)** hold nothing main lacks: what differs is the older form of code that
    the Weather mend rewrote, and one test step replaced since.
- **As it was on December 28, 5:38 PM ET. The change and the Weather mend were both on main. The build for the iPhone 17e was whole in
  copy a3. Of its ten tests two had passed; eight had not run. The pictures don't show Weather clear of the first text: see below.**
  - **Why so late:** the Mac mini's one Xcode lock. `tools/xc_run.sh T-12794 -- -scheme PyWidget build-for-testing` was asked for on d1cd905784 at
    2:19, 2:49 and 3:20 PM. The first two waited their whole 30 minutes behind another copy's build (from 2:27 to about 3:34 PM) and
    ended with exit 75. The third got the lock at about 3:34 PM and compiled for 36 minutes at a load of 40 to 100, with no error so far;
    I stopped it at 4:11 PM, before it was done, for the 4:20 PM reply. It was still in the app's own target, with the test targets to
    come. The other copy's whole build took about 67 minutes.
  - **THE BUILD IS WHOLE since 5:12 PM** (asked at 4:12, exit 75 after 30 minutes behind another copy; asked again at 4:42, lock at 4:44,
    28 minutes, no error), of 1b895a08b9, whose `pywidget/` is d1cd905784's. Its products are in
    `~/Library/Developer/Xcode/CompanyDerivedData/ios-257d283b/Build/Products` with `PyWidget_iphonesimulator27.1-arm64.xctestrun`. From
    this copy, `tools/xc_run.sh T-12794 -- -scheme PyWidget ... test-without-building` finds them by itself. They are of that code only:
    if this branch takes in a newer main, the pictures are of the older app, or build again.
  - **The first run on them, ended 5:37 PM, 2 tests, 0 failures:** `testTheFourRowsDark` passed (483 seconds) and
    `testTheFourRowsLight` passed (718 seconds). Bundle: `/Volumes/SANDISK SSD/company-scratch/T-12794-idris/rows-1228.xcresult`.
  - **Its twenty pictures, 1170 by 2532, for Maren's page:** `/Volumes/SANDISK SSD/company-scratch/T-12794-idris/17e-1228/`
    (`5-connect-*`, `6-added-*` and `7-place-*`, light and dark). I looked at each one:
    - **Weather just added (`6-added-weather_numbers`, and `7-place-weather_numbers` after it), light and dark: still over the first
      text.** "6°, partly cloudy" takes two lines at the top left, and "cloudy" is drawn over "Data", the first of the three lines of the
      test widget's name, "Data weather_num-bers". It is clear of the refresh button, and "Data from MET Norway" is whole and readable.
      This is the "no room at all" case decided on December 27, and `testWeatherWithNoRoomKeepsOffItsCredit` holds it with this
      same name. The screen tests don't check for it. So no picture yet shows the mend with a short first text; only the unit test
      `testNewWeatherIsOffTheWordsAndItsCredit` (name "Rain") does. For such a picture the screen test needs a widget with a short
      name: a change of test code, a new build and a reader. The queued MacBook job uses the same long name, so expect the same there.
    - Now, Days, and Sun and Moon just added: under the name, clear of it and of the refresh button.
    - Add a place is in sight without a scroll for Sun and Moon and for Weather. N1's space over the first setting is there.
    - The Connect tab: the row in question is whole in every picture, Weather's two-line description too.
    - Not shown by these two tests: Choose data on a Value with no data yet, and which-three-tests-2 and -3.
  - **A MacBook job is queued, not made yet:** `ops/lane-outbox/a3-1798492355949005000-65381.json`, `testTheFourRowsLight` and
    `testTheFourRowsDark` with their result bundle. It is made on main when this branch lands. It gives pictures of the mended Weather
    from an iPhone 18 Pro. They don't stand for the iPhone 17e, which the task asks for.
  - **Ran, green, on d1cd905784, Python 3.13, 2:20 PM ET December 28:** `test_list_which` (41), `test_ready_time` (29),
    `test_ready_forecast` (41), `test_ready_sun` (21) and `test_value_written` (19): 151 tests, 0 failures.
  - **Read, not run:** since 18c28ad670 the two screen test files, `BuilderAddConnect.swift` and `BuilderListWhich.swift` have not
    changed. `BuilderCanvasModel.swift`, `BuilderLayerRow.swift` and `UITestLaunch.swift` have; I found no name in the first that the
    tests look for.
  - **Owed, in this order:** the eight tests of `BuilderListWhichSeenUITests` named below, in small groups with `test-without-building` and a
    `-resultBundlePath` in the scratch; the pictures out of each bundle with `tools/xcresult_shots.py`; a look at each, light and dark
    (N1's space; which-three-tests-3 not repeating -2); a decision on the Weather picture (keep it and say on the page what it shows,
    or give the test a short name); Maren's page; then the finishing commit. No app or test code changed on December 28.
- **As it was on December 27, 3:50 PM ET. The change is on main (2243c24295, 2:37 AM). Maren looked at its pictures and one fault had
  to be mended; the mend is in 2e78058f8d and 18c28ad670, both on `personal/a2`.**
  - **The fault (Maren's verdicts "(a)").** Weather just added to a new Small widget was drawn over the first text and over its own
    credit, "Data from MET Norway", which CC BY 4.0 asks for.
  - **The mend.** A new Value whose data is words is placed by the size its sample draws, not by a short number's. It may go to a side
    when the middle column has no room. Any layer the app places ends above the credit, with half a line to spare. A Value that stood
    there before Choose data is placed again in the same step (one Undo) when its new words would lie on a layer or on the credit; one
    that a person moved to a side stays where it is. It is measured in its own width and height when it has them; with no better spot it
    keeps its place; the shape or picture it stood in doesn't count as in its way, but words always do, touched before or not.
  - **No room at all, decided on purpose:** on a widget with a credit the layer goes where it covers the least of the other layers,
    not the credit (at the largest accessibility text sizes Small can't hold both, and it may touch it). Without a credit it goes to
    the middle, as before.
  - **Not covered:** a layer that already stood low before the weather was added isn't moved; components; the round Lock Screen size,
    whose circle cuts the credit wherever a layer is; a Value whose data is switched in its "Shows" menu; a layer a person drags.
  - **In the same commit:** N1, 12 points over the first thing in an open layer's settings (`BuilderLayerRow.swift`), and N3,
    which-three-tests-3 no longer repeats -2 (`BuilderListWhichSeenUITests`).
  - **Seen red without the mend:** MacBook job J-20261227-1202-land-chk-a5ab71-4-465fb8, the canvas tests on 6961422d0e's app: four weather tests of
    `BuilderCanvasPlaceTests` failed at the fault (a new Weather Value 134 points down in Small where the credit starts at 110, and on
    the first text; a Value fed later; no room; a Text added after the weather). The class's other 18 tests passed.
  - **Green with it, on the app code of 18c28ad670:** job J-20261227-1344-land-chk-a5ab71-2-59a11c (236a456ab3), 16 classes: 318 tests, 1 skipped
    (`BuilderTestRunTests/testTheKeyboardStaysAwayOnceATestRuns`), 2 failed. Both were faults of the tests: one compared the saved file
    by the order of its keys, one measured the widget before the weather had drawn. Corrected (4f5086659c, `T-12794-green`), and the
    whole class `BuilderCanvasPlaceTests` ran again: job J-20261227-1509-land-chk-a5ab71-3-041994, 27 tests, 0 failures. The no-room
    rule has its green test now. Python 3.13: `test_ready_forecast` (41 tests), `test_ready`, `test_ready_time` and `test_ready_sun` green.
  - **Which of the second mend's tests were seen red:** M3's and M4's, as they are in this branch, on the app before them (4b3b71be62; the
    copy that ran is fd8e23bdc3, branch `T-12794-red`), job J-20261227-1526-land-chk-a5ab71-4-03d516.
    `testAValueTouchingTheWordsGivenTheWeatherIsOffThem`: Weather lay on the words in Small, Medium and Large.
    `testAValueAloneGivenTheWeatherIsOffTheRefreshButton`: it lay on the refresh button in Small. **Not seen red:** the three tests of M1 and M2 (`testAValueWithItsOwnWidthGivenTheWeatherIsOffTheWords`,
    `testAValueGivenDataWithNoRoomStaysWhereItWas`, `testAValueInACircleStaysInItWhenItIsGivenData`). They want 2e78058f8d's
    app: commit d3b0c37185, branch `T-12794-red12`, has it with today's tests. It waited 20 minutes for the MacBook, got no turn by
    3:48 PM and never ran. All three are green on the mend.
  - **On the iPhone 17e:** none of the ten owed tests has run. Every ask on December 27 waited for the Mac mini's processor (0% idle at 2:50
    PM) and its one Xcode lock, and was stopped or turned away. Still owed, in this order:
    `BuilderValueNoDataSeenUITests/testTheFourRowsLight` and `testTheFourRowsDark`, then `BuilderListWhichSeenUITests`'
    `testNoListAndOneTestLight`, `...Dark`, `testDatesLight`, `...Dark`, `testThreeTestsAndOnNowLight`, `...Dark`,
    `testOrderAndDailyLight` and `...Dark`. They are also the first run of N1's space and N3's picture: check there that Choose data and
    Add a place are still in sight before a scroll. Run `xcodegen generate` in `pywidget/ios` first (a new file).
  - **The MacBook's four picture jobs on 2243c24295, iPhone 18 Pro, all passed:** J-20261227-0237-xc-test (6 tests), -2 (4), -3 (4) and
    -4 (3). They show the app before this mend.
  - **Clocks, for the finishing commit:** on d64fa7ce6f, Python 3.13, 10:32 AM ET December 27, `test_list_which`, `test_ready_time`,
    `test_ready_forecast`, `test_ready_sun` and `test_value_written`: 150 tests, all green. Midnight and both clock changes are held
    with a fixed clock for Now, Days, Weather, Sun and Moon, and each test a List can make on the time or the day. No gap found.
  - **Read:** Pernille read the mend three times on December 27. She found four Mediums, all mended here: a Value with a width of its own
    (M1), one in a circle (M2), one that already touched the words (M3), and one alone under the refresh button (M4). Her third reading:
    nothing must be mended before it lands. Her findings: `/Volumes/SANDISK SSD/company-scratch/T-12794-pernille/findings-credit-1227.md`.
  - **Low, open, none mended, each on the board:** L3 (finding a spot is slow in a crowded Large or extra large) on T-12438; L4 (the
    credit can arrive under a layer already there) on T-14046; L6 to L9 on T-14094. L6: a Value with a symbol or words beside it can jump when it is given a number, for one with no
    measured size is taken as 96 points wide (`fedOffOthers` in `BuilderCanvasModel.swift`; with no measured size, move it only for the
    credit). L7: a badge 14 points high or less doesn't hold a Value. L8, for Maren's eye: Weather in a 70-point circle in Small goes 22
    points left, to miss the refresh button. L9: a comment 147 characters long at `BuilderLayerStyle.swift` 397.
  - **The review record is made:** e640d1d451, a pass, for 18c28ad670. Any further change under `pywidget/` on this branch needs a new one.
  - **Owed:** the ten iPhone 17e tests named above, new pictures of Weather just added for Maren's page, then the finishing commit.
- **As it was on December 27, 2:30 AM ET. The branch was on main 5562527f12 and waited only to land.** No app file changed since the
  11:40 PM lines below, which still hold but for the main they name. The replay had no conflict, and the app patch is line for line
  the one Pernille read, so her record still counts.
  - **Unit classes, green on main d66f6f195a (f431d56c32):** job J-20261227-0159-land-chk-a5ab71-6-02059e on the MacBook, 73 classes
    (the listed ones, the wheel's four, and `BuilderSessionTests`, `BuilderHeldFolderTests`, `BuilderKeepTests` for main's T-13075,
    which changed how a save waits): 1,332 tests, 0 failures, the same 3 skipped.
  - **After that run** main renamed the app in every text (T-10504: PyWidget is now Amper) and mended the closing of a row (T-13739).
    No line this branch adds has the old name. On 5562527f12 only `a11y/test_name_case_in_copy.py` (19) and
    `builder/test_ready_time.py` (29) ran, both green; no Swift was compiled or run there.
  - **The landing check never ended green.** The first (main 2055d4f71b): the MacBook's 21 Python suites passed (4,147 tests), then the
    Mac mini's part ran out of its 15 minutes with widgets and bridge cut off. The second got no test slot in an hour and ran nothing.
    So bridge, installer, relay, runner, stdlib and widgets have no result on this join; the branch changes no Python code in them,
    and landing runs them.
  - **Owed after landing:** as in the 11:40 PM lines. The pictures taken before the rename may show the old name.
- **As it was on December 26, 11:40 PM ET. The change was joined with main c859f6a97d, its unit classes are green there, and its review
  record is made.** The last app commit is dcf2f2e292.
  - **Settled in this join.** Main's T-13058 (the theme wheel) had moved the drawing out of `BuilderCanvasModel.draw` into
    `picture(of:)`. That one gives the names of the saved samples it drew from now, and `draw` sets `sampleNames` from them.
    Nothing else was changed, and no mend was needed.
  - **Unit classes, green:** job J-20261226-2309-land-chk-a5ab71-2-563cbc on the MacBook at 364590c179, the 65 classes that
    `tools/lane_landcheck.py --classes` lists and the wheel's four (`BuilderSteerStoreTests`, `BuilderSteerPreviewTests`, `SteerTests`,
    `LayoutBackgroundTests`): 1,273 tests, 0 failures, 3 skipped (two in `BridgeTests`, and
    `BuilderTestRunTests/testTheKeyboardStaysAwayOnceATestRuns`). Log: `ops/runs/macbook-jobs/` in the main checkout, by that name.
  - **Ran at 9d15b170e1:** Type check: 0 errors in the app's module, the changed app and unit test files and all 177 screen test files. Python 3.13: the
    Builder's suite (2,122) and app_sources, privacy, dsl and the root tests (1,221), all green.
  - **Read:** Pernille read this join too and ran nothing; nothing must be mended before landing. Her notes:
    `/Volumes/SANDISK SSD/company-scratch/T-12794-pernille/findings-join-1226b.md`.
  - **The review record:** `ops/reviews/459cf405340b1ee8514ec6a387fdb9262fcfda2a7180ef308e2e451baeab98a6.md`, commit 364590c179. Any
    further change to the app, or a join that changes this patch, needs a new one.
  - **Owed:** the landing, the four MacBook picture jobs it makes (read their results first, and queue no second run while they
    wait), Maren's look at the pictures, and the two iPhone 17e tests named below.
  - **The join before this one, on main 320d7fc577 (b01336e0fe there, dcf2f2e292 here).** A new layer is placed by the sizes the
    widget had before it: an old widget of Large alone no longer counts Small and the Lock Screen. Two new tests in
    `BuilderCanvasPlaceTests`; `testAWidgetWithNoListOfSizesPlacesANewLayerInItsOwn` was not seen red without the mend. Its 63
    unit classes were green (1,107 tests, 0 failures, 3 skipped, job J-20261226-2000-land-chk-a5ab71-3-43ffcc).
  - **On the iPhone 17e (Mac mini, at b01336e0fe, before this join):** four screen tests passed, `testReadyMadeRowsLight` and `Dark` (`BuilderListWhichSeenUITests`)
    and `testAValueWithNoDataLight` and `Dark` (`BuilderValueNoDataSeenUITests`). I stopped the run at 9:45 PM for the time, so
    `testTheFourRowsDark` was cut off without a result and `testTheFourRowsLight` did not start: both owed. They need about 10
    minutes each on a busy Mac mini. No other screen test has run on the mends, and none at all on this join.
    Pictures: `/Volumes/SANDISK SSD/company-scratch/T-12794-idris/seen17e-full/`, 1170 by 2532, light and dark. What they show:
    the five ready-made widgets at Medium with their rows, a new Value that says "No data yet, so it shows “--”." in two lines,
    the Choose data sheet, and the Value once it has the time. The rows' words fit and Days marks the 24th, the sample's day.
    **Not mended: fault 1.** The refresh button still covers a widget's own content: the time in Now, the 6th in Days, "New York"
    in Weather, Thursday's temperatures in Week. Sun and Moon is clear of it.
  - **Low, new in her two readings, all open:**
    1. A layer added from a size that shows nothing yet can cover a List, a Python layer or pieces in a row that show only at
       another size (`BuilderLayerStyle.box`). Nothing is lost; the layer can be dragged.
    2. `BuilderCanvasModel.showRun` clears the "Saved sample" names even when a Button function's run from Code draws saved
       samples, so the words stay away until the next drawing.
    3. After a live run, the wheel's drag steps drawn from samples lack those words (`BuilderCanvasSteer.swift` 61). Nobody can
       reach it today: nothing in the app starts a drag of the wheel yet.
    4. Main's own: the arrow in `BuilderFollowRow.swift` 324 doesn't turn round from right to left.
- **As it was at 5:15 PM ET, on be49d6a4ca.** The 63 unit classes were green there (1,084 tests, 0 failures, 3 skipped, job
  J-20261226-1624-land-chk-a5ab71-3-00ef02 at e4d8e286fe).
  - **Settled in that join, and it holds.** T-12887 had rebuilt the row's head (`BuilderRowHead`). Its closed row stays as it is. The open layer's pinned head
    now shows two lines of facts at the usual text sizes (fault 21, seen in Maren's pictures), and one at the accessibility
    sizes, as main has it. We had shown the whole of it there (fault 15). But the pinned head never scrolls away, and a refresh's long
    function would take most of what little room the settings have (fault 16), while the closed row, one tap back, now says it whole.
    Main's test of that keeps its line and gains two for the usual size. In `BuilderTopLine.swift` both sides' notes are kept, and
    the line under the checkmark (T-13491) and our stop on the circles' growth are both there.
  - Its review record (`ops/reviews/29d74569…`) fits that patch only, not this one.
- **Open and low, from Pernille's reading of the join before this one, all still open** (`/Volumes/SANDISK SSD/company-scratch/T-12794-pernille/findings-join-1226.md`;
  none is mended but the comment in the first):
  1. **For Maren: part of fault 15 is back.** At the accessibility text sizes the open layer's second line is cut again ("3 inside ·
     Only…"), and so is "No data yet, so it shows “--”." over Choose data. VoiceOver says all of it and the closed row shows it whole.
     A mend for the second: draw those words over Choose data at those sizes.
  2. While a component is edited, Done's word is smaller than Cancel's from the second accessibility size: `BuilderTopLine.swift`, line
     75, stops the whole `trailing` slot, and `BuilderLinkedPanel.swift`, line 1087, puts a word there. Mend: put the stop on the
     sparkles and on `BuilderDoneButton`.
  3. **Look here first if "in sight before a scroll" fails in the picture jobs:** the line under the checkmark (T-13491) takes about 22 points
     from the settings from the first change on. `BuilderValueNoDataSeenUITests.swift`, lines 88 and 150, want Choose data and Add a
     place whole before any scroll, and were written before that line.
  4. Main's own: arrows that don't turn round from right to left, `BuilderWebDataForm.swift` 277, `BuilderLinkedPanel.swift` 1275,
     `BuilderStylePanel.swift` 1410, `BuilderThemePanel.swift` 402 and 553.
- **As it was at 1:32 PM ET, before the join. The unit classes were green:** job J-20261226-1200-land-chk-a5ab71-4-314909 at
  f4329bcce7, iPhone 18 Pro, all 63 classes of `tools/lane_landcheck.py --classes`: 1,077 tests, 0 failures, 3 skipped (two in `BridgeTests`, and
  `BuilderTestRunTests/testTheKeyboardStaysAwayOnceATestRuns`). Both tests that were red pass, and so does `BuilderWebDataFormTests`,
  which takes the one place joined by hand (`BuilderCanvasModel.insert`). The last commit that touches the app is 00e459b387; Pernille
  read it and nothing must be mended. Log: `ops/runs/macbook-jobs/J-20261226-1200-land-chk-a5ab71-4-314909/` in the main checkout.
  **Owed:** the review record on 00e459b387, the landing, the four MacBook picture jobs it makes, then the iPhone 17e pictures, light
  and dark. No screen test has run on the mends and no picture of them exists. The iPhone 17e was asked for once, at 1:33 PM: the Mac
  mini was 0% idle and its Simulator needs 40%, so nothing ran; the request was stopped before it became a MacBook job.
- **How the two red tests were mended.** Cause 1 was the app: in a widget with
  its own padding, the only layer reports the whole widget as its frame, so `BuilderLayout.box` took its words to be higher up than
  they draw, and a new layer landed on them. Cause 2 was the test: its helper asked `BuilderMoves.add` for a Value, which that
  refuses on purpose; it now adds one with its data name, as the app does. Mended with them: Add a place is left out while a
  component is edited, and a layer that fills the widget (a Python layer, a list) no longer hides the ones on it from the search.
  What follows is the red run of December 25 as it was:
- **The unit classes on December 25, red:** job J-20261225-2054-land-chk-a5ab71-2-288eb6 at b3281e73, iPhone 18 Pro,
  ended about 9:19 PM: 966 passed, 3 skipped, 2 failed. Its two failures:
  1. `BuilderCanvasPlaceTests/testLayersAddedOnLargeStayInsideAPaddedSmall`, lines 157 and 158: three Texts were placed at 4, -23 and
     27; the test wants two placed and the third in the middle (0). All three are inside the padded Small. The first stands 4 off the
     middle, not about 23, as if the starter words were seen higher up.
  2. `BuilderLayerStyleTests/testANewLayerIsPlacedOffTheLayersAlreadyThere`, line 213: `BuilderMoves.add` gave nil in the test's own
     `add` helper. The line doesn't say which of its calls.
  `BuilderPythonCodeTests/testAChangeThatDrawsTheSameIsReadAgain` (line 287) also failed once in that run and isn't among the two
  failing at its end. Log: `ops/runs/macbook-jobs/J-20261225-2054-land-chk-a5ab71-2-288eb6/` in the main checkout.
  A mend changes the app change, so it needs a new review record.
{% endraw %}

</div>
