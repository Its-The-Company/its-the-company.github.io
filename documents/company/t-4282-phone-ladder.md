---
layout: "default"
title: "T-4282 on the company iPhone: the size ladder (T-10616)"
section: "documents"
description: "Idris, Sun 12-20, 2:50 AM ET. Card: board T-10616, P0, Investor ask (an Investor #537 c7881247343, 12:34 AM ET 12-20: &quot;the iphone test should handle this&quot;). Part of T-4282. The size-ladder request the Investors were\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4282-phone-ladder.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-4282-phone-ladder.md</code></span></div><h1>T-4282 on the company iPhone: the size <span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span> (T-10616)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, Sun 12-20, 2:50 AM ET. Card: board T-10616, P0, Investor ask (an Investor #537 c7881247343, 12:34 AM ET 12-20:
"the iphone test should handle this"). Part of T-4282. The size-ladder request the Investors were asked to run on their
own phones (ops/requests/t4536-size-ladder-request.md) runs on the company iPhone SE instead, as a device UI test.

## In short

1. One UI test, `SizeLadderDeviceUITests.testLadderThenOverrunThenExportOnThePhone`
   (pywidget/ios/UITests/SizeLadderDeviceUITests.swift), does what the request's steps 2, 3, 7 and 8 asked of a person:
   Ladder 1 to 12 placed on the Home Screen one at a time and left to run, Memory overrun (gate) placed last with frames
   shot across its placement, then Settings > Export measurements.
2. It runs on the phone only (a Simulator skips it) and in the gate build only (every other build skips it).
3. It asserts no figure. The figures come from the export, which stays on the phone until it is copied off (section 4).
4. **Nothing is measured yet.** The phone lost its pairing at 12:22 AM ET on 12-20 and the Investors are being asked to
   pair it again. Section 6 holds the place for the numbers.

## 1. The phone

One phone, one model: the **iPhone SE (3rd generation)** (iPhone14,6), named `Company iPhone SE`, on **iOS 27.3** (24C69),
as the Operator read it on 12-19 (ops/plans/T-6663-device-tests.md section 8), and as `xcrun devicectl list devices`
(its JSON) still gave it at 7:48 AM ET on 12-20. It is plugged into the Mac mini. Every
number this plan reports is this one phone's, and is said so beside the numbers. Newer models come only from the
Investors' TestFlight phones (T-6663 section 5).

## 2. What the test does, step by step

Each step writes one `T-10616 STEP <phone time> ...` line to the run's log, and the whole list is kept in the result
bundle as `t10616-steps.txt`.

1. **The app opens once and is ended.** Its first open writes every offered premade's tree.
2. **Ladder 1 to 12, each on its own.** For each rung:
   - The Home Screen's first page is cleared of PyWidget widgets. The Python widget is placed at systemSmall through
     Edit > Add Widget, as WidgetKitCheckTests places it, and set in Edit Widget to the rung's picker title, for example
     "Ladder 1: memory, 10 MiB, 0.10 s (gate)".
   - It is left for the settle time (60 s by default). WidgetKit runs the rung when it is placed.
   - The app is opened once and left for 15 s. Its open asks WidgetKit for every timeline again, so a rung the system
     ended is called again and writes its `killed` row with `held_mib` (widgets/gate/_ladder.py).
   - Back on the Home Screen, after 10 s, the widget is shot (`t10616-rung<N>.png`), and the words Vision reads on it
     go in the step line.
   - The request asked a person to leave each rung through a few 15-minute refreshes. The test keeps one placement and
     one app open per rung. A longer stay is one setting (`TEST_RUNNER_LADDER_SETTLE_S`), at about 13 times its cost.
3. **Memory overrun (gate), last.** Placed the same way, with frames shot across the placement. The overrun works for
   milliseconds, once, at placement (`widgets/gate/overrun.py`, `ReloadPolicy.never()`), so the frames start before the
   Edit Widget row is chosen and not after the placement is done.
   - The first frame is shot just before the row is tapped. Frames follow, as fast as XCUIScreen allows, through the two
     2 s waits after the tap (the sheet, then the tap below it that closes it), and then from the Home Screen for 30 s by
     default (`TEST_RUNNER_LADDER_BURST_S`; this part is cut to the widget). Each frame is kept as
     `t10616-overrun-<n>-<ms>ms-<sheet|choice|home>.png`, with its offset from the shot before the tap. The frames taken
     with the sheet up are full screen, because the widget's part of the screen shows the sheet then.
   - **What the frames can and can't show.** They are still images, not a video (the device plan keeps screenshots and
     step logs, not screen recordings, T-6663 section 4, and no test plan here turns on Xcode's own screen capture). The
     overrun runs once, for milliseconds, so the frames show at best the widget before and after it, and the time of
     each. They cannot show the work while it runs, and a frame between steps is not a guarantee of one at the moment
     of the work. **The real evidence is the export's `killed` and `held_mib` rows** (section 4 step 3).
   - Then the app is opened once more, so the overrun's `killed` row is written, and the widget is shot again
     (`t10616-overrun-after.png`).
4. **Export.** The app is opened, left for the settle time, and then Settings > Export measurements is tapped. The test
   waits for the share sheet and shoots it (`t10616-export-sheet.png`). The export writes its files to the app's
   `tmp/measurements` folder on the phone (App/Settings/MeasurementExport.swift). The test does not send them anywhere.
5. The last widget stays placed. The next run clears the page first.

The test fails only when it can't do a step on the screen, for example when a row is missing from Edit Widget or the
share sheet never opens. A rung that goes blank, keeps an old picture or is ended by the system is a reading.

Run time, as first worked out from the waits: 13 placements at roughly 3.5 minutes each, about 50 minutes, under an
allowance of 13 x (settle + 150 s) + settle + burst + 600 s, 57 minutes at the defaults. **Timed on the phone on 12-20
(section 5b), a rung takes 434 s (7 min 14 s), not 3.5 minutes**, because SpringBoard makes XCTest wait its full 60 s for
idle four times a rung. At that pace the first allowance ends near rung 8. The test now allows 13 x (settle + 420 s)
+ settle + burst + 900 s, about 120 minutes at the defaults (uncompiled when written; section 5b). A run then needs about
100 minutes of test after its build, so the build goes first on its own (`build-for-testing`) and the run is
`test-without-building`, each inside one Bash background limit of 2 hours.

## 3. The command

On the Mac mini, from the work copy's root, once the phone is paired, unlocked and connected. It runs past ten minutes,
so it starts in the Bash tool's background:

```
tools/xc_run.sh T-4282 --device --out <scratch>/ladder-phone.log -- -scheme PyWidget -configuration Debug \
  -derivedDataPath build/dd-gate "$(bash pywidget/ios/scripts/gate_session_build.sh --setting)" \
  -resultBundlePath build/ladder-<yyyymmdd-hhmm>.xcresult \
  -only-testing:PyWidgetUITests/SizeLadderDeviceUITests/testLadderThenOverrunThenExportOnThePhone test
```

- `--device` fills in the phone's destination, by its name, and the signing arguments (tools/xc_run.sh, T-10496). With
  no phone it prints "phone missing" and exits 75, which means wait. A signing refusal is one "signing:" line and goes
  to the Investors.
- The gate setting comes from `gate_session_build.sh --setting`, the one file that holds it, as tools/upload.sh reads
  it. It is never written out in a command or another file. Its own DerivedData (build/dd-gate) keeps the gate product
  away from plain builds, as the gate script does.
- The test is compiled in every build. A plain `build-for-testing` checks that it compiles, and it skips at run time.
- Not tried on the phone yet (section 5).

## 4. After the run: copying off and reading (not tried yet)

1. **The frames and the step list:** `python3 tools/xcresult_shots.py pywidget/ios/build/ladder-<...>.xcresult
   research/T-4282-phone-ladder/<date>/shots --match t10616-`. The step list is an attachment in the same bundle.
2. **The export:** the files are in the app's data container on the phone, under `tmp/measurements`. A development
   build can be read with Xcode's device tool, signed out:
   `xcrun devicectl device copy from --device "$(python3 -I tools/xc_device.py udid 'Company iPhone SE')"
   --domain-type appDataContainer --domain-identifier app.pywidget --source tmp/measurements
   --destination research/T-4282-phone-ladder/<date>/export`.
   This has not been tried. If it refuses, the export's share sheet is still open on the phone, and the next try is a
   tool step, not an Investor step. It must be copied before the app is removed, because removing the app erases the
   App Group and every one of these files.
3. **What is read:** the manifest's `ladder` (each rung's id, kind, MiB held and seconds of work), each
   `runs-pywidget.premade.ladder<N>.jsonl` and the overrun's file. For each rung, the read is its `outcome`, its
   `duration_ms`, its memory figures as the rows name them, and for a rung the system ended, its `killed` row and
   `held_mib`. From that: the first memory rung the system ended, each rung's peak, how long each time rung ran
   against the widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s 2 s budget, and how far the overrun got. The manifest's device and iOS fields say which
   phone it was.
4. **A rerun:** a rung or the overrun that a run ended has been moved to the app, and stays there. So, after the copy,
   remove the app from the phone (`xcrun devicectl device uninstall app ... app.pywidget`), then run section 3 again.

## 5. This session (12-20, early morning)

- The test and this plan were written (commit fcd4725410 on branch T-10616-ladder, on main 5c0f49e61c).
- **Compiled.** The Simulator `build-for-testing` compiled in J-20261220-0454 at 095a63d7. The first try, J-20261220-0259-land-chk-a5ab71-1-59f9a4,
  had no result in 2400 s, and a second read at about 3:45 AM ET found no place in the queue. Both reads exited 75, a
  wait and not a red. Compiled is all that shows: the test has not run on the phone.
- **Review fix (Pernille, 12-20):** the burst began after the placement, when the overrun was already over. The frames
  now start before the row is chosen (section 2 step 3). That change is compiled again on its own commit; its job is on the card.
- **Phone:** `tools/xc_device.py udid` at about 3:05 AM ET said "phone missing" (exit 75). No device run was tried.

## 5b. This session (12-20, 7:48 AM ET on)

- **The phone is plugged in but not paired.** The plain `xcrun devicectl list devices` table shows `Company iPhone SE`
  as "available", which read as ready. Its JSON (`--json-output`) at 7:48 AM ET says otherwise: wired, booted, iOS 27.3
  (24C69), `pairingState` unpaired, `tunnelState` disconnected, `ddiServicesAvailable` false. An unpaired phone can't
  be installed to or tested on, so this is still the 12:22 AM unpairing, and still the Investors' step in #568 (unlock,
  Trust, passcode). Nothing here starts a pairing, because that raises a prompt on the phone that only a person answers.
- **Why the tool said "no phone named":** devicectl gives an unpaired phone no `reality` field, and
  `tools/xc_device.py devices()` keeps only rows whose reality is "physical", so the phone drops out and the line reads
  "no phone named 'Company iPhone SE'". The exit 75 (wait) is right; only the words mislead. Board line added.
- **Tried:** `xcodegen generate` (no tracked change), the gate setting script answers (exit 0), then section 3's command
  at about 7:49 AM ET, which stopped before any build with `xc_device.py: phone missing: no phone named 'Company iPhone SE'
  ...; not run: exit 75 (T-10496)`. No build, install or test ran.
- **Paired at 7:51 AM ET** (the Investors, #568). `xc_device.py udid` and `check --unlocked` both passed. Section 3's
  command started at 7:51 (xcodebuild log ops/runs/xcodebuild-20261220-075122.log, result bundle
  pywidget/ios/build/ladder-20261220-0752.xcresult). The build compiled for the phone, and the test began at 8:04:24
  ("begin: iPhone14,6, iOS 27.3.0, settle 60 s, burst 30 s").
- **Pace: 434 s a rung, not 210.** Rung 1 was shot at 8:09:52 and rung 2 at 8:17:06. The log's gaps show why: four
  times a rung, "Wait for com.apple.springboard to idle" runs its full 60 s (after the press on the old widget, after
  Remove Widget, after the press on the new one, after Edit Widget). The allowance, 3420 s from 8:04:24, would end near
  9:01, around rung 8, before rungs 9 to 12, the overrun and the export. xc.sh adds `-retry-tests-on-failure
  -test-iterations 2` (its line 443), so a timeout would start the whole test again and hold the phone another hour.
  The plan for this run was to stop it by hand after the last rung shot before 9:00, then export.
- **The App Group can't be read from the Mac.** `devicectl device info files --domain-type appGroupDataContainer
  --domain-identifier group.app.pywidget` lists only `Library/` (Caches, Preferences), and `--subdirectory log/widgets`
  fails ("The system failed to get a list of files on the remote device", CoreDevice.ActionError 3). The runs rows
  leave the phone only through Export measurements, into the app's own `tmp/measurements` (section 4 step 2). Since
  this test is stopped before its export step, the export is done by SettingsUITests
  `testExportMeasurementsRowOnlyInTheGateBuild`, which in the gate build taps the row and waits for the share sheet.
  Its launch flags reset saved windows and the Pro answer only, not the run logs.
- **What happened (8:04 to 8:36).** Rungs 1 to 4 were placed, set in Edit Widget, opened and shot (steps:
  research/T-4282-phone-ladder/20261220/steps.txt; Vision read "GATE: LADDER n \| Held n MiB \| Worked 100 ms" on each,
  which is the script's own label and not a measurement). Rung 5's placement failed at about 8:35: the press on the
  widget showed "Edit Widget" (found at 1879 s), but XCTest's tap first waited for SpringBoard to idle and the menu was
  gone by then ("Failed to tap "Edit Widget" Button: No matches found", WidgetKitCheckTests.swift:3682). xc.sh's retry
  began iteration 2 at 8:35:54 and the run was stopped by hand about 8:36, before it placed anything. Stopping left the
  result bundle unfinished (no Info.plist), so its shots were never written; the step lines survive in the log.
- **Edit Widget is automated** (WidgetKitCheckTests.setWidget: press, Edit Widget, the Widget parameter, the row). It
  worked four times here. What breaks it on this phone is the 60 s idle wait between finding the menu item and tapping
  it. A fix to try: after the press, tap at the item's frame with a coordinate tap taken at once, or press again when
  the item is gone (a retry inside setWidget), so one closed menu is not a red.
- **The Investors' report (Evan, 8:59 AM ET: a "waiting" popup when the test added a widget).** No run of this test was
  on the phone then: the ladder run was stopped about 8:36, and this card's export run has waited for the phone's lock
  since 8:36 (xc_lock), behind another session's unit-test run on the phone (EditorToolingTests and RunFileCheckTests,
  from 8:40, log in lane b2), which adds no widget, and with T-10497's UI survey queued from 8:55 (its first class,
  HomeScreenGuideLookUITests, shows the app's own add-a-widget guide sheet, not SpringBoard's Add Widget). The logs
  therefore don't say what that popup was. It may have been left over
  from the rung 5 attempt, or come from the other run's app launch. Nothing in this test answers a system popup; XCTest
  checks for "interrupting elements" before each tap, and none was logged in the rung 5 attempt.
- **Export run, first try: not run.** SettingsUITests' gate export test, asked at 8:36, waited for the phone's lock for
  1800 s and exited 75 at 9:06 ("phone busy: another phone run held the company phone"). A second try was asked at
  9:07. Until an export runs, no rung has a measured row, and Ladder 12 (section 6) stays empty.
- **Export, second and third tries: not run.** 9:07: exit 64, my own fault (`-retry-tests-on-failure` with
  `-test-iterations 1`, which xcodebuild refuses). 9:12: queued behind T-10497's phone UI survey (from 8:55) and
  stopped unrun at about 9:23, so nothing of this card sits on the phone queue unwatched. The rows of rungs 1 to 4
  are still in the App Group on the phone; they go off only through Export measurements (`tmp/measurements`, read
  with `devicectl device copy from --domain-type appDataContainer`, never tried). Next session: export first, then
  the ladder from rung 5 is not possible (the test starts at rung 1), so a full rerun after the allowance fix.
- **Allowance fix, compiled 9:45 AM ET** (Simulator build-for-testing exit 0 at b6565510e7, ops/runs/xcodebuild-20261220-092509.log; not run on the phone). Before that it was uncompiled: the test now allows settle + 420 s a rung and 900 s at the end (section 2). It was
  written while the phone run held the build lock, so it is not compiled or run yet. A faster test is possible too:
  place one widget and change its rung in Edit Widget, which drops the two removal waits (about 2 minutes a rung). Not
  done; it is for review to choose.

- **Handoff:** ops/plans/T-10616-handoff.md has the next commands in order (export, copy off, setWidget retry, rerun).

## 6. Ladder 12

**Not measured yet.** No run of this test has finished on the phone. The phone lost its pairing at 12:22 AM ET on
12-20, before the test was ready, and was still unpaired at 7:48 AM ET (section 5b). No phone figure exists for any rung, so nothing below is a reading. What each rung
asks for is from GatePremade.swift and widgets/gate/_ladder.py, and the results column stays empty until an export is
read.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 6. Ladder 12, scrolls sideways" data-n="4" style="--tw:766px" markdown="1">

| Rung | Measures | Holds (MiB) | Works (s) | On the iPhone SE (3rd gen), iOS 27.3, Debug build |
| --- | --- | --- | --- | --- |
| 1 | memory | 10 | 0.10 | not measured |
| 2 | memory | 12 | 0.10 | not measured |
| 3 | memory | 13 | 0.10 | not measured |
| 4 | memory | 14 | 0.10 | not measured |
| 5 | memory | 15 | 0.10 | not measured |
| 6 | memory | 16 | 0.10 | not measured |
| 7 | memory | 17 | 0.10 | not measured |
| 8 | memory | 18 | 0.10 | not measured |
| 9 | memory | 20 | 0.10 | not measured |
| 10 | time | 4 | 1.00 | not measured |
| 11 | time | 4 | 1.50 | not measured |
| 12 | time | 4 | 1.90 | not measured |
| Memory overrun | memory until stopped | up to 64 | - | not measured |

</div>


The command's `-configuration Debug` makes these Debug figures, from a Debug build of the app and the widget extension.
A Release build (TestFlight, the App Store) may differ, so no figure here is a Release figure until it is measured as one.
When the export is read, the empty column gets the outcome, the peak, the run time and any `held_mib`, each copied from
the export file named beside it. Then the in-widget memory and time limits are taken from those rows. They hold for
this one phone model and this Debug build, and that is said beside them.
{% endraw %}

</div>
