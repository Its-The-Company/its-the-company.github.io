---
layout: "default"
title: "T-10616 handoff: the size ladder on the company iPhone SE (12-20, 9:46 AM ET)"
section: "documents"
description: "Nothing is measured. The 7:51 AM ET phone run (compiled for the phone at that commit) placed, set and shot rungs 1"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-10616-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-10616-handoff.md</code></span></div><h1>T-10616 handoff: the size <span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span> on the company iPhone SE (12-20, 9:46 AM ET)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Author: Idris. Branch personal/a2. The full story is ops/plans/T-4282-phone-ladder.md sections 5 and 5b; this note is
what the next session needs to start.

## Where it stands

- **Nothing is measured.** The 7:51 AM ET phone run (compiled for the phone at that commit) placed, set and shot rungs 1
  to 4 between 8:04 and 8:36. No export has been read, so there is no figure for any rung yet. Ladder 12 (plan section
  6) stays empty until an export is copied off and read.
- **Rungs 1 to 4 are still on the phone,** as rows in the App Group (`group.app.pywidget`, `log/widgets`). devicectl
  can't list that folder (plan 5b). They leave the phone only through Export measurements: SettingsUITests
  `testExportMeasurementsRowOnlyInTheGateBuild`, in the gate build, taps the row, which writes them into the app's own
  `tmp/measurements`; that folder is then copied with `devicectl device copy from --domain-type appDataContainer`
  (never tried). Do not uninstall the app before the copy: removing it erases the App Group and the four rungs' rows.
- **Rung 5 failed on the Edit Widget tap, not on memory.** The press on the widget showed "Edit Widget", XCTest waited
  60 s for SpringBoard to idle before tapping, and the menu had closed ("Failed to tap "Edit Widget" Button: No matches
  found", WidgetKitCheckTests.swift setWidget). The fix, not written yet: inside `WidgetKitCheckTests.setWidget`, tap
  the item at once by a coordinate taken from its frame (`edit.frame` read right after `waitForExistence`, then
  `sb.coordinate(withNormalizedOffset: .zero).withOffset(...)` tap), and if the item is gone, press the widget again and
  retry, two or three times, so one closed menu is not a red. setWidget is shared by the other widget tests, so the
  change needs its own Simulator run of those classes too.
- **The retry trap.** tools/xc.sh adds `-retry-tests-on-failure -test-iterations 2` to every test run (its lines
  441-443), so a ladder that fails or hits its allowance starts the whole test again and holds the phone about another
  hour. xc.sh skips that when the caller gives any repetition flag of its own (read in its lines 441-443), so
  `-test-iterations 1` alone on the xcodebuild line should give one try. Not yet run that way: the 9:07 try paired it with `-retry-tests-on-failure`, which
  xcodebuild refused (exit 64).
- **The allowance** (commit c4f8524fb4: settle + 420 s a rung, 900 s at the end, from the 434 s a rung read off the
  log's timestamps): compiled at b6565510e7, Simulator build-for-testing exit 0, 9:45 AM ET
  (ops/runs/xcodebuild-20261220-092509.log). runLadder is outside every `#if`, so the plain build compiles it. Not
  run on the phone yet.
- **The phone lock.** The export waits on the phone's lock (tools/xc.sh, xc_lock). This morning it waited 1800 s behind
  another <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s unit run and then T-10497's phone UI survey (queued from 8:55), and was stopped unrun at about 9:23.
  Ask for it when no survey holds the phone, or agree a slot with T-10497's owner (that is me too, in another copy).
- **The faster shape (for review to choose).** Place one widget once and change its rung in Edit Widget each time,
  instead of removing it and placing a new one. That drops the two removal waits, about two of the four 60 s idle
  waits a rung (plan 5b), and with them two of the chances to lose a menu. The rows would still be one file per rung,
  since each rung is its own premade id.

## The next commands, in order (from the work copy's root, phone paired and unlocked)

1. Export, one test, one try, gate build (the plain build runs the `#else` branch, which asserts the row is absent and
   exports nothing). Long, so in the Bash tool's background with timeout 7200000:

   ```
   tools/xc_run.sh T-10616 --device --out <scratch>/export-phone.log -- -scheme PyWidget -configuration Debug \
     -derivedDataPath build/dd-gate "$(bash pywidget/ios/scripts/gate_session_build.sh --setting)" \
     -test-iterations 1 \
     -only-testing:PyWidgetUITests/SettingsUITests/testExportMeasurementsRowOnlyInTheGateBuild test
   ```

2. Copy off (plan section 4 step 2):

   ```
   xcrun devicectl device copy from --device "$(python3 -I tools/xc_device.py udid 'Company iPhone SE')" \
     --domain-type appDataContainer --domain-identifier app.pywidget --source tmp/measurements \
     --destination research/T-4282-phone-ladder/20261220/export
   ```

   Read the manifest's `ladder` and each `runs-pywidget.premade.ladder<N>.jsonl` (plan section 4 step 3). Only figures
   read from these files go into Ladder 12.
3. Only after the copy is read: write the setWidget retry, compile it on the Simulator, run the widget classes that use
   setWidget, then uninstall the app (`xcrun devicectl device uninstall app --device ... app.pywidget`) and rerun the
   whole ladder (plan section 3's command plus `-test-iterations 1`). At this morning's pace (434 s a rung, from the log) the 13 placements
   alone would take about 95 minutes before the overrun and export; an estimate, not a measurement. It cannot start
   at rung 5: the test always begins at rung 1.
4. Review of SizeLadderDeviceUITests and the setWidget change by someone else (Commandment 13), then the board.
{% endraw %}

</div>
