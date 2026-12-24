---
layout: "default"
title: "T-11014 handoff (Odalys, lane b, 2026-12-23 evening ET)"
section: "documents"
description: "Replaces the lane-a2 note of 12-23 morning (kept at refs/archive/parked/a2/20261223-083708-63174)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11014-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 63 · Wed Dec 23</span><span><code>ops/plans/T-11014-handoff.md</code></span></div><h1>T-11014 handoff (Odalys, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b, 2026-12-23 evening ET)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Replaces the lane-a2 note of 12-23 morning (kept at refs/archive/<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a2/20261223-083708-63174).

## State

On branch personal/b, in the commit that carries this file:
- tools/apply_proposal.py and tests/apply_proposal_test.py: lane a2's work, read whole and tested (the slot wait outside the
  check's clock, the ceiling, a cut or stopped check's suites kept, the check no child of the run that starts it, at most six
  starts), and one fix added: a guard change applied without an approve starts one check, not two (#629).
- ops/plans/T-11014-diagnosis.md: with #629 (Measured, 7 and 8).
- ops/requests/t11014-p1-reapprove-card.md: the card, ready, not posted.

rules/ is untouched. Nothing was posted.

## Next

1. The branch lands through the merge road.
2. Then, and not before, the card goes on #514 as a comment and the issue is reopened (its own board line). An approve before
   the landing runs the old check.
3. After an Investor's approve, the applier tests, applies and checks P1 by itself. T-11014's Done-when is met then, and the
   edits to ops/prompts/coordinator.md, lane.md, morning.md and evening.md follow (how to read saved output in slices).

## The other reverted proposals

- #629 (reverted 4:21 PM ET on 12-23): an Investor's approve of 4:16 PM has not been used, since the applier had put it in by
  the path without one. The applier now waits for a session's close to apply it on that approve. If that comes before this
  fix is on main, its check runs on the old code, with the old time limits.
- #513, #519 and #613: approved, then reverted with no failing test recorded. Each would need a new approve to go in again.
  No open board line named any of them on 12-23. That is for the Operator to weigh; this task covers #514 only.

## The red of 12-20 (merge-road-b40.log)

140 errors in tests/apply_proposal_test.py in the MacBook's job sandbox, and 139 there before this diff existed. T-11407 did
not cure it, as the morning's note guessed: job J-20261223-1619-host-all-chk-a5ab71-1-360425 (5:17 PM ET on 12-23, without this
diff) had 160 errors in this suite. All 160 are its fixture reading `git show HEAD:rules/hooks/model-guard.py`, and a job's
checkout has no repository. So expect it red on the MacBook. Since 60e260468e such a red is run again on the Mac mini, whose
verdict stands: 167 of 167 passed there on this version. T-11915 is the open line for suites the MacBook can't run.
{% endraw %}

</div>
