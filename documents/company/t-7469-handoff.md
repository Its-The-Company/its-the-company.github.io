---
layout: "default"
title: "T-7469 handoff: what phase 2 of the Builder&#x27;s Code view needs, after T-7468"
section: "documents"
description: "Built (Pernille, 12-07, commit 9e9d1ceedc, partial). The widget&#x27;s run reports through its Report, not live: BuilderWholeRun.Report now carries printed (stdout and stderr, in order), summary, card and errorLine, and\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7469-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7469-handoff.md</code></span></div><h1>T-7469 handoff: what phase 2 of the Builder's Code view needs, after T-7468</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-06, from T-7468's copy (commits f8ccfde91b step 1, 00f782d461 step 2). Plan and frames:
[`pywidget/docs/research/builder-code-view.md`](../pywidget/builder-code-view.html) (frames 02, 03, 21 to 23, 26; "Edit with AI in Code", "The fold") and
[`pywidget/docs/design/builder-layout-2.md`](../pywidget/builder-layout-2.html) frames 14 to 16, 20, 22. Nothing here is built by T-7468.

## Where T-7468 leaves things

- `App/Editor/EditorPanel.swift`: the editor's code and console as one view (`EditorPanel`), with the split in
  `EditorPanelLayout.split(height, editing:, consoleOpen:)`. ContentView and the Builder's Code view host it.
- `App/Builder/BuilderCodeView.swift`: `BuilderEditView` (.layers, .code), `BuilderViewPicker`, `BuilderCodeView`
  (stage, strip, file bar, panel), `BuilderCodeFileBar` (file menu and a single Run button), `BuilderCodeFiles`,
  `BuilderCodeEdits`. Its header's decisions 1 to 7 say what was chosen.
- `BuilderScreenModel` (`App/Builder/BuilderScreen.swift`): `editView`, `codeEdits`, `layersLocked`, `codeFile`,
  `choose(_:)`, `openCode(_:)`, `openInCode(_:)`, `codeChanges()`; Discard and Save handle Code's edits in `finish`.
- The picker is at the top of editing in both views (decision 1), not under a pinned stage: the stage is
  `BuilderCanvasView`'s own in Layers until T-7449 pins it. Code draws its own stage (`builder.code.stage`).

## 1. The fold while typing (frames 03, 23; builder-layout-2 frames 14 to 16)

- Needs a stage both views share. Today Layers' stage is inside `BuilderCanvasView` (claimed by T-7455, then
  T-7449's pinned stage). Either T-7449 lands first and the fold folds its pinned stage, or T-7469 <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> the stage out
  of `BuilderCanvasView` itself (needs that file's claim). Then move `BuilderViewPicker` under the stage and its tool
  row, with the handle between (frame 01), and drop Code's own stage.
- State on `BuilderScreenModel`: `previewFolded: Bool`, `foldedByHand: Bool?` (nil: the automatic rule). Reset both in
  `startEditing` and in `finish` (a hand fold is kept until Save or Discard).
- Automatic rule, iPhone only (horizontal size class compact): folded while the keyboard is up, i.e. while
  `console.editorEditing` is true (ConsoleEditor sets it as first responder) or another field is first responder;
  unfolded when it goes; skipped when `foldedByHand != nil`. iPad never folds by itself. At accessibility text sizes
  start folded on iPhone.
- The folded strip: one line with the widget small, its size, its last run ("drawn in 38 ms", from the run report
  below), Undo and Redo; a tap unfolds. Spoken words from `GalleryVoice.spoken`.
- The handle is one adjustable accessibility element, "Preview, shown/folded", with Fold and Show actions;
  double-tap toggles. Reduce Motion: no animation. The fold must never move the caret or scroll the code.
- `EditorPanelLayout.split` already gives the editor up to 320 pt while typing; with the fold, the panel simply gets
  the stage's height back. Check the console's 88 pt floor still holds at 844 pt with keyboard and key row up.

## 2. Run into the console (frames 02, 03, 21)

- Run becomes a menu with a default (`BuilderCodeFileBar`): "Run this file" (today's `console.run()`, default for a
  data function, helper or script) and "Run the widget" (default when the open file is the widget's view or design).
- The whole-widget run is `BuilderWholeRun.run(view:widgetID:data:...)` (T-6081), a preview run. Its records never
  reach the console: `ConsoleModel.render` (App/PyWidgetApp.swift) drops stdout/stderr/finished whose `runID` isn't
  `lastRunID`. Two ways, pick one: let `render` accept a second, "widget" run ID set by the Builder for the run's
  duration, or have the widget run report through the console's own run. Either is the runtime change the plan gives
  Pernille; preview records must keep their stdout (check PyBridge's preview context doesn't discard it).
- The console shows the run under a header, "Widget: <title>, <size>" (like `ConsoleModel.runHeader`), then the
  printed lines, the traceback card if it fails (`model.traceback`, the same `TracebackCard`), and "Drawn in N ms."
  from `BuilderWholeRun.Report`. The stage is drawn from the report's tree; a failure dims the last drawing and marks
  the line (`EditorPreview`'s rule, T-6750), also when the error is in another file of the widget.
- VoiceOver announces "Drawn" or "Failed, line N". Keep ⌘R; the stage redraws on Run, never on typing.
- T-7468's `.onChange(of: console.running)` redraw in `BuilderCodeBody` can go once Run the widget draws the stage.

**Built (Pernille, 12-07, commit 9e9d1ceedc, partial).** The widget's run reports through its `Report`, not live:
`BuilderWholeRun.Report` now carries `printed` (stdout and stderr, in order), `summary`, `card` and `errorLine`, and
`ConsoleModel.runWidget(title:size:viewFile:run:)` writes "Widget: <title>, <size>", the printed lines, then
"Drawn in N ms" or the failure's summary, sets the card (its `<editor:widget.py>` frames open `viewFile`), and
announces "Drawn" or "Failed, line N". The console's Run and the widget's run wait for each other (`widgetRunning`).
`BuilderWholeRun.run(_ target:)` runs a `BuilderPreviewModel.Target`. The menu is `EditorRunMenu` with
`EditorRunChoice.preferred(open:widgetFiles:)` (App/Editor/EditorPanel.swift). Tests: `Tests/ConsoleWidgetRunTests.swift`.

**Placement, after T-7449 lands (BuilderCodeView.swift and BuilderScreen.swift were held by it).**
1. In `BuilderCodeFileBar`, replace the `if console.running != 0 { Stop } else { Run }` block with
   `EditorRunMenu(console: console, choice: EditorRunChoice.preferred(open: open, widgetFiles: <the widget's view and
   design paths>), canRunFile: open != nil, canRunWidget: <a target exists>) { Task { await model.runWidget() } }`.
2. In `BuilderScreenModel`, `runWidget()`: build the target as `BuilderCanvasModel.previewTarget` does (the output's view
   text, `BuilderProduct.widgetID`, `bound`), then `if let r = await console.runWidget(title: title, size:
   BuilderMoves.Words.size(family), viewFile: <view URL>, run: { await BuilderWholeRun.run(target) })`, set `drawn` from
   `r.tree` (a failure keeps the last drawing, dimmed, EditorPreview's rule) and `problem`; then drop the
   `.onChange(of: console.running)` redraw.
3. The UI test: Code, Run the widget, the console shows the view's printed line and "Drawn in".
4. `documents/app/editor.md` (held by T-7449 at 9:54 AM): Run's menu and the widget's run, once placed.

**Placed (Pernille, 12-07, after T-7449).** Steps 1 to 4 above are built: `EditorRunMenu` in `BuilderCodeFileBar`,
`BuilderScreenModel.runWidget()` (target as `previewTarget` builds it, read after the console's save; the stage from
the report, through `BuilderCanvasModel.showRun` on the shared stage; `runFailed` dims Code's own stage), the
`.onChange(of: console.running)` redraw gone, ⌘R on a hidden button for the default, and Stop for the widget's run
(`BuilderWholeRun.run(started:)`, `ConsoleModel.widgetRunID`). UI test:
`testRunTheWidgetPrintsInTheConsoleAndAFailureShowsTheCard`. Left: dimming the shared stage after a failure (one
`.opacity` in `BuilderCanvasView`'s `BuilderCanvasWell`, keyed on `BuilderScreenModel.runFailed` or a canvas flag;
that file was left for the stage tools).

## 3. The slim Edit with AI bar (frames 21, 23)

- In Code the bottom of the Builder is today T-7451's full-width `AIEditBuilderButton` / `AIEditMinimizedBar`
  (`BuilderScreen.bottomBar`). In Code, swap in a 40 pt bar under the console saying "Sees <open file>"
  (`model.codeFile`); Layers keeps the 46 pt button.
- While typing it rides above the keyboard, in the keyboard's row with the editor's keys: `EditorKeyRow`
  (App/Editor/EditorKeyRow.swift, a UIKit input accessory view, @MainActor) needs a slot for it, or the bar sits in
  a SwiftUI `safeAreaInset(edge: .bottom)` that the keyboard pushes up. Minimized, it shows the chat's last line ringed
  in the accent (`AIEditOverBuilder.barLine`).
- One chat for both views is already true (T-7468 keeps `chatShown` across a switch, and `aiEditFocus` is the open file
  in Code). Still to add: the lines on screen and the selection with the request, and the sheet's header
  "sees widget.py, lines 8–13". That needs the editor to report its visible lines and selection (ConsoleEditor).

## 4. Marks and links from Claude's changes (frame 22)

- Changed lines get a gutter bar on the soft ground until the next edit. `App/Editor/EditorMarks.swift`
  (`EditorMarks`) and ConsoleEditor's `runMark` are where a mark is drawn; add a set of changed line ranges for the
  open file, computed from the session's change (`AIEditDiff`) against the text before, cleared on the next keystroke.
- Each change card in Code links to its lines ("Lines 11–12"): tap scrolls the code to them under the sheet
  (`console.goToLine`). In Layers the card opens the change's block, as today.
- T-7468 reloads an unedited open file after each settle (`ConsoleModel.reloadIfUnedited`). If the person has typed
  into the same file since, the editor keeps its text and the save then refuses (the disk changed under it) with the
  editor's own "Couldn't Save"; decide whether T-7469 asks instead.

## Known limits T-7468 leaves (not T-7469's unless taken on)

- Editing the Builder's own view in Code and turning the Builder off: Discard then says the Builder is off and
  can't put the design back (BuilderDraft's `.off`), instead of turning it back on as the plan says.
- A file both Claude and the person changed in Code is left by Discard and named in its note (Claude's part of the
  draft only puts back a file still as Claude left it).
- With no Builder (a widget written in code), Claude's changes in editing don't join the draft (there is no
  `BuilderDraft`); only the person's Code edits are put back.
- The design file isn't in the file menu (the window's editor doesn't take design files, T-6694).
- `documents/app/builder.md` wasn't updated (its claim was held by T-7455); the Code view is described in
  `documents/app/editor.md`, "Code in the Builder".

## Tests to extend

`pywidget/ios/UITests/BuilderCodeViewUITests.swift` (the picker, a code widget on Code, Discard of a code edit),
`pywidget/ios/Tests/BuilderCodeFilesTests.swift`, `pywidget/ios/Tests/EditorPanelTests.swift`. T-7469's done-when:
on the iPhone 17e Simulator the preview folds while typing in Code and a whole-widget run prints in the console.
{% endraw %}

</div>
