---
layout: "default"
title: "T-7563 handoff"
section: "documents"
description: "Scratch copy: /Volumes/SANDISK SSD/company-scratch/T-7563-idris/wt (on 12b68868ee)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7563-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7563-handoff.md</code></span></div><h1>T-7563 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Scratch copy: `/Volumes/SANDISK SSD/company-scratch/T-7563-idris/wt` (on 12b68868ee).

## Done
- Commit 2b62b16eed: the guide's not-measured line now reads "...If you’ve changed Display Zoom, change it back in
  Settings, under Display & Brightness." (no Display Zoom choice named). The docs page
  `documents/app/home-screen-layouts.md` carries the same words. New unit test
  `HomeScreenGuideTests.testTheNotMeasuredLineNamesNoDisplayZoomChoice`.
  HomeScreenGuideTests + HomeScreenRowShelfTests: 33 run, 0 failed, on the runner (J-20261206-1722-land-chk-a5ab71-1-12be29).

## Open
- `pywidget/ios/UITests/HomeScreenGuideLookUITests.swift` (uncommitted, has never run): it walks the Projects row
  (before and with a layout), the Gallery's Layouts <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> (Get, got line) and the guide sheet, light and dark, at the
  default size and Accessibility XL. It keeps each frame as a keepAlways attachment `t7563-<face>-<size>-<look>` plus a
  VoiceOver text per run, checks the Get, row and guide-page labels, and ends with Start again. One more test checks that
  Settings has Display & Brightness. Do not commit it before it has run green.
- Run (needs a Simulator, so --here; after `xcodegen generate` in pywidget/ios):
  `tools/xc_run.sh T-7563 --here --out /tmp/T-7563-ui.log -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' -resultBundlePath /tmp/T-7563-ui.xcresult -only-testing:PyWidgetUITests/HomeScreenGuideLookUITests test`
  then `xcrun xcresulttool export attachments --path /tmp/T-7563-ui.xcresult --output-path pywidget/docs/evidence/T-7563/`.
  From 5:21 PM to 6:26 PM, 23 tries all got exit 75: first the CPU was 0% idle, then the 45-minute boot gate, then another test run.
- After green: look at the frames yourself (light/dark, AX XL clipping), commit the UI test and frames, then review
  (Pernille) and land:xc. The diagram on the docs page doesn't show the line, so it needs no redraw.

## 2026-12-07 5:49 PM (Idris, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b3)
- Latest work tree (look UI test + Swift edits, never compiled green) is stash 5510b8e4cf, "T-7563 item 2 Idris 12-07 17:49"; it supersedes the 2:45 PM and v2 stashes. Apply it by SHA, never pop.
- The 5:28 PM look-test run passed the gates but was cut off by the worker's own 600 s foreground limit before any test finished: run it in the background with a long timeout and wait for it.
- That run left PyWidget open in the iPhone 17e Simulator, so later runs exit 75 "Simulator in use" until someone closes the app there.
- HomeScreenGuideTests / HomeScreenRowShelfTests and the whole unit target have not run on these edits (exit 75 four times, runner slots full).
{% endraw %}

</div>
