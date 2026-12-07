---
layout: "default"
title: "T-7591 handoff"
section: "documents"
description: "Base: HEAD 38a7fe2e53 of personal/a (contains 1cfdee47692a). Apply: git apply &quot;/Volumes/SANDISK SSD/company-scratch/T-7591-idris/T-7591.patch&quot; from the worktree root (adds\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7591-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-7591-handoff.md</code></span></div><h1>T-7591 handoff</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Base: HEAD 38a7fe2e53 of personal/a (contains 1cfdee47692a). Apply: `git apply "/Volumes/SANDISK SSD/company-scratch/T-7591-idris/T-7591.patch"` from the worktree root
(adds pywidget/ios/Tests/PreviewNoNetworkTests.swift), then `xcodegen generate` in pywidget/ios.

Done and green: Python runtime half. `python3 -m unittest test_preview` (new PreviewNoNetworkTests 2/2; mutation:
dropping `_net_begin` in runner turns it red), test_data_test, test_builder_run, test_runner, test_page_run,
test_ai_guard all OK. test_lane: 1 failure, SourcelessStdlibTests.test_the_compiled_root_is_found_from_json, about the
host Python 3.15 stdlib layout (`string` is a package), not touched by this change.

Not run: any Xcode test. Every xc_run (--local and --here) for ~40 min ended exit 75 (runner: 2 pre-merge checks of
this clone hold both slots; mini 0% idle). Run first:
  tools/xc_run.sh T-7591 --local -- test -scheme PyWidget -destination 'platform=iOS Simulator,name=iPhone 17' \
    -only-testing:PyWidgetTests/PreviewNoNetworkTests -only-testing:PyWidgetTests/DataTestTests \
    -only-testing:PyWidgetTests/PreviewQueueTests -only-testing:PyWidgetTests/RunRequestZoneTests
then the whole unit target (-only-testing:PyWidgetTests), then commit by path as "T-7591 Idris: ...".

Open for review: the bridge contract (pywidget/docs/design/bridge-contract.md s7 "Preview run") does not name
`no_network` yet.
{% endraw %}

</div>
