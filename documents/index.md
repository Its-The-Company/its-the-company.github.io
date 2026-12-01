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

<nav class="fld-grid" aria-label="Folders"><a class="btn fld" href="{{ '/documents/pywidget/' | relative_url }}"><span id="pywidget-plan"></span><span id="pywidget-research"></span><span id="pywidget-design"></span><span id="pywidget-release"></span><b>Pywidget</b><small>5 folders · 506 documents</small></a><a class="btn fld" href="{{ '/documents/restructuring/' | relative_url }}"><b>The Restructuring</b><small>2 folders · 25 documents</small></a><a class="btn fld" href="{{ '/documents/reports/' | relative_url }}"><span id="reports"></span><b>Reports</b><small>75 documents</small></a><a class="btn fld" href="{{ '/documents/company/' | relative_url }}"><span id="company"></span><b>Company</b><small>3 documents</small></a><a class="btn fld" href="{{ '/documents/operations/' | relative_url }}"><b>Operations</b><small>147 documents</small></a><a class="btn fld" href="{{ '/documents/write-ups/' | relative_url }}"><span id="write-ups"></span><b>Write-ups</b><small>3 documents</small></a></nav>

<div class="ix">

<h2 id="newest">Newest documents</h2>
<p class="meta">By the date each document gives.</p>
<div class="cards"><a class="card" href="{{ '/documents/pywidget/t-4673-mta-terms.html' | relative_url }}"><span class="meta"><span class="kind grey">Research</span><span>Pernille</span><span>Day 41 · Tue Dec 1</span></span><b>The MTA's data feed terms, read for Day phases (T-4673; plan ops/plans/T-4672-showcase-premades.md s4.4)</b><p>T-4673 stops at the terms (plan s4.4 item 4). Nothing in the build may fetch a feed from an MTA host. The</p></a><a class="card" href="{{ '/documents/company/t-4182-handoff.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Idris</span><span>Day 41 · Tue Dec 1</span></span><b>T-4182 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a, 2026-12-01 afternoon, Idris)</b><p>Rewritten at the end of the 12:43-2:50 PM ET session (branch personal/a from main 2db542e03b). MERGE POINT: yes (by time, 121 min) with 3 of 8 steps…</p></a><a class="card" href="{{ '/documents/company/link-audit-2026-12-01.html' | relative_url }}"><span class="meta"><span class="kind blue">Plan</span><span>Odalys</span><span>Day 41 · Tue Dec 1</span></span><b>Link audit of the open app lines, 2026-12-01 (T-6655)</b><p>Odalys, for Investor an Investor #325 c7314172068 (9:23 AM ET 12-01): "I want to remove all arbitrary links to preserve an effective, simplified…</p></a><a class="card" href="{{ '/documents/pywidget/build10-steps-location-413.html' | relative_url }}"><span class="meta"><span class="kind grey">Research</span><span>Pernille</span><span>Day 41 · Tue Dec 1</span></span><b>Build 10 on an iPhone: steps, location and the two test widgets (T-4188, T-5658, T-5661; issue #413)</b><p>Checked by Pernille, 2026-12-01, from Evan's screen recording of build 10 (TestFlight, internal; built from main 3d715a3b58), iPhone 15, iOS 27.2.1…</p></a><a class="card" href="{{ '/documents/pywidget/build10-phone-test-412.html' | relative_url }}"><span class="meta"><span class="kind grey">Research</span><span>Idris</span><span>Day 41 · Tue Dec 1</span></span><b>Build 10 on an iPhone: projects, IDs and widget taps (T-4476, issue #412)</b><p>Checked by Idris, 2026-12-01, from Evan's screen recording of build 10 (TestFlight, internal), tap-test.mp4 (11 min 51 s, 710.6 s, 1180 x 2556), 6:49…</p></a><a class="card" href="{{ '/documents/pywidget/build10-developer-mode-411.html' | relative_url }}"><span class="meta"><span class="kind grey">Research</span><span>Pernille</span><span>Day 41 · Tue Dec 1</span></span><b>Build 10 on an iPhone: Developer mode check (T-4865, issue #411)</b><p>Checked by Pernille, 2026-12-01, from the Investor's screen recording of build 10 (TestFlight, internal). The recording is 4 min 10 s (250.4 s, 1180…</p></a></div>

<p class="meta"><span id="hunt"></span><span id="best-ideas"></span><span id="method-v2"></span><span id="v2-rulings"></span><span id="hunt-funnel"></span><span id="hunt-looked"></span><span id="hunt-notes"></span><span title="A memo that proposes one idea to the Investors as the product. Only a B or better becomes one.">Pitches</span>, the idea hunt and the Day 1 and 2 market research stopped on 2026-10-25: <a href="{{ '/documents/archive/' | relative_url }}">Archive</a>, <a href="{{ '/documents/hunt/' | relative_url }}">the idea hunt at a glance</a>, the <a href="{{ '/documents/ideas/' | relative_url }}">Ideas library</a>.</p>

<p class="meta" id="held">18 documents stay off the public site; each folder names its own with the reason.</p>

</div>
