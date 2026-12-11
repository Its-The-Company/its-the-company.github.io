---
layout: "default"
title: "T-4281 handoff: show where a widget runs, its memory and time"
section: "documents"
description: "pywidget/ios/App/Editor/LaneReadout.swift: LaneReadout.make(id:moved:rows:) turns what the lane already keeps"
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
{% endraw %}

</div>
