---
layout: "default"
title: "Review of T-4181 at fb0c6767 (main...fb0c676761): T-5009, T-5010, T-5020, T-6153, T-6955"
section: "documents"
description: "All five steps meet their Done when, and my M1 and L1 are fixed. I found two Lows, filed for Idris as T-7140 (L1) and T-7141 (L2). Neither holds the merge."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4181-fb0c6767-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 43 · Thu Dec 3</span><span><code>pywidget/docs/reviews/t4181-fb0c6767-pernille.md</code></span></div><h1>Review of T-4181 at fb0c6767 (main...fb0c676761): T-5009, T-5010, T-5020, T-6153, T-6955</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13; I wrote none of this app code). Author: Idris. Reviewed: `git diff main...HEAD`
(10 commits). Idris's five step commits are ecef750e2f (T-5009), 6f8a5102ab (T-5010), 9c6625102a (T-5020),
d1b6088ed4 (T-6153) and ef861d3f87 (T-6955, my M1 and L1 from t4181-4c664f01-pernille.md), and his handoff is
fb0c676761. Each is read against its board line's Done when. The other four commits are Maren's T-6240 (35825ff5d9),
the Operator's note (7f99d94097) and my own T-4239 review (22c96ded17, 234026cb22). None of them touches app code.
Paths are under pywidget/ios/ unless they say otherwise. Line numbers are at fb0c676761. Date: 2026-12-03.

## Evidence

Runner records (origin/macbook-results, fetched 12-03 evening), each checked against the handoff:

- Step tree. J-20261203-2033-land-chk-a5ab71-1-273440 built c6e6eabf9e, which has no diff to HEAD under pywidget/ or
  tools/. It passed 286/0, complete, over the eight touched classes (BackgroundBatchTests, LaneChoiceTests,
  FirstRenderTests, TreeNodesTests and BridgeTests among them). The UI line J-20261203-2129-...-5-13a776 built
  4f7772f4a5 (no diff to HEAD) and passed 10/0.
- Mutants (h) and (i), J-20261203-2058-...-1-37c365, built d631025cba. Its diff to the step tree is exactly the two
  plants. It failed exactly testARunBegunBeforeASaveWritesNoAppPeakAfterIt and
  testANewTextSaveRemovesTheAppPeakAsItDoesTheLanePeak. The two are independent. (h) is in
  `AppMargin.write(_:_:widgets:started:)`, which the LaneChoiceTests case never calls (it uses the three-argument
  write). (i) is in `WidgetScriptSave.send`, which the BackgroundBatchTests case never calls (it plays the save's end
  state itself). So each test is red from its own plant.
- T-6153's two rows: "Button draws nothing" J-...2058-...-2-54a497 failed only TreeNodesTests'
  testButtonDrawsItsLabelExactlyAsAZStackDoes, and "Button wired" J-...2059-...-6-11e3cb failed only
  BridgeTests/testNoWidgetButtonOrToggleIsWiredToATap. That test lives in `extension BridgeTests` in
  PreviewQueueTests.swift, so the row's test name is right.
- Every `find` in Tests/mutants-t0365b.json occurs exactly once at HEAD. So does every one in Tests/mutants-t0793.json,
  except one older row (L2 below).
- **No whole-suite verdict at this tree.** J-20261203-2129-...-2-13d029 timed out, and its rerun
  J-20261203-2153-...-2-162886 has no result.json yet. That is the merge's gate, not a finding against the code. Read
  it before the merge, as the handoff says.

My own runs:

- Host, `pywidget/tests/run_host.py`. On /usr/bin/python3 3.9.6: 23 suites, 2976 tests, 0 failed. On 3.13.18: 23
  suites, 2978 tests, 0 failed. As an aside, bare `python3` on this Mac is now 3.15.0 (installed 11-30), and there
  three suites go red (bridge, builder, tooling): 3.15's lazy imports (`is_lazy`, `__lazy_modules__`) and its stdlib
  layout. None of the failing tests reads a file this diff touches, and 3.15 is not one of the gate's interpreters.
- T-5020's mutant, by hand: with first_renders.py's `stale = stale or tl.stale_after is not None` deleted,
  test_first_renders fails one test. That is the new provider half, since the widget-level half sets `stale` before
  the loop. Restored by `git checkout -- <file>`. `first_renders.py --check` reports "checked 3 first renders" and no
  DIFFERS, and the module is quiet under `-W error::ResourceWarning`.
- T-5010: make_widgetkit_fixtures.py run into a scratch folder makes 267 live-text case folders. No folder name has a
  digit, and no two share a 4-character token.

## Verdict: PASS

All five steps meet their Done when, and my M1 and L1 are fixed. I found two Lows, filed for Idris as T-7140 (L1)
and T-7141 (L2). Neither holds the merge.

## Earlier findings (t4181-4c664f01)

- **M1, settled.** App/Bridge/AppMargin.swift:66-74 adds `write(_:_:widgets:started:)`. Under the folder's
  WidgetStateLock, it writes only when `RunResultSink.startedBeforeSend(started, sentAt: SentStale.sentAt(in:))` is
  false. WidgetWriter.swift:582 passes `info?.started`. That is the enqueue time (PyBridge.swift:1350,
  `remember`), which comes after the source is read, so it is the right side to compare. A lock not taken writes
  nothing, which is the safe side: the old figure stands, as when a run raises no peak. The case I named
  (`save(_:)` with no project file) is in the doc comment and in project-save.md. The test plays the save at the
  run's second `lifetimePeak` read, which is after the run and before the write. It checks both halves: a send from
  before the run writes 40 MiB, and a save during the run leaves nil and the first-run need. One caveat is L1 below.
- **L1, settled.** LaneChoiceTests.swift:241-242 pins 60 and 40 MiB after the same-text resend, and mutant (i), which
  makes `newText` unconditional, turns it red (above).

## Steps against their Done when

- **T-5009.** TokenReadTests now goes through `isTokenLetter`, which accepts only ASCII A-Z outside the misread set.
  The misread set gains 3, 4 and 9, and the comment gives the reason (T-4748, the Cyrillic Ze). The new case pins the
  check against the old alphabet, every digit and "З", and accepts `tokenLetters`. Test-only. The UI line passed 10/0.
- **T-5010.** Tokens now come from `TOKEN_LETTERS` ("ACEFHJKLMNPRTUVWXY", 324 pairs for 267 cases). There is no Z,
  so PWZZ-inline-first stays unique. The scratch run is above.
- **T-5020.** The mutant is there and goes red. `render` writes `stale_after=None`, and the bundled files are
  unchanged. `--check` closes its files. The N1 re-indent is whitespace only. The N2 comment at
  WidgetPlacement.swift:382 is true for the bundled set, which FirstRenderTests pins with `entries.count == 1`.
- **T-6153.** Both rows now find the TreeActionButton call once, and each is red at its own test. The
  `file: ... "TreeActionButton"` check holds.
- **T-6955.** Covered under M1. project-save.md has one new bullet, its diagram is unchanged, and `sources:` names
  AppMargin.swift.
- Stray files: none. Each step commit touches only its line's Targets, plus the docs page and the mutant file it
  names.

## New findings

### L1. The new write's doc comment says the save's swap takes the lock; in a Release build it doesn't

AppMargin.swift:62-64 says the check and the write are "one step", because the save's swap takes the same
state.lock. That is true only with the extension <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> on. WidgetScriptSave.swift:767 takes the lock for the swap only
under `replaces && laneFlag`, and `WidgetLane.extensionFlag` is false in every build without
PYWIDGET_LANE_FORCED/PYWIDGET_LANE_GATE (Shared/LaneGuard.swift:16-20), so that includes the App Store build. Two
narrow windows are left:

1. The run's check reads the old `sent_at`. Then the swap, the mirror commit and `newText` all land. Then the write
   puts the old figure into the new folder.
2. `sent_at` is stamped while staging (WidgetScriptSave.swift:745), before the rename. A run enqueued between the
   stamp and the rename reads the old text, but its `started` is after `sent_at`, so the check lets its figure
   through.

Each window is milliseconds, and the effect is M1's: a light rewrite is refused in the background on the old figure
until a later run raises the lifetime peak. I'm not blocking on it. Make the comment say what holds. Then either
accept the windows in writing, or decide whether a replacing swap takes the lock with the lane off too (one rename,
never across a suspension).

### L2. One older T-0793 mutant row plants nothing

In Tests/mutants-t0793.json, the row "T-0793 slice 7 a run that never started skips the loop breaker" looks for
`_ = status.updateHeld(id) { old in Self.status(old, outcome: ..., row: row, now: now) }\n            applyLoopBreaker(id)\n`
in Shared/RunLog/RunLogRecorder.swift. That text occurs 0 times at HEAD, and 0 times at main too. The code now reads
`_ = status.updateHeld(id, change)` followed by `applyLoopBreaker(id)` (:218-219). It is the same rot T-6153 fixed
for the Button rows. This diff didn't cause it, but it appended to the same file. Re-point the row, plant it, and
confirm testARunThatNeverStartedChecksTheLoopBreaker goes red.

## Not findings

- Thread safety of the new write. It runs inside the run's `hold`, after `sink.finish` and `record` have each taken
  and released the folder lock. There is no nesting, so the flock (one descriptor per call) can't wait on itself.
  The 0.5 s bounded wait is the one the run's own row and status writes already take on this path, with the lane on
  or off (RunLogStore.swift:83, WidgetStatus.swift:525).
- Lines over 120 characters: AppMargin.swift:59 and :64 and a few test lines run 121-126. The touched files already
  carry many lines like that (WidgetPlacement.swift has more than ten), so I'm not asking for a change.
- T-5010's `TOKEN_LETTERS` repeats `WidgetKitCheckTests.tokenLetters`, and nothing checks that the two agree. Both
  comments name each other. If one drifts, the worst case is a token with a letter the other side avoids, not a
  misread. Not worth a line.
- T-6955's test fakes the save, removing `app-peak` and stamping `.sent.json`, rather than calling
  `WidgetScriptSave.send`. That is the only way to land a save between the run's end and its write, and it writes the
  same end state that `newText` and the staging stamp leave.
{% endraw %}

</div>
