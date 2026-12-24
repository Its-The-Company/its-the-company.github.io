---
layout: "default"
title: "T-12207 hand-off: Show on layout brings the chosen place into view (Idris, 12-23)"
section: "documents"
description: "Not finished. The app code isn&#x27;t committed, because it isn&#x27;t proven yet."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12207-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 63 · Wed Dec 23</span><span><code>ops/plans/T-12207-handoff.md</code></span></div><h1>T-12207 hand-off: Show on layout brings the chosen place into view (Idris, 12-23)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Not finished. The app code isn't committed, because it isn't proven yet.

**The diff:** `/Volumes/SANDISK SSD/company-scratch/T-12207-idris/fix.diff`, on `bea028278e`. Apply it from the root of a work copy
with `git apply`, then `xcodegen generate` in `pywidget/ios`. It holds four files:

- `pywidget/ios/App/Layouts/LayoutEditorView.swift`: Show on layout goes to the top of the page when the whole chosen place
  shows there, else puts the drawn phone right under the bar (`landing`, `shownRect`, `bringIntoView`).
- `pywidget/ios/UITests/HomeScreenGuideLookUITests.swift`: four new looks, `testShowOnLayoutLeavesTheWholePlaceInView...` (each
  with the one-time hint and without it; steps 2, 12 and 18 of the sample layout); the Usage and Steps looks check the shown
  widget too; the tab bar check in `dockClear` asks for the Gallery tab's button.
- `pywidget/ios/Tests/HomeScreenPlacementTests.swift`: where the page lands, by sum (17e and iPhone SE heights).
- `documents/app/home-screen-layouts.md`: what is now true, with no "Seen" lines yet.

## What ran

No Xcode test has given a result: nothing green, nothing red. From 7:13 to 10:07 PM ET every ask ended in exit 75 or was stopped
while it waited. `--here` was asked twice, at 8:49 and 9:10 PM: the gate found this Mac busy, then too soon after another Simulator boot, and sent
both to the MacBook.

- **One job was still queued at 10:07 PM, one job ahead of it:** `J-20261223-2125-land-chk-a5ab71-4-2373f9`, testing `46a90544`, the
  same app and test files as the diff (not the docs page). It runs `HomeScreenPlacementTests`, `testShowOnLayoutLeavesTheWholePlaceInViewInLight` and
  `testShowOnLayoutLeavesTheWholePlaceInViewAtAccessibilityXLInDark`. Read it with
  `python3 tools/xc_route.py status J-20261223-2125-land-chk-a5ab71-4-2373f9`. Green, it is step 1 below.
- On this Mac, no Simulator: the changed app file and both test files type-check, and `tests/site_documents_test.py` passes (105).

## Owed, in this order

1. **Green:** `HomeScreenPlacementTests`, and the new looks at the default size and at Accessibility XL.
2. **Red, the tab bar check:** in `pywidget/ios/App/Layouts/HomeScreenRow.swift` line 238 change `.automatic : .hidden` to
   `.automatic : .automatic`, run only `HomeScreenGuideLookUITests/testTheRowShelfAndGuideSheetInLight`, see it fail at "the tab
   bar shows over the layout screen", then put it back and see it pass. The comment in `dockClear` says "Not yet seen to fail"
   until then.
3. **Red, the scroll (good to have):** `showing = spot` taken out of `LayoutEditorView.swift`; the new looks should fail.
4. The Usage and Steps looks (`testUsageAndStepsSayTheNameOnceScrolled...`), whose Show on layout part changed.
5. All of `PyWidgetTests`.
6. The pictures read by eye, light and dark, and the page's "Seen" lines written from them. The log holds each as
   `T-12034 JPG shown-step<n>-<hint|no-hint>-<size>-<look>` in base64 pieces.
7. The iPhone SE, if there is time: its dock and, at Accessibility XL, its last row take the second landing, known by sum only.
   I made a Simulator for it, "T12207 iPhone SE". Its removal was refused twice (a run held the Xcode lock, exit 75), so it is
   still there: `python3 tools/xc_sim.py remove --task T-12207` once it has served.
8. A reader for the app code, and Maren's look: on an SE the name and the parts scroll away when the dock is shown.

Build once (`build-for-testing`) and use `test-without-building` for the steps where the code is the same.
{% endraw %}

</div>
