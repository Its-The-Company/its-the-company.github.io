---
layout: "default"
title: "T-6714 handoff: the Builder&#x27;s frame without the name&#x27;s Text, written and not run in Xcode"
section: "documents"
description: "Where it is: scratch folder T-6714-idris (python3 tools/scratch.py where), file t6714.patch, 24 files, no untracked files. It applies cleanly (git apply --check) to HEAD 126ba6d175 (main addacc5f26 plus T-6669&#x27;s commit)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6714-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/T-6714-handoff.md</code></span></div><h1>T-6714 handoff: the Builder's frame without the name's Text, written and not run in Xcode</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-11 (feature session T-4186, step 2). No code committed: the Xcode runs never started (below).

**Where it is:** scratch folder `T-6714-idris` (`python3 tools/scratch.py where`), file `t6714.patch`, 24 files, no
untracked files. It applies cleanly (`git apply --check`) to HEAD 126ba6d175 (main addacc5f26 plus T-6669's commit).

**What the patch does**
- The base design (`pywidget_builder/base.py`) has its root and the corner layer's refresh button and no content block
  (ADR-008 s22.1). `document` makes the old Text variant only when given a `text_id` (a fixture); the app sends none.
- The wire's `text` key is gone: `builder_run.py` (base is `{name, root, corners}`), `BuilderRunRequest.base`,
  `BuilderCompile.base`, bridge-contract s7 text, a comment in `BuilderProducts.swift`.
- New tests: `NewProjectTests` (the frame has 2 blocks and draws no `ui.Text`; the stored design compiled again gives
  `widget.py` and its own bytes; a Widget+Script pick; Script, Page and From scratch write no `builder` key and give no
  Builder context, Builder file, `present` page model or "Back to the Builder"); `BuilderCompileRunTests` (frame has 2
  blocks, 4 lines; the old-starting-text equivalence now compares against the frame plus a Text added in the test);
  host tests in `test_compiler.py` (all 8 sizes, 4 corners) and `test_builder_run.py`.
- Test fixes for the missing Text: `BuilderKeepTests.changed(text:)` and two spots in `AIEditBuilderTests` add a Text
  when none exists (they force-unwrapped it); UI suites that drew on the starting Text call the new
  `XCUIApplication.addStartingText()` (UITestLaunch.swift): Add, Canvas, Displays and sizes, Layer list, Layout, Theme;
  ProjectSetupUITests' walk now expects Text 1 for its first added Text.
- Docs: `documents/app/new-project.md` and `.svg` (frame empty; the tested/not-yet list rewritten);
  [`documents/builder-catalogue.md`](../builder-catalogue.html) (the frame's entry back to "being built" until it is seen).

**Host result:** `tools/host_keep.py run --wt . --task T-6714`: 25 suites on each of 2 interpreters, 7548 tests, 0 failed.

**Owed (nothing of this has run in Xcode)**
1. `build-for-testing` (xcodegen first), then the unit run: NewProjectTests, BuilderCompileRunTests (BridgeTests),
   BuilderKeepTests, AIEditBuilderTests, plus the plan's EditorTooling/Gate/CaptureMap/ConsoleEditorOpen classes, then the
   whole unit target.
2. The UI runs: the 8 suites above plus NewWidgetLandingUITests, ConsoleEditorUITests, EditorGateUITests.
3. The four Simulator views on the iPhone 17e: a Widget pick, a Widget and Script pick, a Script pick, From scratch
   (the last two show no Builder section, banner, switch or "Back to the Builder"). Then the Plain:/Evidence:/ws: lines.
4. Risks to read first when it runs: a UI test that still assumes the Text on a new widget (grep `builder.piece.text.1`
   after `makeWidget`); `BuilderLayerListUITests.rows`; `BuilderPageModel(...).present` in the new test.

**Why not run:** three tries of `xc_run.sh ... build-for-testing --local` (8:21 AM, 8:41 AM, 9:01 AM ET) each waited about
1200 s in the runner's queue (2 checks at once, 1-2 ahead) and ended exit 75, "no place in the queue"; the session then
reached its merge point. To apply: `git apply "<scratch>/t6714.patch"` at or after 126ba6d175 (hand-fix if main moved).
{% endraw %}

</div>
