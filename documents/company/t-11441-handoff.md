---
layout: "default"
title: "T-11441 hand-off: the own-function rows of the Pattern panel (lane b2, 2026-12-25)"
section: "documents"
description: "The Draws and Function rows are built, on main, read by Pernille and approved by Maren. What was still wrong was the Builder&#x27;s Add panel at the largest text; its mend is in the commit that brings this version of the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11441-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-11441-handoff.md</code></span></div><h1>T-11441 hand-off: the own-function rows of the Pattern panel (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b2, 2026-12-25)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The Draws and Function rows are built, on main, read by Pernille and approved by Maren. What was still wrong was the
Builder's Add panel at the largest text; its mend is in the commit that brings this version of the note. One set of tests
has not run on it. Remove this note with the commit that ends the task.

## The mend of Add (12-24 and 12-25)

- iOS gave Add's popover 382 by 400 points at the largest text; the panel insisted on 420 by 640 and was cut off on its
  left, top and foot (J-20261224-0255-xc-test, two tests red). BuilderAddPopover.swift now asks for that size and takes
  what it gets.
- A row's icon ran under its name at that size: its column now grows to 40 points, and the icon stops growing with it. A
  row with no chevron keeps no gap after its name, so "Leaderboard" fits on one line on an iPhone 17e.

## What is proved

- **BuilderPatternRowsUITests, on exactly the committed Swift**: J-20261225-1230-land-chk-a5ab71-6-38faf1, 7 run, 0
  failures (its result.json names commit 922c695b, the log cc9fc055; the pywidget folder is the committed one).
- Its 16 largest-text pictures: /Volumes/SANDISK SSD/company-scratch/T-11441-idris/largest-1225. **Maren said yes** to
  them on 12-25: icons beside their names, nothing past the left edge, Leaderboard whole.
- **Pernille read the change** on 12-25 at 11:00 AM, before it was committed: ready, nothing that blocks. Two low notes: by
  her sums Leaderboard breaks on a phone 375 points wide (noted on T-13097), and a test could also check at the normal text
  size that the panel is under 340 wide and 490 high (not added).
- Follow-ups with their own tasks: T-13155 (icons about 15 points above the middle of their names), T-13097 (Harmonograph
  breaks), T-12872 (the Theme button's popover, likely the same fault), T-12859 and T-12860.

## Left

1. **The second set's answer.** BuilderAddConnectTests, BuilderReadyDataTests, BuilderValueStartTests,
   UITestLaunchScanTests, BuilderAddConnectUITests and BuilderComponentsUITests have not run on today's code. No place on
   the MacBook came for them on 12-25, so they are asked for as a job of their own, made on main when this branch lands:
   find it with `grep -l '"task": "T-11441"' ops/jobs/J-202612*-xc-test.json` and read it with `python3
   tools/xc_route.py wait <job> --max 230`. Queue no second one. If a screen test is red, look first at the drags in
   BuilderComponentsUITests.scrollIntoView (Pernille).
2. **The tick**, with Plain:, Evidence: and ws: lines, and this note's removal, once that set is green. The app change
   needs no new review: Pernille's record is in f7226d15d9.
{% endraw %}

</div>
