---
layout: "default"
title: "T-12338 handoff: Move a small group where Align says"
section: "documents"
description: "Done. The compiler gives the widget&#x27;s own frame, and a Layers with a set size, the Layers&#x27; Align. Ten premades say Left. Docs: documents/app/builder-blocks.md, &quot;Align places a small group&quot;. Seen on the iPhone 17e\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12338-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 63 · Wed Dec 23</span><span><code>ops/plans/T-12338-handoff.md</code></span></div><h1>T-12338 handoff: Move a small group where Align says</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Written 2026-12-23 11:50 AM ET at the end of the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b2 session. Read this first, then `git log --grep=T-12338`.

**Done.** The compiler gives the widget's own frame, and a Layers with a set size, the Layers' Align. Ten premades say
Left. Docs: documents/app/builder-blocks.md, "Align places a small group". Seen on the iPhone 17e Simulator: Dawn card
and Market card open in the Builder without their work-rounds (pictures in documents/app/builder-align-seen/). Host
tests: builder 1367 OK, widgets 1437 OK. Pernille reviewed the code: sound.

**Left, in this order.**

1. The whole unit target (`-only-testing:PyWidgetTests`) had no run in this session: three waits for the MacBook, no
   place. If the partial has landed since, the merge ran its own checks; read what they covered before running it again.
2. Draw the ten premades set to Left (Clocks, Countdown, Day phases, Distance, Progress, Quote, Steps, Storage, Sun,
   Weather), and Claims and Chess at Large and Extra Large, and look at them. Quote's and Day phases' Lock Screen
   rectangles first: by reading, they now sit at the left. The run needs no build. The command and the scripts that
   make the trees again are in "/Volumes/SANDISK SSD/company-scratch/T-12338-idris/draw-next.txt"; the built app is in
   /private/tmp/t12338/products, which a restart may empty (temp-swift/ in the scratch folder has the sources).
3. The finishing commit, with `Plain:`, `Evidence:` and `ws:` lines.

**Not part of it.** T-12405, the gap above a Large widget's row on the project page (why Reading queue did not open).
{% endraw %}

</div>
