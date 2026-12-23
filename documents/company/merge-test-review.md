---
layout: "default"
title: "Which tests a merge needs (T-12093)"
section: "documents"
description: "The claim that no test should be dropped does not hold for the time inside a merge. Deleting tests gains almost nothing, though. Moving the slow ones out of the merge gains a lot: most of the time sits in a few slow\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/merge-test-review.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 62 · Tue Dec 22</span><span><code>ops/plans/merge-test-review.md</code></span></div><h1>Which tests a merge needs (T-12093)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 12-22, 8:31 PM ET. For Jeremy, the Operator and the builder of the quick check (T-12106).
**(m)** is measured from the records, **(e)** is an estimate. No test was run and nothing outside this folder was changed. The 133 red runs, one by one, are in reds.md. The place of every single unit test is in quick_check_tests.tsv.

## 1. The answer

**The claim that no test should be dropped does not hold for the time inside a merge.** Deleting tests gains almost nothing, though. Moving the slow ones out of the merge gains a lot: most of the time sits in a few slow tests, and almost none of the real faults were found by them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The answer, scrolls sideways" style="--tw:1430px" markdown="1">

| Place | App unit tests | Python suites | Company tool suites | Screen tests |
|---|---|---|---|---|
| **Before the merge** | The app's build with its build steps, and 5,383 quick tests: 185 s (m) | 18 of 25 suites, without the slow and server files named in section 5 | The eight guards, unchanged, and the suites of tools the change touches | None by the merge itself, as today. The ones a change owes still run first, by its author |
| **On main afterwards** | 397 slow tests: 879 s (m) | test_premade_builder.py, dsl's test of itself, the web-server tests, relay, runner, installer, systls, state_commit, escape | All, once a day, when their standing reds are mended | Once a day, not in every run on main: a full pass takes more than 7 hours of Simulator time (m) |
| **Goes** | 2 tests: 22 s (m) | spikes, if nobody uses the trial code it tests | h184_rep_test.py: a study for an old idea about counting exercise, red on 21 of 21 nights. Ten other always-red suites: mend, or delete if their tool is finished with | None that I can support yet |

</div>


**What it would have let through since December 1: none of the 14 real faults** that stopped a merge (section 3). All 14 were found by something that stays before the merge: 2 by the app's build, 3 by quick tests that only read the source, 1 by quick Gallery tests, 7 by Python suites and 1 by a guard. One of them needs a rule: test_premade_builder.py runs before the merge when the compiler or a premade changes (T-9840). The smaller cut lets none through either.
This is a look back, not a forecast: I chose what stays knowing these faults. Expect some new fault to reach main.

**What it gains, for one turn of testing** (minutes; median, with the mean in brackets):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. The answer, scrolls sideways" style="--tw:1059px" markdown="1">

| Cut | Saved, today's setup (32 merges since 12-21 6 AM) | The checks then take | Saved, all 207 merges since 12-08 |
|---|---|---|---|
| Biggest cut | 10.7 (13.5) | 13.3 (12.5) | 8.2 (12.5) |
| Biggest cut, low end | 7.7 (10.6) | 13.5 (15.4) | 7.2 (10.6) |
| Biggest cut, tool suites beside the app checks and not before them | 15.5 (16.3) | 11.3 (9.7) | 9.1 (14.0) |
| Smaller cut | 9.4 (11.8) | 14.4 (14.2) | 7.0 (11.2) |
| Only the Python side of the biggest cut | 4.5 (9.4) | 17.6 (16.6) | 0.0 (5.6) |
| Only the unit side of the biggest cut | 0.0 (2.5) | 21.9 (23.5) | 2.0 (5.7) |
| No app test at all, only the app's build | 13.9 (16.4) | 10.2 (9.6) | 11.5 (15.5) |

</div>


The checks took 24.3 (26.0) minutes in today's setup and 20.2 (24.6) since 12-08 (m). The savings take each real merge and shorten its checks to the estimated times in section 2 (e).

- **Biggest cut the evidence supports:** the three places above. It saves about 10.7 minutes of each turn (13.5 on average). The low end, 7.7 (10.6), is for merges where a slow Python file must run and gets no faster: 7 of the 32, and 57 of the 207. Nobody has yet timed test_premade_builder.py on the MacBook; if it takes under 11 minutes there, it adds nothing.
- **Smaller cut beside it:** only the 100 slowest unit tests leave (621 of 1,086 s, m), still in two halves; widgets, bridge and stdlib move to the MacBook, but for their server files; nothing else leaves. It saves about 9.4 minutes (11.8 on average).
- **The most any cut could gain** is 13.9 minutes (16.4): that is no app test at all, only the build. So the biggest cut takes most of what there is. After it, **the build is about 60% of the check**, and the next minutes are there, not in the tests.
- **Cutting one side alone gains little.** The two app checks run side by side, so the slower one sets the length.
- **One step further, if the check must be under 10 minutes:** leave only the 4,493 tests that take 0.05 s or less (32 s together, m), plus the source-reading tests by name. That saves about 2.5 minutes more (e) and moves about 890 more tests. The record would allow it. I would not start there.

## 2. What the tests are, and how long they take


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. What the tests are, and how long they take, scrolls sideways" style="--tw:1145px" markdown="1">

| Group | What it is | When it runs: median (slowest tenth) | What it adds to a merge |
|---|---|---|---|
| Guards and tool suites | The eight guard suites, and the suites of any company tool the change touches | 2.4 min (14) when any ran, in 156 merges since 12-08; in the rest an earlier pass still stood (m) | All of it: it runs first, alone |
| Python tests (app-host) | 25 suites, about 4,900 tests: widgets, the Builder's compiler, the bridge, privacy and more | 10 min (33) (m) | Only what goes past the unit tests. It was the longer one in 70 of 207 merges since 12-08, and in 19 of the last 32 (m) |
| App unit tests | 5,782 tests in 450 classes, in two halves on the MacBook | 18 min (24) (m) | The rest |
| Screen tests | 465 tests in 136 files that drive the app on a Simulator | Not in a merge: since 12-01 merges ran only the three checks above and the review (m) | Nothing directly. Runs of chosen classes, mostly these, took 47% of the MacBook's test time since 12-01 (m), and merges wait for the same places |
| Nightly tool run | 668 suite files | 5.4 hours of suites; cut at 2.5 hours on 7 of 21 nights (m) | Nothing |

</div>


**Inside the unit check (m, today's logs).** One half takes about 1,025 s: 80 s of set-up, 420 to 440 s building the app, 530 to 570 s of tests. Both halves build the same app at the same time.
The tests are very uneven: the 100 slowest of 5,782 take 57% of the time and the 400 slowest take 83%. The 4,493 quickest take 32 s together. Deleting old quick tests would gain nothing.
After the biggest cut, one job of about 11 minutes does it (e: 52 to 80 s set-up, 361 to 442 s build, 185 s tests, 11 s after). That is one MacBook place for 11 minutes, where today a merge takes two for 17. The 185 s may grow a little, as some quick tests use what a slow one before them has loaded.

**Inside the Python check (m).** On the MacBook, 19 suites take 415 s. Six stay on the busy Mac mini because some of their files start a small web server or need a system tool the MacBook's sandbox denies: that is where the time goes (section 5).
**If all but those files ran on the MacBook**, the whole check would take about 7 to 8 minutes there and 1 to 2 to be picked up (e). With the cut, it is about 3 plus the same pick-up (e).

**Why the widgets suite is so long.** One file, test_premade_builder.py, builds every premade in the Builder's compiler and compares it with its Python, square by square: 2,116 s alone on 12-20, of which Dot 631, Checkers 335, Dice 211, Clocks 162 (m, on a loaded Mac mini).
**Did a red or a wait come from the limit?** Reds, yes: 29 of the 62 Python reds were a time limit or the machine, not a failed test, and cost 34.8 of the 48.7 hours (m). 16 of them, 21 hours, came around two repairs of 12-20 (one version of Python, widgets in 8 parts), so they are not a future saving; but T-12019's check went red the same way this evening, after 3,741 s (the coordinator's measurement). Waits, no: no wait is recorded for a Python limit, but those long runs held the turn while others stood in line.
Since 12-19 the first run stopped at 600 s for widgets 54 times, dsl 34, bridge 6, builder 3 (m, all copies). Odalys's 50, 34, 6 and 3 are right for when she counted.

## 3. What the tests caught since December 1

133 red runs at a test check in app merges, 73.7 hours of check time (m; the class of each is my reading, with its proof in reds.md):


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 3. What the tests caught since December 1, scrolls sideways" data-n="2 3 4 5" style="--tw:556px" markdown="1">

| What the red was | Unit tests | Python | Tool suites | All |
|---|---|---|---|---|
| A real fault, in the change or from two changes together | 13 | 18 | 1 | **32** |
| Main was already broken, the change innocent | 13 | 3 | 0 | 16 |
| The test's own list, count or wording was out of date | 22 | 10 | 0 | 32 |
| Fails now and then | 15 | 2 | 0 | 17 |
| A time limit or the machine | 5 | 29 | 0 | 34 |
| Not known, no log kept | 0 | 0 | 2 | 2 |

</div>


**So one red in four was a real fault.** The 32 come from 14 causes:


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 3. What the tests caught since December 1, scrolls sideways" style="--tw:944px" markdown="1">

| Fault | Found by | Stays before the merge? |
|---|---|---|
| T-5086 licence list (12-01, 3 runs) | the app's build step, no test | Yes |
| T-6651 a new test did not compile (12-05) | the build | Yes |
| T-4477 and T-7989 a preview went round its key (12-02, 12-10) | testNoPreviewPathBypassesTheKey, 0.4 s, reads source | Yes |
| Order of the measuring code (T-5797, T-8775, T-7874, T-8658, T-9119; 6 runs) | LaneRestBenchTests, 0.7 s, reads source | Yes, by name |
| T-9863 Gallery's <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> (12-16) | 12 Gallery tests | Yes: 4 of the 12 are quick and stay |
| T-7538 privacy (12-06) | root and privacy | Yes |
| T-7550 corner block (12-07) | widgets, test_premade_refresh.py | Yes |
| T-7877 privacy (12-09, 4 runs) | privacy and stdlib | Yes |
| T-7932 and T-8262 a widget's own slow import (12-10, 12-13) | bridge, test_lane_lazy.py | Yes |
| T-9840 joined with Claims (12-16, 6 runs) | widgets, test_premade_builder.py | Yes, because T-9840 changes the compiler |
| T-10101 privacy and Edit with AI's page (12-21) | privacy and dsl | Yes |
| T-10508 a web call outside the guard (12-22) | the terms guard's suite | Yes, a guard |

</div>


T-4477, T-7989, T-7932 and T-8262 count as four causes, so the table holds 14.

**Limits of this evidence.** It is three weeks. It counts what stopped a merge, not what the workers' own runs found earlier with the same slow tests. I could not class those 682 runs in the time. So the cut is safe only while authors go on running the classes they touch before they hand in.

**What a fault on main costs.** Five reached main in these weeks (m, how long main stayed broken). Three got there because checks are already picked by file: T-5086's licence list (26 minutes), T-5795's cut-off Clocks (9.5 hours, 10 merges stopped) and T-10720's stored design (about 5 hours, 2 merges). The others were Word duel's design and Day phases, which only fails at night (about 2 hours). With a full run on main and a machine that takes changes back, the first four would have been found within about one run (e).

## 4. The claim, and whether it holds

- **#503, 12-21 11:02 PM ET:** "What we won't do: drop tests, or merge without testing changes together. That would be faster for a day and cost more in broken builds." No figures were given for it.
- Milder forms: "no test run is skipped" (#41, 11-10), "no check is skipped to get there" (#325, 11-18), "No test is ever dropped" (ops/plans/T-7796-halves.md, about splitting the run in two).

**It is half right.** Right: deleting tests gains almost nothing, since the thousands of quick ones cost seconds. Wrong: keeping every test *inside the merge* was never shown to be worth its time, and the record above says it is not.

## 5. Python suites, slowest first

"Red twice" counts runs since 12-01 in all copies, the workers' too, where a test failed on both tries (copies in brackets).


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 5. Python suites, slowest first, scrolls sideways" style="--tw:1173px" markdown="1">

| Suite | Tests | MacBook, s | Mac mini, s | Red twice | What it caught in a merge | Verdict |
|---|---|---|---|---|---|---|
| widgets | 1,429 | not run there | 839 (8 parts) | 100 (34) | T-7550's corner block; T-9840 joined with Claims (6 runs) | **Before, on the MacBook, except three files.** test_premade_builder.py (2,116 s alone on the loaded Mac mini; Dot 631, Checkers 335, Dice 211): before only when pywidget_builder, pywidget_ui or a premade changes (64 of the last 227 merges), else main. The two web files: main |
| dsl | 611 | 364 | 416 | 73 (24) | T-10101 (Edit with AI's page) | **Before, without its test of itself.** test_checks.py runs the whole suite again on 15 altered copies and test_g_rows.py does the same for its own file: main, and before only when pywidget_ui or these tests change (23 of 227) |
| bridge | 698 | not run there | 168 | 117 (31) | T-7932 and T-8262 (a widget's own slow import, test_lane_lazy.py) | **Before, on the MacBook,** except the few tests that open a socket: main |
| builder | 1339 | 99 | 125 | 133 (41) | nothing in a merge | **Before.** The suite workers' runs turn red most, and 99 s on the MacBook. One test_compiler test takes about half of it (Odalys's figure, 147 of 270 s; not checked): main |
| stdlib | not counted | not run there | 84 | 11 (5) | T-7877 (with privacy) | **Before, on the MacBook,** except the one install test with a space in its path: main |
| privacy | 44 | 40 | 57 | 24 (11) | T-7538, T-7877, T-10101 | **Before.** The best record of all for its time |
| runner | not counted | not run there | 51 | 2 | nothing | **Main,** on the Mac mini (it needs ps). Before only when run_host.py or its own tests change (2 of 227) |
| tooling | 128 | 38 | 50 | 39 (13) | nothing in a merge | **Before** |
| systls | 29 | 19 |  | never | nothing | **Main** |
| root | 84 | 18 |  | 76 (37) | T-7538; found main's Habits fault | **Before** |
| relay | not counted | not run there | 14 | 11 (5) | nothing | **Main,** and before when pywidget/relay changes (5 of 227) |
| state_commit | 3 | 14 |  | never | nothing | **Main** |
| escape | 19 | 12 |  | never | nothing | **Main** |
| installer | not counted | not run there | 6 | never | nothing | **Main** |
| shared_data | 63 | 4 |  | 2 | nothing | **Before** (seconds) |
| prompts | 24 | 4 |  | never | nothing | **Before** (seconds) |
| a11y | 46 | 4 |  | never | nothing | **Before** (seconds) |
| device | 90 | 3 |  | never | nothing | **Before** (seconds) |
| examples | 131 | 2 |  | never | nothing | **Before** (seconds) |
| guide | 27 | 1 |  | 7 (2) | nothing | **Before** (seconds) |
| pro_flags | 41 | 1 |  | 2 | nothing | **Before** (seconds) |
| compat-corpus | 8 | 1 |  | never | nothing | **Before** (seconds) |
| spikes | 4 | 0.8 |  | never | nothing | **Goes** once someone confirms the trial code it tests is no longer used (I did not read it); it saves under a second |
| cities | 16 | 0.6 |  | never | nothing | **Before** (seconds) |
| widget_state | 28 | 0.5 |  | never | nothing | **Before** (seconds) |

</div>


Suites that take a few seconds stay even when never red: this side is not the longer one, so removing them would gain nothing.

**The files that keep six suites on the Mac mini, each with its verdict:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 5. Python suites, slowest first, scrolls sideways" style="--tw:1054px" markdown="1">

| File | Tests | What holds it there | Verdict |
|---|---|---|---|
| widgets/test_http_bundle.py | 26 | A real server with TLS. Guards that a sign-in header is dropped on a redirect | Main, on the Mac mini. Before when the web code changes |
| widgets/test_http_budget_reserve.py | 10 | A real server | The same |
| widgets/test_premade_sites.py | 33 | Only its class SitesThroughTheRunner | Before, on the MacBook; that class on main |
| bridge/test_data_test.py | 35 | Real sockets only in its network-block tests | Before; those tests on main |
| bridge/test_replies.py | 21 | One class's server | Before; that class on main |
| bridge/test_preview.py | 12 | One look-up of "localhost", no server | Rewrite that line, then before |
| installer/test_isolation.py | 10 | One line | Rewrite that line; main |
| stdlib/test_stdlib_manifest.py | 24 | Nothing: it only contains the word "socket" | Before, on the MacBook |
| relay: test_cloud_copy.py, test_game_room.py, test_subway_relay.py | 37, 17, 29 | All start the relay | Main. Before when pywidget/relay changes |
| runner's hang report | | Needs ps | Main. Before when run_host.py changes |

</div>


## 6. App unit tests

The rule I used: **a test over 0.42 s leaves the merge unless it alone caught a real fault.** One stays by name: testSensorProbeHasExactlyItsThreeCallSitesEachFirst (0.59 s). None of the other slow ones was the only test to catch a real fault that stopped a merge.
The names to leave out are in leave_out.txt, one to a line, as xcodebuild takes them. The MacBook's runner takes at most 20 chosen names a job (tools/land_xc.py, ONLY_MAX), so the list probably has to go in as a test plan. A fixed list goes stale: better to write it anew from the times of each full run on main.
331 of the 450 classes have no slow test and stay whole: 72 s together. 229 of them were never red in any run since 12-01; they stay because removing them saves next to nothing.

**The two that go:**

- **testHarnessFailsOnTheErrorCardAndAnUnknownNode** (12.4 s) tests the test harness, on every tree. Lost: the proof that the harness reports a missing view. A one-tree version keeps that for about a second (e).
- **testNetGetPeakFootprintByBody** (10 s) is a memory measurement that writes figures to a file. Lost: nothing a merge reads.

**Rewrite, whatever else happens:**

- The tests that read source (the preview key, the measuring code's order, the button wiring, the launch scan) caused 16 of the 68 unit reds. They need no Simulator. Run as a plain script they would answer in seconds, not after 18 minutes.
- testMeasureBundledExtensionModules prints a count for the record, and stopped two merges on 12-09 when the count moved. It should print, not fail.
- **The same thing drawn many times in one run:** by their names and comments, each Gallery premade is drawn by at least five tests (T-3364, T-3393, T-3552, T-3560, T-6677), and one fault turned 12 of them red. The 12 design trees are drawn by testHarnessOnTheDesignTrees (12.6 s) and by TreeNodesTests' picture test (24.7 s). One of each pair could probably go, once someone has compared what they check. Both sit on main, so it is no longer urgent.

**The 60 slowest tests:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 6. App unit tests, scrolls sideways" data-n="1 2 5" style="--tw:698px" markdown="1">

| | s | Class | Test | Place |
|---|---|---|---|---|
| 1 | 33.5 | BuilderShapeRowTests | testOpeningEachShapesRowDrawsItsSettingsAndSettles | main |
| 2 | 27.3 | BridgeTests | testT3393AStalledSensorStarvesNoPremadeAfterIt | main |
| 3 | 24.7 | TreeNodesTests | testSnapshotPerFamilyAndRenderingModeOverThe12Premades | main |
| 4 | 23.8 | GalleryWellMarginTests | testEveryWellKeepsItsWordsOffTheEdges | main |
| 5 | 22.8 | BuilderSharedProjectEditTests | testEditOpensAndSettlesAtEveryScreenSize | main |
| 6 | 20.5 | RefreshButtonNameTests | testHiddenAfterTheRefreshOverlayLeavesTheButtonHeard | main |
| 7 | 20.4 | BridgeTests | testT3552GalleryAndAppPassTogetherWithSensorsStalled | main |
| 8 | 14.7 | BridgeTests | testTheCompilersChecksPassInTheBundledRuntime | main |
| 9 | 14.2 | GalleryCheckFirstTests | testEveryTreeEveryFamilyEveryMode | main |
| 10 | 13.3 | PremadeSnapshotTests | testA5OnTheT0358Fixtures | main |
| 11 | 12.8 | BuilderSharedProjectEditTests | testEvansCanvasGoesQuietOnceDrawnWithMovedPieces | main |
| 12 | 12.6 | PremadeSnapshotTests | testHarnessOnTheDesignTrees | main |
| 13 | 12.4 | PremadeSnapshotTests | testHarnessFailsOnTheErrorCardAndAnUnknownNode | goes |
| 14 | 11.6 | GalleryGetRunTests | testEachHeldPremadeGetDrawsOnSetupAtOnce | main |
| 15 | 10.0 | BridgeTests | testNetGetPeakFootprintByBody | goes |
| 16 | 9.3 | BridgeTests | testAStalledSensorCallDoesNotStarveThePremadesAfterIt | main |
| 17 | 8.7 | GalleryCheckFirstTests | testMonthContainerRelativeShapeIsConcentricWithTheWidgetCorner | main |
| 18 | 8.6 | PremadeDesignsTests | testEveryHeldDesignDrawsItsPythonsWordsAtEachSize | main |
| 19 | 8.5 | ExtensionLaneTests | testATurnThatStartsAfterItsFirstCallerAnsweredLeavesThatAnswerOnItsOwnClock | main |
| 20 | 8.1 | SharedCloudKitTests | testAnAccountCheckThatNeverAnswersIsOfflineWithinItsWaitAndShowsNoOtherAccountsCopy | main |
| 21 | 7.1 | RunLogRecorderTests | testTheBreakerReadsOnlyTheNewestRows | main |
| 22 | 7.0 | BridgeTests | testStopStuckNative | main |
| 23 | 6.9 | ProjectEditReachesWidgetTests | testARedrawALongTapStopsIsDrawnWhenTheTapIsOver | main |
| 24 | 6.7 | ProjectEditReachesWidgetTests | testTheRedrawOfRunsOwnSendIsDrawnAfterALongRun | main |
| 25 | 6.6 | BridgeTests | testT11691PlacedCopiesAreDrawnAfterALongTapOnAPage | main |
| 26 | 6.5 | BridgeTests | testT11691ASaveRunQueuedJustBehindAConsoleRunGivesWayAndDrawsAfterIt | main |
| 27 | 6.2 | BridgeTests | testRunStillEndingAtTheStuckDeadlineSendsNoStuck | main |
| 28 | 6.2 | BridgeTests | testT3393SunDrawsWithStalledSensors | main |
| 29 | 6.1 | WidgetStateCommitTests | testABudgetBoundsTheHoldAtTheLadderPlusGraceByDefault | main |
| 30 | 6.1 | BridgeTests | testT3393DistanceDrawsWithStalledSensors | main |
| 31 | 6.1 | BridgeTests | testT3393AltitudeDrawsWithStalledSensors | main |
| 32 | 6.1 | BridgeTests | testT3393StepsDrawsWithStalledSensors | main |
| 33 | 6.0 | PremadeSnapshotTests | testClocksSmallDrawsTheWidestPairWhole | main |
| 34 | 5.7 | BridgeTests | testTailHeldPastTheDeadlineIsStuckAlthoughItsStuckWasRefused | main |
| 35 | 5.4 | ExtensionLaneTests | testAWidgetThatCameUpLateGoesFirstOnTheNextSharedReload | main |
| 36 | 5.1 | BridgeTests | testRestartThatMeetsAStuckMarkBetweenItsChecksIsRefusedAtOnce | main |
| 37 | 5.1 | BuilderSharedProjectEditTests | testEditOnEvansBYOKWidgetOpensItsLayers | main |
| 38 | 4.9 | PromptDeskTests | testEveryKindCancelledThroughTheBridgeReturnsNone | main |
| 39 | 4.8 | ExtensionLaneTests | testThreeWidgetsInStepEachRunInTurn | main |
| 40 | 4.6 | BridgeTests | testT3552APreviewThatWaitedUnderItsBudgetStillGetsAllOfIt | main |
| 41 | 4.5 | ExtensionLaneTests | testARunEndingAtTheDeadlineStillSaysSoInItsRow | main |
| 42 | 4.4 | BuilderCanvasTests | testEveryKindOfMoveByThePiecesOwnAccessibilityActions | main |
| 43 | 4.3 | ExtensionLaneTests | testATurnThatComesUpTooLateNeitherRunsNorLeavesAMarker | main |
| 44 | 4.2 | ProThemeSwatchTests | testSwatchesAreGoneAtAccessibilitySizes | main |
| 45 | 4.2 | GalleryCheckFirstTests | testScriptPathCutAtTheHeadAndHostCutInTheMiddle | main |
| 46 | 4.2 | BridgeTests | testStopSwallowEndsByHardStopTwice | main |
| 47 | 4.1 | BuilderCanvasTests | testASlowDragNeverHoldsAndAStillFingerDoes | main |
| 48 | 4.1 | ProStoreTests | testACallThatAnswersAfterItsDeadlineLeavesTheTestGreen | main |
| 49 | 4.1 | AIPreviewSandboxTests | testOnlyTheHardStopsOwnCallbackEndsAPreviewTheWakeCannot | main |
| 50 | 4.1 | WidgetStepTimeoutTests | testT4205ARefreshThatEndsBeforeAnyRunStillPrunes | main |
| 51 | 4.0 | BuilderDropTests | testEveryDropOnAGridOfPointsMakesADesignTheReaderTakes | main |
| 52 | 4.0 | DeviceModulesFixtureTests | testSampleWhosePromptOutlastsItsTimeoutAnswersOnceAndStoresNothing | main |
| 53 | 4.0 | PremadeSnapshotTests | testClocksSmallSpanBesideTheRefreshButtonReadsWhole | main |
| 54 | 4.0 | PromptDeskTests | testAlertBudgetRunsOutIsDismissedAtItsTimeout | main |
| 55 | 4.0 | GalleryCheckFirstTests | testExtraLargeDrawsAndNeverTheNoViewCard | main |
| 56 | 3.8 | BridgeTests | testT3557FirstOpenPassWithoutProWritesEveryFreeShelfPremade | main |
| 57 | 3.8 | BuilderDisplaysAndSizesTests | testADesignWithTwoDisplaysCompilesAndDrawsAtEverySize | main |
| 58 | 3.8 | OwnFramesAnimationTests | testOverTheBudgetTheStillShowsAloneAndAtItTheLoopRuns | main |
| 59 | 3.7 | OwnFramesAnimationTests | testTheNodePathHoldsTheBudget | main |
| 60 | 3.7 | PromptDeskTests | testTheBridgePassesTheTimeoutAndTheAlertGoesAtIt | main |

</div>


**Every class with a slow test** (119), slowest first. Reds are runs / tasks / merges since 12-01, in about 1,570 whole or half runs of all kinds. "Left" is what stays before the merge, in seconds.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 6. App unit tests, scrolls sideways" data-n="2 5" style="--tw:986px" markdown="1">

| Class | Tests | s | Verdict | Left | Reds | Note |
|---|---|---|---|---|---|---|
| BridgeTests | 282 | 230.1 | 61 to main, 1 go | 20.4 | 93 / 62 / 39 | Its two Gallery-with-stalled-sensors runs (27 s and 20 s) and 60 more leave. T-9863's fault turned 12 of its tests red; 4 of the 12 are quick and stay |
| ExtensionLaneTests | 161 | 57.2 | 29 to main | 4.7 | 1 / 1 / 0 | Waits on real clocks (deadlines of 2 to 8 s) to prove who runs first. One red run since 12-01, none in a merge |
| PremadeSnapshotTests | 9 | 53.3 | 6 to main, 1 go | 0.6 | 50 / 27 / 11 | One test of its own harness goes. The Clocks tests go to main; the quick Progress test, red with them on 12-02, stays |
| BuilderSharedProjectEditTests | 5 | 40.8 | 3 to main | 0.1 | 0 / 0 / 0 | Guards the freeze reported in build 16, at every screen size. Never red since 12-01. When the canvas changes, its author runs it |
| GalleryCheckFirstTests | 8 | 36.1 | all to main | 0.0 | 4 / 3 / 3 | All 15 design trees in every size and mode |
| PromptDeskTests | 49 | 34.3 | 14 to main | 1.1 | 4 / 3 / 0 | Waits for prompts to time out |
| BuilderShapeRowTests | 1 | 33.5 | all to main | 0.0 | 0 / 0 / 0 | One test of 33 s: every shape's row at every screen size. Never red since 12-01 |
| TreeNodesTests | 73 | 28.4 | 2 to main | 2.6 | 8 / 6 / 0 | Its picture of every premade in every mode (25 s) goes to main; its other 71 tests stay |
| GalleryWellMarginTests | 1 | 23.8 | all to main | 0.0 | 2 / 1 / 0 | One test of 24 s over every premade |
| RefreshButtonNameTests | 10 | 22.3 | 2 to main | 0.9 | 6 / 4 / 0 | One test of 20 s that waits for a label not to appear |
| ProjectEditReachesWidgetTests | 33 | 18.6 | 4 to main | 3.4 | 0 / 0 / 0 | Never red since 12-01 |
| PromptPlacementTests | 15 | 18.5 | 11 to main | 0.3 | 4 / 4 / 0 |  |
| GalleryGetRunTests | 6 | 16.6 | 3 to main | 0.6 | 5 / 4 / 1 |  |
| WidgetStepTimeoutTests | 20 | 15.4 | 8 to main | 3.1 | 2 / 2 / 0 |  |
| BuilderCanvasTests | 15 | 14.7 | 8 to main | 1.7 | 5 / 4 / 0 |  |
| ProjectSampleRunsTests | 35 | 14.5 | 15 to main | 1.9 | 1 / 1 / 0 |  |
| BuilderLayerRowTests | 14 | 13.8 | 8 to main | 1.1 | 1 / 1 / 0 |  |
| WidgetTapNoticeShellTests | 9 | 13.1 | 8 to main | 0.2 | 1 / 1 / 0 |  |
| WidgetScriptSaveTests | 146 | 12.0 | 5 to main | 8.0 | 22 / 5 / 0 |  |
| WidgetStateCommitTests | 59 | 11.1 | 3 to main | 3.7 | 0 / 0 / 0 | One test waits 6 s for a deadline |
| OwnFramesAnimationTests | 10 | 10.9 | 5 to main | 0.1 | 6 / 2 / 0 |  |
| AIPreviewSandboxTests | 11 | 9.9 | 4 to main | 0.7 | 8 / 2 / 0 |  |
| ProStoreTests | 26 | 9.3 | 4 to main | 2.0 | 37 / 24 / 1 | Red in 24 tasks, mostly one test that failed now and then; that test is quick (0.16 s) and stays |
| PremadeDesignsTests | 4 | 9.2 | 1 to main | 0.6 | 11 / 7 / 2 | The 9 s test compiles every held design; red in a merge once, for a fault that came with the clock (Day phases at night) |
| RunLogRecorderTests | 72 | 8.9 | 2 to main | 1.3 | 5 / 3 / 0 | One test of 7 s fills a log |
| SharedCloudKitTests | 8 | 8.4 | 1 to main | 0.2 | 0 / 0 / 0 | One test waits 8 s for a deadline |
| BuilderDraftTests | 21 | 8.1 | 8 to main | 3.2 | 1 / 1 / 0 |  |
| SendLaneTests | 25 | 7.5 | 5 to main | 0.5 | 4 / 2 / 0 |  |
| BuilderClockDrawTests | 3 | 7.4 | all to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| ViewTreeSchemaCheckTests | 8 | 7.1 | 3 to main | 0.4 | 0 / 0 / 0 | Never red since 12-01 |
| ConsoleModelsTests | 29 | 7.0 | 2 to main | 2.1 | 1 / 1 / 0 |  |
| BuilderCanvasPlaceTests | 9 | 6.7 | 8 to main | 0.3 | 3 / 3 / 0 |  |
| BuilderResizeSettleTests | 10 | 6.3 | 9 to main | 0.4 | 4 / 1 / 0 |  |
| BuilderAddConnectTests | 17 | 6.0 | 6 to main | 0.3 | 3 / 2 / 0 |  |
| ProjectPageRunTests | 17 | 5.5 | 2 to main | 1.5 | 1 / 1 / 0 |  |
| ShortcutProGateTests | 16 | 5.5 | 5 to main | 1.1 | 3 / 1 / 0 |  |
| BuilderDisplaysAndSizesTests | 7 | 5.2 | 2 to main | 0.2 | 2 / 2 / 0 |  |
| DeviceModulesFixtureTests | 12 | 5.1 | 2 to main | 0.6 | 0 / 0 / 0 | Never red since 12-01 |
| EditorPreviewTests | 17 | 5.1 | 3 to main | 0.8 | 4 / 3 / 0 |  |
| ProThemeSwatchTests | 2 | 4.8 | all to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| ProjectMoveDiskTests | 25 | 4.8 | 1 to main | 1.9 | 1 / 1 / 0 |  |
| NetFetchTests | 28 | 4.7 | 1 to main | 1.1 | 1 / 1 / 0 |  |
| BuilderKeepTests | 26 | 4.7 | 1 to main | 3.7 | 2 / 1 / 0 |  |
| BuilderAnimationTakeTests | 6 | 4.5 | 4 to main | 0.0 | 2 / 2 / 0 |  |
| BuilderDropTests | 10 | 4.3 | 1 to main | 0.3 | 0 / 0 / 0 | Never red since 12-01 |
| PatternMeshTests | 20 | 4.2 | 2 to main | 0.6 | 0 / 0 / 0 | Never red since 12-01 |
| BuilderPreviewTests | 8 | 3.8 | 2 to main | 0.9 | 1 / 1 / 0 |  |
| BuilderFunctionScreenTests | 13 | 3.7 | 4 to main | 1.0 | 1 / 1 / 0 |  |
| BuilderFunctionPlaceTests | 16 | 3.6 | 2 to main | 2.8 | 1 / 1 / 0 |  |
| BuilderStageTests | 11 | 3.6 | 2 to main | 0.7 | 0 / 0 / 0 | Never red since 12-01 |
| SettingsPageTests | 32 | 3.4 | 2 to main | 1.3 | 1 / 1 / 0 |  |
| BuilderCanvasThemeTests | 4 | 3.3 | all to main | 0.0 | 1 / 1 / 0 |  |
| AIEditAttachmentTests | 16 | 3.3 | 2 to main | 1.3 | 1 / 1 / 0 |  |
| AnimationInAppTests | 4 | 3.3 | 3 to main | 0.0 | 1 / 1 / 0 |  |
| AIEditDebugToolsTests | 9 | 3.2 | 1 to main | 0.1 | 5 / 2 / 1 |  |
| BuilderReadyDataTests | 8 | 3.1 | 3 to main | 0.2 | 2 / 2 / 0 |  |
| LaneGuardTests | 80 | 3.1 | 4 to main | 1.1 | 0 / 0 / 0 | Never red since 12-01 |
| WidgetButtonRunTests | 14 | 3.1 | 2 to main | 0.3 | 0 / 0 / 0 | Never red since 12-01 |
| BridgeFixtureTests | 8 | 3.0 | 2 to main | 0.2 | 2 / 2 / 0 |  |
| BuilderAnimationLayersTests | 4 | 2.9 | 1 to main | 0.0 | 2 / 2 / 0 |  |
| ShortcutRunLogTests | 5 | 2.8 | 2 to main | 0.1 | 0 / 0 / 0 | Never red since 12-01 |
| GalleryGetTests | 18 | 2.8 | 2 to main | 0.8 | 10 / 6 / 0 |  |
| LayoutScreenshotReadTests | 11 | 2.8 | 4 to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| WidgetWriterPassTests | 19 | 2.7 | 2 to main | 1.4 | 0 / 0 / 0 | Never red since 12-01 |
| ProjectWidgetListTests | 10 | 2.6 | 1 to main | 2.0 | 0 / 0 / 0 | Never red since 12-01 |
| StudyLayersTests | 7 | 2.6 | 1 to main | 0.3 | 1 / 1 / 0 |  |
| WidgetButtonNameTests | 7 | 2.6 | 3 to main | 0.8 | 4 / 2 / 0 |  |
| RunLogStoreTests | 20 | 2.5 | 1 to main | 1.5 | 0 / 0 / 0 | Never red since 12-01 |
| BuilderDesignEditTests | 13 | 2.5 | 1 to main | 1.8 | 0 / 0 / 0 | Never red since 12-01 |
| NewProjectTests | 18 | 2.4 | 2 to main | 1.3 | 3 / 3 / 0 |  |
| BuilderTapPlaceTests | 4 | 2.1 | 3 to main | 0.1 | 1 / 1 / 0 |  |
| BuilderSessionTests | 9 | 2.0 | 1 to main | 1.3 | 0 / 0 / 0 | Never red since 12-01 |
| BuilderResizeTimelineTests | 1 | 1.9 | all to main | 0.0 | 1 / 1 / 0 |  |
| GalleryModesSnapshotTests | 3 | 1.9 | 1 to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| CompletionAnnouncementTests | 1 | 1.8 | all to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| BuilderDesignStoreTests | 5 | 1.8 | 1 to main | 0.2 | 1 / 1 / 0 |  |
| BuilderCanvasTypeDepthTests | 1 | 1.8 | all to main | 0.0 | 3 / 1 / 0 |  |
| WidgetButtonLaneTests | 21 | 1.8 | 3 to main | 0.3 | 0 / 0 / 0 | Never red since 12-01 |
| BuilderPartsTests | 16 | 1.8 | 1 to main | 1.2 | 4 / 1 / 0 |  |
| AnimationFramesTests | 29 | 1.7 | 1 to main | 1.0 | 4 / 2 / 0 |  |
| BuilderBoardBlockTests | 7 | 1.7 | 1 to main | 0.7 | 11 / 3 / 0 |  |
| BackgroundBatchTests | 22 | 1.7 | 1 to main | 0.6 | 9 / 4 / 0 |  |
| BuilderPatternModelTests | 4 | 1.6 | 2 to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| TreePictureWarmUpTests | 5 | 1.6 | 2 to main | 0.4 | 0 / 0 / 0 | Never red since 12-01 |
| GalleryPreviewTests | 6 | 1.6 | 1 to main | 0.4 | 2 / 2 / 0 |  |
| BuilderGaugeValueDrawTests | 2 | 1.6 | 1 to main | 0.3 | 1 / 1 / 0 |  |
| LauncherSlotSyncTests | 13 | 1.5 | 1 to main | 0.5 | 0 / 0 / 0 | Never red since 12-01 |
| ProjectTransferTests | 26 | 1.5 | 1 to main | 0.4 | 1 / 1 / 0 |  |
| BuilderPostScoreTests | 7 | 1.5 | 1 to main | 0.4 | 0 / 0 / 0 | Never red since 12-01 |
| ProjectManifestReaderTests | 29 | 1.5 | 1 to main | 0.8 | 1 / 1 / 0 |  |
| WidgetTapScanTimingTests | 2 | 1.5 | all to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| WidgetPythonTests | 26 | 1.4 | 1 to main | 0.1 | 3 / 2 / 0 |  |
| LauncherSheetPresenterTests | 2 | 1.4 | all to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| FrameNumberTests | 12 | 1.3 | 1 to main | 0.5 | 0 / 0 / 0 | Never red since 12-01 |
| TreePicturesTests | 13 | 1.3 | 1 to main | 0.3 | 2 / 1 / 0 |  |
| BuilderSharedDataTests | 6 | 1.3 | 1 to main | 0.2 | 2 / 2 / 0 |  |
| CornerMarkCornerTests | 8 | 1.2 | 1 to main | 0.4 | 1 / 1 / 0 |  |
| NewProjectOnLayersTests | 1 | 1.2 | all to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| TreeDecodeQuickTests | 3 | 1.2 | 1 to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| LaneChoiceTests | 47 | 1.2 | 1 to main | 0.7 | 3 / 2 / 0 |  |
| AcknowledgementsTests | 17 | 1.1 | 1 to main | 0.5 | 0 / 0 / 0 | Never red since 12-01 |
| OutsideProjectRunPathsTests | 12 | 1.0 | 1 to main | 0.3 | 0 / 0 / 0 | Never red since 12-01 |
| BuilderBoardTapTests | 2 | 0.9 | 1 to main | 0.4 | 0 / 0 / 0 | Never red since 12-01 |
| AppIntentsTests | 16 | 0.9 | 1 to main | 0.5 | 2 / 2 / 1 |  |
| AIEditBackgroundTests | 7 | 0.9 | 1 to main | 0.5 | 2 / 2 / 0 |  |
| ProjectReviewT0662Tests | 4 | 0.9 | 1 to main | 0.3 | 0 / 0 / 0 | Never red since 12-01 |
| BuilderThemePairTests | 4 | 0.8 | 1 to main | 0.4 | 0 / 0 / 0 | Never red since 12-01 |
| GalleryCostTests | 7 | 0.8 | 1 to main | 0.1 | 0 / 0 / 0 | Never red since 12-01 |
| LaneLiftTests | 12 | 0.8 | 1 to main | 0.3 | 0 / 0 / 0 | Never red since 12-01 |
| TesterProTests | 13 | 0.8 | 1 to main | 0.2 | 3 / 2 / 0 |  |
| LauncherRedrawJoinTests | 1 | 0.8 | all to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| AppOpenCountTests | 36 | 0.8 | 1 to main | 0.1 | 1 / 1 / 0 |  |
| WidgetActivityLiftTests | 12 | 0.7 | 1 to main | 0.1 | 7 / 4 / 1 |  |
| PageTreeCacheTests | 2 | 0.7 | 1 to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| TreeAnimationTests | 4 | 0.6 | 1 to main | 0.0 | 0 / 0 / 0 | Never red since 12-01 |
| GallerySearchTests | 18 | 0.6 | 1 to main | 0.1 | 4 / 3 / 0 |  |
| DeferredKitTests | 7 | 0.6 | 1 to main | 0.1 | 1 / 1 / 0 |  |
| AppPackagesLayoutTests | 3 | 0.5 | 1 to main | 0.1 | 0 / 0 / 0 | Never red since 12-01 |
| DarkWidgetsAreGreyTests | 4 | 0.5 | 1 to main | 0.1 | 0 / 0 / 0 | Never red since 12-01 |

</div>


## 7. Company tool suites

A merge runs the eight guard suites and the suites of tools the change touches, by the rule in merge.sh. That rule is right: keep it. The guards for spending, secrets, security and the Investors' rules stay as they are.

- **Leave the guards first, and run the other tool suites beside the app checks.** All run first and alone today, 2.4 minutes in the middle case and 14 in the slowest tenth. Every one must still be green before the merge.
- **The nightly run has been red every night since 12-01**, with 12 to 41 red suites (m). A suite that is always red warns nobody. 14 were red on 10 nights or more: amend_compact_test.py (21 of 21), h184_rep_test.py (21 of 21), dispatch_tick_test.sh (19 of 21), png_small_test.py (19 of 19), personal_lane_test.py (18 of 19), new_look_html_test.py (17 of 20), swift_strings_catalog_test.py (14 of 14), task_context_build_test.py (14 of 14), personal_land_product_test.sh (13 of 21), land_parallel_test.sh (11 of 21), merge_limit_split_test.py (10 of 21), site_lanes_test.py (10 of 17), site_proposals_test.py (10 of 16), idle_alarm_test.py (10 of 21).
  - Delete h184_rep_test.py: it tests a study of exercise counting, not our product or a tool.
  - Mend, never delete on our own: personal_lane_test.py, amend_compact_test.py and task_context_build_test.py cover files under rules/, which are the Investors'. The last two test proposals that, by their own headers, were superseded or are not applied, so the Investors may want to close them.
  - The other ten: mend, or delete if the tool is finished with. I read only their first lines.
- **The nightly job for the slowest self-tests (T-5262) was red on all 22 nights too** (m). On six of them, 12-14 to 12-19, it stopped after 3 seconds at its first red, so it tested nothing, and that took six nights to mend. That is what "once a day" is worth without an owner.

Every suite's figures and verdict are in tool_suites.tsv. The 30 slowest:


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 7. Company tool suites, scrolls sideways" data-n="2" style="--tw:686px" markdown="1">

| Suite | s | Red nights | Before a merge |
|---|---|---|---|
| apply_proposal_test.py | 574 | 0 of 21 | only when its tool changes |
| supervisor_test.sh | 569 | 4 of 21 | only when its tool changes |
| site_personal_test.py | 474 | 1 of 16 | only when its tool changes |
| personal_land_test.sh | 454 | 1 of 21 | only when its tool changes |
| new_look_options_test.py | 385 | 5 of 19 | Likely goes: a page of design options; ask Maren whether it is still used |
| main_gate_test.py | 372 | 2 of 21 | only when its tool changes |
| personal_land_product_test.sh | 363 | 13 of 21 | Red 13 nights: mend it first |
| personal_parked_test.sh | 356 | 1 of 19 | only when its tool changes |
| apply_proposal_pin_test.py | 341 | 0 of 21 | only when its tool changes |
| macbook_runner_test.py | 338 | 7 of 21 | only when its tool changes |
| personal_pool_requeue_test.sh | 334 | 3 of 17 | only when its tool changes |
| chat_reply_test.py | 295 | 3 of 10 | only when its tool changes |
| site_s30_test.py | 282 | 6 of 15 | only when its tool changes |
| chat_drag_test.py | 274 | 0 of 21 | only when its tool changes |
| site_session_chart_test.py | 273 | 6 of 15 | only when its tool changes |
| chat_plan_long_answer_test.py | 266 | 0 of 21 | only when its tool changes |
| merge_queue_test.py | 266 | 0 of 21 | only when its tool changes |
| site_lock_in_test.py | 256 | 0 of 17 | only when its tool changes |
| chat_attach_test.py | 255 | 0 of 21 | only when its tool changes |
| macbook_runner_update_test.py | 252 | 3 of 21 | only when its tool changes |
| chat_poll_focus_test.py | 243 | 0 of 21 | only when its tool changes |
| site_home_replace_test.py | 238 | 5 of 18 | only when its tool changes |
| chat_pin_name_test.py | 237 | 0 of 21 | only when its tool changes |
| merge_group_test.sh | 234 | 4 of 21 | only when its tool changes |
| site_send_test.py | 222 | 0 of 15 | only when its tool changes |
| site_t3016_test.py | 211 | 0 of 15 | only when its tool changes |
| site_t2940_test.py | 209 | 0 of 15 | only when its tool changes |
| site_chat_only_test.py | 209 | 0 of 18 | only when its tool changes |
| site_t3201_test.py | 208 | 0 of 14 | only when its tool changes |
| land_xc_test.py | 207 | 0 of 21 | only when its tool changes |

</div>


## 8. Screen tests

No merge runs them, so dropping any saves a merge nothing directly. But runs of chosen classes, mostly these, are the largest user of the MacBook: 483 of its 1,023 test hours since 12-01 (m), and merges wait for the same places. So **they should not be in the full run on main**: once a day, spread over the free places, and by the author when a screen changes.
The verdicts go by time and record; I did not read these tests. The 33 classes never red since 12-01 take 0.9 of the 7.1 hours: once a week is enough for them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 8. Screen tests, scrolls sideways" style="--tw:872px" markdown="1">

| Class | Minutes | Reds since 12-01, runs / tasks | Verdict |
|---|---|---|---|
| WidgetKitCheckTests | 115.0 | 65 / 27 | Only when the widget extension or its tree changes, and once a day in parts: 27% of a full pass |
| ProjectSetupUITests | 20.1 | 17 / 7 | Once a day, and when its screen changes |
| AppPicturesMoreUITests | 15.6 | 21 / 6 | Once a day, and when its screen changes |
| BuilderLayerPanelUITests | 12.1 | 13 / 3 | Once a day, and when its screen changes |
| AIEditResumeUITests | 11.3 | 6 / 1 | Once a day, and when its screen changes |
| GalleryUITests | 10.6 | 24 / 7 | Once a day, and when its screen changes |
| AIEditChatUITests | 10.3 | 9 / 5 | Once a day, and when its screen changes |
| BuilderButtonFunctionUITests | 10.1 | 8 / 4 | Once a day, and when its screen changes |
| BuilderCodeViewUITests | 10.1 | 27 / 10 | Once a day, and when its screen changes |
| SettingsUITests | 9.9 | 17 / 7 | Once a day, and when its screen changes |
| BuilderLayoutUITests | 7.8 | 28 / 9 | Once a day, and when its screen changes |
| BuilderRowSettingsUITests | 6.9 | 15 / 5 | Once a day, and when its screen changes |
| HomeScreenGuideLookUITests | 6.8 | 15 / 3 | Once a day, and when its screen changes |
| BuilderLayerListUITests | 6.8 | 25 / 8 | Once a day, and when its screen changes |
| RunLogUITests | 6.7 | 23 / 9 | Once a day, and when its screen changes |
| AIEditEverywhereUITests | 6.6 | 6 / 2 | Once a day, and when its screen changes |
| NewWidgetLandingUITests | 6.1 | 0 / 0 | Once a week, and when its screen changes |
| BuilderCanvasUITests | 5.9 | 12 / 7 | Once a day, and when its screen changes |
| ProPaywallUITests | 5.7 | 1 / 1 | Once a day, and when its screen changes |
| FailedBuilderMarkUITests | 5.6 | 0 / 0 | Once a week, and when its screen changes |
| NewProjectChooserTests | 5.2 | 0 / 0 | Once a week, and when its screen changes |
| AIEditEntryUITests | 5.0 | 6 / 3 | Once a day, and when its screen changes |
| ConsoleEditorUITests | 4.9 | 5 / 2 | Once a day, and when its screen changes |
| ScrollSmoothnessUITests | 4.3 | 24 / 5 | Once a day, and when its screen changes |
| NewProjectLayersUITests | 4.1 | 0 / 0 | Once a week, and when its screen changes |
| CompletionUITests | 4.1 | 7 / 3 | Once a day, and when its screen changes |
| BuilderTestRunUITests | 4.0 | 4 / 1 | Once a day, and when its screen changes |
| ProjectsTransferUITests | 3.8 | 3 / 2 | Once a day, and when its screen changes |
| DataTestUITests | 3.8 | 5 / 2 | Once a day, and when its screen changes |
| T10081KeyboardProbeUITests | 3.8 | 1 / 1 | Once a day, and when its screen changes |
| HabitsFocusUITests | 3.7 | 0 / 0 | Once a week, and when its screen changes |
| BuilderCodeDisplayUITests | 3.5 | 0 / 0 | Once a week, and when its screen changes |
| BuilderAddOneSeenTests | 3.4 | 0 / 0 | Once a week, and when its screen changes |
| BuilderAddConnectUITests | 3.2 | 5 / 2 | Once a day, and when its screen changes |
| ConsoleToggleUITests | 3.0 | 4 / 3 | Once a day, and when its screen changes |
| BuilderEditingRoomUITests | 2.8 | 10 / 4 | Once a day, and when its screen changes |
| EditorThemeMakerUITests | 2.8 | 3 / 2 | Once a day, and when its screen changes |
| ShellUITests | 2.8 | 22 / 8 | Once a day, and when its screen changes |
| ProPremadeCopyUITests | 2.7 | 5 / 3 | Once a day, and when its screen changes |
| HomeScreenEditModeUITests | 2.7 | 7 / 2 | Once a day, and when its screen changes |
| ProjectPartsListUITests | 2.6 | 1 / 1 | Once a day, and when its screen changes |
| BuilderConnectSheetUITests | 2.5 | 4 / 2 | Once a day, and when its screen changes |
| AIEditSettingsUITests | 2.3 | 5 / 2 | Once a day, and when its screen changes |
| ImportHintUITests | 2.2 | 1 / 1 | Once a day, and when its screen changes |
| AIEditNoChangeUITests | 2.2 | 0 / 0 | Once a week, and when its screen changes |
| BuilderPartsUITests | 2.1 | 1 / 1 | Once a day, and when its screen changes |
| EditorGateUITests | 2.0 | 5 / 4 | Once a day, and when its screen changes |
| AIEditApplyUITests | 2.0 | 0 / 0 | Once a week, and when its screen changes |
| ControlCenterTests | 2.0 | 0 / 0 | Once a week, and when its screen changes |
| PageFileSeenTests | 1.9 | 0 / 0 | Once a week, and when its screen changes |
| BuilderChartUITests | 1.9 | 0 / 0 | Once a week, and when its screen changes |
| ProjectPageUITests | 1.8 | 1 / 1 | Once a day, and when its screen changes |
| BuilderValueZoneSeenUITests | 1.8 | 0 / 0 | Once a week, and when its screen changes |
| EditorCaretUITests | 1.8 | 0 / 0 | Once a week, and when its screen changes |
| ProjectConsolesUITests | 1.7 | 3 / 2 | Once a day, and when its screen changes |
| BuilderSavedStateUITests | 1.7 | 1 / 1 | Once a day, and when its screen changes |
| BuilderAnimationProUITests | 1.7 | 2 / 1 | Once a day, and when its screen changes |
| BuilderDisplaysAndSizesUITests | 1.6 | 0 / 0 | Once a week, and when its screen changes |
| BuilderBindingsUITests | 1.5 | 15 / 5 | Once a day, and when its screen changes |
| BuilderOutlineUITests | 1.5 | 0 / 0 | Once a week, and when its screen changes |
| BuilderComponentsUITests | 1.5 | 0 / 0 | Once a week, and when its screen changes |
| AIEditBackgroundUITests | 1.4 | 0 / 0 | Once a week, and when its screen changes |
| ProjectLastRunsUITests | 1.3 | 2 / 2 | Once a day, and when its screen changes |
| HoldProbeUITests | 1.3 | 3 / 1 | Once a day, and when its screen changes |
| BuilderReadyMadeUITests | 1.3 | 8 / 5 | Once a day, and when its screen changes |
| BuilderValueFormatUITests | 1.2 | 1 / 1 | Once a day, and when its screen changes |
| ProjectsUITests | 1.2 | 2 / 1 | Once a day, and when its screen changes |
| TestAnimationRateUITests | 1.2 | 5 / 2 | Once a day, and when its screen changes |
| ChessLayersPlayUITests | 1.1 | 10 / 4 | Once a day, and when its screen changes |
| BuilderConnectStepsUITests | 1.1 | 4 / 1 | Once a day, and when its screen changes |
| ChessDesignUITests | 1.1 | 13 / 4 | Once a day, and when its screen changes |
| BuilderLayerDataUITests | 1.1 | 22 / 5 | Once a day, and when its screen changes |
| BuilderFunctionScreenUITests | 1.1 | 0 / 0 | Once a week, and when its screen changes |
| InputHoldUITests | 1.0 | 0 / 0 | Once a week, and when its screen changes |
| KeyRowLargeContentUITests | 1.0 | 5 / 2 | Once a day, and when its screen changes |
| AIEditPanelUITests | 1.0 | 1 / 1 | Once a day, and when its screen changes |
| BuilderTextFitUITests | 0.9 | 18 / 5 | Once a day, and when its screen changes |
| BuilderShapeUITests | 0.8 | 2 / 1 | Once a day, and when its screen changes |
| BuilderGaugeValueUITests | 0.8 | 11 / 3 | Once a day, and when its screen changes |
| BuilderAppearanceUITests | 0.6 | 0 / 0 | Once a week, and when its screen changes |
| ConsoleDeleteKeyUITests | 0.5 | 1 / 1 | Once a day, and when its screen changes |
| EditorPagePreviewUITests | 0.4 | 0 / 0 | Once a week, and when its screen changes |
| HUDHitTestUITests | 0.4 | 0 / 0 | Once a week, and when its screen changes |
| SceneWindowsUITests | 0.3 | 0 / 0 | Once a week, and when its screen changes |
| LauncherWindowsUITests | 0.1 | 0 / 0 | Once a week, and when its screen changes |
| ShotPixelsTests | 0.1 | 0 / 0 | Once a week, and when its screen changes |
| TokenReadTests | 0.0 | 0 / 0 | Once a week, and when its screen changes |
| LargeContentViewerUITests | 0.0 | 0 / 0 | Once a week, and when its screen changes |
| ExtensionMemoryTests | 0.0 | 0 / 0 | Once a week, and when its screen changes |
| ZZDeleteControlUITests | 0.0 | 0 / 0 | Once a week, and when its screen changes |
| SizeLadderDeviceUITests | 0.0 | 0 / 0 | Once a week, and when its screen changes |
| GameCenterLaunchUITests | 0.0 | 0 / 0 | Once a week, and when its screen changes |
| InvisibleScreenshotUITests | 0.0 | 0 / 0 | Once a week, and when its screen changes |

</div>


## 9. How much of a merge's wait is testing

From a change's first try to its merge (m, 45 merges since 12-21 6 AM): the middle case is 95 minutes, the mean 337.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 9. How much of a merge&#x27;s wait is testing, scrolls sideways" data-n="1" style="--tw:379px" markdown="1">

| Share | What |
|---|---|
| 46% | In line: mostly other changes' tests |
| 13% | Its own tests |
| 17% | After a red test: reading and fixing |
| 13% | After another red: review, or main had moved |
| 11% | After a wait for the MacBook, or a stop |

</div>


So about 59% is time that shorter tests shorten. Replaying the same arrivals with shorter checks, the line falls to about 40% of itself with the biggest cut and 47% with the smaller (e, rough: it shortens the checks and changes nothing else; over the two weeks since 12-08, with their long jams, it falls only to about 65%). **Together, about a third of the whole wait.** The rest is reds, reviews and waits, which dropping tests hardly touches.

- **With several groups checked at once,** the line shrinks anyway, and the MacBook's places become the limit. The cut still helps there: about 11 place-minutes a merge for the unit tests, not 34 (e).
- **With merge first, test later (T-12106),** most of the line goes and the quick check is what a change waits for: about 11 minutes with the biggest cut if the tool suites run beside it, about 14 with the smaller (e).
- **The full run on main** takes about 25 minutes in one MacBook place (1,471 s, m) or 17 in two, with the Python suites beside it. At about 20 finished changes a day (the Operator's figure), most runs would hold one or two changes, so finding the guilty one is easy (e). Those runs take back the MacBook time the cut frees: a change waits less, but the machines work about as much.

## 10. What the quick check needs to be safe

1. **A red on main must be tried again before a change is taken back.** 51 of the 133 reds were a flaky test, a time limit or the machine: more than two a day. Run only the failed tests again, and never take back on a run in which no test failed.
2. **The run on main needs an owner for its reds.** Both nightly runs show what happens without one: red every night for three weeks.
3. **TestFlight builds only from a fully green commit,** as T-12106 already says. Then a fault that gets through costs us time and reaches no tester.
4. **Authors go on running the classes they touch** before they hand in.
5. **The server files need the Mac mini** in the run on main.

## 11. Not done

- The workers' own 682 unit runs are not classed: real faults the slow tests found before a merge are not counted.
- I read the start of the 30 or so slowest unit tests, not every test. The verdicts for the rest go by time and record.
- I did not read the screen tests: their verdicts go by time and record. Only the 93 classes in today's logs have a time, of 136 files.
- Which tool suites each merge ran, and for how long each, is not in the record.
- Odalys's builder figure (147 of 270 s in one test) is quoted, not checked.
{% endraw %}

</div>
