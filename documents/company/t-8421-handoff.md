---
layout: "default"
title: "T-8421 handoff"
section: "documents"
description: "App work paused by the Investors (an Investor #503, 10:23 AM and 11:12 AM ET, log/rulings.md). Nothing committed but this note."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8421-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/T-8421-handoff.md</code></span></div><h1>T-8421 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
App work paused by the Investors (an Investor #503, 10:23 AM and 11:12 AM ET, log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md). Nothing committed but this note.

Patch of the half-made edits (base 5113725091, applies with `git apply`):
`/Volumes/SANDISK SSD/company-scratch/T-8421-idris/T-8421-wip.patch`

## What I found
- The begin/mark/end of a tap now live in `Shared/WidgetButtonIntent.swift` (`WidgetButtonTap.performInWidget`, about :174-205), not in the
  extension intent; the board's :62 is stale. Only `performInWidget` calls `begin`.
- Marks by widget id: `ExtensionLane.tap`/`tapTurn` (folder ... <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> returned), `runTapInBridge` ("python started", the run's
  `tap: ...` steps through `WidgetButtonRun.run`'s `mark:`), `WidgetPython.measure` ("switch read").
- The run marks seven steps, not four: `tap: run.lock and the state snapshot held`, `tap: request built, handing it to Python`,
  `tap: Python answered`, `tap: state read from the tree`, `tap: state saved`, `tap: tree checked and written`, `tap: row written`.
  `WidgetPythonTests.laneRollSteps` already lists the full order; the doc should list exactly that.
- Only `ran: "widget"` lines carry steps (`arrived` callers: app-intent at WidgetButtonIntent.swift:77, link at LauncherTapHandling.swift:192).

## Design chosen (done in the patch)
- `TapSteps.Tap` token (a counter); `begin() -> Tap`; `mark(_ tap: Tap?, ...)`; `end(_ tap: Tap?)`; nil marks nothing. `open` is keyed by
  token, <span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> at `openLimit` 32 (the oldest dropped). `@TaskLocal static var current: Tap?`.
- `performInWidget` begins a token when there is an arrival and wraps rules + measure + run in `TapSteps.$current.withValue`.
- `WidgetPython.measure` takes `steps: TapSteps.Tap? = TapSteps.current`.
- The `inWidget` signature stays as it is (WidgetControlIntents uses it).

## Left to do (not in the patch)
1. ExtensionLane: `tap(_:started:steps: TapSteps.Tap? = TapSteps.current)`, read before `Task.detached`; pass it to `tapTurn`; add
   `var steps: TapSteps.Tap? = nil` to `TapRun` (the default keeps the tests' memberwise inits); every `TapSteps.mark(id, ...)` -> `mark(steps/tap.steps, ...)`.
   Factor `runTapInBridge` into a `runTap(tap, start:, runID:, execute:, sink:, footprint:, group:)` so a test gives a stand-in executor.
2. Tests (WidgetPythonTests): port `testATapsStepsAreItsOwnInOrderAndRideItsRouteLine` to tokens (two begins, interleaved marks);
   overlap through the real path (tap 1's tapRun blocks; tap 2 of the same place is refused busy; match lines by content: one with
   rules,[switch read],folder,demoted list,entry, the other with `laneRollSteps`); the lane tap with a stand-in executor
   (WidgetButtonRunTests.records/tree, run.lock made, sink validate true) == `laneRollSteps`. Fixtures: WidgetButtonLaneTests' mirror()/writeTree.
3. Doc widget-python.md :640 (widget intent's lines only), :644-646 (the seven `tap: ` names, the test's name); ButtonRoutes.swift:29
   size note from a real line measured in the test. `widget_python_svg.py --check` passed before any doc edit.

## Tested
Nothing: no build or test run was started. The patch is uncompiled.
{% endraw %}

</div>
