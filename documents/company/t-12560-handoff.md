---
layout: "default"
title: "T-12560 handoff: keep pictures visible on a Tinted Home Screen"
section: "documents"
description: "Left: a green run of the whole unit target on the final app code, then the finishing commit."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12560-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 63 · Wed Dec 23</span><span><code>ops/plans/T-12560-handoff.md</code></span></div><h1>T-12560 handoff: keep pictures visible on a Tinted Home Screen</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Written by the Operator, 2026-12-23 10:35 PM ET, branch personal/b2. Everything is committed; one thing is missing.

**Left:** a green run of the whole unit target on the final app code, then the finishing commit.

- The run: `XC_WHOLE_TARGET=1 tools/xc_run.sh T-12560 --local -- -scheme PyWidget -only-testing:PyWidgetTests test`.
  Three asks on the final app code, about 20 minutes each, got no place on the MacBook by 10:33 PM (exit 75, a wait).
  A fourth was started at 10:35 PM.
- What has run: at 6950d8c526, four narrowed test classes were red on two TreeNodesTests tests, whose expected pixels were
  wrong. Those were corrected in 90faa78290, and 6403037be8 added two more tests. None of these has run since.
- On green: a commit with the subject "T-12560 Idris:" (no "partial") and `Plain:`, `Evidence:` and `ws:` lines, then
  close T-12600 (the editor's Accented preview, fixed in 6403037be8, not looked at in the running app).
- On red: the fix, then a new read and `bash tools/merge.sh review --by <Name>`, since any app change voids the record.

**Done:**

- Seen on the company iPhone SE, Tinted and Clear, before and after: [`pywidget/docs/research/phone-look-tinted-pictures.md`](../amper/phone-look-tinted-pictures.html).
  The last phone look was at 90faa78290; 6403037be8 leaves the phone's drawing calls as they were (Pernille's third read).
- Docs: `documents/app/builder-blocks.md`, its Tinted section.
- Review recorded by Pernille in 7f34147df6, a pass by reading that asks for the green unit run.
- `tools/lane_landcheck.py --task T-12560` at 22:04: owned ok, rebase clean, host checks green (30 suites, 5609 tests).

**On the board from this work:** T-12592, T-12600, T-12614, T-12621, T-12622.
{% endraw %}

</div>
