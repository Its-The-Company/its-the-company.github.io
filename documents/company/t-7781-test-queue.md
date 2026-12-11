---
layout: "default"
title: "T-7781: queue held-back test runs in order instead of turning them away"
section: "documents"
description: "tools/land_xc.py. A pre-merge check from a worker that finds no free MacBook place (the cap of in_work_cap(), 2 today) no longer exits 75 with nothing queued and expects to be asked again. With the switch on it keeps\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7781-test-queue.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-7781-test-queue.md</code></span></div><h1>T-7781: queue held-back test runs in order instead of turning them away</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 2026-12-08. From Investor an Investor, "Do A" (#325 c7517014258, 7:31 AM ET 12-08).

## What changed

tools/land_xc.py. A pre-merge check from a worker that finds no free MacBook place (the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> of in_work_cap(), 2
today) no longer exits 75 with nothing queued and expects to be asked again. With the switch on it keeps its place
and waits inside the call, up to a bound, then runs.

- Switch: `ops/land_xc_queue.json`, `{"on": false, "wait_s": 1200}`, read at every call (`queue_plan`). Absent,
  unreadable or anything but `true`: today's road, line for line (`_premerge` calls `_premerge_once` alone). It is
  a committed file, so a checkout reads the copy it has: flipping it on main reaches a worker's copy at its next
  merge of main.
- Bound: `LAND_XC_QUEUE_WAIT_S` (seconds; the file's `wait_s`; default 1200, at most 1800; 0 turns the queue off for
  that call). The job's own wait (`seconds`, up to LIMIT_S 1800) comes after, so wait plus run stays under an agent's
  3,600 s background call. (Wrong, found 12-10: xc_route.py's wait is the check's limit plus 600 s or XC_CHECK_WAIT; three
  calls ran past 3,600 s, two of them on their own budget. See After.) When the bound runs out the call exits 75 as today, one `capped` row, one `queue_wait`
  row (outcome `bound`).
- Place: the caller is written to `<git common>/xc-check/waiting.json` with its arrival time kept, its pid and a
  heartbeat at every poll (POLL_S, 20 s). It holds no lock between polls: the admission lock (T-7194 (2)) is taken
  and let go inside each pass, as before; `waiting.lock` is held for milliseconds only, to write that file.
- Order: arrival (in 5-second buckets, QUEUE_TIE_S). Callers in one bucket go by T-7531's rule: the account holding
  fewer in-work places first, then the earlier. A caller whose own job already runs its request still reads it first.
- A dead waiter lapses: its pid gone, or no heartbeat for QUEUE_FRESH_S (300 s). A caller whose parent has gone
  stops at its next poll (outcome `gone`) and leaves the queue.
- tools/merge.sh's own checks are uncapped and never wait here.
- Rows: while it waits the call writes no `capped` row (the old one a re-ask wrote each time); it writes one
  `queue_wait` row when it leaves (outcome `place`, `bound` or `gone`, `waited_s`, `polls`). A turn-away is still a
  `capped` row, now only when a bound ran out.

Known limits: a freed place can stand idle up to one poll (20 s) before its waiter notices; the order is among
callers that have the switch on (a checkout on an older base still re-asks and is judged by T-7531's rule).

Test: tests/land_xc_queue_test.py (order kept, the tie rule, a dead waiter lapses, the bound returns 75, off = the
old path, merge.sh not queued, no lock held through the wait, a gone parent).

## Before

Measured 12-08 7:40 AM ET from the main checkout's ops/metrics/land_xc.jsonl and xc_route.jsonl (all rows by `at`).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Before, scrolls sideways" style="--tw:640px" markdown="1">

| 12-07 2:00 PM to 12-08 7:00 AM ET (17 h) | count |
|---|---|
| `capped` rows (turn-aways; 75 with nothing queued) | 704 (worker 671, unknown 33; 170 name a waiter ahead) |
| in-work checks queued (`queued`, why `check`, who worker) | 111 |
| pre-merge check results read (`result`, id chk-*) | 120 (84 passed, 33 failed, 3 timed out) |
| `waited_out` rows (job queued, its caller's wait ran out) | 17 |
| xc_route answers `check waiting` (xc.sh, the caller was told to ask again) | 710 |
| xc_route answers `checked` / `ran` | 121 / 40 |
| distinct tasks turned away | 35 |

</div>


The 24 hours 12-07 7:00 AM to 12-08 7:00 AM ET: 925 `capped` rows (892 worker, 33 unknown; 185 with a waiter ahead),
162 in-work checks queued, 173 results (118 passed, 49 failed, 6 timed out), 30 `waited_out`, 934 `check waiting`,
173 `checked`, 69 `ran`, 43 distinct tasks turned away.

Read as: about 5.9 turn-aways for each check that ran (704 to 120), and each one was an agent call that returned
nothing and had to be repeated.

## After

Measured 12-10 from the main checkout's ops/metrics/land_xc.jsonl and xc_route.jsonl (all rows by `at`), with the
same counts as Before (re-run on the Before day, they give its figures exactly). The switch went on for all at
12:51:14 PM ET 12-08 (dbaff66096) and stayed on, so the window is 12-08 12:51 PM to 12-09 12:51 PM ET (24 h). The
code that ran in it was 815f93a03f's: T-7946's change (4:39 PM ET 12-09) came after the window; T-7795's and T-7796's
(12-08) sit behind switches that were off.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: After, scrolls sideways" style="--tw:960px" markdown="1">

| 24 hours | Before: 12-07 7:00 AM to 12-08 7:00 AM ET | After: 12-08 12:51 PM to 12-09 12:51 PM ET |
|---|---|---|
| `capped` rows (turn-aways) | 925 (worker 892, unknown 33; 185 name a waiter ahead) | 183 (worker 181, unknown 2): 170 bound-outs, 13 on the old path |
| per hour | 38.5 | 7.6 |
| xc_route answers `check waiting` | 934 | 194 |
| `queue_wait` rows: place / bound / gone | none (no queue) | 125 / 170 / 0 |
| median `waited_s`: place / bound | - | 1,406.6 s (job's run included, see below) / 1,193.2 s |
| in-work checks queued (`queued`, why `check`, who worker) | 162 (6.75 an hour) | 149 (6.21 an hour) |
| pre-merge check results read (`result`, id chk-*) | 173 (7.21 an hour): 118 passed, 49 failed, 6 timed out | 158 (6.58 an hour): 98 passed, 53 failed, 7 timed out |
| xc_route answers `checked` / `ran` | 173 / 69 | 138 / 62 |
| `waited_out` rows (job queued, its caller's wait ran out) | 30 (9 of them chk-*) | 15 (11 of them chk-*) |
| distinct tasks turned away | 43 | 36 |
| merge.sh's checks queued; queued to start, median (max), over those with a result | 8; 27 s (101 s), 8 of 8 | 22; 18 s (235 s), 19 of 22 |
| pre-merge check run (`result` `seconds`), median | 493.9 s | 396.5 s |

</div>


The two turn-away counts agree: `check waiting` is the `capped` rows plus the chk-* `waited_out` rows in both
windows (934 = 925 + 9; 194 = 183 + 11; the xc_route rows that carry a job id are exactly the 9 and the 11).

The 13 old-path rows (no `outcome`) all fall 12:52 PM to 1:38 PM ET 12-08, the first 47 minutes, from four tasks
(T-7800 7, T-7775 4, T-7422 1, T-7519 1): copies that had not yet merged main and still read the switch off, the
known limit above. From 1:38 PM ET 12-08 to the window's end every `capped` row is a bound-out.

Bound-outs (`queue_wait` outcome `bound`, each with its own `capped` row; same tasks and counts in both): 170 rows
from 34 tasks. T-7472 26; T-7462 16; T-7406 13; T-7836 11; T-7758 10; T-4184 9; T-7877 8; T-4477 6; T-7857 6;
T-7471 5; T-4673 5; T-7878 5; T-4186 4; T-7588 3; T-7573 3; T-7490 3; T-0866 3; T-7718 3; T-7042 3; T-7775 3;
T-7519 3; T-7666 3; T-7894 3; T-7779 2; T-7785 2; T-6937 2; T-7004 2; T-7889 2; T-7006 1; T-5797 1; T-7829 1;
T-7843 1; T-4187 1; T-7895 1. 162 ran out near the 1,200 s bound, 8 near 1,790 s (callers that set a longer bound).
At the bound-out 159 had nobody queued ahead of them (`queue_ahead` 0): they lost to the places, not to the line. In
40 of the 170 one place was held by a note with no account (`held` "None"); 19 of those 40, and 35 of all 170, read 3
live against the cap of 2. 39 of the 40 (and 39 of all 170) fell while one of merge.sh's checks was running (its
`result` row's `started` to its `at`). Merge.sh's checks queued went from 8 to 22. T-7946 found on 12-09 that land_xc
counted merge.sh's check jobs against the in-work cap and changed that; its effect is not in these figures. The other
131 bound-outs fell with no merge.sh check running (130 with every holder an account).

What `waited_s` means on a `place` row: it runs from the call's start until the call returns, and the call returns
after the job has run and its result is read (116 of 123 place rows joined to their job have the result before the
row). So the 1,406.6 s median is the wait plus the run. The wait alone, from arrival to the job's `queued` row (same
task and account, the first one inside the row's span; 123 of 125 rows join): median 817 s, p90 1,172 s, max 1,492 s.

What a waiter held up: nothing found. No waiter left as `gone`; merge.sh's checks, which never wait here, started a
median 18 s after queueing (27 s the day before). But three calls that got a place ran past the 3,600 s an agent's
background call allows, all UI-class checks (`only_testing` of 6 to 12 PyWidgetUITests classes): T-4477 (a3; queued
7:41 PM ET 12-08 after 400 s in line; no result row; its caller's job wait, 6,000 s, ran out at 9:21 PM ET; `waited_s`
6,391.8) and T-7462 twice (a2; jobs queued 6:37 AM and 7:22 AM ET 12-09 after about 1,170 s and 1,040 s in line, both
timed out, after 3,291 s and 3,076 s; the callers' job waits, 3,890 s and 3,441 s, ran out; `waited_s` 5,054.9 and
4,473.8). The `waited_out` row's `seconds` is the job wait the caller set, not time measured. Two of the three (6,000 s
and 3,890 s) were over an hour on their own check budget, with no queue; the queue pushed the third over (1,040 s in
line plus 3,441 s). "What changed" above says the job's own wait is at most LIMIT_S 1,800 s, so wait plus run stays
under 3,600 s. That was wrong: tools/xc_route.py waits the check's limit plus 600 s (2,400 s for a unit check; a UI
class's own budget, T-5872, for a UI check) or XC_CHECK_WAIT, and nothing in the queue shortens it by the time spent
in line. A board line, T-8125, takes both this and the `waited_s` meaning (tools/land_xc.py is not changed here).

The first on-spell, 8:42 AM to 10:38 AM ET 12-08, lies outside both windows and left no `capped` and no `queue_wait`
rows. In the off-spell after it (10:38 AM to 12:51 PM ET) there were 53 old-path `capped` rows and 3 `place` rows from
copies that still had the switch on.

Was the wanted result met? In form, yes after the first 47 minutes: from 1:38 PM ET 12-08 every turn-away was a
bound-out, and no caller was turned away before its bound ran out. Over the full 24 hours, no: 13 turn-aways
were not bound-outs. In effect, only partly: turn-aways fell from 925 to 183 and `check waiting` from 934 to 194 (about
one turn-away for each check read, against 5.3 the day before), but 170 bound-outs remain, each after about 20 minutes
of waiting, and distinct tasks turned away fell only from 43 to 36. No more checks finished an hour: queued 6.75 to 6.21,
results 7.21 to 6.58 (the median run itself was shorter, 494 s to 397 s). The queue changed who waits and how, not how
many places there are. 39 of the 170 bound-outs fell while a merge.sh check held a place, which T-7946 stopped counting
after this window; the other 131 fell with no merge.sh check running, which that change does not touch. Whether bound-outs fall
is T-7784's measurement.

Flip steps: one real job through it first (the file set to `{"on": true}` in one checkout only), read its `queue_wait`
row and that waiting.json lost its entry, then on for all.

## Savings (T-7784)

Odalys, 2026-12-11. Each fix's saving on its own, a day before against a day after, for an Investor #325 c7517133540.
Windows as in After: before 12-07 7:00 AM to 12-08 7:00 AM ET, after 12-08 12:51 PM to 12-09 12:51 PM ET. The first
on-spell (8:42 AM to 10:38 AM ET 12-08) is in neither. Records: the main checkout's ops/metrics/land_xc.jsonl and the
<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> tick logs ops/runs/personal-tick-a.log and -b.log. Scripts: scratch T-7784-odalys (usage.py, waits.py).

T-7782 (six at once) saved nothing: it was not kept (see its Result), so there is no after.

Turn-aways (from After, not re-derived): 925 to 183 `capped` rows, 742 fewer agent calls that came back empty. By
checkout: lanes 725 to 102, the main checkout's worktrees (`wt`) 200 to 81.

Usage. The records can't tie tokens to single calls. ops/usage.json does not exist; ops/metrics/xc.jsonl holds host
Xcode runs only (no rows in either window, in main or any lane copy), not the MacBook checks; tools/test_queue_measure.py
reads no tokens. Cost is kept per session (the tick's `cost:` line, the session's own `total_cost_usd` estimate, not
the bill), and the per-reply streams are in the lane profile, which a session can't read. Main's sessions are not in
the tick logs. What the lane sessions that ended in each window show:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Savings (T-7784), scrolls sideways" style="--tw:387px" markdown="1">

| | Before | After |
|---|---|---|
| lane sessions / replies | 106 / 9,597 | 114 / 8,824 |
| estimated spend | $466.46 | $435.64 |
| per reply, mean | $0.0486 | $0.0494 |

</div>


As arithmetic only, not a bound either way: if each turn-away cost one average reply, about $45 a day before
(925 x $0.0486) and $9 after (183 x $0.0494), about $36 a day less; the `wt` ones take the lanes' rate as a stand-in.
The lane totals' own fall ($31, 773 replies) is not read as a saving: different work, and a session is booked at its end.

Waits and whole times per request (new here; waits.py). A request is one task's asks from one checkout, turn-aways
joined to the next ask within an hour, ending at its job's `queued` row. Its first ask is a `capped` row's time
(before) or a `queue_wait` row's `at` less `waited_s` (after); its place is the job's `queued` row, never a `place`
row's `at`, which comes after the run (T-8125). Its result is the job's `result` row. Counts by this join (893 and
180 turn-aways, worker rows only) sit a little under the plan's 925 and 183.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Savings (T-7784), scrolls sideways" style="--tw:725px" markdown="1">

| per request | Before | After |
|---|---|---|
| requests / got a job / no job by the window's end + 6 h | 202 / 164 / 38 | 173 / 148 / 24 |
| turned away at least once | 153 | 71 |
| first ask to a place: median, p90, max | 410 s, 1,980 s, 5,177 s | 900 s, 4,665 s, 18,175 s |
| placed at once | 49 of 164 | 18 of 148 |
| first ask to result: median, p90, max | 1,254 s, 2,858 s, 8,401 s | 1,624 s, 5,467 s, 19,507 s |
| job start to result, median | 488 s | 386 s |

</div>


The first-ask-to-place figure counts every second without a place: time in line, bound-outs, and gaps before a re-ask.
Time in line alone on `place` rows is After's median 817 s; the 1,406.6 s `waited_s` median includes the run (T-8125).
tools/test_queue_measure.py's before-day output is not used: it reads no `capped` rows, so it shows no turn-aways.

So the queue cut empty calls, not test time. Whole times rose on the same day that places were held longer: in-work
runs p90 1,271 s to 1,827 s (time-outs 7 to 13, UI-class checks), and merge.sh's checks counted against the cap,
8 to 22 queued (slot hours 2.4 to 6.5; T-7946 stopped counting them after this window). The queue's own share of the
rise can't be separated from these.

Costs. 170 waits ended with no place (bound-outs, 34 tasks), holding calls for 57.7 hours in all (sum of their
`waited_s`). Three calls ran past the agent's 3,600 s (6,392 s, 5,055 s, 4,474 s; see After; T-8125). Requests with
no job: 38 before, 24 after.

Posted to #325 (12-11): (private)
{% endraw %}

</div>
