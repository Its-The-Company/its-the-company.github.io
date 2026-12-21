---
layout: "default"
title: "T-11330: Simulator runs and the Mac mini&#x27;s heavy slots"
section: "documents"
description: "Odalys, 12-21. Ask: an Investor #503 c7914694338 (9:07 AM ET): &quot;Why are simulators running on the Mac Mini? The macbook should be preferred. Also why did the app host check take 4302s? We need to fix this at the root.&quot;\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11330-mac-mini-slots.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-11330-mac-mini-slots.md</code></span></div><h1>T-11330: Simulator runs and the Mac mini's heavy slots</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 12-21. Ask: an Investor #503 c7914694338 (9:07 AM ET): "Why are simulators running on the Mac Mini? The macbook should
be preferred. Also why did the app host check take 4302s? We need to fix this at the root." The coordinator added at 9:19 AM
(whether to open more MacBook slots) and a second app host check, T-9887's group (3,364 s).

All figures are since 12-21 12:00 AM ET to about 9:20 AM ET, read from the main folder's records (ops/metrics/xc_route.jsonl,
land_xc.jsonl, land_host.jsonl, merge.jsonl, ops/runs/macbook-jobs/*/result.json, the heavy-run slot's waits.jsonl). The
scripts that computed them are not in the repository; the figures are one read each of those files, so a late row can move a
count by one. Where a record does not exist (see "What the records cannot say") the plan says so.

## Measured

### 1. Where Simulator runs ran, and why

MacBook (runner 56). 54 xc-test jobs started in the window (99 jobs in all: 40 host-suite, 5 app-host).
- In-work checks (who worker): 23 results (16 passed, 7 failed). Created to started: median 133 s, p90 478 s, max 511 s. Run
  time: median 329 s, max 1,355 s.
- Merge checks (merge.sh): 14 results. Created to started: median 20 s, p90 96 s, max 146 s. Run: median 880 s.
- The host-suite jobs of merges (host-chk): 49 results, queued to started median 21 s, p90 67 s, max 260 s.
- Before an in-work check gets a place it waits in the queue (land_xc "queue_wait"): 18 waits, median 1,237 s, p90 2,122 s,
  max 2,453 s, 17 of 18 over 600 s. That is the wait on the MacBook that Evan asked for; it is the in_work_jobs <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> (2) and the
  places held by jobs queued but not started (the two "capped" rows: held b 1, main 1), not a fall back to the Mac mini.

Mac mini. xc.sh logged 58 Simulator gate rows (ops/metrics/xc_route.jsonl, answer "gate"): 7 are rechecks with the lock held,
51 are decisions, 39 for the MacBook and 12 for the Mac mini (9 passes, 3 turned away). Why the 39 went to the MacBook:
19 "the Mac mini is busy" (another xcodebuild or Simulator run there), 19 "the Mac mini's CPU is under 40% idle", 1 "the
MacBook is not 1.25 x slower". Why the Mac mini got the rest: every one was a kind the runner cannot carry:
- id= destination (a named Simulator) with XC_LOCAL=here: T-7406 (PyWidgetTests, a unit run), T-8943 and T-11288
  (WidgetKitCheckTests with TEST_RUNNER_TAP_STAGES*): 9 of the 12 rows.
- `-test-iterations 5` (T-10817: ProPaywallUITests, ProjectsTransferUITests): 2 rows, 7:47 and 8:16 AM.
- a TEST_RUNNER_ setting (T-10458: GalleryLeftoversSeenUITests, 9:03 AM): 1 row, after 2,591 s in the gate queue with 4 ahead.
Not one run went to the Mac mini because the MacBook was full, because of the in_work_jobs cap, or because the runner was down
(no row says "runner down"; the 23 runs the runner can carry were all checked on the MacBook).
Time on the Mac mini: the three finished-run rows (ran) are T-8943 6:13 to 6:45 AM (1,887 s), T-7406 7:16 (3 s, failed) and
7:16:37 to 7:46:43 AM (1,806 s). Waits before those runs started: T-8943 600 s, T-7406 2,879 s, 2,975 s, 51 s and 2,465 s,
T-10817 1,835 s and 3,562 s, T-11288 3,616 s (turned away), T-10458 2,591 s.
The three the Operator saw queued at 9:01 AM were of this kind: one account's personal copy (its task is not named in the
records; the id= runs of T-7406 and T-11288 are the candidates), T-10458 and T-10817 (both XC_LOCAL=1 through
tools/xc_run.sh --local, carrying arguments the runner does not).

### 2. The two long app host checks


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. The two long app host checks, scrolls sideways" style="--tw:1316px" markdown="1">

| merge | decided | host ran on | why the Mac mini | slots on the Mac mini | check |
| --- | --- | --- | --- | --- | --- |
| T-11029 (riders T-9887, T-8129; merge row 8:51 AM) | 7:25 AM | Mac mini | slots rule chose the MacBook, then "0 free slot(s), needs 2 (4 of 4 busy at its check-in of 7:24:22)" sent it back | 1 general, 1 held | app-host 4,302 s; 3,601 s in heavy_slot, then ran without a slot (about 700 s of checks) |
| T-9887 (group with T-10128, T-9891; main a0c225accb, 9:20 AM) | 8:24 AM | Mac mini | same: "(2 of 1)" held, "0 free slot(s), needs 2 (4 of 4 busy at its check-in of 8:24:26)" | 1 general, 2 held | 3,364 s |

</div>


Both rows are `decide` rows in ops/metrics/land_host.jsonl with by "slots", free 0, need 2, where "mini". They are the only two
of 15 app host checks today where the MacBook's room flipped a slots decision to the Mac mini. The other 13: 5 on the MacBook
(by slots 1, by load 4), 8 on the Mac mini by the time rule (the Mac mini's own run predicted shorter). App host check
seconds today, whole check from the merge's start: Mac mini (10): 553, 614, 657, 686, 807, 992, 1,066, 2,114, 3,364 and
4,302 s, median 900 s; MacBook (5): 608, 632, 758, 1,147 and 3,350 s (T-10322, 1:59 AM, a red; a 2,145 s
app-host heavy_slot wait is logged at that minute). 12-20's T-10626 (11:34 PM, red, MacBook) took 5,422 s. So the MacBook is
not always the short road: its jobs start in a median 21 s, but a red is run again on the Mac mini, which waits for the same
slots.

Why the Mac mini's slots were gone. heavy_slot sizes the general slots as cores // 2 - 1 gate - booted Simulators - 1 while an
xcodebuild runs (tools/heavy_slot.py). The Mac mini has 8 cores: with one in-work Simulator run going, 4 become 1 and a host
run (two slots) is clamped to that one. From 7:16 to 8:36 AM an in-work run was on the Mac mini nearly the whole time, one
after the other: T-7406 7:16:37 to 7:46:43, then T-10817 (from 7:47), T-11288 and T-7406 again. The app host check waited behind
them, and behind the other merges' suites, landchecks and app-host runs that held the one slot (log lines: "slot-0 app-host
pid ... slot-1 landcheck pid ...", then "slot-0 host pid 55338, slot-1 host pid 55338" for T-9887's).

The rule that should have kept in-work runs out of that wait did not hold. tools/xc_route.py keep_apart (T-5804) makes an in-work
Simulator run wait while a merge's host tests are running, but only up to XC_APART_WAIT (1,200 s), then it goes on. The merge's
host tests show up as a run_host.py from the moment they ask for a slot, so the 1,200 s were used up in the slot wait.
ops/metrics/xc_route.jsonl: apart_wait_s 1,208 s for T-8351 (7:53 AM) and T-10817 (8:07 AM), 1,210 s for T-8421 and T-10618
(8:49, 8:51 AM), 1,211 s for T-7406 (8:58 AM): each hit the limit and went on with the merge still queued.

heavy_slot waits today (the slot's own waits.jsonl, 12-21): app-host 33 acquisitions, median 240 s, p90 1,649 s, max 3,600 s,
4 over 600 s; two gave up and ran without a slot (12-21 12:48 AM after 3,600 s; 8:36 AM after 3,601 s). Other kinds: suites 47
(median 197 s, 11 over 600 s), landcheck 21 (median 300 s, 3 over 600 s).

### 3. MacBook slots: free while the Mac mini was jammed, and how often all 4 were busy

Slots busy by the minute, 560 minutes, from the 99 jobs' started and finished times (a job counts from its `started`, which
is about 50 to 100 s after the runner takes it, so a slot is a little busier than shown):
- 0 busy 49 min, 1 busy 187, 2 busy 173, 3 busy 58, all 4 busy 93 (17% of the minutes); 3 or more busy 27%.
- While a run waited on the Mac mini (the gate rows' waited_s, 181 minutes): the MacBook had a free slot in 155 (86%), all 4
  busy in 26 (14%), 1.86 free slots on average.
- While an in-work check waited for a place on the MacBook (432 waiter-minutes): fewer than 4 jobs ran in 364 (84%), fewer
  than 4 and fewer than 2 in-work ones in 206.
So the MacBook was not the limit for the runs that went to the Mac mini: it had room while they waited, and they went there
because the runner cannot carry them. Its in-work waits are the in_work_jobs cap and queue order, not the 4 slots.

### What the records cannot say

- Runs that ended without a "ran" row (a 75 or 76, a stopped run, a worker copy's own metrics file) have no end time in the
  main folder: ops/metrics/xc.jsonl has no row since 12-16, each copy writes its own. Run seconds on the Mac mini are known
  for 3 runs only; the others are read as starts and waits.
- The log of T-11029's heavy_slot lines (the Operator's background output) could not be read; the decide row, the slot's
  waits.jsonl and the merge row carry the same figures.

## Root cause

Not a routing bug: the MacBook is already the first choice for every run the runner can carry (39 of 39, 23 checked there).
What reached the Mac mini was a short list of kinds only it can run, each taking two of its 4 general slots for as long as
it ran, and two rules that let them starve a merge:
1. keep_apart gave up after 1,200 s while the merge's host tests were still queued for a slot, so in-work runs started in the
   wait the merge needed to end (T-8351, T-10817 and the three that followed).
2. A merge that finds the Mac mini's slots all held chose the MacBook, and then a snapshot of the MacBook's check-in ("0 free,
   needs 2") sent it back to the Mac mini it had just left. The MacBook's host jobs today started a median 21 s after being
   queued (max 260 s): a full MacBook is a short wait, a full Mac mini was 3,364 and 4,302 s.

## Fix

Four changes, each with a way back; ops/runner_slots.json and the runner are untouched (see "The slot rule" for why).

1. tools/land_host.py `_merge_host`: when the slots rule has sent the host check to the MacBook, a room reading of "fewer
   free slots than the merge needs" no longer sends it back. The job is queued there with the existing 600 s start bound
   (HOST_WAIT_S), and the Mac mini runs it only after that. The load rule and the time rule keep the old check (a Mac mini with
   a slot free is a fair fallback). The decision row says `room_wait` and why. Way back: revert the commit.
2. tools/xc_route.py keep_apart: the time the merge's host tests wait for a heavy-run slot (heavy_slot's waiting note with the
   host tests' pid among its ancestors) is not counted against XC_APART_WAIT, up to XC_APART_SLOT_WAIT (1,800 s). In-work
   runs that stay on the Mac mini therefore wait, before taking its slots, for as long as the merge waits for a slot, up to
   1,200 + 1,800 s (before: 1,200 s). Why 1,800 and not heavy_slot's 3,600: tools/xc_run.sh runs a worker's Xcode call in the
   background with a 5,400 s timeout (gate queue 3,600 s plus a unit run), and the gate queue comes before this wait; a run
   that used its whole queue wait and then both limits here would be killed with no 75. The old code had the same shape
   (3,600 + 1,200 + the run is already over 5,400 s for a 1,800 s run), so this adds 1,800 s to a case that was already at the
   edge; it is not tested by tests/xc_gate_queue_test.py, which stubs keep_apart. App-host slot waits today were median 240 s,
   p90 1,649 s, so 1,800 s covers about nine in ten of them.
   Way back: XC_APART_SLOT_WAIT=0 (the old rule exactly).
3. tools/heavy_slot.py and tools/merge.sh: merges' heavy runs first. The coordinator's 9:4x trace: a host trace held the one
   general slot about 20 minutes; the moment it freed, an account's `lane_landcheck.py --task T-10618` took it ahead of the
   merge's app-host (pid 33323, waiting for it), with suites and another landcheck also waiting. A merge holds the app turn
   and blocks every account; an in-work check blocks one worker. merge.sh now exports HEAVY_SLOT_PRIORITY=merge once it holds
   the app turn (so its suites and host runs, as children, inherit it). A heavy_slot waiter with it holds a new merge.lock
   shared, and no waiter without it (and not the gate's) takes a freed general slot while one waits. The gate still goes first
   of all; merge waiters order among themselves as before (the two-slot rule, wide_defer_s); the wait is still bounded by
   max_wait_s. A merge that is not an app change takes no turn and gets no priority. Way back: delete the one export line in
   merge.sh. Tests: tests/heavy_slot_test.py (a merge that arrived after a <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> run takes the slot first; a gate still goes
   before a merge).
4. tools/runner_slots_rule.py (new): the MacBook slot rule below. Report by default; `apply` writes only "parallel_jobs" in
   ops/runner_slots.json and refuses a number past land_xc.py's FIT_SLOTS.

Before (12-21 to 9:20 AM): two app host checks of 4,302 s and 3,364 s on the Mac mini; app-host slot waits median 240 s, p90
1,649 s, two ran without a slot after 3,600 s; five in-work runs left keep_apart at its 1,200 s limit with a merge queued.
Tests: tests/land_host_test.py (3 new checks: the slots case queues on the MacBook with the 600 s bound, a MacBook that never
starts it falls back after 600 s, the time rule's flip is kept) and tests/xc_route_local_test.py (5 new: the pause, its cap,
the off switch, a stand-in probe never reads the real folder, the real read on a stand-in folder).

Cost: a run only the Mac mini can take now waits up to 1,800 s longer when a merge is queued for a slot (before it, 1,200 s;
now up to 3,000 s, about 50 minutes, then it goes on as before). That is the priority Evan asked for: merges first.

What this does not do: an in-work run that is already going keeps its slots (a running build is never stopped), so a merge
that arrives during a 30-minute run (T-7406's 1,806 s) still waits for it, and a run the runner cannot carry still goes to
the Mac mini. The ask's last condition, the next 3 app merges' app host checks waiting under 10 minutes for a slot, is
measured after this lands (their merge.jsonl rows, app-host seconds, and the heavy-run waits.jsonl app-host waited_s); the
fix cannot promise it while an in-flight run holds the slots. After: not yet measured.

## The slot rule (Evan, #503 c7915779661, 9:39 AM: "allow as many slots on the macbook as would result in speeds faster than the
mac mini")

Built as tools/runner_slots_rule.py, tests/runner_slots_rule_test.py (13 checks). From the company's own records of the last 7
days (ops/metrics/land_xc.jsonl results, xc_route.jsonl):
- Kinds: whole unit (only PyWidgetTests), filtered unit, UI. Jobs by kind weigh the answer.
- MacBook finish for a kind at n jobs at once = the median pickup (created to started, 31 s) + the kind's median run seconds at
  n at once (measured when MIN_N 5 or more results have that parallel; beyond what was measured, the highest measured median
  grown by n/n0 or by its own last step, once for each more job, whichever is more). A job that takes the n-th slot starts now:
  it does not wait for a place.
- Mac mini finish for the same kind = the median wait of runs that then started there (631 s) + the median seconds of its own
  runs of that kind (xc_route "ran" rows: filtered 206, UI 310, whole unit 1,369 s; 900 s until 5 runs).
- The MacBook "beats" the Mac mini for a kind at n when its finish is at most 1.25 x the Mac mini's (the Simulator gate's own
  margin). The answer is the most jobs at once (2 to 5) at which the kinds that beat it are at least half the jobs, one more than
  now at most, never past FIT_SLOTS when applying. 5 is the ceiling: over 5 at once 19 of 37 whole-unit jobs stopped at the
  limit (12-03/04).
- Step back, automatic when the rule runs: of the last 30 MacBook results that started with the configured count at once, 10%
  or more stopped at their limit (status timeout, exit 75 or 143): one fewer, whatever the table says (T-8360's revert rule).
  Today: 0 of 30 at 4.

Measured now (7 days, 462 MacBook results: 310 filtered unit, 104 UI, 48 whole unit):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The slot rule (Evan, #503 c7915779661, 9:39 AM: &quot;allow as many slots on the…, scrolls sideways" data-n="2" style="--tw:718px" markdown="1">

| kind | at once | run median s | MacBook finish s | Mac mini finish s | beats |
| --- | --- | --- | --- | --- | --- |
| filtered unit | 2 | 258 | 289 | 837 | yes |
| filtered unit | 3 | 734 | 765 | 837 | yes |
| filtered unit | 4 | 866 | 897 | 837 | yes (within 1.25 x) |
| filtered unit | 5 | 1,082 (grown) | 1,113 | 837 | no |
| UI | 4 | 780 | 811 | 941 | yes |
| UI | 5 | 1,359 (grown) | 1,390 | 941 | no |
| whole unit | 4 | 1,397 | 1,428 | 2,000 | yes |
| whole unit | 5 | 1,746 (grown) | 1,777 | 2,000 | yes |

</div>


(Every row, 2 to 5 at once, is what `python3 tools/runner_slots_rule.py` prints; the 7-day window moves with the clock.)

Share of jobs where the MacBook beats the Mac mini: 100% at 2, 3 and 4; 10% at 5 (only the whole-unit jobs). So the rule's
answer is 4: the count stays, and a 5th slot would make the typical in-work job (filtered unit, 310 of 462) 25% or more
slower than the Mac mini's own. The jump from 3 to 4 at once is already large: a filtered unit job took 734 s at 3 and 866 s
at 4, whole unit 1,294 to 1,397 s, UI 447 to 780 s. What the records cannot say: the Mac mini's own figures are its runs on
a quiet machine (the gate sends it only those), so they favour it; the measure is as fair as those rows allow.

ops/runner_slots.json is not changed, FIT_SLOTS stays 4. Runner side: no change is needed for any count the rule gives. The
runner already reads main's ops/runner_slots.json "parallel_jobs" at each count (runner 45+; a config.json parallel_jobs on the
MacBook would rule over it), so a changed number is one commit to main. What is not built: the rule does not run by itself.
`python3 tools/runner_slots_rule.py apply` is the step; running it in a supervisor tick (the T-8360 step back, and a step up
when the table allows) needs a commit of that one file by pathspec from the tick, a change to tools/supervisor.sh that I did
not make without the Operator's say. Until then the step back is a command, not a loop.

In-work Simulator runs still wait for the MacBook rather than take the Mac mini's slot: the gate (T-5865) sends every run the
runner can carry there (39 of 39 today), and the three changes above hold the rest off the merge.

## Slice 2 (T-11388, Odalys, 12-21)

From Pernille's three Lows on slice 1 and the Operator's 11:1x AM note (workers' `xc_run.sh --local build-for-testing` failed
with exit 65). Figures: the main folder's ops/metrics/xc_route.jsonl and the two workers' own xcodebuild logs, 12-21 to 11:25 AM.

1. **The in-work pause could pass the run timeout** (tools/xc_route.py, keep_apart). A run that used the whole 3,600 s gate
   queue, then waited 1,200 s here and up to 1,800 s of pause, had 6,600 s behind it before it started, against the 5,400 s
   background timeout of xc_run.sh: it would be killed with no exit 75. route() now notes its start and hands keep_apart the
   seconds spent (`spent`); the whole wait here is held to 5,400 s less a unit run's 1,200 s less `spent` (4,200 s with
   nothing spent), the pause first. Spent 0: unchanged (1,200 s + up to 1,800 s). Spent 1,500: 2,700 s at most. Spent 3,000: the
   plain 1,200 s. Spent 3,600 (the full queue): 600 s. Spent past 4,200: no wait. A run that goes on early while the merge's host
   tests still run costs the merge one Simulator on the Mac mini for that time; a killed run costs a whole rerun. Not covered:
   the Xcode lock wait (XC_LOCK_WAIT, 1,800 s) that follows in xc.sh and a run longer than a narrowed unit run's 1,200 s.
2. **No test pinned merge.sh's `export HEAVY_SLOT_PRIORITY=merge`.** A source-text pin is refused by tools/test_health.py (T-4753),
   so tests/merge_host_route_test.sh, which runs the real merge.sh in a throwaway repository, now has its route and its run_host.py
   stand-ins write what they inherit: "merge" on every call with the app turn held, "unset" with MERGE_APP_TURN=0 (the way back).
3. **heavy_slot.py, two Lows.**
   - A merge waiter kept one-slot runs out of an idle slot for its whole wait (up to 3,600 s). Now a one-slot run that has itself
     waited merge_defer_s (300 s, a default in heavy_slot.py; same as wide_defer_s) takes an idle slot, unless a merge
     waiter that needs only ONE slot waits (merge-one.lock, held by such a waiter: a merge clamped to one general slot, 12-21's
     4,302 s check, stays fully ahead). A run that needs two slots never passes a merge. The cost: a merge pair can wait for a
     slot a one-slot run took after 300 s; it waits for that run's end, not for another's start.
   - A merge killed while its heavy_slot.py child waits left the child holding merge.lock up to max_wait_s. Every orphan_check_s
     (30 s) a merge waiter checks its merge (the nearest ancestor running merge.sh, else its parent; not the shells above it, which
     may end while the merge lives on); when that is gone it lets merge.lock go and waits on as an ordinary run (it still
     takes a slot and runs its command, as before; stopping that is not done here).
   Tests (tests/heavy_slot_test.py): idle slot taken after merge_defer_s, held back before it, a one-slot merge stays fully ahead,
   a killed merge's waiter lets merge.lock go while a live one keeps it.
4. **Exit 65 on `xc_run.sh --local ... build-for-testing`.** Cause: both workers ran `-scheme PyWidget build-for-testing` with no
   -destination (T-9809 9:52 AM, T-10081 9:59 AM; their logs' first lines). xcodebuild then takes "the first of multiple matching
   destinations", My Mac (Designed for iPad) or Any iOS Device, and signs for a device: "Ad Hoc code signing is not allowed with SDK
   'iOS 27.1'" and "requires a provisioning profile". The same run with `-destination 'platform=iOS Simulator,...'` built (T-10081,
   10:00 AM, TEST BUILD SUCCEEDED). The route also read it as "not a Simulator destination" (decide(): `iOS Simulator` not in the
   destination), so a no-destination run stayed on the Mac mini and was never checked on the MacBook. 9 XC_LOCAL=1 rows today
   (7 test, 2 build-for-testing) carry that reason, and it is also given to a bare `id=` destination, which this fix does not
   touch. Confirmed from the workers' xcodebuild logs (line 2) to have had no -destination: T-9809's and T-10081's
   build-for-testing and T-10101's four test runs (6 rows); T-11288's has an id= (its gate rows say @id); T-8421's and
   T-9892's were not read. The workers' way out was --here with an id= destination, a kind the runner
   cannot carry. Fix (tools/xc_run.sh): a build, build-for-testing, test or test-without-building with no -destination, -sdk,
   query flag or --device gets `-destination 'platform=iOS Simulator,name=iPhone 17e'` (merge.sh's, park_batch's and
   alpha_run's) and one stderr line says so. decide() on the new argv, with XC_LOCAL stripped and build-for-testing judged as a
   test, answers "runner"; on the old argv, "local, not a Simulator destination". Tests: tests/xc_run_test.sh.
   Still true: build-for-testing and test-without-building WITHOUT --local are "not a test or build run" and stay on the Mac mini
   (5 rows today); workers need --local for that pair.
5. **Can the runner carry -test-iterations and TEST_RUNNER_* flags?**
   - `-test-iterations N` (T-10817, 7:47 and 8:16 AM): not in kinds.json's extra_test_args, so the run stayed here ("arguments the
     runner's command does not carry"). A runner-side change IS needed, and is made: kinds.json xc-test and xc-test-launcher take
     -test-iterations (2, 3, 4, 5, 10, 20), -run-tests-until-failure and -retry-tests-on-failure (the runner puts them before
     the action; xc.sh drops its own second try when the caller brings one). VERSION 57; the runner updates itself between jobs
     (no new kind, so no Investor approval; Commandment 61 is for new kinds). The route needs no change.
   - TEST_RUNNER_* names: carried as test_env when the name is in kinds.json's list or runner.py's TEST_ENV_MORE. T-10458's
     TEST_RUNNER_GALLERY_LEFTOVERS is in neither, and its UI test is not in main (no file names it), so it is not added: the name
     goes in kinds.json (one line) and VERSION rises when that test lands. T-10458 also gave it as an ARGUMENT, `NAME=1`, which
     xcodebuild reads as a build setting and the runner's job cannot carry, so it said "a build setting the runner's job does
     not carry". xc_run.sh now has `--env TEST_RUNNER_NAME=value` (repeatable, TEST_RUNNER_ names and plain values only), which
     sets it in xc.sh's environment, the form the route carries, with no `NAME=1 tools/xc_run.sh` prefix (T-6804).
   - **None of this moves a run until `ops/runner_options.json` says "on": true.** It has said false since T-5866 (11-25) and
     the route reads main's copy: while off, every carried option stays here: id= destinations (9 of today's 12 Mac mini Simulator
     rows), TEST_RUNNER_* names, -collect-test-diagnostics, -test-iterations, build settings, result bundles. Its own note gives the
     step to the Operator after one real probe job carrying them passes on the MacBook. Not done here. Runner 57 (this change)
     must be installed first for a probe with -test-iterations.
   Tests: tests/macbook_runner_test.py, tests/xc_route_test.py, tests/xc_run_test.sh.

Can workers use `--local` for every run kind now? For every PyWidget unit or UI run with a Simulator name destination (and now
without one), yes: it is checked on the MacBook. Still the Mac mini: runs with an id= destination, TEST_RUNNER_* names,
-collect-test-diagnostics, -test-iterations, build settings or a result bundle while the switch above is off; any other
scheme than PyWidget (T-10580: 12 rows today), -workspace, a non-Debug configuration, a run not from pywidget/ios, a build with
arguments the runner can't carry, --device (the phone), and the merge's own runs (LOCAL_CALLERS).

## Open

- Turn `ops/runner_options.json` on after a probe job (Operator), once runner 57 is installed.
- Stopping a killed merge's orphaned waiter outright (it now only gives up its priority and still runs its command).
- Wire `runner_slots_rule.py apply` into the supervisor tick (Operator's decision).
- Worker copies write their own ops/metrics/xc.jsonl; a main-folder row per finished mini run would make the next measure
  complete.
{% endraw %}

</div>
