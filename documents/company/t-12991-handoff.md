---
layout: "default"
title: "T-12991 hand-off: one redraw for a pass over the placed widgets, none when nothing changed"
section: "documents"
description: "tools/xc_run.sh T-12991 --here --out &quot;/Volumes/SANDISK SSD/company-scratch/T-12991-idris/run19.log&quot; -- -scheme PyWidget -destination &#x27;platform=iOS Simulator,name=iPhone 17e&#x27; -only-testing:PyWidgetTests/BridgeTests\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12991-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12991-handoff.md</code></span></div><h1>T-12991 hand-off: one redraw for a pass over the placed widgets, none when nothing changed</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Written by Idris on 25 December 2026, brought up to date about 10:40 AM ET. The code is done, compiles, and Pernille has
passed it by reading. **No Xcode test has run on it.**

## Where it stands

- Branch `personal/a2`. Two commits of code: 3215919d60 (the change) and fcd704fb6e (the mends after Pernille's first
  reading). What iOS is asked for, and when, is in `documents/app/timed-screens.md`, "When PyWidget asks iOS to draw the
  widgets again".
- Checked at fcd704fb6e: the app's module, the two changed app files and the two changed test files compile with 0 errors;
  the 261 host tests in `pywidget/tests/app_sources` pass; a small Mac program made of the app's own text passes 43 checks,
  with stand-ins for Python, the widget and iOS. None of these is a test of the app.
- Pernille read fcd704fb6e and passed it by reading, at cbdfb6e671. Of her five points, 1, 2, 3 and 5 are fixed in the code.
  Point 4 (one note for each saved picture, not one for each size) is not mended, only written on the page.
- She found three sentences on the page that the code doesn't bear out. They are corrected in the commit that brings this
  file up to date; the code is unchanged. She has not read the new sentences.

## The queue

- Asked again from 6:06 AM ET. The MacBook took the job at 8:03 AM (J-20261225-0803-land-chk-a5ab71-8-57cb6b) and never
  started it. The tool dropped it at 9:44 AM as overdue: 100 minutes, 47 allowed. That is not a test result.
- The run then moved to the Mac mini's Simulator queue at about 9:44 AM. It reached first place, but the Mac mini had no
  spare processor time (load about 50), so it never started. The session stopped it at 10:39 AM, because a run could no longer
  end before the session's own limit at 11:05 AM. Nothing of this task is waiting in any queue now.

## Owed, in this order

1. The run. Exit 75 for a full queue: the same command again, with a new log name, from the root of
   `[local folder]` or any copy that holds both commits of code:

       tools/xc_run.sh T-12991 --here --out "/Volumes/SANDISK SSD/company-scratch/T-12991-idris/run19.log" -- -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -only-testing:PyWidgetTests/BridgeTests -only-testing:PyWidgetTests/WidgetWriterPassTests -only-testing:PyWidgetTests/ConsoleRunLogTests -only-testing:PyWidgetTests/TapReloadOnlyTappedTests -only-testing:PyWidgetTests/BackgroundBatchTests -only-testing:PyWidgetTests/LauncherRedrawJoinTests -only-testing:PyWidgetTests/LocationWidgetsTests -only-testing:PyWidgetTests/ExtensionLaneTests -only-testing:PyWidgetTests/ExtensionBridgeTests -only-testing:PyWidgetTests/DiceTapFreshInstallTests -only-testing:PyWidgetTests/SaveHoldTests test

   `BridgeTests` holds most of `WidgetWriterTests.swift`, the new tests too: their names have "Pass", "RefreshWidgetsAction",
   "ATapASaveASetting", "PictureNotes" or "OwnStamps" in them. Look in the log that they ran.
2. The review record on the final commit (`tools/merge.sh review`), by Pernille.
3. The finishing commit (`Plain:`, `Evidence:`, `ws:`), then the merge.
4. Not measured: the widget's memory on the iPhone while it adds up the notes on a saved picture.

## Low, not done

- No test holds the place where each widget extension hands the notes on: `notes: notes` in
  `pywidget/ios/Widget/PyWidget.swift` line 145 and `pywidget/ios/WidgetLocation/LocationWidget.swift` line 36.
- The comment at `pywidget/ios/App/Bridge/WidgetWriter.swift` line 386 covers only a joined pass that found nothing changed.
  When that pass did change something, iOS is asked twice; the page says so.

This is not proven to be the blink Evan sees. The film that would show it is a step of T-7015.
{% endraw %}

</div>
