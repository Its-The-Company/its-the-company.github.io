---
layout: "default"
title: "T-4193 handoff (Idris, 12-14)"
section: "documents"
description: "The feature session of 12-14 (6:13 AM ET, lane b, from personal/b at 0576eccaa5) took the five steps in the packet&#x27;s order. What follows is what it left."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4193-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 54 · Mon Dec 14</span><span><code>ops/plans/T-4193-handoff.md</code></span></div><h1>T-4193 handoff (Idris, 12-14)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The feature session of 12-14 (6:13 AM ET, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b, from personal/b at 0576eccaa5) took the five steps in the packet's
order. What follows is what it left.

## T-0556: the missing app pictures (P2): partial, on the branch

Commit 2f518dc2ae is bf6e188274 picked onto the branch, unchanged (the builder picture test, `testBuilderScreens`, and
the README). The packet's starting build went to the MacBook runner as J-20261214-0614-land-chk-a5ab71-3-204449 (a whole
PyWidgetTests run at 2f518dc2) and passed: 4979 run, 5 skipped, 0 failures, 1239 s.

The PNGs are still owed: a `--here` run on the Mac mini, with `-resultBundlePath` in the scratch folder and the pictures
taken out with tools/xcresult_shots.py, of `AppPicturesMoreUITests/testBuilderScreens` and
`AppPicturesUITests/testEveryPremadePage` (the six premades added since 11-29). Every try this session met the load
gate, exit 75 (load 42 to 140, CPU 0 to 4% idle, against its line of 40, 6:20 AM to 7:34 AM ET, nine tries). Add by path only the new PNGs, not the
ones the run rewrites. Still owed after that: each premade rendered (WidgetKitCheckTests with WK_TREES) and iPad Split
View.

## T-0678 (P0): cannot run here

Done needs an iOS 18 Simulator runtime, and this Mac has only iOS 26.0 and 27.0. No commit; noted on its line (queued
in ops/lane-outbox).

## T-4280 (P1): nothing left for a session

Its rule is in code on the branch (c76347c124, review fixes after it). What is left is T-4494's: the phone proof and
Ines's two readings. Tick T-4280 with T-4494. No commit.

## T-1882 (P2): waits on T-0678

Part (2) is in (5b36a7808), and part (1)'s writer test (6cf737c65b). Left: B5's wiring that sets forcedFetchOK from
fields.json `fetched_at`, which goes with T-0678, and a review of 6cf737c65b by someone else. No commit.

## T-2021 (P2): not started

turnNeedsSeconds stays 2.5. The test host starts its one Python once, so it can only give warm runs; cold runs need the
lane bench in the widget extension, one process per run. On the runner PYWIDGET_LANE_FORCED put no run in the widget
(T-8943) and TEST_RUNNER env does not reach it: arm the bench by a working-tree constant, or take a `--here` run. Noted
on its line.
{% endraw %}

</div>
