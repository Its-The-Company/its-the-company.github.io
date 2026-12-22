---
layout: "default"
title: "T-11549 handoff (lane a2, 2026-12-21)"
section: "documents"
description: "Paused unfinished: the code is written but no test ever ran, so nothing of it is on a branch."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11549-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-11549-handoff.md</code></span></div><h1>T-11549 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a2, 2026-12-21)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Paused unfinished: the code is written but no test ever ran, so nothing of it is on a branch.

- Wrenna wrote `pywidget/ios/App/Layouts/LayoutScreenshotRead.swift` (239 lines) and `pywidget/ios/Tests/LayoutScreenshotReadTests.swift` (269 lines), with code-drawn fixtures. Both type-check against the iOS 18 SDK.
- Where the code is:
  - commit a6b8614283, which is on no branch (`git show a6b8614283` from any worktree, while git keeps it);
  - a patch and the two files in `/Volumes/SANDISK SSD/company-scratch/T-11549-wrenna/`.
- Why it stopped: Xcode never ran it.
  - 5 runs waited in the MacBook runner's queue and ended with exit 75 (a wait).
  - `--here` was turned away because the Mac mini was busy.
  - A sixth run was stopped behind a merge's host tests at the 6:28 PM ET reply-by time.
- Next session:
  1. Apply the patch.
  2. Run `xcodegen generate`.
  3. Run `tools/xc_run.sh T-11549 -- ... test -only-testing:PyWidgetTests/LayoutScreenshotReadTests`, then the whole `PyWidgetTests` target.
  4. Fix any red.
  5. Create [`pywidget/docs/research/home-screen-app-list.md`](../pywidget/home-screen-app-list.html) from `git show 443d5f3332:pywidget/docs/research/home-screen-app-list.md` (T-9425, still on personal/b43 only), unchanged, with a "Reading test result" section added at the end that holds the measured counts.
- The company-iPhone screenshot check waits on a person with the phone. Only the counts are recorded.
{% endraw %}

</div>
