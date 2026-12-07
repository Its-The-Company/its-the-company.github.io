---
layout: "default"
title: "T-7449, T-7456, T-7457: what is built, and the one step left (the canvas view)"
section: "documents"
description: "documents/app/builder-canvas.md: documents/app/builder-canvas.md is in use by T-7455 (maren) documents/app/builder.md: documents/app/builder.md is in use by T-7455 (maren)\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7449-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7449-handoff.md</code></span></div><h1>T-7449, T-7456, T-7457: what is built, and the one step left (the canvas view)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-06. Scratch copy `T-7449-idris/wt`. Investor an Investor #325 c7450315202, item 5; the frames are
pywidget/docs/design/builder-layout-2.md sections 3, 4 and 10.

## Refused, so not done (T-0848)

`python3 tools/claim_paths.py add T-7449 --owner idris ...` at 6:00 PM said:

    documents/app/builder-canvas.md: documents/app/builder-canvas.md is in use by T-7455 (maren)
    documents/app/builder.md: documents/app/builder.md is in use by T-7455 (maren)
    pywidget/ios/App/Builder/BuilderCanvasView.swift: pywidget/ios/App/Builder/BuilderCanvasView.swift is in use by T-7455 (maren)

So the pinned preview, the swap of the old list for the new one, the docs pages, and the UI tests that need the new
list on screen wait until T-7455 releases those three files.

## Built (no claim refused)

- `App/Builder/BuilderRowFacts.swift` (Foundation only, linked into Core): type word (Divider reads Line), icon, head,
  detail line, spoken label; which controls a type's row holds and which its Advanced holds (section 10's table);
  one open row and a session-long Advanced (`Open`); rename (`title`, `BuilderLayout.withTitle`); a Text's words with
  values as one field (`{name}`, `parse`, `settings`, T-7453's parts); opacity percent; the nine places.
- `App/Builder/BuilderCanvasModel.swift`: `rows` (the widget's own layer first, folded containers), `folded`, `open`,
  `openRow`, `tapRow`, `toggleFold`, `rename`, `setWords`; Add opens the new layer's row (frame 27);
  `BuilderCanvasWords.facts` and `onlyAt` ("Medium only"); `BuilderRowWords`.
- `App/Builder/BuilderLayerRow.swift`: `BuilderLayerList` and its rows (frames 02, 06, 07, 19, 26, 28, 29) and every
  gap-list control (name, Words + Data, Value format and unit, align, spacing, least length, Line opacity, Size, Place,
  Shows at, Background, Corners, Padding, Opacity).
- `App/Builder/BuilderStylePanel.swift`: `parts` and `framed`, so the row and Advanced reuse its sections; the point
  field takes a unit (pt or %).
- Tests: `Tests/Core/BuilderRowFactsTests.swift` (7), `Tests/BuilderLayerRowTests.swift` (4, hosted).

## The step left, in BuilderCanvasView.swift (frames 02, 06, 14; section 10's "Pinned preview" rule)

1. Body: a `VStack(spacing: 0)` of the pinned part (session notice, the stage `canvas`, a tool row with the size
   control, Undo, Redo, Theme (T-7455's button) and Add; then a hairline) and a `ScrollView` holding only the list:
   problem and unsaved lines, `BuilderLayerList(model: model, editable: open)`, `BuilderLayerDataFiles` for the open
   row. Keep `.scrollDisabled(fingerDown)` on the list's scroll view only. The stage then never moves when the list
   scrolls, and the AI panel (T-7451) takes height from the list, never the stage (300 pt kept).
2. Remove `selectionBar`, the `BuilderStylePanel` under the canvas and the private `layers` list; the open row now holds
   the Move menu (`builder.moves`), the settings and Advanced.
3. Move Undo, Redo and Add from the navigation bar into the tool row (the bar holds Discard and Save in editing).
4. UI tests then: BuilderCanvasUITests `move()` taps a row only when `builder.layer.settings` isn't already open under
   it (a second tap closes it); new tests: a Text row opens, Advanced shows `builder.style.width`, 117 typed redraws the
   widget, the row closes; BuilderLayoutUITests: with 10 layers (Add x 8), swipe the list and assert
   `builder.canvas`'s frame is unchanged, and read a row's label ("Text, ..."). Run with the AI panel open, minimized
   and closed.
5. Docs: documents/app/builder-canvas.md and builder.md, the list and the row as built.

Not in these lines: the size handle (T-7464, frames 14 to 16, after T-7450), Layers \| Code (T-7468), the theme's well
(T-7455), "Connect another data file" (its own line), a Button running the person's function (open question 1).

## 2026-12-06 evening: the canvas step built (after T-7455 released the three files at 9:13 PM)

Claimed at 9:13 PM (no refusal): BuilderCanvasView.swift, the two docs, BuilderCanvasUITests, BuilderLayoutUITests; at
9:19 PM BuilderAnimationProUITests and the new BuilderLayerListUITests.

- `BuilderCanvasView`: the stage, the tool row (`builder.tools`: size, Preview, Undo, Redo, Theme, Add) and the notes
  pinned above a hairline; a ScrollView holding only `BuilderLayerList`. `views:` is the slot for T-7468's Layers \| Code
  picker (between the tool row and the hairline); BuilderScreen.swift was not touched. A piece chosen on the widget
  opens its row and scrolls it to the top. The open row's head sticks under the hairline (a copy, hidden from VoiceOver).
- Removed: `selectionBar`, the style panel under the canvas, the plain `layers` list, the toolbar's Undo, Redo and Add.
- `BuilderLayerRow`: the head is `BuilderRowHead` (reused by the stuck copy); the data files moved into the open row.
- Tests: BuilderCanvasUITests `move()` taps only a closed row; BuilderLayoutUITests opens Advanced for the size;
  BuilderAnimationProUITests reads the open row; new BuilderLayerListUITests (3 tests).
- Not done: the iPad column layout, T-7447's size filter, T-7464's handle, T-7450/T-7458's stage lock and zoom.

## Where it stands (12-07, 1:10 AM)

Green: the unit classes (42, J-20261206-2201-...-1877a2), Theme/AnimationPro/ReadyMade UI (6, J-20261207-0009-...-269435),
and 7 of 8 in Canvas/Layout/LayerList UI (J-20261207-0037-...-2083b7, the third and last try of that run). Left:
1. `BuilderLayerListUITests.testThePreviewStaysPinnedWhileTheListScrolls` needs Pro before Edit with AI (buy it through an
   SKTestSession as AIEditEntryUITests does, or turn Developer mode's Unlock Pro on); then its chat-open and minimized parts.
2. Run AIEditEntryUITests and BuilderLayerDataUITests (run C, stopped unqueued at 12:49 AM so T-7468's two runs could get
   the clone's slots, by the coordinator's word).
3. Screenshots to be looked at; frame 19's stuck head has no test of its own.

## 2026-12-07: on current main, joined with the Code view (Idris)

Rebased onto main 76708ca57f (T-7468's Code view, T-7469's fold). One conflict, BuilderLayerDataUITests at rain.py: main's
check (rain.py lands in Code, in place) kept, with Odalys's problem-line words in its message. Claims added at 7:18 AM
with no refusal: BuilderScreen, BuilderCodeView, BuilderCodeFold and the rest.

- Joined per frames 02, 18, 20 and builder-code-view 01, 03: `BuilderEditingViews` (BuilderCodeView.swift) hands
  `BuilderCanvasView(model:views:fold:code:)` the picker, the fold and Code. Under the tool row: the handle, the
  Layers \| Code picker, the hairline; Code takes the list's place under the one shared stage (no stage of its own on a
  Builder widget); Layers folds too; the folded line has Undo and Redo (frame 16). The pinned part fits the 300 pt the
  open chat leaves (frame 11). On iPhone a field of the Layers list folds the stage while it has the keyboard
  (`BuilderFieldTyping`; never a popover's or the chat's): the list had no room left for the field otherwise.
- A widget in code (no canvas) keeps T-7468's layout: picker at the top, Code's own stage and fold, the read-only
  display in greyed Layers (its widget drawn by BuilderCodeDisplay.swift, not claimed here).
- Tests: unit J-20261207-0725-...-04c462 (65, green) and again at 179f9f6d, J-20261207-1157-...-210ed4 (green); UI C
  J-20261207-1127-...-38d4ac (15, green). UI A, third and last try J-20261207-0943-...-591917 at d50e337e: 11 of 12;
  BuilderLayoutUITests' restyle test red at :86 (no keyboard for the width field: the list had no room), fixed in the
  app after it (c477795365, 007b407807) and not run again in run A.

Left: run A once more at HEAD for BuilderLayoutUITests; the handle is T-7469's two-state fold, not T-7464's three
sizes; the screenshots to be looked at.

## 2026-12-07 afternoon: Pernille's review fixed (Idris)

- M1: the name, Words, Unit and every point field commit on disappear when what was typed differs from the design (the
  model takes no edit that changes nothing, so a focus change and a disappear make one edit for Undo); a chip's Remove
  works on the field as typed. New UI tests: a name then another row (kept, one Undo takes it back); Words then Code.
- M2: builder-canvas.md's test record brought up to the runs below.
- Lows: 1 the chosen piece tapped again reopens its closed row (`BuilderCanvasModel.choose`, `reopened`); 2 Return in
  Words ends the field and saves; 3 the fold is a disclosure triangle; 4 the handle takes taps over 44 pt
  (interaction shape only, behind the tool row and picker); 5 the row tile is a ScaledMetric, the size control spans
  the row when it wraps and is a menu at accessibility sizes; 6 the + Data deviation stated; 7 nothingSelected gone.
- Runs: unit 65 of 65 J-20261207-1214-land-chk-a5ab71-2-455ad7 (451dbee8); UI A 13 of 13
  J-20261207-1330-land-chk-a5ab71-1-52b340 (dc6f7f6c, third try; the first two red, see the doc); UI C 15 of 15
  J-20261207-1414-land-chk-a5ab71-1-2817ab (dc6f7f6c).

Left: the screenshots to be looked at; the iPhone 17e Simulator check the board line asks for; Pernille's second review.
{% endraw %}

</div>
