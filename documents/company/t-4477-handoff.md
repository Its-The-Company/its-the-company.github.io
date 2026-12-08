---
layout: "default"
title: "T-4477 handoff (lane-a3, session ended 2026-12-08 18:0x ET)"
section: "documents"
description: "Nothing landed from this session; the branch carries no app code."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4477-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-4477-handoff.md</code></span></div><h1>T-4477 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-a3, session ended 2026-12-08 18:0x ET)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Nothing landed from this session; the branch carries no app code.

## T-7462 (Open the Builder when a new widget is made)
- Idris cherry-picked Odalys's four partials (b388319171, d4c4a4f409, b52eb444ba, 2b741594bc) onto main 5a219b3d3c, settled the conflicts (BuilderLayoutUITests, projects-page.md) and stripped their Plain:/Evidence:/ws: lines. Those settled picks are saved as patches in scratch T-4477-idris/t7462-picks/ (0001..0004, `git am` them in order).
- On top of them, uncommitted: the UI sweep of the 11 suites main added since, and a card-tap test in NewWidgetLandingUITests: scratch T-4477-idris/t7462-ui-sweep.patch (`git apply` after the four picks).
- Tests: the 50 host suites passed. No Xcode run: three --local builds exited 75 (queue full 1200 s), the mini 0-22% idle. Nothing was tested on Xcode, so nothing was committed.
- Next: apply the picks and the sweep, launch the setup build first, then the UI suites and -only-testing:PyWidgetTests.

## T-7471 (Let a Builder button run a function of the project)
- Not started. Ask Pernille first: ADR-011 s7 lets a button run only declared actions, while the line asks for any function of the project.
{% endraw %}

</div>
