---
layout: "default"
title: "T-8859 handoff: built, reviewed, not yet on main"
section: "documents"
description: "What is left: landing. Run tools/merge.sh --task T-8859 from the worktree again. It has been run twice (23:3x ET 12-13 and 01:39 ET 12-14). Both times it waited the whole 7,200 s for the app turn and merged nothing\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-8859-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 54 · Mon Dec 14</span><span><code>ops/plans/T-8859-handoff.md</code></span></div><h1>T-8859 handoff: built, reviewed, not yet on main</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-14 1:40 AM ET.

**State.** The work is done and reviewed. It is committed in the worktree
`/Volumes/SANDISK SSD/company-scratch/T-8859-pernille/wt` (claim T-8859, worker pernille):

- ddc2f89768: the module, its tests, and the docs section
- 9ae270a176 and 02cd936682: the review fixes
- b689d9b41e: Idris's review record, `ops/reviews/aecd37f4…md`, verdict pass

**What is left: landing.** Run `tools/merge.sh --task T-8859` from the worktree again. It has been run twice
(23:3x ET 12-13 and 1:39 AM ET 12-14). Both times it waited the whole 7,200 s for the app turn and merged nothing
(exit 75):

- First run: T-7761's merge held the turn.
- Second run: T-8262's merge (pid 13113) held it. At 1:40 AM it had held it for 2h47m, with at least six app merges
  queued.

No check has run yet, so nothing is known to be red. The review record is keyed to the app change, so it still holds
unless the code changes.

**Checks already run by hand.**
- `pywidget/tests/builder/test_community.py`: 38 tests, OK on /usr/bin/python3 3.9.6, python3.13 and 3.15.
- The whole builder suite: OK on 3.9.6 and 3.13 (749 tests at the review).

**Left for a records round.** [`ops/plans/gallery-and-designer-build.md`](gallery-and-designer-build.html) row A still gives
`pywidget/python/tests/test_community.py`. The board line and the design doc now give `pywidget/tests/builder/test_community.py`.
{% endraw %}

</div>
