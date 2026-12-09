---
layout: "default"
title: "T-7775 handoff"
section: "documents"
description: "Nothing for T-7775 is committed: no change has passed the AX5 test yet. The untested diff (both target files) is saved at /Volumes/SANDISK SSD/company-scratch/T-7775-idris/T-7775-wip.patch (git apply from the root). The\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7775-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-7775-handoff.md</code></span></div><h1>T-7775 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Nothing for T-7775 is committed: no change has passed the AX5 test yet. The untested diff (both target files) is saved
at `/Volumes/SANDISK SSD/company-scratch/T-7775-idris/T-7775-wip.patch` (`git apply` from the root). The session also
left it uncommitted in the worktree, so the tick's salvage keeps a copy too.

## Why four sessions got nowhere

The 1:59 PM, 2:20 PM and 2:28 PM runs passed no `-scheme` and stopped in 2 s with exit 64 ("-scheme, -testProductsPath, or
-xctestrun is required"). Every <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> copy (d481e2dbfa and the three archived salvages) holds the same untested diff.
The form that works, from the root, one call with nothing else in it:

    tools/xc_run.sh T-7775 --here -- -scheme PyWidget -destination "platform=iOS Simulator,name=iPhone 17e" -resultBundlePath "<scratch>/ax5.xcresult" "-only-testing:PyWidgetUITests/AppPicturesUITests/testPromptsEachKindAtAX5" test

## What the patch does

- PromptDesk.swift: d481e2dbfa <span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> the whole DatePicker at `...accessibility4`, which would shrink its built-in
  "Day" label below What/Amount/Who paid. The patch splits the AX row instead: a full-size `Text(f.label)`, then the
  picker with `.labelsHidden()`, `.accessibilityLabel(f.label)`, the cap and the minWidth-0 leading frame, in a
  leading VStack. The comment is reworded plainly (L3).
- AppPicturesUITests.swift: asserts exactly one "Day" static text (L2) and that the picker's maxX is within the Day
  cell's maxX (L1), and swipes up (up to 4 times) until the Day picker is hittable.

## Runs so far

- ops/runs/xcodebuild-20261208-164637.log and -165343.log: red at AppPicturesUITests.swift:269, 0 date pickers named
  "Day" (`day.count`). This was before the swipe was added. The AX5 shots stop above the Day row, so it was not on
  screen, and T-7711's assertion only passed when it was. Check whether the split VStack pushed it below the fold, or
  whether `.labelsHidden()` changes the element's label (try `app.datePickers.firstMatch` and print its label).
- The run with the swipe never started: every `--here` try after 5:00 PM exited 75 (Simulator boot gate, then T-7231's
  xcodebuild held the Mac mini's lock for over 20 min). The PyWidgetTests unit target was not run.

## Next

1. `git apply` the patch, run the AX5 test above, and read prompt-form-ax5-light/dark.png with the Day row in view
   (scroll before the shot if needed, or take a second, lower shot).
2. Then run the whole unit target (`-only-testing:PyWidgetTests`), commit the two files with Plain/Evidence/ws, and get
   a review (`tools/merge.sh review --by <reviewer>`).

## Update 2026-12-08 evening (Idris, session 2)

- The AX5 test ran twice (ops/runs/xcodebuild-20261208-184610.log, -185455.log), red both times at the "one date picker
  named Day" assert, with the swipe in. A debug print showed why: the picker's label is "Day, Day", not "Day", because
  `.accessibilityLabel(f.label)` is added to the picker's own "Day" label. The picker sits at y 704.7, width 300.7, x 32
  (inside the screen; the Day text is at y 609). So the row is on screen after the swipe; only the name was wrong.
- Fix made after that, NOT yet run: `.accessibilityLabel(f.label)` removed from the picker in PromptDesk.swift (comment
  updated). The new diff is at `/Volumes/SANDISK SSD/company-scratch/T-7775-idris/T-7775-wip2.patch` (it replaces
  wip.patch; apply it to a clean tree). If the picker's label is then not "Day", match it by identifier
  "pwPrompt.field.day" instead.
- Four later `--here` tries exited 75: a Simulator boot by another session "3 min ago" every time, load 44/58/45.
  The unit target did not run either.

- 7:06 PM retry (ax5-7): exit 75 again, boot gate "a Simulator was booted 11 min ago" (one boot per 45 min while busy), although load was 2.6. Swift diff still untested and uncommitted.

## Update 2026-12-08 night (Idris, session 3)

- wip2.patch applied; AX5 test PASSED (1 executed, 0 failures): ops/runs/xcodebuild-20261208-194429.log. The picker's label is now
  "Day", so the one-"Day"-text and right-edge-inside-card asserts hold. The AX5 shot still stops at the "Day" label (picker below the fold).
- The unit target (`-only-testing:PyWidgetTests`) did NOT run: about 20 tries over 30 min all exited 75 (boot gate "booted 4/13 min
  ago", then another xcodebuild, pid 70216, holding the mini). Swift stays uncommitted: tested diff in scratch T-7775-wip3.patch
  (apply to a clean tree). Next: run the unit target, then commit the two files + `git rm` this note.

## Update 2026-12-08 8:50 PM (Idris, session 4)

- wip3.patch applied; AX5 test PASSED again (1 executed, 0 failures): ops/runs/xcodebuild-20261208-203554.log.
- The unit target (`-only-testing:PyWidgetTests`) did NOT run: about 15 tries over ~45 min all exited 75 (pid 70216 holding the mini, then
  boot gate "booted 8 min ago"). The Swift diff stays uncommitted in the worktree (copy: scratch T-7775-wip3.patch). Next: run the unit
  target, then commit the two Swift files plus `git rm` of this note.

## Update 2026-12-08 night (Idris, session 5)
wip3 patch (scratch T-7775-idris/T-7775-wip3.patch) passed the AX5 test a third time: ops/runs/xcodebuild-20261208-210528.log (1 executed, 0 failures). The whole PyWidgetTests unit run still never ran: 6 tries over ~50 min all exit 75 (45-min Simulator boot gate, the AX5 run's own boot held it). Nothing Swift committed; the Swift files are back to HEAD. Next: apply the patch, run the unit target first when the mini has been quiet 45 min, then commit per the task steps.

## Update 2026-12-08 late night (Idris, session 4)

- wip3.patch applied and read (comment plain, one "Day" text, picker maxX within the card). The unit run with the whole-target ask
  was narrowed by land_xc to PromptDeskTests (the class PromptDesk.swift touches) and PASSED on the MacBook runner: 49 executed,
  0 failures (ops/runs/xcodebuild-20261208-221129.log, job J-20261208-2210-land-chk-a5ab71-3-50ec5d). It is not the whole target.
- Two XC_WHOLE_TARGET=1 runs (10:15 PM and 10:36 PM) both gave exit 75: no place in the MacBook queue after 1200 s. So the whole
  PyWidgetTests target never ran; no Swift is committed. The tested diff stays at scratch T-7775-wip3.patch (git apply from the root).
- Next: apply the patch, run `XC_WHOLE_TARGET=1 tools/xc_run.sh T-7775 --here -- -scheme PyWidget -destination "platform=iOS Simulator,name=iPhone 17e" "-only-testing:PyWidgetTests" test`
  when the runner queue is short, then commit the two files by path with Plain/Evidence/ws and `git rm` this note.
{% endraw %}

</div>
