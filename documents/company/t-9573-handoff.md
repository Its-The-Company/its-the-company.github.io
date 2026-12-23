---
layout: "default"
title: "T-9573 handoff"
section: "documents"
description: "Not tested, and no code is committed. The change is written and type-checked. No test of it has run, neither the new ones nor the old ones."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9573-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 63 · Wed Dec 23</span><span><code>ops/plans/T-9573-handoff.md</code></span></div><h1>T-9573 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Not tested, and no code is committed.** The change is written and type-checked. No test of it has run, neither the new ones nor the old ones.

The change is `ops/plans/T-9573.patch`, made on 36a48d385a: four files in `pywidget/ios/Shared/`, `WidgetControlTests.swift` and `documents/app/widget-buttons.md`. From the repository root:

```
git apply ops/plans/T-9573.patch
```

## 1. What it does

On iOS 18 to 26, a control's run inside the widget (Control Center, the Lock Screen, the Action button) asked for no redraw when the control was a button, so the widget showed its old state until its next planned redraw. A switch asked for every widget's.

- `WidgetControlTap.tap` (`WidgetControlIntents.swift`) now asks once per tap, after the run has ended, for a button and a switch alike. It marks the tap (`TapReloadMark`), so the kind's other widgets run nothing for it.
- It asks for the one kind that can show the change (`WidgetKindReload`, new, in `RefreshWidgetsIntent.swift`). A widget that uses location asks for every widget's redraw, because its kind belongs to the second extension and Shared code may not name it.
- A run in the app that wrote its drawing has already asked, so the tap adds nothing. That is read from the date of `tree.json` before and after the run (`TreePresence.written`).
- The wrong comment in `WidgetControlIntents.swift` is corrected, and the docs page says that a control's run redraws its widget.

## 2. Runs owed, in this order

1. **The red proof.** With the patch applied, in `WidgetControlIntents.swift` replace the last `if` block of `tap()` (the one that calls `WidgetKindReload.reload`) with the old behaviour:

   ```swift
   _ = appAsked; if done.switched != nil { RefreshWidgetsIntent.reload() }
   ```

   Run `PyWidgetTests/WidgetControlTests`. These three must fail: `testARunInTheWidgetLaneReloadsItsWidgetOnceTheRunEnded`, `testAControlOfALocationWidgetReloadsEveryTimeline`, `testNoTapAsksTwiceOrForNothing`. Then put the block back.
2. **The green class.** The same class, all passing.
3. **The whole unit target,** `PyWidgetTests`, with `XC_WHOLE_TARGET=1` before `tools/xc_run.sh`.

Take the MacBook's place for these. Three asks on 12-23 got none (exit 75).

**The Mac mini can't build the unit tests yet.** Its build stops with exit 65 on T-12158's fault, not on this change (`ops/runs/xcodebuild-20261223-100431.log`). The fix is 21bf6bba91, which was not on main at 11:03 AM on 12-23. Check with `git merge-base --is-ancestor 21bf6bba91 main`. Until it is there, a Mac mini run also needs `t12158.patch` from the scratch folder below. Never commit that patch with this task.

## 3. Then

- A review by someone other than Idris. None has been done.
- The full commit, and land:xc.

Not shown by any of these runs: a real control redrawing its widget on iOS 18 to 26. The tests check what is asked, not when iOS answers.

Scratch: `/Volumes/SANDISK SSD/company-scratch/T-9573-idris/` holds `state.md`, `t12158.patch`, the logs, and `typecheck_files.sh`, which type-checks the changed files. The only error it should leave is the known `BuilderDesignReaderTests` lookup.
{% endraw %}

</div>
