---
layout: "default"
title: "T-4187 handoff (lane a, 2026-12-08)"
section: "documents"
description: "The session&#x27;s packet gave T-0518, T-7004, T-7006, T-6890. Nothing was committed; read this first."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4187-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-4187-handoff.md</code></span></div><h1>T-4187 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a, 2026-12-08)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The session's packet gave T-0518, T-7004, T-7006, T-6890. Nothing was committed; read this first.

- T-0518: not buildable, no REPL evaluator. Its card entry now sits under T-4186 (1bd17c8675), but the packet still takes it in as a wait of this feature (T-5844).
- T-7004 and T-7006: Idris wrote ChessSeenTests and DotSeenTests (UI, Home Screen), with updates to research/inbound/chess-limits.md and documents/app/widget-interactions.md. All of it is in scratch T-4187-idris/t7004-t7006-seen-tests.patch; apply it with `git apply`.
  - Runner job J-20261208-2031-land-chk-a5ab71-2-484f0e: chess passed on iOS 27, with each level's reply 0.65-0.78 s after the tap and runs of 26-190 ms. The app's run records leave peak_mb empty, so there is no memory figure.
  - The dot landed on every cell, down to 12.7 pt (Small) and 31.3 x 32.7 pt (Large). The test's tap-count assert was wrong (opening the app drops `taps`) and is fixed in the patch, but not yet re-run.
  - The plan's checks job hit the runner's 2171 s limit; its retry was J-20261208-2155-land-chk-a5ab71-1-591524. Still open: the iOS 26 chess run, and peak memory.
- T-6890: waits on Maren's pet drawing (none exists yet).
{% endraw %}

</div>
