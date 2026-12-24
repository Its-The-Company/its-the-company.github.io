---
layout: "default"
title: "T-11014: why #514 (P1) was reverted, and what it needs to land"
section: "documents"
description: "The post-apply check can&#x27;t finish on a loaded machine, whatever the diff is, and each try began again from the first suite. Two things ate its 3 hours: mostly the suite&#x27;s own run, made about 3 times longer by the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11014-diagnosis.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/T-11014-diagnosis.md</code></span></div><h1>T-11014: why #514 (P1) was reverted, and what it needs to land</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 2026-12-20; corrected 2026-12-22 with the figures of #613's two checks, 2026-12-23 in the morning with what stopped
the restarted checks of #513, #519 and #613, and that evening with #629. Board line: P1 (#514) was applied in
39268da6a0 on an Investor's approve (c7664043206) and reverted in 2f76001fd8 because `tests/run.sh --fast` gave no result
in 3 runs (each killed after 10800 s).

## In short

The post-apply check can't finish on a loaded machine, whatever the diff is, and each try began again from the first suite.
Two things ate its 3 hours: mostly the suite's own run, made about 3 times longer by the machine's load, and in part the wait
for a heavy-run slot. The fix takes the wait out of the 3 hours and lets the next try on the same commit run only the
suites the cut run had not finished. Every suite still has to pass on the applied commit.

A second fault reverted #513, #519, #613 and #629: the supervisor's time limit on an applier run also stopped the check that
the run had just started (Measured, 7). A check is now started so that the limit can't reach it, and one that is stopped
anyway keeps the suites it had finished.

A third fault made it worse for #629: a guard change that applies without an approve had its check started twice at once, so
one stop used up both of its starts (Measured, 8). It is started once now. #514 came in on an approve, which starts one.

## Measured

1. **Checks since the evening of 12-10** (ops/runs/proposal-verify.jsonl on the Mac mini, seconds from "running" to "finished"):


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Measured, scrolls sideways" data-n="2" style="--tw:686px" markdown="1">

   | commit | proposal | seconds | result |
   |---|---|---|---|
   | 44d54ec806 | #490 | 12,628 | finished (suite, then the reds re-run at the parent and alone) |
   | 39268da6a0 | #514 | 11,192 / 11,723 / 11,383 | killed after 10800 s, 3 of 3 |
   | 1dcf203842 | #513 | 11,532 | killed after 10800 s; its restarted checks were then stopped twice |
   | 430cf6993b | #519 | 11,278 | killed after 10800 s; then stopped twice |
   | 91a08ec44a | #613 | 11,068 / 13,604 | killed after 10800 s, 2 of 2; then stopped twice |
   | 97374972d3 | #629 | none finished | two checks started at 4:17:57 PM ET on 12-23, both stopped by 4:18:14 PM |

</div>


   #513 and #519 were reverted on 12-14, and #613 at 11:29 PM ET on 12-22, with "the post-apply tests didn't finish (the
   check stopped twice)" (log/optimizations.md). No failing test is recorded for any of them. Their revert commits' subjects
   (1109d4d188, 4e7858b1c1, bf1c64af8d) say "it broke a test", which the ledger lines do not. Point 7 says what stopped them.

2. **#613's first check, 12-22, suite by suite.** A run killed outright leaves its temporary folder, with each suite's exit
   code and seconds. The named test ran from 2:33 PM ET, the 10800 s began at about 2:38 PM, and the suite itself began at
   2:59:39 PM: 1,279 s (21 min) of the budget went on waiting. In the 9,520 s left, 550 of its 665 suites ended (all 68
   shell suites among them) and 4 were running when it was killed. 115 had no result, all in the alphabet's end (`site_s...` on).
   467 suites ended in the first 75 min and 83 in the rest.

3. **#613's second check.** The wait took about 6 min (6:23 to 6:29 PM ET). At 8:12 PM, 103 min into the suite, 252 of 665
   had ended. The 253 suites both runs had finished at 8:20 PM took 7,036 s added up in the first run and 23,305 s in the
   second: 3.3 times as long, on the same commit. Median load per core: 2.6 in the first run's first 75 min, 4.6 in its rest,
   7.8 in the second run (ops/metrics/machine.jsonl).

4. **Reds along the way.** The first run had 14 red suites when it was killed, the second 23 by 8:12 PM. Reds are re-run at
   the parent and then alone, each rerun with 1800 s until this fix. One of them, merge_dirty_turn_test.sh, took 2,127 s by
   itself in the second run, so a rerun that held it could not end in 1800 s at that load.

5. **The diff.** #514's own diff adds no stdin read, no subprocess and no walk of a tree (read, not timed): `own_results()`
   runs only for eight reader names and does string checks and a few `realpath`/`isfile` calls per word. #613's diff is
   another one, and its check runs past the limit in the same way.

6. **The 12-20 pass reuse (20b3551b1e, T-10971) does not help here.** It keys merge.sh's guard-suite check
   (tools/check_cache.py). Neither tests/run.sh nor tools/apply_proposal.py reads that cache.

7. **What stopped the restarted checks of #513, #519 and #613 (found 12-23).** The supervisor's time limit on an applier run.
   - All six were ended by SIGTERM. Each check writes "stopped (signal 15)" to its own log, and
     ops/runs/proposal-verify-<commit>.log has that line twice for each of the three commits.
   - `run_limited` in tools/supervisor.sh gives an applier run 240 s while a session runs and 300 s between sessions. At the
     limit it sends TERM to the run and to the run's direct children (`pgrep -P`). A check was started in a session of its
     own, but it stayed the run's child for as long as the run lived.
   - The six runs that started those checks were themselves stopped at the limit: each has its own "stopped (signal 15)" in
     ops/runs/supervisor.log after the line that started the check. The runs that started the seven checks of the same
     proposals which lived on to their 10800 s (#514's three, #613's two, the first of #513 and of #519) all ended by themselves.
   - The last check of each commit was stopped 204 s (#513), 233 s (#519) and 184 s (#613) after its start: under the 240 s,
     since the run had been going for a while when it started the check.
   - Live applier runs pass the limit often: 64 of the 106 from the evening of 12-22 to 8:15 AM ET 12-23 were stopped.
   - Ruled out: a restart of the Mac mini (up since 12-06). No memory <span title="A test written in advance. If it fires, we drop the idea.">kill</span> either: that is a KILL, and it writes no line.
   - The test `test_the_check_outlives_the_run_that_started_it` runs the real `run_limited` over a run that has just started a
     check. With the old way of starting it, the check is stopped; with the new way it ends with its result.
   - #629 (12-23 evening) is the same: ops/runs/proposal-verify-97374972d306.log holds "stopped (signal 15)" twice and nothing
     else, and in ops/runs/supervisor.log the run that applied it has its own right after "applied as 97374972d3".

8. **#629's check was started twice at once (found 12-23, evening).** Two "started" rows in the same second, from one run.
   - `apply_one()` starts the check of a change to a guard file, and `handle_auto()`, which had called it, started it again.
     Only the path without an approve does both. All five such proposals in ops/runs/proposal-verify.jsonl have the pair
     (#305, #318, #333, #338, #629); no approved one has.
   - The applier starts a stopped check again once and reverts at the second stop. Here one time limit stopped both, 17 s in, so
     it read "the check stopped twice" and reverted at 4:21 PM ET (b8dd624445) without a new start. No test had failed: none
     had a result.
   - #305's second check took the lock after the first had passed and ran 91 min more, for a commit already settled as kept.

## Inferred, not measured

- That the TERM came from `run_limited` and from nothing else. No log names a signal's sender. The six for six, the times, the
  code and the test all point to it, and nothing I read points elsewhere.

- That #514's three checks in December died the same way. Their folders are gone; the verifier's own slot waits are in no
  log, since a killed run writes no row.
- That load is what made the second run 3.3 times slower. The commit and the suites are the same and the load differs, but I
  ran no controlled comparison.
- What a retry would need. Of the 115 suites #613's first run left, 98 have a past time in ops/runs/test-runs.jsonl, whose
  medians add up to 2,692 s; at 3 or 4 suites at a time that is well under an hour, or two or three times that at the load of 12-22's evening.

## Fix (tools/apply_proposal.py)

1. **The slot wait is outside the clock.** `run_suite` takes its heavy slot before its budget starts and tells run.sh not to
   wait again. Test: `SuiteSlot`.
2. **A cut run's finished suites are kept.** run.sh writes a line per suite as it ends (RUN_PROGRESS, there since T-3975). On
   a cut, `Kept.cut` copies those lines to ops/runs/proposal-verify-<commit>.suites.jsonl, and the next try on the same commit
   runs only the rest. The same goes for the reds' reruns at the parent and alone. Test: `Resume`, which runs the real
   tests/run.sh on five small suites and cuts it at a known point.
3. **A rerun of the reds gets 3600 s, not 1800 s** (PARENT_SECONDS), for point 4 above: 1.7 times the longest suite seen.
   VERIFY_SECONDS stays 10800.
4. **Tries that recorded suites don't count toward the three.** Three no-results that recorded nothing still revert, and so do
   six starts of any kind (VERIFY_NORESULT_MAX). So a change can stay in place unchecked for up to six tries, where it was
   three, or four with a stop.
5. **settle()'s ceiling** for a live check is the sum of its budgets, plus max_wait_s for each of its three suite runs, plus
   300 s: 39,900 s with today's config. It was 23,700 s, under the budgets' own sum.
6. **The limit on an applier run can't reach a check** (12-23, Measured 7). A short helper starts it, says its pid and ends, so
   the check is no child of the run. The pre-commit check of a proposal's named tests starts the same way: it had the same
   fault, though I found no case of it. tools/supervisor.sh is unchanged.
7. **A check ended by a stop signal** (12-23) keeps the suites it had finished, as a cut run does, and writes a "stopped" event
   with their number. Such a stop doesn't count toward the two that revert; one that recorded nothing does, as before. Six
   starts in all end it either way. What the running suites answer after the signal is not read.
8. **A revert for want of a result says so** in its commit subject ("its tests gave no result"), also after stops.
9. **One check per applied commit** (12-23 evening, Measured 8). `handle_auto()` starts one only when `apply_one()` has not. Test:
   `test_a_guard_change_applied_with_no_approve_starts_one_check`.

What keeps the check as strict as it was:
- The change is kept only when every suite of `--fast` has ended with a pass on the applied commit, or is red at the parent
  too, or passes when re-run alone: the rules from before, now over one or more runs.
- A red in a cut run stays red and goes through the same reruns. It is not run again in the hope of a pass.
- A suite that hit its time limit, stalled or was stopped by a signal in a cut run is not kept: it counts as not run.
- Nothing is kept if run.sh's own total or a suite's name differs from the tool's list, or if a file appeared in the shared robots
  cache, which run.sh checks only at its end.
- A resumed run that ran another number of suites than it was given is no result, and it voids what was kept.
- Records belong to one commit. Another commit starts from the first suite.

The list was held against #613's two real runs: 665 names, and every suite either run had finished is among them.

## #613

- Its second check was killed after 10800 s too (its record: 9:26 PM ET 12-22). The third started at 9:27 PM and was stopped;
  the fourth started at 9:39 PM and was stopped at 9:42 PM. All on the old code.
- The applier decided to revert it at its next run, waited for the session to end, and reverted it at 11:29 PM ET (bf1c64af8d).
- No test is recorded as failed. That is not a pass: its two long runs had red suites, and no rerun compared them with the
  parent.
- It would need a new approve to go in again, as #513 and #519 would.

## Known gaps

- run_tests (the proposal's named tests) still waits for its slot inside its own budget. That is 3 hours for one suite.
- A check ended by a KILL writes no event and keeps nothing: its progress file goes with its folder. Two of those revert.
- A check stopped while it waits for another one's lock counts as one that recorded nothing.
- A red that is not a suite of the parent (gradebook, robots-cache, or a suite the proposal adds) makes the rerun at the
  parent refuse the name, which is no result. As before this fix.

## What the applier needs for #514

The diff applies cleanly to the files of 12-23, after #629's revert (`git apply --check -v`; nothing was applied). P1's tests have
not been run on today's files; the applier's own pre-test does that before it commits.

The applier will not use the old approve again. `handle()` finds the commit that applied it (`already_committed()` matches
39268da6a0's subject, which carries the approve link), and the issue already carries the `applied` marker for c7664043206.
A new "approve" from an Investor on #514 (body unedited) has a new link, so the applier pre-tests, applies and checks it
again. The rules' guard files never apply as file proposals (FILE_NEVER).

Order: this fix lands on main first. An approve before that runs the old check.

## Unproven

- That a real `--fast` finishes within its tries with this fix. No real post-apply check has run on the new code.
- That a check lives through the supervisor's own next limit on the Mac mini. The test runs its `run_limited`, not the supervisor.
{% endraw %}

</div>
