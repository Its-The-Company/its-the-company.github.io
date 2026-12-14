---
layout: "default"
title: "T-4281 handoff: show where a widget runs, its memory and time"
section: "documents"
description: "Left: Maren&#x27;s words (item 1 above, still DRAFT); the stand-alone editor (EditorPanel in PyWidgetApp) shows no strip, since it does not know which widget a file belongs to; a seen UI test needs a way to seed a widget&#x27;s\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4281-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/T-4281-handoff.md</code></span></div><h1>T-4281 handoff: show where a widget runs, its memory and time</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-11 (feature session T-4186, step 3). Partial slice: the readout's model and its words, no view yet.

## Done in this slice

- `pywidget/ios/App/Editor/LaneReadout.swift`: `LaneReadout.make(id:moved:rows:)` turns what the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> already keeps
  into what the editor will show: the lane (app when `lane-moved` names a reason, else the widget), the reason, the
  peak memory against the widget's 23 MB free (W, `LaneChoice.widgetBudget`), the run time against 2.0 s, and where the
  figures came from: the widget's own rows ("measured in the widget on this phone, n runs"), else the app's rows
  ("estimated in the app"), else "not measured yet". The two sources are never mixed; the largest of the latest 20
  rows of one source counts, since the rule moves on a run that does not fit. `peak_mb` is the run's own memory in
  both lanes since T-2232 (0ca3e20516), so Ines's 11-13 note on this line is met by the data, not by this code.
- `LaneReadout.Words`: plain-English lines for every reason (fits; needs N MB, the widget has 23 free; took N s, the
  widget allows 2.0; imports a module the widget cannot load; moved to the app after the widget was stopped on this
  phone). They are DRAFT: the line says Maren drafts the words.
- `pywidget/ios/Tests/LaneReadoutTests.swift`: 8 tests (each reason, each source, other widgets' and console rows left
  out, only the latest rows, the figures tied to the lane's own constants).

## Left

1. Maren: the copy rows for the lane, the reason, the two figures and the three sources (the DRAFT words above are a
   starting point). Also a word for a widget-lane script whose measured figure is over once (one strike, T-4632): it
   still runs in the widget, and today the readout says "Fits" beside a figure that is over.
2. The view: a strip under the open widget script in the editor (App/Editor/EditorPanel.swift is the likely home),
   fed by `LaneRunFiles(folder:).movedReason()` for the widget's folder and the run log's rows for its id; only for a
   file that is a widget's entry script. Light and dark.
3. Run log rows: the board line says the rows carry the same figures; `peak_mb`, `duration_ms` and `lane_reason` are
   already there. Check the Runs log screen shows them in the same words.
4. Seen: iPhone 17e Simulator, light and dark, both lanes and all three sources, screenshots kept (a UI test that
   seeds the run log and a `lane-moved` file, as the T-4280 tests do).
5. The board line's "an app estimate never moves a widget by itself unless twice it is over the widget's free memory"
   is a rule for the lane (T-4280's code), not the readout; the readout only shows an estimate. Check the lane holds it.

Pernille's review of 71a485879a (lane b3, 12-11, pass; non-blocking, for the next slice):
- LaneReadout.swift:75: for `.refused`, "the widget has 23 free" is wrong: a refusal is judged against live headroom,
  not 23. Fix the words with Maren's copy.
- LaneReadout.swift:39: needMb is the whole-MB peak doubled with no residue taken off; it can disagree with
  LaneChoice.judge near the edge. Take it from the same rule the lane uses.

## 2026-12-11 evening (Idris, T-4186 session, second slice): the strip in the Builder's Code view

- Pernille's two non-blocking notes on 71a485879a are in: `.refused` no longer says "the widget has 23 free" (a
  refusal is judged against the memory free at that moment, which no row keeps; DRAFT words say the widget twice had
  too little free to start it), and `needMb` is `LaneMargin.need` itself, applied with no residue, since the row keeps
  neither the residue nor the bytes (`testTheNeedIsTheLanesRule` holds the readout and `LaneChoice.judge` together
  at 11, 12 and 13 MB).
- `LaneReadout.read(key:container:)`: the readout from the App Group (the `lane-moved` reason only while the demotion
  list names the widget, as BuilderFunctionPlace.facts reads it; the rows from RunLogStore). Tested on a made
  container (`testReadTakesTheMoveAndTheRowsFromTheAppGroup`).
- `App/Editor/LaneReadoutStrip.swift`: two lines (lane and reason; memory, time and source), one VoiceOver element,
  identifiers `editor.lane*`. BuilderCodeBody shows it under the file bar while the open file is the widget's view
  (its entry script), read off the main actor when the file opens and again when a widget run ends.

Left: Maren's words (item 1 above, still DRAFT); the stand-alone editor (EditorPanel in PyWidgetApp) shows no strip,
since it does not know which widget a file belongs to; a seen UI test needs a way to seed a widget's run log and
`lane-moved` in the App Group from a UI test (none exists for the Builder), then the light/dark screenshots for both
lanes and all three sources (item 4); items 3 and 5 unchanged.

## 2026-12-12 (Idris, T-4186 session, 10:10-11:40 AM ET): a seen UI test for the strip

- `App/Editor/LaneReadoutSeed.swift` (Debug): PW_SEED_LANE=widget\|app\|none, with PW_SEED_CODE_DISPLAY=1, writes what
  the lane keeps for BuilderCodeDisplaySeed's "Coded" widget under the key the Builder reads (the send key, as
  ProjectSetupFacts.pendingKey): widget-lane rows (measured in the widget, 3 runs); app-lane rows plus `lane-moved`
  memory and the demotion (runs in the app, estimated in the app, 2 runs); or nothing (not measured yet). Each case
  first takes back what an earlier launch left for the key (rows, `lane-moved`, the demotion), since the App Group
  outlives the projects folder; `none` runs last, so the Simulator is left clean. Called from ProjectsView's seeds.
- `UITests/LaneReadoutUITests.swift`: light and dark x app, widget, none: Edit on Coded opens its view in Code, the
  strip's VoiceOver label must hold each line's DRAFT words, screenshots `t4281-<n>-<case>-<style>`.

Left: Maren's words (item 1, still DRAFT); the stand-alone editor shows no strip; items 3 and 5 unchanged. The
screenshots are the seen check once Maren's words land (taken again then).

Runs (all on the MacBook runner, the tree at HEAD plus these files): build-for-testing J-20261212-1017-...-3663d3 green;
unit classes J-20261212-1106-...-285188 (56, 0 failures); UI classes J-20261212-1106-...-0032ed (LaneReadoutUITests,
ConsoleEditorUITests, EditorGateUITests: 20 run, 4 skipped, 0 failures; LaneReadoutUITests passed, its six labels as
expected, e.g. "Runs in the app. Needs 32 MB, the widget has 23 free. Peak 16 MB of 23 MB free. 0.9 s of 2.0 s.
Estimated in the app, 2 runs"). The runner keeps no PNGs, so the t4281-* screenshots are still owed from a local run.

## 2026-12-12 (Idris): Pernille's review of 86451f1876 (pass; two findings, non-blocking, work for the next session)

- M1: each `app` launch makes a new UUID project, so the seed's cleanup clears a key that is already empty, and
  nothing is taken back. Every `app` launch leaves a demotion, a `lane-moved` and rows in the App Group. The comments at
  `App/Editor/LaneReadoutSeed.swift:11-12` and `UITests/LaneReadoutUITests.swift:7-8`, and the 12-12 entry above
  ("each case first takes back what an earlier launch left", "the Simulator is left clean"), say otherwise and are
  wrong. Next session: clear what the seed leaves (by a stable key, or by every key the seed has written), then make
  the comments and this note say what the code does. App code, so it needs review again.
- L1: the test checks the strip's VoiceOver label, which is built from the same `Words`, not the text drawn on
  screen; and nothing checks the dark look while the t4281-* PNGs are owed. Next session: assert the visible lines'
  text (the `editor.lane*` labels' values), and take the light and dark PNGs from a local run and look at them.

## 2026-12-12 afternoon (Idris, T-4186 session, from 12:36 PM ET): M1 and L1

- M1 fixed in code: the 12-12 entry above was wrong where it said each case "takes back what an earlier launch left"
  and that "the Simulator is left clean". Now `LaneReadoutSeed` keeps a ledger of every key it seeds under
  (`.t4281-lane-seed-keys.json` at the App Group's root). Each seeded launch first takes back every key in the ledger
  plus its own (<span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> the demotion, clears `lane-moved`, removes `widgets/<key>/` and `log/widgets/<key>/`, rows
  included), empties the ledger, then records its own key (for `none` too, since a run the Builder makes can write
  under it) and seeds its case. So between walks at most one seeded key is left, the last launch's, and the next seeded
  launch takes it back. The comments in LaneReadoutSeed.swift and LaneReadoutUITests.swift say this.
  `LaneReadoutTests.testTheSeedTakesBackEveryKeyAnEarlierLaunchLeft` holds it on a made container (two earlier keys
  and this launch's taken back; a key the seed did not write stays on the demotion list).
- L1 half met: each case is now also read off the strip's pixels (Vision text recognition on the screenshot cropped
  to the strip's frame, no language correction), in light and dark, and must draw the same words as the label. Still
  owed: the t4281-* light and dark PNGs from a local run, looked at by a person (the runner keeps no PNGs; this
  session's `--here` runs were sent to the runner by the Simulator gate, T-5865).

Runs (MacBook runner, HEAD d9518b97 plus these files): build-for-testing green here (ops/runs/xcodebuild-20261212-124533.log);
unit classes J-20261212-1250-land-chk-a5ab71-4-4654a6 (67, 0 failures, the new test among them); UI classes
J-20261212-1254-land-chk-a5ab71-4-57ee14 (20 run, 4 skipped, 0 failures). What the strip drew, as read off its pixels,
light and dark the same, e.g. app: "Runs in the app Needs 32 MB, the widget has 23 free Peak 16 MB of 23 MB free •
0.9 s of 2.0 s • Estimated in the app, 2 runs".

Finding for Maren's words: in the `none` case the strip draws "Not measured yet" twice (the reason and the source line
are both "Not measured yet"; VoiceOver says it once). Her copy should give the reason line its own words there, or the
second line should go when nothing is measured.

Left: Maren's words (item 1, still DRAFT); the PNGs above; the stand-alone editor shows no strip; items 3 and 5. The
change needs Pernille's review again (app code).

## 2026-12-12 (Pernille, review of 684ff99289..4c2fe7283e)

My earlier M1 is closed (the seed takes back every key it wrote). L1 is half closed: the strip's drawn text is checked
in light and dark, but the light and dark PNGs are still unviewed. Review: pywidget/docs/reviews/t4186-4c2fe728-pernille.md.

## 2026-12-12 late afternoon (Idris, T-4186 session, from 3:44 PM ET): item 5 checked; the PNGs

- Item 5 holds by construction, no change: the lane judges only its own runs. `LaneChoice.judge` is called in the
  extension on a widget-lane run that came back (`Shared/ExtensionLane.swift`, the T-4280 block before the marker
  is cleared); no path reads an app-lane row to move a widget. The app's own use of `judge` is the Builder's
  statement of where a widget would run (`BuilderWholeRun`, `BuilderPlace.after`), which moves nothing; it applies
  the lane's rule (2 x the need over W), so an app estimate is said to move a widget only when twice it is over W.
- Item 3, read, not changed: the run detail (WidgetActivityView, "Took", "Ran in", "Memory peak") shows the row's
  figures, but not its `lane_reason` in the readout's words. That waits on Maren's copy (item 1), then one more fact
  row and its UI check.
- The light and dark PNGs are taken and looked at: `ops/evidence/T-4281/t4281-{1-app,2-widget,3-none}-{light,dark}.png`
  (iPhone 17e Simulator FCC3968B on the Mac mini, `--here` with a result bundle, ops/runs/xcodebuild-20261212-165156.log:
  LaneReadoutUITests and EditorThemeMakerUITests, 3 executed, 0 failures; the theme test passed on its second try,
  its first missed the colour picker's Sliders tab in 15 s). Every case draws its two lines, readable in both styles.
  What a person sees in them, for Maren with her words:
  1. The app lane's glyph (`app`, LaneReadoutStrip.swift:20) draws as an empty rounded square beside "Runs in the
     app", which reads as an unticked checkbox, a control that is not there. Another symbol, or none.
  2. `none` draws "Not measured yet" twice (reason and source), as found before.
  3. Not the strip's: in light, the Builder's Small preview of "Coded" draws no card edge (white on the white page);
     in dark the card shows.
  Still owed: Maren's words (item 1), then the shots again with them; item 3's fact row.

## 2026-12-12 evening (Idris, T-4186 session, from 6:30 PM ET): item 3's fact row, and a reason that contradicted itself

- Item 3 in code, with the DRAFT words: the run detail (WidgetActivityView) shows a "Why" fact under "Ran in" for an
  app-lane run of a widget whose row carries `lane_reason` (RunLogRecorder.row writes it from `lane-moved`, T-4280).
  The words are the strip's (`LaneReadout.why(row)` -> `Words.reason`), so Maren's copy changes both places at once.
  No figure stands in it: the row's figures are the app's run, not the widget's run that moved it, and they show as
  the detail's own "Took" and "Memory peak" facts.
- Found by reading, fixed: after a move the strip's figures may be the app's own runs ("estimated in the app"), and
  `Words.reason` put them in the reason whether or not they bore it out: a widget moved for time whose app runs take
  0.9 s read "Took 0.9 s, the widget allows 2.0". Now a figure stands in the memory or time reason only when it is
  over (`overMemory`, `overTime`); otherwise the reason's figureless words.
- Tests: `LaneReadoutTests.testAFigureThatDoesNotBearTheMoveOutIsLeftOut`, `testTheRunDetailSaysWhyAnAppRunRanThere`.
  No UI check of the "Why" fact yet: LaneReadoutSeed's app rows carry no `lane_reason` (the real recorder adds it).

Left: Maren's words (item 1, still DRAFT, now also the "Why" label); the PNGs again with them; the stand-alone editor
shows no strip. Needs Pernille's review (app code).

## 2026-12-14 (Idris, T-4186 session, 8:03-9:45 AM ET): no commit

Unchanged: Maren's words (still DRAFT), the PNGs again with them, the stand-alone editor's strip, Pernille's review of
the app code from 12-12. T-4280's rule is in code and its proof is T-4494 item 3 (internal build); nothing new there.
{% endraw %}

</div>
