---
layout: "default"
title: "T-9181 handoff"
section: "documents"
description: "Show the message box when an AI chat resumes (an Investor #503 c7701575516)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9181-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-9181-handoff.md</code></span></div><h1>T-9181 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Show the message box when an AI chat resumes (an Investor #503 c7701575516).

The fix is on main (2ba9643355). No app file and no test file is left to change: T-12692 brought the test's half to main
(the whole screen in pictures with the iPhone on its side), and its made-up key is in the app's memory only, so nothing
of `T-9181-nokey.patch` or `T-9181-finish.patch` is needed. That patch passed 10 of 10 on the iPhone 17e Simulator from
11:25 AM to 11:42 AM ET 12-24, on the code before T-12692. The ten tests as main has them now have not run there.

Asked for twice on 12-24 and never started: 9:02 to 10:02 PM ET (exit 75 after its hour in the queue), and 10:03 AM to
10:36 PM ET, stopped by me while it stood first, as it could no longer finish in time. Both were held by the Mac mini's
load (45 to 67; the gate wants it under 40, and the CPU 40% idle). At 10:37 PM ET the load was 84. Ask when the Mac is quieter (check `uptime` first).
The MacBook runner has no iPhone 17e (T-11916), so a run there does not settle this.

Asked for twice more on Friday 12-25, and no test ran:
- 10:31 AM to 11:31 AM ET: fifth in the queue, first from about 11:18 AM, then exit 75 after its hour ("the Mac mini's CPU is
  0% idle, under 40%", load 104.6). The load was 34 to 110 while it stood first, and each time the gate looked the load
  or the CPU was over its line.
- 11:31 AM to 12:05 PM ET: second in the queue throughout, stopped by me at the latest start its packet allowed. The
  load was 44 to 81.

Checked on 12-25 without a run: `edit_with_ai_svg.py` writes the diagram as it stands, and what it says of a resumed chat
agrees with the app's code; `tests/site_documents_test.py` 105 pass, 0 fail, the page unchanged.
`noexif.py` is still in /Volumes/SANDISK SSD/company-scratch/T-9181-idris; ten4 to ten6.log there are asks that never
started, so use the name ten7 for the next.

## Left

1. `xcodegen generate` in pywidget/ios, then from the worktree's root all ten:
   `tools/xc_run.sh T-9181 --here --by Idris --out <scratch>/ten7.log -- -project PyWidget.xcodeproj -scheme PyWidget
   -destination "platform=iOS Simulator,id=FCC3968B-7D31-43EB-9C8B-98696CD4957F"
   -only-testing:PyWidgetUITests/AIEditResumeUITests -resultBundlePath <scratch>/ten7.xcresult test`
   (about 19 minutes once it starts, plus the build).
2. `python3 tools/xcresult_shots.py <bundle> <folder> --match t9181 --max 1300`. Look at 10-canvas-on-its-side,
   11-page-on-its-side, 12-script-on-its-side and the two 13-no-key ones. A picture on its side carries its turn only as
   a tag: turn the pixels (`sips -r 270`) and drop the tag (`noexif.py` in the scratch folder). Save the good ones in
   documents/app/edit-with-ai-seen/.
3. documents/app/edit-with-ai.md, Tests: add this run, link the pictures, take out what "Still missing" no longer lacks.
   (The page's wrong words on the no-key patch are already put right.) Then `python3 -I tests/site_documents_test.py`.
4. The finishing commit (Plain, Evidence, ws), which removes this note and `ops/plans/T-9181-nokey.patch`, then another
   worker's review.

Seen on the way, not this task's: over a Page or a script, the Builder's title pill shows no name (BuilderPartsTitle in
BuilderParts.swift). Typing with the iPhone on its side and the four other gaps edit-with-ai.md names are T-12139's.
{% endraw %}

</div>
