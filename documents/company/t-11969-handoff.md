---
layout: "default"
title: "T-11969 hand-off: one named test left"
section: "documents"
description: "The state of every other named test is in ops/board_notes/T-11969.md (the 12-25 notes). Not met yet: PyWidgetUITests/WidgetKitCheckTests/testZDayPhasesFourViewsWithLiveTrainTimes."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11969-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-11969-handoff.md</code></span></div><h1>T-11969 hand-off: one named test left</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The state of every other named test is in ops/board_notes/T-11969.md (the 12-25 notes). Not met yet:
`PyWidgetUITests/WidgetKitCheckTests/testZDayPhasesFourViewsWithLiveTrainTimes`.

## Tried 12-25, 12:38 PM to 1:13 PM ET

- The relay started and listened on 127.0.0.1:8787 as T-4673-handoff.md says. No feed read was made: it reads only when
  asked, and nothing asked.
- The run never started: 0 tests executed. It waited 35 minutes in the Mac mini's Simulator queue (place 3, then 2) and
  was stopped for the session's reply time. The gate wants load under 40 and the CPU 40% idle; it read 0% idle each time
  I looked. T-12926's run, ahead of it, gave up at its 3,600 s limit with exit 75.
- So nothing is known about whether the test passes. By reading, its words still match pywidget/widgets/premade/day_phases.py.

## The next try

It can't go to the MacBook: the relay is on this Mac's loopback, so there it would only skip. It needs a quiet Mac mini:
look at `uptime` first, and don't spend a session's wait on it with the load over 40.

1. The certificate: `/Volumes/SANDISK SSD/company-scratch/T-11969-idris/tls1225/` is trusted on the iPhone 17e Simulator
   (FCC3968B-7D31-43EB-9C8B-98696CD4957F) and good until 12-27 12:38 PM ET. After that:
   `pywidget/ios/scripts/make_test_tls.sh <new folder>`, then
   `xcrun simctl keychain <udid> add-root-cert <folder>/ca.pem`.
2. The relay, in the background: `PW_RELAY_TEST=T-11969 python3 pywidget/relay/subway_relay.py --mta-bd --minutes 90
   --cert <folder>/leaf.pem --key <folder>/leaf.key`. The queue alone may take 60 minutes; `--minutes` goes to 120.
3. `xcodegen generate` in pywidget/ios, then the run, alone in its call:
   `tools/xc_run.sh T-11969 --here --out <log> -- -scheme PyWidget -destination 'platform=iOS Simulator,id=<udid>'
   -resultBundlePath <new path>.xcresult
   -only-testing:PyWidgetUITests/WidgetKitCheckTests/testZDayPhasesFourViewsWithLiveTrainTimes test`
4. It must say 1 executed, 0 skipped, passed. Open its t4673-*.png pictures. The B doesn't run late at night, and maybe
   not on a holiday; the test then asks for D times alone and prints which lines it asked for.
5. Stop the relay. Commit what it saved in research/inbound/mta/relay-reads/ (reads.tsv and the .pb files; <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> #479
   asks for each read to be kept), after naming them with `board_tick.py targets`.

## Also waiting

testOTesterSwitchDrawsHabitTrackerWithNothingBought, under its new name with TEST_RUNNER_TESTER_PRO_CHECK=1: a MacBook job
request is in ops/<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-outbox/ and is made on main when this branch lands. Worth having, not part of the Done when.
{% endraw %}

</div>
