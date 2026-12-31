---
layout: "default"
title: "T-11970 handoff, 31 December, 08:45 ET (Idris)"
section: "documents"
description: "Looking at what the Builder draws, on the iPhone 17e Simulator. The rows are in ops/plans/owed-looks.md, section T-11970."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11970-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span><span><code>ops/plans/T-11970-handoff.md</code></span></div><h1>T-11970 handoff, 31 December, 8:45 AM ET (Idris)</h1><div class="byline"><span>By Idris, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Looking at what the Builder draws, on the iPhone 17e Simulator. The rows are in [`ops/plans/owed-looks.md`](owed-looks.html), section
T-11970.

**Seen, light and dark:** T-8244, T-8029, T-8413, T-7107, T-7108.
**Partly:** T-7811 (Opacity seen; Padding and Corners read in their rows, not seen changing the widget).
**Unseen:** T-8030, T-8028, T-8550, T-8551, T-8787, T-8788, T-8790, T-8414, T-8419, T-8420, T-7410.

**Why.** In the only run that came back (J-20261231-0632-land-chk-a5ab71-3-573339) the seeded designs were wider than
Small, T-7410's test tried to add sizes a new widget already has, and the calendar test failed on a permission button
SpringBoard lists twice. The mended tests were asked for at 7:42 AM and had no result by 8:43 AM (MacBook queue), so the run
was stopped and they were taken off the branch. They have never run. The calendar seed in `CalendarCall.swift` has never
been exercised. The job J-20261231-0807-land-chk-a5ab71-3-390c4a (xc-test at 7b18f5ec) was still queued when its reader
was stopped; it may finish later.

**The patch.** `/Volumes/SANDISK SSD/company-scratch/T-11970-idris/unrun-looks.patch` puts back the four test methods,
their seeds and `PW_SEED_SAMPLE`. The same code is in commit 7b18f5ec3a3.

**Next command,** from the root of the work copy:

```
git apply "/Volumes/SANDISK SSD/company-scratch/T-11970-idris/unrun-looks.patch"
cd pywidget/ios && xcodegen generate && cd ../..
tools/xc_run.sh T-11970 --local -- -scheme PyWidget -resultBundlePath <new folder>/looks.xcresult \
  -only-testing:PyWidgetUITests/BuilderOwedLooksUITests/testPaddingPriorityAWideColumnAndALoopingPattern \
  -only-testing:PyWidgetUITests/BuilderOwedLooksUITests/testAnAngleTicksAPictureTilesAndBarsFromData \
  -only-testing:PyWidgetUITests/BuilderOwedLooksUITests/testTheNextEventFromTheCalendar \
  -only-testing:PyWidgetUITests/BuilderOwedLooksUITests/testEveryWidgetSize test
```

If the calendar test fails at the prompt again, drop it and the `CalendarCall.swift` hunk and leave T-8788 empty. For
T-7811, give the test's background a color that differs from Paper's, so Padding and Corners can be seen.
{% endraw %}

</div>
