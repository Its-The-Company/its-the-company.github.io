---
layout: "default"
title: "T-4182 handoff (lane a, 2026-12-03 early morning, Idris)"
section: "documents"
description: "Rewritten at the end of the 3:07-4:47 AM ET session (branch personal/a from main 591ef1af4f). MERGE POINT: yes by time (100 min). The MacBook runner was backed up all session (6 check slots of this clone waiting), so\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4182-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 43 · Thu Dec 3</span><span><code>ops/plans/T-4182-handoff.md</code></span></div><h1>T-4182 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a, 2026-12-03 early morning, Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Rewritten at the end of the 3:07-4:47 AM ET session (branch personal/a from main 591ef1af4f). MERGE POINT: yes by
time (100 min). The MacBook runner was backed up all session (6 check slots of this clone waiting), so only one
Xcode job of mine finished.

## Baseline

- Opening build-for-testing at 591ef1af (main), whole unit target: 3510 run, 3 skipped, 1 failed,
  ProStoreTests/testClearRightAfterAnOutsidePurchaseLeavesNothing (StoreKit 10 s wait; not this feature's code)
  in J-20261203-0307-land-chk-a5ab71-4-47710f. Worth one rerun before calling it a real red.

## On the branch, unmerged

- **T-5482 f60a24d360: replayed and re-tested, done.** Cherry-picked clean from <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a/20261201-071957-24474
  (a9698a9835). Host suites green (46 suites, 5862-5868 tests, 0 failed; lane_landcheck green 6:2x AM). Whole unit
  target at d0c1f840: 3511 run, 3 skipped, 0 failed (J-20261203-0550-land-chk-a5ab71-5-33efd3; ProStoreTests' StoreKit
  waits passed on second tries); RunLogUITests 3/0 (J-20261203-0621-land-chk-a5ab71-5-15b04d). Earlier tries timed out
  at the runner's 1201 s limit under load (0327-4950f0, 0513-4823f4), as other lanes' did. Pernille's merge review:
  pass, a40f0b85d6 (pywidget/docs/reviews/t4182-f60a24d3-pernille.md; new Low N3: launch recovery's `killed` status asks
  for no redraw), record d0c1f840af.

## Open, in the packet's order

1. **T-5851: replay** e268fd8550 + 3efb26cf3d from parked/a/20261201-071957-24474, folded into one commit (3efb26cf3d
   also carries Pernille's two T-5482 notes). Not started: HEAD had to stay on T-5482 while its jobs ran.
   e268fd8550 adds documents/app/widget-run-records.svg, hand-written SVG (Commandment 6 fine). 0a20930a39 (T-5855
   partial) is not in this session's packet (it shares spec.md with T-6720).
2. **T-6458: nothing left to build.** T-6692 (52bbf1a125, merged) did it: RunDetailView.goToTarget sends Go to Line
   through WidgetTapRouting.lineFile, tested red first in WidgetActivityModelTests.testARunsLineOpensInTheFileItNames
   (J-20261201-1538-...-025736), and screens.md's WidgetActivityView box says where Go to Line lands. The board line
   wants the test in ActivityListTests; ask Ines to tick it on 52bbf1a125 or say a move of the test is wanted.
3. **T-6459:** of M1, L1-L4 only M1 and L2 remain. L1 (stale card line) and L3 (sentMark test) were done by T-6692;
   L4 (home-screen.md) has no hit in pywidget/ any more. M1: status.json and run rows keep only the frame's
   `display` (runner.py `_display` = basename), so pkg/trip.py reads as trip.py and opens the widget's trip.py at the
   line. L2: script-to-home-screen.md "The widget draws it" still says the tap "opens the script at that line".
4. **T-6667:** lineFile's sibling lookup by whole path (pkg/helpers.py vs a top-level helpers.py). Same code as
   T-6459 M1; split: T-6459 = rows and status keep the path under widgets/<id>/ or lane-scripts/<id>/ plus a nested
   path never means the widget's own file; T-6667 = the sibling found by that whole path, WidgetTapRoutingTests.
   Drafts (not compiled) in the scratch folder company-scratch/T-4182-idris/: linefile-draft.swift,
   runrow-draft.swift (RunRowOutcome.filePath from the frame's `path` against the run folders, realPath compared by
   component), tests-draft.swift (StateCardTests, RunLogTests, WidgetTapRoutingTests). An absolute status file
   (older tests) still reads by its last part.
5. T-3291, T-2232 still wait on Ines and Maren (see git history of this file, 12-01 version, items 1-2).

## Run notes

- xc_run under a 600 s Bash limit gets moved to the background and killed at 10 min more; the runner job survives
  (a job outlives a killed xc_run), but a whole-unit build-for-testing can hit the runner's 1206 s limit when the
  runner is loaded. Start the build in the background with a long timeout and read it with the same command.
- exit 75 "all 6 pre-merge check slots of this clone are waiting" means nothing ran; ask again later.
{% endraw %}

</div>
