---
layout: "default"
title: "T-9282 handoff"
section: "documents"
description: "The work is written and reviewed, but not committed: one planned check never got a test slot. The change is ops/plans/T-9282.patch (comments in three Swift files, one paragraph of documents/app/widget-interactions.md\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-9282-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 63 · Wed Dec 23</span><span><code>ops/plans/T-9282-handoff.md</code></span></div><h1>T-9282 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The work is written and reviewed, but not committed: one planned check never got a test slot. The change is
`ops/plans/T-9282.patch` (comments in three Swift files, one paragraph of documents/app/widget-interactions.md, and
Idris's memory note).

## What ran

- The whole PyWidgetTests target on the MacBook: 5,717 tests, 0 failed, 5 skipped (J-20261223-0503-land-chk-a5ab71-6-41da19).
  testT3364DistanceDrawsInTheGalleryAndAsAWidget and testT3364ProgressDrawsInTheGalleryAndAsAWidget passed only on the
  second try (the known fault T-7904). This run was before the four wording fixes below; they are comments only too.
- Host: no Python test names what the step changed.
- Pernille's review: pass, four Lows, all fixed in the patch (the Operator made the fixes, 5:36 AM ET). `git diff` then
  showed no changed Swift line that isn't a comment.

## 2026-12-25, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b3 (Operator, 4:30 AM ET)

Applied again on that day's main and checked: every changed Swift line is a comment, "T-9239" is in RefreshTapRule.swift,
the docs page and its diagram agree, 11 host tests and 105 documents checks passed. Five asks for the Xcode run,
shared with T-12051, ended in exit 75 from 2:41 to 4:24 AM, the last three with 1 ahead. The place is kept until about
5:24 AM ET for an ask from the same copy; the one call, for both tasks, is in
`/Volumes/SANDISK SSD/company-scratch/T-9282-idris/state.md` (see also ops/plans/T-12051-handoff.md). The files were taken
off the branch again; the patch is unchanged.

## What is left

1. `git apply --exclude='.claude/*' ops/plans/T-9282.patch` (its memory part no longer applies; Idris's note is up to date).
2. The one planned check that has not run, `PyWidgetUITests/LaneWarmWindowTests`. Every ask ended in exit 75, a wait and
   not a red: the MacBook's queue was full from 5:36 AM to 6:38 AM ET, and the Mac mini had no idle CPU. The command is step 4
   of `python3 tools/feature_session.py plan T-4181 T-9282`; with `test` in place of `test-without-building` it also builds
   the final text.
3. The commit, with `Plain:`, `Evidence:` and `ws:` lines, and the branch's review record. Remove this note and the patch
   in that commit.

## Found on the way

- The 11-16 run did not remove `supportedModes`, as the board line says; it declared it from iOS 27 only. The comment says so.
- T-5522 was closed undone on 12-02, so the comments no longer cite it.
{% endraw %}

</div>
