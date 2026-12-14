---
layout: "default"
title: "T-7520 handoff: the console&#x27;s last spec items, not started"
section: "documents"
description: "Items 2-4 need the iPhone 17e Simulator&#x27;s seen frames, which today only the MacBook runner gives (the mini was 3-8% idle; Xcode runs exited 75 most of the morning). Suggested order for the next session: ask Maren for\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7520-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-7520-handoff.md</code></span></div><h1>T-7520 handoff: the console's last spec items, not started</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-08 (feature session T-4186, step 5). No commit of code. The step can't finish in one engineer's
session: its done-when includes Maren's C5 review of the traceback card pictures (pywidget/docs/screenshots/t0389/,
traceback-card-light.png and traceback-card-dark.png), which is hers to write, and the first of its four app items
needs a piece that is not built.

The four items, as they stand at 081b2308ea:

1. The idle ">>>" REPL bar. App/ReplBar.swift shows a field only while a run's input() waits; its header says the
   idle bar needs a REPL evaluator, which does not exist. An evaluator is runtime work (a namespace kept between
   lines in the Python daemon, its output into the console), so it wants Pernille's design before the bar is drawn.
   Drawing a ">>>" field that runs nothing would break Apple's expectation that a control does what it shows.
2. The status strip's "Waiting for input": ConsoleModel already knows (pendingInput, holdingInput); the strip needs
   the state and its words on the copy card (Maren's rows).
3. The console as a sheet with detents.
4. The Runs log in the More menu.

Items 2-4 need the iPhone 17e Simulator's seen frames, which today only the MacBook runner gives (the mini was 3-8%
idle; Xcode runs exited 75 most of the morning). Suggested order for the next session: ask Maren for the C5 review
and the strip's words, ask Pernille whether an evaluator is in scope for 1.0, then items 2-4 with one UI test that
keeps their frames, and item 1 last or split to its own line.

## 2026-12-09 (Idris, 6:10-7:15 AM ET)

Not started: no REPL evaluator yet, and no Simulator run possible (runner gave no place for 50 minutes, the mini 2-29% idle).

## 2026-12-11 (Idris, T-4186 session, about 6:20 AM ET)

No app change. Still no REPL evaluator in the runtime and no C5 review from Maren in pywidget/docs/reviews/ (nor any
commit naming one since 12-09), so the step's done-when can't close in an engineer's session. What this session
found, so the next one starts further on:

- Item 2's words are already Maren's: spec.md s4 "Run states" gives the waiting row (keyboard icon, accent, "Waiting
  for input", detail "input() on line N"). But the editor has no status strip at all to put it in: no view draws
  "Not run yet", "Running" or "Finished" for a script (the only "Not run yet" is the widget Activity screen's). So
  item 2 is the whole strip (s4's six states), not one more state; it wants its own line and frames.
- Item 4: the More menu already has "Activity" (T-0048), but only for a file that declares a widget, and it opens that
  widget's activity. The spec's Runs log (s4: "⋯ → Runs", one row per run, kept 14 days) is for every script run, and
  s3's console sheet header puts it in the console's own ⋯ (Runs log, Restart, Copy All, End Input). Items 3 and 4
  go together: the console sheet first, then its ⋯ with Runs.
- Suggested split for the board: (a) console sheet with detents and its ⋯ menu, (b) the s4 status strip with all six
  states, (c) the idle ">>>" bar after Pernille's evaluator, (d) Maren's C5 review of the traceback card pictures.

## 2026-12-12 (Idris, T-4186 session, 9:50-10:40 PM ET): item 2's state and words, not yet drawn

A partial slice: the s4 run state as a value, its words and the model's facts; no strip is drawn yet, so nothing on
screen changed. `App/Editor/RunStatus.swift`: `RunStatus` (idle, running, waiting, finished, failed, stopped) from
`ConsoleModel.runStatus` (a run out, `pendingInput`, the last run's `RunOutcome`, this window's run count), with s4's
icon (SF Symbol), colour token, word and detail word for word. `ConsoleModel` keeps `lastOutcome` and `runCount`.
Tests: `Tests/RunStatusTests.swift` (5: the six states, a run out over the last outcome, SyntaxError kinds and exit
codes, the words, icons and colours, and the model's records).

Two gaps, kept visible in the code rather than filled in:
- Waiting's detail is "input() on line N", but the bridge's input_request record carries the prompt and wait id, not
  the line, so the detail says "input()" until the runtime sends the line (a question for Pernille).
- "run N" counts this window's runs since launch; the Runs log's numbering (14 days) is item 4's to settle.

Next: the strip itself (one row over the console in `EditorPanel`, a TimelineView for Running's seconds, a static dot
under Reduce Motion), with a UI test that keeps its six frames in light and dark for Maren; then items 3-4.

## 2026-12-14 (Idris, T-4186 session, 8:03-9:45 AM ET): no commit

Not started: the step still wants Maren's C5 review and the strip's words, and an evaluator for the ">>>" bar (T-0518
waits on the same evaluator). The session's time went to T-8363, since every Xcode run waited 15 to 25 minutes in the
runner's queue.
{% endraw %}

</div>
