---
layout: "default"
title: "T-7796: the merge&#x27;s unit check in two halves"
section: "documents"
description: "Pending: the switch went on 12-11 7:10 PM ET; no merge has run as halves yet (a lane cannot run one), so there are no After times. This section takes the merge check times before (above) and after once the merges that\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7796-halves.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/T-7796-halves.md</code></span></div><h1>T-7796: the merge's unit check in two halves</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 12-08. Line: an Investor #325 c7520061857 (9:27 AM ET 12-08, B "may begin" if it does not slow the Builder work),
after the Operator's c7519193564 (two parts, not six: each part pays about 5 minutes of set-up).

Status (12-11): built and tested on the Mac mini with stand-ins, and the runner's blocker is cleared in the code: runner
52 takes 400 filters a job (was 20). Pernille's two Lows and her test_classes finding are fixed. The Builder batch for
build 15 has merged, so the MacBook proof may run; it has not run. No MacBook job and no Xcode run was started for this.
The switch was turned on 12-11 7:10 PM ET (see Proof).

## Before

Source: the MacBook job records already kept in the main checkout, `ops/runs/macbook-jobs/J-*/` (`result.json`,
`xcodebuild-*.log.gz`), read only, by `tools/halves_measure.py`. Whole-unit jobs only (4,000+ tests executed, a full
log): 74 jobs, `J-20261207-2032-land-chk-a5ab71-1-38d41c` to `J-20261208-1636-land-chk-a5ab71-3-31b52a` (64 passed,
10 failed), all runner 51, 12-07 8:32 PM to 12-08 4:36 PM ET. No job was run for this.

Method. From each job's `started` to the first `Test Suite 'All tests' started` line is the set-up (the warm step if
any, XcodeGen, the fetches, the build, the Simulator, the app's launch); from there to `Test Suite 'All tests' passed`
is the tests; from there to `finished` is the tail. Per class: the wall time from its `Test Suite 'X' started` to its
`passed|failed` line, summed if the class ran twice (xcodebuild's "up to 2 times" retry).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Before, scrolls sideways" data-n="2 3" style="--tw:513px" markdown="1">

| seconds | min | p10 | median | p90 | max |
|---|---|---|---|---|---|
| set-up | 133 | 173 | **266** | 416 | 623 |
| tests (one whole run) | 788 | 813 | **841** | 912 | 1,048 |
| tail | 4 | 6 | 9 | 23 | 39 |
| result `seconds` | 915 | 993 | 1,080 | 1,260 | 1,468 |

</div>


- The set-up is 24% of a run (median share). The earlier "280-320 s" came from two jobs; 74 jobs say a median of 266 s
  (264 s for the 64 that passed), with a wide spread: it follows the jobs at once on the runner at the job's start
  ("parallel"): 2 at once 196 s (19 jobs), 3 at once 269 s (35), 4 at once 346 s (19); the tests follow too: 821, 843,
  907 s. No record shows a separate warm step (`warm` is absent in all 74), so the set-up is the build and the Simulator.
- 332 test classes ran in the latest job; their median seconds sum to 831 (the tests row's 841 less the gaps between
  classes). One class, `BridgeTests`, is 250 s of it (median; 232 to 445), `ExtensionLaneTests` 55, `PremadeSnapshotTests`
  53, then nothing over 40. So two halves of about 416 s each are possible: BridgeTests and about 166 s of small classes
  against all the rest.

What two halves should do, from these figures (expected, not yet measured on the MacBook):

- A half is set-up + half the tests + tail: 266 + 416 + 9 = about 691 s (11.5 min), against 1,116 s (18.6 min; set-up, tests and tail medians added) for the whole run; the runner's own `seconds`
  count reads a little less, 1,080 s at the median.
- MacBook time: 2 x 691 = 1,382 s against 1,116 s, about a quarter more (+24%), as the Operator estimated.
- The pair adds one job at once to the runner, which <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> both the set-up and the tests: at 3 -> 4 at once the set-up
  rises 77 s and the tests 64 s in the records, so a half may take nearer 800 s (13.3 min). Expect 11.5 to 13.5 minutes.
- `FIT_SLOTS` is 4 (`ops/runner_slots.json`): measured to fit 4 whole-unit jobs at once. A merge's two halves are two of
  those four. That is the cost to watch in the proof.

## What was built

- `tools/land_xc.py`: `premerge --who merge.sh` (the merge's check from a worker copy) runs the halves when the switch is
  on and they can run; otherwise exactly today's single run. A <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s `check` (the `land/<id>` route) is not changed.
- Switch: `ops/land_xc_halves.json`, `{"on": false}` as shipped. Read at each use (`halves_on`); absent, unreadable, or
  anything but `"on": true` is today's single run, with nothing said. `LAND_XC_HALVES_FILE` names another file (tests).
- Split list: `ops/land_xc_halves_split.json` (`LAND_XC_HALVES_SPLIT_FILE` for a test), read by the tool: `a` and `b`
  (class names), `times` (each class's median seconds), `no_tests` (`BuilderKeepCase`: a base class that runs no test
  of its own, in no log of the 74). Made by `python3 tools/halves_measure.py --split ops/land_xc_halves_split.json
  --no-tests BuilderKeepCase`; its two halves total 415.6 s each in the recorded times (217 classes and 114).
- No test is ever dropped. The whole suite is every XCTestCase class under `pywidget/ios/Tests/` at the commit, found
  through its base classes too (`suite_classes`: the existing `test_classes` sees 308 of the 332 classes, because 24 are
  `class X: BuilderKeepCase`; a half built from it would have dropped them). A class the list does not name goes to the
  half with the smaller recorded time so far (`split_halves`); a listed class that no longer exists is ignored. Then
  `halves_problem` checks the two halves are exactly the suite, each class once, neither empty; if not, the plan is
  refused with the reason and the single run goes ahead. `tests/land_xc_halves_test.py` runs the same check on the
  repository's own list at HEAD.
- The halves are two children of the tool (`premerge --half a|b`), each a normal pre-merge check with its own check slot,
  job, ledger rows and fallback reason, run at the same time. The parent reads the two exit codes (`halves_verdict`):
  - both 0: green, 0.
  - a red (1..125) in one half only: that half runs alone once more; its code is the answer (green on the second try is
    green; a second red is that red). The other half is not run again.
  - a red in both: a red (the lower code); nothing runs again.
  - a half stopped at its limit (143): returned as it is, not run again (the single run already reran a time-out once).
  - the runner unable to take either half (3): 3, so the merge runs the whole target on the Mac mini as it does today.
  - no result yet in either half (75): 75, and the half that passed is kept (`halves-green.json` in the check slots'
    folder, keyed by tree and list, two hours), so asking again runs only the rest.
  The merge sees the one exit code it reads today. One `halves` row in `ops/metrics/land_xc.jsonl` per merge check
  (outcome, first and final codes, classes per half, seconds), and a `halves` / `not_used` row when it was on and
  could not run.

## Blocker found: the runner takes 20 filters (cleared in the code 12-11, runner 52)

The runner's `ONLY_TESTING_MAX` is 20 (`tools/macbook-runner/runner.py`, runner 51) and it accepts no
`-skip-testing`. A half is about 220 classes. With the switch on today, `halves_plan` finds the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> too low, says so, and
the single run goes ahead (tested). So turning the switch on does nothing until the runner takes the longer list.
Needed before the MacBook proof, outside this line's targets: raise `ONLY_TESTING_MAX` to at least 400 (or take a
`-skip-testing` pair), with a runner version bump; `land_xc.runner_cap()` reads the runner's own number, so the tool
follows. Open questions for that proof: does xcodebuild take 220 `-only-testing` names without a slower start (the set-up row would show it), and does
`BuilderKeepCase`, which runs no test, stay out of the list as `no_tests` says, and does `xc.sh` keep its complete-run verdict
("executed", "complete") for a filtered run.

What changed, 12-11 (second slice):

- `tools/macbook-runner/runner.py`: `ONLY_TESTING_MAX` 400, `VERSION` 52 (job sandbox and kinds unchanged). The runner
  installs a higher main `VERSION` by itself between jobs (SETUP.md "Updates"), so nobody installs it by hand; the
  proof starts once its check-in says `runner_version` 52. With the real cap and the real split list, `halves_plan`
  now gives a plan (halves of 230 and 125 classes at HEAD; 356 classes in the suite, `BuilderKeepCase` left out).
- Until the MacBook checks in as 52, a job of more than 20 filters is refused there; `result_code` reads a refusal as
  OFFLINE, so the Mac mini runs it, never a red. The same raise lets an in-work check narrow to 21..400 touched
  classes where it used to run the whole target (`narrow_in_work`).
- `halves_verdict`: a red in one half beside no result yet (75) in the other is that red; it no longer hides behind the
  75 (Pernille's L1). A 143 beside a 75 stays the wait.
- `run_halves`: a half that comes back 3 sets a stop, and the other half's child is sent SIGTERM; a half's child turns
  that into `HalfStopped`, so `_premerge_once`'s existing `release()` withdraws its job (the `dropped` row, its land/
  ref deleted, which keeps a job that has not started off the runner, and its note), and the answer is 3 (Pernille's
  L2). A job the runner has already started is not stopped by a deleted ref; it runs to its end for nobody, as any
  dropped job does.
- `test_classes` (which `touched_classes` reads) now shares `suite_classes`' read and closure (`class_decls`,
  `test_case_names`): at HEAD it finds all 356 classes; before, 327 (29 subclasses of `BuilderKeepCase` and the like
  missed, so an in-work check never picked them when their files changed).

## Not covered

- A lane's own land check (`land_xc.py check <id>`) still runs the whole target as one job.
- The split list ages: new classes are balanced by the median recorded time as they arrive, so after a while rerun
  `tools/halves_measure.py --split` (it only reads the kept records).
- A real red now costs one more half (about 12 min) before it is reported, where today it is reported at once.
- Withdrawing a half after a 3 deletes its land/ ref; a job the runner has already started runs to its end. The stop
  is kept (`HALF_STOP`) and a second SIGTERM ignored, and the half's wait reads it at each pass, so a raise that a
  helper's `except Exception` swallowed (`overdue`, `waited_out`, a fetch) still withdraws the job (tested).
- A red beside a 75 is reported at once, but the 75 half's job stays queued on its slot: the merge does not ask for
  that tree again, so it runs for nobody unless a later check takes the slot over. Not withdrawn in this slice.
- The runner's mutant files (`tests/macbook_runner_mutants.json`, `tests/macbook_runner_update_mutants.json`) run in
  the nightly job, not here (a full pass is about 120 runs of a 5-minute suite). This slice checked that none of their
  `find` strings went missing and ran its one new mutant (the cap back to 20). Nine `find` strings were already
  missing at the earlier commit, unchanged by this slice.
- `tests/land_xc_cap_test.py`'s check "two copies named wt ... each its full path" fails on this Mac mini at the
  earlier commit too (a `/private/var` path); not this line's.

## Proof, when the Builder batch for build 15 has merged

Gates checked 12-11 (Odalys, 7:10 PM ET), and both are open:

- The Builder batch for build 15 has merged: build 15 was uploaded 12-08 (refused ITMS-90626) and builds 16, 17 and 18
  uploaded by 12-10 7:48 PM (log/events.jsonl, session rows of 1:25 AM 12-09, 12:52 AM and 7:48 PM 12-10); the board has no
  open build-15 line. The old note "no MacBook job until the build 15 Builder batch merges" is met.
- The MacBook runner is on 52: `origin/macbook-results:runner/checkin.json` (what `land_xc.py` ~line 271 reads through
  `xc_route.checkin_state`, and `machines.py` through its `checkin` read) says `runner_version` "52", `at`
  2026-12-11T19:07:50-5:00 AM, status busy (a land check, J-20261211-1906-land-chk-a5ab71-2-1429cf); fetched 7:09 PM, the
  branch's last commit 7:09:56 PM. `ops/machines.json` ("34", `at` 2026-11-22T21:29:47) is a stale file from 11-22, not a
  live read; nothing reads it for this gate.

Switch turned on 12-11 7:10 PM ET (`ops/land_xc_halves.json` `"on": true`). The next merges after this branch lands
run as halves. A lane cannot run a merge, so no halves run exists yet: the Before table is measured, the After waits for
merges after landing. No kept job record of a halves run exists (0 `halves` rows in main's
`ops/metrics/land_xc.jsonl`; the 200 kept jobs are whole runs), so `tools/halves_measure.py` has nothing to read for
the After.

What will be measured, per merge check once it runs as halves: the `halves` row (outcome, first and final codes, classes
per half, seconds) and the two jobs' set-up, tests and tail from their `result.json` and logs, against the Before table
(set-up median 266 s, tests 841 s, a half expected 691 to 800 s); the jobs at once beside them (does a pair at
`FIT_SLOTS` 4 lift the set-up); and the quality number: every merge check the same colour as the single run would have
given, the two halves' executed counts adding up to the suite's 356 classes. If a half comes back 3 (a refused list)
or the pair slows the other merges, set the switch to false (read at each use; today's single run).

## Result

Pending: the switch went on 12-11 7:10 PM ET; no merge has run as halves yet (a lane cannot run one), so there are no
After times. This section takes the merge check times before (above) and after once the merges that follow landing have
run; the measurement is board line T-8251 (added 12-11), and T-7796 stays open until Result holds real times.
{% endraw %}

</div>
