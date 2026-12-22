---
layout: "default"
title: "T-11288 handoff: the pressed look on widget Buttons"
section: "documents"
description: "12-21 evening (third session): no run happened. Exit 75 at 18:04 on the disk gate (8.9 GB free, under the 10 GB line, still under after disk_keeper&#x27;s clean), after 3,600 s queued behind two merges&#x27; host tests and the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11288-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-11288-handoff.md</code></span></div><h1>T-11288 handoff: the pressed look on widget Buttons</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**12-21 evening (third session): no run happened. Exit 75 at 6:04 PM on the disk gate (8.9 GB free, under the 10 GB line, still under after disk_keeper's clean), after 3,600 s queued behind two merges' host tests and the CPU gate. Nothing built, nothing tapped, no stills. The code is again only in d193f0e5aa + e32cc94145; personal/b's pywidget/ is as before.** See "The 12-21 evening try" at the end.

**12-21 afternoon (second session): cherry-picked again (d193f0e5aa, e32cc94145), one Simulator UI run, red, reverted
again at 1:30 PM (534888d4ae, bff51345b2). personal/b's tree equals 05ffea5f16 again; press_look.py is in d193f0e5aa.**
See "The 12-21 afternoon run" at the end. The unit suite was not run (no point once the UI run was red, and the Mac
mini had three other unit runs queued).

**State: built and committed on personal/b, then reverted because it was not tested.** <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">Lane</span> rule (coordinator, 12-21):
nothing goes in untested. The Simulator UI run and the whole unit suite could not both finish green by 9:24 AM ET, so
85a1b02883 (the build) and 9ed0f24dd0 (comment wording) were undone with `git revert`: 706ed545bc reverts 9ed0f24dd0,
2588f926ae reverts 85a1b02883 (in that order, since the second commit edits lines the first adds). To carry on:
`git cherry-pick 85a1b02883 9ed0f24dd0` on a fresh branch, then the two runs below. Nothing of it is on personal/b now.

## What was built (85a1b02883 + 9ed0f24dd0)

- `pywidget/ios/Shared/TreeActionButton.swift`: `TreePressLook`. A widget Button whose tap runs an intent is drawn as
  `Toggle(isOn: false, intent:)`, so iOS shows its own optimistic flip at the touch, before it asks for the new timeline
  (the 12-21 probe, badbb17780, saw this on the dice about 0.68 s or more ahead of the new drawing, warm). `isOn` is a
  constant; no state is stored; the intent is the Button's own. Covers `.appIntent` (iOS 27, `WidgetButtonAppIntent`)
  and, via `WidgetButtonIntent.drawn`, the in-widget intent. VoiceOver: toggle trait removed, button trait added,
  value emptied.
- **The look is a stand-in, not a design.** Opacity 0.6, taken from the "Pressed" note in
  [`pywidget/docs/design/themes.md`](../pywidget/themes.html) s3, a proof of <span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concept</span> awaiting the Investors' approval. Not an approved look and not
  Maren's final design; creative/approved.md has no pressed look. A designed one replaces the value.
- `pywidget/ios/Widget/PyWidget.swift`: the whole-widget tap keeps the plain `Button(intent:)` (no look designed for it).
- Debug only: ids listed in the App Group's `Library/Caches/press-look-button.txt` draw the plain Button, so one run
  taps each widget in both looks; each drawing marks `draw: pressed look|plain button` in tap-stages.jsonl.
- `pywidget/ios/UITests/TapStagesTests.swift`: taps each widget in both looks (TAP_STAGES_COMPARE=0 for the pressed one
  only), keeps the shot trail (TAP_STAGES_TRAIL, default 1.5 s), reads the control frame before the tap, and fails if
  a tapped target is not a button to the accessibility tree or any switch is under the widget.
- `ops/evidence/T-11288/press_look.py`: per tap, first visible change / look / new drawing from the touch, both looks.
  Checked against the probe's taps (dice warm: look before the new drawing on 3 of 3, as the probe's own script said).
- [`pywidget/docs/research/L5-interactivity.md`](../pywidget/l5-interactivity.html): dated line. This is no stored Toggle state, so S7/A3 is neither met nor
  <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> and the author's `ui.Toggle` stays inert (ADR-011 M9).

## Waiting on a slot (what must run, in this order)

1. **Simulator UI run**, Mac mini, in the internal TestFlight configuration, with `tapStagesArmedOnRunner` flipped to
   true in the working tree only (never committed):
   `tools/xc_run.sh T-11288 --here --out <scratch>/ui-run.txt -- -project PyWidget.xcodeproj -scheme PyWidget -destination "platform=iOS Simulator,id=<udid>" 'SWIFT_ACTIVE_COMPILATION_CONDITIONS=$(inherited) PYWIDGET_LANE_GATE' -only-testing:PyWidgetUITests/WidgetKitCheckTests/testT2TapStagesOnScreen test`
   (Bash run_in_background, timeout 5400000). Then `python3 -I ops/evidence/T-11288/press_look.py <log> taps.jsonl`.
   Pass: no failure lines; every tap a11y type 9 (button); the pressed-look taps show a look before the new drawing.
2. **The whole unit suite**, green: `tools/xc_run.sh T-11288 --local -- -project PyWidget.xcodeproj -scheme PyWidget -only-testing:PyWidgetTests test`
   from a clean committed tree (the runner refuses uncommitted changes).
3. L2b row (before = plain Button taps, after = pressed-look taps, figures from that run's log only), review by
   someone other than Idris, and a phone check of the look (the Simulator is not the phone).

## Open questions for the next session

- A `perform()` that throws, or a tap after which iOS draws nothing new: does the pressed look stay up until the next
  drawing? Not measured.
- The counter and toggle rules widgets showed no look in the probe; whether the Toggle drawing gives one there is what
  run 1 answers.

## What happened to the runs on 12-21

- **UI run (Mac mini Simulator, iPhone 17e, iOS 27.0):** started 7:29 AM ET, waited at place 2 in the Simulator queue
  behind T-10618's lane build (a2 worktree, xcodebuild from 7:31 AM), exit 75 at 8:29 AM after 3,616 s
  (`xc.sh: XC_LOCAL=here not taken ... it waited 3616 s`). No build, no tap, no figure. When it gave up, a new a2 build
  had started (8:28 AM), 3 tickets were queued and the Mac mini was 3% idle, so a second try could not finish by 9:24.
- **Unit suite, first try (8:14 AM):** exit 66, `'PyWidget.xcodeproj' does not exist`: the clean copy lacked the ignored
  `pywidget/ios/Vendor/` files, so xcodegen made no project. Not a test result. Fixed by copying Vendor/ in (36 MB,
  `rsync` from personal/b) and generating. **Second try (8:26 AM):** waited behind a merge's host tests; stopped by me at
  8:30 AM when the UI run's 75 decided the revert. No test ran, so no result either way.
- **Lesson for the copy:** a `git worktree add` copy needs the ignored `pywidget/ios/Vendor/` copied in before xcodegen.
- Nothing in this work was tested on any device or Simulator. The probe figures cited above are badbb17780's, not
  this build's.

## The 12-21 afternoon run (evidence: ops/evidence/T-11288/ui-run-1221/)

- Command as in step 1 above (`--here`, iPhone 17e FCC3968B, gate condition, flag flipped in the tree only). Queued
  12:04 PM; waited 1,156 s for a merge's host tests, then the CPU gate; xcodebuild from 12:31 PM (log
  `ops/runs/xcodebuild-20261221-123127.log`, ignored, not committed); test from 12:39:16 PM.
- **Iteration 1, 12:39 PM to 1:05 PM, failed (1,602 s):** `WidgetKitCheckTests.swift:3763`, no `stage_counter_pwwapyfx` row
  in the widget's choices after 19 s (0 listed, 12 cells drawn, 4 swipes). A placement failure: the counter was never
  placed, so neither counter nor toggle was tapped, and the counter/toggle question (open question 2) is still open.
  Not a fault shown in this change's code, and not ruled out as one either.
- **What it did tap:** dice, dot, tic-tac-toe, both looks, 4 taps each (24). Every target was accessibility type 9
  (button), value empty; every drawing reported the look asked for (`draw: pressed look` / `plain button`).
- **The figures do not separate the looks.** No "Synthesize event" line matched, so times run from the `tap()` call
  (which itself takes 0.5 to 0.6 s). First visible change, both looks, 707 to 761 ms (dot plain warm 1,149 to 1,153).
  `press_look.py`'s "look before the new drawing" counts plain Button taps as often as pressed-look ones (dice: plain
  4 of 4, pressed 3 of 4; all three widgets: plain 8 of 12, pressed 8 of 12). So either a plain widget Button already gets
  iOS's own touch highlight on the Simulator, or the first shot comes too late to tell them apart. **This run is no
  evidence that the Toggle drawing shows anything sooner than a plain Button.** The size of the control's change does
  not separate them either (`control-diff-by-look.txt`): at its first shot, pressed-look taps 0.14 to 16.1, plain taps
  0.04 to 107.8 (dice: pressed 0.14 to 8.07, plain 1.29 to 7.66). The 0.6 opacity is not seen as a bigger change.
  Unresolved which it is: a plain widget Button's own highlight on the Simulator, or both looks sitting on the first
  shot after `tap()` returns (the measuring floor). Next, before another run: a still at each look's first shot (TAP_
  STAGES_TRAIL keeps diffs only, no images), then the premise with Ines if the plain Button already highlights.
- Iteration 2 (retry) began 1:05:58 PM; I stopped it at 1:32 PM (TaskStop) once the code was reverted, so the Mac mini went
  back to the queued runs. It had tapped the same 24 (iter2-*; timed from the touch this time): first change 601 to
  654 ms in both looks (dot plain warm 1,305 to 1,307), the same pattern; every target type 9. It was stopped before
  its counter placement ended, so whether :3763 recurs is not known.

## The 12-21 evening try (evidence: ops/evidence/T-11288/ui-run-1221-evening/)

- Aim: the "still at each look's first shot" step above, before another full run. Working tree only: `git cherry-pick -n
  d193f0e5aa e32cc94145`, `tapStagesArmedOnRunner` true, and `stills-diagnostic.patch` (applies over e32cc94145's
  TapStagesTests.swift): per tap, PNGs of the rest picture, shots 1 to 3 after `tap()` returns, the first changed shot and
  the trail's last, named by ms from the `tap()` call, written to the scratch folder or, if the runner cannot write
  there, the App Group's `Library/Caches/t11288-stills`. Dice only (`--env TEST_RUNNER_TAP_STAGES_WIDGETS=dice`).
  **The patch was never compiled** (`String(format: "%04d", Int)` may want `%04ld`).
- Queued 4:56 PM (`--here`, iPhone 17e FCC3968B). Waited behind an app merge's host tests (430 s, then 340 s more), the
  CPU gate (0 to 11% idle, load 20 to 33), another xcodebuild test run, a second merge's host tests (1,118 s) and
  another xcodebuild (483 s), then the disk gate: 8.9 GB free, under 10 GB, unchanged by `disk_keeper.py clean`.
  `exit 75` at 6:04 PM. No xcodebuild log was written (newest in ops/runs is still 12:31 PM's).
- Not requeued: the disk is under the line until someone frees space (the Mac's own disk, not the SSD), and a new
  queue wait of up to 3,600 s would run past 6:39 PM.
- Placement failure at :3763 (afternoon run): the diff touches only drawing (TreeActionButton, the extension's intent
  view, the whole-widget Button), not WidgetChoices or the options list. The same kind of failure ("no [\"Dice and
  coin\"] row in the widget's choices after 108 s", 40 swipes) hit the 12-21 probe (badbb17780, test-lines.txt), which
  carried no part of this change, only TapStagesTests and tap_stages.sh. So it happens without this change; for this
  run's counter id it is still not ruled out, only without a path from the diff.
- Next: free disk on the Mac mini (above 10 GB), then the same command with the patch; read the stills crop by crop
  (dice: part = control frame, so only the pictures can separate the looks), check each still's ms against the tap's
  `ext: timeline drawn` and first `draw:` lines; a plain-look shot1 with the old pips dimmed takes the premise to Ines.
{% endraw %}

</div>
