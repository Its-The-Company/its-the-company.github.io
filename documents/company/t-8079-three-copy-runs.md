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

## After: rules for the sum (T-8360, written 2026-12-14 3:10 AM ET, before the 76-request sum)

The before window had none of the three cases below, so none of these rules moves its 4.40 h. A partial after sum
(the first 48 requests) had been seen when they were written, so the verdict is given under each alternative too: if
they agree, the rule did not decide it; if they differ, the report says so.
- Re-asks. Every `queue_wait` row is one stretch of waiting, from that ask to its end (tools/land_xc.py: `waited_s`
  runs from the ask's own start). The sum takes `waited_s` of every row, "place", "bound" (a give-up, exit 75) and
  "gone" alike, and never `since_first_s`, which re-counts the stretches the earlier rows already carry. The minutes
  between a give-up and the re-ask are in no row; they are reported beside the sum (test_queue_measure's
  seconds_without_place_between_asks), not inside it.
- Window start. A row counts whole when its `at` falls in [start, until), as the before window counted its 3 rows
  that began before 4:05 PM. The figure clipped at the window's start is given beside it, for both windows (before
  clipped at 4:05 PM: 3.96 h, 188 s a request).
- Callers. Every `queue_wait` row counts, whoever the caller (`who` "worker" or "unknown"): merge.sh's checks never
  queue (land_xc queue_plan), so every row is an in-work wait, and test_queue_measure counts "unknown" callers among
  the 76. The "worker" rows alone are given beside it.
- The 76. The until is the first row time (+1 s) at which test_queue_measure's in_work.requests reaches 76, found row
  by row, not by minute. The same [start, until) bounds the queue_wait sum.
- The first full 24 h (12-14 12:00 AM to 12-15 12:00 AM ET) can't be measured before 12-15; it is reported then.

## After: measured (T-8360, 2026-12-14 4:30 AM ET)

- Window: 2026-12-14 12:00 AM to 4:23:11 AM ET (4.39 h): the first 76 in-work requests (75 at 4:23:10, 76 at
  4:23:11). Start per the handoff: the later of runner 53's check-in and T-8079's merge on main.
- Command, on the main checkout's records (the tool there is byte for byte this checkout's):
  `python3 tools/test_queue_measure.py --root <main checkout> --since 2026-12-14T00:00 --until 2026-12-14T04:23:11 --cap 3`
  plus every `queue_wait` row in ops/metrics/land_xc.jsonl with its `at` in that window, by the rules above.
  The before column is the same script over the before window (`--cap 2`); it reproduced every figure above on 12-14.
  Five cells of this table moved when it was rerun on 2026-12-20 (see "Rerun on 2026-12-20" below); they are
  corrected here.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: After: measured (T-8360, 2026-12-14 4:30 AM ET), scrolls sideways" style="--tw:960px" markdown="1">

| measure | before (cap 2, 19.9 h) | after (cap 3, 4.39 h) |
|---|---|---|
| in-work requests | 76 (63 got a job, 13 read a running one) | 76 (42 got a job, 31 read a running one, 3 none by the end) |
| requests that waited for a place (not placed at once) | 18 of 76 | 44 of 76 (38 with a queue_wait row) |
| summed wait, from queue_wait rows | 4.40 h, 208 s a request | 17.56 h, 832 s a request (45 rows: 32 place, 13 give-up; median 1,208 s, p90 2,354 s, max 2,831 s) |
| ...clipped at the window's start | 3.96 h, 188 s a request | 16.31 h, 773 s a request |
| ..."worker" callers only | 4.40 h, 208 s | 17.16 h, 813 s (1 "unknown" row, 1,433 s) |
| ..."place" rows only (the before had no other kind) | 4.40 h, 208 s | 13.19 h, 625 s |
| give-ups (exit 75) | 0 | 13 (13 requests, one each); minutes between a give-up and the re-ask, not in the sum: median 189 s, max 712 s |
| hours someone waited (overlaps counted once) | 2.33 h | 3.98 h (91% of the window) |
| ...with the runner under 3 jobs | 77.1% | 16.2% |
| ...with in-work jobs running below the cap | 33.6% (cap 2) | 79.3% (cap 3) |
| in-work job run time | median 258 s, p90 1,187 s, n 65, 0 timeouts | median 496 s, p90 1,437 s, n 43, 0 timeouts |
| in-work: place to start on the runner | median 24 s, p90 102 s | median 186 s, p90 746 s |
| merge check: queued to start / run time | median 23 s, p90 140 s / median 872 s, p90 1,175 s, n 11, 0 timeouts | median 63 s, p90 876 s / median 958 s, p90 1,103 s, n 8, 0 timeouts |
| lane land: queued to start | median 89 s, p90 100 s, n 5 | none in the window |
| merges' app unit tests | median 898 s, n 12 (11 green, 1 wait) | 1,093 s, n 1 (green); 1 app merge stopped (143) |
| runner: jobs running on average; share of time with 3 or more | 0.9; 6.9% | 3.0; 82.1% |

</div>


One job of the "other" kind (not an in-work or merge check, so outside revert line 1) stopped at its limit (before: 1 too).

**Verdict: the summed wait per request did not fall; it rose from 208 s to 832 s, four times as much.** It rose under
every alternative of the rules (clipped 188 to 773 s; "worker" only 813 s; "place" rows only 625 s; the give-up gaps
would only add to it), so the rules did not decide it. The load is not the before's: after the weekly reset the
runner averaged 3.0 jobs against 0.9, and had 3 or more running 82% of the time. The trial therefore can't say what 3
copy runs do on a quiet day. It does say that on a busy night the third copy place did not shorten the waits: 79% of
the waiting happened with fewer than 3 in-work jobs running, while placed jobs waited longer for a place on the runner
itself (place to start p90 746 s against 102 s).

**Revert rule, judged on all 76: it fires.**
1. Time-outs of in-work or merge-check jobs: 0 and 0. Not met.
2. In-work run time p90 1,437 s, over the 1,365 s line: met. Merge-check run p90 1,103 s (line 1,351 s): not met.
   Merges' app unit tests median 1,093 s, over the 1,033 s line, but on 1 run.
3. Merge-check queued-to-start p90 876 s, over the 600 s line (n 8): met. Lane land: none in the window.
4. Merge app-unit runs ending "wait" or stopped: 1 (the 143), not over 2. Not met.

So `"in_work_jobs": 2` is set in ops/runner_slots.json (commit 1852401bdc, on main at 10:29 AM ET 12-14). The runner
takes it at its first poll after that; callers as they rebase.

### The first full 24 h, for context (T-8360, measured 2026-12-20)

The method asks for the first full 24 h after the start, 12-14 12:00 AM to 12-15 12:00 AM ET. It mixes the two limits:
the revert (commit 1852401bdc) reached main at 10:29:05 AM ET 12-14 and the runner reads main's ops/runner_slots.json
at every poll (its next commits on origin/macbook-results are at 10:29:14 AM and 10:30:17 AM), so the day is split at
10:30 AM. Callers on older bases kept their own cap of 3 for a while after; the runner held them to 2. This is context
only: it does not re-judge the verdict or the revert, which were fixed on the 76.

Commands, on the main checkout's records (the tool unchanged since 12-12: `git log --since=2026-12-12 --
tools/test_queue_measure.py` is empty):
`python3 tools/test_queue_measure.py --root <main checkout> --since <S> --until <U> --cap <C> --json`, with
(S, U, C) = (2026-12-14T00:00, 2026-12-15T00:00, 3), (2026-12-14T00:00, 2026-12-14T10:30, 3) and
(2026-12-14T10:30, 2026-12-15T00:00, 2); and for the sums, every `queue_wait` row of ops/metrics/land_xc.jsonl with
`at` in [S, U), `waited_s` summed over all outcomes and callers and divided by the tool's in_work.requests
(the reader below, the same rules as above; over the before and the 76 windows it gives 4.40 h / 76 and
17.56 h / 76 again):

```
python3 -I - <main checkout>/ops/metrics/land_xc.jsonl <S> <U> <requests> <<'PY'
import json, sys, datetime as dt
path, a, b, req = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
ET = dt.timezone(dt.timedelta(hours=-5))
A, B = (dt.datetime.fromisoformat(x).replace(tzinfo=ET) for x in (a, b))
rows = [r for r in (json.loads(l) for l in open(path) if '"queue_wait"' in l)
        if r.get("event") == "queue_wait" and A <= dt.datetime.fromisoformat(r["at"]) < B]
tot = sum(r["waited_s"] for r in rows)
place = sum(r["waited_s"] for r in rows if r.get("outcome") == "place")
print(len(rows), round(tot / 3600, 2), "h", round(tot / req), "s a request; place rows", round(place / req), "s")
PY
```



<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The first full 24 h, for context (T-8360, measured 2026-12-20), scrolls sideways" style="--tw:1280px" markdown="1">

| measure | 12:00 AM to 10:30 AM (limit 3, 10.5 h) | 10:30 AM to 12:00 AM (limit 2, 13.5 h) | whole 24 h |
|---|---|---|---|
| in-work requests | 161 | 156 | 317 |
| summed wait, queue_wait rows | 38.81 h, 868 s a request (99 rows: 68 place, 31 give-up) | 46.73 h, 1,078 s a request (127 rows: 76 place, 51 give-up) | 85.54 h, 971 s a request (226 rows) |
| ..."place" rows only | 637 s a request | 688 s a request | 662 s a request |
| give-ups (exit 75) | 31 | 51 | 82 |
| hours someone waited (overlaps once) | 8.48 h | 11.44 h | 19.93 h |
| ...with in-work jobs below the window's limit | 63.8% (of 3) | 29.5% (of 2) | 84.6% (of 3) |
| runner: jobs on average; share with 3 or more | 3.1; 86.2% | 3.0; 73.0% | 3.1; 78.8% |
| in-work job run time | median 553 s, p90 1,506 s, n 93, 2 timeouts | median 720 s, p90 1,680 s, n 87, 2 timeouts | median 602 s, p90 1,586 s, n 179, 4 timeouts |
| merge check: queued to start | median 108 s, p90 316 s, n 18 | median 24 s, p90 649 s, n 62 | median 28 s, p90 649 s, n 80 |
| lane land: queued to start | median 22 s, p90 25 s, n 2 | median 40 s, p90 1,457 s, n 7 | median 25 s, p90 1,457 s, n 9 |
| merges' app unit tests | median 1,093 s, n 3 (3 green) | median 1,118 s, n 14 (10 green, 3 stopped, 1 red) | median 1,115 s, n 17 |

</div>


What it says: taken at face value, the wait a request was about 24% higher after going back to 2 (1,078 s against
868 s), with nearly the same mean load (3.0 against 3.1 jobs), which points towards 3, not 2. But the two halves differ
in more than the limit: merge checks 62 against 18, the time of day, and callers on older bases still at 3 after
10:30 AM; in-work jobs timed out in both (2 and 2). So the day can't separate the limit's effect from those. It does
not change the verdict, which is judged on the 76 against the before (no 40% fall at 3; it rose fourfold), and the
revert stays, because its rule, fixed in advance, fired on the 76. Whether 3 helps at a steady high load is open.

### Rerun on 2026-12-20 (T-8360)

The same commands over the same windows, rerun on 2026-12-20, match the 12-14 table on every figure the verdict and
the revert rule use (summed waits 4.40 h and 17.56 h; in-work run p90 1,437 s; merge-check queued p90 876 s; 0
timeouts of in-work or merge-check jobs). Five cells had moved with the tool unchanged; the cause is not traced (late
rows after 4:30 AM 12-14 could explain the after cells, but not the before's lane land, whose window closed 12-12).
They are corrected in the table above:
- after: place to start median 183 s, p90 688 s, now 186 s, 746 s;
- after: jobs running on average 2.9, now 3.0 (3.01); share with 3 or more 73.8%, now 82.1%;
- after: share of waiting with the runner under 3 jobs 25.4%, now 16.2% (the field the before's 77.1% comes from,
  share_fewer_than_slots_less_one_running);
- before: lane land queued to start median 58 s, p90 90 s, n 4, now median 89 s, p90 100 s, n 5. The "Before" table
  above keeps its 12-12 figures as recorded.
- The before's 208 s a request is 15,850 s / 76 = 208.6 s, given as 208 since 12-12.
The #325 text below carries 3.0 jobs. It was not posted before this correction: no record in log/, and none of
#325's 2,326 comments on 2026-12-20 (`gh issue view 325 --comments`, read only) holds "3-copy-runs trial" or "832 s".

### #325 report (for the main session to post)

> The 3-copy-runs trial is measured, and it didn't pay: we're going back to 2.
>
> The first 76 in-work test requests after the change came in Mon Dec 14, 12:00 AM to 4:23 AM ET. Waiting for a
> place on the MacBook came to 832 s a request, against 208 s a request before (Dec 11, 4:05 PM to Dec 12,
> 12:00 PM ET, the first 76 requests then, at a limit of 2). That is four times as much, not the 40% drop we set as
> the test. It rose under every counting rule we set out, whichever we used.
>
> A fair caveat: this was a much busier night. After the weekly usage reset the MacBook ran 3.0 jobs on average,
> against 0.9 before. So we can't say what 3 would do on a quiet day. On a busy one it didn't help: most of the
> waiting happened while fewer than 3 copy runs were going.
>
> Our revert rule, written before the trial, fired on two counts:
> - copy runs got slower under the load (p90 1,437 s, over the 1,365 s line);
> - a merge's check waited 876 s to start (the line is 600 s).
>
> No copy run or merge check hit its time limit in those 76. The setting went back to 2 in ops/runner_slots.json on
> Dec 14 at 10:29 AM ET, and the MacBook reads it at every check.
>
> For context, the whole of Dec 14 (12:00 AM to 12:00 AM ET): the load stayed near 3 jobs all day, and after the
> switch back to 2 at 10:30 AM the waits were about 24% higher, 1,078 s a request against 868 s before. Taken at face
> value that points towards 3. But the afternoon also had more than three times the merge checks (62 against 18), so
> that day can't separate the limit's effect. The revert stands because its rule fired, not because 2 was shown
> better; whether 3 helps under steady heavy load is still open.
>
> Method and full table: ops/plans/T-8079-three-copy-runs.md, "After: measured".
{% endraw %}

</div>
