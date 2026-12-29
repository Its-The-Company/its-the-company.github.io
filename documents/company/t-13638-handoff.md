---
layout: "default"
title: "T-13638 handoff: testing waiting app changes in groups (2026-12-29)"
section: "documents"
description: "State: partial. Groups are off (&quot;on&quot;: false in ops/merge_group.json). The groups&#x27; code is in tools/merge.sh and its helpers, joined with main&#x27;s light check (T-13340) and release guard (T-13687). With groups off each\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-13638-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 69 · Tue Dec 29</span><span><code>ops/plans/T-13638-handoff.md</code></span></div><h1>T-13638 handoff: testing waiting app changes in groups (2026-12-29)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**State: partial. Groups are off** (`"on": false` in ops/merge_group.json). The groups' code is in tools/merge.sh and its
helpers, joined with main's light check (T-13340) and release guard (T-13687). With groups off each change is checked alone.

## Done

- The groups' part of T-13351 (branch `T-13351-groups`, 89f97291cd) is fitted to main as it was on 12-28.
- The older fault is mended: a green unit run counts only for the head it ran on (`unit_head`, `unit_rows` in tools/merge.sh;
  three cases in tests/merge_group_units_test.sh fail on the old script).
- The figure before: 0.73 app changes merged for each MacBook run on 12-27 and 12-28 (101 for 139), 22 of 125 changes had
  waited for a place (`tools/test_queue_measure.py`, `merges.app_changes`). The figure after is T-14556.

## Why groups are off: Odalys's reading, 12-29

1. **A group can check less than its members would alone.** `light_pick` in tools/quick_check.py keeps one <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> of 100 tests
   for the whole group. In a rerun of it over real merges since 12-27, 91 of 108 runs of three in a row left out tests that a
   member alone would run (median 67). A change that breaks one could land red. No such landing was seen.
2. **A rider's red is recorded under its leader's task** (`q_xc` in tools/merge.sh, `last_failed` in tools/quick_check.py), so
   the rider's next light check is not asked for the test it failed.

A third point, no automatic take-back for a group's landing, is intended for now and is T-14575.

## Next, in this order

1. `git apply --exclude=ops/merge_group.json ops/plans/T-13638-mends.patch` (the switch is set by hand, last). It holds both mends and their tests: a group runs all that each member alone
   would, up to 380 names, and stands down past that; a red is recorded for its culprit.
2. Weigh the cost of mend 1: over 100 names the MacBook builds the app from nothing (the comment at `LIGHT_MAX`).
3. Run these six whole. With the mends none has ended yet; they were stopped at a load of 54. tests/merge_group_test.sh,
   tests/merge_group_units_test.sh, tests/merge_quick_test.sh, tests/quick_check_test.py, tests/main_run_test.py,
   tests/test_queue_measure_test.py.
4. Explain the one red that tests/main_run_test.py showed with the mends in the tree (its 43rd case, in a stopped run).
5. Have someone other than Pernille read the mends.
6. Then `"on": true`, with a true note, and the closing commit with its `Plain:`, `Evidence:` and `ws:` lines.
{% endraw %}

</div>
