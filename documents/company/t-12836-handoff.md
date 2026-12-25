---
layout: "default"
title: "T-12836: where it stands"
section: "documents"
description: "2026-12-24, lane a4, 9:40 PM ET. T-12750 (a layer whose file is gone) and T-12664 (a chosen widget&#x27;s settings come along) are on the same branch and are told here too."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12836-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/T-12836-handoff.md</code></span></div><h1>T-12836: where it stands</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
2026-12-24, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a4, 9:40 PM ET. T-12750 (a layer whose file is gone) and T-12664 (a chosen widget's settings come along) are on the same branch and are told here too.

## Written

- The finder of what a file can draw, the layer's rows and file picker, Run it now, the settings a chosen widget brings, a renamed file followed, an opponent's move read by a game that is a layer, and the guard for Edit with AI.
- The tap link settled size by size, the layer's background, and a list copied for each size (`docs/design/code-layer.md`).
- The join, which puts Python in the Add menu: four commits kept as `refs/scratch/a4-join`, planned in [`ops/plans/T-12836-join.md`](t-12836-join.html). It goes in after T-10080 (Setup as a tab), which changes the same place in `BuilderCanvasModel.swift`.

## Owed

- **First: why the join freezes the app.** On the MacBook, 12-24 (job J-20261224-1857-land-chk-9c72e9-1-320ae9, the join at 9bb2109a3d on the older base, exit 65): 53 of 54 unit tests passed (the 54th is the http test below), and both screen tests in `BuilderPythonLayerUITests` failed, each tried twice. The app's main thread stays busy for over 30 seconds as soon as a new widget's Builder opens, before any Python is added. The same start without the join passes (`NewWidgetLandingUITests/testANewWidgetOpensInTheBuilderEditing` at 1bf72c51a3, light and dark, job J-20261224-1959-land-chk-9c72e9-1-06d5d6, exit 0, 8:34 PM), so it comes with the join, or with the older base the join was tested on. Two readings of the code found no cause. The join doesn't land until it is found.
- An Xcode verdict that is green. The first one, on the MacBook, 12-24 (job J-20261224-1905-land-chk-a5ab71-3-32027a, exit 65), ran the code before the second reader's mends: 304 tests, 300 passed, 0 skipped, 4 red:
  - `BuilderPythonSettingsTests/testAProjectPastTheMostDataFunctionsBringsNothing`: its helper always failed a project the app must refuse.
  - `BuilderPythonSettingsTests/testTheViewIsWrittenWithWhatTheChoiceBrought` and `testWhatCameAlongIsShownOnTheStage`: their data function had no saved sample, so the canvas asked to test it first. A person who chooses a widget whose data function was never tested reads the same words ("Test sky once to see this widget with its sample data."), as for any untested value. The first of the two also removed a widget's file without taking it out of pywidget.json, which the app's Delete File does.
  - `BuilderPythonSectionTests/testRunItNowRunsTheWidgetWithTheWeb`: it asked an http address, which is refused before the network is asked.
  I read all four as faults of the tests and mended them in 555267317d and 109f01a60b.
- The second reader then found faults in how renamed files are followed (`BuilderFollow.swift`), so that part was written again in 658d3edc26 and 37a72a4b8c: the waiting renames are one map from a file's old name to its name now, each design takes them in one write, and only the Builder's Discard makes a followed rename owed again. A last mend, 7eec3cf7bd: a Discard right after a rename is no longer refused as "changed outside the app", and it waits for the renames of its own project alone. Random stories in a Mac program with the app's own code: 2 of 12,000 wrong, both the first known limit below; 0 of 2,800 after the last mend. The Builder's own saving is a stand-in in that program.
- The run of the changed classes at 37a72a4b8c (BuilderPythonSettingsTests, BuilderPythonSectionTests, BuilderPythonCodeTests, AIEditPythonLayerTests, BuilderDraftTests, BuilderFunctionScreenTests, ProjectHistoryTests, and the new widget's screen test): asked of the MacBook at 9:37 PM. VERDICT-PENDING
- The new tests shown red without their mends, for T-12750 (its first tests), T-12664 and the game layer. Of the second reader's mends, seen red in a small Mac program against 1bf72c51a3: Run it now's words, Edit with AI's sizes (the first refused case only; the others stand behind it), and two renames with the Builder off.
- The screen test and its pictures on the iPhone 17e Simulator, light and dark.
- A second reader for the mends made after e3608b536b and for the join.
- Maren's look at "It ran, but this layer has a problem: ...", "It ran, but one of the layers has a problem: ...", "Sky uses 1 more value.", "Sky uses 1 more setting.", "At Small: face() in clock.py", Edit with AI's refusal, and whether the long notes fit the capsule Connect uses.

## Known limits

- With the Builder off, a file is renamed, the renamed file is deleted and a new file takes its old name: the layer draws the new file, and nobody is told.
- Undo in a canvas that was open during a rename gives the layer the old name back. A copy made of a widget whose rename still waits isn't followed.
- `follow_file` in `pywidget_builder/rename.py` has no caller in the app any more; only its tests use it.
- A number, list or place setting still loses its default when the layer's file is gone: it needs a new kind of field in catalog.py, design.py and the Swift reader.
- When a chosen widget's setting has a name the project already uses, the setting stays in its own file and the person is told. The task's line said it would be given a new name.
- Edit with AI refuses a change that gives a Python layer a `show_on` naming every size, though that shows it at the same sizes as none.
- No test covers a file changed outside the app.
{% endraw %}

</div>
