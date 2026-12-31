---
layout: "default"
title: "T-11974 handoff, 12-31, 1:55 PM ET (Pernille)"
section: "documents"
description: "The trust fault of 12-30 is over (#735, 7:54 AM ET). Rows, times and pictures: owed-looks.md, section T-11974. Scratch: /Volumes/SANDISK SSD/company-scratch/T-11974-pernille/ (run6 passed, run7 failed twice, see below)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11974-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span><span><code>ops/plans/T-11974-handoff.md</code></span></div><h1>T-11974 handoff, 12-31, 1:55 PM ET (Pernille)</h1><div class="byline"><span>By Pernille, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The trust fault of 12-30 is over (#735, 7:54 AM ET). Rows, times and pictures: [`owed-looks.md`](owed-looks.html), section T-11974.
Scratch: `/Volumes/SANDISK SSD/company-scratch/T-11974-pernille/` (`run6` passed, `run7` failed twice, see below).

## Seen on the iPhone SE (cable build, widget Python forced on; not TestFlight)
- T-5829 (12-30). T-5661 totals (12-30); the rows by library are posted to Jeremy (#503 c8262836092).
- T-5660: Heavy, Not allowed, Fail, and Normal as the app's run. T-15055's dash was seen with the words of 3423a710306;
  the "Runs in" words have changed since, and today's words have not been seen on the phone.
- T-5658: the never-asked state only; Send test sent nothing ("not asked").
- T-5659: Home Screen +1 and a tap on the rest.

## Failed
- T-14998: Animation blank at Large again. What was ruled out is in [`owed-looks.md`](owed-looks.html). Next to try: rate 5, then Medium.
- Slow cannot be chosen by its button (T-15216).
- `testAHomeScreenTaps` stopped at the first pick: it asked for "Open Projects". The patch now asks for "Open Amper",
  "Open and run plus" and "Run here: plus". Not compiled or run since that change.
- `testCAnimation`: its last picture failed because a tap on the blank widget opened PyWidget.

## Left
- T-5659: every When tapped pick; the Lock Screen (`testBLockScreenTaps`).
- T-5660: a move from the widget to the app has not been seen: every tap and refresh run of the Python test widget was
  the app's (the taps widget's three "+1" taps did run in the widget). A tick there does not show a move (T-15218).
- T-6739 (timed switches, both fetches), T-5830 (needs a video on the phone: the test serves it from a second address),
  permission states (asking is T-6057), Steps with Motion off, Distance with no Refresh, Day of the year's title.
- T-5658's notification: needs a person to allow it once the app can ask.

## The UI tests (not committed)
`/Volumes/SANDISK SSD/company-scratch/_kept-patches/T-11974-pernille/T-11974-uitests-3.patch` (`git apply`; 1 and 2 are
superseded). Passed on the phone: testBPythonModes, testFSendTestOnce. A new widget's Widget row reads "Dice and coin"
here (`pwUnsetWidgetReads`). A menu on the Home Screen can stall 60 s, so allow 12 minutes for the taps test.

## Next command
    git apply --check "/Volumes/SANDISK SSD/company-scratch/_kept-patches/T-11974-pernille/T-11974-uitests-3.patch"
    git apply "<the same>" && bash pywidget/ios/scripts/fetch_editor.sh --offline && (cd pywidget/ios && xcodegen generate)
    XC_SECOND_TRY=0 tools/xc_run.sh T-11974 --device --out <log> -- -scheme PyWidget \
      -derivedDataPath "/Volumes/SANDISK SSD/company-scratch/T-11974-pernille/dd" \
      'SWIFT_ACTIVE_COMPILATION_CONDITIONS=$(inherited) PYWIDGET_LANE_FORCED' -resultBundlePath <path> \
      -only-testing:PyWidgetUITests/TestTapsDeviceUITests test

Our test widgets were removed at 1:45 PM (`run8` passed; `stills/T-11974-page-one-after-removal-12-31-145pm.png`). The
<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-forced test build is still installed. No phone setting or permission was changed.
{% endraw %}

</div>
