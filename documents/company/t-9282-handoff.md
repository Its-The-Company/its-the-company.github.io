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

## 2026-12-25, lane b3 again (Idris, 11:55 AM ET)

Applied and checked once more on this branch: every changed Swift line is a comment, "T-9239" is in RefreshTapRule.swift,
the diagram's `--check` exits 0, 105 documents checks passed, and `host_keep.py touched` has no Python test to run. The
words agree with T-4774's 24 taps, the T-9239 decision and the feed's limit of 3 requests a run in the app.

No Xcode test had run by then. Five asks from this worktree for T-9282's own classes alone, 10:06 AM to 11:51 AM ET, each waited its 20
minutes and ended in exit 75 with 1 to 3 ahead. T-12051 is no longer part of the run. The four files are back at HEAD and
the patch is unchanged.

## 2026-12-25, lane b3, third time (Idris, 1:02 PM ET)

The run has its place now and is waiting on the MacBook: job J-20261225-1218-land-chk-a5ab71-5-14af89, queued 12:18 PM ET.
No result yet, neither green nor red: at 1:00 PM it had 4 jobs ahead, and the ask ended in exit 75 after its 2,400 s.
Its commit, 4aaee87e8b, is e1c15484b3 with the patch's three Swift files (checked: only the docs page differs).
The host checks passed again on the final text: 105 documents checks, the diagram's `--check`, no Python test to run.
The four files are back at HEAD and the patch is unchanged.

## What is left

1. Read that job's result first; don't queue a second run while it waits:
   `git fetch -q origin +refs/heads/macbook-results:refs/remotes/origin/macbook-results`, then
   `git show origin/macbook-results:ops/jobs/J-20261225-1218-land-chk-a5ab71-5-14af89/result.json`. A repeated ask finds a
   job by its whole commit tree, so an ask from this branch, which has moved since e1c15484b3, would queue a new run. To
   ask again for the same job, use a detached copy at e1c15484b3 with the patch applied, before about 2:18 PM ET (from
   then on another run may take its slot).
2. `git apply --exclude='.claude/*' ops/plans/T-9282.patch` (its memory part no longer applies; Idris's note is up to date).
3. Only if that job was dropped with no result: `xcodegen generate` in pywidget/ios, then the run on the final text,
   `PyWidgetUITests/LaneWarmWindowTests` above all, which has never run for this change. One call, in the background, from
   the worktree's root, with a new --out log:
   `tools/xc_run.sh T-9282 --local --by Idris --out "/Volumes/SANDISK SSD/company-scratch/T-9282-idris/xc-b3-8.log" -- -project PyWidget.xcodeproj -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17e' ENABLE_DEBUG_DYLIB=NO -only-testing:PyWidgetTests/RefreshTapRuleTests -only-testing:PyWidgetTests/ExtensionLaneTests -only-testing:PyWidgetTests/ExtensionBridgeTests -only-testing:PyWidgetTests/ExtensionRuntimeTests -only-testing:PyWidgetTests/TreeNodesTests -only-testing:PyWidgetTests/LaneRestBenchTests -only-testing:PyWidgetUITests/LaneWarmWindowTests test`
4. The commit, with `Plain:`, `Evidence:` and `ws:` lines, and the branch's review record. Remove this note and the patch
   in that commit. A draft of its message is in `/Volumes/SANDISK SSD/company-scratch/T-9282-idris/commit.txt`; its
   Evidence line still says JOBLINE, for the job's id and real counts.

## Found on the way

- The 11-16 run did not remove `supportedModes`, as the board line says; it declared it from iOS 27 only. The comment says so.
- T-5522 was closed undone on 12-02, so the comments no longer cite it.
- Pernille read the patch again on 12-25 (before noon ET): pass by reading. One optional Low, not made because the run was
  already asked for: RefreshWidgetIntent.swift:17 says "its script failed", and the log shows only `app/intent/error`;
  "its run ended in `error`" is what was seen. If that line changes, Pernille reads it before the review record.
{% endraw %}

</div>
