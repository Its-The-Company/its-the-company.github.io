---
layout: "default"
title: "Review of f60a24d360: T-5482 (T-5411 S2), a widget redraws when its run moves into or out of a failure"
section: "documents"
description: "Pass. No blocking findings. One merge condition, which is the author&#x27;s own: the replayed step&#x27;s re-test on this base (the commit&#x27;s red and green jobs ran on the parked copy&#x27;s base, 12-01)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4182-f60a24d3-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 43 · Thu Dec 3</span><span><code>pywidget/docs/reviews/t4182-f60a24d3-pernille.md</code></span></div><h1>Review of f60a24d360: T-5482 (T-5411 S2), a widget redraws when its run moves into or out of a failure</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (T-4182 merge review, Commandment 13). Author: Idris. Reviewed: f60a24d360 as a whole, the only
app-code commit on personal/a over main (`git diff main...HEAD -- pywidget/`: `App/Bridge/WidgetWriter.swift`,
`Shared/Bridge/RunResultSink.swift`, `Tests/StateCardTests.swift`, `Tests/WidgetWriterTests.swift`, all under
`pywidget/ios/`, and `docs/how-it-works/script-to-home-screen.md`). Board line T-5482. I read the code, the board line
and the commit message, not the author's memory or reasoning. Line numbers are f60a24d360's. Date: 2026-12-03.

## Verdict

Pass. No blocking findings. One merge condition, which is the author's own: the replayed step's re-test on this base
(the commit's red and green jobs ran on the <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> copy's base, 12-01).

## Tests run

Host only; no Xcode, no Simulator, no device.

- `git patch-id`: f60a24d360, the parked a9698a9835 and b760f05aa4 (the copy my earlier T-5482 notes were on) are one
  patch (7102920dd3). The replay changed nothing.
- The test helpers the new tests use resolve on this branch: `Locked` (`Tests/BridgeTests.swift:938`),
  `writer(_:reloads:)` (`Tests/WidgetWriterTests.swift:30`), `writerTokenScript`, `StateCardTests.status(_:)`;
  `WidgetWriter.sink`, `.recorder` and `.logged` are `var`s.
- Not run: the unit target. The cited jobs (J-20261201-0427 red, J-20261201-0431 green, 3226/0) have no record on this
  branch, and the base has moved since; the re-test on the runner is the evidence for this merge.

## What holds

- **The rule** (`RunResultSink.swift:122-133`). `movesFailure` compares `WidgetStatus.showsErrorCard` before and after,
  the same predicate the placement uses to choose the error card (`WidgetPlacement.swift:325`), so the redraw and the
  card can never disagree on what a failure is. Error after error and timeout after error are no move; no status on
  both sides is no move. A `.wroteTree` result returns first, so a good run out of a failure reloads once (the tree's
  write in `finish`), not twice.
- **Where it is called** (`WidgetWriter.swift:651-657`). `record` runs inside `hold("pywidget.widget-run")` with
  `finish` (`:551-557`), once per run (`logged.claim`). The stuck path (`result` nil) goes through it and `stuck` is in
  the set, so a stuck run's card shows at once. A `beforeSend` run leaves status.json alone (`leavesStatus`), so before
  equals after and nothing reloads, as it should. No recorder: no status read, no reload, unchanged.
- **The reload.** The app's sink reloads `treeKind` and `locationKind` (`WidgetWriter.swift:789-792`), the two kinds
  that draw `widgets/<id>/`; the extension's sink has no reload and its own timeline already reads the new status. Only
  transitions reload, so the background budget is not spent on a widget that fails on every pass.
- **Tests.** `StateCardTests.testAWidgetRedrawsWhenItsRunMovesIntoOrOutOfAFailure` pins the table (nine rows: both
  directions, the repeat, the cross-failure repeat, the tree-write case, stuck with no result, no status).
  `BridgeTests.testT5482AFirstFailureRedrawsOnceAndARepeatDoesNot` drives the real bridge with the app's sink and an
  injected reload: never-drawn widget fails (1 reload, no tree.json), fails again (still 1), fixed script draws
  (2, not 3). That is the board's done-when, on the path the bug was on.
- **Docs.** The "app saves the description" box states the new rule correctly, including that the same failure asks
  for nothing. `screens.md` is untouched and does not state when a widget redraws.
- **Commandment 6.** Code, tests and prose only; no image, sound or outside asset.

## Findings (none blocking)

- **N1 (my earlier note, not a blocker for this commit).** `notStarted` (`WidgetWriter.swift:634-642`) writes a
  failing status.json for no script (`:491`) and Python unavailable (`:504`), and `deferred` for the step timeouts,
  without the move check. A never-drawn widget whose Python will not start still keeps the first-draw card until the
  30-minute recheck. The docs box speaks of "a run", and these never started, so the page is accurate. This commit
  makes nothing worse and fixes the case the board line names. 3efb26cf3d (T-5851, parked) carries the fix.
- **N2 (my earlier note, not a blocker for this commit).** `before` and `after` are read around `recordWidgetRun`
  but outside `state.lock`, so a write by the extension's <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> between the two reads can add one reload or hide one.
  Worst case is one late redraw, at the recheck. 3efb26cf3d carries the fix (a `written` callback inside the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span>).
- **N3 (new, Low).** Launch recovery writes `killed` or `stuck` to status.json (`RunLogRecorder.swift:429-436`)
  with no reload. If the launch pass's next run then fails, killed to error is no move, so a never-drawn widget can
  still wait for the recheck after a crash. Rare, a crash first, and the same shape as N1: a status.json writer that
  is not `record`. Worth one line in T-5851's step or a board note; not this commit's scope.

Neither earlier note blocks f60a24d360 alone. Both were non-blocking when raised, and each is a residual gap next to a
correct fix, not a fault in it. They should land with 3efb26cf3d when T-5851's step is replayed.
{% endraw %}

</div>
