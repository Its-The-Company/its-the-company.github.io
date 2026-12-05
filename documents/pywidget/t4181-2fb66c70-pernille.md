---
layout: "default"
title: "Review of T-4181 at 2fb66c70 (f012f91466..2fb66c70f0): T-5957, T-5276, T-7111, T-6122, T-7140"
section: "documents"
description: "No blocking finding. Four Lows. L1, L2 and L4 need work later. L3 is wording, to fix the next time someone touches those lines."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4181-2fb66c70-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 44 · Fri Dec 4</span><span><code>pywidget/docs/reviews/t4181-2fb66c70-pernille.md</code></span></div><h1>Review of T-4181 at 2fb66c70 (f012f91466..2fb66c70f0): T-5957, T-5276, T-7111, T-6122, T-7140</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13, once per merge; I wrote none of this code). Authors: Ines (1056ffad42, T-5957),
Idris (the rest). Reviewed: `git diff f012f91466..HEAD` and each of its six commits: 1056ffad42 (T-5957, ADR-007
text), 78064bd71b (T-5276, SendLaneScan, SendLaneTests, extension.md), 8311b815a0 (T-7111, Tinted Toggle off track),
9b80472b5d (T-6122, re-shot pair), 49d8dcbe74 (T-7140, AppMargin.write comment, project-save.md) and 2fb66c70f0
(handoff and memory). I also read, for what the change leans on: ConsoleModel.boot (PyWidgetApp.swift:1289-1310),
HoldGIL.c, PyBridge's `isStarted`/`stuck`/`isStopping`, TreePaint's stripped levels, WidgetWriter's background margin
gate, WidgetScriptSave's stamp-to-rename path, LaneGuard.swift's `extensionFlag`, testC in WidgetKitCheckTests, and the
<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> T-5276 body (5778562577). Paths are under pywidget/ios/ unless they say otherwise. Line numbers are at
2fb66c70f0. Date: 2026-12-04. I did not run Xcode.

## Evidence

Runner records (origin/macbook-results), each read against the commit bodies and the handoff:

- J-20261204-0707-land-chk-a5ab71-4-280c6a built c3ae4a6561. That has no diff to HEAD under pywidget/ios/ or tools/.
  It passed: 3614 run, 3 skipped, 0 failures. This is the merge's whole-suite verdict.
- J-20261204-0547-...-2-04d163 built 78064bd71b itself: passed, as the handoff says (3614/0/3).
- J-20261204-0646-...-1-4732a1 (T-7111's "units 227/0") and J-20261204-0701-...-1-3103cd (UI 6/0) built trees whose
  only diff to HEAD is T-7140's comments in AppMargin.swift and WidgetScriptSave.swift. Both passed.
  J-20261204-0723-...-4-0316ee (T-7140's UI 6/0) has no diff to HEAD. It passed.
- testC, ops/runs/xcodebuild-20261204-061401.log: `testCToggleOnTheAccentedHomeScreen` passed on iteration 1 of 2,
  and "Critical process" or "crashed" appears 0 times. Note: testC only shoots the pair; it asserts nothing about the
  toggle (see L4).

My own runs:

- `t0883-evidence/t6240_tracks.py` on the committed new pair (ops/site-checks/renderer-v1/widgetkit) gives rim on
  179.2, off 149.0, gap 30.2, and knob against on track 79.4. On the old pair (9b80472b5d^, shot 10-27 before T-1100,
  so its on track is at 0.5) the knob stands 37.0 above the track. These are the numbers in T-7111's and T-6122's
  Evidence lines, in widget-buttons.md and in the SVG. They are right.
- Every `find` in Tests/mutants-t0365b.json occurs exactly once at HEAD. That includes both T-1100 and T-6240 rows,
  which share one find and are planted one at a time.
- `tools/site/how_it_works.py`: extension.md's "A person's script is read when it is sent" anchor
  (SendLaneScan.swift `sendWait`) reads `checked 55c6483b1480 now 55c6483b1480 ok`.
- ADR-007's new symbol anchors all exist: `WidgetWriter.peakMb(before:after:)`, `WidgetStatus.oomGuard`/`deferred`/
  `counted` (WidgetStatus.swift:411), `RunLogRecorder.status`/`isBackgroundMargin`, `ExtensionLane.turn`, the
  `ran.stuck` close, `LaneGuard.markStuck` and `LaneDemotions.add`. The <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> it closes is be1a016298.

## Verdict: PASS

No blocking finding. Four Lows. L1, L2 and L4 need work later. L3 is wording, to fix the next time someone touches
those lines.

## Earlier findings (t4181-68ac8237, T-5276 partial)

- **L1, done in the code; the test's <span title="A test written in advance. If it fires, we drop the idea.">kill</span> is in doubt (see L1 below).** `enqueue` keeps `inFlight != r` (:172).
  `_scans` counts each `send_lane` the worker starts (:196-197). testARequestUnderWayIsNotScannedTwice asserts
  `scans == 2`.
- **L2, settled.** testBootWarmsTheScanner waits on `warmCalls` rising past its value before the console. `warm()`
  counts before its `ready()` guard (:142). Removing `SendLaneScan.shared.warm()` from boot (PyWidgetApp.swift:1304)
  leaves the count flat, and the test fails at 20 s. The call sits after `await PyBridge.shared.start()`, as the
  comment says.
- **L3, settled for the case I named.** `enqueue` returns whether `r` is in the queue after the call, and `warm()`
  starts the clock only then (:147-148). testWarmTimesOnlyAScanItQueued kills the old clock by reading. Under the old
  rule the first `warm()` sets `warmAsked` before a sleep of 1 s and 16 scans. The second scan's `seconds` then
  exceeds `gap`, which `XCTAssertLessThan(w.seconds, gap)` refuses. One more path to a stale clock remains: L2 below.
- **L4, settled.** The doc comment on testWarmingLetsTheFirstSendAnswerWithinSendWait now agrees with its
  `laneAlreadyImported == true` assertion.

## Non-blocking (Low)

- **L1. The record does not show testARequestUnderWayIsNotScannedTwice catching its mutant at the assertion that
  pins it. Needs work later.** The parked body (5778562577) gives the mutant job for "no inFlight check",
  J-20261130-0757-...-1-211014, as "red at :269, the answer nil within 20 s, cause not traced". The test file is
  byte-identical at HEAD, and :269 there is `XCTAssertEqual(scan.answer(r, wait: 20)?.name, "ssl")`. By my reading,
  the guard-removed mutant cannot fail that line. `answer(r, wait: 0)` puts a second `r` in the queue. Once the
  holder lets go, the worker's first `perform(r)` sets `answers[r]`, and `answer(r, wait: 20)` returns it at once, or
  wakes on the broadcast. The mutant should fail at :272 (`scans` 3, not 2). So either the plant was not that mutant,
  or `perform(r)` returned nil (or never got the GIL in 20 s) after the 2 s hold. The second would hit the unmutated
  test as well. The test's first form also went red once with no cause given (J-20261130-0747-...-1-33c58a, per the
  same body). That makes two unexplained reds of one test on one day.
  - Why it does not block: the test passed in both whole-suite runs today (0547, 0707) and in 01-13. In the app, a
    nil scan is the designed fallback (the send decides by the key, with no line).
  - Work: plant the guard-removed mutant once more and bring its log back. If it goes red at :269 again, trace why
    `perform` answers nil after a long GIL hold.
- **L2. `warmAsked` goes stale when the warm scan is skipped as not ready (SendLaneScan.swift:196-207). Needs work
  later; small.** Suppose `warm()` queues the request, and by the time the worker takes it, `ready()` is false (a
  stuck run, or a stop under way). Then `go` is false, `a` is nil, and `warmAsked` stays set. The next answered
  `warmRequest` records seconds from that old instant. That might be a later console's `warm()` (whose own clock is
  refused because `warmAsked != nil`), or a send of exactly `import json\n` as main.py with no key. It is my old L3
  reached by another path. The figure is diagnostic only (`warmed`, printed by testBootWarmsTheScanner). Fix: in
  `loop`, clear `warmAsked` when `r == Self.warmRequest` and `a == nil`.
- **L3. "Release" and "test builds" misname where the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> is on (AppMargin.swift:66-74; 49d8dcbe74's Plain line).**
  `WidgetLane.extensionFlag` is true only under `(PYWIDGET_LANE_FORCED && DEBUG) || PYWIDGET_LANE_GATE`
  (Shared/LaneGuard.swift:16-19). Only widgetkit_check.sh's WK_LANE=1 and the gate-session build set it. So the lane
  is off in an ordinary Debug build and in the unit-test host too, unless a test sets `laneFlag`.
  - The comment's "with the lane off (Release)" and the Plain line's "airtight only in test builds" both read as if
    every Debug build closes window (1). They should say "only in the lane-forced and gate builds".
  - The substance is right. The App Store build has both windows. Window (2) holds in both builds, because the
    stamp at WidgetScriptSave.swift:745 comes before the rename at :771-773. The margin is read only before a
    background trigger's run (WidgetWriter.swift:538-540), so a tap is never held back.
- **L4. The toggle section went onto the wrong page, and testC still checks nothing. The page needs work later; the
  second point is a note for T-1011.**
  - documents/app/widget-buttons.md is "How many buttons of one name a widget can have". Its summary and its
    `sources:` (no TreeNodes.swift, no shots, no t6240_tracks.py) still describe only that. The SVG's `<title>` is
    unchanged too. documents/app/widget-interactions.md already has "How it draws on a Tinted Home Screen", from
    T-7111. Move the pair's numbers there and take the section and panel out of widget-buttons.md, or bring its
    front matter and title up to date.
  - testC passes whatever the pair shows. The T-6240 rim row is still unbuilt (T-1011). The old T-0883 row would
    fail this correct pair: by t6240_tracks.py its left-third/right-third gap is 22.1 against its bar of 25. So
    T-1011 must build the rim row, not reinstate the old one.
  - T-7111's new mutant row (off track back at 1, so 0.24) has not been planted. The handoff says so. By reading it
    dies twice in testToggleInStrippedModesIsWhiteAtItsLevelsWithNoDarkInk. On grey 0.5 the off track would measure
    about 158 against the expected 143 (accuracy 4). On minus off would be about 8 against the new `> 15`. Keep the
    handoff's "plant once" line.

## Checked and fine

- **SendLaneScan locking.**
  - Every field is read and written under `cond`, and the new `warmCalls`, `scans` and `scanning` getters take it.
  - `ready()` now runs under `cond` in `loop` (:196). `answer` already did that. PyBridge's three getters take only
    its own `lock`, and nothing in Shared/Bridge/PyBridge.swift calls into SendLaneScan, so the order cond -> lock
    has no inverse.
  - The worker never holds `cond` across `perform`, which is where the GIL is taken.
  - `laneWasImported` is touched only on the worker thread.
  - `warm()`'s `ready()` check outside the lock is a harmless race. At worst it queues a scan the worker then skips
    (but see L2).
  - When the warm text is already queued by a prefetch, `enqueue` returns true and the clock starts at `warm()`. The
    comment's "already answered or under way" is exact for this.
- **testWarmTimesOnlyAScanItQueued.**
  - The 16 answers evict `warmRequest` (17 > `cacheSize`).
  - The first `warm()` finds it answered and queues nothing, so `warmed` stays nil.
  - The bound `w.seconds < gap` has more than a second of margin either way.
- **T-7111.**
  - Stripped `bg.sunken` is white 0.24 on and off the card (TreePaint `roleAlpha`). The `ink` guard returns before
    the card mapping, so `opacity(0.5)` gives 0.12 everywhere, as the doc comment, render.py (`rgba(base_fg, 0.12)`),
    renderer-v1-deltas.md and widget-interactions.md say.
  - Full colour and the knobs are unchanged.
  - The on-track mutant row was rewritten to the new line, and it still dies on the 0.3 level.
- **T-6122.** Both PNGs changed, and nothing else was taken from the run. The SVG is code-drawn white over grey at the
  stated levels, and its comment says so.
- **T-5276's extension.md paragraph.** It matches the code: one warm at boot, the send's request at the queue's head,
  the whole UTF-8 text through `pyString`. The figures (2.4 ms first, 0.1 to 1.6 ms over 25 scans, Simulator, Debug,
  unit-test host, "not yet measured on an iPhone") are those of the parked body's 11-30 log. It says that lane.py was
  already loaded, so the app's own first scan may cost more. Its Plain line agrees.
- **T-5957.** Wording only. "Status: decided" matches be1a016298, and no claim moved.
- **The handoff and Idris's memory line** agree with the commits and the jobs above. The memory file is 3567 bytes.

## For the Operator (board lines)

- L1: re-plant SendLaneScan's guard-removed mutant (`inFlight != r`), bring its log back, and trace any red at the
  answer line (Idris).
- L2: clear `warmAsked` when a skipped warm scan answers nil (Idris, small; may ride with L1).
- L4: move the Tinted toggle section from widget-buttons.md to widget-interactions.md, or bring widget-buttons.md's
  front matter and SVG title up to date (Idris).
- L3 needs no line: it is a wording fix for the next touch of AppMargin.swift.
{% endraw %}

</div>
