---
layout: "default"
title: "T-7785 handoff: the theme maker test puts the theme back, built, not run"
section: "documents"
description: "The change is in scratch T-7785-idris/putback-20261209.patch (from the parked copy refs/archive/parked/b2/20261208-131625-28625, unchanged): EditorThemeMakerUITests reads the row the picker checks before it starts\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7785-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-7785-handoff.md</code></span></div><h1>T-7785 handoff: the theme maker test puts the theme back, built, not run</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-09 (feature session T-4186). No commit: no test ran.

The change is in scratch T-7785-idris/putback-20261209.patch (from the <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> copy
refs/archive/parked/b2/20261208-131625-28625, unchanged): EditorThemeMakerUITests reads the row the picker checks
before it starts (chosenRow) and, in a teardown block, chooses it again (the default when it can't be read) and deletes
the theme the run made (putBack). The identifiers it uses (theme.default, theme.custom.<name>, theme.delete.confirm) are
the picker's on main. It compiled in this session's build-for-testing (ops/runs/xcodebuild-20261209-024342.log).

To finish: apply the patch; run EditorThemeMakerUITests, then the whole PyWidgetTests on the same Simulator (the
done-when), both green; then commit with Plain:, Evidence: and ws: lines.

## 2026-12-09 (Idris, 6:10-7:15 AM ET)

`git apply --check` of putback-20261209.patch still clean at 666a2571ce. Not run: the runner gave no place to two
runs in 50 minutes (exit 75) and the mini was 2-29% idle. Nothing committed.
{% endraw %}

</div>
