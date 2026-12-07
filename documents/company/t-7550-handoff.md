---
layout: "default"
title: "T-7550 handoff"
section: "documents"
description: "Show Day progress at extra large in the Gallery. Board line: ops/board.md T-7550; the seen part is T-7598."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7550-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 47 · Mon Dec 7</span><span><code>ops/plans/T-7550-handoff.md</code></span></div><h1>T-7550 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Show Day progress at extra large in the Gallery. Board line: ops/board.md T-7550; the seen part is T-7598.

## Why it came back
The land went red at app-host: test_premade_refresh's test_every_premade_carries_the_same_corner_block failed with
['tictactoe']. tictactoe.py (T-6891) reached main after this work edited the shared corner block in every premade, so
it lacked the two extra-large sizes. Fixed: tictactoe.py's block is now the same as countdown's (the "sizes the design
sheets draw" comment and _CONTENT with systemExtraLarge 683 x 306 and systemExtraLargePortrait 310 x 522).

## What was run (12-07)
- Host, app (pywidget/tests/run_host.py --both, as the gate's app-host): 3.9.6 24 suites 3213 tests, 3.13.18 24
  suites 3215 tests, 0 failed suites. (On this Mac's default /usr/local python 3.15.0, bridge, builder and tooling are
  red on lazy-import AST differences, in files this task doesn't touch; the gate doesn't run 3.15.)
- Unit, Xcode: never ran. Five tries 1:26 AM to 1:55 AM ET: the first waited 20 min on the lock and was cut; one got the
  lock and exited 64 (no -scheme); three exited 75 ("2 pre-merge checks of this clone already have a job on the
  MacBook runner"; --here refused at 8% idle CPU, load 17). The ask is narrowed to the 6 touched classes unless
  XC_WHOLE_TARGET=1.
- tests/run.sh (tool suites) never got a heavy slot in 30 min and was stopped; this task touches no tool.

## State: the code is NOT committed
All the code (31 changed files + GalleryDetailFitTests.swift, day-progress-xl.svg, day_progress_xl_svg.py) stays
uncommitted in [local folder], and as one patch in
"/Volumes/SANDISK SSD/company-scratch/T-7550-idris/t7550-code.patch" (34 files; `git apply` on 8408df94c6). The Swift
includes Pernille's re-review fix (GalleryDetailFitTests.testWellsThatFitAPhoneSheetStayAtFullSize) made after
4a29aaef0f's green unit run (4161/0), so none of it has run since.

## What's left
1. Run `tools/xc_run.sh T-7550 --local -- test -project PyWidget.xcodeproj
   -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -only-testing:PyWidgetTests` and record it.
   (Without -scheme, a run that gets the local lock exits 64.) Green: commit the code by path, subject "T-7550 Idris:".
2. Seen: the board's done asks for the Home Screen shots (iPhone 17e portrait, iPad Air 11-inch (M4) extra large, two
   boots 45 min apart, ops/evidence/). That is T-7598, which needs T-7550 landed: the MacBook runner runs only main's
   commits, takes none of TEST_RUNNER_WK_TREES/XL_SIZES, and sends attachments only for a failing job. So T-7550's
   own "seen" clause can't be met before it lands. Ines to decide: drop "seen" from T-7550's done (T-7598 holds it)
   so T-7550 can finish and land, or land it as a partial by hand.
3. Pernille re-review of 4a29aaef0f's GalleryDetailWell if not already recorded.

## Update 12-07 5:00 AM (Idris)
- Code committed: 02f858980d (34 files, from the patch, applied clean on 9f648e51ec).
- Unit, whole PyWidgetTests (XC_WHOLE_TARGET=1): J-20261207-0437-land-chk-a5ab71-2-29496c, 4306 executed, 0 failures,
  5 skipped; GalleryDetailFitTests 5/5 incl. testWellsThatFitAPhoneSheetStayAtFullSize. 1081 s of a 1200 s limit.
- Host --both re-run on the patch: 3.9.6 3213, 3.13.18 3215, 0 failed suites.
- Still open: item 2 (Ines: drop "seen" from T-7550's done, T-7598 holds it) and item 3 (no Pernille re-review of the
  GalleryDetailWell fix is on record; it needs one before TestFlight, Commandment 13).
{% endraw %}

</div>
