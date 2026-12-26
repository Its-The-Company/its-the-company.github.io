---
layout: "default"
title: "T-13096: merges stay on the quick checks"
section: "documents"
description: "Decided by Pernille, Friday, December 25, 2026, just after 11 PM ET. ops/merge_gate.json stays as it is (&quot;gate&quot;: &quot;quick&quot;). The same answer holds for T-13161, which asks this again for December 24 and 25."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-13096-decision.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-13096-decision.md</code></span></div><h1>T-13096: merges stay on the quick checks</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Decided by Pernille, Friday, December 25, 2026, just after 11 PM ET. `ops/merge_gate.json` stays as it is ("gate": "quick").
The same answer holds for T-13161, which asks this again for December 24 and 25.

## What the hours were

Counted by `limits()` in `tools/main_run.py` from the live rows in `ops/metrics/main_run.jsonl`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What the hours were, scrolls sideways" style="--tw:933px" markdown="1">

| Day | Red or unknown | What it was | On main until mended |
|---|---|---|---|
| December 23 | 5.9 hours | 2.3 red: a test of our own test runner expected the Mac mini's number of cores. 3.6 unknown: three full runs with no result; at least 1.7 of it was a wait for a place on the MacBook | cause not dated |
| December 24 | 4.1 hours | All red: a test still looked for a layer's name where it was before T-12386 | 3.0 hours, to 5:37 AM; the count ran on to 8:30 AM |
| December 25, to 11 PM | 9.5 hours | All red, three tests: Fog Field's fog too close to its card's color, and two tests that T-8092 and T-13128 had left behind | 4.4, 9.0 and 4.8 hours; together 5:47 AM to 8:18 PM |

</div>


- One of the five was a fault a person could see: Fog Field. The others were out-of-date tests or a test of our tool.
- **The full checks would very likely have stopped the four app reds before the merge.** They run every app unit test,
  and each of the four failed again when run alone. That is the real price of the quick checks.
- By the clock on main, December 25 was worse than the tool says: about 14.5 hours, not 9.5.
- No change was taken back. The tool named one cause (December 24) but would not take back a landing of five tasks.
- Quick checks stopped 46 tries with a red app or Python test before they merged, to 11 PM (`ops/metrics/merge.jsonl`).

## What the full checks would cost

App changes in `ops/metrics/merge.jsonl`; one landing can carry several tasks.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What the full checks would cost, scrolls sideways" style="--tw:765px" markdown="1">

| | Full, December 14 to 22 | Quick, December 23 to 25 |
|---|---|---|
| Landings a day | 0 to 37 | 35 (from 9:20 AM), 40, 62 (to 11 PM) |
| Middle time, first try to merged | 102 minutes | 94 minutes |
| Slowest tenth took more than | 21 hours | 7.4 hours |
| Middle time of the merge run that landed | 37 minutes | 57 minutes |

</div>


The busiest day on the full checks since November 20 had 44 landings. The gain is in how many land, not in how fast one
does. The days differ in load and in mending time. Not measured: the full checks at today's load, or with merge trains.

## Why quick

1. Sixty-two landings in a day is more than the full checks ever carried, and four app reds in three days were mended
   by one change each. A red main holds back no merge, and no TestFlight build is made from it.
2. an Investor, December 23, 10:37 PM (#503 c8019312724): "Merge as quickly as possible, running full tests less frequently to
   prioritize the quick checks and allow the full tests to cover multiple merges". His later message (c8072637920) is
   about Build 26 and says nothing on the checks.
3. Since 7:20 PM on December 25 a change that edits a test file runs that file's slower tests too. Three of the four app
   reds came from a landing that had edited the failing test's own file. Whether it works is not measured yet.

## What sends it back to full

Either one: **more than 3 landings in a day each break a test on main, two days running** (December 24 had 1,
December 25 had 3, so this is close); or **one crash or loss of a person's data reaches main that the full tests would have
stopped**. Hours alone don't: they also count the wait for the MacBook.

If December 26 is over the 4 hours too, the tool asks again under a new key, and the answer is the same unless one of these
is met. One fault in the tool: a question that is answered and ticked is added again at its next tick (T-13304). So T-13161
stays open until that is mended or its days pass.
{% endraw %}

</div>
