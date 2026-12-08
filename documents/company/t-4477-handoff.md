---
layout: "default"
title: "T-4477 handoff: T-7458 (Keep proportions on the stage; pinch to zoom), not committed, one UI test left to see green"
section: "documents"
description: "Where it is. All of T-7458 is in the a2 worktree, uncommitted (9 files: BuilderCanvasModel, BuilderCanvasView, BuilderLayerStyle, BuilderStylePanel, BuilderCanvasPlaceTests, BuilderLayerStyleTests, BuilderCanvasUITests\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4477-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-4477-handoff.md</code></span></div><h1>T-4477 handoff: T-7458 (Keep proportions on the stage; pinch to zoom), not committed, one UI test left to see green</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-08, about 4:53 AM ET (by `date`), session on personal/a2. Replaces the a3 note of 12-07.

**Read first (Operator, 12-08 05:0x, after the settle onto main e5795f20dd).** Main moved under this note: 6ed1ffd5ac
"T-7450 Idris: the stage's three sizes, pinch zoom and the Keep proportions lock ..., untested" now holds a version of
this zoom and lock (new BuilderStage.swift and BuilderStageTests.swift; BuilderCanvasModel, BuilderCanvasView,
BuilderStylePanel, BuilderLayoutUITests and builder-canvas.md changed). So the "Main had no T-7450 zoom change"
line below is no longer true. The uncommitted work this note describes no longer applies to main cleanly: applied
there, it conflicts in those five files. It is kept, against the pre-settle tip 60974cac18 (refs/settle/personal/a2),
as the stash `t7458-idris-wip-a2-0458` (b5b5e2d0990b398635175204187aa5d3f40cab08; `git stash apply <sha>`, not pop) and
as `/Volumes/SANDISK SSD/company-scratch/T-4477-idris/t7458-wip-a2-0458.patch` (it also holds Idris's MEMORY.md edit).
Next: read 6ed1ffd5ac against the patch, keep what main lacks (the two-finger pan, the zoomed handle's 24-point reach,
the lock-off step on the bottom-left handle, the UI tests' Switch lookup), then run the four classes and the whole
unit target. T-7457's docs commit is settled onto main on personal/a2.

**Where it is.** All of T-7458 is in the a2 worktree, uncommitted (9 files: BuilderCanvasModel, BuilderCanvasView,
BuilderLayerStyle, BuilderStylePanel, BuilderCanvasPlaceTests, BuilderLayerStyleTests, BuilderCanvasUITests,
BuilderLayoutUITests, documents/app/builder-canvas.md). Main had no T-7450 zoom change to reconcile (checked
`git log main -- BuilderCanvasView.swift`). Host suites green (`host_keep.py run`, 2 interpreters, 6662 tests).

**Done tonight, from the shots** (scratch `/Volumes/SANDISK SSD/company-scratch/T-4477-idris/shots-a2-*`):
1. J-0237 (t7458-0, a2-1): the simulated pinch went to 392%; the new widget's Text fills the widget, so zoomed it
   covered the whole stage and there was no empty stage to pan from, for the test or for a person. Product fix: two
   fingers pan as they zoom (Photos/Maps convention). `BuilderStagePinch`, a UIKit pinch through
   UIGestureRecognizerRepresentable (MagnifyGesture can't say where the fingers are now), recognised with the
   one-finger drags; `pinchChanged(_:about:now:)` zooms about where they went down, then pans by how far they moved.
   Hosted: the end of `testAZoomedCornerDragResizes...` checks the point under the fingers follows them, edges hold.
   The UI test now pinches on the refresh button (zoomed about it, 194%, it stays on the stage).
2. J-0416 (t7458-1a): the zoomed top-left handle drag chose the Text. The dot was just over the stage's top, its
   square was cut at the stage edge, and the strip left was >12 pt from the dot, so the Text under it won.
   `handleArea` now lets the zoomed square reach `shownReach` (24 pt, the view's clip) past the shown edges, as at
   100%. Next run (J-0421, 29 tests): the lock-on zoomed resize passed (59 by 59, shot t7458-1).
3. J-0421 red at :310: the square grew 15 points up past the widget's top, so its top-left corner left the stage.
   The lock-off step now drags the bottom-left handle. Built (ops/runs/xcodebuild-20261208-043316.log), not yet run: the Mac mini refused `--here` for load from 4:35 to
   4:52 AM and the MacBook was full, so this change is unseen.

**Next.** One run of the four classes (`-only-testing` BuilderCanvasPlaceTests, BuilderLayerStyleTests,
BuilderCanvasUITests, BuilderLayoutUITests; `-resultBundlePath` in scratch; look at t7458-2..5), then the whole
`-only-testing:PyWidgetTests` once, `feature_session.py plan T-4477 T-7458` checks, the docs' Tests lines (add the
two-finger pan and the handle reach; the UI test's bottom-left lock-off), commit "T-7458 Idris: ...", `git rm` this
note, `feature_session.py check T-4477 --worker Idris`. Remove nothing of the test's frames attachment and t7458-1a
shot; they are what found item 2.

**Open, for Pernille or the board.** A top-left resize of a piece at the widget's top grows it past the widget's
edge ("15 points up"); moves are kept inside, resizes are not. Product question, not in this step.

**Runner.** The MacBook answered "2 pre-merge checks of this clone already have a job" from 1:09 to 4:15 AM; the Mac
mini refused `--here` for load or another Simulator about half of the tries. Each four-class run takes 12 to 13 min.
{% endraw %}

</div>
