---
layout: "default"
title: "Review of T-4181 at 407bd2bc (main...407bd2bc1c): T-2912, the T-5957 ruling, T-0793&#x27;s background margin, T-1033 part"
section: "documents"
description: "The ruling itself is built as written. A background oom_guard refusal starts no badge and no 60 s clock: RunLogRecorder.swift:161 maps an oom_guard row on bg_refresh/shortcut to WidgetStatus.deferred. That keeps\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t4181-407bd2bc-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 43 · Thu Dec 3</span><span><code>pywidget/docs/reviews/t4181-407bd2bc-pernille.md</code></span></div><h1>Review of T-4181 at 407bd2bc (main...407bd2bc1c): T-2912, the T-5957 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>, T-0793's background margin, T-1033 part</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13). Author: Idris (every commit). Reviewed: `git diff main...HEAD`, all of it:
efd2609bd6 (T-2912), eac60a6f38 (Ines's T-5957 ruling in ADR-007), 6fd6a0c861 (T-0793: AppMargin.swift,
WidgetWriter, RunLogRecorder, the docs in BackgroundBatch/BackgroundRefresh(Task), tests, mutants), 6eb7b116ca (T-1033
part: <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>.py, C2, personal_land.sh) and the handoff, df00df214d plus 407bd2bc1c. The packet named df00df214d as the
tip. Idris committed 407bd2bc1c (handoff and his memory, no code) at 10:13 PM while I was reading, so this review covers
it too. Read against ADR-007 s3 item 4, s4.3, s6 (the new ruling), s7.2, `WidgetStatus.deferred`/`oomGuard`
(Shared/WidgetStatus.swift:206, :224), the loop breaker's `skipped` set (:408), `BackgroundBatch.run`,
`WidgetScriptSave.newText` and `LaneRunFiles.clearLastRun`, and `ProjectSendPlan.runFileNames`. Paths are under
pywidget/ios/ unless they say otherwise; line numbers are at 407bd2bc1c. Date: 2026-12-02.

## Tests run

No new runs. I read the runner's records on origin/macbook-results (result.json for each job the handoff names):

- Main's own reds. J-20261202-2044-land-chk-a5ab71-5-12bc1c built 23372b45a7, the merge base. Result: 3502 executed,
  failing exactly PremadeSnapshotTests/testClocksSmallDrawsTheWidestPairWhole and
  testProgressSmallReadsItsTimeLeftInOneLine. J-20261202-2131-land-chk-a5ab71-6-35e25d built ffd92aec77, and
  `git diff ffd92aec77 HEAD -- pywidget/ios` is empty. Result: 3507 executed, the same two failing and nothing else.
  3507 - 3502 = 5, which is this branch's five new tests. **Confirmed: the only reds in the whole unit target are
  main's own.**
- The 2127 rerun (J-...2127-...1-2074f8, tree 25862ca018; the diff to HEAD under pywidget/ios is only lane.py's
  comment and mutants-t0793.json). Its first xcodebuild (213304) is the ProStoreTests StoreKit stall. Its second
  (215050) is the counted one: 3507 executed, and only the same two PremadeSnapshotTests reds. See L6.
- Unit line J-...2104-...2-54cbc0 at a96ced1f9e: passed, 333/0. The diff to HEAD is only the lane.py comment and the
  mutants file.
- Mutants. Each find occurs exactly once in its file (`str.count`). Each hand plant's commit differs from 6fd6a0c861
  by exactly its mutant (plus the T-1033 lane.py comment, which is not code). (a) d64e9d7cfc,
  J-...2120-...2-230e3d: failing exactly its two named tests. (b) b1714debbf, -3-3915aa: failing exactly its named
  test. (c) 56a2e9066b, -5-5641a7: failing exactly its named test. So all three are killed, each by the tests it names.
- T-1033 part: J-...2144-...2-2092f9 at 653cb7d112, passed 227/0.

## Verdict: BLOCKING (one item: a text save keeps the old script's `app-peak`)

The ruling itself is built as written. A background `oom_guard` refusal starts no badge and no 60 s clock:
RunLogRecorder.swift:161 maps an `oom_guard` row on `bg_refresh`/`shortcut` to `WidgetStatus.deferred`. That keeps
`oom_guard_since` (it is neither set nor cleared), does not touch `ts` or `lastOutcome`, and sets `deferred_since`
only if it is unset. The loop breaker already skips `oom_guard` (WidgetStatus.swift:408). The refusal returns
`.skipped`, so `BackgroundBatch.run` counts the widget as ran and the batch goes on. The margin is asked after
Python's start and the 7.2 re-read, so `headroom` is measured at the run's real start. `app-peak` is written only
when the run raised the lifetime peak, inside the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span>, and never makes a folder. Both tests pin the missing-status
case, which 7.2's `oomGuard` would badge at once. What blocks is a rule the slice skipped, not the ruling's text.

## Findings

### B1. A save of new script text keeps `app-peak` (blocking)

App/Projects/WidgetScriptSave.swift:851-854 (`newText`) calls `LaneRunFiles.clearLastRun()` (Shared/LaneGuard.swift:837).
That clears `lane-peak` and `lane-refused` under the 2026-11-01 1:03 PM rule: "new script text is a first run, so nothing
the last script measured ... counts". ADR-007 s3 item 4 says the same: an edited script's first run assumes the
first-run figure. The ruling's item 1 says the app's figure "follows the rule `lane-peak` follows", with 2 x 13.4 MB
"until the widget has one". After a save, though, `widgets/<id>/app-peak` (AppMargin.swift:51) still holds the old
text's figure, and nothing removes it.

Effect. Suppose the old script measured 60 MiB and the person rewrites it as a light one. The widget still needs
120 MiB in every `bg_refresh` and `shortcut` run, so it is refused there, and refused with no badge, which is the
ruling's point. The figure only changes when a run raises the process's lifetime peak. A refused widget never runs in
the background. In the foreground, with the UI's peak already in the process, a light run rarely raises the peak. So
the fixed widget can stay off background refresh indefinitely, and nothing tells the person why. The other way round
(light to heavy), the new script is let through on the old small need. That is a background memory <span title="A test written in advance. If it fires, we drop the idea.">kill</span>, and the loop
breaker takes the widget off background triggers after two.

This is the open question in Idris's own handoff ("does a text save drop `app-peak`?"). The answer at HEAD is no, so
T-0793 is not "the last slice" yet (6fd6a0c861's subject, the handoff's "finishes").

Fix: in `newText`, remove `app-peak` beside `clearLastRun()`. `AppMargin` is in the App target, as `newText` is. Add a
test: save new text, then the figure reads nil. A same-text resend should go through the same path `clearLastRun`
takes there. Add a mutant that deletes the removal.

### M1. `app-peak` is not one of the names the widget folder keeps (fix with B1)

App/Projects/ProjectSendPlan.swift:116-126 (`runFileNames`, s2 item 4) lists every other runtime file in
`widgets/<id>/` (`lane-peak`, `lane-refused`, `lane-late`, `status.json`, ...), but not `app-peak`. A project with a
top-level file of that name is copied over the figure. A later send that drops the file removes it. Add
`AppMargin.fileName`, and the name to ProjectSendPlanTests' `testRunFileNameIsRefusedByName`.

### L1. The threat lists don't name `app-peak`

C2-device-api.md:125 (the stated limit: files a script in the app clears beside its `__file__`) and lane.py:191 list
the runtime's files in `widgets/<id>/`. `app-peak` is now one of them. Deleted, it gives the first run's need. Forged
high, that widget is refused in the background with no badge. Forged low, a background kill follows, and the loop
breaker catches it. Each case reaches only the script's own widget. Name it in both lists.

### L2. Two trigger sets that must agree, and nothing pins them

WidgetWriter.swift:538 refuses on `readsBackground` (`bg_refresh`, `shortcut`, `system`, `location_wake`, `push`).
RunLogRecorder.swift:168 sends only `bg_refresh` and `shortcut` to `deferred`. Today the app runs only those two
background triggers, so nothing is wrong yet. The first app run on `location_wake` or `push` that the margin refuses
would get 7.2's badge clock, though. Either derive one set from the other or pin them with a test.

### L3. Gaps in the tests and mutants (not blocking)

- `AppMargin.allows` is not tested at `headroom == need`, so `>=` to `>` survives.
- `refusedForMemory`'s `.unknown` column for headroom 0 on a device has no test.
- T3's `shortcut` refusal is tested only through the status map (RunLogRecorderTests), not through the writer.
- The <span title="The rule that decides whether an idea gets two blind graders now, waits (park), or stops.">T1</span>/tap assertion in BackgroundBatchTests does kill a `readsBackground(trigger)` to `true` mutant, but that
  mutant is not listed.

Add the boundary case and list the last one.

### L4. MB or MiB

ADR-007 s6 and the ruling say "13.4 MB, about 27 MB". AppMargin.swift:13 and its test use 13.4 MiB (14,050,918 bytes;
the need is 28.1 MB). That is a 5% difference. Say which one r1 s6 measured, and make the ADR and the code agree.

### L5. Line widths and one doc comment

These added lines are over 120 characters:
- App/Bridge/BackgroundRefresh.swift:12 (168)
- AppMargin.swift:12 (123)
- WidgetWriter.swift:541 (123)
- Tests/BackgroundBatchTests.swift:510 (121) and :524 (126)
- tools/personal_land.sh:203-204 (124, in a file that already has many long lines)

The ruling's line anchors (WidgetWriter.swift:684, RunLogRecorder.swift:159) are from before this slice. At HEAD,
:684 is `memoryReason`. RunLogRecorder.swift:228 puts a `///` line between `@discardableResult` and `func`. Move it up
into the doc block above the attribute.

### L6. The handoff misreads the 2127 job

407bd2bc1c says the 2127 rerun's "12 errors are ProStoreTests ... Nothing outside ProStoreTests failed". That is the
job's first xcodebuild only. The job's counted run (215050) executed 3507 tests and failed the two PremadeSnapshotTests
and no ProStoreTests. That is good news for the branch, since it is a second whole-target run with only main's reds.
Correct the sentence.

## Not findings

- T-1033's sentences match the code. `LaneDemotions.lockWait` is 0.5 (Shared/LaneGuard.swift:360). After it, `add`
  writes nothing and returns false, and `carryOut` keeps each blamed id as its judged marker (:350, :380). xc.sh boots
  before `listapps` (tools/xc.sh:321-325). The commit subject names me as the step's owner. Idris is its author, and
  the handoff says he built it.
- T-2912: `RefreshAsks.cap` exists (Shared/RefreshAsks.swift:12), and the `never` plus passed stale mark pin agrees
  with testPassedStaleMarkIsNegative.
- eac60a6f38 is Ines's ruling text unchanged, by the handoff's account. I checked that the code agrees with it, not
  her wording.
- A stuck run whose collect ended still writes `app-peak` if the peak rose. That is a real measurement, so it is fine.
{% endraw %}

</div>
