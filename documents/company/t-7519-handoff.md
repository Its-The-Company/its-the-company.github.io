---
layout: "default"
title: "T-7519 handoff: the console under a flood, before measured, after not"
section: "documents"
description: "Before, at HEAD 3b13f956a6 (12-08 12:57 ET): frames 321, dropped 81 (20.1%), longest 70 ms, 6.75 s; flushes 226, longest 1 ms, total 0.09 s (testFloodFrameReport green, 1 executed; log\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7519-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-7519-handoff.md</code></span></div><h1>T-7519 handoff: the console under a flood, before measured, after not</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-08 (feature session T-4186, step 4, second pass). No commit of code: the done-when needs a before and an
after TEST_RUNNER_FLOOD=1 run of flood.py on the iPhone 17e Simulator; the before ran, the after could not.

**Before, at HEAD 3b13f956a6 (12-08 12:57 PM ET):** `frames 321, dropped 81 (20.1%), longest 70 ms, 6.75 s; flushes 226,
longest 1 ms, total 0.09 s` (testFloodFrameReport green, 1 executed; log ops/runs/xcodebuild-20261208-125700.log).
The run started at 51% idle, load 8.4 1-min; by its end the mini's load was 124 1-min, so the figure was taken on a
Mac getting busier. It is lower than T-0114's 27-31%, so the after number has to be compared with this one, taken the
same way, not with the old range.

**After: not run.** With the three files applied, the unit run (ConsoleIntakeTests, ConsoleModelsTests) exited 75
twice: the mini went to 0% idle (load 133, then 569 1-min at 1:15 PM) and the runner won't take uncommitted paths. Then
the session reached its merge point. The app change was taken back out of the worktree; nothing of it is on the branch.

What waits, unchanged, in the scratch folder T-7519-idris (`python3 tools/scratch.py where`):

- ConsoleIntake.swift (for pywidget/ios/App/Editor/): a task off the main actor decodes and filters each run's
  stdout/stderr, joins back-to-back output, and hands ConsoleModel one batch a frame.
- app.patch (pywidget/ios/App/PyWidgetApp.swift): ConsoleModel.boot reads records through ConsoleIntake;
  render(_ items:) appends each batch's pieces to `out` (ProjectConsole.append) and flushes once. `git apply --check`
  is clean at 3b13f956a6.
- ConsoleIntakeTests.swift (for pywidget/ios/Tests/): 7 tests, not yet run since the order fix.

To finish, when the mini is at least 40% idle: apply the three files, `xcodegen generate`, run ConsoleIntakeTests and
ConsoleModelsTests (`--here`), then one `XC_SIM_KEEP=1 TEST_RUNNER_FLOOD=1 tools/xc_run.sh T-7519 --here --in
pywidget/ios -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e'
-only-testing:PyWidgetUITests/AddWidgetTests/testFloodFrameReport test`. If the load moved a lot between them, run the
before again too (HEAD without the files) back to back with the after. Write both numbers on the board line and in
documents/app/editor.md and its editor.svg.

## 2026-12-09 (Idris, T-4186 session, 2:10-3:30 AM ET)

The three files, brought up to date with main at f6caf260ac (the old app.patch no longer applied; the same change was
made by hand at the new lines), are in scratch T-7519-idris as app-20261209.patch, ConsoleIntake.swift and
ConsoleIntakeTests.swift. With them in the tree: host suites green (6838 tests, 2 interpreters), build-for-testing green
here (ops/runs/xcodebuild-20261209-024342.log). No test ran: three unit runs ended 75 (the runner queue full at 4-5
ahead, 1200 s; the mini busy with another <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s booted Simulator, then 0% idle). No after-number yet; nothing committed.
Next: apply the three files, run the unit filters, then the flood before/after pair as above.

## 2026-12-09 (Idris, T-4186 session, 6:10-7:15 AM ET)

Applied the three scratch files to 666a2571ce cleanly (`git apply` and copies), xcodegen, host suites green (6838
tests, 2 interpreters, 1 bridge test passed on its 2nd run at load 26). No Xcode result: the session's first
build-for-testing (T-4186) and this step's (T-7519, LAND_XC_QUEUE_WAIT_S=2400) both ended 75 with no place on the
MacBook runner (1182 s, then 1799 s; 1-6 ahead), and the mini was 2-29% idle, under the flood run's 40%. The change is
out of the tree again; the scratch files are unchanged. Next as above.

## 2026-12-09 (Idris, T-4186 session, 09:44 AM-12:20 PM ET): measured, and the change is worse

With the three scratch files applied to ce1df15c20, every check of `feature_session.py plan T-4186 T-7519` was green:
host suites (6838 tests, 2 interpreters, 1 bridge test passed on its 2nd run at load 56), build-for-testing on the
MacBook (J-20261209-1002-...-1723c8, 14 tests), the unit classes (J-20261209-1035-...-11d222: ConsoleIntakeTests,
ConsoleModelsTests, EditorToolingTests, EditorGateTests, EditorCaptureMapTests, ConsoleEditorOpenTests, 92 tests, 0
failures) and the UI classes (J-20261209-1056-...-00dbfc: ConsoleEditorUITests, EditorGateUITests, 19 run, 4 skipped,
0 failures).

The flood pair, TEST_RUNNER_FLOOD=1 on the Mac mini (the runner can't carry it: ops/runner_options.json is off),
back to back at load 9-12, 50%+ idle when each started:

- before, HEAD without the files: `frames 398, dropped 17 (4.1%), longest 62 ms, 6.92 s; flushes 279, longest 1 ms,
  total 0.09 s` (ops/runs/xcodebuild-20261209-120156.log)
- after, with ConsoleIntake: `frames 15, dropped 42 (73.7%), longest 163 ms, 0.95 s; flushes 14, longest 17 ms,
  total 0.07 s` (ops/runs/xcodebuild-20261209-120953.log)
- an earlier after at 11:32 AM, the mini going to load 90 during it: `frames 21, dropped 43 (67.2%), longest 256 ms`.

So the change gets the 200,000 lines through about 7 times sooner, but the console is less smooth: more frames
dropped (42 against 17) in a far shorter run, and a longer worst frame. Why: one batch a frame has no size limit, so
the flood arrives as 14 edits of about 14,000 lines each instead of 279 small ones, and the cost is in the text
view taking each big edit (ProjectConsole.flush times only `transcript.apply`; the viewers' update after it is not
timed). Nothing committed; the scratch files are unchanged.

Second finding: quiet HEAD already drops 4.1%, under the 27-31% (T-0114) and the 20.1% of 12-08. Those were taken on
a loaded Mac mini, so the "drops 27-31%" this line starts from was mostly load, not the console.

Next, for whoever decides (Ines with Pernille): either close T-7519 on the quiet number (HEAD is smooth; nothing to
fix), or try a bounded batch (ConsoleIntake hands over at most a few hundred lines a frame and keeps the rest, so
decoding stays off the main actor with HEAD's pacing) and measure it the same way, back to back. I would not ship
the unbounded version.
{% endraw %}

</div>
