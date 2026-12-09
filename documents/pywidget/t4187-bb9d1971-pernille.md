---
layout: "default"
title: "Review of T-4187 at bb9d1971b0: the seen tests (tip splitter prompts, Stop on a loop, no prompt after a run)"
section: "documents"
description: "No High, no Medium. Each test proves what the commit says, and none of the asserts can pass with nothing seen. L1 is a record problem the Operator can fix with a note. L2 to L5 tighten the tests at their next touch."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4187-bb9d1971-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 49 · Wed Dec 9</span><span><code>pywidget/docs/reviews/t4187-bb9d1971-pernille.md</code></span></div><h1>Review of T-4187 at bb9d1971b0: the seen tests (tip splitter prompts, Stop on a loop, no prompt after a run)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13; I wrote none of this code). Author: Idris. Reviewed: `git show bb9d1971b0`, which
adds pywidget/ios/UITests/T4187SeenTests.swift (three tests in an extension of ExamplesUITests), nine evidence files
under documents/app/t4187/, and removes ops/plans/T-4187-handoff.md. No app code changed. To check the claims I also
read ExamplesUITests' `text`, `answerPrompt` and `keep` (UITests/ExamplesUITests.swift:34-63, :211-214),
`XCUIApplication.pywidget` (UITests/UITestLaunch.swift), the Run/Stop toolbar and `summary(_:)` in App/PyWidgetApp.swift
(:2141-2153, :2268-2273), `_refuse_outside_app` in App/Runtime/pywidget/prompts.py (:70-82), the number prompt's
default and placeholder (prompts.py:277-292, App/Device/PromptDesk.swift:437-446) and examples/tip_splitter.py. Paths
are under pywidget/ios/ unless they say otherwise. Date: 2026-12-09. I did not run Xcode.

The known finding T-7836 (the late input() still prints "Late input?") is on the board and not repeated here.

## Evidence

- **ops/runs/xcodebuild-20261209-001250.log** (tools/xc.sh, git-ignored, so local to <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a2). Its command names the
  three methods by `-only-testing:PyWidgetUITests/ExamplesUITests/<test>` on simulator FCC3968B, with
  `-retry-tests-on-failure -test-iterations 2`. All three passed on iteration 1: tip 36.97 s, late 20.22 s, stop
  29.65 s; "Executed 3 tests, with 0 failures". The printed lines agree with the commit: Stop to "Stopped" in 1.17 s
  and 1.20 s; "late asks: prompts.text raised NotAvailableHere; input raised EOFError"; and after the run's end the
  console held `" 0.05 s\nFrom a background thread:\nLate input? "`.
- The run ended at 12:14 AM and the commit is 12:17 AM. I cannot prove the tested tree is byte-identical to bb9d1971b0. Every
  string the log prints ("T-4187 MARK", "T-4187 SEEN run %d", "after the run's end the console holds") matches the
  committed code, and the UI target only builds as a whole, so I accept it.
- **Stills** (585 x 1266, half of the 17e's 1170 x 2532). I looked at 3, 4, 8, 10 and 11:
  - 3: the "Tip percent" alert with "18" in the field (cursor after it, clear button shown: it is text, not a
    placeholder), numeric keypad.
  - 4: "Bill 84.20 / Tip 20% 16.84 / Total 101.04 / 3 people pay 33.68 / Finished in 19.21 s", Run shown.
  - 8: "run 1 loops forever / Stopped at main.py, line 9 / run 2 loops forever / Stopped at main.py, line 9".
  - 10: no alert, no field, no keyboard; the console ends at "From a background thread: / Late input?" (T-7836).
  - 11: the next run's "prompts.text raised NotAvailableHere; input raised EOFError", then "Finished in 0.04 s".
- **Recordings**: both HEVC, 444 x 960. t4187-tip-splitter.mp4 is 26.44 s and t4187-stop-loop.mp4 is 20.04 s. The
  log's marks give 26.48 s (tip-start to tip-end) and 20.93 s (stop-start to stop-end, which includes the 2 s mark
  sleep). A frame from the stop video shows "Python 3.15.1 ready (0.46 s)", as still 8 does. Both come from this run.

## Verdict: PASS with Lows

No High, no Medium. Each test proves what the commit says, and none of the asserts can pass with nothing seen. L1 is a
record problem the Operator can fix with a note. L2 to L5 tighten the tests at their next touch.

## Non-blocking (Low)

- **L1. The deleted handoff is still cited.** ops/board_notes/T-7004.md:3, ops/board_notes/T-7006.md:4 and the
  T-4187 line in ops/board.md send the reader to ops/plans/T-4187-handoff.md. Those notes say the chess and dot runs'
  results live there: job J-20261208-2031-land-chk-a5ab71-2-484f0e, replies 0.65-0.78 s, the dot down to 12.7 pt,
  the retry J-20261208-2155-...-591524, and that the iOS 26 chess run and the fixed tap-count assert are still open.
  This commit deletes the file, so those facts now live only in `git show bb9d1971b0^:ops/plans/T-4187-handoff.md`.
  The scratch patch it names (T-4187-idris/t7004-t7006-seen-tests.patch) is still there.
  - Work: the Operator re-points the two notes and the board line at `bb9d1971b0^:ops/plans/T-4187-handoff.md`, or
    copies the bullets into the T-7004 and T-7006 notes.
- **L2. The Stop test counts "Stopped", not the line the commit quotes.** The commit claims "Stopped at main.py,
  line 9". The test counts occurrences of "Stopped" (:135, :139, :142). `summary(_:)` writes a bare "Stopped" when the
  outcome has no last user frame, so a Stop that lost its frame would still pass. Still 8 shows the full line, so the
  claim is true for this run. Pin `"Stopped at main.py, line 9"` with the same count.
- **L3. The late-prompt test records the exception's type, not which refusal fired.** `prompts.text` raises
  NotAvailableHere for two reasons (prompts.py:72-82): a refused context (widget, Shortcut, page), or "the run that
  asked has ended". The test writes only `type(e).__name__`. The ended-run branch is the only one that fits an app
  console run, so the claim holds. Write `str(e)` too and assert "the run that asked has ended", so the test names
  the T-0463 path it proves.
- **L4. `t4187Launch` never asserts the console reached "ready".** The 20 s loop (:46-47) falls through silently. A
  later assert would fail, but with a message about the wrong thing ("no bill prompt", "run 1 did not start"). Add
  `XCTAssertTrue(text(console).contains("ready"), ...)` after the loop.
- **L5. `t4187Mark` sleeps 2 s on every "-start", recorder or not** (:35). That is 6 s on every ExamplesUITests run,
  for a recorder that runs only when T4187_DIR is set. Guard it with `Self.t4187Dir != nil`. The sleep comes before
  the first tap, so it hides no race.

## Checked and fine

- **No vacuous assert.**
  - Tip: the number prompt sends `default` as the field's text and `placeholder` defaults to "" (prompts.py:279;
    PromptDesk.swift:445). An XCUI field with no text would report its placeholder, which is empty, so `value == "18"`
    can only pass on real text. Three titles, five output lines and no Traceback are all pinned.
  - Stop: Run and Stop share one toolbar slot (`model.running != 0`, PyWidgetApp.swift:2268-2273). So "Stop exists
    3 s on" means the run is still live, and "Run exists" after the tap means `running == 0`. "Stopped" comes only
    from an `interrupted` outcome, which the runner reports after the loop has unwound. "run 2" comes from a file the
    script writes, so it proves a second interpreter run executed, not a redraw. The before-tap count (:135) rules out
    a self-ended run.
  - Late prompt: the sampling alone could miss an ask that fell outside its 6 s window. The second run settles it. The
    file exists only if the thread ran both asks to the end, `prompts.text` was refused, `input()` raised EOFError at
    once, and nothing "returned". A prompt that blocked would leave no file, and the 20 s wait would fail. The
    background-label assert is conditional, which is right while T-7836 is open.
- **Timing.** Every wait has a deadline (5-30 s), polled at 0.1 s. The one fixed `sleep(3)` in the Stop test is the
  thing being measured (still looping three seconds on), not a wait for a state, so it hides no race. Stop-to-Stopped
  is timed from just before the tap to the first poll that sees the count; 1.17 s and 1.20 s are reported, not bounded,
  and the commit claims no bound.
- **Cleanup.** Each test launches fresh (`PW_FRESH_SCENES=1`, PW_SOURCE or PW_EXAMPLE). The temp files carry a
  per-test UUID token, so no earlier run or retry can feed one. The late test removes its file. The Stop test's counter
  file stays in the app's tmp, unique and harmless. The daemon thread dies with the next launch.
- **Other UI classes.** The extension adds only `t4187`-prefixed members and three `testT4187...` methods. It
  overrides nothing and changes neither `answerPrompt` nor `keep`, and no other file uses these names. The methods run
  in every ExamplesUITests run from now on (about 87 s, skipped on iPad). xc_route has no measurement for the class
  (its 450 s default and 1800 s limit), so no budget is broken. The merge narrowing in tools/land_xc.py covers the unit
  target only, so the file's name not matching a class changes nothing there.
- **The handoff's deletion** is otherwise right: the T-4187 session it described is over, and T-0518's note sits
  under T-4186. Only the pointer in L1 is left behind.

## For the Operator (board lines)

- T-7004 and T-7006 notes, and the T-4187 board line: re-point "ops/plans/T-4187-handoff.md" to
  `bb9d1971b0^:ops/plans/T-4187-handoff.md` (L1).
- L2 to L5 can ride on T-4187's next step; none needs its own card.
{% endraw %}

</div>
