---
layout: "default"
title: "T-6165: what kept session places idle, and what changed"
section: "documents"
description: "Odalys, 12-10. Investor an Investor #325 c7255160286 (6:30 AM ET 11-29): &quot;all accounts should always have all workers busy at all times ... we should support 10+&quot;. Builds on T-6162 (ops/plans/T-6162-b-idle.md: b&#x27;s 11-29\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6165-capacity.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 38 · Sat Nov 28</span><span><code>ops/plans/T-6165-capacity.md</code></span></div><h1>T-6165: what kept session places idle, and what changed</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 12-10. Investor an Investor #325 c7255160286 (6:30 AM ET 11-29): "all accounts should always have all workers
busy at all times ... we should support 10+". Builds on T-6162 (ops/plans/T-6162-b-idle.md: b's 11-29 stop was a
sign-out, now named in the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> log) and ops/plans/t3875-merge-capacity.md (the merge road).

## Method

`python3 tools/capacity_slots.py --since "2026-11-28 00:00" --until "2026-12-10 03:00" --tsv ops/plans/T-6165-hourly.tsv`
(run in the main checkout's records). Read-only. All times ET.

- Evan's account (a) and Jeremy's (b): each session place (a, a2, a3, b, b2, b3) is in one state at a time, read from
  its own lines in ops/runs/personal-tick-{a,b}.log: **work** (session on to session ended), **land** (its branch waits
  to land: its own merge-road checks, waiting behind another lane, or red), **between** (a session ended or a branch
  landed, until the next line), **no task** (the dispatcher ticked and dealt it nothing; split by that tick's block in
  ops/runs/dispatch.log: machine limit, a line held by the file check or main's hand, a stale hand-out (below), or
  empty), **usage** (no usable reading, a 5-hour or weekly window), **no loop** (no line and no dispatcher tick for over
  an hour: sign-out, Mac asleep). A place counts only while ops/areas.json gave its account that many sessions (by
  its git history: a 2 and b 2 to 12-03 9:44 AM, a 3 from then, b 3 from 12-06 12:01 PM).
- Main account: its kept-running session's helpers, task_started to task_notification in the coordinator streams
  ops/runs/*-coord.jsonl. Those streams are kept from 12-07 2:18 PM only, so main is measured from then.
- Cross-check: ops/metrics/machine.jsonl's "sessions" count (top-level sessions on the Mac mini), sampled each minute.

Per account and per hour: **ops/plans/T-6165-hourly.tsv** (640 rows: hour, account, places, then place-hours in each
state). Per day, average sessions at work (work place-hours / 24):


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Method, scrolls sideways" data-n="2 3" style="--tw:296px" markdown="1">

| Day | a | b | main |
|---|---|---|---|
| 11-28 | 1.09 | 0.30 | not recorded |
| 11-29 | 0.73 | 0.15 | not recorded |
| 11-30 | 1.17 | 0.67 | not recorded |
| 12-01 | 1.21 | 0.59 | not recorded |
| 12-02 | 1.50 | 1.19 | not recorded |
| 12-03 | 1.22 | 1.37 | not recorded |
| 12-04 | 1.21 | 1.14 | not recorded |
| 12-05 | 1.55 | 1.28 | not recorded |
| 12-06 | 2.03 | 1.69 | not recorded |
| 12-07 | 1.94 | 1.72 | from 2:18 PM |
| 12-08 | 2.12 | 1.87 | 1.07 |
| 12-09 | 1.95 | 1.63 | 1.69 |

</div>


All three accounts together, 12-07 3 PM to 12-10 3 AM (60 hours): a median of 4.8 workers at once, at most 8.3 in an
hour, 6 or more in 19 of 60 hours. machine.jsonl agrees: since 12-06 the Mac mini averaged 4.6 to 5.0 top-level
sessions a day, at most 8, and never 10. The setting itself allows 9 (3 + 3 + 3 since 12-06 12:11 PM).

## Where the places went

Since 12-06 noon, when every account has had 3 places (a and b: 522 place-hours):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Where the places went, scrolls sideways" style="--tw:774px" markdown="1">

| State | a | b | Share |
|---|---|---|---|
| work | 173.0 h | 150.3 h | 61.9% |
| land: its branch waits to land | 65.2 h | 62.3 h | 24.4% |
| (of it: own merge-road checks / waiting / red / behind another lane) | 29.6 / 31.4 / 3.7 / 0.6 | 30.8 / 28.2 / 2.8 / 0.5 | |
| between: after a session or a land, before the next start | 20.2 h | 28.0 h | 9.2% |
| no task: empty / stale hand-out / held | 1.9 / 0 / 0.6 h | 15.1 / 2.4 / 0.5 h | 3.9% |
| no loop (signed out, asleep) | 0 | 2.4 h | 0.5% |
| usage, machine limit, tick lock | 0.1 h | 0.1 h | 0.0% |

</div>


Main, 12-07 2:18 PM to 12-10 3 AM: 79.3 helper-hours in 60.7 hours, 1.3 of its 3 places on average.

Whole window, 11-28 to 12-10 3 AM (1,412 place-hours, a and b): work 54%, land 19.5%, no task 9.9% (empty 69 h, held by
the file check or main's hand 43 h, machine limit 15 h, stale hand-out 13 h), between 9.5%, usage 4.7% (11-29 b's
stop of T-6162 and a's week on 12-04 and 12-05), no loop 2.7%.

## Causes, ranked (now: since 12-06 noon)

1. **A branch waiting to land holds a session place: 24% of a's and b's places, 1.5 places on average.** Each account
   has 3 slots and 3 sessions, so a slot whose branch is on the merge road (433 merge-road runs since 12-06 noon, 8 minutes
   each on average, or waiting for its turn) is a place no session can use. Not fixed here: a fourth slot per account needs the Claude
   settings' deny lists to name worktrees a4 and b4 (Investor-owned, Commandment 59) and the slot <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> in
   tools/personal_tick.sh. On the board as a new line.
2. **The gap between sessions: 9%.** Half of it is a few minutes of ask-and-start (median 2.7 minutes from a session
   ending or a branch landing to the next start, n = 863 since 11-28). The rest is a long tail (a quarter over 17 minutes); its largest cause found is a
   **stale hand-out**: the dispatcher counted a hand-out as a running session until its slot claimed it or 20 minutes
   passed, so a slot whose session had already ended was "running" and dealt nothing. Seen at 2:28 to 2:50 PM 12-09:
   b's slot 1 landed T-7877, then b had no session at all for 22 minutes ("b runs 1 of its 3 sessions (slot 1); no slot
   takes new work"). Measured on the dispatcher's own ticks: 46 place-hours since 11-28 (a 15, b 31), 20 since 12-06.
   **Fixed** (below).
3. **No task Jeremy's account could take: 3% (b 15 h since 12-06).** These ticks are from before 6:13 PM 12-09, when
   the areas were still a lock (b's three categories ran thin). T-7944 retired the lock that evening (any account takes
   the next line whose files are free), so no new categories are needed: the categories no longer limit what an account
   takes. Read again after 3 days on tools/capacity_slots.py.
4. **Main's places: 1.3 of 3 in use.** Main's kept-running session starts helpers by its own steps
   (ops/prompts/coordinator.md); nothing before 12-07 records them. On the board as a new line.
5. Small now: no loop 0.5% (earlier: b's sign-out 11-29, T-6162), usage 0% (earlier 4.7%), the file check 0.2%, machine
   limits 0.0% as a reason for not starting.

The Xcode limit and Mac mini load do not keep places idle: they slow sessions that are at work. Load per machine.jsonl
since 12-06: median 12 to 20, 90th percentile 49 to 78 (8 cores) with about 5 sessions. The test Mac was free 89% of
the time checks waited on 12-09 (T-7946), whose in-work cap fix and T-7071's 4 slots are in.

## What changed (this task)

- tools/dispatch.py `area_slots`: a hand-out whose slot the asking loop lists free counts for nothing (the loop lists a
  slot free only when no tick runs there, so that hand-out's tick has ended). Its line stays out of the menu until it
  is claimed or 20 minutes pass, as before, so it is never dealt twice.
- tools/dispatch.py `running_sessions` (the machine and room count): such a hand-out counts while its slot's tick runs,
  or for 120 s after it was made (PEND_GRACE_S), not 20 minutes.
- tests/dispatch_areas_test.py: the three cases that read a hand-out on a free slot as a live session now give its slot
  as running (free "2 3"), and one more case each shows the ended hand-out deals the slot again.
- tools/capacity_slots.py (new): the measurement above, to read again after each change.
- tests/capacity_slots_test.py (new): the 12-09 2:30 PM case replayed, the machine count, and the measurement on
  made-up logs.

Expected: about 35 place-hours a week back on a and b (20 in the 3.6 days of 12-06 noon to 12-10 3 AM), about 4% of
their places.
Check: `python3 tools/capacity_slots.py --since <the land time>` should show no "notask-stale" and less "between".

## What is left

- **Board line: a spare slot per account** so a landing branch holds no session place (cause 1, 24%). Needs a
  proposal through the applier for the settings' deny lists, then the slot cap. With it, 4 sessions each would make 12
  places, which is when 10+ at once becomes possible (`areas.py sessions <account> 4 --write`; the Investors asked for 6
  each "only if beneficial", #325 c7461367102).
- **Board line: main's places** (cause 4).
- **No money is asked for now.** The first limit is a setting, not a machine. If after the spare slot the Mac mini runs
  8 or more sessions and its 90th-percentile load stays over 80, a second Mac to build on would be the request, with
  those numbers; not before.

## Five places: a day's trial (T-11922, 2026-12-22)

Odalys. an Investor #503 c7950271853 (7:09 AM ET 12-22): "It is my theory that adding more macbook slots would cause work
to finish faster there than the mac mini's, even if they are slower than expected." The MacBook runs five jobs at once
for a day, at most three of them in-work, so two places stay for merges and the other jobs. The runner reads both numbers
from main's ops/runner_slots.json at each poll and each freed place. **Order:** runner 58, below, went first, with the
four places there are: on main 12:26 PM, confirmed by the MacBook 12:33 PM 12-22. The fifth place is a commit of its own
after it, one line, and the day starts there.

**The time limit (c7950590675).** An app job on the MacBook runs tools/xc.sh, as here, and xc.sh stops a run whose log
goes still (30 s after xcodebuild's end, 180 s after a suite's, 1,800 s otherwise; exit 124). So land_xc.py now asks the
most the job's kind allows (5,400 s) and the still log is what stops a run. A merge still waits 1,800 s for its result.
**Not done:** jobs made through jobs.py (the daily UI parts, xc_route.py's queue) still stop at 1.5 times their expected
time, and 17 of the 31 runs stopped with no verdict from 12-13 to 12-22 were theirs. That change goes with
failed_job_recheck.py's own guard on long runs.

**What to expect: 3 to 8% more passing work while every place is busy, and longer runs.**

- The only records at five are whole unit runs of 12-01 to 12-04: median 1,122 s against 929 s at four, 1.21 times as
  long for 1.25 times the jobs. Over 5.25 at once the work an hour fell.
- A fit of 594 passed unit runs since 12-13 says 2.27 against 2.11 at four, 8% more.
- All four places were busy 41% of the last day, so the fifth adds little for the rest of it.

**Why any job may take the fifth place.** Builds do not fill the CPU: with four jobs they are 180 of 667% (of 1,200) at
519 check-ins. One more app job slows a unit run by 30% of its time alone, a host job by 14%. In a replay of the last
day's 362 jobs (50 of them host tests the Mac mini ran that day), "at most four app jobs" gave an in-work job its result
in 23.1 minutes and "any job" in 22.3 to 23.4, against 24.1 at four places; merges came out level too. The first would
need new runner code.

**Before**, 24 hours to 7:00 AM 12-22, four places, two in-work
(`python3 tools/test_queue_measure.py --since 2026-12-21T07:00 --until 2026-12-22T07:00`):


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Five places: a day&#x27;s trial (T-11922, 2026-12-22), scrolls sideways" style="--tw:640px" markdown="1">

| Figure | At four |
|---|---|
| Passing unit work an hour (one job alone = 1), about 4 at once | 1.82 (50 runs; the day before 2.04, 21 runs) |
| The same, about 3 at once and about 2 | 1.54 and 1.33 |
| Runs stopped with no verdict | 4 of 315 |
| Merge check, queued to started | median 38 s, p90 164 s |
| Merge unit checks that ended 75 (no result in time) | 3 of 36 |
| In-work job, place to started | median 342 s, p90 1,893 s |

</div>


The in-work places (2 to 3) and the merges' suites and host tests on the MacBook also changed that morning, so the
day before is not a clean "before": compare about five with about four inside the trial's own day.

**Before, by hour of day**, four places, to 12:28 PM 12-22, when runner 57 ended (jobs by the hour they finished; a pass
is a whole job; read at 1:05 PM). In-work places: 2, and 3 from 7:11 AM 12-22. Each cell: the day from 1 PM 12-20 / the
day from 1 PM 12-21.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Five places: a day&#x27;s trial (T-11922, 2026-12-22), scrolls sideways" style="--tw:736px" markdown="1">

| Hours (ET) | App runs passed an hour | All jobs passed an hour | Time cut-offs | All four busy |
|---|---|---|---|---|
| 1 PM to 7 PM | 4.2 / 7.5 | 4.7 / 12.5 | 1 / 0 | 35% / 64% |
| 7 PM to 1 AM | 2.2 / 4.0 | 5.7 / 7.8 | 0 / 0 | 6% / 13% |
| 1 AM to 7 AM | 4.0 / 4.5 | 10.0 / 8.2 | 1 / 3 | 22% / 44% |
| 7 AM to 12:28 PM | 8.8 / 5.3 | 11.7 / 8.6 | 0 / 3 | 44% / 72% |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Five places: a day&#x27;s trial (T-11922, 2026-12-22), scrolls sideways" style="--tw:788px" markdown="1">

| 24 hours to 12:28 PM | 12-21 | 12-22 |
|---|---|---|
| Passing unit work an hour, about 4 at once | 1.87 (33 runs, 30 passed) | 1.79 (36 runs, 31 passed) |
| Time cut-offs, every kind of job (`run_seconds`, `timeouts`) | 3 | 6, five of them workers' own runs |
| Merge check, queued to started | median 30 s, p90 125 s | median 30 s, p90 180 s, one 1,859 s |

</div>


The passes an hour follow how much was asked for, not the places: app runs passed in the same hours differ up to 1.8
times between two days at four. So they stand beside the answer and do not decide it. `unit_work` leaves out UI runs; the cut-offs count them.
The longer limit reached main with runner 58, so fewer cut-offs than here is not the fifth place's doing: compare them
with the hours at four on 58, from 12:33 PM 12-22 to the start.

**After 24 hours** from the first check-in whose slots say `may_use` 5:
`python3 tools/test_queue_measure.py --since <start> --until <start + 24 h> --slots 5 --cap 3`, and write its
`unit_work` 5 beside 4 here, work an hour and stopped runs, and `run_seconds`' `timeouts` of every kind.

**The line that decides:** keep five only if passing unit work an hour at about five jobs is above that at about four in
the same 24 hours, over 40 or more runs at five, with at most 6 time cut-offs of every kind (the count of the day before,
under the shorter limits).

- 0.9 to 1.0 of four, or fewer runs: one more day, then decide.
- Under 0.9, or more than 6 cut-offs: back to four.

One day can show a loss, not prove a gain of 8%: two groups of 40 and 50 runs with no true difference come out 0.88 to
1.14 apart 9 times in 10 (4,000 resamples of the day above). The replay has five app jobs at once for only 2 to 3 hours
a day, so the first reading will likely have fewer than 40 runs and say "one more day". That is not a failed trial.
Every job that is not a merge's or a lane land's counts as in-work, the daily UI parts and host proofs too, and in-work
stays at three. So the fifth place fills only while two merge or land jobs run beside three others.

**Ends early**, at any look, when one of these holds:

- merge checks wait over 600 s from queued to started at p90, with 8 or more of them and two or more over 600 s (180 s in
  the last day at four; one check alone waited 1,859 s that morning, which with 8 checks is the p90);
- two unit runs stopped with no verdict (`stopped` in `unit_work`: the runner's limit, its poll's end or exit 124; none
  at four that day);
- more than 3 merge unit checks end 75 in 24 hours.

**Start and way back, one line each:** ops/runner_slots.json `"parallel_jobs": 4` to `5` starts it, `5` to `4` ends it,
each committed on main. The runner reads it at its next poll or freed place; running jobs finish. The limit change and
runner 58 stay.

**Room for longer runs.** A merge's 1,800 s count from the ask, so its wait for a place is in them. Of the last day's 32
merge checks at four, one took longer from ask to end (it waited 1,859 s for its place); with every run 1.21 times as long
it would have been two (the second 1,629 s, then 1,920 s). Such a merge ends 75 and asks again. The slowest lane land
(1,902 s) would take 2,300 s, inside the 2,400 s a poll keeps for it, and inside the 3,600 s a land waits unless it waits
over 1,300 s for its place (p90 now 1,084 s, the longest 1,685 s).

### Runner 58: a freed place takes the next job

At 7:49 AM ET 12-22 one job ran and six waited. The poll had begun at 5:47, and a job started only while the poll had
room for the most it may run: a whole unit run or a merge's host job until 120 minutes in, 7:47. A 63-minute UI job kept
the poll open to 7:50, and the next poll started four of the six at 7:52. Places stood empty this way for 2.2
place-hours on the last day and 1.0 a day over 3.3 days; between polls it was 1.0 and 0.7.

- A job starts while the poll has the room it needs: 2,400 s, or 1.5 times its expected seconds when that is more. Of
  1,102 land runs with a verdict since 12-13 none ran longer.
- A poll lasts up to 4 hours, not 3: the most launch.py allows.
- A waiting job past its start limit is passed over wherever it stands in the line. One behind a held in-work job
  stopped every start until the poll ended.
- No job runs past its poll's end, where launch.py would stop every job with no result. A job stopped there says
  `poll_end` in its result. A land's, a merge's or a worker's app run then runs once more, as after any time-out; other
  jobs keep their own rule for one. Since 12-12 the longest merge's host job took 1,515 s and the longest nightly run
  1,111 s, both inside the 2,400 s.
- A run whose log went still is killed by tools/xc.sh (exit 124), its tests' clean-up undone, so its Simulator is
  replaced, as after a time-out. Before, the runner took it for a plain red and the next job got the same device.

**First look, 12:33 PM to 1:15 PM 12-22** (the results branch), four places. 10 jobs started, 6 finished: 3 passed, 3 red on
their own tests, none cut off. Twice a place freed with a job waiting that could take it: the next one started 17 s and 8 s
later (12:54:27 PM to 12:54:44 PM, 1:08:48 to 1:08:56). From 1:04 to 1:11 PM one place stood empty while in-work jobs waited:
three ran, the most allowed, so that is the in-work rule and no stall. It is too early to call 58 proven. **Look again**
at two times, both counted from the poll that began 12:33 PM, if the check-in has not said `idle` since:

- **2:33 PM**, two hours in, where 57 stopped starting whole unit runs and merges' host jobs. A stall is fewer than four
  jobs running while a job the in-work rule does not hold has waited over 5 minutes. The fifth place starts after this.
- **3:53 PM**, where 58 stops starting jobs that need 2,400 s (longer UI runs sooner). Places then empty until the poll's
  jobs end, by 5:03 PM at the latest, and a new poll starts.

The last day's 312 jobs replayed: mean minutes from ask to result, in-work / merge. A model: compare rows only.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Runner 58: a freed place takes the next job, scrolls sideways" style="--tw:597px" markdown="1">

| Start rule | Four places | Five places |
|---|---|---|
| Runner 57, limits as they were | 22.2 / 11.8 | 20.8 to 22.2 / 10.4 to 10.8 |
| Runner 57 with the limit change alone | 25.2 / 12.5 | 23.4 to 24.3 / 10.5 to 11.6 |
| Runner 58 | 21.4 / 10.9 | 20.2 to 21.1 / 9.5 to 10.2 |
| A place never waits for a poll | 21.3 / 10.7 | 20.1 to 21.0 / 9.3 to 9.8 |

</div>


So the limit change must not run on runner 57. If the check-in's `update` says 58 was refused or rolled back, revert all
of T-11922's commits on main together, newest first (`git log --oneline --grep=T-11922 main`), the fifth place's too if
it is on. Once 58 is confirmed, a lower VERSION on main does not take it off the MacBook (the runner only goes up): a fix
is then 59.

A freed place cannot always take the next job: launch.py ends a poll with everything in it, and a release cannot change
launch.py. It would take a new launch.py (an Investor's install) and jobs that outlive their poll. The last row says that
is worth under half a minute a job, so it is not proposed.

## The most merges a day: six places, then seven and eight (T-11922, 2026-12-24)

Odalys. an Investor #503 c8036891990) (9:52 AM ET):
add places, and make the number easy to change. an Investor #503
c8037079028) (9:59 AM ET): "As long as the
total merge/day output increases, it's fine if individual tests take longer. Let me know what the maximum number if slots is that
allows for the most merges/day". Six places since 9:53 AM ET 12-24 (7fc1b8c6d6), three of them in-work.

**The rule is finished work an hour, not the length of a run.** The measure is `unit_work` of
`python3 tools/test_queue_measure.py --since ... --until ... --json`: passing app test work an hour by the jobs at once; 1 is one
job alone, always passing. Beside it, merge checks finished an hour while every place was in use.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: The most merges a day: six places, then seven and eight (T-11922, 2026-12-24), scrolls sideways" data-n="1 3" style="--tw:446px" markdown="1">

| Places in use | Work an hour | Runs | Window |
|---|---|---|---|
| 3 | 1.33 | 35 | 1 PM 12-22 to 9:53 AM 12-24 |
| 4 | 1.97 | 36 | the same |
| 5 | 2.60 | 167 | the same |
| 6 | not known yet | 0 | since 9:53 AM 12-24 |

</div>


- **Up:** six stays, and seven comes next, once at least 20 app runs with about six at once give more than 2.60. Seven to eight the
  same way, against the step before. The number that gave the most is the answer to an Investor.
- **Back one:** 20 runs give less than the step before, or runs end without a result because of the load.
- **Not today:** a seventh place while Build 25's screen tests run. A run stopped there costs the build more than a place gives.
- **Eight is the top:** the runner counts 8 GB a job (GB_PER_JOB) and the MacBook has 64. More would need a new runner.
- **Before the seventh:** tools/land_xc.py CHECK_SLOTS, six app checks of this clone in the line at once, has to go up.
- A higher rate at five than at four may partly come from what ran in those hours; the groups at three and four are small.
{% endraw %}

</div>
