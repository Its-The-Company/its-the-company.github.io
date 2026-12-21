---
layout: "default"
title: "T-6663 device survey: both suites on the company iPhone SE (T-10497)"
section: "documents"
description: "Idris, 12-19 evening. The board line (an Investor #561 c7875661940) asks for both suites to run once each on the phone with tools/xc_run.sh --device (T-10496), with every failure sorted into either a real bug (a new\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6663-device-survey.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-6663-device-survey.md</code></span></div><h1>T-6663 device survey: both suites on the company iPhone SE (T-10497)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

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

Status: **partial**. The unit suite ran on the phone. On 12-20 the UI suite began to run (section 3a). On 12-19 it did not: both UI tries stopped before their first
test (section 3), and that needs a person at the phone. No test was fixed or skipped tonight; the fixes are on board
lines (section 4). Counts are run / passed / failed / skipped, and a skip is not a pass.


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
| PyWidgetUITests (UI), the classes not yet run (groups 3, 8, 9) | 0 | 0 | 0 | 0 | not run yet; section 3a and ops/plans/T-10497-handoff.md |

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
| T-8657 | PyWidgetUITests/LayoutDesignerUITests | 12-20 9:12 AM ET: 20 of 21 passed. testADoubleTapFromProjectsOpensTheBuilderOnARealDesign: the app crashed on the double tap that opens the Builder canvas, twice (section 3a) |
| T-8088 | WidgetKitCheckTests/testYZDiceRollRunsInTheWidgetOnIOS27 (also needs the PYWIDGET_LANE_GATE build) | 12-20 9:24 AM ET: failed at its start, "no group.app.pywidget folder on this Simulator" (the app group finder, section 3a) |
| T-8943 | WidgetKitCheckTests/testT2TapStagesOnScreen (skips without TAP_STAGES) | 12-20 9:24 AM ET: skipped (no TAP_STAGES); behind the app group finder too |
| T-8025 | PyWidgetTests/BuilderAnimationLayersTests/testABuilderDieRollsOnAPress (a unit test that draws the die in a window and keeps 25 frames, "T-8025 nn") | ran, failed: all 25 frames are blank white, because the test app never came to the front (section 2, F). Not a verdict on the roll |
| T-7718 | HomeScreenGuideLookUITests (main's version; the fixed one is only on branch T-7718-idris, b6e50dc76c) | 12-20 9:12 AM ET: 5 of 5 passed (main's version) |

</div>


The Operator's longer list for this session (ops/board_notes/T-10497.md: T-9892, T-7598, T-7808, T-4477, T-7406,
T-9119; T-4203, T-3554, T-0703, T-4282, T-4280, T-7015, T-7042, T-6739, T-7137, T-4185, T-4188, T-5462, T-4183,
T-8656; the automated parts of T-0479 and T-4191; the phone steps of ops/plans/build-15-phone-test.md): each is a UI
test or a Home Screen step, so none could run tonight. Each is **blocked: UI automation**, the one cause in section 3.

A second known blocker for 27 UI test files, once automation works: `WidgetKitCheckTests.appGroupFolders()` finds the
app group by climbing from the test runner's home to a Simulator's `Shared/AppGroup`. A phone's runner has no such
path, so T-8088's and T-8943's tests (and every Home Screen widget test) will stop at "no group.app.pywidget folder on
this Simulator" until they read it another way. To be confirmed by the first UI run, then put on a line.

### 1a. Every check the line owes, one line each (12-20 evening)

The line's Links name only T-10496 (the `--device` path, which works). The checks come from its text and the
Operator's list in ops/board_notes/T-10497.md. "Not yet run" means no test or step for it has run on the phone.

- T-10496 (`--device`): works. Builds, installs and runs every shard here.
- T-8657: LayoutDesignerUITests, 20 of 21 passed (12-20 9:12 AM). The double tap into the Builder crashed (cause A, T-10580).
- T-8088: WidgetKitCheckTests/testYZDiceRollRunsInTheWidgetOnIOS27 failed at its start (the app group finder; the reader is to be filed).
- T-8943: WidgetKitCheckTests/testT2TapStagesOnScreen skipped (no TAP_STAGES), and it is behind the app group finder too.
- T-8025: the unit test ran and failed with blank frames (cause F, the phone's 12-19 state). Not run again yet.
- T-7718: HomeScreenGuideLookUITests, 5 of 5 passed (main's version). The fixed version on T-7718-idris has not been run yet.
- T-9892: the unit BuilderChartBlockTests is not among the unit run's 518 failures, so it was not seen failing
  (the per-test pass list was not kept). BuilderChartUITests (group 3) has not been run yet.
- T-7598: not yet run. It needs Day progress placed on the Home Screen at extra large, which is a person's step.
- T-7808: not yet run. There is no BuilderShotsUITests in this copy's UI target.
- T-4477: not yet run. It needs a person: building by blocks, placing on the Home Screen, VoiceOver.
- T-7406: not yet run (the timing of a widget tap on the Home Screen).
- T-9119: closed on the board. Its research file asks for no phone run from this line.
- T-4203: not yet run. The device test of each https host has no UI class in the shards.
- T-3554: not yet run.
- T-0703: not yet run (the extension's time zone read on a phone; behind the app group finder).
- T-4282: not yet run. SizeLadderDeviceUITests is on T-10616's branch, not on this copy.
- T-4280: closed on the board. Shard 7: LaneWarmWindowTests 6 of 6 passed. LaneReadoutUITests failed with no lane strip (not yet read).
- T-7015: not yet run. It needs the timer widget on the Home Screen.
- T-7042: TestAnimationRateUITests ran (shard 10). It failed at its first line on the app group finder (Simulator-only), so it is behind the app group reader.
- T-6739: not yet run. It needs an internal TestFlight build on an Investor's phone.
- T-7137: not yet run (the refresh routes; ColdTapDeviceUITests is on T-10618's branch).
- T-4185: the in-app part is in shard 7. LauncherTapUITests 2 of 2 and LauncherEditorUITests 1 of 1 passed. LauncherWindowsUITests 8 skipped (iPad only). The Home Screen taps are not yet run and need a person.
- T-4188: not yet run. Allow prompts for location and notifications are a person's step (Commandment 53).
- T-5462: not yet run (the spike's own UI tests, outside this scheme).
- T-4183: shard 6 ran it in the app. GallerySearchUITests 5 of 5 passed, GalleryUITests 9 of 15 (section 3a). The Home Screen part is not yet run.
- T-8656: HomeScreenGridUITests ran (shard 7). It measured the iPhone SE's grid (375x667@2), which the table does not have yet, so the test failed. The measurement is in the log, ready for the table.
- T-0479, the automated part (text sizes): AcknowledgementsUITests/testAccessibilitySizeSheets passed (shard 3).
  KeyRowLargeContentUITests 3 of 3 run passed (shard 7; 1 skipped, iPad). LargeContentViewerUITests 2 skipped (no shots
  folder). PromptFormAX5UITests (group 9) has not run yet. VoiceOver on a real iPhone needs a person, not yet run.
- T-4191, the automated part (large text on every screen): the same runs as T-0479 cover it so far. Group 9's
  PromptFormAX5UITests and SettingsUITests have not run yet. VoiceOver on every screen needs a person, not yet run.
- ops/plans/build-15-phone-test.md, its phone steps: not yet run. Each needs a person at the phone.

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

**E: AI preview sandbox (8 tests, AIPreviewSandboxTests).** "The preview sandbox could not write the project's copy."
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

### 2b. Unit suite, second run (T-10582, Idris, 12-21)

`python3 tools/xc_device.py ask T-10582 PyWidgetTests` on the company iPhone SE, branch personal/b3 at ae60cf311c, 8:57 AM to
9:21 AM ET: **5,449 run, 5,375 passed, 24 failed, 49 skipped** (the first survey: 5,437 run, 518 failed, 11 skipped). The
same code passed on the Simulator (the MacBook runner, J-20261221-0902-land-chk-a5ab71-3-554383): 5,451 executed, 5
skipped, 0 failures. Tests that read the repository by path now read the bundle's `repo/` copy (TestRepo, with its own test
that the copy exists); a test whose subject is the repository itself (the app's Swift sources, the saved evidence shots,
the source asset catalog) skips on a phone with its reason. The 49 skips are those, plus the ones the Simulator also skips.

The 24, by cause:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 2b. Unit suite, second run (T-10582, Idris, 12-21), scrolls sideways" style="--tw:1124px" markdown="1">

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
- Still to run: group 3 (about 44 tests), group 8 (9 classes) and group 9 (9 classes). ops/plans/T-10497-handoff.md
  names them. One shard per call in the foreground
  (`runone.sh N` in scratch), never a chain.

### 4. Board lines from this survey

- T-10580 (fix, P0): Stop the Builder canvas overflowing its stack on phones (A).
- T-10581 (fix, P1): Let the AI preview write its project copy on phones (E).
- T-10582 (tests, P2): Make the unit suite read true on a phone (B, C, D, H, and reading the 13).
- Proposed (tests, P1): a phone-capable app group reader for the UI tests (WidgetKitCheckTests.appGroupFolders and the
  files that copy it), for example the app writing its group path where the runner can read it, or devicectl's
  appGroup domain. Until then no Home Screen widget check can run on the phone.
- T-11022 (fix, P1): Make + on Projects open its sheet on phones (shard 4, 28 tests; section 3a).
- T-11044 (fix, P1): Make Run start every time on phones (cause R, shard 6 and others; section 3a).
- The Investors' step in section 3 is done (automation works on 12-20). T-10497 stays open for the UI classes not yet run (section 3a).

## Evidence

- ops/evidence/T-10497/unit-failures.tsv: the 518 failures of the whole run, each with its cause.
- Result bundles and logs, kept outside the repository because they carry the phone's UDID:
  /Volumes/SANDISK SSD/company-scratch/T-10497-idris/results/ (unit.xcresult, g.xcresult, owed.xcresult,
  owed2.xcresult) and logs/ (bft.log, unit.log, g.log, owed.log, owed2.log).
{% endraw %}

</div>
