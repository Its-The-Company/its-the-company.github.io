---
layout: "default"
title: "T-7782: probe the MacBook at six jobs at once again"
section: "documents"
description: "Setting kept: 4 at once (ops/runner_slots.json unchanged). No live probe was run: the estimate above puts 6 at once at a median of about 1,550 to 1,700 s and a p90 near 1,900 s for whole unit runs, past the merge&#x27;s\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7782-six-at-once.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/T-7782-six-at-once.md</code></span></div><h1>T-7782: probe the MacBook at six jobs at once again</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 12-08. Board line T-7782 (P1, Investor an Investor "probe D", #325 c7517014258, 7:31 AM ET 12-08).
Status: planned and measured; **the switch is not prepared** (see "Estimate at 6"). Result below is empty.

## Before (4 at once, ops/runner_slots.json parallel_jobs = 4)

Sources: ops/runs/macbook-jobs/*/result.json (200 jobs, 12-07 10:36 AM to 12-08 7:32 AM ET, 20.9 h; older job
folders are gone, so the 48 h view is only available for merge.jsonl and land_xc.jsonl), ops/metrics/land_xc.jsonl,
ops/metrics/merge.jsonl. ops/metrics/xc_route.jsonl rows say where a run went, not how long it took; not used for times.
"Whole unit run" = an xc-test that executed 3,000 or more tests (4,326 to 4,479 now; 3,611 on 12-04).
Seconds are the job's own run seconds as the runner records them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Before (4 at once, ops/runner_slots.json parallel_jobs = 4), scrolls sideways" style="--tw:640px" markdown="1">

| Measure (12-07 10:36 AM to 12-08 7:32 AM ET) | Value |
|---|---|
| Whole unit runs that finished | 74 (67 passed, 7 failed on test failures) |
| Passed run time, median / p90 / max | 1,099 s / 1,272 s / 1,470 s |
| Timeouts of a whole unit run | 1 certain: 12-07 11:44 AM, 1,210 s, at the old 1,200 s limit (before T-7671 raised it); none since at 1,800 s |
| Other timeouts (UI classes, not the unit suite) | 6, e.g. 1,805 s at 4 at once on 12-07 9:13 PM, 3,302 s on 12-08 4:20 AM; one more (1,707 s, 12-07 12:25 PM) is of unclear kind |
| Good whole unit runs an hour | 3.2 (67 over 20.9 h); this is demand, not capacity: median jobs at once over a run was 2.7 |
| Merge unit check (merge.jsonl "app-unit-tests", green, 24 h) | 26 green, median 892 s, p90 1,146 s, max 1,220 s; 48 h: 57 green, median 918 s, max 1,510 s |
| In-work turn-aways (land_xc.jsonl "<span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span>", cap 2) | 920 rows in 24 h = 38 an hour (2,147 in 48 h); a row is one poll, the distinct asks (task, account, tests) are 123 in 24 h = 5.1 an hour |

</div>


Run time grows with how many jobs share the runner. Jobs at once measured as the average overlap of all jobs over each
run (not the result's "parallel", which counts only at start):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Before (4 at once, ops/runner_slots.json parallel_jobs = 4), scrolls sideways" data-n="1 2" style="--tw:293px" markdown="1">

| Average jobs at once | Runs | Median s | Max s |
|---|---|---|---|
| 1.5 | 5 | 1,001 | 1,060 |
| 2.0 | 17 | 1,046 | 1,195 |
| 2.5 | 20 | 1,097 | 1,260 |
| 3.0 | 21 | 1,107 | 1,293 |
| 3.5 | 9 | 1,272 | 1,470 |
| 4.0 | 2 | 1,467 | 1,467 |

</div>


12-07 8:00 PM to 10:30 PM (jobs at once 3.2 to 3.9): 13 whole unit runs, 1,086 to 1,470 s, six of them over 1,200 s.
The 4 slots already show the knee 12-04 found at 5.

## Estimate at 6

Two ways, both with wide error:

1. Ratio from 12-03/12-04 (T-7071, same records method): at 4 or fewer jobs at once the median was 844 s; at over 5 at
   once it was at least 1,200 s (19 of 37 stopped at the limit, so the real median is cut off from above), a ratio of
   1.42 or more. Today's suite is 24% larger (4,470 against 3,611 cases) and today's runs at 2.5 to 3 at once have a
   median of 1,100 s (844 x 1.24 = 1,047 s, so the scaling holds). 1,100 s x 1.42 = **1,560 s or more at the median**.
2. <span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span> to today's runs: seconds = 758 + 140 x jobs at once (residual sd 80 s, 74 runs), 1,527 s at 5.5. The bins above
   bend upward past 3 (1,107 -> 1,272 -> 1,467), so the straight line likely understates: read it as the floor.

At 6 slots the busy hours would sit near 5 to 6 at once. My estimate: median 1,550 to 1,700 s, p90 about 1,900 s, so
**a fifth or more of whole unit runs past 1,800 s** (spread between runs of the same load is 12 to 18% at p90 over the
median on both days; the 12-04 over-5 runs were cut at 1,200 s, so the tail is unseen). Build time also grows (build
median 398 s, up to 672 s at 6 builds on 12 cores on 12-04).
Uncertainty: the overlap proxy counts UI and narrowed jobs as one job like any other; the suite grew 3% during the
window; there is no record at 5 or 6 since 12-04. A fair range for the median at 6 is 1,400 to 1,800 s.

Throughput does not cover it. At saturation, jobs an hour is slots x 3,600 / run seconds: 4 x 3,600 / ~1,400 = ~10; 6 x
3,600 / 1,600 = ~13.5 if nothing times out, and about 10 if a quarter time out (each costs the run plus a rerun and an
18-minute Simulator rebuild). Good runs an hour at 6 would at best equal 4, and on today's demand (3.2 an hour) the
runner is not the binding limit on average; the turn-aways come from the in-work cap (in_work_cap(): 4 slots -> 2; 6 -> 4).

**Call: 6 would likely time out. The stop rule "any unit run over 1,500 s" would trip within the first hour (at 4 it already
came within 35 s of it four times: 1,466 to 1,470 s). I have not prepared the switch commit.** FIT_SLOTS = 4 in
tools/land_xc.py and tests/land_xc_test.py would also need to move for a switch to merge; that is a code change, not only
the JSON.

## Probe plan (if the Operator or the Investor wants it anyway)

Not run. Written so it can be started in one step.

1. Pick a quiet moment; note the time. Change ops/runner_slots.json parallel_jobs 4 -> 6, FIT_SLOTS 4 -> 6 (tools/land_xc.py,
   the tripwire in tests/land_xc_test.py), and extend the file's note (why, the probe, the stop rules). Merge with
   tools/merge.sh; the Operator watches.
2. Window: 2 to 3 hours of normal merges and in-work checks (aim at 12 or more whole unit runs; at 3.2 an hour that is
   about 4 hours, so extend to 4 hours if fewer than 10 ran).
3. Stop rules, checked on every finished whole unit run (ops/runs/macbook-jobs result.json, and merge.jsonl): any whole
   unit run over 1,500 s, or any timeout of a unit run or an in-work check -> parallel_jobs back to 4 at once (and
   FIT_SLOTS), by the same road, and write down the time.
4. Compare, same method as "Before": whole unit run median / p90 / max; timeouts; good whole unit runs an hour (passed,
   per window hour); in-work turn-aways an hour (capped rows and distinct asks); merge unit check seconds; jobs at once
   by overlap. Keep 6 only if good runs an hour do not drop and nothing times out (the board line's rule).
5. A quality number beside the cost: failed runs by cause (test failures against runner-induced ones: timeouts, Simulator
   rebuilds) before and after.

A cheaper middle step, if wanted: 5 at once (the fit gives ~1,460 s at 5, about at the 1,500 s stop rule, so it would
probably be stopped too). Another lever that does not touch the runner: the in-work cap (turn-aways are the cap's), as a
separate measure.

## Result

Setting kept: 4 at once (ops/runner_slots.json unchanged). No live probe was run: the estimate above puts 6 at once at a
median of about 1,550 to 1,700 s and a p90 near 1,900 s for whole unit runs, past the merge's 1,800 s limit, while
runs at 4 already reach 1,470 s; good whole-unit runs an hour would at best match 4 (3.2 an hour now, which is demand,
not capacity). Both settings' numbers are in "Before" (4, measured 12-07 10:36 AM to 12-08 7:32 AM ET) and "Estimate at 6".
Decided by the Operator 12-08 7:38 AM ET on these numbers and told to an Investor on #325 (c7517155984). The turn-aways
(5.1 distinct asks an hour) come from the per-clone in-work cap, so T-7781 (the queue) is the lever, and the cap a
separate measure after it.

T-7784 (12-11): saved nothing, as it was not kept (4 at once, above); there is no after to measure. Reported on #325
(c7627334004).
{% endraw %}

</div>
