---
layout: "default"
title: "T-9891 handoff"
section: "documents"
description: "Paused by the Investors&#x27; app-work pause (#503 c7889287914, 10:23 AM ET; Jeremy confirmed it at 12:14 PM ET). The work is in ops/plans/T-9891-handoff.patch, made against personal/b3 at 5b58b83dd9. The patch touches 10\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9891-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/T-9891-handoff.md</code></span></div><h1>T-9891 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paused by the Investors' app-work pause (#503 c7889287914, 10:23 AM ET; Jeremy confirmed it at 12:14 PM ET). The
work is in `ops/plans/T-9891-handoff.patch`, made against personal/b3 at 5b58b83dd9. The patch touches 10 files: 9
under pywidget/ios and documents/app/builder.md. To pick it up, run `git apply ops/plans/T-9891-handoff.patch` from
main and check that it applies. App/Projects has moved often, so a conflict is possible.

## The six Lows (Pernille's review of T-9430, ops/reviews/a72adb60…935534.md): all six are written

1. **Page claim reworded.** ProjectLayers decision 4 now says the badge is widget-only until Pages come to the Builder
   (T-4478), and that T-4478 has to change it. builder.md says the same.
   - In the UI, a Page row on the page of a project that has a badged widget shows `ProjectLayers.widgetOnly`.
   - A card or Compact row of a project that holds a Page says the same words to VoiceOver (`cardSpoken`).
2. **The setup read is off the main actor.** `ProjectSetupModel.readLayers` runs as a detached task. It publishes only
   the newest read and has a `layersLoaded()`. The reader can be injected (`layersReader`).
3. **The badge follows the fingerprint check.** It comes from `BuilderKeep.check`, not from `builder.on`:
   - `off` and `turnOff` give no badge;
   - `clean` and `repair` badge each widget whose design passes the strict read.
4. **New tests** in ProjectLayersTests:
   - a held-design premade copy (Quote);
   - the badge drawn on a widget card, a Compact row and a Projects card.

   The drawing tests reuse T-0866's helpers in ProjectLastRunsTests. Only their visibility changed, plus a `width:`
   argument; nothing was copied.
5. **Maren's words.** Her strings are used as she sent them, inside creative/approved.md item 8:
   - "Editable in Layers";
   - "Layers edits widgets only, for now. Change a Page in its code.";
   - "Has widgets you can edit in Layers";
   - no hint.
6. **The Home Screen planner row** (App/Layouts/HomeScreenRow.swift) shows the badge when its layout holds a badged
   widget, and says Maren's line 3. This adds `layers` to `LayoutWidgetLibrary.Entry` and to `HomeScreenRowSummary`.

## Tests

- **Passed:** J-20261220-1203-land-chk-a5ab71-3-289d4d ran on the uncommitted patch at cab24e65: exit 0, 111
  executed, 0 failures. The run was narrowed (T-7531) to 6 classes: HomeScreenRowShelfTests, ProjectLastRunsTests,
  ProjectLayersTests (all 12 passed, the 7 new ones included), ProjectListingTests, ProjectPartsTests and
  WidgetFactsTests.
- **Not run:** the whole PyWidgetTests target (`XC_WHOLE_TARGET=1`). It was waiting in the queue when the pause came
  and was withdrawn before it had a place, so nothing ran. HomeScreenPlacementTests and the other users of
  LayoutWidgetLibrary and HomeScreenRowSummary have not run against this change.

## Left

1. Apply the patch.
2. Run `xcodegen generate`.
3. Run the whole unit target with `XC_WHOLE_TARGET=1 tools/xc_run.sh T-9891 --here -- … -only-testing:PyWidgetTests
   test`. An uncommitted change needs `--here`.
4. Commit by path, with the subject "T-9891 Idris:" and Plain, Evidence and ws lines.
5. Pernille re-reviews.

The Page note and the planner row's badge have not been seen on a Simulator.
{% endraw %}

</div>
