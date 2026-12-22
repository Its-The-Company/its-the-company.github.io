---
layout: "default"
title: "T-10819 handoff"
section: "documents"
description: "Flake: ProPaywallUITests/testRestoreAndLegalLinksReachableAtLargeAndAX5 failed its first try and passed its second."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-10819-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-10819-handoff.md</code></span></div><h1>T-10819 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Flake: `ProPaywallUITests/testRestoreAndLegalLinksReachableAtLargeAndAX5` failed its first try and passed its second.

## Done

- The fix is on main as d575eb02f3 (landed 5:32 PM 12-21); it changes only the test. At AX5 in portrait it taps Restore
  only once Restore's frame has stopped moving, lies in the window and ends above the pinned bar.
- documents/app/pro-screen.md, "Restore under the pinned buy bar", with the code-drawn pro-restore-foot.svg: the cause,
  read from 6 of the 8 first-try logs (4 swipes, then a tap that did nothing, in all 6). The other 2 have no logs, so
  their cause is unknown. Swipe counts and times were checked again against the logs on 12-21 at 23:20: the archived
  draft (refs/archive/<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/b/20261221-200724-16460) gave the second tries' swipes as 7, 7, 8, 7, which counted the
  swipe to Terms; the loop's own are 6, 6, 7, 7. Nothing else in that draft is needed.
- One class run with the fix, on the MacBook: J-20261221-1358-land-chk-a5ab71-3-56776c, "9 executed, 1 skipped,
  0 failures", no second try. It is not one of the two whole runs.

## Still owed

1. Two whole `-only-testing:PyWidgetUITests` runs, each with no second try for this test. None exists yet: up to 11:11 PM
   on 12-21 no MacBook job made after d575eb02f3 ran ProPaywallUITests (the evening's daily UI parts name other
   classes).
   - Asked at 11:13 PM with `tools/xc_run.sh T-10819 -- -scheme PyWidget test -only-testing:PyWidgetUITests`: exit 75,
     "queued (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>)", ops/lane-outbox/b2-1797912746476252000-14997.json. When personal/b2 lands, main makes it a
     full-suite MacBook job (unit and UI targets). Find it with `python3 tools/jobs.py list` and read its result for
     "second try passed: ProPaywallUITests/testRestoreAndLegalLinksReachableAtLargeAndAX5" (there must be none) and its
     log for the test's own "passed" line.
   - That job may not finish: its limit is 5,400 s, and tools/xc_route.py (T-5920) records full suites stopped at that
     limit on 11-25 and 11-26. A stopped run is evidence only if its log shows this test ran, and it is not a whole run.
   - The second run: ask the same way once the first job has run and main has moved on. A branch queues one covering
     run at a time, and a job on main covers any ask at its own commit.
   - `tools/jobs.py create --only-testing PyWidgetUITests` is refused (the runner takes PyWidgetUITests/Class, never the
     whole UI target). Don't list every class to get past it.
2. Review of the docs text by someone other than Idris, land:xc, done-note. The last commit removes this note (git rm).
{% endraw %}

</div>
