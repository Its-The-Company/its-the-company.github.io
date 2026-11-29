---
layout: "default"
title: "Documents"
section: "documents"
description: "Every document the company can show in public, in folders: Pywidget (build plan, research, design and specs, App Store drafts), reports, the Handbook, operations; the Archive keeps the rest."
---

# Documents

<nav class="rv-sw" aria-label="View: folders or newest first"><a href="{{ '/documents/' | relative_url }}" data-view="folders" aria-current="page">Folders</a><a href="{{ '/documents/newest/' | relative_url }}" data-view="newest">Newest</a></nav>
<style>
.rv-sw{display:inline-flex;gap:4px;margin:0 0 var(--s4);padding:4px;border:1px solid var(--line);border-radius:999px;background:var(--bg)}
.rv-sw a{display:inline-flex;align-items:center;min-height:36px;padding:0 18px;border-radius:999px;color:var(--ink);font-size:15px;font-weight:600;text-decoration:none}
.rv-sw a[aria-current]{background:var(--accent-soft);color:var(--accent)}
.rv-sw a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.rv-new .rv-r{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.rv-new .rv-row{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 var(--s3)}
.rv-new .rv-row label{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 14px;border:1px solid var(--line);border-radius:18px;
  background:var(--bg);color:var(--ink);font-size:14px;font-weight:600;cursor:pointer;white-space:nowrap}
.rv-new .rv-row label small{font-weight:500;color:var(--muted)}
.rv-new .rv-subs{display:none}
.rv-new .kind{max-width:100%;white-space:normal;text-transform:none;letter-spacing:0;font-size:13px;line-height:1.3;border-radius:12px}
.rv-new .kind.o{background:transparent;box-shadow:inset 0 0 0 1px currentColor}
.rv-new .lk-grid .card b{font-size:18px}
@media (max-width:760px){.rv-new .rv-row.rv-tops{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}}
</style>
<script src="{{ '/assets/reportsview.js' | relative_url }}"></script>

<nav class="subtabs doc-tabs" aria-label="Documents or Archive"><a href="{{ '/documents/' | relative_url }}" aria-current="page">Documents</a><a href="{{ '/documents/archive/' | relative_url }}">Archive</a></nav>
<style>.doc-tabs{margin:var(--s3) 0 var(--s4)}.fld-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,160px),1fr));gap:var(--s2);margin:var(--s3) 0 var(--s5)}.fld-grid .btn.fld{flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;min-width:0;min-height:64px;padding:var(--s2) var(--s3);text-align:left}.btn.fld b{font-size:var(--fs-2);line-height:1.25}.btn.fld small{font-weight:400;font-size:var(--fs-0);color:var(--muted)}.btn.fld:hover{border-color:var(--accent)}.btn.fld:focus-visible{outline:2px solid var(--accent);outline-offset:2px}</style>

<nav class="fld-grid" aria-label="Folders"><a class="btn fld" href="{{ '/documents/pywidget/' | relative_url }}"><span id="pywidget-plan"></span><span id="pywidget-research"></span><span id="pywidget-design"></span><span id="pywidget-release"></span><b>Pywidget</b><small>5 folders · 492 documents</small></a><a class="btn fld" href="{{ '/documents/restructuring/' | relative_url }}"><b>The Restructuring</b><small>2 folders · 25 documents</small></a><a class="btn fld" href="{{ '/documents/reports/' | relative_url }}"><span id="reports"></span><b>Reports</b><small>71 documents</small></a><a class="btn fld" href="{{ '/documents/company/' | relative_url }}"><span id="company"></span><b>Company</b><small>3 documents</small></a><a class="btn fld" href="{{ '/documents/operations/' | relative_url }}"><b>Operations</b><small>141 documents</small></a><a class="btn fld" href="{{ '/documents/write-ups/' | relative_url }}"><span id="write-ups"></span><b>Write-ups</b><small>2 documents</small></a></nav>

<div class="ix">

<h2 id="newest">Newest documents</h2>
<p class="meta">By the date each document gives.</p>
<div class="cards"><a class="card" href="{{ '/documents/company/t-6162-b-idle.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Odalys</span><span>Day 39 · Sun Nov 29</span></span><b>T-6162: why Jeremy's account (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b) stopped and stays idle</b><p>Odalys, 11-29. Investor an Investor #392 c7255036046 (6:19 AM ET): "fix root cause". Also answers T-6109 (the 1:35 AM ET freeze line, same spell) and…</p></a><a class="card" href="{{ '/documents/company/t-6105-inbox-delay.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Odalys</span><span>Day 39 · Sun Nov 29</span></span><b>T-6105: why Evan's messages waited over an hour (11-28/29), and the fix</b><p>The coordinator session (the one session that answers the Investors while COORD is on) was told to end at 11:13 PM because its context was too big…</p></a><a class="card" href="{{ '/documents/pywidget/t6054-846a74dd-pernille.html' | relative_url }}"><span class="meta"><span class="kind grey">Review</span><span>Pernille</span><span>Day 39 · Sun Nov 29</span></span><b>Review of T-6054 at c6e2e0cde3..30d2e1db76 (Ines's B'): new text forgets an old run's marker</b><p>The marker is no longer empty in shipping builds. I checked what reads it. logMarkerDemotion only reads judged, stuck and figures. markStuck decodes…</p></a><a class="card" href="{{ '/documents/pywidget/t4193-793448a407-odalys.html' | relative_url }}"><span class="meta"><span class="kind grey">Review</span><span>Odalys</span><span>Day 39 · Sun Nov 29</span></span><b>Review of 793448a407: T-5304 and T-5305 (partial), the run lock's hold bounded and the waits on a steady clock</b><p>The <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> limit, its expiry and the clock change are correct as written, and no finding is a defect in the shipped path. Two are gaps against what s7…</p></a><a class="card" href="{{ '/documents/pywidget/patterns.html' | relative_url }}"><span class="meta"><span class="kind grey">Design</span><span>Wrenna</span><span>Day 38 · Sat Nov 28</span></span><b>Where the buttons go: the patterns behind pywidget's seven screens and the new-project chooser (T-6068)</b><p>What this is. A research note, not a mockup. Each section names the patterns that apply to one screen, where each pattern comes from, and what I…</p></a><a class="card" href="{{ '/documents/pywidget/ui-review-readme.html' | relative_url }}"><span class="meta"><span class="kind grey">Design</span><span>Maren</span><span>Day 38 · Sat Nov 28</span></span><b>UI review: where the buttons go on pywidget's screens (T-6068)</b><p>Maren (assembler), with Ines, Pernille and Wrenna, 2026-11-28. Asked by an Investor on #325 (c7249905259, 10:12 PM ET: a UI/UX investigation that…</p></a></div>

<p class="meta"><span id="hunt"></span><span id="best-ideas"></span><span id="method-v2"></span><span id="v2-rulings"></span><span id="hunt-funnel"></span><span id="hunt-looked"></span><span id="hunt-notes"></span><span title="A memo that proposes one idea to the Investors as the product. Only a B or better becomes one.">Pitches</span>, the idea hunt and the Day 1 and 2 market research stopped on 2026-10-25: <a href="{{ '/documents/archive/' | relative_url }}">Archive</a>, <a href="{{ '/documents/hunt/' | relative_url }}">the idea hunt at a glance</a>, the <a href="{{ '/documents/ideas/' | relative_url }}">Ideas library</a>.</p>

<p class="meta" id="held">18 documents stay off the public site; each folder names its own with the reason.</p>

</div>
