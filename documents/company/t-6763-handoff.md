---
layout: "default"
title: "T-6763 handoff (lane b3, 2026-12-06)"
section: "documents"
description: "On this branch, tested and reviewed: fa218cb0ab (Pernille). It adds 28 catalog keys (Builder, AI edit, Layouts) and makes AIEditChatView&#x27;s change-card label two whole keys. It turns 13 LayoutEditorView Text(verbatim:)\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6763-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-6763-handoff.md</code></span></div><h1>T-6763 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b3, 2026-12-06)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
On this branch, tested and reviewed: fa218cb0ab (Pernille). It adds 28 catalog keys (Builder, AI edit, Layouts) and
makes AIEditChatView's change-card label two whole keys. It turns 13 LayoutEditorView `Text(verbatim:)` literals into
`Text("…")` and removes 4 unused entries. PyWidgetTests passed on the MacBook runner
(J-20261206-0903-land-chk-a5ab71-3-41ad2e), and Idris reviewed it (ops/reviews/789ffcd3…).

Paused unfinished: once the branch was replayed onto main e8012222b1, the strings test was red again. Main's new Home
Screen planner (LayoutUsageView.swift and one line in LayoutEditorView.swift) has static `Text(verbatim:)` strings
with no catalog keys.

Pernille wrote the fix, but it is not committed. The unit run never started: `tools/xc_run.sh T-6763` exited 75 on
every try for about 40 minutes. `--local` was held at the runner's 2-check <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>. `--here` was held first by the
45-minute Simulator boot gate, then by the Mac mini's 0% idle CPU. That is a wait, not a red.

Saved in `/Volumes/SANDISK SSD/company-scratch/T-6763-pernille/planner-strings.patch` (369 lines):

- 24 `Text(verbatim: "…")` in LayoutUsageView/LayoutEditorView become `Text("…")`.
- "Use the guess for %@" is the VoiceOver label.
- "Arranges your %lld %@ and %lld %@ again. …" is one whole key, with `appWord`/`widgetWord` lets.
- 14 keys are added to Localizable.xcstrings with the same English.
- With the patch, `python3 tests/swift_strings_catalog_test.py` gives PASS 16 FAIL 0, and the build succeeded.

Left: on main, `git apply` the patch (or redo the same edits if main has moved), run PyWidgetTests, commit by path as
Pernille, and have someone other than Pernille review it.
{% endraw %}

</div>
