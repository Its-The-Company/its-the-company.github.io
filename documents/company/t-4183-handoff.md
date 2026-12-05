---
layout: "default"
title: "T-4183 handoff"
section: "documents"
description: "The 11-17 note is replaced; its steps (T-0193, T-0811, T-2723, T-4139) are closed."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4183-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 44 · Fri Dec 4</span><span><code>ops/plans/T-4183-handoff.md</code></span></div><h1>T-4183 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The 11-17 note is replaced; its steps (T-0193, T-0811, T-2723, T-4139) are closed.

## On this branch (not on main yet)
- ebe2b8760d ops <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-outbox note (T-7073, Evan's tap-speed request)
- fff33f75b0 T-6755 (empty commit; runner evidence in its body)
Not on this branch: T-6822's partial (82cbc3f3f6) and T-6824 (2f0debd7f3). They were picked, then dropped by the
lane-b Operator on 12-04. Evan's 12-03 7:46 PM words (#325 c7397144921) take setup options off the project page and
open a widget straight into the Builder's Setup tab (T-7105). The 10:4x PM note on T-6822 says not to restore these
commits onto a lane, and the "lane b2 lands what it has already built" line is a board note, not Evan's words.
Both commits stay at <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/b2/20261203-221910-62051 for T-7105 to reuse or close.

## T-7002 (12-04, 4a3e3ffcb7): committed, waiting for Pernille's review
- A Page link that arrives while a widget's screen is open now shows the Page over that screen; Back returns to it.
- The review's one-line fix (clear openWidget in takePageFocus) is in but was not enough: red J-20261204-0330-land-chk-a5ab71-1-568d5d.
  WidgetScreen now takes the link itself (as CopySettingsPage does). Red without any fix: J-20261204-0314-land-chk-a5ab71-6-1568fd.
- Green: new test J-20261204-0414-land-chk-a5ab71-1-39bc9d; plan's UI classes 35/0 J-20261204-0423-land-chk-a5ab71-2-38ed36;
  host 6006/0. Whole unit target (this Mac, 4:23 AM): 3613 executed, 1 failure, ProStoreTests/testClearRightAfterAnOutsidePurchaseLeavesNothing
  (StoreKit session timeout; not touched here; passed at 3612/0 in J-20261204-0233-land-chk-a5ab71-6-456c8b). Rerun it before the land.
- That local run rewrote the snapshot PNGs under ops/site-checks and pywidget/app-guide-shots; they were restored, not committed.
- check: MERGE POINT yes (T-5011 b6a04dbca3 and T-7002 on the branch). Left: Pernille's review, one iPhone run, the merge.

## Steps left in the packet, and why none was built on 12-04
- T-4468: only a person's iPhone check is left (card ops/requests/t4468-premade-pages-phone-card.md, needs T-5050).
- T-6820: withdrawn by Evan's pick A on 12-02 5:01 PM (#325 c7360113379): every project opens on its project
  page. Its board line is still open and should be withdrawn (not ticked by a session).
- T-6822 (rest) and T-6823: wait for T-7105 (Builder Setup tab, open; a T-7105 run was going in Pernille's scratch copy at 1:30 AM 12-04), which decides where
  the setup rows live. Then rewrite or close both lines.
- T-6826: not built. Spike T-6825 said no, so Edit Widget is out of 1.0 (Operator note 12-02 7:16 PM).
  The line is still open and should be closed.
- T-5708 (Maren), T-5011 (Pernille): not mine.

## 12-04 ~7 AM session (Idris, personal/b = main c04956f446 + one commit)
- Main now has T-7002 (852d904f9b) and T-5011's Swift test (241614ec2a, not built on the runner); T-5050 is ticked.
- Committed: 97bc91404d T-6971 (Maren, partial: L1 spec.md 9.6, L2 copy-card-pending.md; docs only). Left in T-6971: L3 (pin all six add.*
  steps in GalleryFaceTests; patch at /Volumes/SANDISK SSD/company-scratch/T-4183-maren/T-6971-L3.patch, never run) and L4 (shots, needs Simulator).
- Runner gated all session: tools/xc_run.sh build-for-testing exited 75 five times ("2-3 pre-merge checks already have a job"). Nothing untested was committed.
- T-5011 (Pernille): only the runner run of PremadeSettingsTests (testTheRealSyncFailsOnAClosedDescriptor) is left, then s2.3.1's "Swift half pending" line.
- T-5708 (Maren): checked 12-03, corrections in; waits on the Investors' approve (ops/requests/t5708-add-steps-card.md, drafted, not posted). No commit.
- T-4468: only a person's iPhone check. T-6820 withdrawn (pick A); T-6822/6823/6824 wait for or fold into T-7105 (open); T-6826..6830 out of 1.0. No commits.
- No app code changed this session; no whole-unit run needed.

## 12-04 ~7:10 AM session (Idris, personal/b at 9fac690a)
- xcodegen + tools/xc_run.sh build-for-testing: exit 75 three times (3 jobs ahead), then ran as
  J-20261204-0649-land-chk-a5ab71-4-096fad at 9fac690a. The runner ran the whole unit target: 3612 executed, 2 skipped
  (GalleryModesSnapshotTests, as before), 0 failures. In it: GalleryFaceTests passed, and
  PremadeSettingsTests/testTheRealSyncFailsOnAClosedDescriptor passed (T-5011's last runner run).
- Board at 7 AM: T-7105 still open; T-4468, T-6820, T-6822, T-6823, T-6824, T-6826, T-6831, T-6808 still open lines.
  None of mine buildable, so no step commits. Not built by me: T-6971 L3 (Maren's), T-5011 (Pernille's), T-5708 (Maren's).
- T-6971 L3 patch still applies cleanly to 9fac690a (git apply --check).

## 12-04 ~8:30 AM session (Idris, personal/b = main 31a82f3c61)
- Board at 8:20 AM: T-4468, T-5708, T-6820, T-6822, T-6823, T-6824, T-6826, T-6827 and T-7105 all still open lines.
- T-7105's code is on main (3ee7bd5385, review record c49c8b7f10); its line stays open for screenshots and the ADR-008 paragraph.
  It retires WidgetScreen.swift and puts the settings fields (T-6822), When tapped and Buttons (T-6823) and the
  in-place Edit tab (T-6824) in the Builder's Setup/Edit tabs. Those three lines name the retired file and wait on a
  rewrite or close by the coordinator; board notes queued (ops/lane-outbox) say what main covers and the tests still missing
  (T-6822: PremadeSettingsTests edit-in-Setup read by next run; T-6823: WidgetActionSettingTests driven from Setup).
- T-4468: a person's iPhone check. T-5708 (Maren): Investors' approve. T-6820: withdrawn by pick A. T-6826, T-6827: out of 1.0.
- Nothing built, no build run, no app code changed.

## Next session
- Maren (T-6971 L3): git apply "/Volumes/SANDISK SSD/company-scratch/T-4183-maren/T-6971-L3.patch", then
  tools/xc_run.sh T-4183 --local -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e'
  ENABLE_DEBUG_DYLIB=NO -only-testing:PyWidgetTests/GalleryFaceTests test (red first: revert one string). L4 shots need a Simulator.
  12-04 7:15-7:55 AM (Operator): never ran; xc_run.sh exited 75 on every try for 40 min ("2 pre-merge checks of this clone
  already have a job on the MacBook runner; nothing queued", T-7194). Patch unchanged in scratch; tree left clean.
- Pernille (T-5011): done 12-04 7:11 AM, 4f4d195e9e (docs line; host suite 6006/0). Lands with this branch.
- Maren (T-5708): waits on the Investors' approve (ops/requests/t5708-add-steps-card.md).
- Idris: open T-7105 work only after it lands, or after a person's iPhone check on T-4468.

## 12-04 Maren (T-6971 L3, partial)
Pinned all six add.* steps in GalleryFaceTests (strings checked against Localizable.xcstrings). Red first (one string changed: 1 failing test), then green: GalleryFaceTests 16/0, whole PyWidgetTests unit target exit 0, host suites 6060/0. L4 (Simulator shots) not done; T-6971 stays open for it.

## 12-04 ~2:20 PM session (Idris, personal/b3 = main 5a83453531 + T-6971 L3 9829e7d153 + its review record 1b49d0e482)
- Board re-read at 2:15 PM: every step line in the packet unchanged since 8:30 AM, and no new board notes on any of them.
- T-4468: a person's iPhone check. T-5708 (Maren): the Investors' approve. T-6820: withdrawn (pick A, note 12-02 5:02 PM).
- T-6822, T-6823, T-6824: my 8:30 AM notes are on their lines (T-7105 on main covers them; WidgetScreen.swift retired); still wait on a rewrite or close.
- T-6826..T-6830: out of 1.0 (spike T-6825; T-6829 dropped by the 2:14 PM <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>). Notes on each.
- T-6831 and T-6808 have no board notes. T-6831 needs T-6830 (out of 1.0) and its "As built" page would describe the three-part screen that T-7105 replaced; T-6808 is the parent of the withdrawn and out-of-1.0 steps. Both need the coordinator to rewrite or close; I wrote no note (none was owed).
- Nothing built, no xcodegen or Xcode run, no app code changed. T-6971 L3 lands with this branch after Pernille's review record.
{% endraw %}

</div>
