---
layout: "default"
title: "T-8079: 3 copy runs at once on the MacBook runner, a measured trial"
section: "documents"
description: "The forecast these numbers allow: at most 77% of the waiting hours had a place the new cap could use. But a third of the waiting happened with fewer than 2 copy runs going, so the cap did not cause it. Waiting is also\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8079-three-copy-runs.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 52 · Sat Dec 12</span><span><code>ops/plans/T-8079-three-copy-runs.md</code></span></div><h1>T-8079: 3 copy runs at once on the MacBook runner, a measured trial</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Owner: Odalys. From Investor an Investor #325 c7585922628 (12-10 7:26 AM ET, "let's test this!"), quoting T-6341's measure
(#325 c7579397075): "The waiting that's left comes from the limit of 2 copy runs on the MacBook's 4 places. Raising it
to 3 would have covered about half of today's waiting (the 57% above)."

## The change (runner 53, written 2026-12-12)

- `ops/runner_slots.json` gains `"in_work_jobs": 3`. It is the number of in-work jobs (workers' copy checks; anything
  that is not a merge's job) that may run at once.
- Two places read it, the same way: a whole number of at least 1, never above the slots. A missing field or any other
  value falls back to today's rule, parallel_jobs x runner_busy 0.85 less one (2 of 4).
  - the runner (`tools/macbook-runner/runner.py` in_work_knob, from main at each poll, runner 53);
  - each caller (`tools/land_xc.py` in_work_cap, from the caller's own checkout).
- Both had to change. The caller's own <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> turns a third request away before it ever reaches the runner, so raising
  only the runner's would have measured nothing.
- runner_busy's 0.85 in `ops/bottleneck_lines.json` is unchanged. tools/bottleneck_watch.py and the Flow panel read it.
- A merge's job is never held, as before. With 3 copy runs, a merge has one free place, not two.
- Why a knob and not a constant: going back to 2 is one line on main, read at the runner's next poll, with no new
  runner version and no self-update.
- When it goes live: the runner takes it at its first poll after updating to 53, which shows as a "check-in: updated"
  commit on origin/macbook-results. Callers take it once their checkout's base carries this commit. Until then a
  caller on an older base still stops itself at 2, which can only make the effect smaller.
- The same holds for a revert. The runner holds everyone to the new number at its next poll; callers follow as they
  rebase.

## Before: the baseline (recorded 2026-12-12 12:10 PM ET)

- Window: 2026-12-11 4:05 PM to 2026-12-12 12:00 PM ET (19.9 h). It starts at runner 52's "check-in: updated" (4:04:22 PM),
  so nothing on the runner's path changed inside it but the cap. The end is fixed: a rerun uses the same --until.
- Command (the method of T-6341's 57%), on the main checkout's records:
  `python3 tools/test_queue_measure.py --root <main checkout> --since 2026-12-11T16:05 --until 2026-12-12T12:00 --cap 2`
  plus the callers' `queue_wait` rows (event queue_wait, who worker) in ops/metrics/land_xc.jsonl, summed by hand.
  The tool's ask_to_place does not carry those waits (its p90 is 0 s), so the trial is judged on the summed waits.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Before: the baseline (recorded 2026-12-12 12:10 ET), scrolls sideways" style="--tw:640px" markdown="1">

| measure | before (cap 2) |
|---|---|
| in-work requests (the span of work) | 76 (63 got a job, 13 read a job already running) |
| requests that waited for a place | 18 of 76 |
| summed wait for a place, from queue_wait rows | 4.40 h, which is 208 s per request (median 564 s, p90 1,743 s, max 1,993 s) |
| hours someone waited (overlaps counted once) | 2.33 h |
| ...with the runner under 3 jobs, so a third copy place stays free with one kept for a merge | 77.1% (the 12-10 measure's 57%) |
| ...with in-work jobs running below the cap of 2, so not the cap's wait | 33.6% |
| give-ups (exit 75) | 0 |
| in-work job run time | median 258 s, p90 1,187 s, n 65, 0 timeouts |
| merge check: queued to start / run time | median 23 s, p90 140 s / median 872 s, p90 1,175 s, n 11, 0 timeouts |
| <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> land: queued to start / run time | median 58 s, p90 90 s / median 1,158 s, n 4, 0 timeouts |
| merges' app unit tests | median 898 s, p90 1,218 s, n 12 (11 green, 1 wait) |
| runner: jobs running on average; share of time with 3 or more | 0.9 jobs; 6.9% |

</div>


The forecast these numbers allow: at most 77% of the waiting hours had a place the new cap could use. But a third of
the waiting happened with fewer than 2 copy runs going, so the cap did not cause it. Waiting is also much lower than on
12-09 and 12-10 (2.33 h in 19.9 h, against 19.2 h in 24 h then). The week's usage was near its limit, and it resets on
Sun 12-13 at 2:00 AM ET. "About half" is therefore the test, not a promise.

## After: how it is measured

- Start: the later of runner 53's "check-in: updated" on origin/macbook-results and this branch's merge on main.
- Span of work: from the start until 76 in-work requests have been asked, the same count as before. Run
  test_queue_measure with `--cap 3` and move --until forward until in_work.requests reaches 76. Also report the first
  full 24 h after the start, for context.
- Same measures as the table, same method. Report mean jobs running beside them, because the load after the weekly
  reset will differ, and waits grow faster than load.
- Verdict, judged on the sum (T-7795: a change that moves a wait is judged on the total, not the part it shrinks):
  - "About half the waiting went": the summed wait per request falls 40% or more and the merges' waits stay inside
    the revert lines below.
  - Under 40%: say so on #325, with the numbers.
  - Either way the knob stays at 3 unless the revert rule fires.

## The revert rule (fixed before any after-data)

Set `"in_work_jobs": 2` in ops/runner_slots.json on main, and say so on #325, if the after span shows any of these.
A revert touches only that file: the tests check that the runner and the callers agree on whatever it says (absent, 2
or 3), so no test needs to change with it.
1. a job of an in-work check or a merge check stopped at its time limit (before: 0 of each);
2. in-work run time p90 over 1,365 s, merge-check run time p90 over 1,351 s, or the merges' app unit tests' median
   over 1,033 s (each the before figure plus 15%: runs slowed by load);
3. merge-check or lane-land queued-to-start p90 over 600 s (before: 140 s and 90 s). Merges now have one spare place,
   not two;
4. more than 2 merge app-unit runs ending "wait" or stopped (143), against 1 before.

The follow-up board line carries the after-measurement, the #325 report (written for the main session to post) and
this check.
{% endraw %}

</div>
