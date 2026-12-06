---
layout: "default"
title: "T-4182 handoff (lane a3, 2026-12-04 afternoon, Idris; lane a2 evening section added)"
section: "documents"
description: "Rewritten at the end of the 4:05 PM ET session (branch personal/a3 from main f34d573d32). Packet: T-1766 (Pernille&#x27;s, in this worktree), T-3291, T-2232, T-5855, T-6458. No step of mine got a commit: each one left needs\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4182-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 45 · Sat Dec 5</span><span><code>ops/plans/T-4182-handoff.md</code></span></div><h1>T-4182 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3, 2026-12-04 afternoon, Idris; lane a2 evening section added)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Rewritten at the end of the 4:05 PM ET session (branch personal/a3 from main f34d573d32). Packet: T-1766
(Pernille's, in this worktree), T-3291, T-2232, T-5855, T-6458. No step of mine got a commit: each one left needs a
person's answer, or is already on main. Nothing of mine is on the branch but this note and one queued question.

## Done since the 12-03 note (on main, nothing to replay)

- T-5482 (ticked), T-6459 and T-6667 (ticked).
- T-5851 is on main (f050a6e955) but not ticked: `python3 tools/feature_session.py landed T-4182` gives its tick.
  Not run here (no step ticks of a worker's own).
- **T-6458: nothing to build.** 52bbf1a125 (T-6692, on main) does it: WidgetActivityView.goToTarget sends Go to Line
  through WidgetTapRouting.lineFile, so a row naming helpers.py never lands on a line of trip.py; red first in
  WidgetActivityModelTests.testARunsLineOpensInTheFileItNames (J-20261201-1538-...-025736); screens.md's
  WidgetActivityView box says where Go to Line lands. The line names ActivityListTests; the check lives in the app's
  goToTarget, not in ActivityList.goTo, so the test is where the code is. Ines: tick it on 52bbf1a125, or say the
  test should move.
- **T-5855 L1 and L3:** on main as 35fc3067ba (liftShowsButton, the in-flight guard, <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>.done only while the list
  does not hold the widget; WidgetActivityLiftTests).

## Open, waiting on people (no commit until they answer)

1. **T-3291, Ines and Maren.** The badge itself is on main (WidgetBadge.of, TreeProvider in Widget/PyWidget.swift,
   causes, slot Link, norun card). Left: (a) Ines, <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span>, event 2026-11-26 13:25: s11 row 6 (`expired` with
   `failing_since` keeps the badge) against ADR-007 2026-10-26 2:40 AM item 1. If s11 wins: WidgetBadge.of's
   `.expired` case already maps to script/norun, so the flip is WidgetStatus.showsBadge plus the tests pinning it
   (WidgetBadgeTests, WidgetStatusTests). (b) Maren, event 11-27 04:47: the dark ring (dark small 2.97, large 2.91,
   under 3:1; cdd665197b measures it). (c) Maren, event 11-26 17:55: s11's stale "At HEAD the no-tree case..."
   sentence. No answer in log/events.jsonl or log/decisions.md through 12-04 4 PM.
2. **T-2232, Ines** (event 2026-11-26 1:25 PM): does the app row's `peak_mb` become ADR-007 s3 item 5's figure (peak
   above the app's footprint at the run's start, which s3 item 1 names for lane rows), or stay the lifetime peak?
   New since: Ines's 12-02 T-5957 ruling added `widgets/<id>/app-peak` (AppMargin.figure, exactly that delta) and,
   in passing, describes `peak_mb` as "the whole process's lifetime peak with the app's UI in it". So option A is now
   one line in WidgetWriter (peak_mb from AppMargin.figure in MiB) plus a dated ADR line; but it would make her
   ruling's sentence describe the past, which is why I did not choose it alone. Draft for A: 323de1a27b
   (refs/archive/<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a2/20261129-200430-80399), its formula now duplicated by AppMargin.figure.
3. **T-5855 L2, L4, Maren:** lift.no's words (ActivityList.liftRefused, "...Try again in a moment.", a retry that
   cannot work when .lane-demoted.json is unreadable) and lift.go's sentence case, both spec.md 12.12. Asked this
   session (queued event in ops/lane-outbox/, it reaches the log when this branch lands); no earlier question to her
   was on record. **L5 is buildable now** (12.4.3's same card on the row that moved it, frame 18) and needs no one;
   not built here because the step as a whole waits on Maren. If the Operator wants it, split it into its own line or
   take it as a partial slice.

## Lane a2, 2026-12-04 evening (Idris): the Operator's steps were T-5797's

The Operator handed this session T-5829, T-6330, T-7015 and T-7042 under T-4182, but `feature_session.py plan T-4182`
says none is a step of T-4182: all four are T-5797's (`packet T-5797` lists them; T-4182's own packet held only
T-5662, part of T-5797 too). Worked under `plan T-5797 <step>` and `check T-5797`.

- **T-5829, T-6330 (measured rates), T-7015:** no commit. Each waits on iPhone numbers: request #444 (film Test:
  Animation on build 12, deadline 2026-12-08) has no answer in log/events.jsonl through 12-04 6:30 PM.
- **T-7042 slice 1 (frame numbers): built, UNTESTED in Xcode, not committed.** Patch and its two new files in scratch
  `T-4182-idris/20261204-1845-T-7042-slice1.patch` and `20261204-1845-T-7042-new/` (git apply the patch, copy
  FrameNumberRow.swift to Shared/Animation/ and FrameNumberRowTests.swift to Tests/, xcodegen). What it is:
  `ui.Animation(..., numbered=True)` lays each drawn frame's number over it as nine binary cells, white 1 and black 0
  in a grey border (FrameNumberRow), the schema and ui.validate hold `numbered` to true, Test: Animation's loops use
  it, API.md, and testflight-test-widgets.md s5 says how to film it. Checked: Python tests red first (old sources: 2
  errors in dsl/test_animation, 1 failure in widgets/test_testflight_animation), then green; host_keep 6066/0 on two
  interpreters; build-for-testing exit 0 (ops/runs/xcodebuild-20261204-181521.log, not committed). **Not run:**
  FrameNumberRowGeometryTests and FrameNumberRowRenderTests (runner full, then the run was refused, see Run notes).
  Next session: apply, run those two classes, then the unit target, commit. Left after it: (2) the Load setting for
  Large, (3) the extension's footprint peak in the line, (4) tools/anim_read.py and its fixture test; then the next
  TestFlight build carries it.
- **T-5662:** in T-4182's packet but not in the Operator's list; not looked at past its board line (it needs the
  Investor's recording too).

## Run notes

- 12-04 4:1x PM: the opening build-for-testing went exit 75 three times ("3 pre-merge checks of this clone already
  have a job on the MacBook runner, at most 2 at once", T-7194). Nothing ran; no app code changed this session.
- Before building, check main first (`git log --grep=T-NNNN main`, `grep` for the symbol): T-5855's partial and
  T-6458's fix were already there.
- 12-04 evening: the runner said "3 pre-merge checks of this clone already have a job" on every try (6:10 PM to 6:40 PM),
  and a PyWidget app left running in the Mac mini's iPhone 17e Simulator (4 h+, no xcodebuild attached) kept --here
  from testing (a build needs no Simulator, so build-for-testing went through --here). A command that chained a wait
  loop to the unit-test run was refused by the auto-mode classifier (Undermining Oversight); per Commandment 14 the
  run stopped there. Run each xc_run.sh alone, as the Operator's brief says.

## Lane a3, 2026-12-04 night (Idris): T-5855 L5 built, red seen, green NOT seen

- Rechecked: still no answer from Ines (T-3291, T-2232) or Maren (T-5855 L2/L4) in log/events.jsonl or decisions.md.
- **L5 (12.4.3, frame 18): the lift card on the row that moved the widget.** `ActivityList.movedIt` (an extension-lane
  row with `lane_outcome` `demoted` and `reason` marker, refused or report; a tap refused while already moved,
  `reason` demoted, is not a mover), `ActivityList.mover` (the newest such row), `WidgetActivityModel.lift(on:)` (the
  list's own card, on that row only), and RunDetailView takes the model and draws LiftCardView under the header, so one
  say-so serves both cards. Four new tests in WidgetActivityLiftTests.
- **Red:** on stubs, runner J-20261204-2128-land-chk-a5ab71-2-53e1f0: the 3 card tests failed, 3662 others passed
  (the off-list test passes on a nil stub by design). **Build with the real code:** --here exit 0
  (ops/runs/xcodebuild-20261204-215055.log). **Not run:** the plan's unit classes: runner full ("2 pre-merge checks
  ... already have a job") and the Mac mini busy (an app in its Simulator). Not committed (untested).
- Kept: uncommitted in this worktree, patch `/private/tmp/company-scratch/T-4182-idris/20261204-2200-T-5855-L5.patch`,
  and ref `refs/archive/parked/a3/20261204-2200-T-5855-L5` (a stash-create commit; take only the 3 pywidget files).
- Next: `python3 tools/feature_session.py plan T-4182 T-5855`, run its step 3 (unit) and 4 (UI), then commit as a
  partial slice (L5; L2/L4 wait on Maren), Pernille reviews.
- 12-04 9:56 PM-22:41: plan step 1 (host 6076/0) green; step 2 build-for-testing tried 10 times on the runner, "2 pre-merge checks ... already have a job" every time (T-7194), so steps 3-4 and the whole unit target never ran. The three files are back at HEAD; L5 is in the patch and the ref above.

## Lane a, 2026-12-05 morning (Idris): T-5855 L5 committed (partial slice)

- Still no answer from Maren (L2/L4), Ines (T-3291, T-2232) in log/events.jsonl through 12-05 10:10 AM.
- **7b8a808ede T-5855 L5**, the patch from the 12-04 night section, unchanged. Checks: host 6234/0 (two
  interpreters), build-for-testing exit 0 (ops/runs/xcodebuild-20261205-101930.log), unit classes
  J-20261205-1027-land-chk-a5ab71-1-12c077 306/0, 1 skipped (the 4 new tests passed), RunLogUITests
  J-20261205-1111-land-chk-a5ab71-1-24055e: 2 passed, 1 failed.
- **The UI red is already on main**, not this step's: testRunLogsAndActivityNameTheWidgetAndALostFileFails fails at
  RunLogUITests.swift:276 ("the widget's run log is not listed") in Settings > Widget run logs, before Activity;
  J-20261205-0340-xc-test at main 69eb405180 fails the same way. The runner's run-log list is ~5800 pt tall and the
  entry is off-screen in a lazy List. Event queued (ops/lane-outbox). Needs its own line.
- **T-6458:** confirmed on main again (52bbf1a125, WidgetActivityModelTests:150); nothing to build.
- Next: Pernille reviews 7b8a808ede; L2/L4 when Maren answers.
- 12-05 noon: Pernille's review asked for one fix: a run's card only on the move the list holds now (a size move
  or a stuck marker writes no row). Idris did it in 4a91f4b41c: red J-20261205-1141-land-chk-a5ab71-3-04a902, the
  class 12/0 J-20261205-1146-land-chk-a5ab71-2-16c039, the whole unit target 3756/0, 4 skipped,
  J-20261205-1153-land-chk-a5ab71-2-583adb. Pernille approved the whole change on her second read.
- **Open, a known limit (Pernille: acceptable for this slice):** any widget's demotion rewrites the shared list, so
  this widget's row card hides after another widget is moved. It never shows a wrong card, and the list's card has
  the same limit (LaneDemotions.proves). The fix is a per-widget demotion time; it needs its own line.

## Lane a, 2026-12-05 afternoon (Idris): T-6458 rechecked, done on main, no app commit

- Main at 08b5b633dc (in this branch). `ActivityList.goTo` (ActivityList.swift:162) still returns the row's line
  without reading `row.file`, but it jumps nowhere: its one caller in the app is `RunDetailView.goToTarget`
  (WidgetActivityView.swift:648), which sends the line through `WidgetTapRouting.lineFile` (:649), so a row naming
  helpers.py opens helpers.py at its line, and a file the folder does not hold opens trip.py with no line.
- Test: WidgetActivityModelTests.testARunsLineOpensInTheFileItNames (:150), red first at 52bbf1a125
  (J-20261201-1538-...-025736). Docs: screens.md's Activity paragraph says where Go to Line lands (T-6692, T-6459).
- Only the Done-when's test location differs (WidgetActivityModelTests, not ActivityListTests: ActivityList cannot
  see the project folder). Ines: tick T-6458 on 52bbf1a125, or say the test should move.

## Lane a2, 2026-12-05 evening (Idris): no step buildable, no app code changed

- Packet from main 0124c6365b: T-5855, T-6458, T-5662, T-5829, T-6330. Rechecked log/events.jsonl, decisions.md,
  rulings.md, spec.md (no change since 12-04) and #444 (open, 0 comments) at 8:30 PM ET.
- **T-5855 L2/L4:** Maren has not answered the 12-04 4:12 PM question (spec.md 12.12, lift.no / lift.go). L1, L3, L5
  and its review fix are on main (35fc3067ba, 32734d6d09, aff905c398).
- **T-6458:** on main (52bbf1a125); Ines ticks it or says the test should move.
- **T-5662:** built on main (7d2ee86f04, 8c6ce5fe65 for T-4578's shapes). Left: Maren's words for the fixed line
  and the settings Page's title, and the Investor's iPhone recording on #325.
- **T-5829:** back end, docs and Pro gate on main. Left: the frame/pixel <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> from an iPhone memory figure, the
  two-minute iPhone loop and the free account's Pro card on a phone (T-7015, #444).
- **T-6330:** 5/30/60 setting on main (3c95b0b3a9). Left: the measured rates; the Simulator part of the limits page
  is finished (12-03), the iPhone part waits on #444 (deadline 12-08).
- No Xcode run: nothing built, so the opening build-for-testing and the unit target were not spent.

## Lane a3, 2026-12-05 night (Idris): T-6740's seen run, not run (exit 75 three times)

- Nothing in the UI test or the app changed: the walk is on main (cbe23fe53b, buttons by label), so this was the run
  with shots only. xcodegen, then build-for-testing exit 0 via --here (ops/runs/xcodebuild-20261205-211328.log; the
  runner refused it first: "2 pre-merge checks of this clone already have a job", T-7194).
- `-only-testing:PyWidgetUITests/BuilderFilesUITests/testABuilderFileIsMarkedItsFirstEditAsksAndUndoPutsItBack
  test-without-building` with --here, at 21:2x and again 4 min later: exit 75 both times. The Mac mini had booted a
  Simulator 4 and 8 min before (one boot per 45 min, T-5972), so it went to the runner, which was full (T-7194).
  Nothing ran; no shots; the Cancel fix (opens += 1 in cancelBuilderEdit) is still unseen.
- Next: the same command alone once the mini's 45 min has passed or the runner has room; the shots come out of the
  .xcresult (keepAlways attachments t6694-1..8-<light\|dark>) into documents/app/t6740/, then builder-files.md's
  status line and Tests section.

## Lane a3, 2026-12-05 9:40 PM (Idris): T-6740's walk passed on the runner; no shots yet

- xcodegen, then build-for-testing: the runner refused it ("2 pre-merge checks of this clone already have a job",
  T-7194), so --here, exit 0 (ops/runs/xcodebuild-20261205-212419.log).
- The one test, `-only-testing:PyWidgetUITests/BuilderFilesUITests/testABuilderFileIsMarkedItsFirstEditAsksAndUndoPutsItBack
  test-without-building`, --here: the mini had booted a Simulator 12 min before (T-5972), so it ran on the MacBook as
  J-20261205-2125-land-chk-a5ab71-1-0584b5 at 320a3c46: **passed, 1 executed, 0 failures, 344 s** (log in the main
  checkout's ops/runs/macbook-jobs/J-20261205-2125-land-chk-a5ab71-1-0584b5/). The walk, Cancel included (the
  opens += 1 fix in cancelBuilderEdit), now has a green run; all 18 shots were added (t6694-1..8, 5b, light and dark).
- The shots did not come back: the runner exports attachments only for a run that did not pass (runner.py
  export_failures, T-6473); the .xcresult stayed on the MacBook. No app or test code changed; nothing else committed.
- A background wait until the mini's 45 min gate opened (about 9:58 PM) was refused by the classifier (Commandment 14:
  stopped, not reworded).
- Next: the same test-without-building with --here after the gate has passed (build-for-testing first if HEAD moved),
  so the .xcresult is on this Mac; its keepAlways attachments into documents/app/t6740/, then builder-files.md's status
  line and Tests section, citing this pass and the --here one. Or a runner option to send a passing job's attachments.

## Lane a3, 2026-12-05 9:45 PM (Idris): T-6740's --here run, not run (exit 75 twice); doc draft kept in scratch

- xcodegen, then build-for-testing --here at ebe47586: exit 0 (ops/runs/xcodebuild-20261205-213623.log).
- The one test (`-only-testing:PyWidgetUITests/BuilderFilesUITests/testABuilderFileIsMarkedItsFirstEditAsksAndUndoPutsItBack
  test-without-building`) --here at 9:37 PM and 21:38: exit 75 both times. The Mac mini had booted a Simulator 24 and
  26 min before (one boot per 45 min, T-5972; the gate opens about 9:58 PM), and the runner refused it ("2 pre-merge
  checks of this clone already have a job", T-7194). Nothing ran, no shots. No wait loop (refused twice before).
- Ready for the next try, outside the worktree in /Volumes/SANDISK SSD/company-scratch/T-4182-idris/:
  `T-6740-builder-files.patch` (status line, a "Seen on the Simulator" section with the 18 shots as
  t6740/t6694-<step>-<light\|dark>.png, the Tests line; placeholders XCLOG_HERE and XXTIME to fill) and `shots.py`
  (manifest.json of `xcrun xcresulttool export attachments` to documents/app/t6740/ at 585x1266, as t6819's). The
  four Builder unit suites passed in J-20261205-2111-land-chk-a5ab71-2-001a4b (56/0, at 0a2579e2), cited in the draft.
  The xcresult of a --here run is under ~/Library/Developer/Xcode/CompanyDerivedData/ios-257d283b/Logs/Test/.
- Next: after 9:58 PM, the same test-without-building --here alone; then export, shots.py, check each shot by eye,
  `git apply` the patch, fill the placeholders, plan, one commit "T-6740 Idris: ..." with Plain/Evidence/ws.

## Lane a3, 2026-12-05 9:45 PM (Idris), second session: T-6740's --here run, not run (gate still shut at 9:44 PM)

- Nothing in pywidget/ changed since ebe47586 (git diff is empty), so no new build-for-testing; xcodegen run again
  (9:43 PM). The patch applies (`git apply --check` ok) and shots.py compiles; both still in
  /Volumes/SANDISK SSD/company-scratch/T-4182-idris/.
- The one test --here at 21:44: exit 75. xc.sh says the mini booted a Simulator 31 min before, so its gate (T-5972, 45
  min) opens at about 9:57 PM; the runner also had its 2 pre-merge jobs (T-7194). Nothing ran, no shots. No wait loop.
- Next: the same one test-without-building --here (destination "platform=iOS Simulator,name=iPhone 17e") alone, after
  9:57 PM and with the runner free of this clone's 2 jobs; then as in the section above (export, shots.py, eye check,
  git apply, fill XCLOG_HERE/XXTIME, plan, one commit).
{% endraw %}

</div>
