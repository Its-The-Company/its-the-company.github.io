---
layout: "default"
title: "T-11974 handoff, 12-30, 1:56 PM ET (Pernille)"
section: "documents"
description: "Build: Debug of 3e7272fe6c8 with PYWIDGET_LANE_FORCED, installed by cable on the company iPhone SE. Scratch: /Volumes/SANDISK SSD/company-scratch/T-11974-pernille/. Rows and pictures: owed-looks.md."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11974-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 70 · Wed Dec 30</span><span><code>ops/plans/T-11974-handoff.md</code></span></div><h1>T-11974 handoff, 12-30, 1:56 PM ET (Pernille)</h1><div class="byline"><span>By Pernille, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Build: Debug of 3e7272fe6c8 with PYWIDGET_LANE_FORCED, installed by cable on the company iPhone SE.
Scratch: `/Volumes/SANDISK SSD/company-scratch/T-11974-pernille/`. Rows and pictures: [`owed-looks.md`](owed-looks.html).

## Seen
- T-5661 Libraries, both columns. Text for Jeremy: `libraries-for-jeremy.txt` in the scratch folder, not posted.

## Failed
- T-5662 Test: Animation drew blank on Large; the refresh tap was never tried. T-14998.

## Left
- T-5829: the stills show frames 0 to 7 and 9, not 8; the loop itself is not judged.
- T-5660: only Normal. After a test tap opened the app by mistake, Normal read 4 pass, 1 fail at 1:32:54 PM,
  "Runs in: the app, expected the widget" (`raw/1798655586-OlY7yuJP5ld0.png`); not looked into.
- Not run: T-5830, T-5658, Send test, T-5659's step (taps), T-6739's step (timed and fetch),
  Ines's Steps and Distance looks.

## The UI tests (not committed)
Patch: `/Volumes/SANDISK SSD/company-scratch/_kept-patches/T-11974-pernille/T-11974-uitests.patch`
(`git apply`). Only testALibraries to testDFrameLoop have run; only testDFrameLoop passed.
Two faults to fix first:
- A widget's element frames on this iPhone are measured from the widget, not the screen, so `tap(_:on:)`
  must add `widget.frame.origin`. Without it the tap misses and opens the app. Check `plusFrame` in the taps file.
- Test: Animation's refresh button has no "Refresh" label (`NoButton()`).
Setting one widget took 3 to 6 minutes, so allow for it.

## Next command
    cd pywidget/ios && xcodegen generate
    tools/xc_run.sh T-11974 --device --out <log> -- -scheme PyWidget -derivedDataPath build/dd-<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-device \
      'SWIFT_ACTIVE_COMPILATION_CONDITIONS=$(inherited) PYWIDGET_LANE_FORCED' build-for-testing
For film, copy the .xctestrun in build/dd-lane-device/Build/Products to film.xctestrun, set
PyWidgetUITests.SystemAttachmentLifetime to keepAlways, then run it with `-xctestrun ... -resultBundlePath <path>
-only-testing:PyWidgetUITests/<Class>/<test> test-without-building`.

A Large test widget is left on the iPhone's first Home Screen page. No setting or permission was changed.
{% endraw %}

</div>
