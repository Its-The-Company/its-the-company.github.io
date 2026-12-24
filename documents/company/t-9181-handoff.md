---
layout: "default"
title: "T-9181 handoff"
section: "documents"
description: "Show the message box when an AI chat resumes (an Investor #503 c7701575516)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9181-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 63 · Wed Dec 23</span><span><code>ops/plans/T-9181-handoff.md</code></span></div><h1>T-9181 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Show the message box when an AI chat resumes (an Investor #503 c7701575516).

The fix is in, as a partial slice: the commit that rewrote this note. Its app and test files are byte for byte the ones
that passed on the MacBook, on an iPhone 18 Pro Simulator (`J-20261223-1711-land-chk-a5ab71-1-1658b2`: 10 run, 10
passed). Every run is in documents/app/edit-with-ai.md, under Tests. Not yet seen on an iPhone 17e; no pictures.

## Left

1. AIEditResumeUITests on the Mac mini's iPhone 17e Simulator: `tools/xc_run.sh T-9181 --here --by Idris
   --out <scratch>/green-17e.log -- -project PyWidget.xcodeproj -scheme PyWidget
   -destination "platform=iOS Simulator,id=FCC3968B-7D31-43EB-9C8B-98696CD4957F"
   -only-testing:PyWidgetUITests/AIEditResumeUITests -resultBundlePath <scratch>/green-17e.xcresult test`
2. The pictures from it: `tools/xcresult_shots.py <bundle> documents/app/edit-with-ai-seen --match t9181 --max 1300`.
   Look at each one, and link them from edit-with-ai.md, in place of "Still missing" under Tests.
3. The finishing commit, with its Plain, Evidence and ws lines, which removes this note.

Typing with the iPhone on its side, and the four other gaps edit-with-ai.md names, are T-12139's, not this task's.
{% endraw %}

</div>
