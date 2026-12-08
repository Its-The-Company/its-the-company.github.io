---
layout: "default"
title: "T-4477 handoff: T-7458 (Keep proportions on the stage; pinch to zoom) built, not yet tested green"
section: "documents"
description: "Where it stands. T-7456 is committed (ca6c32ae36). T-7458 is written but not committed: the session passed its 100-minute hand-in while waiting for the MacBook runner, which was full from 6:55 PM to 7:35 PM (other\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4477-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 47 · Mon Dec 7</span><span><code>ops/plans/T-4477-handoff.md</code></span></div><h1>T-4477 handoff: T-7458 (Keep proportions on the stage; pinch to zoom) built, not yet tested green</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-07, about 7:40 PM ET (by `date`), session on personal/a3.

**Where it stands.** T-7456 is committed (ca6c32ae36). T-7458 is written but not committed: the session passed its
100-minute hand-in while waiting for the MacBook runner, which was full from 6:55 PM to 7:35 PM (other accounts first,
T-7531; the Mac mini's Simulator busy, so `--here` refused too). The work is kept, untested, in two places:

- the stash `t7458-idris-wip-a3` (sha ae737403195ef54e468cc3457fc5dec4aeb46527): `git stash apply <sha>`, not pop;
- the same diff as a patch: `/Volumes/SANDISK SSD/company-scratch/T-4477-idris/t7458-wip.patch` (`git apply`).

**What it does** (frame 08, builder-layout-2.md): `BuilderStageZoom` in BuilderLayerStyle.swift (pure: 100 to 400%, a
zoom about the fingers, a pan that opens no gap, `move` turns a finger's movement into whole widget points); the model
reads every stage finger in stage points (`stageMoved`, `stageEnded`, `emptyMoved`, `emptyEnded`, `pinchChanged`, `fit`;
a pinch lets go of the finger on a piece); handle squares, dots and hit areas stay screen-sized at any zoom; the canvas
view draws the widget zoomed as a picture with the pieces, handles, the round Keep proportions lock
(`builder.style.keepRatio`, moved off the style panel), the "116 × 31 pt" readout, the "200% · <span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span>" chip and the first-time
"Pinch" hint laid over it. Docs: documents/app/builder-canvas.md, "Zoom, and Keep proportions on the stage (T-7458)".

**Tested so far.** It builds (Mac mini, `--here`, ops/runs/xcodebuild-20261207-184546.log, no warnings in the app files).
Host suites 50/50. One runner job (J-20261207-1853-land-chk-a5ab71-3-57ae67): 23 unit tests, one red,
`BuilderCanvasPlaceTests.testAZoomedCornerDragResizesByWholeWidgetPointsAndTheLockKeepsTheShape`: after the first
zoomed resize the refresh button's top is at the stage's top edge, so the second drag started on the handle's dot,
just off the stage, and took nothing. The test was changed to put the finger on the part of the handle's square the stage
shows; that change has not run yet. Not run at all: `BuilderLayerStyleTests`' new zoom test on its own (it was in that job
and passed), `BuilderCanvasUITests.testAPieceResizedZoomedKeepsItsShapeWithTheLockOnAndNotWithItOff`, and
`BuilderLayoutUITests` with its resize now turning on the stage's lock.

**Next.** Apply the stash, `python3 tools/feature_session.py plan T-4477 T-7458`, run its checks (one runner job with the
four classes works: `-only-testing` for BuilderCanvasPlaceTests, BuilderLayerStyleTests, BuilderCanvasUITests,
BuilderLayoutUITests, action `test`), fix any red, take the seen shots (resize at 200% with the lock on and off) and
commit "T-7458 <name>: ...". Watch in the UI test: whether XCUITest's `pinch` on the canvas reaches the stage's
MagnifyGesture while the first finger is on the Text piece (built as a simultaneous gesture on the stage).

**A tool fault to log.** `test-without-building` after a narrowed `build-for-testing` (xc_route.py's split pair, T-5476)
read back the build job's green for `PyWidgetTests/BuilderLayerRowTests`, though that job had run only the narrowed
BuilderRowFactsTests: the kept job's filters say "whole target" while T-7531 narrowed what ran. Running with `test`
sent a real job (J-20261207-1818, 4/4).

**The whole unit target was not run** at ca6c32ae36 before stopping: asked four times from 7:37 to 7:58 PM ET
(`XC_WHOLE_TARGET=1`), each answered "ask again" (exit 75). The merge runs it.
{% endraw %}

</div>
