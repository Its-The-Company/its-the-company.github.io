---
layout: "default"
title: "The app test queue: measured, then widened (T-7946)"
section: "documents"
description: "python3 tools/test_queue_measure.py --root &lt;main folder&gt; --since 2026-12-09T00:00 --until 2026-12-09T15:35 (new, read-only; tests/test_queue_measure_test.py). Sources: ops/metrics/land_xc.jsonl (asks, give-ups, places\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/test-queue.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/test-queue.md</code></span></div><h1>The app test queue: measured, then widened (T-7946)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 2026-12-09. Asked by Evan (#325 c7564741001, 3:27 PM ET: "go on" the Operator's offer c7564563638).

## How it was measured

`python3 tools/test_queue_measure.py --root <main folder> --since 2026-12-09T00:00 --until 2026-12-09T15:35`
(new, read-only; `tests/test_queue_measure_test.py`). Sources: `ops/metrics/land_xc.jsonl` (asks, give-ups, places,
jobs), the job results on `origin/macbook-results` (as fetched at 3:29 PM; `ops/runs/macbook-jobs` when a result is not
there), and `ops/metrics/merge.jsonl`. Window: 12:00 AM to 3:35 PM ET, 15.6 hours.

A **request** is one session's asks (account, copy, task) from its first ask until it got a job. A re-ask after a
give-up (exit 75, "no place in the queue after ~1,200 s") counts as the same request if it came within an hour.

## Before (12-09, 12:00 AM to 3:35 PM ET)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Before (12-09, 00:00 to 15:35 ET), scrolls sideways" style="--tw:640px" markdown="1">

| What | Number |
|---|---|
| In-work requests | 149 (72 got a new job; 61 got a place and read the job already queued for the same request; 16 got nothing) |
| Requests that gave up at least once | 45, with 122 give-ups (7 requests gave up 5 times or more) |
| Re-asks after a give-up | 114 of 122; median 244 s later, p90 2,722 s, max 3.6 h |
| First ask to the job starting | median 1,012 s (17 min), p90 5,471 s (91 min), max 18,185 s (5 h) |
| First ask to the result | median 2,377 s (40 min), p90 5,688 s, max 19,494 s |
| Requests that got nothing | 16, after waiting a median 2,107 s |
| Time someone was waiting for a place | 15.2 of 15.6 hours (98%) |
| ...while the MacBook ran fewer than 4 jobs | 89% of that time |
| ...while it ran fewer than 3 | 55% |
| ...while fewer than 2 in-work checks held a place, but merge checks filled the count to 2 | **28% (4.2 h)** |
| Jobs running at once, average | 2.4 of 4 slots (in-work 18.9, merge checks 7.6, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> lands 5.3, other 6.0 slot-hours) |
| Merges' app-unit-tests | 25 runs: 15 green, 5 red, 4 ended "wait" (exit 75), 1 stopped; median 920 s |
| Merge checks, queued to start | median 38 s, p90 791 s, max 943 s |
| App merges stopped at the shell's 2 h limit | 2 (T-7878 1:51 PM, T-7894 2:09 PM) |

</div>


Job run times (started to finished, a time-out's Simulator rebuild included): in-work median 417 s (p90 2,122 s,
7 time-outs in 78); merge checks median 1,203 s (4 time-outs in 17); lane lands median 1,102 s.

**What the numbers say.** The MacBook was not full: it ran 2.4 jobs on average and had a free slot for 89% of the
time someone waited. Two things kept the waiters out:

1. **The in-work count included merges' own checks.** The per-copy limit of 2 (below) is meant for in-work checks
   only, and the MacBook's own rule (`runner.in_work_jobs`, T-7226) never counts a merge's job. But
   `tools/land_xc.py` counted every check job of the clone, merge.sh's included (the 12:15 AM <span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> row shows it:
   `live 2, held {"None": 1, "a": 1}`, "None" being a merge). For 4.2 of the 15.2 waiting hours the in-work places were
   free by the runner's rule and shut by this count. In 164 of those 248 minutes the MacBook could have started an
   in-work job at once.
2. **A give-up threw the place away.** A waiter that ran out its 1,200 s left the queue; asking again (median 4 min
   later) made it a new arrival behind everyone who came meanwhile. Seven requests went round five times or more; the
   worst waited 5 hours to start.

**Why the limit is 2.** `in_work_cap()` = slots 4 x the runner_busy line's 0.85 (Kingman: waits explode past ~85%
busy) = 3, less one slot kept for merges = 2 (T-7194, 14462e2d97; the MacBook holds the same count itself, runner 51,
T-7226). The arithmetic is sound and the runner enforces it too, so I left the number alone: raising it would need a
runner change (a runner bump) and would take the slot kept for merges.

## What changed (tools/land_xc.py)

1. **Merges no longer fill the in-work count.** A slot's note now records who asked (`who`). An in-work ask counts only
   the notes that are not merge.sh's (`in_work_note`) against the limit of 2; merge.sh's own asks still count every
   live job against the 6 refs. A note written before this change (no `who`) still counts, so the limit is never looser
   than the runner's on a guess. In-work jobs still never pass 2 of the 4 slots, so merges keep two.
2. **A waiter keeps its place across a give-up.** When a waiter leaves the queue without a place, it leaves a ticket
   in the clone's `xc-check/tickets.json` (its copy, its first arrival time). The same copy asking again within an hour
   (`QUEUE_RESUME_S`; 105 of 114 re-asks came that soon) takes its first arrival time back, so it waits where it stood.
   The ticket holds nothing while the caller is away, and it goes once the copy gets a place. The give-up line now says
   "ask again from this copy within 3600 s and you keep your place". Rows: `queue_wait` gets `resumed` and
   `since_first_s`; `capped` rows get `live_all` when merges' jobs were left out of the count.

Not changed: the limit's number, the 1,200 s bound, the MacBook's `config.json`, the runner. No Mac mini routing
(option c): the MacBook had a free slot for 89% of the waiting time, so capacity was not the limit; the rule was.

## Before and after

The "after" below is the **expected** effect, worked from the measured numbers. The real after is measured with the
same command over a full day once this is merged and the main folder runs it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Before and after, scrolls sideways" style="--tw:818px" markdown="1">

| What | Before (measured) | After (expected) |
|---|---|---|
| Waiting time when merges' checks shut the in-work places | 4.2 h of 15.2 (28%) | 0 |
| In-work runner time | 18.9 slot-hours | up to ~21.6 (+2.7 h: the 164 minutes the MacBook could have started one) |
| A re-asker's place | lost at every give-up | kept for an hour |
| First ask to start, p90 | 5,471 s | lower; I won't put a number on it before the measurement |
| Merge checks, queued to start | median 38 s, p90 791 s | may rise a little: in-work jobs now use their 2 slots when merges run |
| In-work jobs on the MacBook at once | at most 2 | at most 2 (unchanged) |

</div>


What to watch after the merge: `share_cap_filled_by_merge_checks` should fall to about 0; first ask to start
(median, p90) should fall; merge checks' queued-to-start p90 should stay under about 15 minutes. If merges wait longer,
the fix is to count merges again for in-work asks, a one-line revert (`count=None`).

## Tests

New cases in `tests/land_xc_cap_test.py` (53 pass: merge.sh's jobs leave the in-work count, older notes still count,
merge.sh's own ask unchanged) and `tests/land_xc_queue_test.py` (65 pass: a ticket kept on give-up, a re-ask ahead
of a later arrival, a lapsed or other copy's ticket ignored, a place ending it); `tests/test_queue_measure_test.py`
(12). Every suite naming land_xc was run by hand on 12-09 and passed, the real-tick ones included (land_xc_test 215,
macbook_runner_test 644, merge_queue_test 140, queue_check_test 220, xc_route_test 193, personal_pool_requeue 199,
merge_group 42, merge_side_by_side 38, personal_land via tests/run.sh, and the rest), except `batch_size_test`'s
last case, "the company's own records give a size", which reads the live records and fails the same way with the
main folder's unchanged tools (0 attempts in its window); it has nothing to do with this change.

## Open, for others to decide

- **Jobs that are not land checks count as in-work on the MacBook.** Mostly 9 direct `J-...-xc-test` jobs between 2:04 AM
  and 5:51 AM (with one xc-test-launcher, two host checks and the nightly mutants run): the runner counts them in its
  in-work 2, so land checks that had a place waited on the MacBook. Of the 249 waiting minutes when a counted in-work
  check had not started, 207 were this. Who queues them, and whether they should count, is worth a look.
- **A third in-work slot** (in-work = slots less one) would need runner 52 and a <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> on the runner_busy line. Decide
  after the real after: if waiters still wait while the MacBook runs fewer than 3 jobs, propose it then.
{% endraw %}

</div>
