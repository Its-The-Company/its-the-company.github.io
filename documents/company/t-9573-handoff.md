---
layout: "default"
title: "T-9573 handoff"
section: "documents"
description: "The change is ops/plans/T-9573.patch, made again on 2d20e001c4 (branch personal/a): four files in pywidget/ios/Shared/, WidgetControlTests.swift and documents/app/widget-buttons.md. It applies as it is, from the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9573-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/T-9573-handoff.md</code></span></div><h1>T-9573 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Written, re-read on today's code, and built for the phone. No app code is committed, and WidgetControlTests has not run in Xcode.**

The change is `ops/plans/T-9573.patch`, made again on 2d20e001c4 (branch personal/a): four files in `pywidget/ios/Shared/`, `WidgetControlTests.swift` and `documents/app/widget-buttons.md`. It applies as it is, from the repository root:

```
git apply ops/plans/T-9573.patch
```

The code is the patch of 12-23 unchanged: T-12055, T-12128 and T-10127 touched the same files, and nothing they changed alters it. Only the page's front matter was redone by hand. T-12158's build fix is in the branch, so no extra patch is needed.

## 1. What it does

On iOS 18 to 26, a control's run inside the widget (Control Center, the Lock Screen, the Action button) asked for no redraw when the control was a button, so the widget showed its old state until its next planned redraw. A switch asked for every widget's.

- `WidgetControlTap.tap` (`WidgetControlIntents.swift`) now asks once per tap, after the run has ended, for a button and a switch alike. It marks the tap (`TapReloadMark`), so the kind's other widgets run nothing for it.
- It asks for the one kind that can show the change (`WidgetKindReload`, new, in `RefreshWidgetsIntent.swift`). A widget that uses location asks for every widget's redraw, because its kind belongs to the second extension and Shared code may not name it.
- A run in the app that wrote its drawing has already asked, so the tap adds nothing. That is read from the date of `tree.json` before and after the run (`TreePresence.written`).
- The wrong comment in `WidgetControlIntents.swift` is corrected, and the docs page says that a control's run redraws its widget.

## 2. What was seen on 12-24, and what it is not

- `tools/host_keep.py touched`: 1 passed.
- **On the Mac, not in Xcode:** the three new tests' own text, compiled with swiftc against the real `WidgetControlIntents.swift`, `RefreshWidgetsIntent.swift`, `TreePresence.swift`, `TapReloadMark.swift` and the list half of `LocationWidgets.swift`, with small stand-ins for the design's reader, the run log and the runs. With the change: 3 passed. With the old behaviour put back: all 3 failed, each for the missing or the too wide redraw. This is not the unit test run: the other tests of the class did not run, and the stand-ins are not the app.
- The two source lists `PreviewQueueTests` checks (which files reload, which name `tree.json`) were compared by grep: both unchanged.

## 3. Runs owed, in this order

1. **The red proof.** In a copy with the patch applied, in `WidgetControlIntents.swift` replace the last `if` block of `tap()` (the one that calls `WidgetKindReload.reload`) with the old behaviour:

   ```swift
   _ = appAsked; if done.switched != nil { RefreshWidgetsIntent.reload() }
   ```

   Run `PyWidgetTests/WidgetControlTests`. These three must fail: `testARunInTheWidgetLaneReloadsItsWidgetOnceTheRunEnded`, `testAControlOfALocationWidgetReloadsEveryTimeline`, `testNoTapAsksTwiceOrForNothing`. Then put the block back.
2. **The green classes, in one run.** On the company iPhone SE, from a copy with the patch applied (no test of the first class is skipped there):

   ```
   python3 <copy>/tools/xc_device.py ask T-9573 PyWidgetTests/WidgetControlTests PyWidgetTests/AppIntentsTests PyWidgetTests/LocationWidgetsTests PyWidgetTests/PlacementSweepTests PyWidgetTests/TapReloadOnlyTappedTests PyWidgetTests/WidgetButtonLaneTests PyWidgetTests/MeasurementExportTests
   ```

3. **On a Simulator** (they skip on a phone, since they read the Mac's sources): `PyWidgetTests/PreviewQueueTests` and `PyWidgetTests/ExtensionLinkTests`. The merge's check runs them too. So do `PyWidgetTests/PremadesTests` and `PyWidgetTests/PremadeSnapshotTests`, which `tools/feature_session.py plan T-5795 T-9573` names.

Never the whole `PyWidgetTests` (an Investor, #503 c8019312724, 12-23).

**Why none ran on 12-24:** the first ask (8:09, the red proof) waited 1,800 s for the Mac mini's Xcode lock and was refused, exit 75. The second (8:40, the red proof) was stopped while it still waited for the phone. The third (8:56) was run 2, asked for before the red proof because only one place was likely: its build for the phone succeeded at 9:33, then its tests waited behind T-12759's Simulator run and were stopped at 9:40. The fourth (9:40 to 10:08 AM), the same run, never reached its build: T-12759's Simulator run, then another Simulator run, then T-12570's Release build held Xcode, and it was stopped. So the change and its tests compile in Xcode, and no test has run.

## 4. Then

- A review by someone other than Idris. None has been done.
- The full commit, and land:xc. The commit also removes this note and the patch.

Not shown by any of these runs: a real control redrawing its widget on iOS 18 to 26. The tests check what is asked, not when iOS answers.

Scratch: `/Volumes/SANDISK SSD/company-scratch/T-9573-idris/`: `wt` (the copy, with the patch applied and its project made), `mac/run.sh <pywidget/ios folder> <name>` (the check on the Mac), the logs.
{% endraw %}

</div>
