---
layout: "default"
title: "T-8360 handoff (paused 2026-12-14 01:18 ET, lane a, Odalys)"
section: "documents"
description: "Not done; nothing committed for the measure. The window (from 2026-12-14 00:00 ET) held 24 of the 76 in-work requests at 01:18 (tools/test_queue_measure.py --since 2026-12-14T00:00 --cap 3, main checkout): 22 in the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8360-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 54 · Mon Dec 14</span><span><code>ops/plans/T-8360-handoff.md</code></span></div><h1>T-8360 handoff (paused 2026-12-14 1:18 AM ET, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a, Odalys)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Not done; nothing committed for the measure. The window (from 2026-12-14 12:00 AM ET) held 24 of the 76 in-work
requests at 1:18 AM (`tools/test_queue_measure.py --since 2026-12-14T00:00 --cap 3`, main checkout): 22 in the
first 0.9 h (mostly backlog), then 2 in 25 min (~5 an hour). Take it up once 76 have accrued, several hours on.

Partial sample, not a verdict (the revert rule is judged on the full 76): in-work run p90 1,389 s against the
1,365 s line (n=11), to watch; merge-check queued p90 254 s (line 600 s); one merge app-unit run stopped
(rule: over 2); no time-outs; runner load averaged 3.0 jobs (0.9 before). ops/runner_slots.json stays at 3.

For the measure:
- The script in scratch `T-8360-odalys/` (qw.py, count.sh; `python3 tools/scratch.py new T-8360 --worker Odalys`)
  reproduces the before window's 4.40 h summed wait exactly.
- Since 12:00 AM some `queue_wait` rows are re-asks (`resumed`) whose `waited_s` covers only the latest stretch;
  waits begun before 12:00 AM cross the window's start (T-8636's does). The before window had no re-ask rows, so
  write a rule for them in the plan before summing the after window.
- Callers a2 and a3 carry the merge.
{% endraw %}

</div>
