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
{% endraw %}

</div>
