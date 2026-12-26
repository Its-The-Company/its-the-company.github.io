---
layout: "default"
title: "T-12991 hand-off: one redraw for a pass over the placed widgets, none when nothing changed"
section: "documents"
description: "tools/xc_run.sh T-12991 --local --by Idris --out &quot;/Volumes/SANDISK SSD/company-scratch/T-12991-idris/run34.log&quot; -- -scheme PyWidget -destination &#x27;platform=iOS Simulator,name=iPhone 17e&#x27;\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12991-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12991-handoff.md</code></span></div><h1>T-12991 hand-off: one redraw for a pass over the placed widgets, none when nothing changed</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Written by Idris on 25 December 2026, brought up to date about 9:40 PM ET. The code is done, is passed by Pernille by
reading, and is on main. **The one Xcode run ended red on a test of another task**, since mended on main; every test of
this task passed in it. The run has not been repeated with the mend, so there is no green run yet.

## Where it stands

- On main: the change (8ecff62234), the mends (1a5e14a098), the corrected page (796804717c) and Pernille's review record
  (b72a1fbb69). What iOS is asked for, and when, is in `documents/app/timed-screens.md`, "When PyWidget asks iOS to draw
  the widgets again".
- On `personal/a4`, on a main that has the mend 53f1e0bf5d:
  - 958329f4e2, a host test that each widget extension hands the note on;
  - 81e614ef87, a corrected comment in `WidgetWriter.swift` at `refreshIntent` (words only). Pernille read this head and
    passed the code;
  - 4f9bdddc6e, a host test of the one step both extensions go through (her Low). `notes: false` planted there in a scratch
    copy turns it red. Unread by anyone else;
  - the commit of this file, which also mends the page where it still called T-12992 a step to come (her must-mend).
    Unread by anyone else.
- Host tests: all 262 in `pywidget/tests/app_sources` passed at 81e614ef87. After 4f9bdddc6e only its own file was run
  again: 18 passed.

## The Xcode run

- J-20261225-2002-land-chk-a5ab71-4-306ca6 on the MacBook, 8:06 to 8:19 PM ET, the eleven classes, before the branch was
  brought up to main: exit 65, 552 tests executed, 2 skipped, 1 failing.
- Passed, seen by name in the log: the ten new tests in `BridgeTests` and the new one in `TapReloadOnlyTappedTests`. Among
  them the board line's own cases: `testAPassOverFourPlacedWidgetsAsksOnceAndOnlyWhenOneChanged` and
  `testAPassStillAsksForARunOutTimelineAndAMovedNextRunTime`.
- Red, on both of its tries: `ExtensionLaneTests/testARecordOnlyRunThatFitsAndIsKilledSaysFitsOnItsKilledRow`, line 1695.
  It expected one lost run to move a widget into the app. Since T-13128 it takes two. Pernille mended the test in
  53f1e0bf5d. That cause is from reading the two changes; the mended test has not been run by this task.
- That is still the only Xcode result of this task.
- 8:22 to 9:38 PM ET, on the new base: asked six times, and no test ran. All six waited in the MacBook runner's queue for
  pre-merge checks, one of them straight away and five after the Mac mini refused them (no spare processor time, or
  another test run going). Runs ahead of us: run28 15, run29 17, run30 17, run31 18 down to 14, run32 14 down to 11,
  run33 12 down to 10. Four were stopped by us and two ended by themselves with exit 75. Nothing of this task waits in a
  queue now.

## Owed, in this order

0. **First, look before asking for a run.** Did the merge of this branch, or main's own full run after 53f1e0bf5d, run the
   eleven classes? Read the result there. If they are green on code that holds this change, that is the evidence the
   finishing commit needs, and step 1 falls away. Look by name for `ExtensionLaneTests` and its test above.
1. If not: the run, on this branch. The three classes that are still open:

       tools/xc_run.sh T-12991 --local --by Idris --out "/Volumes/SANDISK SSD/company-scratch/T-12991-idris/run34.log" -- -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -only-testing:PyWidgetTests/BridgeTests -only-testing:PyWidgetTests/ExtensionLaneTests -only-testing:PyWidgetTests/TapReloadOnlyTappedTests test

   The other eight of the eleven had no failing test in the run above, on the older base: WidgetWriterPassTests,
   ConsoleRunLogTests, BackgroundBatchTests, LauncherRedrawJoinTests, LocationWidgetsTests, ExtensionBridgeTests,
   DiceTapFreshInstallTests, SaveHoldTests. Exit 75 is a full queue: the same command from this copy within the hour keeps
   the place. Look for a newer main first.
2. The finishing commit (`Plain:`, `Evidence:`, `ws:`), which removes this file. Evidence says which classes ran on which
   base, and names the first run's red and its cause.
3. A reader's record on that commit (`tools/merge.sh review`), then the merge.
4. Not measured: the widget's memory on the iPhone while it adds up the notes on a saved picture.

This is not proven to be the blink Evan sees. The film that would show it is a step of T-7015.
{% endraw %}

</div>
