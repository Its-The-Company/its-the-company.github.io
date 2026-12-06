---
layout: "default"
title: "T-7441 handoff (lane b, 2026-12-06)"
section: "documents"
description: "Paused unfinished; nothing committed. Idris worked about 5 minutes, then the unit run could not start: tools/xc_run.sh T-7441 -- ... -only-testing:PyWidgetTests exited 75 twice (&quot;2 pre-merge checks of this clone already\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7441-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7441-handoff.md</code></span></div><h1>T-7441 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b, 2026-12-06)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paused unfinished; nothing committed. Idris worked about 5 minutes, then the unit run could not start:
`tools/xc_run.sh T-7441 -- ... -only-testing:PyWidgetTests` exited 75 twice ("2 pre-merge checks of this
clone already have a job on the MacBook runner", T-7194). A wait, not a red.

Saved in `/Volumes/SANDISK SSD/company-scratch/T-7441-idris/`:

- `t7441-wording.patch`: the extra-large wording in pywidget/ios/App/AIEdit/AIEditInstructions.swift and
  pywidget/docs/guide/widgets.md, matched to documents/app/widget-sizes.md (portrait is iPhone-only).
  Host suites `dsl` and `guide` passed with it (520 tests, 0 failed); the unit target never ran.
- `t7441-ui-pick.patch`: WidgetKitCheckTests.addTreeWidget sends systemExtraLarge and
  systemExtraLargePortrait to `addTreeWidget(value: "Widget")`; homeWidgets() names a placed widget over
  500 pt wide systemExtraLarge and one over 450 pt tall systemExtraLargePortrait. Written, never compiled or run.
- `board-add.txt`: two drafted leftover lines (not added), for if the task is sliced.

Left: apply both patches (`git apply`), run PyWidgetTests, commit the wording; then the extra-large views.
Idris's call on which premades suit one: countdown, distance, altitude, storage, progress, clocks, github.
Dice does not: two more views would take its largest tree over the 128 KB check in test_premade_dice.py.
Each needs systemExtraLargePortrait (342x554 pt) and systemExtraLarge (628x300 pt) in FAMILIES and
draw_body (and the refresh corner's _CONTENT sizes), premade_catalog.py and the premade-trees fixtures
regenerated. Seen on the iOS 27 Simulator: iPhone 17e for portrait, iPad Air 11-inch (M4) for extra large;
the two boots 45 minutes apart (T-5972).
{% endraw %}

</div>
