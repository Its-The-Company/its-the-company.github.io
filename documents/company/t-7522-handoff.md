---
layout: "default"
title: "T-7522 handoff: the iPad key row test, still not run"
section: "documents"
description: "KeyRowLargeContentUITests/testThePadRowShowsEveryKeyInLandscapeAndScrollsInPortrait needs an 11-inch iPad Simulator and TEST_RUNNER_SHOT_DIR, and both keep it on this Mac: the MacBook runner runs only its iPhone 17e\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7522-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-7522-handoff.md</code></span></div><h1>T-7522 handoff: the iPad key row test, still not run</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-08 (feature session T-4186, step 6). No commit of code or pictures: nothing ran.

KeyRowLargeContentUITests/testThePadRowShowsEveryKeyInLandscapeAndScrollsInPortrait needs an 11-inch iPad Simulator
and TEST_RUNNER_SHOT_DIR, and both keep it on this Mac: the MacBook runner runs only its iPhone 17e slots and can't
carry TEST_RUNNER_* settings, and xc.sh holds a Simulator run here while the Mac mini's CPU is under 40% idle. It was
3-8% idle through the morning (load 10-32). The only 11-inch iPad on this Mac is another <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s copy
("T7357 iPad Air 11-inch (M4)"), which this step does not borrow.

To finish, when the mini is at least 40% idle: an iPad Air 11-inch Simulator of the step's own (or a free plain one),
then one run, `TEST_RUNNER_SHOT_DIR=<scratch> tools/xc_run.sh T-7522 --here -- -project PyWidget.xcodeproj -scheme
PyWidget -destination 'platform=iOS Simulator,name=<that iPad>' ENABLE_DEBUG_DYLIB=NO
-only-testing:PyWidgetUITests/KeyRowLargeContentUITests/testThePadRowShowsEveryKeyInLandscapeAndScrollsInPortrait test`;
copy ipad-key-row-landscape.png and ipad-key-row-portrait.png into pywidget/docs/screenshots/t0630/ (which already
holds key-row-viewer-ax-xxxl.png and quote-menu-ax-xxxl.png), and name the iPad row in documents/app/editor.md and
editor.svg.

Open for Maren, unchanged: at AX XXXL the system's menu on the quote key shows two of its three rows and scrolls to
F-string (pywidget/docs/screenshots/t0630/quote-menu-ax-xxxl.png). Does that stand?

## 2026-12-09 (Idris, 6:10-7:15 AM ET)

Not started: no 11-inch iPad Simulator run and no Simulator run possible (runner gave no place for 50 minutes, the mini 2-29% idle).
{% endraw %}

</div>
