---
layout: "default"
title: "T-11974 handoff, 12-30, 6:09 PM ET (Pernille)"
section: "documents"
description: "Scratch: /Volumes/SANDISK SSD/company-scratch/T-11974-pernille/. Rows and pictures: owed-looks.md."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11974-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span><span><code>ops/plans/T-11974-handoff.md</code></span></div><h1>T-11974 handoff, 12-30, 6:09 PM ET (Pernille)</h1><div class="byline"><span>By Pernille, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
## Stopped by the phone
At 6:06 PM ET no UI test started on the company iPhone SE. The log names "the Developer App Certificate is not trusted"
(`ops/runs/xcodebuild-20261230-180055.log` in the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s copy; `run2.log` in the scratch folder). That is what the log
says, not a proven cause: the test was tried once, and whether the phone was online at 6:06 PM ET is unknown. A person
at the phone: turn Wi-Fi on, then open Settings > General > VPN & Device Management and the Developer App row. If the row
says Verify, tap that; else tap Trust. If there is no row, tell us. The same Mac signing identity ran tests at about
1 PM. `xc.sh` exited 65, as it is built to; the fault is that `SIGNING_RE` (`tools/xc_device.py:88`) lacks "not trusted",
so it printed no "signing:" line (T-15056).

Scratch: `/Volumes/SANDISK SSD/company-scratch/T-11974-pernille/`. Rows and pictures: [`owed-looks.md`](owed-looks.html).

## Seen
- T-5661 Libraries, both columns. The totals were posted to Jeremy (#503 c8231586085); the rows library by library are
  still owed. Text: `libraries-for-jeremy.txt` in the scratch folder.
- T-5829: all ten frames in order, a 5 s loop, on film.

## Failed
- T-5662 Test: Animation drew blank on Large; the refresh tap was never tried. T-14998.

## Left
- T-5660: only Normal. Its one fail was a run the open app made (T-15055). Heavy, Slow, Not allowed, Fail not run.
- Not run: T-5830, T-5658, Send test, T-5659's step (taps), T-6739's step (timed and fetch),
  Ines's Steps and Distance looks.

## The UI tests (not committed)
Patch: `/Volumes/SANDISK SSD/company-scratch/_kept-patches/T-11974-pernille/T-11974-uitests-2.patch` (`git apply`;
the older `T-11974-uitests.patch` beside it is superseded). It compiled for the phone today. Only testDFrameLoop has
passed, before these changes. Changed, none of it run yet:
- a widget's element frames get the widget's origin added (both files); the Python modes end the app first, and open
  it once after Heavy, Slow and Not allowed; a button with no "Refresh" label is tapped at its corner;
- new `testFSendTestOnce`: one tap, one banner, no second one, Notification Centre counted before and after.
Not checked: whether Lock Screen element frames are measured the same way (the log prints both frames).
Setting one widget took 3 to 6 minutes, so allow for it. A device build from nothing took about 27 minutes on a busy Mac.

## Next command (after the trust)
    bash pywidget/ios/scripts/fetch_editor.sh --offline   # the shared Vendor/Runestone lacks patch 0005: build fails
    cd pywidget/ios && xcodegen generate
    tools/xc_run.sh T-11974 --device --out <log> -- -scheme PyWidget \
      -derivedDataPath "/Volumes/SANDISK SSD/company-scratch/T-11974-pernille/dd" \
      'SWIFT_ACTIVE_COMPILATION_CONDITIONS=$(inherited) PYWIDGET_LANE_FORCED' build-for-testing
Then the same, without the SWIFT_ setting, with `-resultBundlePath <path>
-only-testing:PyWidgetUITests/TestWidgetsDeviceUITests/testBPythonModes test-without-building`, then
`TestTapsDeviceUITests/testAHomeScreenTaps`, `testFSendTestOnce`, the other testF and testI, and `testZRemovesTheWidget`.

A Large test widget is left on the iPhone's first Home Screen page. No setting or permission was changed. The 6 PM run
may have installed today's lane-forced build over the 1 PM one; not checked.
{% endraw %}

</div>
