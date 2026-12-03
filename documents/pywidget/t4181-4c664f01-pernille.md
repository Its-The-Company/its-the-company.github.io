---
layout: "default"
title: "Re-review of T-4181 at 4c664f01 (main...4c664f0135): T-2912, the T-5957 ruling, T-0793&#x27;s background margin with the B1 fix, T-1033 part"
section: "documents"
description: "B1 is fixed, and every earlier finding is settled or has its gap stated. I found one new fault (M1 below). It is real, and it is the same class of bug as B1, but it needs a save to land while a run is in flight and that\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4181-4c664f01-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 43 · Thu Dec 3</span><span><code>pywidget/docs/reviews/t4181-4c664f01-pernille.md</code></span></div><h1>Re-review of T-4181 at 4c664f01 (main...4c664f0135): T-2912, the T-5957 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>, T-0793's background margin with the B1 fix, T-1033 part</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13; I wrote none of this app code). Author: Idris, except 0bb37bae5b, which carries my
name as the step's owner and his as the builder. Reviewed: `git diff main...HEAD` (main 545ad6821f, 9 commits), all of
it: c356b83441 (T-2912), 469d277175 (Ines's T-5957 ruling, ADR-007), 36a9b10b04 (T-0793 with the B1/M1/L1-L5 fixes
folded in), 0bb37bae5b (T-1033 part), the handoffs 0a82b2deb0, fce96e08af, 4c664f0135, and my own 407bd2bc review
(f875debb84). Read against my findings in t4181-407bd2bc-pernille.md, WidgetScriptSave's save paths, the extension
<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s same-text rule (Shared/ExtensionLane.swift:706-756), and RunResultSink's `startedBeforeSend`. Paths are under
pywidget/ios/ unless they say otherwise; line numbers are at 4c664f0135. Date: 2026-12-03.

## Evidence, checked against the runner's records (origin/macbook-results)

No new runs by me. Every job the 12-03 handoff names has a result.json, and each matches what the handoff says:

- Whole unit target, J-20261203-0151-land-chk-a5ab71-2-23aec2: built 9a06cd65c5 ("pre-merge check: b3413ecc with 14
  uncommitted paths"). `git diff 9a06cd65c5 HEAD -- pywidget tools` is empty, so it is HEAD's code. Status passed,
  3517 executed, 0 failures, 3 skipped, `complete: true`. Main's two PremadeSnapshotTests reds are not in it.
- LaneWarmWindowTests, J-20261203-0236-land-chk-a5ab71-6-429886: built 2f68ca0637, no diff to HEAD under pywidget/.
  Passed, 6/0.
- The handoff's "tested unfolded tip" d50111c12b: no diff to HEAD under pywidget/ or tools/.
- Mutants. Each find occurs exactly once at HEAD (all seven new entries in Tests/mutants-t0793.json).
  - J-20261203-0210-...-2-415530 built d3e79f6fc0. Its diff to 9a06cd65c5 is exactly (d), (e) and (g). It failed
    exactly three tests: testANewTextSaveRemovesTheAppPeakAsItDoesTheLanePeak (d), testTheAppMarginNeedsTwice... (e),
    and testABackgroundOomGuardRowWritesDeferred... (g). None of the three tests reaches another's mutant (the save
    test never asks `allows`; the app-lane rows in the batch tests do not change under (g)), so each mutant is killed
    by its own test.
  - J-20261203-0211-...-6-0360f6 built c27af9e573: exactly (f). It failed exactly (f)'s two named tests.
  - J-20261203-0236-...-2-238fda built 860fbf8262: exactly (a) (its line deleted). It failed exactly (a)'s two named
    tests.
  - (b) and (c) were killed at 6fd6a0c861 (my last review). The code they plant into is unchanged, and the test that
    <span title="A test written in advance. If it fires, we drop the idea.">kills</span> (b) only gained assertions.
- Not checked: the handoff's host 5868/0. It is a local run with no runner record. The host-visible part of this diff
  is comments (lane.py, personal_land.sh) and docs (C2).

## Verdict: PASS

B1 is fixed, and every earlier finding is settled or has its gap stated. I found one new fault (M1 below). It is
real, and it is the same class of bug as B1, but it needs a save to land while a run is in flight and that run to
raise the process's lifetime peak. I am not holding the merge on it. It should be fixed next, as its own small slice.

## Earlier findings

- **B1, settled.** App/Projects/WidgetScriptSave.swift:855 removes `app-peak` in `newText`, beside `clearLastRun()`.
  Both of the save's calls go through it (:811 for the undone-but-standing send, :836 for the normal one), so the
  same-text resend takes exactly the path `lane-peak` takes. LaneChoiceTests.swift:227 goes through the real
  `WidgetScriptSave.send`. Mutant (d) is killed (above).
- **M1, settled.** App/Projects/ProjectSendPlan.swift:126. `testRunFileNameIsRefusedByName` covers "app-peak" and
  "App-Peak", and LaneChoiceTests pins `runFileNames.contains(AppMargin.fileName)` from the App side, where the name
  lives. The Core list repeats the literal, which is fine since AppMargin is not in Core.
- **L1, settled.** C2-device-api.md:125 and lane.py:237-239 name `app-peak` with all three effects.
- **L2, settled.** RunLogRecorder.swift:171 (`isBackgroundMargin`) and WidgetWriter.swift:292 (`readsBackground`) now
  both read `loopBreakerTrigger == .background`. BackgroundBatchTests pins them over every `RunTrigger.allCases`.
  Mutant (g) also pins the app-lane condition.
- **L3, settled except one item.** The `>=` boundary is tested at both figures (mutant (e)). T3's `shortcut` refusal
  goes through the writer. (f) is listed. Still open: the device `.unknown` headroom column. The handoff says no seam
  reaches `zeroIsUnknown = false` through the writer. That is true, since `AppMargin.allows` takes the default from
  Shared/LaneGuard.swift:471-473. The column expression (WidgetWriter.swift:675) is one line. I accept it as a stated
  gap.
- **L4, settled as a reading.** AppMargin.swift:13-15 says the ADR's "13.4 MB" is read in MiB, as LaneMargin reads its
  "9 MB", and that r1 s6's own unit is not on file. ADR-007:102 and :112 still say "MB", but that is Ines's text. The
  code now states its choice, which is what I asked for.
- **L5, settled.** No added code line is over 120 characters. The `///` line sits in the doc block above
  `@discardableResult`. The ruling's stale anchor (ADR-007:114, "WidgetWriter.swift:684") is in Ines's quoted ruling,
  so it stays.
- **L6, settled.** The handoff's 12-03 section corrects the 2127 reading.

## New findings

### M1. A run that spans a save writes the old text's `app-peak` into the new text's folder

App/Bridge/WidgetWriter.swift:569 computes the figure, and :581 writes it inside the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> with no check on which text
ran. The save's `newText` removes `app-peak` at the swap (WidgetScriptSave.swift:855). A run of the old text that is
still going then finishes and writes the old text's figure at `widgets/<id>/app-peak`. The path now names the new
folder. The `scriptSaved` run that follows the save rarely raises the lifetime peak, since the old run just did, so it
leaves that figure in place.

Effect: B1's effect, through a narrower door. Take a heavy script rewritten as a light one while its own run is in
flight. The light text is then refused on `bg_refresh` and `shortcut` with no badge, until some later run raises the
process's lifetime peak, which a foreground run with the UI's peak in it seldom does. The window is real, though.
ConsoleModel sends at each boundary, and <span title="The rule that decides whether an idea gets two blind graders now, waits (park), or stops.">T1</span> or `scriptSaved` runs are in flight while a person edits.

The codebase has already fixed this exact race once, for the extension's `lane-peak` (T-6045, `ExtensionLane.keep`,
Shared/ExtensionLane.swift:752; its test is LaneChoiceTests.swift:269, `testASaveDuringTheRunIsNotChargedWithThatRun`).
The app's tree write has its own guard too: RunResultSink.swift:162 refuses a tree from a run that started before the
folder's `sent_at`.

Fix: write `app-peak` only when `!RunResultSink.startedBeforeSend(info?.started, sentAt: SentStale.sentAt(in: folder))`,
asked under the folder's `WidgetStateLock`, which the save's swap also takes (WidgetScriptSave.swift:772), so the
check and the write are one step. Add a test that sends new text during the run, then reads nil, and a mutant that
drops the check. One caveat: a `save(_:)` with no project file leaves `.sent.json` as it was (WidgetScriptSave.swift:55,
"Not covered yet"), so that path would still slip through. Say so in the doc comment, or key the check on something
every send writes.

### L1. The same-text half of the B1 test can't fail on its own

LaneChoiceTests.swift:239 asserts `read == nil` equals `lastPeak() == nil` after a same-text resend. Both files are
removed on the same line pair in `newText`, so the assertion holds by construction, whichever way the resend goes. It
does no harm. If the intent is to pin what a same-text resend does, assert the actual value (kept or nil) for the
path this fixture takes.

## Not findings

- T-1033 part: the lane.py and C2 sentences match `LaneDemotions.lockWait` and `carryOut`, as in my last review. The
  personal_land.sh comment now says why the 102 s first start doesn't all come back, and it leaves the 42 s
  unremeasured.
- T-2912: the passed-stale-mark pin (RefreshAsksTests, `stale: -1`) and the "no upper bound" doc line agree with
  `RefreshAsks.cap`.
- A refused widget with no recorder returns `.skipped(reason)` and writes nothing. That is the same as the other
  not-started paths.
{% endraw %}

</div>
