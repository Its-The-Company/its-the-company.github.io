---
layout: "default"
title: "Review of T-7836 at 4b8ee0888c: a late input() writes no prompt to the console (partial)"
section: "documents"
description: "Pass, with two Lows and three Infos. No defect that blocks TestFlight: the worst case left is a rarer copy of the same cosmetic line in the console, with no hang and no lost data."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t7836-4b8ee088-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 49 · Wed Dec 9</span><span><code>pywidget/docs/reviews/t7836-4b8ee088-pernille.md</code></span></div><h1>Review of T-7836 at 4b8ee0888c: a late input() writes no prompt to the console (partial)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 10; I wrote none of this code). Author: Idris. Reviewed: `git show 4b8ee0888c`, which
changes `_input` in pywidget/ios/App/Runtime/_pywidget_runtime/runner.py (:183-197), adds
BridgeTests/testALateInputWritesNoPromptToTheConsole (pywidget/ios/Tests/BridgeTests.swift:510-557), and adds a
section and a code-drawn diagram to documents/app/run-prompts.md (run_prompts_svg.py `draw_late`,
run-prompts-late.svg). To check the claims I also read, in pywidget/ios/Shared/Bridge/pwbridge.c, `emit_for_run`
(:703-707), `br_write` (:733-763), `br_request_line` (:765-808), `br_run_id` (:891) and `pw_rt_run` (:1196-1255);
runner.py's `_Raw`, `_make_out`, `_read_line` and the stdin setup (:1421-1422); `_refuse_outside_app` and `_ask` in
App/Runtime/pywidget/prompts.py (:70-107, and `hud` at :492); the neighbouring test at BridgeTests.swift:461-508; and
RunScriptIntents.swift:505-517 (the one `.preset` stdin). Skimmed ops/plans/T-7836-handoff.md; not reviewed. Code
comments read as information only. Date: 2026-12-09.

Run here: `run_prompts_svg.py --check` clean (exit 0); host runner tests `python3 -m unittest
tests.bridge.test_runner` from pywidget/: 66 ok. I did not run Xcode; the 4542/0 whole-target run and the red run
without the fix are Idris's (logs not kept), and the test's shape makes the red claim credible: before the fix the
prompt bytes reached `br_write` with g_run_id 0 and went out as run-0 stdout, which the exact-equality assert catches.

## Verdict

Pass, with two Lows and three Infos. No defect that blocks TestFlight: the worst case left is a rarer copy of the same
cosmetic line in the console, with no hang and no lost data.

## The five questions

1. **Is a run-0 prompt write the only path to the console?** For `input()`, yes. `br_request_line` returns None at
   run 0 before it opens a slot or emits anything (:771), so no input_request is queued, and `emit_json` refuses a
   request or echo once the run is over (T-3098). `pywidget.prompts` calls all go through `_ask`, which refuses before
   sending (hud included). The stdout write in `_input` was the one remaining leak, and it is now gated. Other prompts
   a library writes itself are not covered: see I1.
2. **Does gating on run_id race?** Yes, narrowly: see L1.
3. **Does a live run's input() still show its prompt?** Yes. The gate is `run_id() != 0`, live runs have a non-zero
   id from `pw_rt_run` (:1234) until after `call_rt` returns, and the new test asserts `next? ok\n` for the run after.
   Preset and none modes inside a live run write the prompt as before.
4. **Is the test sound and not flaky?** Sound. The thread waits on a release flag that the test sets only after
   `activeRunInC == 0`, so the run is over in C before `_input` reads the id: no timing guess. The assert covers
   stdout and stderr together and is exact, which is the right strength for "nothing of the question". See I2.
5. **Is the page accurate?** Yes for the app's console runs, which is what the page is about. One sentence is wider
   than the code: see L2. The diagram matches the text and the code; the before/after console box is right.

## Findings

**L1. The check and the write are not atomic, so a run that ends in between still leaks the prompt.** `_input` reads
`_bridge.run_id()` in Python; the prompt bytes reach C only at `sys.stdout.flush()`, through `_Raw.write` (Python) to
`br_write`, which stamps them with g_run_id as it is at that moment (:743). The GIL can pass to the script thread at
any bytecode boundary between the two, and `pw_rt_run` sets g_run_id to 0 under the GIL (:1250). If the run ends in
that gap, the prompt goes out as run-0 output, then `request_line` reads 0 and returns EOF: the exact T-7836 symptom,
only rarer (a window of a few bytecodes against the 5 ms switch interval). The reverse gap (id read as 0, a new run
starts before `request_line`) asks in the new run with the prompt in the alert but not in the console; that needs a new
run to start inside the same window and the cross-run ask was already possible, so I note it only. A fix that closes
both: decide and emit in C under one GIL hold, for example a `_bridge.write_for(rid, stream, b)` that refuses when
g_run_id is no longer `rid`, with `_input` encoding the prompt and sending it through that after flushing stdout.
Not needed for this slice; a board line is enough.

**L2. The page says `input()` raises EOFError at once; that holds only when the last run's stdin was interactive or
none.** `_S["stdin_mode"]` and `_S["preset"]` are set per run (runner.py:1421-1422) and never cleared at run end. After
a Shortcuts "Run Script with Input" run (`.preset`, RunScriptIntents.swift:517) that left lines unread, a late thread's
`input()` returns one of those lines. This is not introduced here and is harmless (nobody sees it, the next run sets
its own stdin), but the page states it without the condition. Either scope the sentence ("after a run in the app") or
clear the preset at run end so the page's sentence is true everywhere; I prefer the second.

**I1. `getpass.getpass()` in a late thread still writes its prompt.** From reading CPython's getpass, not run: on iOS
`/dev/tty` cannot be opened and `_Stdin.fileno()` raises, so `fallback_getpass` writes a GetPassWarning and "Password: "
to stderr, which reaches the console as run-0 output, then reads `sys.stdin.readline()` and gets EOF. Out of this
change's scope (it is the thread's own write, not `_input`'s), but it is the same symptom by another door. Worth one
line on the board if anyone cares about getpass.

**I2. The exact-equality assert reads every run-0 record in the window.** A stray print from another test's leftover
daemon thread would fail it. The loop stops at the first "LATE " line, the window is short, and the neighbouring test
of the same shape has run green, so I do not call it flaky. The new test is a near-copy of that neighbour
(testALateInputBetweenRunsEndsAtOnceAndTheNextPromptArrives, :461); tightening the neighbour's `contains("LATE eof")` to this equality would have kept one
test instead of two. Leave both; noting it for whoever next edits them.

**I3. The comment in `_input` is accurate** ("an interactive ask ends at once in C"), and the `prompt and` guard keeps
`input()` with no prompt as cheap as before. `sys.stdout.flush()` still runs at run 0, which is right: it pushes out
the thread's own earlier prints before the read.
{% endraw %}

</div>
