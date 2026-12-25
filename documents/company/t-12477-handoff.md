---
layout: "default"
title: "T-12477 handoff (12-25)"
section: "documents"
description: "Waits on #654: an Investor joins group.app.pywidget to the App ID app.pywidget.PyWidgetUITests.xctrunner. The account of what was tried is ops/plans/T-6663-device-survey.md section 5. No more stand-in builds and no\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12477-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12477-handoff.md</code></span></div><h1>T-12477 handoff (12-25)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Waits on #654: an Investor joins `group.app.pywidget` to the App ID `app.pywidget.PyWidgetUITests.xctrunner`. The account
of what was tried is [`ops/plans/T-6663-device-survey.md`](t-6663-device-survey.html) section 5. No more stand-in builds and no other account step.

The change is written, not compiled: `ops/plans/T-12477-app-group.patch` (UI test target only). It stays out of the
project until the group is joined, because with it every phone build of the UI tests is refused at signing.

Owed now: one Simulator run of a class that uses `appGroup()`, with the patch applied (12-25: queued, never started).

After "done" on #654:
1. `git apply ops/plans/T-12477-app-group.patch`, then `xcodegen generate` in `pywidget/ios`.
2. On the phone: BuilderAddOneSeenTests/testABuilderMadeAddOneCountsUpOnTheHomeScreen. The runner's profile must name the group.
3. The owed checks in the survey, its "App Group runs" and `documents/app/testing.md`. Results go on #654.
4. Remove the patch file and this note with the finishing commit.
{% endraw %}

</div>
