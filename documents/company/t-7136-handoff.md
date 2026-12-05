---
layout: "default"
title: "T-7136 handoff (2026-12-04 19:05, lane a2)"
section: "documents"
description: "The code is on main (efde601014, 613c7c0327, 0f5e6e4a0b, b082d0acf3; LaunchWarmupsTests 7/0, PyWidgetTests green). documents/app/widget-buttons.md already documents it. The one part of &quot;done&quot; left: the tap time after\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7136-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 44 · Fri Dec 4</span><span><code>ops/plans/T-7136-handoff.md</code></span></div><h1>T-7136 handoff (2026-12-04 7:05 PM, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a2)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The code is on main (efde601014, 613c7c0327, 0f5e6e4a0b, b082d0acf3; LaunchWarmupsTests 7/0, PyWidgetTests green).
documents/app/widget-buttons.md already documents it. The one part of "done" left: the tap time after the change,
in pywidget/docs/research/L2b-refresh-triggers.md (table "Tap time, before and after T-7136", row "After").

Not measured on 12-04 19:00: the Mac mini's Simulator gate (T-5865) refused the before run with exit 75 because a
pywidget app (pid 94514) left running since 1:53 PM in the shared iPhone 17e Simulator FCC3968B counts as a Simulator
in use. Booting tap_cost.sh's private Simulator also sent the load to ~340 for about 5 minutes.

To finish: once that app is closed and the Mac is idle, run pywidget/ios/scripts/tap_cost.sh on the 27.0 runtime
before (f012f91466) and after (fbd7921029), back to back. Checkouts are ready in scratch
T-7136-idris/before and /after. Raw results to bench/t7136-tap-cost/<date>/; fill the table with ranges and medians.
{% endraw %}

</div>
