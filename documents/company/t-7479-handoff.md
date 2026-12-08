---
layout: "default"
title: "T-7479 handoff (lane b2, 2026-12-08 07:55 ET)"
section: "documents"
description: "Maren saw the Code Size row on the iPhone 17e Simulator, light and dark, at 100% and 120%: the title reads &quot;Code Size 120%&quot; / &quot;Code Size 100%&quot;; the middle button reads &quot;100%&quot; with the circular arrow. At 100% the word is\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7479-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-7479-handoff.md</code></span></div><h1>T-7479 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b2, 2026-12-08 7:55 AM ET)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren saw the Code Size row on the iPhone 17e Simulator, light and dark, at 100% and 120%: the title reads
"Code Size 120%" / "Code Size 100%"; the middle button reads "100%" with the circular arrow. At 100% the word is
dimmed but the arrow keeps full colour (the system dims a disabled menu button's text, not its icon): a small gap
against "dimmed" in the line.

Her work is <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>, untested by plan checks 3 and 4 (every Xcode run exited 75), at refs/wip/T-7479-maren
(a stash commit, 9eadc70878): four PNGs in pywidget/docs/screenshots/t7479/, one `shoot` line in
pywidget/ios/UITests/ConsoleToggleUITests.swift, one "seen" sentence in documents/app/editor.md.
Restore: git checkout refs/wip/T-7479-maren -- documents/app/editor.md pywidget/ios/UITests/ConsoleToggleUITests.swift
and git checkout refs/wip/T-7479-maren^3 -- pywidget/docs/screenshots/t7479

Her check 2 red (5 editor colour tests) was the runner's slot 0 keeping a custom theme; fixed by 38c26e1485, follow-up
T-7785. Next: restore, run `python3 tools/feature_session.py plan T-4186 T-7479` and its checks, commit.

## Update (Maren, 2026-12-08 12:25 PM ET)
Restored and fitted; editor.md now says the word dims at 100% and the arrow keeps its colour. Checks green: host 25 suites
both interpreters; unit filters and ConsoleToggle/ConsoleEditor/EditorGate UI run exit 0 on the MacBook runner (21 executed,
4 EditorGateUITests <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G3</span> skipped, 0 failures). Committed in one step; the merge ticks the line.
{% endraw %}

</div>
