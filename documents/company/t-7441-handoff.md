---
layout: "default"
title: "T-7441 handoff (lane a, 2026-12-06, second session)"
section: "documents"
description: "Committed here: the extra-large wording (AIEditInstructions.swift, docs/guide/widgets.md, matched to documents/app/widget-sizes.md) and the UI tests&#x27; extra-large pick (WidgetKitCheckTests.addTreeWidget and\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7441-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7441-handoff.md</code></span></div><h1>T-7441 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a, 2026-12-06, second session)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Committed here: the extra-large wording (AIEditInstructions.swift, docs/guide/widgets.md, matched to
documents/app/widget-sizes.md) and the UI tests' extra-large pick (WidgetKitCheckTests.addTreeWidget and
homeWidgets()). The pick compiled in the unit runs; it has never run on a Simulator.

Not committed, in `/Volumes/SANDISK SSD/company-scratch/T-7441-idris/t7441-progress-xl.patch` (`git apply`):
Day progress's own systemExtraLarge and systemExtraLargePortrait views (portrait: today large over the week, month
and year bars; iPad: today beside them), mirrored in docs/design/widgets/premade.py with its trees, the catalog,
premade-trees and tour fixtures regenerated; the corner block's `_CONTENT` with both sizes in all 15 premade files;
render.py and TreeNodesTests.sizes with the portrait size; PremadeSnapshotTests (progress 19 shots, A5's 76) and
TreeTimelineTests (a tree that claims an extra-large size keeps its own view). Host suites widgets, dsl, guide,
root green with it (1428 tests). The unit run (J-20261206-1242-land-chk-a5ab71-1-367cc0) had 3 red, all the app's
Gallery, which has never shown a premade at an extra-large size:

- GalleryCheckFirstTests.testExtraLargeDrawsAndNeverTheNoViewCard expects TreeNodesTests.sizes systemExtraLarge
  715 x 338 (render.py's); the patch has 624 x 296. Use 715 x 338.
- GalleryPagerTests.testEveryBundledPremadeFitsItsWells: no fam.* name for systemExtraLarge (and portrait) in
  App/Gallery/GalleryView.swift; it also needs GalleryFamily.size and tileScale for the portrait size.
- GalleryWellMarginTests: progress systemExtraLarge in a well draws ink 0 pt from the left edge.

So the Gallery's pages, names and wells for the two sizes come first (a string-catalog change and a look from
Maren), then the patch, then the other six premades (countdown, distance, altitude, storage, clocks, github; not
dice). Board lines "left of T-7441" carry both.
{% endraw %}

</div>
