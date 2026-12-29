---
layout: "default"
title: "T-6663 device survey: both suites on the company iPhone SE (T-10497)"
section: "documents"
description: "Idris, 12-19 evening. The board line (an Investor #561 c7875661940) asks for both suites to run once each on the phone with tools/xc_run.sh --device (T-10496), with every failure sorted into either a real bug (a new\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6663-device-survey.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 69 · Tue Dec 29</span><span><code>ops/plans/T-6663-device-survey.md</code></span></div><h1>T-6663 device survey: both suites on the company iPhone SE (T-10497)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 12-19 evening. The board line (an Investor #561 c7875661940) asks for both suites to run once each on the phone
with `tools/xc_run.sh --device` (T-10496), with every failure sorted into either a real bug (a new board line) or a
Simulator-only assumption in the test (fixed, or skipped with its reason). The owed on-screen checks come first.
Plan: ops/plans/T-6663-device-tests.md section 4, "First run is a survey".

Phone: iPhone SE (3rd generation), iPhone14,6, iOS 27.3, 375 x 667 pt at 2x. Its UDID is read each run by
tools/xc_device.py and is written nowhere here. Copy: T-10497-idris on main 5ffb81ab17, Debug build (the PyWidget
scheme's test configuration).

## Survey

Status, 12-23 evening: **the survey is closed, but the UI suite has not wholly run on the phone.** T-12476 carries the rest.

- **Run once, whole: the unit suite, PyWidgetTests**, on 12-19, 12-21 and 12-22. The last time, 5,564 run, 5,498 passed, 10
  failed, 55 skipped and 1 expected failure: 8 are T-10581's, and the other two tests were changed and have passed on the
  phone since (sections 3c and 3d). 12-29: 593 of its 609 classes in two runs of one build, 8,933 of 9,057 tests
  passed. Every failure has a board line or a changed test that has yet to run (section 2b).
- **Run in part: the UI suite, PyWidgetUITests.** 102 of its 116 classes have started on the phone, one of them
  (SizeLadderDeviceUITests) under T-10616 and not here. Some only skip there, since the test runner can't read the App Group.
- **Never run on the phone: 14 UI classes, 73 tests.** ProPaywallUITests, the nine of group 9, and four that came later.
- **Owed a rerun: 42 more classes.** Their last run was before a change to the app or to the test, or left a failure that
  nobody has explained yet. Section 3e names each class of both kinds, with the commands.
- **Sorted:** the failures of 12-22 and 12-23 each have a board line or a changed test. Of the 12-20 and 12-21 ones, those
  that section 3e lists as "not settled" or "rerun owed" are not called app faults or test faults until they run again.
- **Each owed check** has its own line in section 1a: its result, or why there is none and which board line has it now.

The newest phone results are 12-23's (section 3d); sections 0 to 3c stay as they were written, corrections marked. On 12-19 no
UI test could start (section 3); a person's step at the phone fixed that by 12-20. Counts are run / passed / failed /
skipped, and a skip is not a pass.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Survey, scrolls sideways" data-n="4 5" style="--tw:947px" markdown="1">

| Suite | Run | Passed | Failed | Skipped | Result |
| --- | --- | --- | --- | --- | --- |
| PyWidgetTests (unit) | 5,437 | 4,908 | 518 | 11 | ran, 9:53 PM to 10:11 PM ET; sorted in section 2 |
| PyWidgetTests, 9 suites again alone | 491 | 443 | 48 | 0 | 10:19 PM ET; section 2a |
| PyWidgetUITests (UI), 12-19 | 0 | 0 | 0 | 0 | blocked: "Timed out while enabling automation mode", 2 tries |
| PyWidgetUITests (UI), 12-20 shard 1: LayoutDesignerUITests, HomeScreenGuideLookUITests | 25 | 24 | 1 | 0 | 9:12 AM to 9:23 AM ET; automation worked; section 3a |
| PyWidgetUITests (UI), 12-20 shard 2: WidgetKitCheckTests | 49 | 0 | 18 | 31 | 9:24 AM to 9:27 AM ET; section 3a |
| PyWidgetUITests (UI), 12-20 shard 3 (shards.txt group 2): AIEdit*, Acknowledgements, AddWidget, AppPicturesMore | 40 | 11 | 26 | 3 | 9:30 AM to 10:21 AM ET; section 3a |
| PyWidgetUITests (UI), 12-20 shard 4 (group 4): 18 Builder* and Chess classes | 40 | 0 | 40 | 0 | 10:23 AM to 10:50 AM ET; section 3a |
| PyWidgetUITests (UI), 12-20 shard 5 (group 5): Completion, Console*, ControlCenter, DataTest, Editor* | 45 | 33 | 6 | 6 | 10:50 AM to 11:06 AM ET; section 3a |
| PyWidgetUITests (UI), 12-20 shard 6 (group 6): Examples, ExtensionMemory, FailedBuilderMark, Gallery*, HUDHitTest, HabitsFocus, HoldProbe | 45 | 17 | 25 | 3 | 8:14 PM to 8:54 PM ET (5 min of it waiting for another xcodebuild); section 3a |
| PyWidgetUITests (UI), 12-20 shard 7 (group 7): HomeScreen*, ImportHint, Input*, KeyRow, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">Lane</span>*, Launcher*, Layout*, NewProject*, NewWidgetLanding and others | 44 | 18 | 14 | 12 | 8:55 PM to 9:23 PM ET; section 3a |
| PyWidgetUITests (UI), 12-20 shard 10 (group 10): ShotPixels, TestAnimationRate, TokenRead | 15 | 14 | 1 | 0 | 9:24 PM to 9:30 PM ET; section 3a |
| PyWidgetUITests (UI), 12-20 shard 11 (group 11): ZZDeleteControlUITests | 1 | 0 | 0 | 1 | 9:48 PM ET, after 17 min waiting for another xcodebuild; section 3a |
| PyWidgetUITests (UI), 12-21 run A: the open-cause failures again, with T-11029's launch wait | 56 | 18 | 38 | 0 | 12:26 AM to 1:06 AM ET; section 3b |
| 12-22 run 1: BuilderAnimationLayersTests (unit), BuilderChartUITests | 6 | 5 | 1 | 0 | 8:25 AM to 8:31 AM ET; section 3c |
| 12-22 run 2: LayoutDesignerUITests | 20 | 20 | 0 | 0 | 8:32 AM to 8:40 AM ET; section 3c |
| 12-22 run 3: the new chart test, ColdTapDeviceUITests/testZColdTapOnThePhone | 2 | 1 | 1 | 0 | 8:49 AM to 9:08 AM ET; section 3c |
| 12-22 PyWidgetTests (unit), whole | 5,564 | 5,498 | 10 | 55 | 9:08 AM to 9:33 AM ET, and 1 expected failure; section 3c |
| 12-22 run 3a (group 3): the new chart test, AppPictures, BuilderAddConnect, AddOneSeen, AnimationPro, Appearance, Bindings | 20 | 15 | 3 | 2 | 9:36 AM to 10:03 AM ET; section 3c |
| 12-22 run 3b (group 3): BuilderButtonFunction, Canvas, CodeDisplay, CodeView, Columns, CompiledFiles | 18 | 14 | 3 | 1 | 10:10 AM to 10:36 AM ET; section 3c |
| 12-22 run 3c: AIEditRegisterTests, RunLogRecorderTests, five fixed UI tests, and the rest of group 3 | 94 | 83 | 10 | 1 | 11:06 AM to 11:43 AM ET; section 3c |
| 12-29 PyWidgetTests (unit), 593 of 609 classes, two runs of one build | 9,057 | 8,933 | 51 | 66 | 9:38 AM to 11:00 AM and 11:09 AM to 11:25 AM ET, both stopped; 7 more without a result, in 5 the app ended; section 2b |
| 12-23 run 1: RunLogRecorderTests (unit), the six UI classes fixed on 12-22, and group 8 without ProPaywallUITests | 127 | 103 | 7 | 17 | 1:25 PM to 2:19 PM ET; section 3d |
| PyWidgetUITests (UI), group 9 (9 classes), ProPaywallUITests, and 4 classes new since the groups were made | 0 | 0 | 0 | 0 | not run; section 3e |

</div>


The unit figures are the result bundle's (`xcresulttool get test-results summary`). xc.sh's own last line ("508
executed, 37 failures") counts only the test process's last launch. The process crashed and was restarted 91 times.

### 0. The build for the phone

- `tools/xc_run.sh T-10497 --device -- -scheme PyWidget build-for-testing`. The first try exited 66 because the copy
  had no generated PyWidget.xcodeproj (xcodegen is not run by xc.sh). That was a mistake in my setup, not a tool fault.
  After `xcodegen generate`: exit 0 at 21:3x PM ET (82,723 log lines, warnings only). The Mac mini's load stood at
  35 to 45 throughout, so the compile took about 20 minutes. Signing, the phone's own lock and the install all worked:
  T-10496's `--device` path holds.

### 1. Owed on-screen checks that can move to the phone


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Owed on-screen checks that can move to the phone, scrolls sideways" style="--tw:724px" markdown="1">

| Line | Test on main | Result on the phone |
| --- | --- | --- |
| T-8657 | PyWidgetUITests/LayoutDesignerUITests | **12-22 8:32 AM ET: 20 of 20 passed.** The 12-20 failure (the app crashed on the double tap that opens the Builder canvas, section 3a) is gone with T-10580's fix; the same test passed in 84 s |
| T-8088 | WidgetKitCheckTests/testYZDiceRollRunsInTheWidgetOnIOS27 (also needs the PYWIDGET_LANE_GATE build) | 12-20 9:24 AM ET: failed at its start, "no group.app.pywidget folder on this Simulator" (the app group finder, section 3a) |
| T-8943 | WidgetKitCheckTests/testT2TapStagesOnScreen (skips without TAP_STAGES) | 12-20 9:24 AM ET: skipped (no TAP_STAGES); behind the app group finder too |
| T-8025 | PyWidgetTests/BuilderAnimationLayersTests/testABuilderDieRollsOnAPress (a unit test that draws the die in a window and keeps 25 frames, "T-8025 nn") | **12-22 8:25 AM ET: passed.** The 25 frames show the die at rest, tumbling for about half a second and landing. That is the app's own window, not a tap on the Home Screen. (12-19: 25 blank frames, section 2, F) |
| T-7718 | HomeScreenGuideLookUITests | 12-20 9:12 AM ET: 5 of 5 passed (main's version then). 12-22: the fixed version's four looks passed from its own copy, and it landed on main that day (section 1a) |

</div>


The Operator's longer list for this session (ops/board_notes/T-10497.md: T-9892, T-7598, T-7808, T-4477, T-7406,
T-9119; T-4203, T-3554, T-0703, T-4282, T-4280, T-7015, T-7042, T-6739, T-7137, T-4185, T-4188, T-5462, T-4183,
T-8656; the automated parts of T-0479 and T-4191; the phone steps of ops/plans/build-15-phone-test.md): each is a UI
test or a Home Screen step, so none could run tonight. Each is **blocked: UI automation**, the one cause in section 3.

A second known blocker for 27 UI test files, once automation works: `WidgetKitCheckTests.appGroupFolders()` finds the
app group by climbing from the test runner's home to a Simulator's `Shared/AppGroup`. A phone's runner has no such
path, so T-8088's and T-8943's tests (and every Home Screen widget test) will stop at "no group.app.pywidget folder on
this Simulator" until they read it another way. To be confirmed by the first UI run, then put on a line.

### 1a. Every check the line owes, one line each (12-20 evening, brought up to date 12-23)

The line's Links name only T-10496 (the `--device` path, which works). The checks come from its text and the
Operator's list in ops/board_notes/T-10497.md. "Not yet run" means no test or step for it has run on the phone. Several of
their lines were closed or combined on 12-22; each entry names the line that has the check now. "The App Group" is section 5:
the Investors said yes on 12-23, and on 12-25 it stopped at a step in the Apple account that Xcode doesn't make (T-12477).

- T-10496 (`--device`): works. Builds, installs and runs every shard here.
- T-8657: done. LayoutDesignerUITests, 20 of 20 passed (12-22 8:32 AM), the double tap into the Builder among them.
- T-8088: no result on the phone. WidgetKitCheckTests/testYZDiceRollRunsInTheWidgetOnIOS27 failed at its start on 12-20,
  before it reached a widget, because the runner can't read the App Group; it skips there now. The line closed on 12-20 on
  its Simulator run. The phone's run is with T-12477.
- T-8943: no result on the phone. WidgetKitCheckTests/testT2TapStagesOnScreen skipped (no TAP_STAGES), and it needs the App
  Group too: T-12477. The line is open.
- T-8025: passed (12-22 8:25 AM); the die is seen tumbling and landing in the app's window. A press on the Home Screen
  needs section 5's App Group, or a person.
- T-7718: its own copy (0459cbe749) ran 12-22, 10:41 AM to about 11:05 AM ET: 216 of 218 passed (4 looks, LayoutDesignerUITests'
  20, six unit classes). The name is whole on its own line at both text sizes. The two default-size looks failed on one
  check: the dock's first app is at y 670 to 719, the tab bar starts at 584, and the screen ends at 667. The new line moves
  the page down 30.5 points (measured between the two pictures), so by that sum main's dock doesn't clear the bar on an
  SE either; the check wasn't run on main. The test then changed: on a phone this short it scrolls. Run again at eb2f78f309
  (12:17 PM to 12:27 PM ET): the four looks passed, and the dock scrolls clear of the tab bar at both text sizes, light and dark.
  It landed on 12-22 with its iPhone 17e pictures (pywidget/docs/evidence/T-7718/), and the line is closed. Its test has
  changed on main since (T-12034), so that version has not run on the phone (section 3e).
- T-9892, T-9961: passed on the canvas and in the code (12-22, runs 1 and 3c): BuilderChartUITests' older test and the new
  one for the Advanced settings, bars, line and ring. Not run: such a chart as a widget on the Home Screen. T-9961 is open and
  has that look.
- T-7598: not yet run: Day progress placed on the Home Screen at extra large. Now a step of T-7552, which asks for it on the
  Simulators.
- T-7808: not yet run. Its test, BuilderShotsUITests, is not in main's UI target. The line is open.
- T-4477: not yet run. It needs a person: building by blocks, placing on the Home Screen, VoiceOver. The line is open.
- T-7406: measured without a person (12-22, ColdTapDeviceUITests/testZColdTapOnThePhone, a plain Debug build, no lane
  flag): a tap on a cold widget 2,000 ms (one tap), warm 1,261 to 1,328 ms, median 1,297 of five. Each counts from the
  start of the test's tap call, whose own touch takes about 0.85 to 0.9 s, so a person's wait is shorter. 12-21 with
  PYWIDGET_LANE_FORCED: cold 1,784, warm median 1,352. How a tap feels still needs a person.
- T-9119: closed on the board. Its research file asks for no phone run from this line.
- T-4203: not yet run. No UI test asks each https host on a phone. The line is open.
- T-3554: not yet run. The line is closed; its one measured time is with T-11973, which looks on the Simulator.
- T-0703: not yet run (the extension's time zone read on a phone; it needs the App Group). Now a step of T-10613.
- T-4282: not run from this line. SizeLadderDeviceUITests is on main since T-10616, which owns its runs and its rows.
- T-4280: closed on the board. Shard 7: LaneWarmWindowTests 6 of 6 passed. LaneReadoutUITests failed with no lane strip, on
  12-20 and again on 12-21; why is not known (section 3e).
- T-7015: not run from this line. It needs the timer widget on the Home Screen. The line is open.
- T-7042: no result on the phone. TestAnimationRateUITests stopped at its first line on 12-20 because the runner can't read
  the App Group, and skips there now (T-12477). The line is closed; its phone figures are with T-7015.
- T-6739: not yet run from this line. Now a step of T-11974, on the company iPhone.
- T-7137: not yet run (the refresh routes; ColdTapDeviceUITests measures taps only). Now a step of T-10613.
- T-4185: the in-app part is in shard 7. LauncherTapUITests 2 of 2 and LauncherEditorUITests 1 of 1 passed. LauncherWindowsUITests 8 skipped (iPad only). The Home Screen taps are not yet run and need a person.
- T-4188: not yet run. Allow prompts for location and notifications are a person's step (Commandment 53).
- T-5462: not run, and closed on 12-22 without it: this version runs no outside Python, which is what the spike measured.
- T-4183: shard 6 ran it in the app. GallerySearchUITests 5 of 5 passed, GalleryUITests 9 of 15 (section 3a). The Home Screen part is not yet run.
- T-8656: HomeScreenGridUITests ran (shard 7). It failed because the table had no row for the iPhone SE's grid (375x667@2). T-10544 added the row on 12-21, read from this phone; the test itself has not run on the phone since (T-12476).
- T-0479, the automated part (text sizes): AcknowledgementsUITests/testAccessibilitySizeSheets passed (shard 3).
  KeyRowLargeContentUITests 3 of 3 run passed (shard 7; 1 skipped, iPad). LargeContentViewerUITests 2 skipped (no shots
  folder). PromptFormAX5UITests (group 9) has not run yet (T-12476). VoiceOver on a real iPhone needs a person, not yet run.
- T-4191, the automated part (large text on every screen): the same runs as T-0479 cover it so far. Group 9's
  PromptFormAX5UITests and SettingsUITests have not run yet (T-12476). VoiceOver on every screen needs a person, not yet run.
- ops/plans/build-15-phone-test.md, its phone steps: not run as that list. The steps tagged SE-auto there could be a UI test on
  this phone; the others need a person. T-10613 sorts what is still open.

### 2. PyWidgetTests (unit), whole suite: the 518 failures sorted

Each failure is in ops/evidence/T-10497/unit-failures.tsv with its cause letter and first message (device paths cut
to `<id>`), sorted from the bundle's failure list and its 89 crash reports.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. PyWidgetTests (unit), whole suite: the 518 failures sorted, scrolls sideways" data-n="1 2" style="--tw:651px" markdown="1">

| Cause | Tests | Kind | What it is |
| --- | --- | --- | --- |
| A | 58 | **real bug candidate**, T-10580 | The app's main thread runs out of stack drawing the Builder canvas |
| E | 8 | **real bug candidate**, T-10581 | The AI preview sandbox can't write its copy of the project on a phone |
| B | 32 | Simulator-only, T-10582 | A fixture read with `try!` from the repository (`#filePath`): no repository on a phone, so the process crashes and takes the rest of its suite with it |
| C | 357 | Simulator-only, T-10582 | Fixtures, tables or sources read from the repository by path (`#filePath`, `PYWIDGET_ROOT`), or a file written to the Mac's /tmp |
| D | 7 | Simulator-only, T-10582 | Paths compared as text: on a phone `/var` is a link to `/private/var`, so one side has the prefix and the other doesn't |
| F | 12 | phone set-up, section 3 | The test app stayed "inactive" in all 92 launches, never "active": window pictures come out blank |
| G | 44 | sorted in 2a | 23 are a Simulator-only rule (H); 13 fail alone too and are not yet read; 8 are in suites not run again and not yet read |

</div>


**A: Builder canvas, stack overflow (58 tests, 13 suites).** BuilderCanvasTests 12, BuilderResizeSettleTests 10,
BuilderCanvasPlaceTests 9, BuilderAddConnectTests 6, BuilderLayerRowTests 5, BuilderCanvasThemeTests 4 and 7 more.
Every readable report is `EXC_BAD_ACCESS` in the main thread's stack guard, 336 frames deep, under the app's own run
loop (UIApplicationMain): SwiftUI asks for the type of `BuilderCanvasView.pinnedNotes(canvas:height:)` inside
`oneColumn(_:)`, and the Swift runtime's type decoder recurses until the stack ends. A phone's main thread has a much
smaller stack than a Simulator's, which runs on the Mac. Seen in a Debug build only. Whether a Release build
(TestFlight's) crashes the same way is T-10580's first step; if it does, opening the Builder canvas crashes the app on
a phone.

**E: AI preview sandbox (8 tests, AIPreviewSandboxTests).** (Corrected 12-23, from T-10581's phone run: this cause is 7 of the
8. The eighth, testAProjectNearTheSizeCapCrossesTheSessionWhole, fails with "The preview sandbox didn't answer", and why is
not known.) "The preview sandbox could not write the project's copy."
PreviewSandbox/PreviewSandboxRun.swift fails to create `temporaryDirectory/ai-preview/<id>/<project>` inside the
PyWidgetPreviewSandbox extension on the phone. The Simulator allows it. If this holds, AI Edit's preview cannot run on
a phone at all. T-10581.

**B and C: the repository is not on the phone (389 tests).** The largest: PromptDeskTests 35,
PremadeSettingsTests 33, ProjectManifestReaderTests 22, BuilderThemeTests 20, BuilderMovesTests 16 (CanvasFixtures
reads Tests/Fixtures/builder_canvas/ through `BuilderDesignReaderTests.pywidget`), TracebackFoldTests 10 and
PromptsCodecTests 10 (both crash on `try!`). The fix is in the tests, not the app: bundle the fixtures as test
resources, or skip on a phone with the reason. Simulator runs stay as they are. T-10582.

**D: `/var` and `/private/var` (7 tests).** ProcessKindTests line 24 compares `AppBundle.of(main).path` with
`Bundle.main.bundleURL.path`: on the phone one is `/var/containers/...`, the other `[local folder]`, the
same folder. The extension check before it (`isWidgetExtension`) passed. DeviceModulesSlice2Tests, BridgeFixtureTests,
ShortcutProGateTests, BridgeTests and WidgetIDTests have the same shape. ExtensionRuntimeTests asks `isExecutableFile`
of the app's own binary, which the phone's sandbox answers no. Test fixes, in T-10582.

**F: the test app never came to the front (12 tests).** EditorThemeCatalogTests 9, EditorSettingsThemeTests 1,
SendLaneTests 1 (the log says "editor warm-ups held: the app is not active") and the T-8025 die frames. The log has 92
"scene phase inactive" lines and no "active" one. devicectl reads the phone as unlocked with its screen on. Something
on the phone's screen likely holds the app inactive, the same thing as section 3. Not a test or app fault until the
phone is cleared.

### 2a. The G suites alone

Nine suites ran again by themselves at 10:19 PM ET (`--device -only-testing`): 491 run, 443 passed, 48 failed, 0 skipped.
The same tests failed as in the whole run, so they are not left over from its 91 crashes.

- **H, Simulator-only (25 tests alone: LaneChoiceTests 18, ExtensionLaneTests 7; 23 of them were G in the whole run).** The tests build ExtensionLane with
  `headroom: { 0 }`. LaneMargin.zeroIsUnknown (Shared/LaneGuard.swift) is true only under
  `targetEnvironment(simulator)`: a Simulator reads 0 free memory as "unknown, run it", a phone as "no room, refuse".
  So on the phone every run is refused (`oomGuard`, reason `refused`). The app is right; the tests should pass a real
  headroom. T-10582.
- **Not yet read (13 tests).** WidgetScriptSaveTests 4 (a deleted file's refusal kept its clock), WidgetRefusalMoveTests
  2, ConsoleModelsTests 2 (a renamed project lost its console; a new one of a deleted name showed its history),
  OutsideProjectTests 2, EditorToolingTests 2 (completion fell back from jedi), RunLogRecorderTests 1. They fail alone
  too. Some may be H or D seen again; ConsoleModels' is the one most likely to be the app's own. T-10582 reads each,
  and any that is the app's fault gets its own line.
- WidgetIDTests (8 alone) reads its vectors file from the repository: B and C.
- **Not run again, not yet read (8 tests of the whole run's G):** AIEditEntryTests, GalleryGetRunTests,
  OutsideProjectRunPathsTests, RunFileCheckTests, StateLooksTests and WidgetActionRequestTests 1 each, WidgetIDTests 2.
  T-10582 reads these with the 13.

### 2b. Unit suite, second run (T-10582, Idris, 12-21; brought up to date 12-29)

**12-29, most of the suite at ddf0f33090.** PyWidgetTests on the company iPhone SE, built from branch personal/a5. This
result comes from **two runs of the same build**, and together they are still not the whole suite. The first, 9:38 AM to 11:00 AM
ET, was ended by this Mac, which stops a background command after 90 minutes, the wait for the phone among them. The second,
11:09 AM to 11:25 AM, took the classes left, and was stopped because its time was up.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 2b. Unit suite, second run (T-10582, Idris, 12-21; brought up to date 12-29), scrolls sideways" data-n="5 6" style="--tw:920px" markdown="1">

| Run | Classes reached | Tests | Passed | Skipped | Failed on both tries | No result |
| --- | --- | --- | --- | --- | --- | --- |
| first | 510 | 7,861 | 7,800 | 46 | 9 | 6: the app ended in 5, 1 cut off by the stop |
| second | 86 | 1,199 | 1,134 | 20 | 42 | 3: the app ended in 2, 1 cut off by the stop |
| both, each test once | 593 of 609 | 9,057 | 8,933 | 66 | 51 | 7: the app ended in 5, 2 cut off |

</div>


**Not run on the phone on 12-29:** 16 classes (WidgetSetupTests, the four WidgetState... classes, WidgetStatusTests,
WidgetStepTimeoutTests, the four WidgetTap... classes, WidgetTilePlaceTests, WidgetWholeTapTests, WidgetWriterPassTests,
WrittenDateTests, ZoneProbeTests), the rest of WidgetScriptSaveTests after testASiblingOverTheLimitIsRefusedByNameBeforeAnyRead,
and ShowcaseFrontTests/testACoverIsItsWholePicture. That last one looked hung, but it was drawing its pages when the first run
was stopped: its log lines go on to the last second. Neither run left a result bundle that can be read, so their logs are the
only record, and the phone kept a report for one of the 5 endings.

The test changes named below have not run anywhere, so they are not in the branch: they wait as a patch with T-10582.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 2b. Unit suite, second run (T-10582, Idris, 12-21; brought up to date 12-29), scrolls sideways" style="--tw:790px" markdown="1">

| Tests | What it is | Where it goes |
| --- | --- | --- |
| AIPreviewSandboxTests/testAPreviewIsToldThePhonesWeek | the app's: a preview starts its week on Monday when the phone's starts on Sunday | T-14657 |
| BuilderDraftTests/testASaveLongerThanTheWaitKeepsTheCanvas, testClaudesDesignLandingWhileAnEditCompilesIsAskedAbout | the app's, by reading: Keep yours asks a second time and doesn't save; the cause is not proved | T-14662 |
| GallerySwitchTests/testSearchIsReadyToType | Back with the keyboard up leaves the list over the Gallery's front; the app or the test, not known | T-14668 |
| LocationCacheFollowUpTests/testTheDeepestKeptDataASaveAllowsStays (the app ended) | the app's: a kept file nested as deep as a save allows runs out of stack as it is written back. Seen again in a Mac program with the same code: on 512 KB of stack 100 levels hold and 150 don't, on 1 MB 250 hold and 300 don't; a save allows 400 | T-14670 |
| BuilderSteerStoreTests/testUndoAllGivesTheOthersChangesAloneByChance, PythonInBuilderTests/testSettingsHasTheWayToAdvancedOnlyWhileTheGateIsOpen (the app ended) | not known: no report on the phone. Both ended the app again as the first tests of the second run, so it is nothing earlier tests left behind | T-14671 |
| GalleryWellMarginTests/testEveryWellKeepsItsWordsOffTheEdges, testAWordNearTheEdgeOfAPictureDrawnToTheEdgeIsFound (the app ended) | the test's: it held every picture of the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> until its end. The phone's own report for the first: the app passed the 2,098 MB iOS gives it. The second has no report; the same cause is likely | T-10582, the patch |
| GallerySwitchTests/testNothingIsUnderTheBars | the test's: it asked for 20 points under the Show button, and a phone with a Home button has 8 | T-10582, the patch |
| PremadesTests/testTheBuiltAppHoldsTheTwelveAndTheirSharedModule | the test's: it didn't know the bytecode folder the app holds since T-12850 | T-10582, the patch |
| ProjectColorsTests/testTwoChangeTheThirdDoesNotAndUndoGivesBackEveryByte, ProjectWidgetListTests/testADeletedProjectsWidgetIsNoScriptToChooseAndASavedShortcutGoesOn, testScriptsOfOneTitleAreToldApartByTheirProjects | the tests': /var in one path and /private/var in the other (cause D) | T-10582, the patch |
| TestReportTests, all 41 | the test's: its own helper took /private off a folder that was there and not off a file not written yet, so its planted files went to the wrong place and every check after it missed them (cause D again). All 41 fail first at that one line, and 11 of them at later lines too | T-10582, the patch |
| ShowcaseFrontTests/testOrder | the test's, by reading: it lets two frames overlap by half a point, and on this screen, which rounds to half points, the title passes that by 0.053 of a point | T-10582, the patch |

</div>


Three more failed once and passed on the second try, and are counted as passed:
BuilderPreviewTests/testAWholeRunCallsEachDataFunctionLiveThenDrawsAndMeasuresItsTimeAndMemory (the memory measured grew by
2.6 MB where the function held 6; it depends on what the tests before it gave back),
ProjectLastRunsTests/testTheRowDrawsTheBadgeAtItsDrawingsCornerOnlyWithAnImport (the row's picture differed outside the
badge's corner, 367 points against 286) and TreeBackgroundTests/testTheHaloOfTheCornerClockIsTheFade (four points round the
clock a shade off, by 4 of 255).

Of the suites in the 12-21 table below, BridgeTests, ConsoleModelsTests, OutsideProjectRunPathsTests, PremadeSnapshotTests,
EditorToolingTests, GalleryGetRunTests, WidgetFolderAppNamesTests and WidgetIDTests had no failure, 3 of DrawRecordTests' 4
skip with their reason and the other passed, and AIPreviewSandboxTests has only the one of the week. RunLogRecorderTests' 74 all passed.
ExtensionRuntimeTests' look for the app's own binary passes on the phone with `fileExists`.

**12-21, whole:**

`python3 tools/xc_device.py ask T-10582 PyWidgetTests` on the company iPhone SE, branch personal/b3 at ae60cf311c, 8:57 AM to
9:21 AM ET: **5,449 run, 5,375 passed, 24 failed, 49 skipped** (the first survey: 5,437 run, 518 failed, 11 skipped). The
same code passed on the Simulator (the MacBook runner, J-20261221-0902-land-chk-a5ab71-3-554383): 5,451 executed, 5
skipped, 0 failures. Tests that read the repository by path now read the bundle's `repo/` copy (TestRepo, with its own test
that the copy exists); a test whose subject is the repository itself (the app's Swift sources, the saved evidence shots,
the source asset catalog) skips on a phone with its reason. The 49 skips are those, plus the ones the Simulator also skips.

The 24, by cause:


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 2b. Unit suite, second run (T-10582, Idris, 12-21; brought up to date 12-29), scrolls sideways" style="--tw:1124px" markdown="1">

| Cause | Tests | What it is | Where it goes |
| --- | --- | --- | --- |
| E | 8 AIPreviewSandboxTests | the preview sandbox cannot make its folder on a phone (mkdir errno 1) | T-10581, as before |
| D | 3 BridgeTests (testPreviewRunWritesNoAppGroupFile, testRefreshTakesOnlyTheTreeNamedByTreeSeq, testT0753TheSinkMakesOnlyAPremadesFolder), WidgetFolderAppNamesTests 1, WidgetIDTests 1 | the temporary folder is [local folder] and the code under test names it /var/...; T0753 also read ExtensionLane.swift from the checkout | fixed in 2a5b810c3b (one resolve of the folder after it exists; the source read skips on a phone); not yet run on the phone |
| skip read as failure | DrawRecordTests 3 | `try XCTUnwrap(try extensionSources()[...])`: the autoclosure turns the skip into a failure | fixed in 2a5b810c3b (scan outside XCTUnwrap); not yet run on the phone |
| open | ConsoleModelsTests 2, OutsideProjectRunPathsTests 1, PremadeSnapshotTests 1 (clock labels) | the first three still fail after the earlier setUp that resolves links; the clock test finds no "6 PM" label on the phone | board line "Read the phone's four remaining path and clock failures" |
| open | EditorToolingTests 2 | completion falls back from jedi on a phone | board line "Make jedi completion work on phones" |
| open | GalleryGetRunTests 1 | 8 result mismatches, unread | board line "Read GalleryGetRunTests' phone failure" |

</div>


BridgeTests/testT3364DistanceDrawsInTheGalleryAndAsAWidget, testT3364ProgressDraws... and testEachPressReplaysItsFrames...
failed the first try and passed the second (xc.sh's own rerun): the gallery tile's preview came back "failed", no tree.
They are counted as passed; if they come back red on a quiet phone they get a line of their own.

The earlier "13 not read" of section 2a: ConsoleModelsTests 2 and EditorToolingTests 2 are above, still red; the others
(WidgetScriptSaveTests, WidgetRefusalMoveTests, OutsideProjectTests, RunLogRecorderTests, AIEditEntry, RunFileCheck,
StateLooks, WidgetActionRequest) passed this time. Cause H (LaneChoiceTests, ExtensionLaneTests with headroom 0) passed.

Host side, this slice: `tests/widgets/test_state_words.py` holds the shipped targets only (the test bundle's copy of
state-tokens.json is for WidgetFaceRuleTests); all 26 host suites pass under python3.13 (merge.sh's HOST_PY); under the
machine's python3.15, bridge and tooling go red for reasons that are not this branch's (3.15 lazy imports).

### 3. PyWidgetUITests (UI): blocked at its start

Two tries, 10:15 PM (the owed checks: LayoutDesignerUITests, the two WidgetKitCheckTests, HomeScreenGuideLookUITests) and
10:16 PM ET (LayoutDesignerUITests alone). Both ended about 60 s in, before any test began: "The test runner failed to
initialize for UI testing. (Underlying Error: Timed out while enabling automation mode.)". The runner never got control
of the phone, so nothing in the tests can change that.

Likely cause: a passcode. The plan's list (ops/plans/T-6663-device-tests.md section 8) asked for the passcode off; the
Investors' update says "passcode set". With a passcode, turning on UI automation may ask for it on the phone, and a
prompt left on the screen would also keep the app inactive (section 2, F). That is a reading, not something seen:
nobody here can see the phone's screen.

**For the Investors (one step at the phone):** look at the phone's screen for a prompt and answer it, or turn the
passcode off (Settings, Touch ID & Passcode, Turn Passcode Off), as the plan's list asked. Then the UI suite and every
check in section 1 can run with no one there. The company does not enter passcodes or answer prompts on the phone
(rule 7: no human check is bypassed).

### 3a. PyWidgetUITests on the phone, 12-20

The automation block is gone: on 12-20 the runner took the phone and the tests ran. Same copy and build path as above,
rebuilt for the phone at 8:38 AM to 8:55 AM ET (`build-for-testing`, exit 0), then run in shards with
`test-without-building` (the whole suite at once would outrun a single run's time).

- **Shard 1 (9:12 AM to 9:23 AM ET):** LayoutDesignerUITests and HomeScreenGuideLookUITests. Bundle: 25 run, 24 passed,
  1 failed, 0 skipped. (xc.sh's "26 executed, 2 failures" counts the failed test's retry.) The one failure is
  `LayoutDesignerUITests/testADoubleTapFromProjectsOpensTheBuilderOnARealDesign`: "app.pywidget crashed", both tries.
  The log puts it at the double tap on a design's cell, the step that opens the Builder canvas: the app stopped
  before `builder.canvas` appeared. That is where T-10580's stack overflow is (section 2, A), in the same Debug build.
  Not proven by a stack: the phone kept no crash report for it (its newest PyWidget report is from 12-19, 11:20 PM).
  So on a phone, a Debug build crashes when it opens a real design in the Builder, which raises the stakes of
  T-10580's first step (does Release crash too?).
- HomeScreenGuideLookUITests passed with the app drawn on screen, so the "never active" reading of cause F (section 2)
  was the phone's state on 12-19, not the app's. The 12 F tests are to be run again.
- **Shard 2 (9:24 AM to 9:27 AM ET):** WidgetKitCheckTests. Bundle: 49 run, 0 passed, 18 failed, 31 skipped. 17 of the 18
  stop at their first line, "no group.app.pywidget folder on this Simulator": the blocker section 1 predicted is
  confirmed. `appGroupFolders()` climbs from the runner's home to a Simulator's `Shared/AppGroup`, which a phone does
  not have. The 18th (testTPremadeDrawsPaperInLightAndStudioGreyInDark) reads pro-flags.json from the repository by
  path: cause C. The 31 skips are each test's own guard (TAP_STAGES and the like) and are not passes. Simulator-only
  test assumptions, not app faults; none of these tests reached a widget. Every Home Screen widget check, T-8088's and
  T-8943's included, waits on a phone-capable app group reader (new line proposed, section 4).
- **Shard 3 (9:30 AM to 10:21 AM ET, 11 classes: AIEdit*, Acknowledgements, AddWidget, AppPicturesMore; the first 14 minutes
  waited for another xcodebuild):** 40 executed, 3 skipped, 26 failing tests (xc.sh counts retries as failures), so 11
  passed. Readings, not proven causes:
  - Reading repository files or writing into the repository by path from the phone, 9 tests: AcknowledgementsUITests
    (Acknowledgements.json not found), AppPicturesMoreUITests (the premade catalog's `_header`, "no permission to save
    app-guide-shots"). Cause C again: the runner's file paths do not exist on a phone. Test assumptions, not app faults.
  - AddWidgetTests, 7 tests: the console shows "Python 3.15.1 ready (0.3 s)" and never "Finished"/the run text within 20 s
    (testConsoleRuns, the input tests also find no keyboard focus or no "stop" button). Could be the app, the phone or
    the tests: not read yet, needs one look at a screenshot from the result bundle.
  - AIEdit* (10 tests, the keyboard and Settings screens): "Settings never drew its rows", "Send should put the keyboard
    away", no change card. 87 lines in the log mention keyboard, passcode or inactive. Not read yet.
  Log: logs/s3.log and ops/runs/xcodebuild-20261220-093040.log in scratch (the repository copy of the log is not kept).
- **Shard numbers and groups.** From here on a shard is its group in scratch `shards.txt` (class, group, test count).
  The survey's shards 1 and 2 were the owed checks and WidgetKitCheckTests. Its "shard 3" was shards.txt **group 2**.
  **Group 3 has never run:** AppPicturesUITests and 17 Builder* classes, BuilderCanvasUITests among them, about 44
  tests. The 12-20 chain (`runshards.sh 4 5 6 ...`) began at group 4. Groups 4 and 5 ran. Group 6 was stopped by SIGTERM at 11:13 AM ET,
  about six minutes into ExamplesUITests (it began 11:07 AM), and has no result. Group 11 is ZZDeleteControlUITests alone, because the runner leaves
  WidgetKitCheckTests out (shard 2 ran it).
- **Shard 4 (group 4, 10:23 AM to 10:50 AM ET):** 18 classes, BuilderFiles to ChessLayersPlay. 40 tests run, 0 passed,
  40 failed, 0 skipped (distinct tests in the log; xc.sh's "42 executed" counts retries). Three causes, read from
  each failure's message and the steps before it. This shard's result bundle is gone from DerivedData, so
  there are no screenshots.
  - **+ opens no New Project sheet, 28 tests: real bug candidate, new line T-11022.** BuilderFilesUITests 2,
    BuilderLayerListUITests 8, BuilderLayoutUITests 6, BuilderReadyMadeUITests 1, BuilderRowSettingsUITests 2,
    BuilderTextFitUITests 1, BuilderThemeUITests 8. Each taps `newProject` (the tap is synthesized, and the app is idle). It
    then waits 10 s for the sheet's `product.widget` row, which never comes. The digest still shows Projects, no sheet, alerts
    0. Shard 3's one + tap (AIEditPanelUITests) did the same. No tap on + has opened the sheet on the phone yet.
    Nothing on this path reads the repository or the app group, so no Simulator-only reason is known. The widget row
    is the sheet's first, so the small screen does not hide it. App fault (the sheet never presents on a phone) or
    test fault (the tap lands off the button): T-11022's first step tells them apart.
  - **The app crashed opening the Builder canvas, 10 tests: cause A, T-10580.** BuilderFunctionScreen,
    BuilderGaugeValue, BuilderLayerData, BuilderList, BuilderOutline, BuilderParts 2, BuilderSavedState, BuilderShape,
    BuilderValueFormat. In every one, "app.pywidget crashed" came right after the tap on `builder.edit` (BuilderList: on a project card)
    while it waited for `builder.canvas` or `builder.leave`. That is shard 1's crash and the unit suite's cause A, in the same Debug build.
  - **Chess, 2 tests, not yet read.** ChessDesignUITests and ChessLayersPlayUITests: the Gallery's Get, then Open, made the
    copy's game widget (`project.widget.chess`) but not its layers widget (`project.widget.board`) within 15 s. On a
    375 x 667 screen the second widget row may simply be below the fold of a lazy list (a test assumption), or the copy may
    lack it (the app's fault). Read with a screenshot at the next run.
  - Log: logs/s4.log and ops/runs/xcodebuild-20261220-102334.log in scratch.
- **Shard 5 (group 5, 10:50 AM to 11:06 AM ET):** 12 classes. 45 tests run, 33 passed, 6 failed, 6 skipped (xc.sh: "51
  executed", retries counted). Passed whole: CompletionUITests 10, ConsoleDeleteKeyUITests 1, ConsoleToggleUITests 2,
  EditorCaretUITests 3, EditorPagePreviewUITests 1, EditorSettingsUITests 2. ConsoleEditorUITests 8 of 9,
  EditorGateUITests 5 of 5 run, DataTestUITests 1 of 3.
  - **ControlCenterTests, 2 tests: Simulator-only (the app group finder).** "no group.app.pywidget folder on this
    Simulator", the same as shard 2. It waits on the app group reader with WidgetKitCheckTests (section 4).
  - **DataTestUITests, 2 tests: cause A, T-10580.** It crashed after `builder.edit`, waiting for the canvas.
  - **ConsoleEditorUITests/testFailedRunShowsAFoldedTracebackWhoseFramesOpenTheirLines, not yet read.** Python said
    "ready", Run was tapped, and no traceback card came within 20 s. This is the same pattern as shard 3's AddWidgetTests, where
    the console never shows the run's end. A run from the editor may not finish on the phone, or may finish too slowly for 20 s.
    That would be the app's fault if it holds, so it is read before it is filed.
  - **EditorThemeMakerUITests, 1 test, not yet read.** "no Editor theme row" (`settings.theme`) in Settings. It is the
    same pattern as shard 3's AIEdit "Settings never drew its rows". The row may be below the fold of a lazy list on the
    small screen (a test assumption). SettingsUITests in group 9 should tell.
  - **Skips, 6, not passes:** EditorBenchUITests 1 (the <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G1</span> bench runs from its script), EditorGateUITests 5 (4 "iPad
    hardware-keyboard gate", 1 "no hardware keyboard"). Each is the test's own guard.
  - Log: logs/s5.log and ops/runs/xcodebuild-20261220-105011.log in scratch.
- **Shard 6 (group 6, 8:14 PM to 8:54 PM ET, run alone with `runone.sh 6`):** 8 classes. 45 tests run, 17 passed, 25
  failed, 3 skipped (distinct tests; a test that passed on its retry counts as passed). Passed whole:
  GallerySearchUITests 5. GalleryUITests 9 of 15. ExamplesUITests 3 of 16 (the case-file check, opening an example
  from Projects, and testTextCleaner, which passed on its retry).
  - **Run tapped at once does nothing, 14 tests: real bug candidate, new line T-11044 (cause R).** ExamplesUITests:
    10 of 11 replays ("input() 1 of N never asked" or "prompt 1 of 3 never came", and the console holds only "Python
    3.15.1 ready") and 3 T4187Seen tests ("run 1 did not start", "no bill prompt", "no Stop button in run 1").
    HUDHitTestUITests: the console still reads "ready". Each taps Run within about half a second of "ready". Tests that
    typed first and then ran passed (shard 5: ConsoleEditorUITests' print(1), ConsoleToggleUITests). testTextCleaner
    failed once and passed on its retry. So the reading is that an early Run tap is lost, not that Python fails. Shard 5's traceback test and shard 3's
    AddWidgetTests have the same shape, and T-11044 reads them with these.
  - **The app group finder, Simulator-only, 6 tests:** FailedBuilderMarkUITests 1, HabitsFocusUITests 3,
    HoldProbeUITests 2 ("no group.app.pywidget folder on this Simulator").
  - **Cause C, 1 test:** GalleryUITests/testScrollingTheWholeGalleryRunsNoTile reads the premade catalog from the
    repository (RepoPremadeCatalog.swift:22, "The file ... couldn't be opened").
  - **The Gallery's Get copy, 3 tests, not yet read:** testGetPutsTheItemInProjects ("no countdown.py in the copy"),
    testGetTwiceMakesNoSilentSecondCopy ("not the Countdown copy's page"), testAGotCopyRunsAnEditAndSurvivesARelaunch
    (the edit is not in the editor after a relaunch, 10 s). Shard 4's two Chess tests (the copy lacked its layers widget)
    may be the same cause: a Get copy on the phone missing files. If a screenshot confirms it, that is the app's fault.
    One line for all five is to be filed then.
  - **GalleryUITests/testLargeTextGivesMenusAndOneTileARow, 1 test, not yet read:** "not on screen after 12 drags"
    for the Countdown tile at a large text size, on the 375 x 667 screen. Likely the test's drag count, which was set on a
    taller Simulator.
  - **Skips, 3, not passes:** ExtensionMemoryTests 2 (measurement runs from run-ext.sh), GalleryUITests' every-premade
    shots (its own guard).
  - Log: logs/s6.log and ops/runs/xcodebuild-20261220-201425.log in scratch.
- **Shard 7 (group 7, 8:55 PM to 9:23 PM ET, `runone.sh 7`):** 16 classes. 44 tests run, 18 passed, 14 failed, 12
  skipped (xc.sh: "58 executed", retries counted). Passed whole: LaneWarmWindowTests 6, LayoutShortcutUITests 3,
  LauncherTapUITests 2, LauncherEditorUITests 1, KeyRowLargeContentUITests 3 of 3 run. HomeScreenEditModeUITests 2 of 4.
  ImportHintUITests 1 of 3.
  - **The app crashed opening the Builder canvas, 5 tests: cause A, T-10580.** NewProjectLayersUITests 2 and
    NewWidgetLandingUITests 3. In each, Create was tapped on the New Project sheet and the app crashed while the Builder
    opened. So on the phone (Debug), making a new widget the ordinary way crashes the app.
  - **An early tap lost, 3 tests: cause R, T-11044.** InputHoldUITests 2 ("input() never asked") and
    ImportHintUITests/testImportNumpySaysItNeedsCompiledCodeWithNoButton (no traceback card after the run).
  - **T-11022, not settled:** in NewProjectLayersUITests the toolbar + did open the sheet once, about 40 s into the
    test. The empty-state + (`emptyNewProject`) opened it at t = 4.4 s, about as early as shard 4's failed toolbar taps
    (t = 4.2 s). So timing alone does not separate them. Two causes are still open: an early tap lost (cause R) and the
    toolbar button itself. The notes queued on T-11022 and T-11044 at 21:1x say the cause is shared, which is more than
    this shows.
  - **The app group finder, Simulator-only, 2 tests:** NewProjectChooserTests 1, ImportHintUITests 1.
  - **HomeScreenGridUITests, 1 test: a measurement, not a fault (T-8656).** "375x667@2 is unmeasured in
    HomeScreenGridTable". The test did measure the phone's Home Screen: icon widths and heights, the dock at x 26, 112,
    199 and 285 with tops at 589, and two widgets at 150 x 173.5. The full `T-7492 GRID` line is in the log, ready for the
    table.
  - **HomeScreenEditModeUITests, 2 tests, not yet read:** "the Home Screen did not enter edit mode" (light and dark). The
    test long-presses SpringBoard, and a phone may need a longer press or show a menu first. Likely a Simulator
    assumption. Read with a screenshot.
  - **LaneReadoutUITests, 1 test, not yet read:** no `editor.lane` strip within 30 s under a code widget's script. The
    strip is filled when a run ends, so this may be cause R too.
  - **Skips, 12, not passes:** LauncherWindowsUITests 8 and KeyRowLargeContentUITests 1 (iPad only),
    LargeContentViewerUITests 2 (TEST_RUNNER_LCV_SHOTS unset), InvisibleScreenshotUITests 1 (needs a seeded library).
  - Log: logs/s7.log and ops/runs/xcodebuild-20261220-205539.log in scratch.
- **Shard 10 (group 10, 9:24 PM to 9:30 PM ET, `runone.sh 10`; run before groups 8 and 9 because they would not end before the reply):**
  15 tests run, 14 passed, 1 failed, 0 skipped. ShotPixelsTests 9 of 9 and TokenReadTests 5 of 5 passed.
  TestAnimationRateUITests/testTheRateRowReads30AndChoosing60SavesItForTheWidget (T-7042) stopped at its first line on the
  app group finder: Simulator-only. Log: logs/s10.log and ops/runs/xcodebuild-20261220-212438.log in scratch.
- **Shard 11 (group 11, 9:48 PM ET):** ZZDeleteControlUITests, 1 run, 0 passed, 0 failed, 1 skipped by its own guard (a
  control run, set by an environment variable). xc.sh exits 65 on a run where every test skipped. Not a pass.
- Still to run on 12-20: group 3 (about 44 tests), group 8 (9 classes) and group 9 (9 classes). Groups 3 and 8 have run since
  (sections 3c and 3d); section 3e has what is left.

### 3b. The failures run again with the Game Center wait (12-21, T-11029)

Evan signed the phone in to Game Center and wrote at 8:26 PM ET on 12-20 (#503 c7898619078) that the tests were tapping
its "Signed in as" banner. When he signed in is not known, only that it was before 8:26 PM. Shards 4 and 5 ran from 10:23 AM
to 11:06 AM that morning, and no 12-20 log mentions Game Center. So the banner is not shown to be the cause of any one
12-20 failure. What is known is what the same tests do when every launch waits 5 s first.

This copy is branch T-10497-guard: personal/a79 (53c6e21605) plus T-11029's four test-only commits (6afdbb55f5,
0b34b42c57, 9c1ed4699c, 90d2a3fb00). On a phone, each `launch()` from `.pywidget()` waits 5 s and prints "T-11029 Game
Center: settled 5 s after launch". Rebuilt for the phone 12:04 AM to 12:25 AM ET (`build-for-testing`, exit 0), then run with
`test-without-building`. Each run's log has the settle line on every launch, so the wait was in force.

**Run A (12:26 AM to 1:06 AM ET): the failures whose cause was open.** 56 tests (every 12-20 failure from shards 4 to 7
and 10 except the known-cause ones, plus InputHoldUITests). 18 passed on their first try, none passed only on a retry,
and 38 failed both tries. 91 settle lines. Log: ops/runs/xcodebuild-20261221-002610.log in scratch.

- **T-11022 did not come back: 28 of 28.** On 12-20 these 28 tests never got the New Project sheet from +. Now every
  one got it, typed a name, tapped Create, and then "app.pywidget crashed" while waiting for the Builder
  (`builder.leave` or `builder.canvas`). That is cause A, T-10580, the crash already seen in shards 1, 4, 5 and 7. The
  28 are BuilderFiles 2, BuilderLayerList 8, BuilderLayout 6, BuilderReadyMade 1, BuilderRowSettings 2, BuilderTextFit
  1 and BuilderTheme 8. So "+ opens no sheet on a phone" is not shown to be an app fault. A tap made soon after launch
  was lost, whether to the banner or to the app still starting. T-11022 can close as a test-timing cause if its owner
  agrees. These 28 now count with T-10580.
- **T-11044 did not come back: 18 of 18.** These tests tapped Run within about half a second of "ready" on 12-20, and
  the run did nothing. Now all passed on their first try: ExamplesUITests 13 of 13 (the 10 replays and the 3 T4187Seen
  tests), HUDHitTestUITests 1, InputHoldUITests 2, ImportHintUITests/testImportNumpy... 1, and
  ConsoleEditorUITests/testFailedRunShowsAFoldedTraceback... 1. So "Run does nothing on a phone" is not shown to be an
  app fault either. With the launch wait, the early Run tap is no longer lost. T-11044 can close the same way.
- **Still failing, the same as 12-20 (10 tests). None is the banner, and each stays as it was read:**
  - ChessDesignUITests and ChessLayersPlayUITests: "the copy has no Chess layers widget".
  - GalleryUITests: testGetPutsTheItemInProjects ("no countdown.py in the copy"), testGetTwiceMakesNoSilentSecondCopy
    ("not the Countdown copy's page") and testAGotCopyRunsAnEditAndSurvivesARelaunch (a 10 s wait). With the Chess
    two, that makes five tests where the Gallery's Get copy on the phone looks short of files. This is now the likeliest
    real fault left from the survey; it needs one screenshot and its own line.
  - GalleryUITests/testLargeTextGivesMenusAndOneTileARow: after 12 drags the Countdown tile (390 points tall) is at y 404
    to 794, and the visible part is y 208 to 667. It would fit if scrolled further, so the likely reading is still the
    test's drag count, set on a taller Simulator. Not yet confirmed.
  - EditorThemeMakerUITests: "no Editor theme row" (`settings.theme`). SettingsUITests (group 9) is still to tell.
  - HomeScreenEditModeUITests, 2: "the Home Screen did not enter edit mode" (light and dark).
  - LaneReadoutUITests: no `editor.lane` strip under the widget's script, with the Builder's toolbar on screen.
    It is not cause R after all, since Run now starts.

**Time on the phone and in the Simulator.** CompletionUITests' 10 tests took 173.5 s on the phone on 12-20, with no
wait, and 186.7 s in the MacBook's Simulator (job J-20261219-1336-xc-test). The tests themselves run about as fast on
the phone. What the phone adds is a full build of about 20 minutes per change (12:04 AM to 12:25 AM tonight, with the mini's
load at 24 to 40), one phone at a time, and now 5 s per launch, about 8 minutes over run A's 91 launches.

### 3c. The phone again on today's main (12-22)

Evan, 8:07 AM ET (#503): use the phone for anything helpful. Copy settled on main 9bc4a10f42, which has T-10580's stack
fix, T-11029's launch wait and T-10582's first part. Built for the phone 8:16 AM to 8:24 AM ET (exit 0), and once more 8:41 AM to
8:49 AM with the test fixes below; every run after that is `test-without-building`.

**What a phone result is.** One iPhone SE (3rd generation), iOS 27.3, 375 x 667 points at 2x, a Debug build started by
XCTest. It shows what Python, the app and iOS do on real hardware. It isn't a Release build, a person's tap, or a check of
a larger iPhone. A layout that differs from the iPhone 17e's isn't a bug by itself; words cut or broken are.

**The test assumptions fixed (ccb4437af5).** The UI tests now carry a copy of the repository files they read, under
repo/ in their bundle (TestRepo, as T-10582 did for the unit tests), and on a phone write their pictures to a temporary
folder. 63 App Group lookups in 26 files go through one `WidgetKitCheckTests.appGroup()`, which skips on a phone with its
reason until section 5 is decided. Eight Builder test files kept 34 points clear for a home indicator the SE doesn't
have, so a list's last row could never be reached: `XCUIApplication.listFloor`. Five of them also dragged by half of a
short list at a time and gave up too soon (905f54811a).

**The unit suite, whole (9:08 AM to 9:33 AM ET, ccb4437af5): 5,564 run, 5,498 passed, 10 failed, 55 skipped, 1 expected
failure.** 24 failed on 12-21, 518 on 12-19. The 10:

- AIPreviewSandboxTests, 8: T-10581, still open. The preview can't make its folder in Library/Caches (errno 1).
- AIEditRegisterTests, 1: a test assumption, new since T-9951. It reads the Gallery's source, which a phone doesn't
  have. That comparison is now its own test and skips on a phone; the rest of the old test runs there.
- RunLogRecorderTests/testTheBreakerReadsOnlyTheNewestRows, 1: the system killed the test app as this test began, 20
  minutes into the run. The run left no crash or memory report, so the reason isn't known. Not run again alone yet.

**Run 1 (8:25 AM), run 2 (8:32 AM), run 3 (8:49 AM).** BuilderChartUITests' older test passed (92 s): the Builder opens and
draws bars, a line and a ring. LayoutDesignerUITests passed whole. The new chart test failed twice on its own reach
(the two fixes above) before run 3a.

**Run 3a (9:36 AM to 10:03 AM ET, 905f54811a): 20 run, 15 passed, 3 failed, 2 skipped** (one iPad only, one App Group).
AppPicturesUITests, 11 of 11: the acknowledgements, editor, console, prompts and Pro pages, also at the largest text size,
are whole on the SE's screen.

- **A real fault: the + panel in the Builder is cut off on the iPhone SE.** Its title, the line that says where a layer
  goes and its Layers and Connect tabs are above the visible part, and the test could not reach Connect
  (BuilderAddConnectUITests/testALayerIsAddedFromEachGroupWhereThePopoverSays, twice). The panel is always 470 points
  tall (`BuilderAddPopover.swift`), and the SE leaves about 311 under the +. The Theme panel is built the same way, 440
  points tall. Section 4 has the line.
- BuilderBindingsUITests: a test assumption. Once Date as is reached, the drawing has left the SE's short list, and the
  test read it there. It now goes back up first. Units, the note and the icon changed the drawing before that.
- The new chart test: bars with a gap, room above and the goal behind, then a dashed line edge to edge, all drew and
  held (T-9961, T-9892; looked at). The ring wasn't reached: the test typed its goal after the one kept from the bars.
  It now clears the field first.
- BuilderAddConnectUITests/testConnectingANewDataFileShowsItsValue passed on its second try. The first tapped Make Data
  File while the form was still moving. It now waits for the form to rest.

**Run 3b (10:10 AM to 10:36 AM ET, 905f54811a): 18 run, 14 passed, 3 failed, 1 skipped** (iPad only).

- **A real fault: Run breaks into "Ru / n" in Code's file bar** when the Read only tag is beside it (every shot of a
  locked widget.py, light and dark). The two-line button makes the bar 6.5 points taller, and that is what
  BuilderCodeViewUITests/testT10083FoldedSharedStageTheLockedWidgetPyTakesTheScreen measured as "something sits between
  the file bar and the code". The same check on a file without the tag passed. The test stays as it is and should pass
  with the fix. Section 4 has the line.
- BuilderCodeViewUITests/testLayersAndCodeTheFileMenuAndDiscardPutsACodeEditBack: **not settled.** The tap on
  sources/rain.py in the file menu closed the menu and opened nothing, both tries. The run doesn't show whether the tap
  missed the row or the app ignored it. The test now says where the row was and what the bar held. Not run since.
- BuilderCanvasUITests/testEveryMoveByAccessibilityElementsAlone: a test assumption. The Move menu is longer than the
  SE's screen, and Move to… is below its visible part. The test now scrolls the menu. Not run since.

**Run 3c (11:06 AM to 11:43 AM ET, 6d457d9aea): 94 run, 83 passed, 10 failed, 1 skipped.** Two unit classes, the tests fixed
after 3a and 3b, and the rest of group 3.

- **T-9961 and T-9892 are settled: the new chart test passed** (395 s), bars, line and ring, on the canvas and in the code.
  Looked at: the ring is wider and smaller after its two settings. The Home Screen widget isn't part of it.
- **The cut Add panel again, in three tests:** BuilderConnectSheetUITests/testAReadyMadeRowIsConnectedFromTheConnectTab (the
  tabs), BuilderComponentsUITests (the last entry, Online game, never comes whole into view: the panel is cut at its foot
  too) and BuilderEditingRoomUITests/testRowsAtTheDefaultTextSize (the Row entry, at y 688 on a 667-point screen, counts as
  shown and can't be tapped). They stay as they are and should pass with that fix.
- **A real fault, not explained: the file menu loses the tap.** The same BuilderCodeViewUITests test, both tries again. The
  sources/rain.py row was at y 204 to 246, could be tapped, and the tap landed on it; the menu closed and the bar still
  says widget.py. The same test passed on the MacBook's iPhone 18 Pro Simulator (402 x 874) in three jobs of 12-21 and
  12-22, so it is this screen or a real phone, and the runs don't tell which. The test now tries the other file and this one again, to tell a lost tap from a file that won't open.
- **A small real fault: a data file's failed test is out of sight.** In Connect a data file, at the sheet's first height on the
  SE, the refusal and its Open in Code are under the pinned Run Test Again button, so after a failed test only the button's
  words change (BuilderConnectStepsUITests). The test now scrolls to them.
- RunLogRecorderTests/testTheBreakerReadsOnlyTheNewestRows: the system killed the test app in it again, so it is this test
  and not the long run. No reason is in the run. Its loop now frees what it reads at each turn, which tests one guess.
- Test assumptions, fixed and not run since: BuilderBindingsUITests (Ground has been a menu since T-8552, on every device; the
  scroll fix of 3a worked), BuilderCanvasUITests (Delete is also below the visible part of the Move menu),
  BuilderConnectSheetUITests at the largest text size (its drag began off the screen), and BuilderEditingRoomUITests at the
  largest size (no row fits under the unfolded stage on 667 points; the app opens with it folded, and that is counted now).
- Passed: BuilderDisplaysAndSizes, BuilderValueZoneSeen (a clock in Tokyo time, looked at), AppOpenCountSeen, GameCenterLaunch,
  AIEditRegisterTests, BuilderAddConnect's data file on its first try, and two of BuilderEditingRoom's four.

### 3d. The seven fixed classes and group 8 (12-23)

Built for the phone 12:44 PM to 12:58 PM ET on 506aac42f5 with the test edits of 94e048d743 (exit 0), then one run, 1:25 PM to 2:19 PM
ET: 127 run, 103 passed, 7 failed, 17 skipped. A failure here failed both its tries. The session was stopped just after the last test, so the result
bundle has no summary and the counts are read from Xcode's own log of that run, which ends with every suite closed. The whole
unit suite on the Simulator (the MacBook's J-20261223-1309-land-chk-a5ab71-3-595b50) at 94e048d743: 5,783 run, 0 failed, 6
skipped.

**The seven classes.**

- RunLogRecorderTests (unit), 72 of 72 passed, testTheBreakerReadsOnlyTheNewestRows among them (10 s). The system had killed
  the app in it on both 12-22 runs; emptying the pool each turn was a guess, and it held.
- Passed: BuilderBindingsUITests; BuilderConnectStepsUITests; three of BuilderEditingRoomUITests' four, the largest text size
  among them; BuilderCanvasUITests' refresh button; seven of BuilderCodeViewUITests' nine.
- **A real fault, its cause found: a file in a project's folder doesn't open on a phone (T-12443).** After sources/rain.py
  failed again (both tries), the test picked rain_words.py from the same menu and it opened, then sources/rain.py, and it
  didn't: no tap is lost, the file is refused. `ProjectStore.namesUnderRoot` looks for the root's path at the front of the
  file's. On a phone the root is /var/mobile/... and a listed project [local folder], and Foundation's resolving
  drops the /private, so neither spelling matches and the store takes the folder for one outside the project. The same
  function run on the Mac with /tmp and /private/tmp gives nothing too. The refusal's own words weren't seen on the phone. By
  the code, saving such a file is refused the same way; that was not run.
- Known faults, still there: Run's word broken in Code's file bar (6.5 points, T-12388), and the cut Add panel (T-12003) in
  BuilderConnectSheetUITests/testAReadyMadeRowIsConnectedFromTheConnectTab and
  BuilderEditingRoomUITests/testRowsAtTheDefaultTextSize.
- Test assumptions, fixed: BuilderCanvasUITests' Move menu (its drag began under the screen's edge) and
  BuilderConnectSheetUITests at the largest text size (the half-height sheet has less than one row of room under its tabs;
  the test now opens it fully by its grabber). Not run on the phone since (section 3e).

**Group 8.**

- PremadePageUITests, 19: 6 passed, 13 skipped (11 on the App Group, 2 because only a person answers the location question).
  Its setup used to stop the whole class on the App Group; now only the tests that read it skip.
- PackagesFilesUITests, 2: skipped. Both put files into the Files app through the Simulator's own folder.
- ProPremadeCopyUITests 2, ProjectConsolesUITests 1, ProjectLastRunsUITests 2, ProjectPageUITests 2: all passed.
- ProjectSetupUITests, 7: 5 passed, 2 skipped on the App Group. Each held premade got from the Gallery drew on Setup and
  opened on Layers (one test, 9 min 41 s).
- ProjectBrowserUITests, 1: failed, a test assumption. With a folder's row on top, the Notes card is below the SE's
  screen and the lazy grid doesn't hold it. The test now scrolls to each card. Not run on the phone since (section 3e).

### 3e. What has not run on the phone, or is owed a rerun (12-23)

Nothing here is a pass, and nothing here is filed as an app fault. "Rerun owed" means the last run was before T-11029's
Game Center wait or before T-10580's stack fix, so its failures aren't trusted. Counts are the tests in each class today.
T-12476 carries this section, with the exact runs; T-12477 carries what is blocked on the App Group.

**The commands**, from the root of the work copy (`xcodegen generate` in pywidget/ios first). One build, then one line a run,
the classes of each run as T-12476 lists them:

```
tools/xc_run.sh T-12476 --device --by Idris --out LOG -- -project PyWidget.xcodeproj -scheme PyWidget build-for-testing
tools/xc_run.sh T-12476 --device --by Idris --out LOG -- -project PyWidget.xcodeproj -scheme PyWidget -resultBundlePath BUNDLE -only-testing:PyWidgetUITests/CLASS [one for each class] test-without-building
```

**Tried on 12-23, nothing ran.** The app and tests were built for the phone 2:38 PM to 2:47 PM ET (469b929cff, exit 0). The run of
group 9 and the three fixed tests was then asked for from 2:48 PM on; it waited for the phone and the Mac's one Xcode slot
behind other tasks' phone runs, and ended at 3:38 PM with exit 75, "phone busy ... not run". Asked again at 3:38 PM, behind the
new build's phone check (T-12333), and taken back unrun.

**Never run on the phone: 14 classes, 73 tests.**

- ProPaywallUITests, 9: last and alone, since StoreKit could leave a sign-in sheet up. That sheet is a person's to answer.
- Group 9: ProjectsTransferUITests 1, ProjectsUITests 1, PromptFormAX5UITests 2, RatingRequestUITests 1, RunLogUITests 5 (all
  should skip on the App Group), SceneWindowsUITests 6 (iPad windows; 5 should skip), ScrollSmoothnessUITests 1,
  SettingsUITests 15, ShellUITests 9.
- Classes that came to main after the groups were made: BuilderLayerPanelUITests 10, BuilderTestRunUITests 5,
  ProjectPartsListUITests 4, GallerySeenUITests 4 (skips without TEST_RUNNER_GALLERY_SEEN=1).

**Test fixes written on 12-23 and not run on the phone since** (type-checked for it):

- BuilderCanvasUITests/testEveryMoveByAccessibilityElementsAlone (the Move menu's drag stays on the screen).
- BuilderConnectSheetUITests/testTheTabsAndTheConnectEntriesAtTheLargestTextSize (the sheet opened to its full height).
- ProjectBrowserUITests (each card scrolled to).
- SettingsUITests and EditorThemeMakerUITests: Settings' Editor theme row. On the SE it starts under the fold, below the Pro
  and Developer mode groups, and the theme maker's test looked for it only upwards. This is the likely reason
  `settings.theme` was not found in shards 3 and 5; it is read from the code, not seen.

**Rerun owed.**

- Group 4, all 18 classes: BuilderFilesUITests 2, BuilderFunctionScreen 1, BuilderGaugeValue 1, BuilderLayerData 1,
  BuilderLayerList 8, BuilderLayout 6, BuilderList 1, BuilderOutline 1, BuilderParts 2, BuilderReadyMade 1,
  BuilderRowSettings 2, BuilderSavedState 1, BuilderShape 2, BuilderTextFit 1, BuilderTheme 8, BuilderValueFormat 1,
  ChessDesign 1 and ChessLayersPlay 1. All but the Chess tests last ended in T-10580's crash, which is fixed; the Chess
  tests are below. BuilderShape's second test, the bent line (T-8563), came to main on 12-23 and has never run on the phone.
- Shard 3 (shards.txt group 2): AIEditApply 1, AIEditBackground 1, AIEditChat 3, AIEditEntry 5, AIEditEverywhere 5,
  AIEditNoChange 2, AIEditPanel 1, AIEditSettings 3, Acknowledgements 5, AddWidgetTests 10 and AppPicturesMore 9. Its 26 failures
  are from 12-20 morning. Run A of 12-21 took its failures from shards 4 to 7 and 10 only. The nine that read repository files
  have had their fix since 12-22.
- Crashed in T-10580 on 12-20 and not run since: DataTestUITests 2, NewProjectLayersUITests 2, NewWidgetLandingUITests 3.
- HomeScreenGridUITests, 1: it failed because the table had no row for this screen. The row is there since 12-21.
- Repository files, fixed 12-22 and not run since: GalleryUITests/testScrollingTheWholeGalleryRunsNoTile.
- HomeScreenGuideLookUITests, 9: its older versions passed on the phone (12-20 and, in T-7718's copy, 12-22). T-12034 has since
  changed the screen and these tests.

- BuilderBindingsUITests, 1: passed on 12-23. Its colour step was rewritten on main that evening (T-11634).

**On the Simulator, 12-23 evening.** The whole unit suite passed with these changes joined to that evening's main (the
MacBook's J-20261223-2034-land-chk-a5ab71-2-3815e4 at 75f395e258): 5,812 run, 0 failed, 5 skipped, two of BridgeTests on a
second try. That job built the UI tests and ran none of them. So the changed UI tests have not run on the Simulator in their
last form.

**Failed with the Game Center wait too (12-21), and not settled.**

- The Gallery's Get copy: GalleryUITests/testGetPutsTheItemInProjects, testGetTwiceMakesNoSilentSecondCopy and
  testAGotCopyRunsAnEditAndSurvivesARelaunch, ChessDesignUITests and ChessLayersPlayUITests. The copy looks whole now: on 12-23
  one test of ProjectSetupUITests got 16 premades from the Gallery on the phone, Countdown and Chess among them, and each
  copy drew on Setup and opened on Layers. T-10079 (the parts list) and T-11637 (Chess is one widget) have also changed what
  these five look for since. So no app line is filed; they run again first.
- GalleryUITests/testLargeTextGivesMenusAndOneTileARow: likely too few drags for this screen.
- HomeScreenEditModeUITests, 2 (light and dark): the Home Screen did not enter edit mode after the test's long press.
- LaneReadoutUITests, 1: no lane strip under a code widget's script.

**Failed on 12-23 on an app fault that has a line; each runs again with its fix.** BuilderCodeViewUITests: the file menu test
(T-12443) and the locked widget.py test (T-12388). BuilderConnectSheetUITests/testAReadyMadeRowIsConnectedFromTheConnectTab and
BuilderEditingRoomUITests/testRowsAtTheDefaultTextSize (T-12003). BuilderAddConnectUITests' group test and
BuilderComponentsUITests failed on T-12003's fault on 12-22.

**Blocked.**

- On the App Group (section 5): WidgetKitCheckTests, ControlCenterTests, FailedBuilderMarkUITests, HabitsFocusUITests,
  HoldProbeUITests, NewProjectChooserTests, TestAnimationRateUITests, RunLogUITests, 11 tests of PremadePageUITests, 2 of
  ProjectSetupUITests, and one each of BuilderAddOneSeenTests
  (testABuilderMadeAddOneCountsUpOnTheHomeScreen) and ImportHintUITests
  (testPackagesFromSettingsActivityGoesBackToActivity). ExtensionMemoryTests needs it too, but skips first, since its script
  starts it.
- On a person at the phone: the lines in section 1a that say so, and the location question in 2 tests of PremadePageUITests.

### 4. Board lines from this survey

- **T-12003 (fix, P1; filed 12-22): Reach every tab of Add on a small iPhone.** On the iPhone SE the Builder's + panel opens
  with its title, its "after ..." line and its Layers and Connect tabs above the visible part, so ready-made data can't be
  reached (section 3c, run 3a). BuilderAddButton gives the panel a fixed 470 points, and `roomNeeded` (320) is measured to
  the screen's edge, not to the room the panel gets. BuilderThemeButton has the same shape at 440; look at it too.
- **T-12388 (its change 12, the Code bar on a small iPhone) covers this one: Run's word breaks in Code's file bar.** At 375 points the Read only tag
  leaves Run too little width, and it breaks as "Ru / n" (sections 3c, runs 1 and 3b). Keep EditorRunMenu's label
  (EditorPanel.swift) on one line at its own width and let the file's name shorten. "Not measured yet" is also drawn twice
  in the strip under it. T-10081, done since, changed the same bar.
- **T-12443 (fix, P1; filed 12-23): Open files in a project's folders on iPhones.** Code's file menu opens rain_words.py
  on the phone and never sources/rain.py: the store refuses a file in a project's folder there (section 3d).
- **In T-12003's notes since 12-22: bring a data file's failed test into view on small iPhones.** In Connect a data file, the
  refusal is under Run Test Again at the sheet's medium height (section 3c, run 3c). Scroll to it, or raise the sheet.
- T-10580 (fix, P0): Stop the Builder canvas overflowing its stack on phones (A). 12-22: fixed on main; the double tap that
  crashed passes, and no Builder test has crashed since (sections 1 and 3c). A Release build opened the canvas on this phone
  on 12-23, in Build 24's phone check (T-12333, steps A and B, both passed). The line is still open on the board.
- T-10581 (fix, P1): Let the AI preview write its project copy on phones (E). 12-22, and 12-23 in its own run: still
  failing, 8 unit tests.
- T-10582 (tests, P2): Make the unit suite read true on a phone (B, C, D, H, and reading the 13). 12-22: 10 failures left, 8
  of them T-10581's; the other two tests have passed on the phone since. 12-29: 593 of 609 classes ran, in two runs; the
  lines for what is not the tests' own are T-14657, T-14662, T-14668, T-14670 and T-14671. Left: seven changed test files to
  run and what the two runs did not reach (section 2b).
- **T-12477 (test, P2; filed 12-23): Let phone tests read the widgets' shared folder.** Its design is section 5. The
  Investors said yes on 12-23, 5:42 PM ET (an Investor #631). Tried on 12-25: Xcode doesn't join the group to the test
  runner's App ID, so it waits for that step in the account (section 5). Until then, no test that puts a widget's files
  there itself, or reads what the widget wrote, can run on the phone.
- **T-12476 (test, P1; filed 12-23): Run the phone survey's leftover tests.** Everything in section 3e that has not run or is
  owed a rerun.
- T-11022 (fix, P1): Make + on Projects open its sheet on phones (shard 4, 28 tests; section 3a). 12-21: not reproduced
  with the launch wait; all 28 opened the sheet and then crashed into cause A (section 3b). Closed 12-22.
- T-11044 (fix, P1): Make Run start every time on phones (cause R, shard 6 and others; section 3a). 12-21: not
  reproduced with the launch wait; 18 of 18 passed on their first try (section 3b). Closed 12-22.
- The Investors' step in section 3 is done (automation works on 12-20).

### 5. How the UI tests can read the App Group on a phone (design, 12-22; tried 12-25, waits for one account step)

**The gap.** 63 lookups in 26 UI test files need `group.app.pywidget`: they put a widget's files there first, then read
its run rows and drawn trees while the Home Screen is up. The Simulator's runner finds it as a host folder. A phone's
runner can't: it is signed with "iOS Team Provisioning Profile: *" and holds no App Group (read from the 12-22 build).

**The smallest design: give the test runner the App Group.** Xcode signs PyWidgetUITests-Runner.app with the UI test
target's own entitlements file (12-22 build log, the codesign line of the runner), so it takes three small edits, all in
the test target:

1. project.yml, PyWidgetUITests: `entitlements` with `com.apple.security.application-groups: [group.app.pywidget]`.
2. `WidgetKitCheckTests.appGroupFolders()`: on a phone, the one folder
   `FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: "group.app.pywidget")`.
3. `WidgetKitCheckTests.appGroup()`: its phone skip goes (added 12-22, so every lookup now has this one door).

First check: BuilderAddOneSeenTests/testABuilderMadeAddOneCountsUpOnTheHomeScreen on the phone, which writes, places,
taps and reads. Not shipped code: no app target changes.

**Asked and answered yes on 12-23** (#631, asked 5:40 PM ET; an Investor c8011685328, 5:42 PM): the test program alone, no app
change; a sign-in or a price stops the work and goes to the Investors. T-12477 builds it. The need, as written on 12-22:

**What it needs from the Investors.** A yes to one change in the Apple developer account: the runner's App ID
(`app.pywidget.PyWidgetUITests.xctrunner`) registered with the App Group `group.app.pywidget`. As far as I know it costs
nothing. `xc_run.sh --device` passes `-allowProvisioningUpdates`; on 12-22 we thought that Xcode might then make the
change by itself on the first build with the entitlement. It didn't (below).

**What happened on 12-25: half of it is there, and Xcode doesn't finish it.** Four phone builds, none of which passed
(each exit 65). No sign-in, terms or price was shown.

1. Two builds of the tests with the entitlement on PyWidgetUITests (10:49 AM and 10:59 AM ET) were refused: "Entitlement
   com.apple.security.application-groups not found and could not be included in profile." Xcode made no entry for the
   runner, only its wildcard profile again. Why is not settled. Xcode 27.1's own list of capabilities doesn't name UI test
   targets among the kinds App Groups is for, but it doesn't name app extensions either, and ours have the group.
2. A stand-in app target with the runner's App ID and this group (11:09 AM), built once in a scratch folder, never installed
   and not in the repository. After it, Xcode had a development profile for `app.pywidget.PyWidgetUITests.xctrunner`, with
   App Groups in it and the list of groups empty. So the entry came from the stand-in, not from the tests' own build.
3. The tests' own build again (11:12 AM): "Provisioning profile ... doesn't match the entitlements file's value for the
   com.apple.security.application-groups entitlement." Xcode made the profile again, and its list was still empty.

**Phone runs without the entitlement still work.** The unchanged project was then built for the phone and ran one UI test
(11:22 AM to 12:03 PM): BuilderEditingRoomUITests/testRowsAndTheTopLineAtTheLargestTextSize passed. Xcode signs the test
runner with the new profile now, not the wildcard one.

What is missing is one step in the account, by an Investor (asked on #654, 12-25): join `group.app.pywidget`, and no other group, to the App ID
`app.pywidget.PyWidgetUITests.xctrunner`. We make no further account change. The three edits are written and kept out of
the repository, because with the entitlement every phone build of the UI tests is refused. No finished build has compiled
them yet: their Simulator run (the first check and RunLogUITests) waited for a runner twice on 12-25 and never started, so
it is owed before they go in. They are in
/Volumes/SANDISK SSD/company-scratch/T-12477-idris/app-group.patch; when the group is joined, apply it, run
`xcodegen generate`, build for the phone, and read in the runner's profile that it names the group.

**If the answer is no.** The app carries the files for the test, in Debug only: launched with a list of files to write or
read, it does so and shows the contents in an accessibility value. It needs new app code, and an answer only while the
app is in front, so a check that polls while the Home Screen is up would have to be rewritten. More work, and in the
app's own code, so the second choice.

**Ruled out.** `devicectl device copy from --domain-type appGroupDataContainer`: refused for the folders we use, error
11007, only Library, Documents and tmp may be copied (T-10618, 12-21). Export measurements (the gate build) still gets the
tap and run rows off the phone after a run, but a test can't read them while it runs.

### 6. App Group runs (12-25)

**None has run on the phone.** No build that holds the App Group could be signed, so every check below is "not run", none of
them is a pass or a failure, and each waits for the account step in section 5. T-12477 has them all, except where a line says
otherwise.

- First check, BuilderAddOneSeenTests/testABuilderMadeAddOneCountsUpOnTheHomeScreen: not run.
- T-8088, WidgetKitCheckTests/testYZDiceRollRunsInTheWidgetOnIOS27: not run. It also needs a build with the widget's own
  Python on (PYWIDGET_LANE_FORCED); in a plain Debug build it skips.
- T-8943, WidgetKitCheckTests/testT2TapStagesOnScreen: not run. It also needs `--env TEST_RUNNER_TAP_STAGES=log`.
- T-7042, TestAnimationRateUITests: not run.
- T-0703, the extension's time zone read on a phone: not run. No UI test does it; T-10613 has it.
- The rest of WidgetKitCheckTests, ControlCenterTests, FailedBuilderMarkUITests, HabitsFocusUITests, HoldProbeUITests,
  NewProjectChooserTests: not run.
- RunLogUITests: not run. One of its tests, testEditorSaveFailedRunAndAKilledRunAfterRelaunch, will skip on a phone even with
  the group, since it reads the app's own folder, which no other program can open there.
- 11 tests of PremadePageUITests, 2 of ProjectSetupUITests, and
  ImportHintUITests/testPackagesFromSettingsActivityGoesBackToActivity: not run.

## Evidence

- 12-23's run: ops/evidence/T-10497/phone-1223.tsv, one line a test, taken from Xcode's log. No device ID is in it.

- ops/evidence/T-10497/unit-failures.tsv: the 518 failures of the whole run, each with its cause.
- Result bundles and logs, kept outside the repository because they carry the phone's UDID:
  /Volumes/SANDISK SSD/company-scratch/T-10497-idris/results/ (unit.xcresult, g.xcresult, owed.xcresult,
  owed2.xcresult) and logs/ (bft.log, unit.log, g.log, owed.log, owed2.log).
{% endraw %}

</div>
