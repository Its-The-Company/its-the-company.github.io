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
  background:var(--bg);color:var(--ink);font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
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

<nav class="fld-grid" aria-label="Folders"><a class="btn fld" href="{{ '/documents/amper/' | relative_url }}"><span id="pywidget-plan"></span><span id="pywidget-research"></span><span id="pywidget-design"></span><span id="pywidget-release"></span><b>Amper</b><small>6 folders · 724 documents</small></a><a class="btn fld" href="{{ '/documents/restructuring/' | relative_url }}"><b>The Restructuring</b><small>2 folders · 25 documents</small></a><a class="btn fld" href="{{ '/documents/reports/' | relative_url }}"><span id="reports"></span><b>Reports</b><small>132 documents</small></a><a class="btn fld" href="{{ '/documents/company/' | relative_url }}"><span id="company"></span><b>Company</b><small>3 documents</small></a><a class="btn fld" href="{{ '/documents/operations/' | relative_url }}"><b>Operations</b><small>324 documents</small></a><a class="btn fld" href="{{ '/documents/write-ups/' | relative_url }}"><span id="write-ups"></span><b>Write-ups</b><small>4 documents</small></a></nav>

<div class="ix">

<h2 id="newest">Newest documents</h2>
<p class="meta">By the date each document gives.</p>
<div class="cards"><a class="card" href="{{ '/documents/company/t-7148-handoff.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Day 265 · Tue Jul 13</span></span><b>T-7148 Controls: where slice 1 left off (Igniem, Fri 2026-12-04)</b><p>The plan is ops/plans/pywidget/controls.md (T-4842). Read its s3 (settings), s4 (where the script runs), s9 (C0 to C5) and s13 (C0's answers). This…</p></a><a class="card" href="{{ '/documents/company/builder-ready.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span></span><b>The Builder, ready for the full test of editing a widget</b><p>The company's next main milestone until every row is done (Investor an Investor, #503 c8074096453, 2:02 PM ET 12-25: "Keep this plan as a core goal…</p></a><a class="card" href="{{ '/documents/company/t-14914-handoff.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span></span><b>T-14914: what <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a3 still owes (Igniem, 12-31 3 PM ET)</b><p>Main's decision of 2:33 PM ET (board_notes/T-14914.md): the signed version on T-14892-on-main-2 (0816357de29) does the failed run on the folded…</p></a><a class="card" href="{{ '/documents/company/t-13894-handoff.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span></span><b>T-13894: make every widget possible in the Builder</b><p>Go on from /Volumes/SANDISK SSD/company-scratch/builder-owner/state.md; the rules are in /Volumes/SANDISK…</p></a><a class="card" href="{{ '/documents/company/t-13009-handoff.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span></span><b>T-13009, the same parts across sizes: Storage written, never seen on a Simulator</b><p>It was taken off because it changes how Storage at Medium is laid out and nobody has seen that drawn. No test was red.</p></a><a class="card" href="{{ '/documents/company/t-12808-handoff.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span></span><b>T-12808, the theme button out of the Builder: written and reviewed, its last tests not run</b><p>The session ran out of time waiting for test places on the MacBook, and for about ten minutes the Company SSD did not answer. No test was red…</p></a></div>

<p class="meta"><span id="hunt"></span><span id="best-ideas"></span><span id="method-v2"></span><span id="v2-rulings"></span><span id="hunt-funnel"></span><span id="hunt-looked"></span><span id="hunt-notes"></span><span title="A memo that proposes one idea to the Investors as the product. Only a B or better becomes one.">Pitches</span>, the idea hunt and the Day 1 and 2 market research stopped on 2026-10-25: <a href="{{ '/documents/archive/' | relative_url }}">Archive</a>, <a href="{{ '/documents/hunt/' | relative_url }}">the idea hunt at a glance</a>, the <a href="{{ '/documents/ideas/' | relative_url }}">Ideas library</a>.</p>

<p class="meta" id="held">28 documents stay off the public site; each folder names its own with the reason.</p>

</div>
