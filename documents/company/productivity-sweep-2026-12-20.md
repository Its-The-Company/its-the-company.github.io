---
layout: "default"
title: "What cut app output and raised usage: 12-07 to 12-20"
section: "documents"
description: "Fixes 2 to 5 are expected to bring an app change back under an hour from start to merge; that is a projection from the good week&#x27;s 18 to 36 minute median, not yet measured. Fix 1&#x27;s gain is unmeasured: pacing declined\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/productivity-sweep-2026-12-20.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/productivity-sweep-2026-12-20.md</code></span></div><h1>What cut app output and raised usage: 12-07 to 12-20</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-10758 and T-10730, for an Investor #503 c7889287914 (10:23 AM ET 12-20) and c7888013019 (8:59 AM ET 12-20).
Written by Odalys, about 11:30 AM ET 12-20, from the records only. Times are ET. Neither card had notes in ops/board_notes/.
Corrected 12-20 afternoon (T-10820, an Investor #503 c7891881105, 1:11 PM ET): pacing declined (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> 12:14 PM and
12:52 PM ET 12-20, #572 "A without pacing"). Fix 1 is now board steps only, and this file claims no efficiency gain
for pacing. The first version credited pacing with the long sessions' lost output and "about 150 more app changes a
week"; the records support neither.

A **point** is 1% of one account's weekly usage limit, read from the usage meter. The three accounts (main, a = Evan's,
b = Jeremy's) together get 300 points a week. An **app change** is one app merge into main (ops/metrics/merge.jsonl,
`app` true, `result` merged).

## Summary

1. **The good week was 12-07 to 12-11.** 164 app changes landed for 225 points: **1.4 points per app change**.
2. **12-13 and 12-14 spent most of the company's week in two days.** The three accounts used 231 points (77% of
   the week's 300). The costliest days line up with long sessions typed by hand, each running several workers (Ines's
   12-15 study, ops/requests/efficiency-2026-12-15.md): the premade Builder session on Evan's account, the Project
   Builder, Gallery and designer session, the Builder survey session on main, and thecompany-53 ($359.57 by its own
   record). The hand-typed share of 12-13 is unmeasured: neither the hand-typed sessions nor the automated <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span> have
   a cost record for that day, so the split between them is not known. Evan's account ran out after 1.9 days of its week, where the
   week before it lasted 5.4 days. Jeremy's ran out after 2.3 days, against 6.3. Main ran out after 4.6 days.
3. **So for most of last week no account could work.** Main's meter read 100% at 3:33 PM on 12-17, and its sessions
   were refused from 4:31 PM. The other two accounts had been out since 12-14. From then until Evan's account reset
   at 10:00 AM on 12-19, nothing could run (about 42 hours). That is why no coordinator ran from 4:31 PM 12-17 to
   10:12 AM 12-19 (T-10730's question): every account was at its weekly limit, and the 10:12 AM coordinator started on
   Evan's account as soon as its week reset. From 12-14
   to this morning, the accounts were open 35% of the hours, against 89% the week before. This is the "screeching halt"
   from 12-17. It came from the budget, not from the merge machinery. Over the two weeks, app lines landed held about
   level (120,952 against 123,238), while merged app changes fell from 198 to 74: the big hand-typed changes landed on
   12-14, and very little came after.
4. **When the accounts came back, the merge road was jammed.** Since 10 AM on 12-19, when the accounts returned,
   4 app changes have landed for 51 points or more: about **13 points per app change, 9 times the good week**. Only one app change can be checked at
   a time. Six times since 12-19 that slot was held 1 to 3 hours (11 hours in all) by a change that then failed. Each
   time the failure was the app's Python test suite for widgets running past its 10-minute limit, not a bug in the
   change. That suite grew from 847 to 1,355 tests in 10 days and kept the same limit. The MacBook test machine, which
   ran the app tests in the good week, gave few results from 12-15 until this morning's fix. Everything else
   waited: 158 "come back later" answers today, and about 11% of all recorded session spending went on commands that
   only wait and check again.
5. **The top fixes:**
   1. Run hand-typed work as short board steps that each land (approved 12-15, #543 A; landed as T-9827, 1:55 PM
      12-20). Pacing declined: every account stays at full speed until its weekly limit (12:52 PM ruling, #572 "A
      without pacing"; "No on #517" stands).
   2. Fix the widgets suite's time limit (a tool change).
   3. Keep the MacBook's places for merge checks (a tool change).
   4. Replace the "come back later" loops with a real queue run by plain code (a tool change).
   5. Run merges outside the 2-hour session limit (a tool change).

   Fixes 2 to 5 are expected to bring an app change back under an hour from start to merge; that is a projection
   from the good week's 18 to 36 minute median, not yet measured. Fix 1's gain is unmeasured: pacing declined, no
   gain is claimed for it, and board steps have no cost record yet to measure against. Each fix is listed below with
   what the records show and what is only expected.

## The numbers, day by day

Sources: app changes from ops/metrics/merge.jsonl. App lines from `git log` on main, by committer date in ET, under
merge.sh's app paths (pywidget, without docs, .md or screenshots), counting .swift/.py/.m/.h/.c code plus test files,
added plus removed. Points per account from ops/metrics/dispatch_meters.jsonl, with main's own meter points in
ops/usage.json filling 12-12 to 12-18. A meter reset counts only when the reset time moves forward by more than
12 hours: the records keep two reset stamps an hour apart, and a naive count invents points (it made 199 points of
12-11). The method gives Ines's 12-15 figures exactly (12-08 to 12-11: main 66, a 52, b 70; 12-13: 133 on a+b).
Open account-hours: out of 72 a day, the hours an account was below its weekly limit.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The numbers, day by day, scrolls sideways" data-n="2 3 7" style="--tw:1045px" markdown="1">

| Day | App changes merged | App commits | App lines changed | Open account-hours (of 72) | Points used (a+b+main) | Points per app change |
|---|---|---|---|---|---|---|
| Mon 12-07 | 41 | 92 | 20,459 | 72 | 37 (18+11+8) | 0.9 |
| Tue 12-08 | 33 | 78 | 13,436 | 72 | 37 (18+10+9) | 1.1 |
| Wed 12-09 | 31 | 62 | 14,290 | 72 | 54 (15+8+31) | 1.7 |
| Thu 12-10 | 30 | 80 | 23,167 | 69 (a out 8:35 PM) | 56 (19+14+23) | 1.9 |
| Fri 12-11 | 29 | 95 | 18,085 | 45 (a out; b out 9:03 PM) | 41 (0+38+3) | 1.4 |
| Sat 12-12 | 13 | 17 | 2,060 | 48 (a, b back 10 AM, 2 PM) | 20 (8+7+5) | 1.5 |
| **Sun 12-13 (the turn)** | 21 | 52 | 31,741 | 72 | **147** (77+56+14) | **7.0** |
| Mon 12-14 | 20 | 84 | 77,271 | 52 (a out 7:06 AM, b 9:02 PM) | 84 (15+37+32) | 4.2 |
| Tue 12-15 | 16 | 103 | 15,195 | 24 (main only) | 29 (main) | 1.8 |
| Wed 12-16 | 31 | 130 | 26,834 | 24 (main only) | 24 (main) | 0.8 |
| Thu 12-17 | 3 | 5 | 522 | 15.5 (main's meter 100% at 3:33 PM, refused from 4:31 PM) | 1 (main, at 99-100%) | 0.3 |
| Fri 12-18 | 0 | 0 | 0 | **0** | 0 | - |
| Sat 12-19 | 2 | 7 | 632 | 24 (a from 10 AM, b from 2 PM) | 25 (11+14+0) | 12.5 |
| Sun 12-20, to 11:20 AM | 2 | 4 | 498 | about 25 of 34 (see cause 5) | 26+ (6+20+main not read) | 13+ |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The numbers, day by day, scrolls sideways" data-n="2" style="--tw:1056px" markdown="1">

| Span | App changes | App lines | Points | Points per app change | Open account-hours |
|---|---|---|---|---|---|
| 12-07 to 12-11 (clean good days) | 164 | 89,437 | 225 | **1.37** | 330 of 360 (92%) |
| 12-07 to 12-13 (good week as asked, with the turn) | 198 | 123,238 | 392 | 1.98 | 450 of 504 (89%) |
| 12-14 to 12-20 11:20 AM | 74 | 120,952 | 189 + main's 12-20 | 2.55+ | 164 of 466 (35%) |
| 12-13 to 12-16 (build-up and landing) | 88 | 151,041 | 284 | 3.2 | |
| 12-19 10 AM to 12-20 11:20 AM | 4 | about 1,100 | 51+ (a 17, b 34, main not read) | **about 13** | |

</div>


How to read it. Usage is spent while work is built, and the work merges later, so a single day's ratio is noisy. Read
12-13 to 12-16 together. In lines, 12-14 was the biggest day of the period: the hand-typed sessions' large Builder
changes landed (77,271 lines in 20 merges). The fault in that stretch was not the output per point. It was that the
whole week's usage went in four days. From 12-17 on, the output collapsed while usage came back.

Main's 12-20 points are "not read": main's meter readings have failed since 6:49 AM (ops/usage.json `meter_failed_at`,
`auth_failed_at` 8:07 AM), and main's runs were recorded only in dollar estimates. Dollars appear here only for "where it
went" shares, never as the usage column.

### The merge road, app changes only (ops/metrics/merge.jsonl)


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The merge road, app changes only (ops/metrics/merge.jsonl), scrolls sideways" data-n="2 3 5 6 7 9 10" style="--tw:1031px" markdown="1">

| Day | Tries | Merged | "Come back later" (exit 75) | Failed checks | Cut by the 2-hour limit | Median minutes to merge | App unit tests on the MacBook | Kept passes reused | Most changes waiting at once |
|---|---|---|---|---|---|---|---|---|---|
| 12-07 | 75 | 41 | 26 (unit-test queue) | 8 | 0 | 18 | 67 of 75 | 60 | 1 |
| 12-08 | 103 | 33 | 59 (unit-test queue) | 8 | 0 | 20 | 94 of 103 | 95 | 1 |
| 12-09 | 135 | 31 | 5 | 82 | 4 | 30 | 39 of 135 | 32 | 4 |
| 12-10 | 45 | 30 | 3 | 8 | 0 | 36 | 29 of 45 | 21 | 3 |
| 12-11 | 36 | 29 | 1 | 4 | 1 | 31 | 28 of 36 | 20 | 2 |
| 12-12 | 21 | 13 | 6 | 2 | 0 | 25 | 19 of 21 | 19 | 0 |
| 12-13 | 59 | 21 | 7 (app turn) | 15 | 13 | 77 | 19 of 59 | 14 | 7 |
| 12-14 | 81 | 20 | 21 (app turn) | 12 | 28 | 117 | 14 of 81 | 14 | 12 |
| 12-15 | 159 | 16 | 118 (app turn) | 12 | 13 | 48 | 2 of 159 | 10 | 6 |
| 12-16 | 293 | 31 | 216 (app turn) | 23 | 23 | 35 | 26 of 293 | 21 | 11 |
| 12-17 | 4 | 3 | 0 | 1 | 0 | 19 | 4 of 4 | 2 | 0 |
| 12-19 | 7 | 2 | 1 | 3 | 1 | 54 | 5 of 7 | 3 | 0 |
| 12-20 to 11:20 AM | 176 | 2 | 158 (app turn) | 3 | 3 | 45 | 5 of 176 | 3 | 10 |

</div>


Week totals (12-07 to 12-13 against 12-14 to 12-20). "Come back later" answers: 107 against 514. Cut by the 2-hour
limit: 18 against 68. The share of tries whose unit tests ran on the MacBook: 62% against 8%.

### Machines


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Machines, scrolls sideways" style="--tw:933px" markdown="1">

| Day | MacBook jobs (failed) | Test-queue waits by workers: count, worker-hours | Python suite second runs: count, first try timed out, machine-hours |
|---|---|---|---|
| 12-07 | 243 (75, 31%) | 0, 0 | 55, 1, 3.2 |
| 12-08 | 218 (79, 36%) | 124, 44.9 | 50, 0, 2.7 |
| 12-09 | 221 (72, 33%) | 253, 93.6 | 81, 22, 7.8 |
| 12-10 | 245 (89, 36%) | 134, 42.3 | 125, 40, 15.4 |
| 12-11 | 242 (61, 25%) | 178, 60.1 | 52, 2, 2.4 |
| 12-12 | 123 (27, 22%) | 22, 7.9 | 8, 1, 0.9 |
| 12-13 | 285 (118, 41%) | 404, 155.5 | 155, 40, 15.8 |
| 12-14 | 287 (126, 44%) | 226, 85.5 | 79, 35, 14.8 |
| 12-15 | 156 (121, 78%) | 14, 2.5 | 51, 13, 5.7 |
| 12-16 | 177 (52, 29%) | 34, 10.1 | 77, 29, 13.0 |
| 12-17 | 28 (12) | 0, 0 | 7, 5, 1.6 |
| 12-18 | 13 (9) | -, - | 0 |
| 12-19 | 73 (20) | 21, 7.8 | 20, 19, 6.1 |
| 12-20 to 11:20 AM | 9 (3) | 101, 39.7 | 38, 29, 11.3 |

</div>


Sources: ops/metrics/runner_health.jsonl, land_xc.jsonl (`queue_wait`), host_second_runs.jsonl.

## The causes, ranked by cost

### 1. The week's usage went in two days, and the accounts then stood empty (largest)

The cost in usage: 231 points on 12-13 and 12-14, 77% of the three accounts' week. In time: 302 of 466 account-hours
from 12-14 to this morning had no usage left (65%), including about 42 hours with no account at all (3:33 PM 12-17 to
10:00 AM 12-19; dispatch.log logged "pick operator: none" 46, 143 and 69 times on 12-17, 12-18 and 12-19). The empty
hours are a result of the spend, not a second loss, so the cost is counted in points. From 12-13 to this morning the
accounts used 336 points (main's 12-20 not read). At the good days' 1.37 points per app change, that should have
bought about 245 app changes. 95 landed. The gap, about **150 app changes** over these 7.5 days (not a week), is an
unmeasured estimate: arithmetic from the good days' rate (336 / 1.37 - 95), not a count. The records do not show
how much of it the long sessions caused, nor how much any fix below would win back.

What changed, from log/rulings.md:
- 12-12 9:03 PM: a session that takes the Builder features builds as many as it can in one session.
- 12-13 0:29 to 0:45 AM: the Project Builder and AI Everywhere session may pause other sessions, asks for no approval,
  and keeps building until every line is done. The premade Builder session on Evan's account may pause others.
- 12-13 6:01 PM: the Gallery and designer session uses "as many subagents as it needs".
- 12-14 7:45 AM: main runs a fourth session, the Builder survey session.
- 12-14 7:47 AM, "No on #517": no account is slowed before its weekly limit.
- 12-14 6:54 and 7:00 PM: the hand-typed session thecompany-53 takes the Builder work end to end.

These sessions ran outside the board and outside the per-session cost records; the meter saw their spending only
as each account's total. Only thecompany-53 has a cost record: $359.57 at API rates, from
6:19 PM 12-14 to 10:10 PM 12-15 (ops/metrics/hand_sessions.jsonl). The Gallery session's cost is unrecorded, which is
not the same as zero. In the meter, main ran at 0.8 points an hour before thecompany-53 and 2.9 to 3.4 after it
(the 12-14 11:14 PM ruling). The personal accounts used 133 points on 12-13 alone. The Investors ended thecompany-53
at 11:16 PM 12-14 and the Gallery session at 2:52 PM 12-19 for spending faster than expected. By then the week was
gone.

### 2. The one app merge slot is held for hours, mostly by checks that fail on time and not on code

Since 11-24 only one app change can be checked at a time (T-5781), so this rule is not new. What changed is how long
each change holds the slot. The median app merge took 18 to 36 minutes in the good week, 77 on 12-13, 117 on 12-14,
and 45 to 54 since. At 117 minutes the slot can pass at most about 12 app changes a day. Three things lengthened the
hold:

- **The widgets Python suite outgrew its limit.** Each suite gets 600 seconds (pywidget/tests/run_host.py `TIMEOUT_S`).
  The widgets suite had 847 tests on 12-07, 1,087 on 12-13, 1,181 on 12-15 and 1,355 from 12-17, 60% more in 10 days.
  Since 12-19, 25 of its 34 second runs timed out on both tries, some at a load of only 6 to 11, and none named a failing
  test. From 3 PM 12-19, 10 holds of the slot ran their checks: 4 merged (3.3 hours in all) and 6 failed on app-host
  (T-8776, T-8088, T-9181 twice, T-7406, T-10128; 11.0 hours in all). Each of the 6 failures came minutes after the
  widgets suite timed out on both tries in a copy (matched by time, minutes before each red; merge rows name no copy;
  ops/metrics/host_second_runs.jsonl: 5:43 PM, 9:41 PM, 11:06 PM on
  12-19; 0:39, 4:25 and 7:17 AM on 12-20). Only one change since 12-19 failed a named test (T-10028, builder suite).
- **The MacBook stopped carrying the app unit tests.** In the good week, 63% of app tries ran their unit tests there;
  from 12-14 to today, 8%. Its job failures rose from 22-36% a day to 41% on 12-13, 44% on 12-14 and 78% (121 of 156) on
  12-15. From 12-17 it ran almost nothing until T-10701, done this morning. The 12-12 trial that gave workers' own
  test runs 3 of the MacBook's 4 places (T-8079) raised the wait per request from 208 to 832 seconds before it was
  reverted on 12-14. This morning the nightly suite and re-runs again filled its places (T-10701).
- **Kept passes and merge groups stopped saving work.** Reused passes fell from 19 to 95 a day (12-07 to 12-12) to 2 to
  21 a day. Changes checked together in a group fell from 16 to 52 a day to 2 to 29. Each lost pass means the whole check runs
  again. In this sweep the count of lost reuses is measured, but the hours they cost are not.

### 3. Waiting is paid for in session turns

Every "come back later" answer (exit 75) brings a session back to ask again. App-turn waits went from 0 (12-07 to 12-12)
to 113, 216 and 153 a day. Workers' test-queue waits came to 155.5 worker-hours on 12-13 and 39.7 in the 11 hours of
today.

tools/session_cost.py covers $2,238.90 at API rates since 12-13: 20 coordinator sessions and the 40 lane sessions
captured since 12-20 (hand-typed sessions are not in it). Of that, commands that only wait or poll cost **$256, about
11%**: `seq` $99.84, `sleep` $55.85, `date` $36.53, `pgrep` $22.18, Monitor $16.48, `inbox_wait.sh` $14.73,
TaskStop $10.84. Turns spent waking from a finished background task or worker (`<reply>`) cost a further $385
(17%). In today's lane sessions alone, waiting and polling took 16.6% of their $210.

### 4. Merges cut by the session tool's 2-hour limit

App tries cut by the limit: 18 in the good week and 68 in the bad one (28 on 12-14 alone). T-9221 (12-15 2:25 AM)
stopped the wait for the slot counting against merge.sh's own limit, but the caller's Bash limit still ends the run.
This morning T-10618 and T-7641 were stopped at 7,198 seconds, 7,191 of them spent waiting for the slot, and T-7641
again at 11:08 AM. There were also 10 "main folder dirty" refusals today.

### 5. Main stood idle on a stale reading

Main's week reset at 2:00 AM 12-20, but dispatch kept counting it at 100% from a 2,659-minute-old reading (dispatch.log
2:33 AM) until T-10702 landed at 9:09 AM. That cost about 7 hours of main's 6 places. Separately, main stops taking
work at 90% of its week (the "line 90%" in dispatch.log), so it stood from 11:03 PM 12-10 to 2:00 AM 12-13 with 10% of
its week unused.

### 6. More places waiting on the same slot

Main went from 4 places to 6 on 12-15 (1:17 PM ruling). Every account works on one feature at once (T-8188 12-11,
T-8284 12-13). The most changes waiting at once rose from 0-4 to 6-12. Extra places help only while the slot moves.
When it is stuck, they add waits (cause 3), and the Mac mini's load climbs (30 to 58 this morning, by the Operator's
reading).

Not a cause found here: the device survey (T-10496) and the Simulator-only queue (T-10488) landed on the evening of
12-19, after the fall began. Today's 101 test-queue waits partly pass through T-10488's queue, and their cost is
inside cause 3. The Sonnet review trial (T-9506) started at 10:37 PM 12-19 and is too new to judge.

## Fixes, ranked by expected gain


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Fixes, ranked by expected gain, scrolls sideways" data-n="1" style="--tw:1320px" markdown="1">

| # | Fix | Kind | Expected gain | Measured by |
|---|---|---|---|---|
| 1 | Hand-typed sessions run as board steps that each land, with no session allowed to pause others or run unlimited workers (T-9827, landed 1:55 PM 12-20). Pacing declined: no daily pace limit, and every account stays at full speed until its weekly limit. | Investor decisions, made: #543 A (12-15 10:38 AM) and #572 "A without pacing" (12-20 12:52 PM, which ends the 12-13 session rulings; "No on #517" stands). Tool change landed (T-9827). | **Unmeasured.** Pacing declined, and no efficiency gain is claimed for it. For board steps the records show only that 12-13 to 12-20 11:20 AM cost about 3.5 points or more per app change (336+ points for 95) against 1.37, and that the long sessions had no cost records, so their part in that is unknown. Main's 0.8 to 2.9-3.4 points an hour around thecompany-53 (cause 1) is a spending rate, not output per point, and is not a gain. The 150 app changes of cause 1 are an unmeasured estimate, not this fix's gain. | Points per app change, and each hand-typed step's cost in hand_sessions.jsonl (fix 9) |
| 2 | Widgets suite: split it into 2 or 3 suites, or give it its own limit (twice its measured time), and report a double timeout as "too slow", not a red, unless a test failed. | Tool change | Ends the 11 hours of failed slot holds seen since 12-19 3 PM; the slot is held about 40 to 55 minutes instead of 1 to 3 hours. | app-host reds with no failing test, per day: 0 |
| 3 | MacBook places: merge checks always get a place first, ahead of nightly runs, re-runs and copy runs (follows T-10701). App-host also goes to the MacBook when the Mac mini's load is over 20. | Tool change | Median app merge back to 18 to 36 minutes, the good week's figure, from 45 to 117: 40 or more app changes a day through the slot instead of 12 to 30. | Share of tries with unit tests on the MacBook back above 60% |
| 4 | One real queue for the app slot and the test runs, kept by plain code: a waiting change sleeps until it is called, with no exit 75 and no session turn spent asking again. A lane ends its session once its change is handed to the queue. | Tool change | Most of the $256 (11%) spent on polling, and part of the $385 (17%) spent on wakes: roughly 10 to 20% of measured session cost. | Polling share in session_cost.py summary, under 3% |
| 5 | Run merges from plain code (merge.sh --loop under the supervisor), not inside a session's 2-hour Bash call. Finish T-10700 (pass the slot on after an hour). | Tool change | The 68 cut tries of the bad week, and today's three 2-hour holds | `stopped` rows per day: 0 |
| 6 | Re-check only the conflict fix after a large landing (T-9829, approved 12-15, open). Re-measure test re-runs (T-9831, open). | Tool change | Brings back reuse of kept passes (95 a day at best, 3 today) | `reused` per day |
| 7 | Hold main's places at 4 while the median app merge is over 45 minutes. <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">Lift</span> them to 6 again once fixes 2 and 3 hold. | Rule change | Fewer waits and less Mac mini load while the slot is slow | Waiting changes at most 4 |
| 8 | **Set aside** (an Investor #503 c7892809932, 2:11 PM ET 12-20: "C, but make it the last 3% instead of 10%", card #574; T-10847): main's line moves to 97%, and past it main only lands finished work, answers the Investors and sends the reports. Was: Main's 90% stop: let main use its last 10% for merges and app work, keeping a smaller reserve. | Investor decision (it guards Build pushes, 12-16 12:30 PM ruling) | Up to 10 points of main's week | Main's week-end reading |
| 9 | Record every session's cost on every account, hand-typed ones included, before any new long session starts (T-10492 covers lanes; hand-typed sessions have no record). | Tool change | Makes the next jump visible within the day instead of after the week is gone | hand_sessions.jsonl has a cost for each row |

</div>


Fixes 2 to 5 are plain code and can be built in parallel while app work is paused. The losses they target are
measured (11 hours of failed slot holds, the median minutes to merge, $256 of polling and $385 of wakes, 68 cut
tries); the gains in their rows are expected, not yet measured. Fix 1 has the Investors' word: board steps yes
(T-9827 landed), pacing declined. It stays first by number only; its gain is unmeasured.

## Method and limits

- Week B runs to 11:20 AM 12-20. Main's 12-20 usage is not read (its meter failed this morning).
- Dollar figures are API-rate estimates from tools/session_cost.py, from main's streams and the lane captures that
  began at 4:49 AM 12-20. They cover neither the hand-typed sessions nor earlier lane sessions, so they are used here
  only as shares.
- "App lines changed" counts code and test files, added plus removed. Large landings (12-14) make it lumpy, so app
  changes merged is the better day-to-day count.
- Scripts used (plain Python, read-only) were run from a scratch folder against main's records. Every figure above can
  be recounted from the files named beside it.
{% endraw %}

</div>
