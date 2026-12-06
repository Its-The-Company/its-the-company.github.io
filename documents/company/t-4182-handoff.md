---
layout: "default"
title: "T-4182 handoff (lane a, 2026-12-06 08:55, Idris)"
section: "documents"
description: "Rewritten at the end of the 12-06 08:50 session (branch personal/a, from main 633cc0e559). Packet: T-3291, T-2232, T-5855, T-6458, T-5662. No step of T-4182 got a commit: each still waits on a person, or is already on\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4182-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-4182-handoff.md</code></span></div><h1>T-4182 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a, 2026-12-06 8:55 AM, Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Rewritten at the end of the 12-06 8:50 AM session (branch personal/a, from main 633cc0e559). Packet: T-3291, T-2232,
T-5855, T-6458, T-5662. No step of T-4182 got a commit: each still waits on a person, or is already on main. Earlier
sections are in git history of this file (`git log -p -- ops/plans/T-4182-handoff.md`).

## Settled since 5:15 AM

- The 5:15 AM FAULT is closed: T-6323's commits landed on main under T-4477 as 821161d0e4, 78b235215e and 27266603ed,
  so nothing of T-6323 is on this branch and nothing needs folding. This branch has no app change, so no Xcode run
  was owed this session (none was made).

## Waiting on people (no commit until they answer; rechecked events.jsonl, decisions.md, <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md and the #325 comments from 5:15 AM to 8:50 AM ET: no answer on any step)

1. **T-3291, Ines and Maren.** The badge is on main. Left: (a) Ines, chair (event 2026-11-26 1:25 PM): s11 row 6
   (`expired` with `failing_since` keeps the badge) against ADR-007 2026-10-26 2:40 AM item 1. If s11 wins, the flip is
   WidgetStatus.showsBadge plus WidgetBadgeTests/WidgetStatusTests (WidgetBadge.of already maps `.expired`).
   (b) Maren (11-27 4:47 AM): the dark ring, 2.97/2.91 against 3:1 (cdd665197b measures it). (c) Maren (11-26 5:55 PM):
   s11's stale "At HEAD the no-tree case..." sentence.
2. **T-2232, Ines** (11-26 1:25 PM): app row `peak_mb` as ADR-007 s3 item 5's delta, or the lifetime peak. Option A is
   one line in WidgetWriter (peak_mb from AppMargin.figure, MiB) plus a dated ADR line; it would turn her 12-02 T-5957
   ruling's sentence into history, so it is hers to choose. Draft: 323de1a27b (refs/archive/<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/a2/20261129-200430-80399).
3. **T-5855 L2/L4, Maren:** <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>.no's words (a retry that cannot work when .lane-demoted.json is unreadable) and
   lift.go's sentence case, spec.md 12.12; asked 12-04 4:12 PM. L1, L3, L5 and its review fix are on main.
4. **T-6458: nothing to build.** On main as 52bbf1a125 (WidgetActivityModelTests.testARunsLineOpensInTheFileItNames,
   red first J-20261201-1538). Ines: tick it, or say the test should move to ActivityListTests (which cannot see the
   project folder).
5. **T-5662, Maren and the Investor:** built on main (7d2ee86f04, 8c6ce5fe65). Left: Maren's words for the fixed line
   and the settings Page's title; an Investor's iPhone recording from TestFlight (#325 / #444; none among the 12-06
   #325 comments through 8:29 AM ET).

## Parked elsewhere (scratch /Volumes/SANDISK SSD/company-scratch/T-4182-idris/)

- T-7042 slice 1 (T-5797's): `20261204-1845-T-7042-slice1.patch` + `20261204-1845-T-7042-new/`, untested in Xcode.
- T-6740 shots: `T-6740-builder-files.patch` + `shots.py`; needs a --here run of the one BuilderFiles UI test.

## Run notes

- 12-06 05:0x: the runner refused every --local run ("2 pre-merge checks of this clone already have a job", T-7194);
  --here built (exit 0) but a --here test waits on the mini's 45-min boot gate (T-5972) and CPU idle (T-6015).
- Run each xc_run.sh alone; no wait loops (refused by the classifier before). RunLogUITests is red on main at :276
  since 12-05 (its own line); it is no longer in T-6323's plan.
{% endraw %}

</div>
