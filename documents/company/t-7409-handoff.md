---
layout: "default"
title: "T-7409 handoff: the extra-large widget sizes (partial slice)"
section: "documents"
description: "pywidget/ios/Shared/TreeNodes.swift TreeFamilies.supported: adds systemExtraLarge and, under"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7409-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 45 · Sat Dec 5</span><span><code>ops/plans/T-7409-handoff.md</code></span></div><h1>T-7409 handoff: the extra-large widget sizes (partial slice)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-05. Read this first; the next session picks up from "Left".

## Done: b8073b22aa on personal/a (2026-12-05 3:40 PM; the same change as 04eaa820b7 on personal/a3, plus Pernille's fix below). Not yet re-reviewed or landed.
- `pywidget/ios/Shared/TreeNodes.swift` `TreeFamilies.supported`: adds `systemExtraLarge` and, under
  `if #available(iOS 27, *)`, `systemExtraLargePortrait`. Both extensions read this list, so a widget that declares
  either size can now be placed in it. The app's minimum stays iOS 18.
- `Shared/TreeTimeline.swift` `WidgetFamily.treeName`: the portrait size reported "systemSmall"; it now reports its own name.
- `Shared/StateCardView.swift`: the portrait size draws the list under the composition, as Large does.
  `Shared/WidgetBadge.swift`: the portrait size keeps its slot's own link.
- [`pywidget/docs/release/app-review-matrix.md`](../pywidget/app-review-matrix.html) row 22 matches the code.
- Tests: `TreeNodesTests.testTheExtraLargeSizesAreOfferedUnderTheirOwnNames` (new), and `StateCardTests` covering the
  portrait size. Runner J-20261205-1218-land-chk-a5ab71-2-5379d9: 34 run, 0 failed. Which iOS that runner
  Simulator ran is not confirmed; if it isn't 27, the portrait branch of the new test didn't run. Full unit target
  (-only-testing:PyWidgetTests) at 04eaa820: J-20261205-1224-land-chk-a5ab71-2-141aee, 3757 run, 4 skipped, 0 failed.
- Plain, Evidence and workstream are deliberately left off: this is a partial slice.
- At b8073b22aa (with the review fix): the four touched classes J-20261205-1518-land-chk-a5ab71-1-188ec3, 123 run,
  0 skipped, 0 failed, on the iOS 27.2 Simulator (its log: TARGET_DEVICE_OS_VERSION 27.2), so the portrait branch
  ran; the whole unit target J-20261205-1522-land-chk-a5ab71-1-02f25d, 3765 run, 3 skipped, 0 failed.
- The before-iOS-27 branch (names.count 7), 2026-12-05 15:52: TreeNodesTests on the iOS 26.0 Simulator iPhone 17
  (A31FF951-..., TARGET_DEVICE_OS_VERSION 26.0, Mac mini, Xcode's 27.1 SDK), 63 run, 0 skipped, 0 failed, the new
  test passed; log ops/runs/xcodebuild-20261205-155148.log (a local run by id=, so no runner job ID).
- Review fixes (Pernille's APPROVE, four findings: this note, the 26.0 run, two comments): StateCardTests and
  TreeNodesTests J-20261205-1555-land-chk-a5ab71-1-42bea8, 95 run, 0 skipped, 0 failed, iOS 27.2 Simulator.

## Review fixes (Pernille, CHANGES NEEDED)
- `ViewTreeEntry.root(for:)` now draws a tree's systemLarge view at either extra-large size when the tree has no view
  of its own there. Only 7 of the 15 catalog premades claim Large, so the other 8 still draw "No view for this size"
  at extra large, as they already do at Large; the size measure (Left 2) and the seen check (Left 3) should expect that.

## Left
1. Re-review of b8073b22aa (Pernille's CHANGES NEEDED fix is in it) by someone other than Idris, then land.
2. Measure `systemExtraLargePortrait` on the iOS 27.0 Simulators, one iPhone (iPhone 17e) and one iPad
   (`T7185 iPad Air 11-inch (M4)`, FF15A19C-...). Apple publishes no iPhone or iPad points for it
   (research/ios27-widgets.md "Largest size"). Also find out whether the iPad offers it on the Home Screen at all.
3. The "seen" check: each extra-large size placed and looked at in Default (light), Dark, Clear and Tinted.
4. `documents/app/widget-sizes.md` with its code-drawn diagram (`documents/app/widget-sizes.svg`), using the
   measured numbers. Point matrix row 22 at it once it exists.
5. Later slices, not started: Builder canvas sizes and names (BuilderMoves.swift:172, 285-292;
   GalleryView.swift:100-110; EditorPreview.swift:396-405; GalleryPager.swift:61), premade portrait layouts, and the
   "(iPad)" wording in App/AIEdit/AIEditInstructions.swift:64 and docs/guide/widgets.md:52.

## Unrun files (never run, so not committed)
In `/Volumes/SANDISK SSD/company-scratch/T-7409-idris/aside/`:
- `ExtraLargeSizesUITests.swift`: goes in `pywidget/ios/UITests/`. It is an extension of `WidgetKitCheckTests` with
  `testXExtraLargeSizesPlacedInEveryLook`, and it runs only with `TEST_RUNNER_WK_TREES` and `TEST_RUNNER_XL_SIZES=1`.
  It installs habits' Large view as a single `view` that claims every size, reads the gallery's size pages, places
  each one, prints a "T-7409 XL <device> '<size>' WxH pt" line, and shoots the extra-large ones in the four looks.
  The gallery value words ("Extra Large ...") are a guess and must be checked against the first run's printed
  gallery dump.
- `widget_sizes_svg.py`: goes in `documents/app/`. It draws `widget-sizes.svg` from a `DEVICES` table whose sizes are
  still `(0, 0)` placeholders. Fill them from the "T-7409 XL" lines before committing; it has `--check`.
Rule (my lesson from T-7351): never commit a test that hasn't run.

## What blocked the measurement (session 2, 2026-12-05 3:30 PM)
- The iPhone run (`TEST_RUNNER_WK_TREES=pywidget/docs/design/widgets/trees TEST_RUNNER_XL_SIZES=1
  TEST_RUNNER_SHOT_DIR=<scratch>/shots-iphone tools/xc_run.sh T-7409 --here -- -scheme PyWidget -destination
  'platform=iOS Simulator,id=FCC3968B-7D31-43EB-9C8B-98696CD4957F' -only-testing:PyWidgetUITests/WidgetKitCheckTests/testXExtraLargeSizesPlacedInEveryLook test`)
  exited 75 before any build: "the Mac mini's CPU is 0% idle, under 40% (load 20.5 1-min, 13.3 5-min)" (T-5865). Not a
  result; not retried. Its output: scratch `T-7409-xl-iphone.out`. The test went back to aside/ (unrun).
- The iPad named in Left 2 (`T7185 iPad Air 11-inch (M4)`, FF15A19C-...) no longer exists on the Mac mini: iOS 27.0 has
  only iPhone 17e (FCC3968B-...) and pywidget-wk-check. The device type `iPad Air 11-inch (M4)` is installed, so a
  new iOS 27.0 iPad has to be created first (`xcrun simctl create`), in its own boot window.
- Watch: the existing `WidgetKitCheckTests.addTreeWidget(_ family:)` finds its page with `value CONTAINS 'Large'`,
  which an "Extra Large ..." page also matches. Large's page comes first in the sheet so it should still pick Large,
  but the first XL run's gallery dump should confirm the page order.

## What blocked the measurement (session 1)
`tools/xc.sh` with `XC_LOCAL=here` refuses to boot a Simulator on the Mac mini within 45 minutes of the previous boot
(T-5972; "exit 75, run it again"), and another task's run held the Mac mini first (T-5865). The UI test needs a
local Simulator (a `TEST_RUNNER_*` run stays on the Mac mini), so plan it for when no Simulator has booted for 45
minutes, and boot the iPhone and the iPad in separate windows of the limit. Unit runs can go to the runner with `--local`.
{% endraw %}

</div>
