---
layout: "default"
title: "T-4186 review: b8a835d3c7 and fcb6fa43f6"
section: "documents"
description: "Two commits by Idris. b8a835d3c7 (T-7520 partial) is the app change: RunStatus (App/Editor/RunStatus.swift), the IDE spec s4 run state as a value with its icon, colour token, word and detail, and ConsoleModel.runStatus\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4186-b8a835d3-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 52 · Sat Dec 12</span><span><code>pywidget/docs/reviews/t4186-b8a835d3-pernille.md</code></span></div><h1>T-4186 review: b8a835d3c7 and fcb6fa43f6</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Two commits by Idris. b8a835d3c7 (T-7520 partial) is the app change: `RunStatus` (App/Editor/RunStatus.swift), the
IDE spec s4 run state as a value with its icon, colour token, word and detail, and `ConsoleModel.runStatus` with two new
stored facts (`runCount`, `lastOutcome`). fcb6fa43f6 (T-7785 partial) is a handoff note only. I read the whole diff,
spec s4 (pywidget/docs/design/ide/spec.md:174-183), the outcome status table and the record kinds in
bridge-contract.md (:214, :238-246), and in PyWidgetApp.swift every write of `running`, `pendingInput`,
`holdingInput` and `fileTitle`, plus `run()`, `runWidget`, `sendInput`, `sendEOF`, `render(_:)` and `summary`. I ran
nothing in Xcode: no finding needed it.

**Verdict: PASS with notes.** The mapping is right, nothing reads `runStatus` yet, and the tests pin the mapping.
Nothing here blocks. The Lows are for the strip slice that draws this.

## What I checked

**The mapping against ConsoleModel.** `RunStatus.of` (RunStatus.swift:21-38):
- A run out wins over the last outcome. Waiting is exactly `pendingInput != nil`. `render(.inputRequest)` sets it
  (PyWidgetApp.swift:2147, only for `lastRunID`). `inputEcho` (:2153), `sendInput` (:2060), `sendEOF` and the run's
  `finished` (:2170) clear it. `holdingInput` is rightly not read. After a reply the bar is only held for 300 ms while
  the script runs on, so Running is the true word. A second `input()` sets Waiting again.
- `lastOutcome` is set only on the `finished` record of the run this window started (`r.runID == running`, :2165-2171),
  in the same step that sets `running = 0`, so the strip can never show Finished while `running` is still set.
- The outcome statuses match the contract table. `ok` and `exit` 0 are Finished ("as ok", :241). A non-zero `exit` is
  Failed, SystemExit. `interrupted` is Stopped, with the line from `lastUserFrame`, which is what `summary` uses (:2260).
  `syntax_error` gives `syntax.kind` and its line, and `error` gives the type and the innermost user frame's line.
- The s4 words, icons and colours match the table word for word. Waiting's detail is "input()" without "on line N".
  That gap is real: contract :214 gives `input_request {wait_id, prompt}` and no line. The runtime half is mine to
  add, not Idris's.

**Launch.** Two stored properties with constant defaults and a computed property. The only reader of `runStatus` or
`RunStatus` outside the new test is `runStatus` itself (grep of pywidget/ios). The `Words` statics are lazy, and the
`runCount += 1` in `run()` (:1870) has no observer. Nothing runs at launch that did not run before, and nothing on
screen changes, as the commit says.

**Tests.** `RunStatusTests` covers each of the six states through `of`. It checks that a run out stands over a failed
outcome, the library frame versus the user frame, the syntax kinds, exit 0 against exit 2, `internal_error`, and
every word, detail, symbol and colour against s4. The model test goes through `render` for real records
(input_request, then finished) and asserts Waiting and then Failed with the user's line. Deleting
`lastOutcome = r.outcome` turns that last assertion into `.idle`, so it is caught. Evidence: the whole-target job
J-20261212-2301-land-chk-a5ab71-1-0409d7 ran at fcb6fa43f6 (a child of b8a835d3c7): 4841 executed, 0 failures,
4 skipped. Its log has all five RunStatusTests passing. The commit cites J-...-2207 at 3b4dd17ddf, a pre-merge
tree. Its pywidget/ diff from b8a835d3c7 is empty, so that job counts too.

**fcb6fa43f6.** It changes only ops/plans/T-7785-handoff.md, as it says. I could not confirm the thirteen exit-75
refusals from the logs I can read (the worktree has no ops/runs logs from that evening, and the 9:48 PM coordinator log
does not name the class). Nothing I found contradicts them.

## Blocking

None.

## Medium

None.

## Low

**L1. A widget's run in the console is not a run to `runStatus`.** `runWidget` (PyWidgetApp.swift:1932-1941) sets
`widgetRunning`, never `running`, and `stop()` already covers it (T-7469). `runStatus` (:438-440) reads only
`running`. While "Run the widget" is out, its lines go to this console, but the strip would say "Not run yet" or the
last console run's Finished, and Running would not offer its Stop chip. The strip slice should count `widgetRunning`
as Running (and decide whether the widget run's end becomes `lastOutcome`).

**L2. The strip follows the window, not the run's console.** Running's file is read live from `fileTitle` (:439), and
`lastOutcome` and `runCount` belong to the window. Since T-6077 a window can open another project's file while a run
is out (:809-810 `fileTitle = ...; showConsole(consoleKey)`, and the card kept per console at :2183). Then the strip
would say "Running · other.py" for the first file's run, and after a switch it would show another project's Failed.
Capture the file at `run()` and key the outcome per console, as the traceback cards are.

**L3. Failed for a bridge failure names the runner's exception as if it were the script's.** `default:`
(RunStatus.swift:36-37) maps `internal_error` to `.failed(type: o.error?.type ?? "Error")`. When the runner reports
a type, the strip would say "Failed · TypeError" while the console line says "Internal error in the Python bridge
(TypeError). Restart to continue." (:2270). s4 has no row for this. It is a question for Maren before the strip draws
it. A `finished` whose outcome does not decode leaves `lastOutcome` nil, so the strip would say "Not run yet" after a
run. That is rare, but it is the same question.

**L4. `runCount` has no test.** The model test sets `m.running = 9` by hand (RunStatusTests.swift:78), because a
`bridge: false` model returns from `run()` before the increment. Deleting `runCount += 1` (PyWidgetApp.swift:1870)
keeps the suite green, and `.finished(run:)` is never produced from the model. The handoff already leaves "run N" to
item 4, so this can wait for the strip's UI test, which should show "run 2" after a second run.
{% endraw %}

</div>
