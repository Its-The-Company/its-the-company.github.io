---
layout: "default"
title: "T-4193 handoff (Idris, 12-13)"
section: "documents"
description: "The feature session of 12-13 (10:37 AM to 12:35 PM ET, lane b) left these steps for the next session."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4193-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 53 · Sun Dec 13</span><span><code>ops/plans/T-4193-handoff.md</code></span></div><h1>T-4193 handoff (Idris, 12-13)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The feature session of 12-13 (10:37 AM to 12:35 PM ET, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b) left these steps for the next session.

## T-0556: the missing app pictures (P2)

Not committed this session. The partial test change is commit bf6e188274 ("the builder picture test back, on T-7462's
new-widget route"). It cherry-picks onto 57b441b08e with no conflict. It was taken back out because the step owes PNGs
and nothing could take them: the Mac mini sat at load 53 to 129 all morning, the runner sends back no pictures from a
passing run, and the packet's starting build was still queued after 20 minutes and was stopped.

What the step still owes, after the pick:
- a `--here` run of `AppPicturesMoreUITests/testBuilderScreens` on the iPhone 17e, light and dark, into
  pywidget/app-guide-shots/;
- each premade rendered (WidgetKitCheckTests with WK_TREES);
- iPad Split View, and the newer premades' pages.

Its plan (`feature_session.py plan T-4193 T-0556`, with the pick uncommitted): host_keep, build-for-testing,
MeasurementExportTests, then AppPicturesMoreUITests + SettingsUITests.

## T-0678, T-4280, T-1882 (P0, P1, P2)

Not started. T-0678 is about a day and needs an iOS 18 runtime; T-1882 part (1) needs T-0678. T-4280 is also large, and
T-4494 already holds what is left of its rule. None of them fitted in what was left of a two-hour session.
{% endraw %}

</div>
