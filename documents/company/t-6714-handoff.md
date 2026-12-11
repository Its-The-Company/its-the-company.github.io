---
layout: "default"
title: "T-6714 handoff: the Builder&#x27;s frame without the name&#x27;s Text, run in Xcode, red in tests that leaned on the Text"
section: "documents"
description: "Where it is: scratch folder T-6714-idris (python3 tools/scratch.py where), file t6714-v2.patch (32 files; it replaces t6714.patch, which is the first sitting&#x27;s 24 files). Made against HEAD 09b67d1276; apply with git\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6714-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/T-6714-handoff.md</code></span></div><h1>T-6714 handoff: the Builder's frame without the name's Text, run in Xcode, red in tests that leaned on the Text</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-11 (feature session T-4186, step 1, second sitting 9:27-11:33 AM ET). No code committed: the step's
first real Xcode runs went red in tests written on the old starting Text; the fixes are written, the red unit classes
re-run green (below), the UI fixes not yet run and the four picks not yet seen.

**Where it is:** scratch folder `T-6714-idris` (`python3 tools/scratch.py where`), file **`t6714-v2.patch`** (32 files;
it replaces `t6714.patch`, which is the first sitting's 24 files). Made against HEAD 09b67d1276; apply with
`git apply "<scratch>/t6714-v2.patch"`, then `(cd pywidget/ios && xcodegen generate)`.

**What the patch does** (first sitting, unchanged): the base design (`pywidget_builder/base.py`) is its root and the
corner layer's refresh button, no content block (ADR-008 s22.1); the wire's `text` key is gone; new tests in
`NewProjectTests`, `BuilderCompileRunTests`, `test_compiler.py`, `test_builder_run.py`; docs `new-project.md`/`.svg`
and the catalogue entry back to "being built".

**Added this sitting**
- `BuilderKeepCase.makeWithText` (Tests/BuilderKeepTests.swift): a new widget plus a Text holding the project's name,
  first on the widget's layer, saved through a `BuilderSession` (design, `widget.py` and fingerprints agree). Used by
  the classes that went red: BuilderLayerRow, BuilderCanvasPlace, BuilderCanvas, BuilderCanvasTheme, BuilderAddConnect
  (`canvas`), BuilderDisplaysAndSizes (the "Phases" test), BuilderDraft (Discard, With AI, Count only).
- `XCUIApplication.addStartingText()` now adds the Text, then Save, then Edit, so editing starts as on the old Text:
  saved, nothing chosen, no row open (an added layer comes chosen with its row open, T-7457).
- `BuilderTextFitUITests` makes its widget with `makeWidget` (it still expected widget.py to open, from before T-7462)
  and adds its Text. `BuilderLayoutUITests` line ~354 checks the Text row says "Text" first (it no longer carries the
  widget's name). Reviewer: this weakens the "named layer" check; a named Text would restore it.
- `NewWidgetLandingUITests.testAScriptAndFromScratchShowNothingOfTheBuilder`: a Script pick (editor, then project
  page) and From scratch (project page) show no `builder.` control and no "Back to the Builder"; shots kept
  (`t6714-script-editor`, `t6714-script-project-page`, `t6714-scratch-project-page`) beside the landing test's
  `t7838-new-widget-on-layers-*` (Widget alone, with page, with script).

**Runs this sitting (all on the MacBook runner, `tools/xc_run.sh T-6714 --local`)**
- build-for-testing 9:30 AM, J-...0930-...518ecd: green, but land_xc narrowed it to 3 classes (24 tests).
- **Tool fault (for Odalys):** the class run at 9:35 AM printed "exit 0; read from J-...518ecd" though none of its 15
  filters but NewProjectTests/BuilderKeepCase had run: `xc-check/split-pair.json` keeps that job with
  `only: ['PyWidgetTests']` (what was asked, not the 3 classes land_xc ran), so `pair_kept`'s `covers()` passes any
  unit filter (tools/xc_route.py, T-5476 + T-7531). Not counted as green here.
- Whole unit target (XC_WHOLE_TARGET=1) 10:17 AM, J-...1016-...49bf69: **red, 3932 run, 21 failing**, all in the 7
  classes above (XCTUnwrap of the Text's id; a row list without text.1; BuilderDraft counts 1 vs 2, 3 vs 4).
- UI suites (11) 10:02 AM, J-...1001-...41ddd0 (tree before the UI fixes above): **red, 63 run, 10 failing**: Canvas
  (refresh drag), LayerList x3, Layout x4, TextFit, Theme; causes as in "Added" (the added Text chosen with its row
  open; TextFit's old flow; the Text's name). AddConnect, DisplaysAndSizes, NewWidgetLanding, ProjectSetup,
  ConsoleEditor, EditorGate passed.
- Re-run of the 7 red unit classes + BuilderKeepTests after `makeWithText`, 11:05 AM, J-...1105-...381df2: **green, 88 run,
  0 failing**. The whole unit target has not run again since the fix.
- Local `--here` run for the pictures (NewWidgetLandingUITests with -resultBundlePath ops/runs/t6714-shots.xcresult):
  refused 9:50 AM, the Mac mini 0% idle (T-5865).

**Owed, in order**
1. Apply v2; the unit classes above, then the whole unit target once (XC_WHOLE_TARGET=1; without it land_xc narrows).
2. The 11 UI suites (about 54 min on the runner, so start it early); ProjectSetupUITests' walk expects Text 1.
3. The pictures: one `--here` run of NewWidgetLandingUITests with `-resultBundlePath`, then
   `python3 tools/xcresult_shots.py <bundle> <out> --match t` and look at the 6 shots (the four picks).
4. Then the commit with Plain:/Evidence:/ws:, and the catalogue entry's method text if the shots show it.
{% endraw %}

</div>
