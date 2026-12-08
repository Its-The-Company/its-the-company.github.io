---
layout: "default"
title: "T-7796: the merge&#x27;s unit check in two halves"
section: "documents"
description: "Not yet. MacBook proof waits; this section takes the merge check times before and after."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7796-halves.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-7796-halves.md</code></span></div><h1>T-7796: the merge's unit check in two halves</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 12-08. Line: an Investor #325 c7520061857 (9:27 AM ET 12-08, B "may begin" if it does not slow the Builder work),
after the Operator's c7519193564 (two parts, not six: each part pays about 5 minutes of set-up).

Status: built and tested on the Mac mini with stand-ins. Not proven on the MacBook (that waits until the Builder batch
for build 15 has merged; no MacBook job and no Xcode run was started for this). The switch ships off.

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

## Blocker found: the runner takes 20 filters

The runner's `ONLY_TESTING_MAX` is 20 (`tools/macbook-runner/runner.py`, runner 51) and it accepts no
`-skip-testing`. A half is about 220 classes. With the switch on today, `halves_plan` finds the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> too low, says so, and
the single run goes ahead (tested). So turning the switch on does nothing until the runner takes the longer list.
Needed before the MacBook proof, outside this line's targets: raise `ONLY_TESTING_MAX` to at least 400 (or take a
`-skip-testing` pair), with a runner version bump; `land_xc.runner_cap()` reads the runner's own number, so the tool
follows. Open questions for that proof: does xcodebuild take 220 `-only-testing` names without a slower start (the set-up row would show it), and does
`BuilderKeepCase`, which runs no test, stay out of the list as `no_tests` says, and does `xc.sh` keep its complete-run verdict
("executed", "complete") for a filtered run.

## Not covered

- A lane's own land check (`land_xc.py check <id>`) still runs the whole target as one job.
- The split list ages: new classes are balanced by the median recorded time as they arrive, so after a while rerun
  `tools/halves_measure.py --split` (it only reads the kept records).
- A real red now costs one more half (about 12 min) before it is reported, where today it is reported at once.

## Proof, when the Builder batch for build 15 has merged

Turn the switch on for one merge at a time, the runner's cap raised and installed; compare the result rows' `seconds`
(set-up, tests, tail from `tools/halves_measure.py`) for the pair against the Before table, with the jobs at once beside
them. A quality number beside the time: every merge check green or red the same as the single run would have been on
that commit (no test dropped: the two halves' executed counts add up to the suite's).

## Result

Not yet. MacBook proof waits; this section takes the merge check times before and after.
{% endraw %}

</div>
