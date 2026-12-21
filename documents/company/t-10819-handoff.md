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

- Commit 6c4be3631a on personal/b2 changes only the test. At AX5 in portrait it taps Restore only once Restore's
  frame has stopped moving (two reads 0.3 s apart agree), lies in the window and ends above the pinned bar (buy top
  less 12 pt). Short held swipes get it there (`clear(_:ofBarAt:)`, `scrollClear(_:ofBarAt:)`), and a miss prints the
  frames. The commit also adds the docs section "Restore under the pinned buy bar" in documents/app/pro-screen.md and
  the code-drawn documents/app/pro-restore-foot.svg (from pro_restore_foot_svg.py).
- Cause, read from 2 first-try logs (J-20261219-1336-xc-test, J-20261220-0445-xc-test, joblogs refs): the AX5
  portrait Restore tap did nothing, and the line stayed on the ready text for 20 s. In 1336 the loop stopped after
  4 swipes and the tap came straight after. In 0445 Restore was swiped back down 1.4 s before the tap, so it may have
  been under the bar or still gliding.
- Class run on the MacBook: J-20261221-1358-land-chk-a5ab71-3-56776c, "9 executed, 1 skipped, 0 failures", no second
  try. In that run the old loop stopped after 7 swipes; the new check needed one short swipe more, and the tap worked.

## Still owed

1. Two whole `-only-testing:PyWidgetUITests` runs, each with no second try for this test. Two ways to get them:
   - On the MacBook: once this has landed, through `tools/jobs.py create --command xc-test --only-testing
     PyWidgetUITests` at the main commit. jobs.py takes main commits only.
   - On the Mac mini: a Simulator slot. At 2:35 PM the queue was waiting behind a merge's host tests at 1-4% idle CPU,
     and I stopped my run before it started.
   A whole run takes 32-43 min on the MacBook (1909 s, 2559 s).
2. Read the remaining 6 of the 8 first-try logs (run ids in ops/metrics/rerun_rate.md and log/board-archive.md). Grep
   each for `ax5: the Restore tap did nothing`, and check that it is the same place before claiming the cause for all 8.
3. Review (someone other than me), land:xc, done-note.
{% endraw %}

</div>
