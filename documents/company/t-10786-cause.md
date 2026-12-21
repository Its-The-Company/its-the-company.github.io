---
layout: "default"
title: "T-10786: why the site did not show the process tasks as worked on"
section: "documents"
description: "For Jeremy, on #503 (your question at 12:14 PM ET on Dec 20: &quot;these active process tasks aren&#x27;t being updated on the site. Are they being worked on?&quot;). Yes, they were being worked on. The site was not showing it, for\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-10786-cause.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-10786-cause.md</code></span></div><h1>T-10786: why the site did not show the process tasks as worked on</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For Jeremy, on #503 (your question at 12:14 PM ET on Dec 20: "these active process tasks aren't being updated on the
site. Are they being worked on?"). Yes, they were being worked on. The site was not showing it, for three reasons.

1. **Home's "Not the app" list read only the board.** Process and tools lines are listed under "Not the app" on Home.
   That list read the board and the start order, never the session records. So a line a session was building
   (T-10794, T-10773, T-10725, T-10755 that afternoon) said READY or NOT READY. Idris fixed this at 3:26 and 3:29 PM ET.
   His change merged at 3:55 PM ET. Each row now says who is working on it and at what stage, how many of its commits
   are not on main yet, and when a change for it merged today.

2. **A process line that edits the app's folder was labelled PAUSED.** A line whose Targets name the app's folder
   (pywidget/) is drawn on the app's graph instead. After your 10:23 AM pause, that graph's PAUSED label asked the
   same rule that decides what new work is handed out. That rule holds any line naming the app's folder, so T-10776
   (the widgets-suite split from the sweep) read "PAUSED · BUILDING" while Odalys built it and Pernille reviewed it.
   Now a line of a kind the pause lets through (process, tools, ops, measure, plan) is never labelled PAUSED. App
   lines ([ios], [build], [fix] ...) still are. Which new work is handed out is unchanged.

3. **A finished line waiting for its merge turn said "NO WAIT NAMED".** At 7:45 PM ET T-10776 was reviewed and waiting
   only for the app's merge turn. Its card said "HELD · MAIN · NO WAIT NAMED". It now says "HELD · MAIN · WAITS TO
   MERGE · 2 COMMITS NOT ON MAIN YET".

What the records said at about 8:05 PM ET (main's session record, the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span>' claims, today's merges), and what Home
now draws from them:

- T-10773 (Stop and start sessions from Chat): BUILDING · Main · Odalys · 3 COMMITS NOT ON MAIN YET
- T-10776 (Stop the widgets suite timing out every merge): HELD · MAIN · WAITS TO MERGE · 2 COMMITS NOT ON MAIN YET
  while main held it. A little later main's record had it merging again, and its card read WAITING TO MERGE.
- T-10759 (Show which themes are being worked on): IN HAND, HELD · A CHANGE MERGED 12:13 PM ET
- T-10758 (Find what cut output and raised usage): NOT READY · A CHANGE MERGED 11:54 AM ET
- T-10971 (Skip guard checks when their files are unchanged): READY · A CHANGE MERGED 7:51 PM ET
- T-10945, T-10895, T-10968, T-10970, T-10847: NOT READY. No session has them and nothing of theirs merged
  today, so that is true.
- T-10969: READY and up next at 8:05 PM ET. By the test build that finished at about 8:17 PM ET, Odalys had started it, and Home read
  BUILDING · Main · Odalys.
- T-10946, T-10900, T-10794, T-10725, T-10755, T-10785, T-10762: finished. Each is ticked in the board archive
  and listed among today's merges.

The published site shows fixes 2 and 3 once this change lands on main and the site is rebuilt.
{% endraw %}

</div>
