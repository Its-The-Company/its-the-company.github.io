---
layout: "default"
title: "T-7519 handoff: the console under a flood, not measured"
section: "documents"
description: "To finish: when the mini is at least 40% idle, one TEST_RUNNER_FLOOD=1 tools/xc_run.sh T-7519 --here -- ... -only-testing:PyWidgetUITests/AddWidgetTests/testFloodFrameReport test at HEAD (the before, with XC_SIM_KEEP=1\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7519-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-7519-handoff.md</code></span></div><h1>T-7519 handoff: the console under a flood, not measured</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-08 (feature session T-4186, step 4). No commit of code: the step's done-when is two TEST_RUNNER_FLOOD=1
runs of flood.py on the iPhone 17e Simulator, before and after, and neither could run. A TEST_RUNNER_* run can only
run on this Mac (the MacBook runner can't carry the setting), and xc.sh holds a Simulator run here while the Mac mini's
CPU is under 40% idle: it was 8% idle (load 20.6 1-min, 32.0 5-min) at 6:45 AM ET. A frame-drop figure taken on a Mac
that loaded would not be a fair before or after anyway.

What is built and waits, unchanged since 12-06, in the scratch folder T-7519-idris (`python3 tools/scratch.py where`):

- ConsoleIntake.swift (for pywidget/ios/App/Editor/): a task off the main actor decodes and filters each run's
  stdout/stderr, joins back-to-back output, and hands ConsoleModel one batch a frame.
- app.patch (pywidget/ios/App/PyWidgetApp.swift): ConsoleModel.boot reads records through ConsoleIntake;
  render(_ items:) flushes once a batch.
- ConsoleIntakeTests.swift (for pywidget/ios/Tests/): 7 tests. ConsoleModelsTests passed with the change on the
  runner on 12-06 (J-20261206-1105-land-chk-a5ab71-2-573337); its one red there was a test expecting the wrong order,
  fixed since and not re-run.

To finish: when the mini is at least 40% idle, one `TEST_RUNNER_FLOOD=1 tools/xc_run.sh T-7519 --here -- ...
-only-testing:PyWidgetUITests/AddWidgetTests/testFloodFrameReport test` at HEAD (the before, with XC_SIM_KEEP=1 so the
after run reuses the boot), then apply the three files, run ConsoleIntakeTests and ConsoleModelsTests, the after run,
and write both numbers on the board line and in documents/app/editor.md and its editor.svg.
{% endraw %}

</div>
