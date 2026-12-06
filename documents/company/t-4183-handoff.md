---
layout: "default"
title: "T-4183 handoff"
section: "documents"
description: "feature_session.py packet T-4183 did not list them. It handed out T-4183&#x27;s own eight lines instead (T-4468,"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4183-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-4183-handoff.md</code></span></div><h1>T-4183 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
## This session (12-06): no step committed
- Brief: five filler steps from T-5795, in order T-6891, T-7003, T-7004, T-7006, T-7005.
- `feature_session.py packet T-4183` did not list them. It handed out T-4183's own eight lines instead (T-4468,
  T-6820, T-6822, T-6824, T-6826, T-7206, T-6823, T-6827: 8 of 8, so no fill from T-5795), and
  `plan T-4183 T-6891` answers "T-6891 is not a step of T-4183". With no plan, no pre-commit check could run, so
  nothing was built. The packet run also wrote T-4183's take record (feature-borrowed.json) with those eight lines;
  the Operator may want to clear it.
- build-for-testing: exit 75 each try (2 pre-merge checks of this clone already held the runner's slots, T-7194).
  A later try ran at 9004a0c436: passed, 4084 executed, 5 skipped, 0 failures (J-20261206-1044-land-chk-a5ab71-2-27af4b,
  ops/runs/xcodebuild-20261206-104504.log). The tree builds; nothing of the five is on it.

## The five filler steps: where each stands (for whoever gets them)
- T-6891 (tic-tac-toe, then checkers): built and seen in an earlier session, never committed. Patch at
  scratch T-4188-idris/t6891-boardgames.patch (12-06 5:42 AM). Its base is old: apply on a fresh base, then run its
  tests and the Medium-widget seen game.
- T-7003 (dice and coin): (2), (3), (4) and the animation-premade.md rule are on main (f1a5eb1446 .. 1950fe3d90).
  (1), the start at the touch, is still open: no route starts the roll at the touch on iOS 27 (b09de6f598); asked of
  an Investor in #465, no answer yet. Seen-test patch: scratch T-7003-idris/T-7003-seen-test-and-T-7442.patch.
- T-7004 (chess with levels, research/inbound/chess-limits.md): not started.
- T-7006 (dot that moves where you tap): not started; T-6887 (the tap-region board) is on main (b7daafac0b).
- T-7005 (animated chess moves): waits on T-7003 (1) and T-7004's record.

## T-4183's own lines (unchanged since 12-05; none buildable by a session)
- T-4468: a person's iPhone check on build 14 only. Card ops/requests/t4468-premade-pages-phone-card.md, plan
  ops/plans/T-4468-phone-check.md. Not posted: the Operator posts it.
- T-6820: withdrawn by Evan's pick A (#325 c7360113379). Line to close.
- T-6822, T-6823, T-6824: covered by T-7105 (3ee7bd5385); each needs a rewrite or close.
- T-6826, T-6827 (and T-6828..T-6830): out of 1.0 (spike T-6825). Lines to close.
- T-6831, T-6808: need a rewrite or close.
- T-7206 (P3, three notes from the Page link review): buildable, but not in this batch.
- <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">Parked</span>: parked/b2/20261203-221910-62051 (T-6822 partial, T-6824) for T-7105's owner to reuse or close.

## Next session
- Before handing out filler steps, make sure the packet lists them (the feature's own lines take every slot today),
  or close the dead T-4183 lines first so the fill reaches T-5795.
{% endraw %}

</div>
