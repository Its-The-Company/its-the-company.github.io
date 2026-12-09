---
layout: "default"
title: "T-4477 handoff (lane-a3, session of 2026-12-08 17:55-21:35 ET)"
section: "documents"
description: "Not on the branch: Odalys&#x27;s four settled picks were applied with git am as four commits (ff4558e935, 7d8d3bbf12,"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4477-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-4477-handoff.md</code></span></div><h1>T-4477 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-a3, session of 2026-12-08 5:55-9:35 PM ET)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
## T-7462 (Open the Builder when a new widget is made)
- Not on the branch: Odalys's four settled picks were applied with `git am` as four commits (ff4558e935, 7d8d3bbf12,
  adea652b92, 24f2c43cb1; `check` said FAULT: T-7462 in 3 commits). The Operator took them off the branch at 21:4x,
  untested and carrying the launch crash below, so nothing half-made lands. They are in scratch
  T-4477-idris/t7462-picks-from-a3-b8eaf2/ (0001..0004). Next session: `git apply` the four, then the sweep-and-fix
  patch, and make the step's one commit once the UI suites pass.
- Uncommitted on top (also saved in scratch T-4477-idris/t7462-sweep-and-fix.patch, sweep and fix together):
  the UI sweep of the 11 suites and NewWidgetLandingUITests' card-tap test; and a crash fix:
  `ProjectBrowserWords.deleteSeveralMessage([])` trapped on `quoted.last!` when SwiftUI built the closed dialog's
  message, so the test host died at launch (J-20261208-1828-land-chk-a5ab71-1-3807ba, iOS 27.2, ProjectCardActions.swift:228).
  Now it returns the one-project words; test `ProjectCardActionsTests.testTheDeleteMessageWithNoNamesDoesNotTrap`.
- Tests: host suites 50, 6754 tests, 0 failed. Setup build J-20261208-1828-...-3807ba built, host app crashed (above);
  after the fix J-20261208-1928-land-chk-a5ab71-1-0731d6 passed: 45 unit tests (NewProjectTests, PageStandInTests,
  ProjectCardActionsTests, ProjectShareTests), 0 failures. The 12 UI suites of `plan T-4477 T-7462` were queued at
  7:41 PM as J-20261208-1941-land-chk-a5ab71-3-55b46a and were still running on the MacBook at 9:32 PM (no result yet).
- Next: run the same UI command (`xc_run.sh T-4477 --local -- ... test-without-building`, the plan's 12 filters) to
  read that job; if green, set builder-canvas.md's "Status: partial ... no test below has a result yet" line to the
  results, commit the picks, sweep and fix as the step's one finishing commit (Plain/Evidence/ws).

## T-7471 (Let a Builder button run a function of the project)
- The ADR question is settled, no conflict: the <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> work (branch parked/T-7471-idris, d57ed573cb..3180a6a857,
  patch in scratch T-4477-idris/t7471-parked.patch, applies cleanly to this branch) lists the project's top-level
  `def name(state, args)` functions and the compiler writes ADR-011 s7's declared `@widget.action(name)` that calls it,
  so what runs is still a declared action of that widget. The Investor's line (#325 c7452281511) is met.
- Not applied here: at 5:57 PM ET a live session (`claude --resume 30a279b7...`, itsthecompany-38) was looping
  `xc_run.sh T-7471 ... BuilderButtonFunctionUITests` in /private/tmp/company-scratch/T-7471-idris/wt. Two lanes
  landing the same work would collide; the Operator says which lane carries it.
- Next: `git apply` the parked patch (one commit), run BuilderButtonFunctionUITests (red before Odalys's 3180a6a857
  drag fix; not run since), BuilderButtonFunctionsTests, host suites.
{% endraw %}

</div>
