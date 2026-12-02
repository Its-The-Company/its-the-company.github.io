---
layout: "default"
title: "T-4638 handoff (paused 2026-12-01 18:1x ET, lane a3, session of T-5797)"
section: "documents"
description: "Measured so far: Debug, 49-53 ms on the MacBook runner (J-20261201-1529-land-chk-a5ab71-4-236d6e). The host suites (5312/0) and the whole unit target with the new test (3297/0, J-20261201-1537-land-chk-a5ab71-1-00c734)\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4638-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 41 · Tue Dec 1</span><span><code>ops/plans/T-4638-handoff.md</code></span></div><h1>T-4638 handoff (paused 2026-12-01 18:1x ET, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3, session of T-5797)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris's work is uncommitted and saved as a patch: `/Volumes/SANDISK SSD/company-scratch/T-4638-idris/T-4638-held.patch`
(apply from the worktree root with `git apply`). It holds:

- `pywidget/ios/Tests/WidgetTapScanTimingTests.swift` (new): times `WidgetTapRouting.open` on the main thread over a
  seeded library of 1,001 .py files (11 MB, 51 projects). It times the scan only, not the editor showing the file.
- `pywidget/docs/how-it-works/screens.md`: what a script widget's tap opens and that the scan was timed. It still holds
  the placeholder `RELEASE_FIGURE`, to be replaced with the Release number.

Measured so far: Debug, 49-53 ms on the MacBook runner (J-20261201-1529-land-chk-a5ab71-4-236d6e). The host suites
(5312/0) and the whole unit target with the new test (3297/0, J-20261201-1537-land-chk-a5ab71-1-00c734) passed.

Left: the Release run the line asks for. A plain Release build fails the legal-links check, and the unit tests only
compile in Release with the DEBUG and tester conditions added (the build passed: ops/runs/xcodebuild-20261201-175846.log).
Each test try then hit xc.sh's 45-minute Simulator boot gap (exit 75), so nothing ran. Next: one Release
`test-without-building` of WidgetTapScanTimingTests (or the same test as a MacBook job), fill `RELEASE_FIGURE`, and
commit as the step. No fix is needed if Release stays under 100 ms, as Debug already does.
{% endraw %}

</div>
