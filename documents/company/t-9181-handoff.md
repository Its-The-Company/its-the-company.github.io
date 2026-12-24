---
layout: "default"
title: "T-9181 handoff"
section: "documents"
description: "Show the message box when an AI chat resumes (an Investor #503 c7701575516)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9181-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/T-9181-handoff.md</code></span></div><h1>T-9181 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Show the message box when an AI chat resumes (an Investor #503 c7701575516).

The fix is on main (2ba9643355) and unchanged. It passed 10 of 10 on an iPhone 18 Pro Simulator on the MacBook
(`J-20261223-1711-land-chk-a5ab71-1-1658b2`) and 9 of 10 on the Mac mini's iPhone 17e Simulator (3:28 to 3:46 AM ET
12-24, ops/runs/xcodebuild-20261224-032740.log). Pictures from that run are looked at and linked in
documents/app/edit-with-ai.md: the box is there, whole, on each way in.

## The red: the test's fault, cause known

`testOpenSettingsIsInReachAtTheLargestText` needs no key saved and never made sure of it. The run before (stopped at
3:09 AM) saved the made-up key at 3:08 in its tenth test and was stopped before that test's teardown removes it. The
Simulator's Keychain kept it. In the red run no test saved a key, all found one, and the red test's own picture shows the
message box where Open Settings would be. In the stopped run every earlier test had removed its key, so this one passed.
The app does as it should. "Restarting after unexpected exit" is the test runner ending itself (code 75) after the
failure; no crash report.

`ops/plans/T-9181-nokey.patch` (test file only, **parsed, never compiled or run**):
- the test looks in Settings first, and removes a key only if it ends as the made-up ones do; any other key fails the test;
- pictures with the iPhone on its side take the whole screen (`app.screenshot()` cuts them before Send).

Three runs with it were asked for from 3:51 AM and stopped by me while they waited: the first two to run something better,
the last at 4:50 AM, too late to finish. None started: the Mac was too busy, or another session's run had the place.

## Left

1. `git apply ops/plans/T-9181-nokey.patch`, `xcodegen generate` in pywidget/ios, then all ten:
   `tools/xc_run.sh T-9181 --here --by Idris --out <scratch>/ten.log -- -project PyWidget.xcodeproj -scheme PyWidget
   -destination "platform=iOS Simulator,id=FCC3968B-7D31-43EB-9C8B-98696CD4957F"
   -only-testing:PyWidgetUITests/AIEditResumeUITests -resultBundlePath <scratch>/ten.xcresult test` (about 19 minutes
   once it starts). **Don't clear the Simulator first:** the left-over key is likely still there, and the log then says
   "t9181 13. at the start: a made-up key an earlier run left, now removed", which is the proof of the change.
2. The red test alone, `-test-iterations 3`: with no key left it says "no key saved".
3. `python3 tools/xcresult_shots.py <bundle> <folder> --match t9181 --max 1300`: look at 10-canvas-on-its-side,
   11-page-on-its-side, 12-script-on-its-side and the two 13-no-key ones, and link them in edit-with-ai.md, Tests.
4. That section brought up to date, a review of the test change, then the finishing commit (Plain, Evidence, ws), which
   removes this note and the patch.

If a run of these tests is stopped by hand, the made-up key stays on that Simulator for the next run.

Seen on the way, not this task's: over a Page or a script, the Builder's title pill shows no name (BuilderPartsTitle in
BuilderParts.swift). Typing with the iPhone on its side and the four other gaps edit-with-ai.md names are T-12139's.
{% endraw %}

</div>
