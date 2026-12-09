---
layout: "default"
title: "T-4477 handoff (lane-a3, session of 2026-12-08 21:50 ET to 2026-12-09 00:2x ET)"
section: "documents"
description: "T-7471 is on main (eb5fe02aae); nothing of it is left here."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4477-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-4477-handoff.md</code></span></div><h1>T-4477 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-a3, session of 2026-12-08 9:50 PM ET to 2026-12-09 00:2x ET)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-7471 is on main (eb5fe02aae); nothing of it is left here.

## T-7462 (Open the Builder when a new widget is made): not committed, UI suites not all read
- Not in the worktree: the Operator took the untested work off at 00:2x 12-09. All of it, the four picks, the
  sweep-and-fix and this session's edits, is one patch in scratch T-4477-idris/t7462-worktree-at-8983748ead.patch
  (`git apply` on 8983748ead; it adds NewWidgetLandingUITests.swift). The separate picks
  (t7462-picks-from-a3-b8eaf2/) and t7462-sweep-and-fix.patch are still there too.
- Green this session: host suites 50, 6802 tests, 0 failed (`host_keep.py run --task T-7462`); setup build and the
  narrowed unit classes J-20261208-2201-land-chk-a5ab71-2-307f23: passed, 45 tests, 0 failures (NewProjectTests,
  PageStandInTests, ProjectCardActionsTests, ProjectShareTests).
- The plan now prints 31 UI filters; the runner carries at most 20 (runner.py ONLY_TESTING_MAX), so split them.
  - First 16 (AIEditApply .. BuilderThemeUITests): J-20261208-2222-land-chk-a5ab71-3-266c09 hit the runner's 5400 s limit
    (exit 143) before BuilderFilesUITests. Read before that: 26 passed, 2 failed. AppPicturesMoreUITests/testEveryPremadePage
    failed both tries, "the checkers sheet draws no Small well": checkers (and chess) are Large-only in the catalog, the
    test expects a Small well for every premade; not from T-7462 (the sweep changed only its project-page tap).
    BuilderCodeViewUITests/testClaudesChangedLinesAreMarkedAndTheCardLinksToThem failed its first try ("Send can't be
    tapped", line 568); no second try before the limit. Its rerun J-20261208-2353-land-chk-a5ab71-3-32beb4 was queued
    by land_xc and will likely hit the limit again: ask in groups of about 6 suites instead.
  - Older 12-suite job J-20261208-1941-...-55b46a: 32 passed, 1 failed (BuilderCodeDisplayUITests' code-widget test
    exceeded the 10-min allowance under load, t=627 s still moving).
  - The other 15 (DataTest .. WidgetKitCheckTests) never got a place: five asks, each "no place in the queue after
    1200 s" (exit 75). Nothing ran.
- Next: ask the UI suites in groups of about 6 (a 16-suite group outlives the 90-min limit), read them, fix or
  name-and-file the checkers test (a test fix: skip premades without systemSmall), then set builder-canvas.md's
  "Status: partial ... no test below has a result yet" line to the results and make the step's one commit
  (Plain/Evidence/ws).
- The whole-unit-target run before stopping (`-only-testing:PyWidgetTests`) never got a place in the queue (stopped
  waiting at the session's end); nothing ran. The coordinator stopped the session at about minute 130: commit nothing
  for T-7462 until its UI suites are read.

## T-7472 (Switch the Builder's preview between light and dark): drafted, never compiled, not started as a step
- In scratch T-4477-idris/t7472/: t7472-tracked.patch (BuilderCanvasView.swift, Localizable.xcstrings,
  builder-blocks.md) and t7472-new.tar (App/Builder/BuilderLook.swift, Tests/BuilderLookTests.swift,
  UITests/BuilderLookUITests.swift, scripts/builder_look_svg.py, documents/app/builder-look.svg; untar at the
  worktree root). Taken out of the tree so the T-7462 runs test T-7462 alone; apply after T-7462's commit.
- What it is: a sun/moon button `builder.look` beside Theme in the tool row; the canvas's BuilderCanvasWell alone gets
  `.environment(\.colorScheme, look.scheme)`; label "Widget shown in Light/Dark", hint names the other. View state
  only (no design edit, no Undo). The UI test reads the canvas ground (light > 180, dark < 90) and the tool row staying
  light. Never compiled yet; the docs' "Tests." line holds RESULTS until a run; the diagram's dark ground (#1c1c1e) is a
  sketch, check it against the real Paper dark ground from the run's print.
{% endraw %}

</div>
