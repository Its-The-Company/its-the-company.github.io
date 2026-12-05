---
layout: "default"
title: "T-7248 handoff (2026-12-04 21:45, lane a2)"
section: "documents"
description: "Nothing is committed. The fix, its tests and the docs are written and build (build-for-testing exit 0), but no Simulator test ran: five tries over about 35 minutes exited 75. The Mac mini&#x27;s Simulator gate is held by a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7248-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 44 · Fri Dec 4</span><span><code>ops/plans/T-7248-handoff.md</code></span></div><h1>T-7248 handoff (2026-12-04 9:45 PM, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a2)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Nothing is committed. The fix, its tests and the docs are written and build (build-for-testing exit 0), but no
Simulator test ran: five tries over about 35 minutes exited 75. The Mac mini's Simulator gate is held by a pywidget
app (pid 94514) left running since 1:53 PM in the shared iPhone 17e Simulator, and the MacBook runner had 2 of 2 slots full.

The whole change is in scratch: /Volumes/SANDISK SSD/company-scratch/T-7248-idris/all-with-fix.patch
- Fix: `TreeHeldLabel` in pywidget/ios/Shared/TreeView.swift holds a widget's VoiceOver label over any view with a
  Button in it. Each button-free part reads the widget's label; each Button keeps its own name (Roll, Flip, +1 (0), Refresh).
- Tests: `WidgetButtonNameTests` (a rule test; hosted: Dice's bundled first render, Small and Medium; Test: Taps run
  in the app's Python, Medium).
- Docs: a new paragraph in pywidget/docs/how-it-works/screens.md and the `finish` docstring in pywidget/widgets/premade/_premade.py.
- Python: widgets 846 OK, a11y 46 OK.

To finish: apply the patch (`git apply`), take `holds` out of the accessibilityLabel case for the red run, put it
back for green, then run all of `-only-testing:PyWidgetTests`, and commit as "T-7248 Idris: ..." with Plain/Evidence/ws.
{% endraw %}

</div>
