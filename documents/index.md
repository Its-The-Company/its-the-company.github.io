---
layout: "default"
title: "Documents"
section: "documents"
description: "Every document the company can show in public, in folders: Amper (build plan, research, design and specs, App Store drafts), reports, the Handbook, operations; the Archive keeps the rest."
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

<nav class="fld-grid" aria-label="Folders"><a class="btn fld" href="{{ '/documents/amper/' | relative_url }}"><span id="pywidget-plan"></span><span id="pywidget-research"></span><span id="pywidget-design"></span><span id="pywidget-release"></span><b>Amper</b><small>6 folders · 719 documents</small></a><a class="btn fld" href="{{ '/documents/restructuring/' | relative_url }}"><b>The Restructuring</b><small>2 folders · 25 documents</small></a><a class="btn fld" href="{{ '/documents/reports/' | relative_url }}"><span id="reports"></span><b>Reports</b><small>129 documents</small></a><a class="btn fld" href="{{ '/documents/company/' | relative_url }}"><span id="company"></span><b>Company</b><small>3 documents</small></a><a class="btn fld" href="{{ '/documents/operations/' | relative_url }}"><b>Operations</b><small>314 documents</small></a><a class="btn fld" href="{{ '/documents/write-ups/' | relative_url }}"><span id="write-ups"></span><b>Write-ups</b><small>4 documents</small></a></nav>

<div class="ix">

<h2 id="newest">Newest documents</h2>
<p class="meta">By the date each document gives.</p>
<div class="cards"><a class="card" href="{{ '/documents/company/t-7148-handoff.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Day 265 · Tue Jul 13</span></span><b>T-7148 Controls: where slice 1 left off (Idris, Fri 2026-12-04)</b><p>The plan is ops/plans/pywidget/controls.md (T-4842). Read its s3 (settings), s4 (where the script runs), s9 (C0 to C5) and s13 (C0's answers). This…</p></a><a class="card" href="{{ '/documents/company/testers-send-widgets.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Maren</span><span>Day 70 · Wed Dec 30</span></span><b>Sending widgets, changing premades, and going back</b><p>T-14814. Drawn by Maren, December 30, 2026, for Evan's decision (#688, 1:14 AM ET) and Jeremy's question about history (#688, 2:30 AM ET). Nothing…</p></a><a class="card" href="{{ '/documents/company/umbrellas-dissolved.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Ines</span><span>Day 70 · Wed Dec 30</span></span><b>Group tasks dissolved</b><p>On December 30 the board had 771 open lines. 412 of them were part of another line, and 18 lines had others under them. Nine of the 18 were only a…</p></a><a class="card" href="{{ '/documents/company/python-components.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Maren</span><span>Day 70 · Wed Dec 30</span></span><b>Components: what they are, and saving your own</b><p>Each one you add is its own. Changing it changes nothing else. To change the saved Flower, you save it again under the same name; the button says…</p></a><a class="card" href="{{ '/documents/company/ux-tests.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Day 70 · Wed Dec 30</span></span><b>Automated UX tests on the company iPhone (plan)</b><p>Operator, Sat 12-19, 5:4x PM ET. Asked by Evan in the Mac mini session (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of 12-19 5:45 PM in log/rulings.md): "It is important to introduce…</p></a><a class="card" href="{{ '/documents/amper/text-options-row.html' | relative_url }}"><span class="meta"><span class="kind grey">Design</span><span>Maren</span><span>Day 70 · Wed Dec 30</span></span><b>A Text's options in three rows, so its Words stay in sight</b><p>Maren, 27 December 2026, T-14091. It changes how an open Text's options are arranged in the Builder. No option is taken away.</p></a></div>

<p class="meta"><span id="hunt"></span><span id="best-ideas"></span><span id="method-v2"></span><span id="v2-rulings"></span><span id="hunt-funnel"></span><span id="hunt-looked"></span><span id="hunt-notes"></span><span title="A memo that proposes one idea to the Investors as the product. Only a B or better becomes one.">Pitches</span>, the idea hunt and the Day 1 and 2 market research stopped on 2026-10-25: <a href="{{ '/documents/archive/' | relative_url }}">Archive</a>, <a href="{{ '/documents/hunt/' | relative_url }}">the idea hunt at a glance</a>, the <a href="{{ '/documents/ideas/' | relative_url }}">Ideas library</a>.</p>

<p class="meta" id="held">27 documents stay off the public site; each folder names its own with the reason.</p>

</div>
