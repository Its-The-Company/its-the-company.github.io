---
layout: "default"
title: "T-12808, the theme button out of the Builder: written and reviewed, its last tests not run"
section: "documents"
description: "The session ran out of time waiting for test places on the MacBook, and for about ten minutes the Company SSD did not answer. No test was red. Nothing of the change is on main."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12808-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span><span><code>ops/plans/T-12808-handoff.md</code></span></div><h1>T-12808, the theme button out of the Builder: written and reviewed, its last tests not run</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Operator, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a5, 31 December 2026, 2:27 AM ET. The change is `ops/plans/T-12808-handoff.patch`: 31 files, made on
0aa26f7f4a2. At 2:27 AM ET it applied to main at 003b5db7c4f with no conflict:

    git apply --3way ops/plans/T-12808-handoff.patch

The session ran out of time waiting for test places on the MacBook, and for about ten minutes the Company SSD did not
answer. No test was red. Nothing of the change is on main.

## What ran

- Unit tests: 337 run, 1 skipped, 0 failed (MacBook, J-20261231-0114-land-chk-a5ab71-3-009780), on the change **before** the
  review fixes.
- After the fixes, as Idris reported them: the typecheck of app and tests has 0 errors; the test lint, formula_kinds and
  xcstrings_add_test (17/0) pass. swift_strings_catalog_test is 32/1, with the same 39 findings as the base commit.

## What is left, in order

1. Run the unit classes again, each as its own `-only-testing:PyWidgetTests/<Class>`: those of the changed files
   `BuilderCanvasThemeTests`, `BuilderPythonLayerSettingsTests`, `BuilderTestRunTests`, `BuilderThemePairTests`,
   `BuilderWholeWidgetTests` and `BuilderThemeTests` (in `Tests/Core`).
2. The UI classes, none of which has run with this change: `BuilderThemeUITests` (new cases), `BuilderLayerListUITests`,
   `BuilderLayerPanelUITests`, `BuilderRowSettingsUITests`, `BuilderTestRunUITests`,
   `CutOutLettersThreeWaysUITests`.
3. The board line asks BuilderThemeUITests for "a widget already on a theme draws the same". Its three cases by name are about
   a widget on Paper, so check that one covers a widget on another theme, or add it.
4. Pictures on the iPhone 17e Simulator, looked at: a new widget's canvas, and the widget's own row with the Light and Dark
   background wells open, in light, dark and the largest text. None has been made.
5. Commit with the message below, its Evidence line filled in; then the whole change is read again and
   `tools/merge.sh review` run. Take this note and the patch away in the same commit.

`tools/xc_run.sh --here` was refused by the gate at about 1:14 AM ET and sent to the MacBook. In the MacBook's queue, a run that
leaves with exit 75 keeps its place only when the same copy asks again within an hour, so ask for the UI run early.

## The review (Pernille, read only, on the patch as of 1:12 AM ET) and the wording (Maren)

No app fault that blocks. Idris reports the findings below fixed; nobody has read the fixes since.

- BuilderThemeUITests looked for the background wells without opening the Look group or tapping Add a background.
- theme.md: when the wells show, and that each color has Light and Dark wells.
- A Python color that starts as `accent.soft` read "Paper's icon color".
- Dead view body in BuilderThemePanel.swift, a stale comment in BuilderTheme.swift, and the panel still described in
  builder.md and builder-catalogue.md.
- The widget's own row says Background, not Ground (Maren). None of the 20 new strings needed a change.

Decided, not in this change: going back to Paper's background when it was changed in the old panel, and one background for
all displays (T-15115); a line saying what Paper is, and What It Did's old words (T-15114). Both wait for this task.

## The commit message

    T-12808 Idris: the Builder has no theme button; the widget's own row sets its colors, typeface and corners

    The theme button, its popover and the list of ready-made themes are gone (Investor an Investor #503 c8041144138 and
    c8041352505). A new widget still starts on Paper and its file says so. A widget on a theme draws from the same values
    as before and its file is not rewritten.

    Rows say Paper's, the widget's, its own or the system's. A color that a Python layer's code names by role reads
    Paper's on every widget: the renderer draws those roles in Paper's colors whatever the widget's own row holds. The
    widget's background, under Advanced options once it has one, has a well for Light and one for Dark: the panel could
    set the dark one with the phone in light, and the row's one well could not.

    Two things the panel did that the row does not: on a widget whose background was changed in the panel, the row can't
    yet go back to Paper's background; with several displays the panel set one background for all and the row sets one
    display's.

    62 strings with no use left are removed with tools/xcstrings_add.py --remove (new; tests/xcstrings_add_test.py).

    Cases that went with the panel: picking a theme, its Custom state, its question and that question's words, the
    swatches, the pending tile, retired themes in the list, a pick per mode with its switch, the mode control, the color
    page with one picker for the mode, a background picked for both modes, Make dark mode different. Behavior that still
    exists keeps a case in BuilderWholeWidgetTests, BuilderThemeTests, BuilderCanvasThemeTests or BuilderThemePairTests.

    Plain: The Builder no longer has a Theme button; a widget's colors, typeface and corners are set on its own row in Layers, and widgets already made look the same.
    Evidence: (what ran, with its job)
    ws: design
{% endraw %}

</div>
