---
layout: "default"
title: "T-7894 handoff: Chess&#x27;s Builder design (Idris, 12-09)"
section: "documents"
description: "Watch for (T-7906): if a Layers edit compiles the design into the widget&#x27;s Python, Chess loses its board taps (T-7907) and draws a fresh game (T-7911). The Get line asks the Builder session to say what a Layers edit\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7894-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-7894-handoff.md</code></span></div><h1>T-7894 handoff: Chess's Builder design (Idris, 12-09)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Done on personal/a (partial, host-tested):
- `pywidget/widgets/premade/chess.blocks.json`: Chess's picture as a Builder design, 82 blocks (header with the
  bound "Whose move" and "Game line" values, New Game button running `new_game`, 64 squares bound to `sq_<square>`,
  the refresh button). The game stays Python in `chess.py`.
- `chess.py`: `DESIGN` and `design_values()`, the values every bind name of the design reads.
- `pywidget/tests/widgets/test_premade_chess_design.py`: 15 host tests (the file is `build()`'s output, it reads
  strictly and within the <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span>, every bind name is a value, the values follow fresh, picked and finished games, it
  compiles for Large alone with New Game running `chess.py`'s handler, and its tree matches the premade's board). Its docstring lists the six things the
  Builder can't draw yet.
- `documents/app/builder-canvas.md` names Chess as the first premade with a design.
- Host: `python3 pywidget/tests/run_host.py --both widgets builder` green on 3.9 and 3.13 (2440 tests).
- No Swift changed, so no Xcode run was needed for this slice.

Not done, and why:
- Get copying a premade's design into the added widget is not built here. Three open lines target
  `pywidget/ios/App/Gallery` (the Gallery umbrella among them), so by the task's rule it went to its own line:
  **T-7906** (bundle `widgets/premade/*.blocks.json`, which project.yml's "Install premades" step does not copy
  today; Get writes `blocks/<output>.blocks.json` into the copy with the Builder on; the copy's widget keeps
  `chess.py`'s game). T-7894 now `needs T-7906`.
- The seen check (iPhone 17e Simulator: Gallery's Chess opens on Layers, editable, plays as before) waits on T-7906.
  No MacBook job was queued: with no Get change there is nothing new to see yet.
- Builder gaps, one line each for the Builder session: T-7907 Board block, T-7908 colour from data, T-7909
  VoiceOver words, T-7910 outline, T-7911 widget state in a bound run, T-7912 compile in the sizes a design names.

Watch for (T-7906): if a Layers edit compiles the design into the widget's Python, Chess loses its board taps
(T-7907) and draws a fresh game (T-7911). The Get line asks the Builder session to say what a Layers edit does to the
running widget before "plays as before" can be claimed.

To finish T-7894 after T-7906 lands: queue the Simulator check (`python3 tools/jobs.py create`) for Gallery, Chess,
Get, Open, Layers, then a move on the board; tick with that recording as evidence.
{% endraw %}

</div>
