---
layout: "default"
title: "T-7973 handoff (2026-12-14 08:24, lane-b2, Idris)"
section: "documents"
description: "Paused: the run never started. 11 tries 06:40-08:24, each exit 75 from the load gate (T-5865: Mac mini 0-34% idle, under the 40% line). Disk gate never fired. Nothing saved, nothing committed for the task."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7973-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 54 · Mon Dec 14</span><span><code>ops/plans/T-7973-handoff.md</code></span></div><h1>T-7973 handoff (2026-12-14 8:24 AM, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-b2, Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paused: the run never started. 11 tries 6:40-8:24 AM, each exit 75 from the load gate (T-5865: Mac mini 0-34% idle, under the 40% line). Disk gate never fired. Nothing saved, nothing committed for the task.

Ready to run when the mini is idle (from the worktree root, after `xcodegen generate` in pywidget/ios):

    tools/xc_run.sh T-7973 --here --out <scratch>/run1.log -- -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -resultBundlePath <scratch>/run1.xcresult -only-testing:PyWidgetUITests/ChessDesignUITests -only-testing:PyWidgetUITests/WidgetKitCheckTests/testZChessGotFromTheGalleryPlaysOnALargeWidget test

Scratch: `python3 tools/scratch.py new T-7973 --worker Idris`. Then extract chess-layers, chess-layer-edited, chess-got-0/1/2 with `xcrun xcresulttool` into ops/evidence/T-7894/ and look at each.

Checked without a run: both screenshot helpers use `.keepAlways`; documents/app/builder-canvas.md still names Chess first, now at line 2506.
{% endraw %}

</div>
