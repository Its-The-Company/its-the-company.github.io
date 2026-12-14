---
layout: "default"
title: "T-8657 handoff: Add widgets and apps from the Home Screen Designer (Idris)"
section: "documents"
description: "Working copy: /Volumes/SANDISK SSD/company-scratch/T-8657-idris/wt (tools/scratch.py worktree T-8657, worker idris). Spec: pywidget/docs/design/home-screen-designer.md step 7; ops/plans/gallery-and-designer-build.md\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8657-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-8657-handoff.md</code></span></div><h1>T-8657 handoff: Add widgets and apps from the Home Screen Designer (Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Working copy: `/Volumes/SANDISK SSD/company-scratch/T-8657-idris/wt` (tools/scratch.py worktree T-8657, worker idris).
Spec: pywidget/docs/design/home-screen-designer.md step 7; ops/plans/gallery-and-designer-build.md (T-8657 row and the
layout file's version rule); ops/board_notes/T-8657.md. Approved: #524 8:54 PM ET 12-13 (log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md 2026-12-13
8:54 PM); the Yours chip as a look: #524 8:58 PM ET (creative/approved.md item 11).

## Built (on main)

- The app box: `LayoutTile.box` (an app tile with `isBox`), written `"box":{}` in a cell or dock place; its step's
  tick by place, `progress.boxes`. `HomeScreenLayout.version` 2 (`boxVersion`); `fileVersion` writes a file with no
  box at version 1. The reader takes a box only at version 2 or later, an empty object.
- Add (`LayoutAddSheet.swift`, new): Widget or App; App puts a box in at once (the dock: a tap adds a box, no sheet);
  Widget opens a STAND-IN picker (premades with search, the Yours chip) until T-8777; the size step from the widget's
  own drawings (`LayoutAddSizes`, `LayoutWidgetLibrary.sizes`); Place selects the cell; "Place on page N".
- Get once with Undo: `GalleryDesignerGet` (GalleryGet.swift), the model's `placePremade`, `gotCard`, `undo()`.
  Undo removes the copy only while its folder's files and the inputs set on its Page (owned settings keys, not a
  run's history) are what Get left; the card ends when the designer leaves the screen or the app goes to the background.
- A box step's tick counts and is written only while a box is at its place (`liveBoxMarks`), so a layout whose boxes
  all have their apps is version 1 again.
- Readers: Steps words and ticks, Usage (guess and its row), editor words, debug layout (a box on page 2), presets
  (stay version 1). `+` in the top bar.

## Commits (on main since 12-14 8:01 AM ET, main at cec10ae368)

- On main: 4692be1f04 the build; 0e4c0b7067 and d0e6f965e6 review fixes (rounds 1, 2); 6103c0cc63 docs; c0b5142252
  round 3's Lows; bf20ee30a0 the canvas frames and the UI test fixes; a5e076f9d1, ef4497b1da, ab57d6c08a docs and
  handoff; 1dffcaa1f1 the review record (ops/reviews/76236c09a8cc...md, Pernille).

## Review

- Round 1 (Pernille, fresh agent, at 04aa14c88c): FAIL. M1 box tick kept version 2; M2 Undo could delete a copy used
  from another tab. Lows: unused catalog entry, dead code, row counts, large text rows, + on Usage/Steps, a comment,
  picker rebuilt per keystroke. All fixed in 18a2612bf3.
- Round 2 (fresh agent, at 18a2612bf3): FAIL. M: the fingerprint took the settings file's bytes, which the copy's own
  first run writes (history, the lock), so Undo kept untouched copies. Lows: Choose app offered Shortcut; box ticks lost
  through Undo and kept after Remove; the style sheet counted boxes as apps; this handoff uncommitted. Fixed in
  952a7784fc.
- Round 5 (fresh agent, at fef3a19bdf): PASS; the unit run at the guard's code answers round 4's Medium, its Lows fixed.
- Round 4 (fresh agent, at be4713ffda, the UI fixes): FAIL on the record only (M: the cited unit job predates the ID
  guard); code checked sound. Lows: this handoff lacked the passing UI run, the page overstated when a release store
  has its index, the page's test list. Fixed in the next commit; the unit run at the guard's code is below.
- Round 3 (fresh agent, at d7950d8cb6): PASS, three Lows (a comment, the test's stand-in App Group folder inside the
  store root, the page's sources and a pointer from the old Add text), fixed in the next commit.

## Test runs (MacBook runner, iPhone 18 Pro Simulator, iOS 27.2, via `tools/xc_run.sh T-8657 --local`)

- Unit, the layout and Get classes: J-20261213-2340-land-chk-a5ab71-4-003adc at fdce8507: 256 executed, 0 failures.
- UI, LayoutDesignerUITests: J-20261213-2237-land-chk-a5ab71-4-254023 (5 of 5 failed: Add didn't open on a tap);
  J-20261213-2333-land-chk-a5ab71-3-39d20b (the same, with the hierarchy: every canvas place's accessibility frame at
  the phone's top left, T-7488's `.offset`); fixed by `.position` in LayoutEditorView.place. Then
  J-20261214-0003-land-chk-a5ab71-3-0769a7: 4 of 5 pass; the Gallery one failed because a UI suite's store without
  PW_PROJECTS_INDEX gives a copy a `name:` ID no layout can hold (fixed in the test; the model now says so).
  Then J-20261214-0014-land-chk-a5ab71-3-586a21 at 5e4edcf2 (be4713ffda's code): 5 executed, 0 failures.
- The unit job above (…003adc, at fdce8507) predates be4713ffda's ID guard and its test. At 6c93dbc08b (all of
  the code): J-20261214-0035-land-chk-a5ab71-3-48a24a, 256 executed, 0 failures (the ID case is inside
  testAPlaceWithNoRoomRefusesBeforeAnythingIsGot, so the count is the same).
- The Mac mini refused the one `--here` try (12-13 ~10:40 PM ET, CPU 0% idle, load 63): the seen run is owed.

## The land

- Landed 12-14 8:01 AM ET with `tools/merge.sh --task T-8657`: it rode with T-8860's group (pid 19055), which passed
  every check on one tree holding this change (suites green; app unit tests on the MacBook runner,
  J-20261214-0700-land-chk-a5ab71-4-021a42 and J-20261214-0700-land-chk-a5ab71-2-007bee, both passed; app host
  green on the Mac mini; review green). Main has it at cec10ae368. The earlier tries waited on the app turn
  (T-8262, then T-7853 held it for hours) and merged nothing. The board line is not ticked by this work.

## Still owed

- The seen run: each designer frame on the iPhone 17e Simulator, light and dark. Two `--here` tries on the Mac mini
  (12-13 ~10:40 PM, 12-14 12:43 AM) were refused for load (CPU 0% idle, load 54 to 75). LayoutDesignerUITests keeps
  t8657-<name>-<light\|dark> shots; it passed on the runner's iPhone 18 Pro Simulator (J-20261214-0014-...-586a21),
  whose result bundle the runner doesn't keep here. Run it with `tools/xc_run.sh T-8657 --here -- -scheme PyWidget
  -destination 'platform=iOS Simulator,name=iPhone 17e' -resultBundlePath <abs> test
  -only-testing:PyWidgetUITests/LayoutDesignerUITests` when the mini is quiet, and read the shots against frames 01,
  02, 05 to 08.
- HomeScreenGuide.swift (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b41): unchanged; it draws a box as an app outline named "Any app". A look of its own
  (dashed) is `if t.isBox` in `slots(_:page:on:library:)`, for whoever next edits that file.
- Proposed wording, not built: the row's words for a `newer_version` layout (see the layouts page).
{% endraw %}

</div>
