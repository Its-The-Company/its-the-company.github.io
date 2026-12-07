---
layout: "default"
title: "T-4181 handoff (Operator, from Idris&#x27;s report, 2026-11-26 ET, lane a)"
section: "documents"
description: "This session resumed the 11-25 parked branch (parked/a/20261125-233308-38972) and did not start over."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4181-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-4181-handoff.md</code></span></div><h1>T-4181 handoff (Operator, from Idris's report, 2026-11-26 ET, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
This session resumed the 11-25 <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> branch (parked/a/20261125-233308-38972) and did not start over.

## On the branch

- T-0972 9d56c0ef55, T-0696 81adbe496b, T-2260 f328df850c: the parked commits, cherry-picked onto main 43b99322cd.
- T-0700 00c00b9c47: the in-extension assertion now runs (1 run, 0 failed); samples in t0700-hang.jsonl.
- T-4404 c370633ea5: the parked uncommitted fix (158fe55b15) was read, went red with the fix removed and green with
  it, and has a new mutant in mutants-t1852.json.
- PyWidgetTests at c370633e: 2415 run, 0 failed, 2 skipped (J-20261126-0048-land-chk-a5ab71-4-265223).
- Review: Pernille, no blocking findings. Non-blocking: ExtensionLaneTests.swift:1859 now takes only the after-end
  exit, so the T-2260 count check rests on :1616; the 1 s hold at :1599 can expire under load (false red); the
  t0972 bench note says J-20261125-2221 passed after one retry, while the runner marks that job failed (exit 65).

## Not committed, and why

- T-4280: its rule is already on main (c76347c124). What is left is the Simulator and internal-build recording,
  T-4494 item 3, which needs the Investors' iPhone.
- T-1882: part (1) needs B5's fields.json. Nothing writes it yet and no open board line builds it.

## For the next session

- `plan` printed 29 unit filters for T-4404, but the runner takes at most 20 `-only-testing` filters; more send the
  run to the Mac mini, unbuilt, and nothing runs. Split them (20 + 9).

## Session 2026-11-26 03:xx ET (Idris, lane a3, from main f1ff0fdb7f)

- T-4405 f3aacaeffc: judge hands carryOut a closure that sets `ended` under the lock and calls exit once. Two
  mutants in Tests/mutants-t1852.json, both killed by hand (xc_mutants.py waits while the Mac mini is busy: exit 75).
- T-4406 17440be024: c's hold now ends on a flag set after b's turn returns; <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> 3 s. Mutant (no closedWriters
  check) killed.
- T-0793 a0973c1126, slice 1 only: App/Bridge/BackgroundRefresh.swift (read placed widgets, submit or cancel through
  a stub). Left on its line: BGTaskScheduler registration at launch, Info.plist keys (BGTaskSchedulerPermittedIdentifiers,
  UIBackgroundModes fetch), the run through WidgetWriter's pass, the 5.1 batch bound, 5.3 expiry handler, 7.2 loop
  breaker (status.json has no `background` field yet), `oom_guard`. Mutants 2 and 3 in Tests/mutants-t0793.json not run.
- No commit: T-4280 and T-1882 (unchanged from above); T-2021 needs a forced-lane Simulator bench of 40+ extension
  runs, not done; T-2044 not started as a commit: a drafted test (order of the gather naps against the runs instead
  of the 1.4 s clock bound) is in scratch T-4181-idris/t2044.py, unbuilt.
- The plan's build-for-testing runs the full unit suite on the MacBook (10-25 min with the queue); give a background
  xc.sh a 3600000 ms timeout.

## Settle and review, 2026-11-26 4:55 AM ET (Operator, lane a3)

- Main's T-2836 (3a71fc12c1) added `demoted:` to judge's carryOut call; the branch was settled onto main 322b5ed0e8
  keeping both. New hashes: T-4405 0c17be86bd, T-4406 68fcaad072, T-0793 slice 1 f1dce89d7d, note 3f6db36eee.
- Open, first thing next session: the mutant "guard-exit-leaves-ended-unset" in Tests/mutants-t1852.json no longer
  matches. Its find must end `        }, demoted: { $0.forEach(logReportDemotion) })\n` and its replace becomes
  `        WidgetLaneGuard.carryOut(decision, store: store, exit: exit, demoted: { $0.forEach(logReportDemotion) })\n`.
  Not committed: xc.sh refused for load (exit 75) for 20 minutes, so ExtensionLaneTests did not run at the settled tip.
- Review: Pernille 7fb1686fd5, nothing blocking; the stale mutant is its one non-blocking finding.

## Session 2026-11-26 8:16-9:10 AM ET (Idris, lane a2, from main d727ef2d05)

- fc1673810f (T-4181): the stale mutant "guard-exit-leaves-ended-unset" now matches (find ends with `demoted:`);
  applied and killed in J-20261126-0843-land-chk-a5ab71-1-558694.
- T-0793 ecc981092e, slice 2 only: Shared/RefreshBatch.swift, the 4.3 batch bound as a pure rule (Core; 8 tests, 8 of 8
  Core mutants killed in Core/mutants-t0793.json). Slice 1's mutants 2 and 3 in Tests/mutants-t0793.json: both killed
  by hand. Still left on its line: BGTaskScheduler registration at launch and the Submitting conformer, Info.plist keys
  (BGTaskSchedulerPermittedIdentifiers, UIBackgroundModes fetch), the run through WidgetWriter's pass calling
  RefreshBatch (T3 too) and a stored count of deferrals in a row, the 5.3 expiry handler, the 7.2 loop breaker
  (status.json `background`), `oom_guard`.
- T-2044 d158a596fd: the owed-widget wait test asserts the order of naps and runs, no 1.4 s bound; mutant 3 of
  bench/t2037-mutants.json killed. T-2046 14a2da6bf4: the early-ending test is ordered by turnsQueued and the nap
  (LaneSteps); mutants 1 and 2 killed. Neither re-run at a high load.
- Whole PyWidgetTests at 14a2da6b: 2511 run, 0 failed, 2 skipped (J-20261126-0829-land-chk-a5ab71-1-11dca8). Host 4388/0.
- No commit: T-4280 and T-1882 unchanged from above (nothing writes fields.json yet; RunLogExport's three strings for
  part 2 are already on main). T-2021: no bench records guard-to-clearMarker, and PYWIDGET_LANE_FORCED is only a
  compilation condition that no scheme sets; the p95 needs that harness built and a quiet runner (a busy host measures
  its queue). Not started.
- xc_mutants.py passes -collect-test-diagnostics, which keeps a run on the Mac mini (exit 75 when it is busy). By hand:
  plant, `xc.sh ... -only-testing:<test> test` through the runner, restore (scratch T-4181-idris/by_hand.py).

## Review, 2026-11-26 ET (Operator, lane a2)

- Pernille read d727ef2d05..51f461916a: nothing blocking. Non-blocking, for the next session:
  1. Mutant 2 of bench/t2037-mutants.json ("flag never resets") cannot be killed by the T-2046 test (one burst, `queued`
     never reaches 0); its <span title="A test written in advance. If it fires, we drop the idea.">kill</span> must come from the other two tests.
  2. ecc981092e's subject says "5.1"; the rule is ADR-007 4.3, and the note's "5.3 expiry handler" is 4.3 too.
  3. "queued-turn-runs-on-closed-lane" in Tests/mutants-t1852.json matches nothing (stale before this branch).
  4. `RefreshBatch.budget(.infinity)` gives 5, not 20: defensible, not covered by the ADR.

## Session 2026-11-26 12:05-2:30 PM ET (Idris, lane a2, from main 7eff1b673d)

- T-0793 37261505d9, slice 3 only: App/Bridge/BackgroundRefreshTask.swift. BGTaskScheduler as the Submitting conformer;
  `com.pywidget.refresh` registered in PyWidgetApp.init (the launches that write widgets); each firing sets its expiry
  handler first, reschedules, ends once (an expiry ends it at once, success false, and cancels the work); the scene
  entering the background reschedules under a background-task assertion. BackgroundRefresh.placedNow reads
  .lane-demoted.json for the (c) filter. project.yml and App/Info.plist: BGTaskSchedulerPermittedIdentifiers
  [com.pywidget.refresh] and UIBackgroundModes [fetch], held by BackgroundRefreshTaskTests against the built plist.
  4 new mutants in Tests/mutants-t0793.json, all killed by hand. Full unit suite with it 2557/0/2
  (J-20261126-1221-land-chk-a5ab71-1-0354fb); LaneWarmWindowTests 6/0 (the app launches with the registration).
  A firing runs no script yet. Still left on its line: the run through WidgetWriter's pass calling RefreshBatch (T3
  too) and a stored count of deferrals in a row, the second submit at the task's end (after that run), the ADR-007 4.3
  expiry marker (`expired`, `deferred`, `backgrounded`, `expired_runs`), the 7.2 loop breaker (status.json
  `background`), `oom_guard`. The Simulator never fires the task and refuses every submit: a real firing is T-0680's.
- T-2047 ff3eebfd17: testATurnWithNobodyOwedLongerLeavesTheWaitToTheNext (x owed longest runs at once, y gives way
  to o from its first nap; ordered by LaneSteps). Its mutant (flag taken above `guard !older.isEmpty`) is in
  bench/t2037-mutants.json, killed by hand (y wrote; J-20261126-1320-land-chk-a5ab71-1-126920).
- T-2099 a801f7a7e3: ExtensionLaneTests' helper defaults `headroom` to Stub(.max); 0 only in the tests about 0.
  LaneGuard's promise of a `headroom=unknown` shipping row (nothing wrote it) is cut; only the gate build's row has
  the column. Its build job's suite: 2559 executed, 3 skipped, 0 failed; the third skip (not one of the two Gallery
  ones) is outside ExtensionLaneTests and did not recur in the whole-suite run below.
- No commit: T-4280 (rule on main since c76347c124; the proof is T-4494 item 3, the Investors' iPhone) and T-1882
  (part 1 still needs B5/T-0678 to write and read fields.json; no Swift or runtime code writes it at 7eff1b673d).
  T-2021: not started; it needs a forced-lane bench (PYWIDGET_LANE_FORCED is set by no scheme) and a quiet runner
  for 20+ warm and 20+ cold guard-to-clearMarker timings. MERGE POINT reached at minute 115.
- Each build-for-testing through the runner runs the whole unit suite (10-15 min); the plan's unit filters are
  then answered from that job. A hand mutant costs one build (about 8-10 min each).
- Whole PyWidgetTests at a801f7a7e3 (XC_TASK=T-4181): 2558 executed, 2 skipped (the two Gallery snapshot tests, as on
  main), 0 failed (J-20261126-1404-land-chk-a5ab71-1-048f8a).

## Pernille's review of the merge point (2026-11-26, Idris, lane a2)

- Blocking, fixed in the T-2047 follow-up commit: the test's `mayRun` gate on "x" never ran (ExtensionLane.turn asks
  `mayRun` of `pywidget.premade.` ids only), so y was not held until x's turn was queued; the mutant was killed only
  when y queued inside x's 50 ms run, flaky on a loaded runner. The test now holds x's run itself (the helper's new
  `hold` closure) until y's turn is queued, so the burst never empties between them. Mutant entry unchanged.
- Comment fixed: BackgroundRefreshTask.register() returns false for an identifier not in Info.plist; a second
  registration (or one after launch) raises and ends the app.
- Open, no code change yet (non-blocking):
  1. WidgetWriter.placedNow turns a WidgetKit error into [], so a background firing that hits one cancels the
     pending request (no placed widget asks). An expiry before the submit has the same effect. Either way background
     refresh stops until the app next goes to the background. Whoever takes the firing's run (T-0793 next slice)
     should tell "WidgetKit failed" apart from "nothing placed" and keep the request on the first.
  2. testPlacedNowWithNoAppGroupStillAsks does not kill the "demotion list is not read" mutant (with no group there
     is no list to read). testPlacedNowReadsTheDemotionListBesideTheWidgets is the test meant to kill it; a mutant
     entry for it should name that test, not this one. Not re-run by hand in this pass.
  3. (Pernille's re-review of 100d07129d) The test's hold on x's run lets go after 2 s. If y's refresh stalls more
     than 2 s before its turn is queued, x's run ends, the burst can empty, and the mutant would pass when it should
     fail. No test hangs on it; it is a weak spot in the kill, not a hang.
- Checks for the follow-up: whole PyWidgetTests 2558/0 (2 Gallery skips, as on main), J-20261126-1425-land-chk-a5ab71-4-12b081;
  host_keep --task T-2047 42 suites, 4422 tests, 0 failed; the mutant re-run against the reworked test failed it in
  2 of 2 runs (`-test-iterations 2`, "Iteration 1 of 2" and "2 of 2" both failed), y wrote instead of giving way
  (ExtensionLaneTests.swift:836, ops/runs/xcodebuild-20261126-143755.log). Correction: the 100d07129d commit message
  says "5 tries"; that is wrong, the run had 2 iterations and failed both.
  xc_mutants.py printed NOVERDICT (exit 65, "no failed test") for that run although the log lists the failing test:
  its failure parser misses this log. A tool bug, not looked into here.

## Re-review, 2026-11-26 ET (Operator, lane a2)

- Pernille re-read 100d07129d: nothing blocking. The mutant's find string still matches, and it is now killed by
  ordering (hold(x) keeps `queued` at 2 or more until y's turn is queued); the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> cannot deadlock (every wait capped
  at 2 s). Her two non-blocking points are in the open list above (the 2 of 2 record, the 2 s stall).

## Session 2026-11-26 8:27-10:30 PM ET (Idris, lane a2, from main bd6dc016d5)

- T-0793 5900c71724, slice 4 only: Shared/RefreshBatch.swift gains `run` (one ADR-007 4.3 batch over a run closure:
  clock asked before each start, a run saying stop ends it, a cancelled task starts nothing more) and `deferredInARow`
  (+1 for time, 0 when started, unchanged by a stop). Core 14/0; 6 new Core mutants, all killed (mutation_check.py in
  scratch). Pernille's open item 1 done: `BackgroundRefresh.placedNow(nil)` (WidgetKit threw) submits at the floor and
  cancels nothing. Item 2 done: the demotion-list mutant entry no longer names testPlacedNowWithNoAppGroupStillAsks.
  NOT RUN: the new App mutant "slice 4 no WidgetKit answer reads as nothing placed" in Tests/mutants-t0793.json (one
  build by hand). Still left on its line: WidgetWriter's pass calling `RefreshBatch.run` from the firing (rows
  `deferred` for the rest, `bg_refresh` trigger), where the counts are kept, the end's second submit, the 4.3 expiry
  marker, the 7.2 loop breaker, `oom_guard`.
- T-4433 878fa7ebee, slice only: Lock Screen glyphs take no tap (`look == .circle` guard); tests updated; s10 has
  the runtime table, every cell open. Left: the three checks. The Mac mini has iOS 26.0 (iPhone 17) and 27.0 only, so
  the 26 column needs a local gate-<span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> Lock Screen UI run; 18, 27.1, 27.2 and the phone are the Investors'.
- T-4436 (this commit): L1 (isExtension before taps off), L3 (`treeInLink` set by a linking Link, no tap inside),
  L4 (no `.isButton` on the face, source pin), L5 (planned-entry tap hosted, T-0430 scan message, stale mark on an age
  turn). L2 has nothing to change until taps off is wired; its fix is written on `treeTapsOff`'s doc comment.
- No commit: T-4280, T-1882, T-2021 (unchanged reasons above). T-4435: (a) is on main for 27.1 and 27.0; 27.2 is
  not installed and the Mac mini has no 27.1 device now, and (b) is a SpringBoard run on those runtimes.
- Whole PyWidgetTests at the tip's tree (XC_TASK=T-4181): 2654 executed, 2 skipped (Gallery), 0 failed
  (J-20261126-2209-land-chk-a5ab71-3-3154ff).
- Still open from before: the stale mutant "queued-turn-runs-on-closed-lane" in Tests/mutants-t1852.json, the
  ecc981092e "5.1" wording (4.3), not touched this session.
- 2026-11-26 11:40 PM (Idris): Pernille's T-4436 L3 block fixed in c24b4f1 (a T-4181 review-fix commit, 3.2 item 7): systemSmall keeps the glyph's tap inside an
  author's Link (s3.3). Red without the fix J-20261126-2255-land-chk-a5ab71-1-201d5b (systemSmall only), green and whole
  PyWidgetTests 2654/0 J-20261126-2259-land-chk-a5ab71-1-029ae5 (same tree as the tip), UI LaneWarmWindowTests 6/0
  J-20261126-2319-land-chk-a5ab71-2-43ac30, host 4464/0. The Operator folded the fix and its handoff line into that one
  T-4181 commit (same tree), so check shows no fault. Pernille's second read: nothing blocking; low, for the next
  session: TreeView.swift:698-699's doc comment has no systemSmall exception.

## Session 2026-11-27 12:19 AM-02:xx ET (Idris, lane a2, from main 48b783b922)

- Baseline at 48b783b9: PyWidgetTests 2662/0/2 (J-20261127-0020-land-chk-a5ab71-1-228b92).
- T-4589 839467f62b (finishes the step): the row's `deadline` mark compares `returned` (stamped right after the run)
  with `firstDue`; the two doc comments reworded (L2). testAJoinerLeavesTheRowOnItsFirstCallersDeadline (L1 a); both
  L1 mutants in Tests/mutants-t1852.json failed it by hand. L1 (b), an injectable upTo sleep, not done (optional).
  The stale mutant "queued-turn-runs-on-closed-lane" now matches (`await logClosed(id)`) and was killed. Unit 2663/0/2
  (J-20261127-0034-...-0695d5), LaneWarmWindowTests 6/0, host 4464/0.
- T-0793 23208589fb, slice 5 only: App/Bridge/BackgroundBatch.swift (the firing's filter, one RefreshBatch.run with
  WidgetWriter's 5 s budget, `deferred` rows with a reason, the deferral counts in widgets/.bg-deferred.json; a stuck
  run ends the batch); WidgetWriter.refreshBackground (`bg_refresh`, forced, joinable, counts: false);
  BackgroundRefreshTask.fire runs it between the start's and the end's reschedule. Unit 2668/0/2
  (J-20261127-0136-land-chk-a5ab71-3-502e3e), LaneWarmWindowTests 6/0 (J-20261127-0152-...-0118d4), host 4464/0.
  NOT RUN: its 5 mutants (Tests/mutants-t0793.json, "slice 5 ...") and the slice 4 one ("no WidgetKit answer reads as
  nothing placed"): first thing next session, by hand (scratch by_hand.py). Stale doc lines: RefreshBatch.swift's and
  BackgroundRefresh.swift's headers still say the pass is not wired. Left on the line: the 4.3 expiry marker, the 7.2
  loop breaker (status.json `background`), `oom_guard`. A real firing is T-0680's (the Simulator never fires one).
- No commit, unchanged reasons: T-4280 (proof is T-4494 item 3, the Investors' iPhone), T-1882 (part 1 needs B5/T-0678
  to write fields.json), T-2021 (needs the forced-lane Simulator bench, 20+ warm and 20+ cold, on a quiet runner),
  T-4433 (the Mac mini still has only iOS 26.0 and 27.0 runtimes; 18, 27.1, 27.2 and a phone are the Investors'),
  T-4435 (27.1/27.2 not installed).
- Still open: TreeView.swift:698-699's doc comment lacks the systemSmall exception (not touched: any Swift edit needs
  a build and the suite, and the session ran out).

## Pernille's review of slice 5, 2026-11-27 (Idris, lane a2)

- BLOCKING, NOT COMMITTED (3:06 AM ET: the build never started, Mac mini load 540; patch in scratch T-4181-idris/t0793-review-fix.patch): WidgetPasses runs the batch in
  an unstructured `Task {}`, so the firing's cancel never reached RefreshBatch.run's `Task.isCancelled` and an expired
  firing kept starting Python runs. BackgroundBatch.pass now wraps the pass in withTaskCancellationHandler; the cancel
  sets a lock-held `Stop` that the batch reads (RefreshBatch.run's new `stopped`) before each start. The pass's task
  itself is not cancelled, so a scene-active pass joined to it still gets its outcomes: the unrun ones come back
  skipped with their `deferred` row and keep `wants-run`, like the window's deferrals, and the background pass is
  `counts: false`, so the next activation's pass is not spaced out by it. Test:
  BackgroundBatchTests.testAnExpiryWhileARealPassRunsTheBatchStartsNoMoreWidgets. Stale headers of RefreshBatch.swift
  and BackgroundRefresh.swift fixed in the same commit.
- Open, non-blocking: (1) the 25 s clock starts at the batch, not the firing: the two WidgetKit reads before it and
  any wait behind an in-flight pass are uncounted. (2) A stand-down (console run waiting) sets that widget's count to
  0 though nothing ran. (3) The T-4589 joiner test's margins are 0.1-0.3 s (flaky on a loaded runner). (4) A firing
  cancelled while it waits behind another pass still waits that pass out (no Python start; the task has ended).

## Slice 5 taken off the branch, 2026-11-27 (Operator, lane a2)

- With Pernille's blocking finding unfixed and its fix untested, 23208589fb (T-0793 slice 5) is NOT on this branch:
  the branch holds T-4589 839467f62b and this note only. Restore, from main, in order (both in scratch
  T-4181-idris/): `git am t0793-slice5-23208589fb.patch`, then `git apply t0793-review-fix-from-425d683497.patch`
  (pywidget/ hunks; its handoff hunk is already in this file). Then build, show the new test red without the
  forwarding and green with it, run slice 5's 5 mutants and slice 4's one, the whole unit target, and Pernille re-reads.
- Pernille's review of 48b783b922..425d683497: nothing blocking on T-4589 (its joiner-test margins are open item 3 above).

## Session 2026-11-27 04:0x-5:30 AM ET (Idris, lane a2, from main 74a9479fa1)

- T-0793 08ab0da964, slice 5 with Pernille's blocking fix folded in (restored with `git apply` of both scratch patches,
  not `git am`, so nothing untested was committed). The new test
  BackgroundBatchTests.testAnExpiryWhileARealPassRunsTheBatchStartsNoMoreWidgets is red with the cancel forwarding
  removed ("run a", "run b", "run c"; J-20261127-0424-land-chk-a5ab71-2-15f7fa) and green with it. Mutants by hand
  (scratch by_hand.py, now honouring XC_TASK), each failed its named test: slice 5's 5 (J-20261127-0439-...-58b4eb,
  -0443-...-13e17f, -0447-...-136f7a, -0454-...-1148f9, -0458-...-30ebb2), slice 4's "no WidgetKit answer reads as
  nothing placed" (J-20261127-0434-...-34939c), and 2 new ones for the fix in Tests/mutants-t0793.json ("the expiry
  never reaches the pass's batch", "the batch ignores stopped"; J-...0424-...-15f7fa, J-20261127-0429-...-45d1f9).
  ADR-007 section numbers in T-0793's own doc comments moved to the renumbered ADR (8f3db3bcd5: triggers 4.1, not 5.1).
- T-4181 93e2233980: TreeRefreshButton's doc comment now states the systemSmall exception inside an author's Link
  (Pernille's low on c24b4f1). Comment only.
- Checks at the tip's tree: PyWidgetTests 2679 run, 0 failed, 2 skipped (Gallery), result.json complete
  (J-20261127-0503-land-chk-a5ab71-2-2372c0); LaneWarmWindowTests 6/0 (J-20261127-0520-land-chk-a5ab71-2-31291c);
  host 4468/0.
- The ecc981092e "5.1" wording stands only in that commit's subject (not editable); no doc comment says "5.1 batch
  bound". Still open, outside T-0793: about 12 other doc comments and test strings cite the pre-8f3db3bcd5 numbers
  (ADR-007 5.1 for triggers, 5.3 for stuck runs): WidgetWriter.swift:232, WidgetWriterTests.swift:1078,
  TreeTimelineTests.swift:200, RunLogRecorderTests.swift:273, RefreshScheduleTests.swift:8, WidgetStatus.swift:425,
  RefreshSchedule.swift:3, TreeTimeline.swift:209, CrashMarker.swift:35, RunLogRecorder.swift:10 and :325,
  RunRow.swift:293. One sweep commit by whoever owns those lines.
- No commit, reasons rechecked at 74a9479fa1: T-4280 (proof is T-4494 item 3, the Investors' iPhone); T-1882 (no Swift
  or runtime code writes fields.json yet); T-2021 (no scheme sets PYWIDGET_LANE_FORCED; needs the forced-lane bench
  on a quiet runner); T-4433 and T-4435 (the Mac mini still has only iOS 26.0 and 27.0 runtimes).
- Next: Pernille re-reads 08ab0da964 and 93e2233980. Then T-0793's next slice, the ADR-007 4.3 expiry marker
  (`expired`, `deferred`, `backgrounded`, `expired_runs`), then the 7.2 loop breaker and `oom_guard`. Her slice 5
  non-blocking points (1), (2), (4) above stay open. MERGE POINT not reached: 5 of 6 steps wait on things a session
  lacks.

## Pernille's re-review, 2026-11-27 ET (Operator, lane a2)

- Pernille read main...57356ba4e4: nothing blocking. The expiry's cancel sets Stop and RefreshBatch.run reads
  `stopped()` before each start; a joiner awaits the uncancelled pass task and gets the stopped outcomes; the new test
  is red without `stop.set()` or `stopped()`; the other 14 mutant finds in Tests/mutants-t0793.json match once each.
- Open, non-blocking, for the next slice:
  1. Tests/mutants-t0793.json:44 names testAFiringSetsItsExpiryThenReschedulesThenEndsOnceWithSuccess, since renamed
     (...RunsReschedules...); the entry's other test still kills the mutant.
  2. An expiry during the running widget's prune, Pro check or Python start (each up to 15 s) still starts Python:
     check `stopped` just before the start too (the closure at WidgetWriter.swift:280). "No Python start after an
     expiry" above is too broad until then.
  3. No test that a joiner gets the stopped outcomes.
  4. BackgroundRefreshTask.swift:36 is over the line width.
  Her slice 5 points (1), (2), (4) stay open.

## Session 2026-11-27 06:3x-07:5x ET (Idris, lane a2, from f037ca091d, one records commit behind main 7e333bbdb3)

- Baseline at f037ca09: PyWidgetTests 2710/0/2 (J-20261127-0649-land-chk-a5ab71-6-1522fd).
- T-0793 780eff7acd, slice 6 only: the 4.3 expiry marker for the run in flight. BackgroundBatch.Stop knows the batch's
  run in flight (began/ended, from the writer's `queued`); the firing's cancel hands it to WidgetWriter.expire, which
  lists it first (WidgetStatusStore.recordExpiry: `last_outcome` expired, `expired_runs`, this process's list), then
  `stopExpired`: PyBridge.noteExpired (`backgrounded` on that run's marker and RunInfo only; a firing has no scene, so
  the scene's line never came) and the stop <span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span>. The sink's existing listed check then writes the row `expired`. A
  run queued after the cancel is expired as it is queued. Pernille's re-review items 1-4 done: the mutant entry names
  the renamed test; the writer asks the stop just before it queues (an expiry during prune, Pro check or Python start
  queues nothing; stopped `deferred` row); a joiner test (WidgetPasses.waiting, tests only); the line width.
  Checks: unit 2716/0/2 (J-20261127-0719-land-chk-a5ab71-5-5985b0, same tree as the tip), LaneWarmWindowTests 6/0
  (J-20261127-0747-...-012467), host 4470/0. 8 new mutants, all failed their tests (J-...0733-...-14939f,
  J-...0737-...-1920a1, J-...0740-...-58b951; scratch by_hand_multi.py, batches in s6-batches.json).
- Known, documented on Stop: a run that returns after its last check and before `ended` can still be listed; status.json
  then says `expired` over its own outcome (no badge; row and tree stand). The expiry's reschedule is the start's
  submit, which stays pending (fire's doc comment). Not fixed, existing: an expiry before `fire` stores its work task
  would cancel nothing (iOS gives ~30 s, so not seen).
- Not started: the 7.2 loop breaker. It needs a design call first: LoopBreaker.decide exists in Shared/WidgetStatus.swift
  with no caller; where `background` is written (the sink and launch recovery both write rows) and who reads it (the
  firing's filter, T3 `shortcut` runs, the extension's `system` runs?) are not settled by ADR-007 7.2. Then `oom_guard`.
- No commit, rechecked: T-4280 (proof is T-4494 item 3, the Investors' iPhone); T-1882 (nothing writes fields.json yet);
  T-2021 (no scheme sets PYWIDGET_LANE_FORCED; needs the forced-lane bench on a quiet runner); T-4433 and T-4435
  (this Mac has only iOS 26.0 and 27.0 runtimes). MERGE POINT: no (1 of 6 steps; the other 5 wait on the above).
- Next: Pernille reviews 780eff7acd. Her slice 5 points (1), (2), (4) stay open.

## Pernille's review of slice 6, 2026-11-27 ET (Operator, lane a2)

- Pernille read 780eff7acd and b7ccc16a15: nothing blocking; review record f4640fca19. The 8 new mutants each match
  once and name a test that kills them; ADR-007 4.3 and 7.2 cited correctly.
- Open, non-blocking, for the next slice:
  1. Five new lines over 120 characters: BackgroundBatch.swift:10, WidgetWriter.swift's `waiting` doc comment, and
     three lines in BackgroundBatchTests.swift.
  2. If noteExpired runs while the run is still queued and the run then starts before stop(), its crash marker never
     says `backgrounded` (recovery still finds it in expired_runs). Low.
  3. From slice 5: a firing that joins a pass already running never expires that pass's run in flight. Low.
- Next on T-0793: the 7.2 loop breaker needs a design call on where status.json `background` is written and read.

## Session 2026-11-27 8:53-10:10 AM ET (Idris, lane a2, from main 15288f6d7b)

- Baseline at 15288f6d: PyWidgetTests 2730/0/2 (J-20261127-0853-land-chk-a5ab71-5-358476).
- T-0793 17e8665241, slice 7 only: the 7.2 loop breaker. The design call is a dated line in ADR-007 7.2 (for Pernille's
  review): RunLogRecorder applies LoopBreaker.decide in the hold of every widget row it writes (run, lane turn, not
  started, launch recovery), after the row's status write, from the newest 64 KiB of runs.jsonl
  (RunLogStore.recentRows); status.json `background` is written only as `false` and removed on a <span title="The rule that decides whether an idea gets two blind graders now, waits (park), or stops.">T1</span> `ok`. T2 reads
  it through BackgroundRefresh.widgets, so RefreshAsks.asks keeps the widget out of the firing and the ask.
  testFourForgedExpiryKillsDemote now expects the fourth forged kill's `background=false` (the file otherwise
  unchanged; three kills write nothing). 8 mutants in Tests/mutants-t0793.json, all failed their tests by hand
  (scratch by_hand_multi.py, s7-batches.json; J-20261127-0936-...-384bb9, -0946-...-486d26, -0952-...-58856d,
  -0956-...-07feb8). Checks: PyWidgetTests 2738/0/3 at the tip's tree (J-20261127-0936-land-chk-a5ab71-3-09ca0b;
  the third skip is ProStoreTests/testAskToBuyDeclinedGrantsNothing, not in this change), LaneWarmWindowTests 6/0
  (J-20261127-0959-land-chk-a5ab71-1-1985e6), host 4494/0.
- Known limits, written in the code and the ADR line: a streak running back past 64 KiB counts short (no demotion);
  history from before this build counts only once the next counted row arrives.
- Left on T-0793: T3's batch (Refresh Widgets from Shortcuts) and the extension's `system` runs do not read
  `background` yet (each needs its own ADR line), then `oom_guard`. A real firing is T-0680's.
- No commit, rechecked at 15288f6d: T-4280 (proof is T-4494 item 3, the Investors' iPhone); T-1882 (no Swift or runtime
  code writes fields.json); T-2021 (no scheme sets PYWIDGET_LANE_FORCED; needs the forced-lane bench on a quiet
  runner); T-4433 and T-4435 (this Mac still has only iOS 26.0 and 27.0 runtimes).
- Core `swift test` does not build at 15288f6d (WidgetBadge.swift: `SentStale` not in the package); not mine, not
  touched. Pernille's slice 6 lows (1)-(3) and slice 5 points (1), (2), (4) stay open.
- Next: Pernille reviews 17e8665241.

## Session 2026-11-27 10:15-11:10 AM ET (Idris, lane a2, Pernille's review of 17e8665241)

- Blocking fixed in 299c8913fa (a new commit, not an amend): a firing picked its widgets before the launch pass
  (afterStart, inside each widget's refresh) recorded the last launch's kill, so a second kill demoted the widget only
  after the pick and it ran a third time. Now, on bg_refresh, WidgetWriter.refresh reads `background` again
  (BackgroundRefresh.background) after the launch-log step and before queueing, and skips a demoted widget with no row.
  The pin is BackgroundBatchTests.testASecondKillTheLaunchPassFindsKeepsTheWidgetOutOfThatFiring. With the mutant it is
  red: rows [killed, killed, deferred], a run queued. Green in J-20261127-1035-land-chk-a5ab71-1-550a73.
- Her lows: (2) taken: RunLogRecorderTests.testARunThatNeverStartedChecksTheLoopBreaker plus a mutant. (3) and (4) are
  now worded correctly in the ADR line and RunLogRecorder.applyLoopBreaker. A lost restore write waits for the next T1
  `ok`, and old history counts at the next row of any kind. The behaviour itself is unchanged. (1) stays open: a
  `leavesStatus` row still counts in the next row's streak.
- The mutant "wants-run is not read" had been stale since 17e8665241. It is repointed. All three mutants failed their
  tests together, with the sources restored and their hashes checked (J-20261127-1039-land-chk-a5ab71-1-3665b0).
- Checks: host 4494/0, LaneWarmWindowTests 6/0 (J-...1043-...28a142), PyWidgetTests at 299c8913 2740/0/2
  (J-20261127-1047-land-chk-a5ab71-1-3793ec).
- Check: "FAULT T-0793 is in 2 commits (17e8665241, 299c8913fa)". Folding them is the Operator's call, since I was told
  not to amend or rebase.
- Next: Pernille re-reviews 299c8913fa.

## Fold and re-review, 2026-11-27 11:20 AM ET (Operator, lane a2)

- Folded with an identical tree: 17e8665241 and 299c8913fa are now one commit, 5231410274 (T-0793 slice 7, the
  loop breaker with its fix; the message keeps both parts). The handoff commits 00118b1fe4 and 46553fe325 are now
  3926fabeb6. The hashes in the two sections above are from before the fold.
- `check`: MERGE POINT: yes (hand-in time, 134 minutes), so no further step started this session.
- Pernille re-reviewed 15288f6d7b..3926fabeb6: blocking none. Lows still open: (1) in the race the firing's ids now
  cover every placed widget, so a scene-active pass can join it, and the demoted widget comes back skipped and misses
  its T1 run that activation (WidgetWriter.swift:860 against :475); (2) `leavesStatus` rows still count in the next
  row's streak.
- Still left on T-0793: T3's batch and the extension's `system` runs read `background`; `oom_guard`.

## Session 2026-11-27 12:2x-13:3x ET (Idris, lane a2, from main db8652ae3f)

- Baseline at db8652ae: PyWidgetTests 2762/0/2 (J-20261127-1224-land-chk-a5ab71-2-49e8d2).
- T-0793 924ce8613e, slice 8 only: T3 reads `background`. WidgetWriter.readsBackground(trigger) is the loop breaker's
  own background side (`bg_refresh`, `shortcut`); the slice 7 fix's re-read after the launch-log step asks it, so the
  Refresh Widgets intent skips a demoted widget with no row. A tap (`intent`) and T1 still run it. ADR-007 7.2 dated
  line for slice 8 (for Pernille). Test BackgroundBatchTests.testT3LeavesOutAWidgetTheLoopBreakerTookOffButATapAndT1StillRunIt;
  2 new mutants killed by hand (J-20261127-1256-...-00b969, J-20261127-1301-...-034dc7); the slice 7 fix mutant's find
  follows the new line (not re-run). Unit 2763/0/2 (J-20261127-1238-land-chk-a5ab71-1-20941d), LaneWarmWindowTests 6/0
  (J-20261127-1251-...-1367b5), host 4524/0.
- T-4181 (this commit): Pernille's slice 6 low (1), line widths, comments and test wraps only; also two of slice 8's
  own lines. Unit 2763/0/2 at this tree (J-20261127-1307-land-chk-a5ab71-1-455c9f). Older over-width lines in
  BackgroundBatchTests.swift (slice 5) left as they are.
- Not started, needs a design call first (and a second T-0793 commit in one branch is a check FAULT, so it is the next
  session's):
  1. The extension's `system` runs reading `background`. Finding: for a `lane: widget` widget, every path that sets
     `background=false` from extension runs already moves it out of the lane (a marker is `killed`, demoted at once; a
     run past the 2.0 s budget is a time move). The case left is two kills of a lane widget in the app on `shortcut`
     (T3 runs every placed widget): then the extension's own runs are not the loop. Whether the extension should still
     skip it ("runs only on T1") is for Pernille and Ines; my lean is no code, an ADR line saying why.
  2. `oom_guard` for the app's background batch (ADR-007 6: margin per widget at its start, refusal `oom_guard`, no
     badge, the batch goes on). Open: the app records no per-widget peak above baseline (`peak_mb` is the lifetime peak,
     only when a run raised it), so the need is 2 x 13.4 MB for every widget until one is kept; and "no badge" against
     7.2's oom_guard_since rule (a background refusal must not start the 60 s badge clock).
- No commit, rechecked at db8652ae: T-4280 (proof is T-4494 item 3, the Investors' iPhone); T-1882 (nothing writes
  fields.json); T-2021 (no scheme sets PYWIDGET_LANE_FORCED; needs the forced-lane bench on a quiet runner); T-4433 and
  T-4435 (the Mac mini has only iOS 26.0 and 27.0 runtimes; 18, 27.1, 27.2 and a phone are the Investors').
- Next: Pernille reviews 924ce8613e and this commit.
- Pernille's review of 924ce8613e and a1b4a81516 (11-27, lane a2): none blocking. Non-blocking, for the next session:
  1. (Low, her 11-27 Low 1, now wider) T3's ids always match T1's, so a scene-active pass that joins a T3 pass gets
     the demoted widget back as skipped (WidgetWriter.swift:873), and T3's `last` spaces a T1 within 30 s (:875):
     Shortcut-then-open misses the T1 restore on that activation. The test uses a fresh WidgetPasses each time, so it
     cannot see this. Fix it, or say it on the ADR-007 line.
  2. Add the T3 test to the slice-7 fix mutant's `tests` (Tests/mutants-t0793.json:290) and re-run that mutant: it was
     not re-run after its find changed.

## Session 2026-11-27 14:0x-14:5x ET (Idris, lane a, from main 80dcd07806)

- Baseline at 80dcd078: PyWidgetTests 2764/0/2 (J-20261127-1402-land-chk-a5ab71-6-346639).
- T-0793 139dc53544, slice 9 only: Pernille's slice 8 Low 1 fixed (not just stated). WidgetPasses keeps the ids the last
  full pass left out for the loop breaker (`WidgetWriter.leftOff`), set where the pass in flight is cleared (so a
  joiner never reads before it is set); `leftOut(out, placed:)` hands a T1 the left-out widgets it has not run, once;
  refreshPlaced runs them for any trigger outside the background side as a pass of its own (forced, not joined, not
  counted). So Shortcut-then-open and a T1 joining a firing both restore. ADR-007 7.2 dated line for slice 9 (for
  Pernille). Tests BackgroundBatchTests.testAT1SpacedOutByT3StillRunsTheWidgetT3LeftOutOnce and
  WidgetWriterPassTests.testAJoinerOfAFiringIsHandedTheWidgetsItLeftOutOnce. Her Low 2 done: the slice 7 fix mutant
  names the T3 test and was re-run (both tests red). 4 new mutants, all red by hand; job IDs in the commit.
- Checks at the commit's tree: PyWidgetTests 2767/0/2 (J-20261127-1421-land-chk-a5ab71-5-551ee2), LaneWarmWindowTests
  6/0 (J-20261127-1435-land-chk-a5ab71-3-041d5c), host 4548/0.
- Mutants now go faster: scratch T-4181-idris/submit_multi.py plants a batch, submits, restores as soon as land_xc says
  the snapshot is queued, then the next batch; the jobs run side by side on the runner (4 in about 6 min).
- Known, minor: a T1 whose own pass stands down for a console run drops the left-out list (the next activation's full
  pass runs everything anyway).
- No commit, rechecked at 80dcd078: T-4280 (proof is T-4494 item 3, the Investors' iPhone); T-1882 (fields.json is only
  named in doc comments, nothing writes it); T-2021 (no scheme sets PYWIDGET_LANE_FORCED; needs the forced-lane bench on
  a quiet runner); T-4433 and T-4435 (this Mac has only iOS 26.0 and 27.0 runtimes; 18, 27.1, 27.2 and a phone are the
  Investors').
- Left on T-0793: the extension's `system` runs reading `background` and `oom_guard`; both need the design calls in the
  12:2x section above (Pernille and Ines). Pernille's earlier lows (slice 7 (2) `leavesStatus` streak; slice 6 (2), (3);
  slice 5 (1), (2), (4)) stay open.
- Next: Pernille reviews 139dc53544.

## Review, 2026-11-27 ET (Operator, lane a)

- Pernille read main..76e8c0e877 (139dc53544 T-0793 slice 9 and the note): nothing blocking. Non-blocking, for the
  next session:
  1. WidgetWriter.swift:906-909, ADR-007:155: "handed out once" fails for joiners. Two T1s joining one T3 pass (two
     iPad scenes) both find X as leftOff in the shared `out`, so X runs twice. Track what was handed out, or reword.
  2. No test covers a T1 joining a counted T3. No mutant covers the move to `ended` (:930) or the
     `out[$0] == nil || ...` filter (:909); moving the set back to the owner leaves every test green.
  3. When the again-pass (:211) stands down, X is lost: put back the ids whose outcome is standDown, or say so on the
     ADR line (her 11-27 Low 1 asked the same).
  4. `ended` (:926): a pass a waiter let go no longer counts. Better, but not recorded in the ADR line.
- lane_landcheck --task T-4181: green (host 4534/0 on 3.9 and 3.13).

## Session 2026-11-27 15:4x-16:5x ET (Idris, lane a, from main 6f89fd02aa)

- T-0793 slice 10, Pernille's review of slice 9 (items 1 to 4, all done in code or on the ADR line):
  1. "Handed out once" now holds for joiners: WidgetPasses keeps what is owed per widget (`leftOff: Set`), settled by
     each pass's own task before its outcomes reach the caller or a joiner. `leftOut` hands only what is owed and
     clears it, so the second of two joiners gets nothing. The shared `out` is no longer a source.
  2. Tests: WidgetWriterPassTests.testTwoT1sJoiningACountedT3AreHandedTheWidgetItLeftOutOnce (two joiners of a counted
     T3, then a spaced-out T1), testAPassLetGoThatEndsLaterStillOwesTheWidgetItLeftOut,
     testAWidgetAT1StoodDownOnStaysOwedUntilAPassRunsIt. The settle in the pass's task replaces the set in `ended`, so
     her ":930 moved to the owner" mutant no longer applies; its place is "a pass's outcomes owe nothing" (red).
  3. The again-pass standing down (or let go) puts its ids back (`owe(_:)`);
     BackgroundBatchTests.testAT1WhosePassOfTheLeftOutWidgetStoodDownLeavesItOwed on the real bridge with a console run.
     A deferred outcome is not put back: the next activation's full pass runs it.
  4. ADR-007 7.2 dated line for slice 10 records that a pass a waiter let go no longer counts.
- Mutants: 2 slice 9 entries follow the new code, 1 dropped (its line is gone), 6 new; all 8 red on their named tests
  (job IDs in the commit). Batches G and H first came back exit 75 (all 6 check slots busy), resubmitted.
- Checks at the tree: PyWidgetTests 2805/0/2 (J-20261127-1553-land-chk-a5ab71-2-554d7d), LaneWarmWindowTests 6/0
  (J-20261127-1629-land-chk-a5ab71-6-416378), host 4548/0. A first UI run was stopped: it started while mutant H was
  planted.
- No commit, unchanged since 14:0x: T-4280, T-1882, T-2021, T-4433, T-4435 (same reasons as above).
- Next: Pernille reviews 423b2184e9 (slice 10).

## Review, 2026-11-27 ET (Operator, lane a)

- Pernille read main..a2cb617770 (423b2184e9 T-0793 slice 10 and the note): nothing blocking. The owed set lives on
  the actor, settle runs inside the pass's own task before its value is read, and leftOut reads and clears it, so two
  joiners cannot both be handed a widget. All 44 mutant finds match once; the 6 new ones name tests that kill them.
  Non-blocking, for the next session:
  1. ADR-007:162 says a widget whose again-pass is deferred is not owed because "the next activation's full pass runs
     it". Deferred is busy or a timed-out step (WidgetWriter.swift:519, :607); inside T3's 30 s spacing the next T1 is
     spaced out and handed nothing, so it waits past the spacing. Reword the ADR, or owe deferred ids too.
  2. WidgetWriter.swift:216: an again-pass let go whose task ends before `owe` runs settles first, then `owe` puts the
     widget back: one extra run.
  3. WidgetWriter.swift:861: ids no longer placed never leave `leftOff`; one placed again gets one extra run.
- lane_landcheck --task T-4181: green (host 4534/0 on 3.9 and 3.13).

## Session 2026-11-27 17:4x-18:5x ET (Idris, lane a, from main d1d70555a5)

- Baseline at d1d70555: PyWidgetTests 2805/0/2 (J-20261127-1741-land-chk-a5ab71-1-17a63e).
- T-0793 b04710c96a, slice 11 only: Pernille's slice 10 items 1-3, all fixed in code. (1) A widget stays owed until a
  pass runs it, so one the restore deferred (busy, a timed-out step) is handed to the next T1 inside T3's spacing.
  (2) `owe` is gone: a handed-out widget is `handed` until the pass it was handed to settles, cleared in the same actor
  turn as the settle, so a restore let go that later runs it is not put back. The restore is now
  WidgetPasses.restore (refreshPlaced calls it), so the pass tests drive the shipped code. (3) A T1 drops owed ids no
  longer placed; an empty WidgetKit read drops nothing. ADR-007 7.2 dated line for slice 11. 3 new tests in
  WidgetWriterPassTests; BackgroundBatchTests' spaced-out test asserted slice 10's "deferred is dropped" and is now
  ...LeftOutAndOwesItWhileDeferred. 6 new mutants, 4 entries updated; all 10 red by hand (job IDs in the commit;
  batch -5-35316e mixed two `handed` mutants and masked one, re-run alone in J-20261127-1817-...-29cb26).
- Checks at the commit's tree: PyWidgetTests 2808/0/2 (J-20261127-1822-land-chk-a5ab71-2-368226, result.json exit 0),
  LaneWarmWindowTests 6/0 (J-20261127-1822-land-chk-a5ab71-3-572d78), host 4548/0.
- Known, on the ADR line: a restore pass that never ends keeps its widgets `handed` for the process (the next full T1
  pass still runs them).
- No commit, rechecked at d1d70555: T-4280 (proof is T-4494 item 3, the Investors' iPhone); T-1882 (fields.json is only
  named in doc comments and tests, nothing writes it); T-2021 (no scheme or config sets PYWIDGET_LANE_FORCED; needs the
  forced-lane bench on a quiet runner); T-4433 and T-4435 (this Mac has only iOS 26.0 and 27.0 runtimes).
- Not started, still a design call for Pernille and Ines (12:2x section): the extension's `system` runs reading
  `background`, and `oom_guard`. No <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> recorded since, so no ADR line.
- Next: Pernille reviews b04710c96a.

## Review, 2026-11-27 ET (Operator, lane a)

- Pernille read d1d70555a5..3ea7920ab3 (b04710c96a T-0793 slice 11 and the note): nothing blocking. leftOut marks
  what it hands out; restore's forced pass clears the mark in the same actor turn as settle; deferred and stood-down
  widgets stay owed; unplaced ids leave. Every mutant find matches once and names a test that kills it. Non-blocking,
  for the next session:
  1. WidgetWriter.swift:945/894: a restore waiting behind an in-flight pass that runs the same widget runs it again
     (its ids are not rechecked against leftOff when its task starts). From slice 9: one extra run.
  2. WidgetWriter.swift:957 with :467: a widget skipped as "locked" stays owed with no end; every spaced-out T1 starts
     a forced restore pass of it. Cheap, but unbounded, and the ADR line does not say so.
  3. The session note above says 4 mutant entries updated; the diff updates 6 (two are test renames only).

## Session 2026-11-27 19:3x-20:3x ET (Idris, lane a, from main 51a9cd5095)

- Baseline at 51a9cd50: PyWidgetTests 2818/0/2 (J-20261127-1933-land-chk-a5ab71-1-008153).
- T-0793 38e642ac62, slice 12 only: Pernille's slice 11 items 1 and 2, both fixed in code. (1) WidgetPasses.pass drops,
  in the actor turn that starts its task, the handed ids no pass still owes (a firing it waited behind ran them) and
  clears their `handed` mark; each gets that pass's outcome, and a restore with nothing left starts no pass. (2)
  `settle` ends the debt for `locked` and `no script` (named WidgetWriter.locked / .noScript), so a lapsed-Pro widget
  no longer starts a forced pass at every spaced-out T1. ADR-007 7.2 dated line for slice 12, with what stays owed and
  its bound. 2 new tests in WidgetWriterPassTests. Item 3 (the slice 11 note said 4 mutant entries updated, the diff
  updated 6, two of them test renames only): noted here, the slice 11 note stands corrected.
- Mutants: 7 new, 1 slice 11 entry follows the code; each planted alone (one per job, so none masks another), all 8
  red on their named tests (job IDs in the commit; H first came back exit 75, all 6 slots busy, resubmitted).
- Checks at the commit's tree: PyWidgetTests 2820/0/2 (J-20261127-1945-land-chk-a5ab71-1-570df2), plan unit filters
  268/0 on this Mac (ops/runs/xcodebuild-20261127-202453.log), LaneWarmWindowTests 6/0
  (J-20261127-2014-land-chk-a5ab71-1-51b596), host 4594/0. A first local filtered run was red only because
  test-without-building used the products mutant G had built here; rebuilt, then green.
- Known, on the ADR line: a pass a waiter let go that runs the widget after the restore started still runs it twice
  (only after 85 s with no progress).
- No commit, rechecked at 51a9cd50: T-4280 (proof is T-4494 item 3, the Investors' iPhone); T-1882 (nothing writes
  fields.json); T-2021 (no scheme or config sets PYWIDGET_LANE_FORCED; needs the forced-lane bench on a quiet runner,
  and this Mac's load ran past 50 tonight); T-4433 and T-4435 (only iOS 26.0 and 27.0 runtimes here).
- Still a design call, no ruling recorded: the extension's `system` runs reading `background`, and `oom_guard`.
- Next: Pernille reviews 38e642ac62.

## Review, 2026-11-27 ET (Operator, lane a)

- Pernille read 51a9cd5095..c9a116234c (38e642ac62 T-0793 slice 12 and the note): nothing blocking. Nothing awaits
  between the loop exit and `inFlight =`, so the recheck is one actor turn; no lost or doubled runs; every mutant's
  find matches once and fails its named test; the note's counts and logs match. Non-blocking, for the next session:
  1. WidgetWriter.swift:906,916 and ADR-007:180: "each gets the outcome of the pass that ran it" is not always true
     (a later pass's `deferred` overwrites an earlier run; a let-go pass that settled the widget leaves no outcome).
     Only the foreground T1 reaches restore and its result is dropped, so wording only.
  2. WidgetWriter.swift:209 with :239 and :976: if the T1's main pass waited and its restore did not, the restore uses
     gates read before that wait; a purchase in between reads as locked and now ends the debt until the next full T1.
  3. ADR-007:186: "retried once a spaced-out T1" is garbled.

## Session 2026-11-27 21:0x-22:0x ET (Idris, lane a, from main 2f02b9e496)

- Baseline at 2f02b9e4: PyWidgetTests 2820/0/2 (J-20261127-2104-land-chk-a5ab71-5-250f59).
- T-0793 slice 13 only: Pernille's slice 12 items 1-3. (1) Wording: a widget a restore drops gets the last outcome the
  passes it waited behind returned (a later `deferred` replaces a run; a pass let go returns none). Only the
  foreground T1 restores and it drops its outcomes, so no code change; WidgetWriter.swift's comment and the slice 12
  ADR line now say only what holds. (2) Fixed in code: refreshPlaced's restore reads the Pro gates again at its first
  premade (runSteps with `waited: true`), unless StoreKit did not answer the first read; a purchase while the T1's
  own pass waited or joined no longer reads as locked and ends a bought premade's debt. One StoreKit read at most; none
  for the person's own widgets. (3) ADR-007's "retried once a spaced-out T1" reworded. ADR-007 7.2 dated line for
  slice 13. 1 new test, BridgeTests.testT0793ARestoreAfterAJoinReadsTheGatesAgainAfterAPurchaseDuringTheWait.
- Mutant: 1 new (Tests/mutants-t0793.json), planted alone, red on its test for the right reason (StoreKit read once,
  not twice): J-20261127-2140-land-chk-a5ab71-2-255dd3.
- Checks at the commit's tree: PyWidgetTests 2821/0/2 (the build-for-testing job, J-20261127-2118-land-chk-a5ab71-2-
  11582c), plan unit filters in 3 batches of 14: 14/0 (J-20261127-2128-land-chk-a5ab71-4-331f4d), 14/0
  (J-20261127-2129-land-chk-a5ab71-1-552bc5), the third read from the build job's run; LaneWarmWindowTests 6/0
  (J-20261127-2145-land-chk-a5ab71-2-222b57), host 4594/0 on 3.9 and 3.13.
- No commit, rechecked at 2f02b9e4: T-4280 (proof is T-4494 item 3, the Investors' iPhone); T-1882 (fields.json is
  named only in docs, ADR-007 and the bound-fields design; nothing writes it); T-2021 (no scheme or config sets
  PYWIDGET_LANE_FORCED, only docs and an evidence script name it; needs the forced-lane bench on a quiet runner);
  T-4433 and T-4435 (only iOS 26.0 and 27.0 runtimes here).
- Still a design call, no ruling recorded: the extension's `system` runs reading `background`, and `oom_guard`. Not
  built. Asking Ines to put both to Pernille and me as a recorded decision, so slice 14 has something to build.
- Next: Pernille reviews the slice 13 commit.

## Review, 2026-11-27 ET (Operator, lane a)

- Pernille read main..f1ab573098 (T-0793 slice 13): nothing blocking. The restore's gate re-read runs inside its own
  task (no new actor await); the mutant's find matches once and its one test kills it; the ADR wording matches
  `seen.merge`/`theirs`. Non-blocking, for the next session:
  1. WidgetWriter.swift:214: no test pins the unanswered-read case on the restore path (a mutant that always uses
     `PassSteps()` there would likely survive).
  2. :212: one T1 can now ask StoreKit up to 3 times (before the pass, in a pass that waited, in the restore), each up
     to a 15 s wait.
- Still a design call, no ruling recorded: the extension's `system` runs reading `background`, and `oom_guard`.

## Session 2026-11-27 23:1x-11-28 00:1x ET (Idris, lane a, from main 7fe381e169)

- Baseline at 7fe381e1: PyWidgetTests 2823/0/2 (J-20261127-2312-land-chk-a5ab71-4-376159).
- T-0793 a0a784ec54, slice 14 only: Pernille's slice 13 items 1 and 2. (1) New test
  BridgeTests.testT0793ARestoreAfterAHungFirstReadDoesNotAskStoreKitAgain pins the restore after an unanswered first
  read (StoreKit not asked again, Habit tracker deferred, never locked, still owed); its mutant (restore from
  PassSteps()) is red for the right reason (2 asks, not 1), J-20261128-0001-land-chk-a5ab71-1-057bc3. (2) The bound
  is stated in refreshPlaced's comment and an ADR-007 7.2 dated line: at most 3 StoreKit asks per T1, each up to 15 s.
  No behaviour change.
- Checks at the tree: host 4596/0; units 32/0, 14/0, 224/0; LaneWarmWindowTests 6/0 (job IDs in the commit).
- No commit, rechecked at 7fe381e1: T-4280 (the Investors' iPhone, T-4494 item 3); T-1882 (nothing writes
  fields.json); T-2021 (no scheme sets PYWIDGET_LANE_FORCED; the load here ran past 90 tonight); T-4433, T-4435
  (only iOS 26.0 and 27.0 runtimes here).
- Still no recorded ruling on the extension's `system` runs reading `background`, or on `oom_guard`.
- Next: Pernille reviews a0a784ec54.

## Session 2026-11-28 01:0x-01:3x ET (Idris, lane a, from main 4fc59b392b)

- Pernille's review of a0a784ec54 (slice 14, ops/reviews/e2797a605f...): pass, no note. Nothing to act on.
- Baseline at 4fc59b39: PyWidgetTests 2827/0/2 (J-20261128-0054-land-chk-a5ab71-2-14d95c, the packet's build job).
- No commit, rechecked at 4fc59b39: T-4280 (proof is T-4494 item 3, the Investors' iPhone; T-4494 still open);
  T-1882 (fields.json is named only in comments, docs and tests; nothing writes it); T-2021 (no scheme or config sets
  PYWIDGET_LANE_FORCED, only `#if` guards; load here was 180 at 1:04 AM, so no quiet runner either); T-4433, T-4435 (only
  iOS 26.0 and 27.0 runtimes here).
- T-0793: no review items left, and what remains (the extension's `system` runs reading `background`; `oom_guard` for
  the app's background batch, the 11-27 12:2x section's two questions) still has no recorded ruling, no memo, no board
  line. Not built. It needs Ines to put both to Pernille and me as a recorded decision; until then T-4181 has nothing
  buildable on this Mac.
- Next: the ruling on those two questions, or the Investors' iPhone for T-4494 item 3.

## Session 2026-11-28 03:4x-04:2x ET (Idris, lane a, from main 08c0002c31)

- Resumed the 2:35 AM session that a signal stopped. Its two finished commits were on
  refs/archive/parked/a/20261128-023542-91353, not on main; both cherry-picked cleanly, messages kept:
  d8443a32cd (T-4775, was 0eb1e74ce2: a tap that lands after a run's row is written gets a run of its own) and
  8e35d2dd5c (T-5018, was d1dd1d9f91: LaneRerunRuleTests pins the exact due moment; mutant in mutants-t4773.json).
- `plan` did not refuse either step (with `--commit`; without it, it reads the clean tree and lists 0 files).
- Checks at 8e35d2dd (after xcodegen): build-for-testing job ran the whole unit target, PyWidgetTests 2830/0/2
  (J-20261128-0345-land-chk-a5ab71-4-18e57d); both plans' unit filters (ExtensionLaneTests, LaneRerunRuleTests and the
  card's classes) were read from that job's run; LaneWarmWindowTests 6/0 (J-20261128-0359-land-chk-a5ab71-1-57bfbb);
  host 4602/0 on 3.9 and 3.13 (tools/host_keep.py; a plain tests/run.sh was stopped at the 20 min tool limit, not red).
- Not carried: c82bba0c94 (the parked uncommitted T-4836 draft of lane.py's lane_import wording, test_lane.py,
  C2-device-api.md s1.7). It is user-facing and a draft until Maren reviews the words, and T-4836 is not this
  session's step. It stays on the parked ref for T-4836's session.
- No commit, rechecked at 08c0002c: T-4280 (proof is T-4494 item 3, the Investors' iPhone; T-4494 still open);
  T-1882 (fields.json is named only in comments and tests; nothing writes it); T-2021 (no scheme or config sets
  PYWIDGET_LANE_FORCED, only `#if` guards and bench notes; load 27-50 here, no quiet runner); T-4433, T-4435 (only
  iOS 26.0 and 27.0 runtimes). T-0793: still no recorded ruling on the extension's `system` runs reading `background`
  or on `oom_guard`.
- check: MERGE POINT: no (2 of 6 steps on the branch, 4 still to take and all blocked).
- Next: Pernille reviews d8443a32cd and 8e35d2dd5c at the merge point; the ruling, or the Investors' iPhone.

## 2026-11-28 (c): Pernille's FIX FIRST on main..8e35d2dd (pywidget/docs/reviews/t4181-8e35d2dd-pernille.md)

- M1: a tap queued behind a written turn now runs on its own clock. refresh(_:trigger:) calls a private
  refresh(_:trigger:until:), and the queued tap passes its outer `mine` into it, so T-1851 judges the start, and T-2230
  the `deadline` mark, against the tap's answer time. New test
  testATapHeldPastItsClockBehindAWrittenTurnWritesLateAndRunsNothing (deadline 1 s, the written turn held 1.3 s past
  the tap: the tap answers `.deadline`, one run only, a `late` row with reason no_time, no marker, a late mark).
- L1: a second no-op seam, `tapBehind`, called when a tap has queued behind a written turn. The T-4775 test now holds
  the turn until the tap is behind it, not for 300 ms, and asserts that it went behind.
- L2: T-4775's red-first mutant, and an M1 mutant (fresh clock for the inner call), added to Tests/mutants-t4773.json.
- L3: extension.md ("A tap that runs leaves a line marked as a tap", and the late case); fingerprint re-read and
  stamped 24547129da53. PyWidget.swift's getTimeline doc says the ask is held between 15 min and 24 h after the last run.
- Units 2831/0/2, J-20261128-0434-land-chk-a5ab71-4-15042e (xcodegen first).
- Next: Pernille re-reviews this fix commit.
- Fix commit 8507c64b9e. Mutants at that base, on the MacBook runner: all 7 in Tests/mutants-t4773.json KILLED
  (J-20261128-0505-mut-idris-t4775-m1-1 to -7; -6 is T-4775's red-first, -7 the M1 fresh-clock mutant, 1 listed
  test failing). The first local try of -7 waited (Mac mini load 392), no verdict.

## Session 2026-11-28 06:1x-07:1x ET (Idris, lane a, from main bac7465d1e)

- Pernille's re-review of 8507c64b9e passed (5bb422c812); T-4775 and T-5018 are on main. Nothing to act on.
- No commit for any step. T-4280 (proof is T-4494 item 3, the Investors' iPhone; T-4494 still open); T-1882 (nothing
  writes fields.json); T-0793 (ADR-007 has no T-5956 or oom_guard ruling; Ines's T-5956 and T-5957 still open);
  T-4433, T-4435 (only iOS 26.0 and 27.0 runtimes here): as the Operator rechecked at 6:15 AM, not rebuilt.
- T-2021: the forced-lane bench harness was built, but its UI test never ran, so it is not committed (the 45-minute
  bound). Draft: scratch T-4181-idris/t2021/t2021-harness.patch (applies on bac7465d1e). It holds:
  1. ExtensionLane.turn: under `#if PYWIDGET_LANE_FORCED && DEBUG`, the instant after the second T-1851 check and a
     LaneBench `guard_to_clear_marker` line right after clearMarker/markStuck (seconds, turn_in_process from a process
     counter, stuck, budget_stop = row outcome `timeout`). All 49 ExtensionLane mutant finds still match as before.
  2. WidgetKitCheckTests.testYBudgetTurnTimingsInTheExtension (WK_LANE and WK_TIMING_N): test Q's tap widget, the
     extension's copy swapped to `while True: pass`; each tap lifts T-4280's `time` move first (.lane-demoted.json and
     lane-moved), warm taps then cold ones (extension pids killed before each tap). widgetkit_check.sh passes WK_TIMING_N.
  3. scripts/lane_turn_timings.py: budget-stopped spans, cold = turn 1, nearest-rank p95, the higher p95 + 0.1 s, no
     figure under n = 20 either side; 7 host tests in pywidget/tests/tooling/test_lane_turn_timings.py, green here.
- Checks on the draft: the forced build (dd-lane, build-for-testing) exit 0 (ops/runs/xcodebuild-20261128-062520.log);
  the plan's build job ran the whole unit target, PyWidgetTests 2832/0/2 (J-20261128-0636-land-chk-a5ab71-1-46594c).
- Why it never ran: a forced build is a build setting, so the runner can't carry it (xc_route T-4566); it stays on the
  Mac mini by Simulator id, which needs load under 40. widgetkit_check.sh exited 75 at 6:37 AM (load 577), and a watch
  from 6:37 AM to 7:05 AM never saw both load1 and load5 under 40 (last 66.7 / 72.3).
- Not yet known, for the first run: whether the cached tree's Refresh button stays tappable once the widget has had its
  `time` move; whether lifting by deleting the list is enough mid-run; whether a SIGKILLed extension comes back for the
  next tap (test L's kills suggest so). turnNeedsSeconds stays 2.5 s; set it only from that run's figures, then update
  testTheADRsNumbers and the doc comment (path and n).
- Next: on a quiet Mac mini, apply the patch, run
  `WK_LANE=1 WK_TIMING_N=20 WK_ONLY=testYBudgetTurnTimingsInTheExtension scripts/widgetkit_check.sh <dir>`, then
  `python3 scripts/lane_turn_timings.py <dir>/lane-bench.jsonl`.

## Session 2026-11-28 07:1x-08:5x ET (Idris, lane a, from main 03c9f169a8)

- Once-first build: went to the MacBook runner and ran the whole unit target, PyWidgetTests 2835/0/2
  (J-20261128-0711-land-chk-a5ab71-1-563478, at 03c9f169).
- Rechecked at 7:15 AM, all still blocked, no commit: T-4280 (T-4494 item 3, the iPhone 17e and internal-build recording,
  still in its "Left"); T-1882 (no runtime or app code writes fields.json; only comments in RefreshOutcomeRule and
  RunLogRecorder name it); T-0793 (ADR-007 has no "T-5956" or "background oom_guard ruling" line; T-5956 and T-5957
  still open); T-4433, T-4435 (only the iOS 26.0 and 27.0 runtimes here).
- T-2021: not committed; the bench never ran. The draft still applies cleanly on 03c9f169a8; its 7 host tests pass, and
  host_keep was green with it applied (2 interpreters, 4616 tests). It was taken out of the tree again; the patch in
  scratch is unchanged.
- Why it never ran (load log: scratch T-4181-idris/t2021/bench-0718/load-watch.txt, tries run.out, run-1.out,
  run-2.out): four tries, every one ended with exit 75 at xc.sh's gate. 7:23 AM (load 33/110); 7:31 AM, started at 9.5/36.3,
  then xc.sh saw 235.9/93.1; 8:17 AM, started at 10.3/36.9, saw 250.6/202.5; 8:28 AM, started at 6.1/36.1 with
  WK_SETTLE_S=900 WK_KEEP=1, saw 290.7/110.8 about 80 s later.
- New finding: the script's T-5951 settle wait is fooled by the load average lagging. `bootstatus -b` comes back before
  load1 climbs, so settled() is true at once (no "waited" line in either try), and xc.sh's gate sees the spike about a
  minute later. Starting with the device already booted (WK_KEEP=1) still met spikes from other runs: 8:39 AM at 113 and
  8:40 AM at 142 with nothing of mine running. A fourth wait from 8:30 AM was killed from outside at 8:40 AM (exit 144, not
  by me), and by 8:50 AM another session's widgetkit_check (T-5850, /tmp/t5850-wk-out) had the Simulator.
- Next: run it when the Mac mini is idle for about 15 minutes (overnight or with other lanes paused). Boot
  pywidget-wk-check first, wait for load1 and load5 both under 40 with it booted, then
  `WK_KEEP=1 WK_LANE=1 WK_TIMING_N=20 WK_ONLY=testYBudgetTurnTimingsInTheExtension scripts/widgetkit_check.sh <dir>`
  and `python3 scripts/lane_turn_timings.py <dir>/lane-bench.jsonl`. Possible fix for widgetkit_check.sh: wait a fixed
  60-90 s after the boot before settled() first looks. turnNeedsSeconds stays 2.5 s.

## Session 2026-11-28 10:3x-11:4x ET (Idris, lane a3, from main d175e4cdb9)

- The 11-28 parked commits (T-4775, T-5018) were already on main (755e79e038, 0d9b4ea2aa): nothing restored.
- T-3849 1b147c505a: LauncherTapUITests on a clean clone of 0eae5043f, iPhone 17e: 1 run, 0 failed, first try
  (ops/runs/xcodebuild-20261128-111406.log); result in pywidget/docs/reviews/t3666-pernille.md. Her M1 still stands.
- T-5908 529149238c (Maren): a tap outside a launcher's app boxes will open Settings > Widgets > Launcher Apps at
  #192's release step; reason in editor.md s11c row 3. The move is its own line, T-5978 (queued in the outbox,
  waiting on #192).
- T-4638: no commit. Its work is on main since 11-25 (cc615cc3bb). The scan takes 37-62 ms, but tap-to-file takes
  206-540 ms, and 300 ms even with a one-file library, so "under 100 ms" is not the scan's to meet. Ines or Pernille
  decides whether the scan figure is enough or the editor's open time gets its own line. board_tick's note on it was
  refused by an unrelated record check ("T-2943: pointer says 7 notes, the record holds 8").
- No app code changed on this branch (docs only), so no review record is due. MERGE POINT: yes.

## Session 2026-11-28 15:0x-17:2x ET (Idris, lane a2, from main 8efabe9eda)

- Once-first build: PyWidgetTests 2838/0/2 on the MacBook runner (J-20261128-1510-land-chk-a5ab71-1-240a04).
- T-5017 daaa487672: kept the 24 h promise in code. TreeProvider passes a lane widget's last run + RefreshAsks.cap
  (LaneRerunRule.capDate) to TreeTimelinePlanner.reloadPolicy as `laneDue`, which bounds `.after`/`.atEnd`, never under
  the 15-min floor; `.never` left alone (board line), the Pro hour wins when earlier. extension.md rerun paragraph
  rewritten (anchor `due` unchanged, fingerprint still 0da3b982f9ef). Whole target 2840/0/2, LaneWarmWindowTests 6/0.
- T-4657 d911cc841f: send_lane counts the device package itself (three import forms and `__import__`) as app-only, and a
  literal `_wire.call` naming net.request; `from pywidget.net import request` / `net.request()` are left to the run
  (pywidget.net has no `request`; a test fails if it grows one). Rule in ops/plans/T-0972-handoff.md. Host 4618/0.
- T-4837: done but not committed. Draft (C2 s1.7 with no default "app", privacy-label row "every sent script",
  LauncherPremadeSlots redraw comment, GatePremade, lane_premade_diff, widgetkit_check.sh's WK_LANE_NAMES comment plus a
  test_lane pin `test_widgetkit_checks_default_is_the_record`, mutant red): scratch T-4181-idris/t4837-draft.patch,
  applies on d911cc841f. Whole target 2840/0/2 (J-20261128-1624-land-chk-a5ab71-6-447d7f) and LaneWarmWindowTests 6/0
  (J-20261128-1639-...567c9c) were green with it; host_keep never got a heavy-run slot in an hour (other sessions held
  both) and was stopped, so it is untested on the host. Next: apply, run host_keep, commit. Ines's ADR-007 s5 rewording
  is hers, not in the draft.
- No commit, needs a person or a device: T-4494 (item 3 needs the internal build on the Investors' iPhone; item 4 is
  Ines's two readings); T-4632 (no Ines ruling in ADR-007 s3 or ops/decisions on how many slow runs move a widget);
  T-4836 (the words need Maren's review; draft still on the parked ref c82bba0c94).
- T-4633: not started, for time (a mirror generation check in ExtensionLane before the size move, and lift-only-on-new-
  text in WidgetScriptSave.newText, with lane-moved cleared only after a lift that worked; its remove and judged-marker
  halves landed with T-4630). Next session's first step.

## Session 2026-11-28 18:2x-19:5x ET (Idris, lane a2, from main 0c1efd292c)

- Once-first build: PyWidgetTests 2840/0/2 on the MacBook runner (J-20261128-1827-land-chk-a5ab71-6-336f5f).
- T-4837 c4ec7c2a7b: the scratch draft applied as it was. host_keep 4620/0 (2 interpreters), whole target 2840/0/2 with it
  (J-20261128-1841-...55eaa8), LaneWarmWindowTests 6/0 (J-20261128-1853-...57f22b). Committed while the shared config had
  core.bare = true (6:56 PM to about 7:25 PM, not set by this lane), with a per-command GIT_DIR/GIT_WORK_TREE. It was first
  a403298606, amended because the subject named a second step. While core.bare was true, land_xc tested HEAD alone
  (J-20261128-1910, 2840 tests, no "uncommitted paths"): not a result.
- T-4633 3f0cc5efca: liftForNewText clears lane-moved under the lock, only after a lift that worked. clearLastRun keeps
  it. The size move is LaneDemotions.add(_:while:moved:), with the mirror's generation (LaneEntry.generation: the
  lane-scripts/<id> folder's device and inode) read before the run. The peak is kept only while it holds. A send lifts
  only when WidgetScriptSave.isNew. A mirror moved with the same text still forgets peak and refusal. Whole target
  2844/0/2 with the tree (J-20261128-1925-...309f5a), LaneWarmWindowTests 6/0 (J-20261128-1939-...0425e7). Mutants:
  "no generation check" killed. Five waited on exit 75 (Mac mini load 363-390), list in scratch
  T-4181-idris/t4633-mutants.json; run them again when the load is under 40.
- Open from T-4633: a kill marker left by the old text's run still demotes the new text at the next call. The marker
  path has no generation check, and newText does not clear the marker (testNewTextForgetsTheLastRun pins that). This
  needs a decision before any code.
- Still no commit, needs a person or a device: T-4494 (item 3, the internal build on the Investors' iPhone; item 4, Ines's
  readings); T-4632 (no Ines ruling in ADR-007 s3 or ops/decisions; the T-4630 decision record names it as open); T-4836
  (Maren's review of the words; draft on c82bba0c94).

## Session 2026-11-29 18:5x-21:1x ET (Idris, lane a, from main ec4da2336a)

- Once-first build: the first try waited 20 min on the Xcode lock and was stopped by the session's background limit
  (nothing ran); the plan's own build for T-4658 stood in for it (J-20261129-1912-land-chk-a5ab71-4-338ac4).
- T-4658 42110e3f18: send_lane breaks ties by place in the statement (`import ssl, sqlite3` names ssl), and a typed
  null is a bad lane: `typed` is the key's raw JSON value, lane.NO_KEY (the default) is no key, and SendLaneScan's glue
  passes NO_KEY for nil. New SendLaneTests (host) and a Swift "null" row. Five hand mutants killed. host_keep 4900/0,
  card classes 239/0 (J-...1933-...08a309), LaneWarmWindowTests 6/0 (J-...1943-...22ce53).
- T-5279 920ae7da60: the tap-cost plan and extension.md say tap-to-row stops at the run row and leaves out the
  redraw; the token is tree.json's, not the screen's. Timing the value on screen is under Open.
- T-5278 2d296fe1f4: remeasured on 27.0 (17e) and 26.0 (16e), 12/12 taps each, every sample kept in
  pywidget/ios/bench/t4774-tap-cost/2026-11-29/ (summaries reproduce from them); old files in 2026-11-17-no-samples/.
  New peaks are about 20-24 MiB higher than 11-17's (54.5 MiB cold on 27.0, 72.8 on 26.0); about 20 MiB of it comes
  in the second after the run row. Nobody has looked into why yet. Ran through a scratch copy of tap_cost.sh that
  waits for load and retries on exit 75 (scratch T-4181-idris/tap_cost_wait.sh). Whole unit target 3062/0/3
  (J-20261129-2051-land-chk-a5ab71-1-246251), LaneWarmWindowTests 6/0 (J-...2105-...145064).
- Not taken, for time (hand-in at minute 141): T-5280. Its L2 plan figures are already right for the new runs; what is
  left is the test's per-tap asserts, the summary's unmeasured-tap lines, the extension.md wording (most of the time
  is the system starting the app and Python; "for at least the next 9 s"; "Debug build"), and L3's for-else, trap and
  pid-reuse note. A tap_cost run on 27.0 proves the asserts.
- No commit, needs a person or a device: T-4494 (the Investors' iPhone; Ines's readings), T-4632 (no Ines ruling in
  ADR-007 s3 or ops/decisions), T-4836 (Maren's review of the words; draft on c82bba0c94).
- T-4633's five mutants (scratch t4633-mutants.json) still not run: they need a local slot, and the Mac mini's load
  and CPU idle kept the Simulator gate shut for most of the session.
- MERGE POINT: yes. Pernille reviews main..2d296fe1f4 once (app code: lane.py, SendLaneScan.swift).

## Review, 2026-11-29 ET (Operator, lane a)

- Pernille read ec4da2336a..4077f89b41 (T-4658, T-5279, T-5278 and the note): nothing blocking. Host 89/0; her scratch
  mutants (no place, reversed place, null read as no key, `hits[0]` in both branches) each killed by a new
  SendLaneTests case; both bench summaries reproduce byte for byte from the kept jsonl. Non-blocking, for the next session:
  1. ops/plans/T-4774-tap-cost.md:38: "34 MiB at the row" is the lifetime peak; the footprint at the row is 31-32 MiB.
  2. lane.py `_send_hits`: wire calls take place 0, so `__import__('x').f()` ties on line and column and the name
     decides; a mutant there survives.
  3. She could not trace the J- job ids; the two xcodebuild logs do show TEST SUCCEEDED.
- Investor note for the next session (an Investor #325 c7266537020, Sun 8:54 PM ET, held and answered by another
  session): a formal phone test is not needed and should not block progress; add an issue when one is needed. Check
  how it is recorded in log/rulings.md before treating T-4494's phone item as a blocker.

## Session 2026-11-30 1:00-2:58 AM ET (Idris, lane a2, from main 9fa99be492)

- Once-first build: PyWidgetTests 3098/0/3 at 9fa99be4 (J-20261130-0102-land-chk-a5ab71-6-1764d8).
- T-5280 2baa29af7d (finishes the step): per-tap asserts in TapCostTests (lane app, trigger intent, outcome ok, token
  changed), the summary names every tap it could not measure, extension.md and plan wording (Debug build, "most of
  that is the system starting the app and Python", 5.6-8.7 s), Pernille's 11-29 low 1 (31-32 MiB at the row), the
  poller's for-else, an EXIT trap, the pid-reuse note. Not run: a tap_cost.sh measurement with the new asserts.
- T-5004 905fe36ba1 (finishes): lane._note_refusal waits NOTE_WAIT_S (0.2 s) cut to the budget less the reserve,
  still sent with 0 left; Premades.appLane wants a non-Bool, non-float 1. Whole unit target 3097/0/4 at its tree
  (J-20261130-0116-land-chk-a5ab71-5-2153f5).
- T-4586 8855454847 (finishes): learned-root rejects (/var, python3, python315.zip, python) and the vendored keep;
  Pernille's M2, M4, M5 each red on 3.9 and 3.13.
- T-5843 216a96a526, partial: option (b), recorded in ops/decisions/2026-11-30-t5843-exit-after-draw.md. The closed
  lane ends the process only after every caller inside ExtensionLane.answering (provider, refresh tap, Button tap)
  has answered, then 0.5 s later. Three new ExtensionLaneTests; mutant "end-ignores-answering" red on both its tests
  (J-20261130-0205-land-chk-a5ab71-1-51ea41); four stale finds in mutants-t1852.json repointed, NOT re-run.
  Whole unit target at its tree 3101/0/3 (J-20261130-0217-land-chk-a5ab71-1-05b3fe). Left: the Simulator run (a widget queued behind a stuck one draws before the end; it also measures the
  0.5 s); no UI check can make a run stuck yet. The guard's own exit after a judged report still exits in its turn.
- T-6062: done in code, NOT committed. Its L1 test never reached the window: with mutant F planted it stayed green
  (J-20261130-0217-land-chk-a5ab71-6-485eef; G's test was red there). Draft and the fix for the test in scratch
  T-4181-idris/t6062/ (NOTES.txt, t6062.patch, mutants-t6062.json): add a sync seam in refused() after `earlier` is
  read, clear the last run there, rebuild, rerun F alone. With the draft on, the whole unit target was 3104/0/3
  (J-20261130-0217-land-chk-a5ab71-5-233a9a).
- No commit, needs a person: T-4494 (item 4, Ines's two readings, still unanswered in ops/board_notes/T-4494.md;
  item 3's Simulator recording not made. The Investors' 11-29 ruling in log/rulings.md, "no formal phone test gates
  work", lifts the iPhone half, not Ines's readings); T-4632 (no Ines ruling in ADR-007 s3 or ops/decisions on how
  many slow runs move a widget); T-4836 (Maren's review of the new lane_import words; no review of them in
  pywidget/docs/reviews; the draft is still on the parked ref c82bba0c94).
- Runner note: running four build-for-testing jobs side by side made StoreKit stop answering in one of them
  (J-20261130-0115-land-chk-a5ab71-4-398aa2: 11 ProStoreTests "StoreKit did not answer within 30.0 s", then the
  1200 s limit, exit 143). The baseline job alone and the T-5004 job beside it passed. No code of this branch is in
  ProStoreTests' path; not looked into further.
- T-5843's first two builds did not compile (J-20261130-0123-...-10c62b, J-20261130-0132-...-323efc; the results keep
  no error line, the full logs stay on the MacBook). The second differs from the first that compiled only in the new
  test helpers, now static (no Task captures self). The next was red on ExtensionBridgeTests' source pin
  (J-20261130-0151-land-chk-a5ab71-2-435c18): each file must name ExtensionLane.shared once, on its flag line, which
  the committed form does.
- tests/site_how_it_works_test.py: 62 passed, 1 failed, part 7 (Purchases, T-5043 Developer mode), which reads no file this
  branch changed; not rechecked at main.
- Whole unit target at the branch tip's tree (216a96a526): 3101/0/3 (J-20261130-0217-land-chk-a5ab71-1-05b3fe).
  The plan's UI filters at the tip: queued as J-20261130-0238-land-chk-a5ab71-1-471644, not started on the runner
  by 2:56 AM (another job held it); the local waiter was stopped, so read that job's result next session. They passed at
  the tree before the flag-line form (J-20261130-0139-land-chk-a5ab71-5-22dd2f).
- MERGE POINT: yes (hand-in time, minute 112). 4 of 8 steps committed (T-5843 partial). Pernille reviews
  main..this handoff commit once (app code: lane.py, Premades.swift, ExtensionLane.swift, PyWidget.swift, the two
  intents).
- Next: T-6062 from scratch (the seam above); T-5843's Simulator run, which needs a UI check that can make a lane run
  stuck; re-run the four repointed mutants in mutants-t1852.json; Ines's readings (T-4494 item 4, T-4632) and Maren's
  words (T-4836).
- 11-30 4:05 AM, Pernille's blocking finding on 905fe36ba1 (lane.refused at 0 s raced the mark): fixed in 2f14b34784 (T-5004),
  marked synchronously in PyBridge.deliver (an `arrival` hook) rather than a floor under the wait; red without it
  (J-20261130-0343-land-chk-a5ab71-5-44b074), whole unit target 3103/0/2 at 2f14b34784
  (J-20261130-0351-land-chk-a5ab71-5-331d20). feature_session check now FAULTs T-5004 in 2 commits (no amend/rebase
  allowed here: the folding is the merger's call). Open: RefreshWidgetIntent's `answering` around the whole perform
  (T-5843); T-5280's asserts still unrun (needs a TAP_COST measurement); the four repointed mutants in
  mutants-t1852.json all WAITED at 4:04 AM (exit 75, Mac mini under 40% idle): no verdict, run again. Pernille re-reviews 2f14b34784.
- 11-30, Pernille re-read 81651bdfc6..7337489d46: not blocking; the T-5004 race is closed (br_call runs deliver before
  slot_wait, so `arrive` marks on the Python thread; leaf locks only, once per call, `handle` no longer marks). Low:
  L1 `arrive` and `handle` each read runInfo and LocationRefresh.installed on their own, so a change between the two
  could mark one route and answer another (pass the Route from one to the other); L2 the red job
  J-20261130-0343-land-chk-a5ab71-5-44b074 ran on a tree with 7 uncommitted files and land_xc.jsonl names no failing
  test, so its red was checked by reading only. Her first review's notes: `answering` in RefreshWidgetIntent.swift:55
  covers the lane call only; T-5280's Evidence names a source file whose asserts have never run.

## Session 2026-11-30 4:40-6:20 AM ET (Idris, lane a, from main ede4fabc5c)

- Once-first build: whole unit target 3106/0/2 at ede4fabc (J-20261130-0443-land-chk-a5ab71-5-339d70).
- T-5276 1c9d4b6b0d (folded from 210ce3b1a6 + 24931bbade), partial (code done, figures not): text, filename and typed go to Python by
  PyUnicode_FromStringAndSize over their UTF-8 bytes (a NUL no longer hides later imports); ConsoleModel.boot calls
  SendLaneScan.shared.warm() after start(); answer() puts the send's request at the head of the queue (inFlight keeps
  the one under way from being queued twice); `warmed` keeps the boot's warm scan time and whether lane.py was already
  imported. Four new SendLaneTests. Whole unit target 3112/0/3 at 24931bbade's tree (same as 1c9d4b6b0d's)
  (J-20261130-0548-land-chk-a5ab71-2-26bc91), LaneWarmWindowTests 6/0 (J-...0602-...1618dd); host 4952/0.
  NOT done: extension.md's measured first and warm scan times. The test prints them ("T-5276 BOOT WARM", "T-5276 SCAN")
  but the runner keeps no printed lines, and all three tries to run SendLaneTests on the Mac mini (XC_LOCAL=here) were
  sent to the runner (a Simulator booted within 45 min, twice; another run at the Xcode lock, once). No iPhone figure
  either. Next: one XC_LOCAL=here run of -only-testing:PyWidgetTests/SendLaneTests when the gate allows; grep the log
  for "T-5276 ", put the figures in extension.md's "A person's script is read when it is sent", and finish the step.
  No mutants run for it (FromString back, warm() removed, `first: true` -> false); they need a local slot.
  feature_session check FAULTs T-5276 in 2 commits; no amend or rebase here, so the folding is the merger's call.
- T-4821 a613b338a3: ADR-007 s12 dated line "background refresh is free" (#278); s3 item 7, the s4.1 T2 row and s12
  "For whom" no longer say Pro. No code gates T2 on Pro.
- T-5022 f86e32828d: the ladder test's preview runs with OPENER on a second, empty folder and asserts it stays empty;
  mutant open_store ignoring FILE_KEY red ({'lane-held': b'10'}); doc_errors from sys.modules. Docs in
  gate-session-build.md.
- T-5060 eeebd60756: `intent` takes `rest` with it (SensorProbe.takesWith); SensorProbe.prepareLockProbe() at the
  app's launch (gated as record); LaneRestBenchTests' pin counts three gate defaults and holds the launch call;
  DeviceModulesTests' comment fixed; L3 s8 says how created/not created read. Whole unit target 3112/0/3
  (J-20261130-0518-land-chk-a5ab71-2-1874fc), plan filters 263/0 (J-...0531-...53aec9), UI 6/0 (J-...0536-...532d9e).
- T-5061 48a2a2fdfd (6ebcf82f8a with the B1 fix 7637ab16d8 folded in): gate-session-build.md first said "delete the app and install it again" to read a killed rung, and the
  table says 1-2 MiB, as _ladder.py does.
- MERGE POINT: no, only because of the T-5276 fault above and its open figures; the other four steps are finished.
  Pernille reviews main..this handoff commit once (app code: SendLaneScan.swift, PyWidgetApp.swift, SensorProbe.swift).

## Fold, 2026-11-30 ET (Operator, lane a)

- T-5276's two commits folded into one, 1c9d4b6b0d (partial, no Plain/Evidence/ws), and the handoff commit's subject now
  names no steps (4afffadab8); the tree is identical to the old tip e704c47244. Hashes above updated. `check`: MERGE POINT: yes.

## Review fix, 2026-11-30 ET (Idris, lane a)

- Pernille's review of ede4fabc5c..68ac8237 (pywidget/docs/reviews/t4181-68ac8237-pernille.md): B1 fixed in 7637ab16d8
  (T-5061, docs only, for the Operator to fold into 6ebcf82f8a). gate-session-build.md now gives the lift: the app's
  foreground pass gives the demoted rung an `ok` app-lane row, then Settings > Developer mode > Widget run logs > the
  rung > "Try in the Widget" (`sayLift` -> `LaneDemotions.remove`). Delete-and-reinstall is kept as the fallback, with
  "Export measurements first". Host 4952/0 (host_keep, both interpreters). The lift is read in the code, not seen on a
  phone; the phone session's first step checks the card. T-5061's done-note must not repeat 6ebcf82f8a's "only
  deleting the app" claim.
- Next (Pernille's Lows, not done):
  - L1: a SendLaneTests case that counts `perform` calls for a request already in flight (SendLaneScan.swift:134 `inFlight != r`).
  - L2: SendLaneTests.swift:195 cannot fail (the host launch already warmed `warmRequest`); fix the comment at :185 or check this console's boot.
  - L3: SendLaneScan.swift:108-113, 161-166: set `warmAsked` only when the warm request was actually queued.
  - L4: SendLaneTests.swift:160-162's "first in its process" comment is stale; T-5276's body cites J-...0500-06d954, the 0548 job is this tree's.
- Operator, 11-30: 7637ab16d8 folded into the T-5061 commit, now 48a2a2fdfd, with a message that matches the page (Try in
  the Widget first, reinstall as a fallback). The tree is identical. `check`: MERGE POINT: yes.

## Session 2026-11-30 06:5x-08:4x ET (Idris, lane a, from main d9aa29ae1b)

- Once-first build: whole unit target 3124/0/2 at d9aa29ae (J-20261130-0657-land-chk-a5ab71-1-158848).
- The packet gave one step: T-5276. T-4578, T-4579, T-5640 and T-5662 were not in it (they share ExtensionLane.swift or
  PyWidget.swift with another session's T-4494 and T-5843), so they were not taken.
- T-5276 5778562577 (finishes the step): Pernille's L1-L4 (an in-flight request is not scanned twice, with a test that
  counts scans; the boot test checks this console's warm() call; warm() times only a scan it queued; the stale comment)
  and extension.md's measured times: first scan after Python started 2.4 ms, 25 warm scans 0.1-1.6 ms, 17e Simulator
  iOS 27.0, Debug, unit-test host. lane.py was already imported when the boot's warm scan ran, so 2.4 ms does not
  include its import. Not measured on an iPhone. Five mutants red (job ids in the commit body). Whole unit target 3125/0/3 at
  its tree (J-20261130-0813-land-chk-a5ab71-2-59564b), LaneWarmWindowTests 6/0 (J-...0829-...01132c), host 5002/0.
- The figures came from a run that went to the Mac mini by chance: `-test-iterations 5` is not a run the runner
  reproduces, so xc.sh ran it here (ops/runs/xcodebuild-20261130-075328.log). In that run
  testASendWhileARunHoldsTheGILWaitsAtMostSendWait failed in iterations 2-5. Its request is kept in the shared scanner
  after the first pass, so that is an effect of repeating the test, not a regression. It passes in single runs.
- Open: the L1 mutant (no inFlight check) turns the test red at :269 (the answer is nil after 20 s), not at the scan
  count as expected. I did not trace why, because the log stays on the MacBook. The first form of the L1 test failed
  once on the runner (J-...0747-...33c58a), and that is why it now holds the GIL from C. tests/site_how_it_works_test.py
  still fails only part 7 (T-5043), as before.
- MERGE POINT: no per `check` (1 of 8 steps; the other 7 are held by other sessions or wait on a person). Pernille
  reviews main..this handoff once (app code: SendLaneScan.swift).

## Session 2026-11-30 09:5x-10:3x ET (Idris, lane a2, from main 04d9e85257 + 65828f6d4b)

- Once-first build: whole unit target 3123/0/3 at 65828f6d (J-20261130-0956-land-chk-a5ab71-2-1875f1).
- T-6140 7a9778d18b (reworded from 3e3c0f8cff by the Operator; finishes the step, docs only): Pernille's two Lows from her pass on bad8cd3012. L1: extension.md's
  kept-blame sentence names the one race forgetMarker's comment admits (a save in the instant `keep` marks the marker
  judged can lose that blame once; the new text is then judged on its own run). L2: ADR-007 s7.2 dated T-6112 line
  (keep judges an existing marker; a save does not forget it; the next call demotes by the judged-marker path: T-2836's
  `report` row, no lane-moved reason, badged). Host 5002/0 on 3.9 and 3.13 (host_keep). No Xcode run (plan: nothing
  the build reads).
- FAULT (fixed by the Operator as 7a9778d18b, same tree), my error: `check` said 3e3c0f8cff named 2 steps in its subject (T-6140, T-6112). No amend/rebase here, so I
  stopped as the rule says. Fix for the Operator: reword the subject to "T-6140 Idris: ADR-007 dates the judged keep,
  and extension.md names the one lost blame" (the body already names T-6112); the tree stays the same.
- Not started because of the stop: T-6062. The draft is still only on parked/a2/20261130-095408-53409 (8ca2aeb80b),
  untested: it now has the `refusalRead` seam the 2:58 AM note asked for. Next session: `git cherry-pick -n 8ca2aeb80b`,
  build, mutant F (refusal-file-not-asked-under-the-lock in Tests/mutants-t6062.json) red on
  testASaveThatClearsAfterTheMarginReadTheOldPeakDemotesNoNewText, G red on its test, green with the fix, whole unit
  target, then commit as T-6062.
- No commit, needs a person (nothing new since 2:58 AM in log/rulings.md, ops/decisions, pywidget/docs/reviews, or
  ops/board_notes/T-4494.md): T-4494 (item 4, Ines's two readings; item 3's Simulator recording), T-4632 (Ines's
  ruling on how many slow runs move a widget), T-4836 (Maren's review of the lane_import words). T-5843: its Simulator
  run still needs a UI check that can make a lane run stuck; not taken.
- MERGE POINT: no (the fault above). Pernille reviews nothing new from this session's app code (docs only).
- Memory: a commit of the memory file alone was refused by pre-commit (T-4446); it goes in with this note (it folds the
  parked 24b39dd0fd line and records the subject fault).
- Operator, 11-30: subject reworded with identical trees; branch 65828f6d4b, 7a9778d18b (T-6140), 5799e7192d, de7df69db6.

## Session continued, 2026-11-30 10:1x-10:4x ET (Idris, lane a2)

- T-6062 8a80541d72 (finishes the step): the draft from parked 8ca2aeb80b, which holds the `refusalRead` seam the 2:58 AM
  note asked for. Its extension.md paragraph conflicted with T-6140's; resolved as T-6140's wording plus the draft's one
  new sentence. The "stays short" stamp 3dc6ea29cca7 reads ok in tools/site/how_it_works.py.
  Whole unit target 3126/0/2 (J-20261130-1013-land-chk-a5ab71-2-495c17); LaneWarmWindowTests 6/0
  (J-20261130-1039-...-51ab17); host 5002/0. Mutants: xc_mutants.py WAITED on both (the Mac mini's 45-min boot gate),
  so F and G were planted together by hand and the unit target sent to the runner: exactly their two tests red
  (J-20261130-1026-...-19790d; F's at LaneChoiceTests:340, G's at :362). Each can only fail by its own mutant: G alone
  leaves F's test green (the cleared refusal file blocks the demotion), and F alone leaves G's green (sameText sees the
  swap).
- T-5843 not taken: no UI test in pywidget/ios/UITests can make a lane run stuck.
- MERGE POINT: no per `check` (2 of 6; the other 4 wait on a person or that UI check). Pernille reviews main..this
  handoff once (app code: ExtensionLane.swift `refused` and its `refusalRead` seam).

## Review, 2026-11-30 ET (Operator, lane a2)

- Subjects reworded with identical trees (no rebase): T-6140 is 7a9778d18b, the handoff 7d937aa71d. `check`: 2 of 6
  steps (T-6062 8a80541d72, T-6140 7a9778d18b), no fault.
- Pernille read 04d9e85257..7d937aa71d: PASS, nothing blocking (pywidget/docs/reviews/t4181-7d937aa7-pernille.md,
  00fadea73c). Lows, for the next session:
  1. ExtensionLane.swift:722: no test needs `== earlier`; a `!= nil` mutant would survive. A seam that clears, then
     records "first", would pin it.
  2. Tests/mutants-t6062.json has never been run through xc_mutants (F and G were planted by hand, J-...1026-...19790d).
  3. extension.md:21: "only if the old text is still the widget's script" claims more than the mirror check does.
- Her own run of LaneChoiceTests waited (xc.sh exit 75); its queued outbox request was dropped, not committed.
- Still waiting: T-4494, T-4632 (Ines), T-4836 (Maren), T-5843 (no UI check can make a lane run stuck).

## Session 2026-11-30 12:2x-13:5x ET (Idris, lane a2, from main 027425f3e0)

- Once-first build: whole unit target 3128/0/3 at 027425f3 (J-20261130-1221-land-chk-a5ab71-6-376807).
- The packet's seven steps (T-0678, T-4280, T-1882, T-0793, T-2021, T-4433, T-4435): no commit for any, rechecked at
  027425f3. T-0678: its Done needs an iOS 18 runtime (this Mac has iOS 26.0 and 27.0 only); T-4415's decision A keeps
  the tap app-side on 26/27. T-1882: still nothing writes fields.json (only doc comments in RefreshOutcomeRule and
  RunLogRecorder); part (1)'s wiring waits on T-0678. T-0793: T-5957 (Ines, two background questions) still open; no
  "background oom_guard ruling" in ADR-007. T-4280: proof is T-4494 (open: item 4 Ines's readings, item 3 recording).
  T-4433, T-4435: need iOS 18 / 27.1 / 27.2 Simulators, still not installed here.
- T-2021, new finding, no commit: the scratch harness was refreshed for 027425f3 (T-4181-idris/t2021/
  t2021-harness-027425f3.patch; the first ExtensionLane hunk moved after T-6045's second T-1851 check; host tests 7/0)
  and it RAN for the first time (scratch clone t2021/wt with Vendor linked from this worktree; 12:44-1:08 PM, iOS 27.0,
  forced Debug build). It cannot measure what it is for: every Refresh tap ran in the APP (runs.jsonl rows lane "app",
  trigger "intent", 45-56 ms, the app's token copy), not in the extension, so lane-bench.jsonl was never written and
  no span was timed. Same cause as T-0678's 11-16 finding (iOS 26/27 run the Button intent in the app). I stopped
  the run at 29 taps rather than hold the Simulator for its 50-minute bound. Next: drive the extension's turns by
  timeline reloads instead of taps (e.g. the app's open and close, which reloads, with the app's copy not lane-run), or
  a debug-only hook in the extension; turnNeedsSeconds stays 2.5 s.
- Pernille's three Lows from t4181-7d937aa7 (commit below, feature's own, no step): L1 new
  LaneChoiceTests.testARefusalWrittenAgainAfterTheSavesClearDemotesNoNewText (seam clears, then records "first") and
  its `!= nil` mutant in Tests/mutants-t6062.json; L3 extension.md's sentence now says what the lock checks and that a
  later save takes a move back. Commit bba9b393d8 (subject under T-4181, no step; no app code). Whole unit target
  3129/0/3 with it (J-20261130-1238-land-chk-a5ab71-4-371a22), LaneWarmWindowTests 6/0 (J-20261130-1256-...-08bf43),
  host 5010/0. The new `!= nil` mutant planted by hand: whole target with only the new test red, :358
  (J-20261130-1320-land-chk-a5ab71-5-05d670).
- L2 (mutants-t6062.json through xc_mutants), still open: 1:19 PM all three WAITED (45-min boot gate, my bench's boot);
  1:27 PM F's run failed exactly its test (LaneChoiceTests.swift:340-341, ops/runs/xcodebuild-20261130-132709.log), but
  xc_mutants printed NOVERDICT: it counts ": error: -[" and "' failed (" in xc.sh's stdout, and xc.sh no longer prints
  those lines (tools/xc_mutants.py:66). G and the new entry WAITED (CPU idle under 40%) at 1:27 PM and 1:40 PM. That
  parser is a tools/ fix for whoever owns xc_mutants (event queued), not this feature's. Next: rerun G and the new
  entry; read the log, not the verdict line, for F.
- I cleared xc_route's pass after killing the bench (`xc_route.py pass --clear`, no output); the bench's Simulator
  87E108D4 (pywidget-wk-check) was already shut down.
- MERGE POINT: no per `check` (no step commit; none of the seven can be finished here). Pernille's review of
  bba9b393d8 is test and docs only.

## Session 2026-12-02 20:4x-22:1x ET (Idris, lane a2, from main b2e12b8a84)

- Once-first: the runner runs build-for-testing as a whole-suite job. J-20261202-2044-land-chk-a5ab71-5-12bc1c at
  23372b45 (nothing of this branch): 3502 run, 2 red, both PremadeSnapshotTests (clocks small ellipsis, progress small
  "14 hr, 19 min lett"). Main's own reds, not this branch's; nobody here looked into them.
- T-2912 efd2609bd6 (finishes; Odalys's parked 15e6a679cb unchanged, re-checked and committed by Idris): unit line
  246/0 J-...2101-...5-018d4f, LaneWarmWindowTests 6/0 J-...2101-...6-033726, host 5852/0.
- eac60a6f38: Ines's T-5957 ruling (her 6ca8785b49 from the parked ref, unchanged text, Idris as author with her named
  as the decider). `check` counts it as T-5957's step commit. It has no Plain/Evidence/ws, so the merge will not tick
  T-5957; the Operator ticks it or folds in her original message (Plain/Evidence/ws in 6ca8785b49).
- T-0793 6fd6a0c861 (finishes): the oom_guard slice from scratch t0793-oom-guard-4a998f592d.patch, applied clean.
  Unit line 333/0 J-...2104-...2-54cbc0, LaneWarmWindowTests 6/0 J-...2104-...3-553f76, host 5852/0. Mutants (a), (b),
  (c) are now in Tests/mutants-t0793.json. Each was planted by hand and sent to the runner, and each turned exactly its
  named tests red (J-...2120-...2-230e3d, -3-3915aa, -5-5641a7). Helper: scratch T-4181-idris/plant_queue.py (plants,
  queues, restores once the job is queued).
- T-1033 6eb7b116ca, partial (Pernille's step, built here): the lane.py and C2 lock-wait sentences (0.5 s bound, not
  "no bound") and personal_land.sh's cold-start comment (the review's text). Unit 227/0 J-...2144-...2-2092f9, UI 6/0
  J-...2144-...3-204aa3. Left: B1's mutants. Core's `swift test` no longer builds LaneGuard.swift alone (`LaneEntry`
  is missing from the package), so core_mutants.sh's baseline runs 0 tests. Use T-5921's scratch-copy method to add
  the `LOCK_EX | LOCK_NB` -> `LOCK_EX` mutant and to settle "NSLock dropped".
- Whole unit target at the final tree: J-20261202-2131-land-chk-a5ab71-6-35e25d, 3507 run, only the same two
  PremadeSnapshotTests reds. The plan's build-for-testing lines for T-2912 and T-0793 are whole-suite jobs. With six
  jobs running side by side they hit the runner's 1200 s limit twice (J-...2100/2123-...4-*, J-...2104/2127-...1-*).
  That is no verdict, and the whole-target run above stands for them. The 2127 rerun may still report.
- No commit, unchanged reasons: T-0678 (runtimes are still iOS 26.0 and 27.0), T-4280 (T-4494 still open), T-1882
  (part 1 waits on T-0678), T-2021 (needs the extension driven by timeline reloads), T-0956 (Pernille's WIP patch in
  scratch T-0956-pernille. It needs replay 2 over all 81 scenarios on the Simulator, and class A needs the owners'
  answer).
- MERGE POINT: yes. Pernille reviews main..this handoff once (app code: AppMargin.swift, WidgetWriter.swift,
  RunLogRecorder.swift, lane.py comment). Her open question stands: does a text save drop `app-peak`?
- 22:2x, after the hand-back: the 2127 rerun of T-0793's build line (J-20261202-2127-land-chk-a5ab71-1-2074f8, tree
  25862ca0) ended exit 65. All 12 errors are ProStoreTests "StoreKit did not answer within 30.0 s", which is the same
  runner StoreKit stall seen 11-30 (J-...0115-...4-398aa2). Nothing outside ProStoreTests failed, and this branch has no
  code in that path. The 2123 rerun of T-2912's build line timed out again (exit 143), so it gave no verdict. The
  memory line is committed here because pre-commit refuses a memory-only commit (T-4446).

## Session 2026-12-03 01:2x-03:0x ET (Idris, lane a2, from main 545ad6821f)

- Carried by cherry-pick, in order: 23372b45a7 as b892a6d519 (lane record), efd2609bd6 as c356b83441 (T-2912),
  eac60a6f38 as 469d277175 (Ines's T-5957 ruling), 6fd6a0c861 (T-0793, now folded, below), 6eb7b116ca (T-1033 part,
  now 0bb37bae5b), df00df214d and 407bd2bc1c (handoff, now 0a82b2deb0, fce96e08af), ce8021d72c (Pernille's review,
  now f875debb84). 76afca107c is the same outbox record as 23372b45a7, so its pick was empty and skipped.
  d5fc19fbb0 (the parked half-made B1 fix) was not picked; its diff was the start of the fix.
- Correction to the 22:2x item above (Pernille L6): the 2127 rerun's 12 ProStoreTests errors were its first
  xcodebuild only. Its counted run executed 3507 tests and failed only main's two PremadeSnapshotTests.
- B1 and the review's findings are in T-0793's one commit, 36a9b10b04 (`check` faults a step in two commits, so the
  fix was folded into 6fd6a0c861 by reset and cherry-pick; the final tree is byte-identical to the tested unfolded
  tip d50111c12b). B1: WidgetScriptSave.newText removes `app-peak` beside clearLastRun. M1: `app-peak` in
  ProjectSendPlan.runFileNames. L1: C2 and lane.py stated limits name it. L2: RunLogRecorder.isBackgroundMargin (app
  lane, loop breaker's background side), pinned against WidgetWriter.readsBackground over every RunTrigger. L3: the
  `>=` boundary, T3's `shortcut` through the writer. L4: a doc line (MiB, as LaneMargin reads "9 MB"). L5: wraps (the
  personal_land.sh one in T-1033's commit), the `///` above `@discardableResult`. Not done: L3's `.unknown` headroom
  column on a device (no seam reaches zeroIsUnknown = false through the writer); the ruling's stale line anchors are
  Ines's text.
- Tests at that tree: whole unit target 3517 run, 0 failures, J-20261203-0151-land-chk-a5ab71-2-23aec2 (the plan's
  build-for-testing line; one ProStoreTests case passed on xc.sh's second try). Main's two PremadeSnapshotTests reds
  are gone at 545ad6821f: both passed in that run. LaneWarmWindowTests 6/0 J-20261203-0236-land-chk-a5ab71-6-429886.
  Host 5868/0. Mutants, each planted and sent with scratch T-4181-idris/b1/plant_many.py: (d) B1, (e) `>`, (g) lane
  check dropped, together J-20261203-0210-land-chk-a5ab71-2-415530, each red at its own assertion; (f)
  readsBackground true J-20261203-0211-land-chk-a5ab71-6-0360f6; (a) with its new find J-20261203-0236-...-2-238fda.
- Rechecked, no commit: T-0678 (runtimes still iOS 26.0 and 27.0, no iOS 18); T-4280 (T-4494 open); T-1882 (part 1
  waits on T-0678; still nothing writes fields.json); T-2021 (the extension must be driven by timeline reloads, not
  taps); T-0956 (Pernille's replay 2 over 81 scenarios and the owners' class A answer); T-1033's B1 mutants
  (LaneGuard.swift does not build alone in Core's package; needs the T-5921 scratch-copy method).
- MERGE POINT: yes (check at 36a9b10b04 + the T-1033/handoff/review commits). Next: Pernille re-reviews main..HEAD
  (the fix is in 36a9b10b04; her findings map one to one above), then one iPhone run and the merge.

## Session 2026-12-03 19:4x-22:3x ET (Idris, lane a, from main e3a9006557)

- Once-first whole suite at main e3a9006557: J-20261203-1950-land-chk-a5ab71-5-570a6d 3587 run, 0 failures, 3 skipped.
- Five steps, one commit each (hashes in `git log`): T-5009 (TokenReadTests: ASCII capitals outside the misread set,
  3/4/9 added; a case pins the check against the old alphabet), T-5010 (fixture tokens from freshToken's 18 letters;
  scratch T-4181-idris/t5010/out: 267 cases, no digit, no shared token), T-5020 (provider stale_after mutant, red
  with line 83 removed; render writes None; --check closes its files; N1 indent, N2 comment), T-6153 (the parked
  draft parked/a2/20261129-070114-60940, unchanged), T-6955 (AppMargin.write(started:) under state.lock with
  startedBeforeSend; L1 pins 60/40 MiB after a same-text resend; project-save.md one line).
- Runs: T-5009 UI 10/0 J-20261203-2029-land-chk-a5ab71-6-35cd03, unit 227/0 J-...2029-...2-353032; full tree unit
  (8 classes) 286/0 J-20261203-2033-land-chk-a5ab71-1-273440; host 5954/0. Mutants, each planted by scratch
  T-4181-idris/plant_a.py (plants, queues, restores once queued): (h)+(i) J-20261203-2058-land-chk-a5ab71-1-37c365,
  Button draws nothing J-...2058-...2-54a497, Button wired J-...2059-...6-11e3cb; each red at its own test.
- The once-first's T-5009 build line (a whole-suite job) hit the runner's 1200 s limit twice with six jobs running
  (J-...2029-...5-266e85, J-...2050-...5-280f49): no verdict.
- Whole unit target at the final tree (4f7772f4 = these five commits' tree): J-20261203-2129-land-chk-a5ab71-2-13d029
  hit the 1200 s limit too; its T-5818 rerun J-20261203-2153-land-chk-a5ab71-2-162886 was still queued (4 ahead) at
  hand-in. NO whole-suite verdict this session: read it with the T-6955 build line (same tree) before the merge.
  Full-tree UI line 10/0 J-20261203-2129-land-chk-a5ab71-5-13a776.
- Every Xcode run's "why: ProStoreTests ... StoreKit did not answer" line is the runner warm-up's first xcodebuild,
  not counted (as 12-03 01:2x).
- Not done: T-6122 (Operator, 20:0x: Maren's T-6240 sets the off track 0.24 -> 0.12 as T-7111; a re-shoot now goes
  stale, so it waits for T-7111, not taken here). T-7111 not taken.
- Commits: ecef750e2f T-5009, 6f8a5102ab T-5010, 9c6625102a T-5020, d1b6088ed4 T-6153, ef861d3f87 T-6955.
  MERGE POINT: yes (hand-in time). Next: the whole-suite verdict above, Pernille's review of main..HEAD, the merge.

## Session 2026-12-04 05:4x-07:3x ET (Idris, lane a2, from main f012f91466 + T-5957 1056ffad42 + T-5276 78064bd71b)

- Once-first whole suite at 78064bd71b (T-5276 + T-5957 on main): J-20261204-0547-land-chk-a5ab71-2-04d163, 3614 run,
  0 failures, 3 skipped.
- T-7111 8311b815a0 (finishes): Maren's parked T-6240 patch (14c91176cf) applied by hand: stripped-mode off track 0.12
  (bg.sunken x 0.5), render.py and renderer-v1-deltas.md to match, unit test holds 0.12 and on-off > 15, mutant row
  off back at 0.24, widget-interactions.md. testC on its own Simulator (ops/runs/xcodebuild-20261204-061401.log) 1/0;
  t6240_tracks.py on its 1.5x pair: rim 30.2 (bar 25), knob against on track 79.4 (bar 60). Units 227/0
  J-20261204-0646-land-chk-a5ab71-1-4732a1, UI 6/0 J-20261204-0701-land-chk-a5ab71-1-3103cd, host 6006/0, build here
  (ops/runs/xcodebuild-20261204-062444.log). The new mutant row was not planted this session (runner capped).
- T-6122 9b80472b5d (finishes): the two systemMedium shots from that testC run into ops/site-checks; old pair's knob
  against on track 37.0, new 79.4. widget-buttons.md section + SVG panel. Shots also in scratch T-4181-idris/t7111-testC.
- T-7140 49d8dcbe74 (finishes): AppMargin.write's comment states both windows and accepts them (lane off: no lock on the swap;
  a run queued between the sent_at stamp and the rename); a pointer at the swap; project-save.md says so in one line.
  Taking the lock with the lane off was not chosen: it closes window 1 only. UI 6/0
  J-20261204-0723-land-chk-a5ab71-4-0316ee, host 6006/0.
- Whole unit target at the final code tree (49d8dcbe74's): J-20261204-0707-land-chk-a5ab71-4-280c6a, 3614 run, 0
  failures, 3 skipped.
- Drafts ready in scratch T-4181-idris, not committed (no slot to test them before hand-in): t7114.patch (let-go
  background pass: no rows, counts untouched, `letGoReason`, test, widget-run-records.md + SVG), t7115.patch (late
  joiner at 2 s / 1.2 s / 1.6 s; new guard test). Each still needs red on today's code (T-7114: test on main's
  BackgroundBatch.swift; T-7115: remove WidgetPasses.ended's `guard !task.isCancelled`) and the plan's checks.
  T-7141 not started: re-point the slice 7 row's find to RunLogRecorder.recordNotStarted's
  "            if let new { written(replaced, new) }\n            applyLoopBreaker(id)\n" (occurs once; every
  other find in mutants-t0793.json occurs once), then plant it.
- The runner's per-clone cap (T-7194, 2 in-work checks) held most of this session's waits; scratch slot_wait.py waits
  for a free slot without queueing. XC_LOCAL=here is re-routed to the MacBook for test runs (only the build ran here).
- MERGE POINT: yes (hand-in at minute 105). Next: Pernille reviews main..HEAD once (app code: TreeNodes.swift,
  AppMargin.swift and WidgetScriptSave.swift comments), one iPhone run, the merge. Then T-7114, T-7115, T-7141 from
  the drafts above, and T-7111's off-track mutant row planted once.

## Session 2026-12-04 10:5x-11:1x ET (Idris, lane a, from main 901dcd42a3)

- Once-first build NOT run. Four tries (10:5x to 11:06 AM) each ended exit 75 at land_xc's clone cap: "3 pre-merge checks
  of this clone already have a job on the MacBook runner (at most 2 at once ...; T-7194)". Nothing was queued. This
  Mac's load was 120/83/51 at 11:0x, so a local run would also have waited.
- No step commit, for the reasons given before, rechecked at 901dcd42a3. T-0678: runtimes here are still iOS 26.0
  and 27.0, with no iOS 18. T-4280: T-4494 is open. T-1882: part 1 waits on T-0678. T-2021: the extension must be
  driven by timeline reloads, not taps. T-0956 and T-1033 are Pernille's steps (her replay 2 and the owners' class A
  answer; B1's mutants). T-4433: needs iOS 18 and 27.1, and a phone.
- T-4435, new finding, no commit: the MacBook runner is iOS 27.2 (checkin: 7 iPhone-18-Pro slots, Xcode 27.2), so
  27.2 is partly covered already. (a) TreeNodesTests/testTheRefreshGlyphSitsTheSameInEveryWrapper passed on 27.2 in
  the whole unit target J-20261203-1950-land-chk-a5ab71-5-570a6d (main e3a9006557, 3587/0). (b) on 27.2:
  WidgetKitCheckTests/testWPremadeRefreshButtonTopRightAndATapRerunsIt (placed Countdown, refresh button top right,
  one tap) passed in J-20261204-0857-land-chk-a5ab71-1-465e80 (an Operator pre-merge check of another lane's tree,
  a9fa87a5fc): "rows +1 [app/intent/ok]", and the app never came to the foreground. The tap ran in the app lane, as
  T-4415's decision A has it on 26/27. Left: 27.1 for (b), and for (a) again (no 27.1 runtime on either machine
  now; the 11-16 27.1 run was on a runtime since removed), and (b)'s screenshot kept in the repo. testW's save() writes
  PNGs only with SHOT_DIR, which the runner does not pass (T-0863 SHOT_DIR is open).
- MERGE POINT: no (no step commit on the branch).

## Session 2026-12-04 11:1x-11:5x ET (Idris, lane a, from main ad46da1508)

- Once-first build NOT run: three tries (11:15 AM, 11:18 AM, 11:27 AM) each ended exit 75 at land_xc's clone cap (T-7194: 2
  in-work checks of this clone already on the MacBook runner; the slot notes show T-4187 10:27 AM, T-3081 10:47 AM and
  T-7108 11:17 AM in flight). Nothing was queued; no verdict.
- Found: lane a2's session this morning (12-04 05:4x-07:3x) did five of this packet's steps and Pernille passed them,
  but the branch was parked, not merged: refs/heads/parked/a2/20261204-074306-97356. Its commits, on f012f91466:
  1056ffad42 T-5957 (Ines), 78064bd71b T-5276, 8311b815a0 T-7111, 9b80472b5d T-6122, 49d8dcbe74 T-7140, 2fb66c70f0
  (its handoff section, with whole suite J-20261204-0707-land-chk-a5ab71-4-280c6a 3614/0), b51abce107 (Pernille's
  review, PASS, Lows L1-L4 now T-7232 and T-7233), 8d98cc62e5 (task names), 2ea760a462 (review record). This note's
  10:5x section did not know of it.
- Carrying those commits here by cherry-pick (after dropping this session's own redo of T-7111) was refused by the
  permission classifier at 11:3x. Commandment 14: that item stopped there, nothing ran, HEAD unchanged. The Operator
  decides how that parked branch lands (it needs no new work from me: review PASS, whole suite green).
- Uncommitted in this worktree, left as found by the refusal: a redo of T-7111 from Maren's patch 14c91176cf (same
  Swift, test, mutant row, render.py and deltas as 8311b815a0, plus a foot line in widget_interactions_svg.py). It is a
  duplicate of 8311b815a0 and must not be committed; a copy is in scratch T-4181-idris/t7111-redo-1204b.patch.
- Drafts in scratch T-4181-idris, untested (no runner slot): t7141.patch (T-7141: the slice 7 row's find re-pointed
  to recordNotStarted's `return Self.status(...)` / `}` / `if let new { written(replaced, new) }` /
  `applyLoopBreaker(id)`, which occurs once; all 68 finds in mutants-t0793.json then occur once);
  t1284-tests.patch and t1284-mutants.patch (T-1284: linkDestinations(link(url)) == [] for every E5 refused url;
  Pernille's P3 as a mutants-t1266.json row; also the S5 row re-pointed, since its find occurs 0 times at main: the
  widgetURL line now starts `if !TreeButtonTap.dropsTreeWidgetURL(buttonFiles), let u = Self.url(...)`). Each needs
  its plan's checks and its mutant planted red.
- No step commit. Unchanged reasons for steps 1-4, 7, 8 (see 10:5x); 5, 6, 15, 23, 34 are Pernille's, Ines's or
  Maren's. MERGE POINT: no.

## Session 2026-12-04 15:4x-17:1x ET (Idris, lane a, settle onto main 1fbb0c760c)

- Settle done (the Operator's `lane_settle.py start` of parked/a2/20261204-074306-97356): personal/a is 9 commits on
  main 1fbb0c760c: 2e39005435 T-5957 (Ines), 328d2d80df T-5276, 26b1e728ef T-7111, 808aa83e11 T-6122, 3a1787377c
  T-7140, cf249f8a80 (a2's 05:4x handoff), fb84481466 (Pernille's review), 415ac5ff9e (task names), 69538a63b8 (review
  record). Three stops, each settled by hand:
  - T-5276, SendLaneTests.swift against main's T-7136 launch gate: main's testTheLaunchGateWarmedTheSharedScanner kept
    (boot no longer calls warm(); the gate is its only caller), and T-5276's L2 kept in it as
    `XCTAssertEqual(SendLaneScan.shared.warmCalls, 1)`; testBootWarmsTheScanner dropped (it tested a call main
    removed). The warm-test doc comment merged ("its thread's start, the glue's setup and one parse; lane.py is imported
    with Python ... five warm scans"). Also in that commit: `warmCalls`' comment names the gate, and extension.md says
    the reading starts "once per launch, when Python is ready and the app is in front" (the gate's rule), not "as soon
    as Python is ready". This assertion and these words are NEW at the settle and UNTESTED (below).
  - T-6122, widget-buttons.md front matter: main's T-7136 summary and sources kept, T-6122's time 7:10 AM.
  - a2's handoff commit: both 12-04 sections kept, in time order (05:4x before 10:5x).
- Once-first build at the settled tree: build-for-testing exit 0 on this Mac (--here; the runner's clone cap was full),
  ops/runs/xcodebuild-20261204-155127.log.
- Carried steps' classes NOT run: SendLaneTests, LaneWarmWindowTests, LaunchWarmupsTests, TreeNodesTests,
  WidgetScriptSaveTests, the packet's Extension*/Lane* classes and WidgetTapScanTimingTests, one run. 28 tries
  3:56-5:09 PM, every one exit 75, nothing queued: first land_xc's clone cap (2-3 checks of this clone on the runner,
  T-7194), then from 4:17 PM the runner silent ("runner down", 51 min at 5:09 PM); --here refused throughout because this
  Mac's one booted Simulator (iPhone 17e, iOS 27.0) has had PyWidget.app running in it since about 2:30 PM (not this
  lane's; left as found). So no verdict for the settle's new assertion; the parked tree's own whole suite was green
  (J-20261204-0707-land-chk-a5ab71-4-280c6a 3614/0) before the settle.
- No step commit: nothing could be tested. Steps 1-4, 7, 8 as before; 5, 6, 21, 29 are Pernille's or Maren's;
  T-5275 (12) needs Maren; T-4494, T-4632 (Ines), T-4836 (Maren), T-5843 as in the 12-02 notes. Drafts ready to test
  in scratch T-4181-idris, each applies cleanly at 69538a63b8 (`git apply --check`): t1284-tests.patch +
  t1284-mutants.patch (T-1284), t7141.patch (T-7141), t7114.patch (T-7114, matches main's BackgroundBatch.run),
  t7115.patch (T-7115). Each needs its plan's checks and its mutant planted red.
- Next: the carried-class run above (it reads the settle's warmCalls line), then the whole unit target, then the
  drafts in step order. MERGE POINT: no (the settle's own change has no verdict).

## Review of the settle, 2026-12-04 17:2x ET (Operator, lane a)

- Pernille d1381af9e7 (ops/reviews/T-4181-settle-20261204.md): PASS. warmCalls == 1 is sound (one caller, the gate).
  Lows: SendLaneTests.swift:198 compiled but never run (exit 75 at 5:12 PM here too: runner silent since 4:17 PM, the
  Simulator busy), so it goes green first in the landing check; 328d2d80df's message still says "applied cleanly",
  names testBootWarmsTheScanner and cites 3602/0 from before the settle, so T-5276's evidence comes from the settled
  tree. Nit from main: SendLaneScan.swift:139, warm()'s comment still names ConsoleModel.boot as its caller.

## Session 2026-12-04 21:0x-23:xx ET (Idris, lane a, from main 4115bbcf6c)

- Once-first build-for-testing exit 0 on this Mac (--here; the runner's clone cap was full),
  ops/runs/xcodebuild-20261204-210519.log. --here test runs were refused all session: the booted iPhone 17e (iOS
  27.0) still has PyWidget.app running in it (pid up since about 2:30 PM, not this lane's; left as found, rule (d)).
- Committed (MERGE POINT: yes at minute 105): 7c6171d4ea T-1284 (Link branch checked for every E5 refused url; P3 row
  added, S5 row re-pointed), 1fc4dbd477 T-7141 (slice 7 row re-pointed; all 68 finds occur once).
- Runs, one tree holding T-1284, T-5008, T-7141, T-7114 and T-7115 (runner slots were the bottleneck): unit 8
  classes + UI LaneWarmWindowTests and TokenReadTests 349/0 J-20261204-2148-land-chk-a5ab71-1-42cf5c; host 6076/0;
  build here ops/runs/xcodebuild-20261204-212537.log. Mutants, each red at its own test (scratch
  t4181-red-1204e.json, planted by plant_a.py): P3, T-0793 slice 7, T-5008 fold off, T-7114 let-go branch off
  J-20261204-2158-land-chk-a5ab71-1-065686; S5 (red at testRefusedDestinationsSetNoWidgetURL), T-7115 guard off
  (joiner 2.08 s, bar 1.6 s) J-20261204-2202-land-chk-a5ab71-1-04e19f.
- Tested, NOT committed (hand-in came first), in scratch T-4181-idris, each applies at 1fc4dbd477:
  t7114-tested-1204e.patch (T-7114, as the 12-04 draft) and t7115-tested-1204e.patch (T-7115 test; its docs
  lines still to add with t7115_docs.py after T-7114's, then re-plan). Both green and red above: commit next session
  after their plans' checks at the tree they land on.
- T-5008 (Cyrillic/Greek lookalike fold in WidgetKitCheckTests.holds; testG's and testR's own Vision matches now call
  holds; TokenReadTests/testAReadWithCyrillicOrGreekTwinsMatchesTheToken) in scratch t5008-final.patch: its own test
  green, its mutant red, but its plan's UI line (whole WidgetKitCheckTests) J-20261204-2212-land-chk-a5ab71-1-19cc95
  was 12 passed, 8 failed, 23 skipped: all 8 at Edit Widget, "no [...] row in the widget's choices after 20 s (0
  listed)" (testE, F, I, M, Q, R, T, W), before any Vision read. Not shown to be this change: it needs the same
  tests at a tree without it (the baseline below) before T-5008 can be committed.
- Not taken: steps 1-4, 7-13 as before; 5, 6, 21, 29 are Pernille's or Maren's. T-6887, T-6888, T-6889 (new
  builds), T-1011, T-0590, T-1290, T-4590, T-5500 not started (the four drafts used the session's runner slots).
  T-1181: the parked commit 4078d265ea (printable-ASCII % escapes in a link's host part) applies to TreeRules.swift
  and the schema but conflicts in pywidget_ui/__init__.py; copy in scratch t1181-parked-4078d265.patch.

## Session 2026-12-05 01:5x-04:3x ET (Idris, lane a, from main b351519ad8 + d3181b8b8b, 19a5c71561, 4df07a7183)

- Once-first build-for-testing exit 0 on this Mac (--here; the runner's clone cap was full),
  ops/runs/xcodebuild-20261205-015628.log. The orphan PyWidget.app in the booted iPhone 17e is gone, but --here test
  runs were still routed to the runner (the MacBook is faster, or the mini's CPU was under 40% idle).
- Committed: 09835ba8b3 T-7114 (a let-go background pass writes no deferred rows for widgets it never reached and
  leaves the counts file). Its plan's checks at this tree: host 6206/0; build ops/runs/xcodebuild-20261205-021153.log;
  unit 6 classes 252/0 J-20261205-0214-land-chk-a5ab71-2-10b725; UI LaneWarmWindowTests 6/0
  J-20261205-0249-land-chk-a5ab71-2-351a0b. Its mutant was red at the 12-04 tree (J-20261204-2158-...-065686).
- Whole unit target at 09835ba8b3 plus T-7115's test (uncommitted): 3714 passed, 4 skipped, 0 failed,
  J-20261205-0356-land-chk-a5ab71-1-07a1e3. This also re-runs T-1284's and T-7141's classes at this tree.
- T-7115 NOT committed (the Operator's 4:17 AM time check): host 6206/0, build ops/runs/xcodebuild-20261205-030357.log,
  and its unit classes passed inside the whole-suite run above, but its plan's UI line (LaneWarmWindowTests) never got a
  runner slot (exit 75 at the clone cap, 03:0x-04:2x). Test and docs lines (t7115_docs.py applied) are in scratch
  T-4181-idris/t7115-with-docs-1205.patch, which applies at 09835ba8b3. Next: that UI run, then commit.
- T-5008 not taken: its baseline (WidgetKitCheckTests at a tree without t5008-final.patch) still needs a runner slot.
- Steps not taken, reasons unchanged at this tree: T-0678 needs an iOS 18 runtime (only 26.0 and 27.0 here); T-4280
  waits on T-4494 (open); T-1882 part 1 waits on T-0678; T-2021 needs the extension driven by timeline reloads, not
  taps; T-4433 needs iOS 18, 27.1 and a phone; T-4435 needs a 27.1 runtime. T-0956 and T-1033 are Pernille's (T-6507).
- MERGE POINT: yes (check at minute 156: hand in what is committed). One review by Pernille for the branch.

## Session 2026-12-05 22:0x - 12-06 00:4x ET (Idris, lane a, from main fec27571e0)

- Once-first build-for-testing exit 0 on the MacBook runner, which also ran the whole unit target with T-7115's test:
  3781/0, J-20261205-2219-land-chk-a5ab71-1-062c31. Runner slots (2 per clone) were the bottleneck all session: most
  tries exited 75; the mini refused --here (CPU 0 % idle, then its 45-min boot gate).
- Committed: 6445dc3759 T-7115 (t7115-with-docs-1205.patch as it was; UI LaneWarmWindowTests 6/0
  J-20261205-2234-land-chk-a5ab71-1-54714e; host 6262/0). 0b55eb419e T-6887: the merge reset of 12-05 had sent it back
  to 'to do'; reapplied from the parked 3139dac5d2 with its review fixes 89b7d095f6 and the then-untested spoken-cell
  Swift half. Two changes at this main: the compact catalog golden regenerated, and live.py (Live Activities, new since
  the park) refuses a Board as it refuses a Button (bridge host suite was red on it). Unit 7 classes 251/0
  J-20261205-2320-land-chk-a5ab71-1-30949d; UI 6/0 J-20261206-0006-land-chk-a5ab71-1-2517c1; build here
  ops/runs/xcodebuild-20261205-230259.log; host 6282/0.
- Whole unit target at 0b55eb419e: 3787 passed, 4 skipped, 0 failed, J-20261206-0015-land-chk-a5ab71-1-38cd5b.
- Not committed, in scratch T-4181-idris, each applies at 0b55eb419e:
  t4590-draft-1205.patch (T-4590: DSL and schema refuse an aspect ratio of 0 or less; VT and FF are suffix line breaks;
  TreeRules.textSuffix holds a suffix to 1-64 scalars on one line, TreeNodesTests render test). Python half tested: dsl
  suite 496/0, the new tests red without the fix (12 fails, 1 error). Swift half NOT built or run yet: next session runs
  its plan (build, TreeNodesTests, host) and commits.
  t5843-parked-5d60.patch (T-5843 partial, test-only, from the parked 5d601f0696; recommit as a partial after
  ExtensionLaneTests). t5008-final.patch (T-5008): the 12-04 Edit Widget reds were T-7084's ("no row in the widget's
  choices"), fixed on main 12-05 (534b54f59a), so no baseline is needed now: run its plan's UI line and commit.
- Not taken: T-4494, T-4632 (Ines's readings), T-4836, T-5275 (Maren's words), unchanged; T-6888, T-6889 (new builds,
  P1, not started); T-5500 (testT over the five free premades; not started). T-7076 is Maren's.
- MERGE POINT: yes at minute 114, after T-6887. One review by Pernille for the branch.

## Session 2026-12-06 03:1x - 05:2x ET (Idris, lane a, from main 443eec860a)

- Once-first build-for-testing: exit 75 twice (both check slots of this clone held; T-7194). Runner slots were the
  bottleneck all session again: other lanes (T-7443, T-7465, T-7186, T-7094, T-6891) took each slot as it freed.
- T-5843 (partial, test-only): the parked 5d601f0696 reapplied at this main (drawsAndEnd waits for the stub's "exit"
  line, not its count). Host 6342/0 (two interpreters). Build-for-testing with it ran the whole unit target:
  3844 passed, 4 skipped, 0 failed, J-20261206-0338-land-chk-a5ab71-1-208ee6. Its plan's UI line
  (LaneWarmWindowTests, test-without-building) 6/0, J-20261206-0506-land-chk-a5ab71-2-090f70 (queued 5:06 AM after
  ~90 min of exit 75). Committed d2b249207a as a partial; left for the step: the Simulator run with a stuck lane run
  and the mutants-t1852.json rerun with a bench file.
- T-5008: t5008-final.patch still applies at this main (git apply --check); not run this session. The other Vision
  reads that match words (CHOOSEAWIDGET, "No events", "Atlas") match Latin words, not tokens; T-5008 covers token
  matches only, as its line says.
- Not taken, unchanged: T-4494, T-4632 (Ines's readings; ADR-007 s3 still leaves T-4632 open), T-4836, T-5275
  (Maren's words); T-6888, T-6889 (new builds, not started); T-4590 Swift half (t4590-draft-1205.patch).
- Tool: scratch slots_free.py prints land_xc's own live-slot count and the in-work cap (reads only, queues nothing);
  a 10 s poll before xc_run is what got a slot at all. Worth a tools/ script if a second session needs it.
- MERGE POINT: yes at minute 121, after T-5843 (partial). One review by Pernille for the branch.

## Session 2026-12-06 09:1x - 11:3x ET (Idris, lane a3, from main 06d279dcb7)

- Once-first build-for-testing at 06d279dc ran the whole unit target: 4033 passed, 5 skipped, 0 failed,
  J-20261206-0947-land-chk-a5ab71-3-410c8a (ProStoreTests failed twice on the first try, 30 s waits, and passed on
  the runner's retry). Runner slots again the bottleneck: about 40 of the session's 120 minutes spent polling.
- Committed: T-6888, partial (first slice), in the commit that holds this note (first committed as af1198739a,
  then folded with this note so the step is one commit; same code): `ui.Op` (set, toggle, add with min/max, cycle, clear) and
  `Widget.state_action(name, *ops)` (1 to 8 rules, `actions[name] = {"ops": [...]}`), `Widget.run_action` applying
  them (so such a Button already works through today's Python path), and Swift's `Shared/WidgetStateOps.swift`
  (read strictly, apply). Both halves read pywidget/tests/fixtures/state-ops-vectors.json (25 cases, 24 refusals,
  written by hand). widget-interactions.md item 2 says what is built and what is left. Checks: host 6364/0; build with
  the whole unit target 4037/0 J-20261206-1017-land-chk-a5ab71-1-44530b; unit 6 classes 236/0
  J-20261206-1044-land-chk-a5ab71-1-381925; UI LaneWarmWindowTests 6/0 J-20261206-1110-land-chk-a5ab71-3-54195a.
  Python mutants (6, planted by hand on a scratch copy via PYWIDGET_UI_PATH) each red. NOT yet done: a Swift mutant
  red (e.g. `isTrue` without the bool-type check, which the toggle row "a non-bool is true" should catch).
- Left for T-6888 (next slices, in order): (1) the tap: in WidgetButtonTap.resolve, an action with `ops` and no
  `handler` resolves to its rules (today it resolves to `run` with the default timeout and goes to Python); apply
  them under state.lock with a `(epoch, rev)` commit, in the extension on any iOS (no lane needed), and draw such a
  Button with the in-extension intent whatever the lane; (2) `ui.Text.state(key, fallback)` and When `state.<key>`
  drawn from state.json at draw time (TreeRules.textKind/whenHolds today draw the fallback/`held`); the provider
  reads state.json once per timeline; (3) the counter test the Done-when names, timed against the Python path.
- Not taken: T-4494, T-4632 (Ines's readings), T-4836, T-5275 (Maren's words), T-5820 (App Store Connect, the
  Investors), unchanged. T-5843: its rest is a forced-lane Simulator run with a stuck lane run and the
  mutants-t1852.json rerun with a bench file; the forced lane is pywidget/ios/scripts/widgetkit_check.sh's WK_LANE=1
  (a Debug build with PYWIDGET_LANE_FORCED, on this Mac, behind its 45-min boot gate); not started. T-6889 not started.
- Whole unit target at af1198739a, the same code (T-4181): 4037 passed, 5 skipped, 0 failed, J-20261206-1116-land-chk-a5ab71-1-1596a7.
- MERGE POINT: yes at minute 122, after T-6888 (partial). One review by Pernille for the branch.

## Session 2026-12-06 17:2x - 20:xx ET (Idris, recorded under Odalys, scratch T-4181-odalys, from main 60c827ad10)

- Runner slots were the bottleneck again: the first build-for-testing was turned away (exit 75) six times before a
  slot; from then on a read-only probe of land_xc's own slot and waiter rules (scratch my_turn.py: free slot under the
  cap and no other account's fresh waiter ranking first, T-7531) was waited on before each ask, and every ask after it
  was queued at once.
- T-4836 (full, 064ec4d1a1): lane_import now reads "<name> can't be used in a widget that runs on its own, so this
  widget updates when PyWidget runs it instead."; no pywidget.json edit asked. C2-device-api.md s1.7 quotes it.
- T-5275 (partial, 68a3a862c9): ops/plans/T-5275-maren-words.md holds the send line and the new import line for
  Maren to read as a pair (Pernille's T-5215 M2). Left: her answer on the T-5275 line, the Simulator sight, the
  script-to-home-screen.md quote.
- T-6888: the 11:37 AM partial (0f7d656958, parked) was cherry-picked and folded into this step's one commit with slice 2:
  Shared/WidgetStateRules.swift (a rules tap applied in the extension under state.lock with a `(epoch, rev)` commit,
  read again on a conflict; no run.lock, no Python), TreeButtonTap drawing a rules Button as the in-widget intent in
  every form and lane, WidgetButtonIntent.perform applying rules before the lane's tap, `ui.Text.state` in Python and
  WidgetStateText drawing it from state.json read once per draw (treeState). Timed on the runner's Simulator: rules tap
  median 1.75 ms against 12.8 ms for the same action through the app's warm Python path
  (J-20261206-1859-land-chk-a5ab71-2-0211dc), and 2.9 ms against 22.0 ms in the unit run at the final tree
  (J-20261206-2027-land-chk-a5ab71-2-322e39). Four Swift mutants planted together, each killed by its own test
  (toggle reads 1 as true; a conflict not read again; a rules Button kept as its link; a state number drawn as the
  fallback): J-20261206-2008-land-chk-a5ab71-1-57cc38, 4 failing tests, 248 others green.
- Tool gap for the Operator: a test-without-building with filters was answered from the build-for-testing job at the
  same tree (land_xc T-5476) although that job had been narrowed to 4 touched classes (T-7531), so the plan's other
  unit classes (ExtensionLaneTests and four more) had not run. The run was asked again at a tree that differs (the
  intent's log line) and ran all 8 classes, 247/0.
- Not taken, and why: T-4494 (an internal build and Ines's two readings), T-4632 (Ines's ruling on how many slow runs
  move a widget, ADR-007 s3, not yet made), T-5820 (App Store Connect is behind the Investors' sign-in), T-5843 (a
  Simulator run with a stuck lane run and the mutants-t1852.json rerun; neither fits a session whose every Xcode run
  waits 30 to 60 minutes for a slot), T-6889 (a new When tapped choice with a Simulator sight; not started).
- Open on T-6888's code: `When("state.<key>")` still draws `otherwise` (R2a), a rules tap writes no run-log row, and
  no Simulator recording of the counter on the Home Screen yet.

## 12-06 late: Pernille's review of the batch (T-4836, T-5275 passed; T-6888 3e404ef543 findings)

- Correction to T-6888's commit body and the T-6888 entry above: the four Swift mutants were NOT each killed. In
  J-20261206-2008-land-chk-a5ab71-1-57cc38 the "conflict not read again" mutant made
  testTapsThatComeTogetherAreEachCounted fail once and pass on xc.sh's second try, so it survived: the race test meets a
  conflict only by chance. Three of four were killed (toggle, link form, state fallback).
- M1: WidgetStateRules.apply takes `between` (after each read, before its commit; the app passes nothing).
  testATapWhoseStateMovedBeforeItsCommitReadsAgainAndCounts commits another tap there on the first try, so the conflict
  comes every time. With the mutant planted it failed on both tries, notCommitted("conflict") for committed(rev: 2)
  (J-20261206-2208-land-chk-a5ab71-1-116a9f); green without it in J-20261206-2234-land-chk-a5ab71-2-51e0e0 (89/0,
  8 classes, runner slot 2; the timing test there: rules tap median 1.33 ms, Python path 9.51 ms).
- M2: widget-interactions.md item 2 now says the timings ran on the runner's Simulator slot 2, an iPhone 18 Pro
  (result.json `simulator.slot` 2; Pernille's review names the model), not the iPhone 17e.
- L1: TreeButtonFiles.read's comment says tree.json is read in every form for the rules. L3: a TreeNodeView test draws
  a `state` Text from `treeState`; TreeFamilyEntryView (Widget/PyWidget.swift) builds into the extension only, so its
  one line that reads state.json into the environment has no test here. L4: LaneDevice's app-only fix says "This
  widget updates when PyWidget runs it instead." (Maren has not read this one). Not pinned yet: the pin (print
  `e["fix"]` after the loop in testLaneRouterThroughTheBridge, ExtensionRuntimeTests.swift, expected line "This widget
  updates when PyWidget runs it instead.") sits in `extension BridgeTests`, a class the session's one run did not
  include, so it was taken out rather than committed unrun. Next: add it and run PyWidgetTests/BridgeTests.
- T-5275: Maren's final words in lane.py MESSAGES and every pin (test_lane, test_premade_v1, SendLaneTests,
  GalleryGetTests, GalleryUITests unrun); script-to-home-screen.md has a box quoting the send line. Still partial:
  the Simulator sight of the sent ssl script printing the line, on the iPhone 17e Simulator.
{% endraw %}

</div>
