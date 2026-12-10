---
layout: "default"
title: "Review of T-7836 at ae75341a52: a preset left unread never answers a late input(); the seen test&#x27;s L2-L5"
section: "documents"
description: "Pass, with two Lows. Both are wording, neither needs a board item: L1 goes with the next edit of LaunchRunLogTests, L2 with the card&#x27;s done-note. The fix is the one I asked for in L2 at 4b8ee0888c, it is in the right\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t7836-ae75341a-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 49 · Wed Dec 9</span><span><code>pywidget/docs/reviews/t7836-ae75341a-pernille.md</code></span></div><h1>Review of T-7836 at ae75341a52: a preset left unread never answers a late input(); the seen test's L2-L5</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 10; I wrote none of this code). Author: Idris. Reviewed: `git show ae75341a52`, which
resets `_S["stdin_mode"]` and `_S["preset"]` in `run()`'s finally (pywidget/ios/App/Runtime/_pywidget_runtime/runner.py
:1671-1674), adds `InputTests.test_a_preset_left_unread_does_not_answer_a_late_input`
(pywidget/tests/bridge/test_runner.py:479-496), folds my L2-L5 from the T-4187 review into
pywidget/ios/UITests/T4187SeenTests.swift, makes `testT4198AShortcutWhosePythonFailsThrowsWithNoPass` wait for the
launch pass's prune (pywidget/ios/Tests/LaunchRunLogTests.swift:285-288), updates documents/app/run-prompts.md, and
deletes ops/plans/T-7836-handoff.md. 44d31e2936 is memory and an event only; not reviewed. To check the claims I also
read runner.py's `_read_line`, `_Stdin.readline`, `_input` (:146-197), `_prepare`'s stdin setup (:1421-1422) and the
whole of `run()` (:1558-1681); `pw_rt_run` in pywidget/ios/Shared/Bridge/pwbridge.c (:1196-1255); the eval step of
tests/bridge/bridge_driver.py (:133); `afterStart`, `startPrune` and `prunesSettled` in
pywidget/ios/App/Bridge/LaunchRunLog.swift (:60-165); `ShortcutRun.startPython` (RunScriptIntents.swift:365-369);
the Stop line's format (PyWidgetApp.swift:2180); prompts.py's ended-run refusal (:81); tools/xc.sh :340-343; and
ops/board_notes/T-7836.md. Code comments read as information only. Date: 2026-12-09.

Run here: host runner tests `python3 -m unittest tests.bridge.test_runner` from pywidget/: 67 ok. The red claim,
checked: with the two finally lines removed from a copy of App/Runtime (`PW_RUNTIME_DIR`, the tracked file untouched),
the new test fails its `['EOFError']` assert ("a late input() read its ended run's preset"). I did not run Xcode. The evidence run
J-20261209-1109-land-chk-a5ab71-1-42fa07 is Idris's, at c078b36a; `git diff c078b36a ae75341a52 -- pywidget` is empty,
so it ran the tree under review.

## Verdict

Pass, with two Lows. Both are wording, neither needs a board item: L1 goes with the next edit of LaunchRunLogTests,
L2 with the card's done-note. The fix is the one I asked for in L2 at 4b8ee0888c, it is in the right place, and the
test pins it.

## The four questions

1. **Is resetting stdin in the finally safe?** Yes.
   - *Order against the run's end in C.* `pw_rt_run` sets g_run_id to 0 only after `call_rt("run")` returns
     (pwbridge.c:1250), so the finally always runs while the run is still live in C. There is no moment where a late
     thread sees run 0 with the preset still in place. A thread that entered `_read_line` before the finally and took
     its `lines` reference may still pop a line from the old list; that read began while the run was live, so it is
     the run's own read, which is right.
   - *A run that is itself interrupted.* Every path out of `run()`, Stop's `KeyboardInterrupt`, the error branches and
     `_last_resort`, goes through the same finally, so the reset happens. The one way past it is an interrupt raised
     inside the finally before :1673; `_quiet()` has already turned Stop's repeats off by then, the T-0463 context
     line above it has the same exposure, and the next run's `_prepare` writes both keys anyway. Not a finding.
   - *The next run's own preset.* It cannot be touched. Runs are one at a time on the script thread, the finally of run
     N finishes before run N+1's `_prepare` sets its stdin (:1421-1422), and nothing else in App/Runtime writes either
     key (grep). It also helps one case it was not written for: a run refused in `_prepare` before :1421 no longer
     inherits the run before it's stdin.
   - *The host test is sound.* The daemon thread waits on an event the eval step sets after the run has returned, the
     eval runs outside any run (bridge_driver.py:133), and `records == []` catches a written prompt as well as a read.
2. **Does "Stopped at main.py, line 9" match the fixture?** Yes. The closing `"""` strips the literal's indent, so the
   source's lines are 1 comment, 2 import, 3 path, 4 n, 5 open, 6 print, 7 `i = 0`, 8 `while True:`, 9 `i += 1`.
   The loop's backward jump carries line 9 and is where the eval breaker raises, and PyWidgetApp.swift:2180 writes
   `Stopped at \(f.display), line \(line)` from the last user frame. The evidence run passed it on the device.
3. **Is the LaunchRunLogTests wait bounded, and does it hide a failure?** Bounded and honest. `startPrune` appends its
   task to `followUps` inside the pass's own task, before that task returns, and `startPython` awaits `afterStart()`,
   so `prunesSettled()` always sees the prune it must wait for; it cannot return early. It has no timeout of its own,
   but tools/xc.sh turns test timeouts on for every test run (:340-343), so a hung prune fails at XCTest's allowance
   rather than hanging the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>; the same call is used at eight other sites. The new assert is stricter than the old
   one, not looser: it names both holds in order, and the order is fixed (the pass's hold ends before `startPrune`
   runs). Expecting the prune's hold is T-7406's design, not a failure made to pass.
4. **Does the page match the code?** Yes. "whatever input the run had" is right: the reset covers preset from any
   context (Shortcuts, a preview's or a Page's preset), not only Shortcuts, and the sentence does not narrow it. The
   seen test's paragraph names exactly the four asserts the Swift now makes (no "Late input?", no "Late question?", no
   background label, the refusal "because the run that asked has ended", which is prompts.py:81's wording).

## Findings

**L1. The LaunchRunLogTests comment gives the wrong reason the prune is due.** `// the pass's prune (due here, `last`
is nil)`: `last` is the crash-marker closure (`owed`), which has nothing to do with the prune. The prune is due because
`good` is a new `LaunchRunLog` whose `lastPrune` is nil, so `claimPrune` succeeds. A reader who changes `last` to
return a marker would expect the prune hold to go away; it would not. One-word fix ("due here: this LaunchRunLog has
never pruned") the next time the file is edited; no board item.

**L2. ops/board_notes/T-7836.md still points to the deleted handoff.** Its 12-09 line says "the patch and the run
filter are in ops/plans/T-7836-handoff.md", and this commit deletes that file. Deleting a finished handoff is the
usual practice and the file is in history (ec585fac80), but a reader of the note finds nothing on main. When the card
is ticked, the done-note should cite ae75341a52 (or "handoff at ec585fac80") instead. My earlier review cites it too,
as "skimmed, not reviewed"; that is a record of what I read then and stays as it is.

**I1. The Shortcuts case is pinned on the host only.** The seen test watches an app-console run (interactive stdin);
no device test runs a preset and then a late thread. The host test covers the Python that decides it, and the Swift
side only passes the text through (`RunRequest.Stdin`), so I do not ask for one.

**I2. A thread that outlives run A and asks while run B is live is answered from B's stdin** (B's console or B's
preset). That is the run-id model the page already describes ("the next run's own questions come as usual") and is
unchanged here; noting it so nobody reads this fix as closing it.
{% endraw %}

</div>
