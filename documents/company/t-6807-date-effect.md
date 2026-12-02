---
layout: "default"
title: "T-6807: draft reply to an Investor on #325 (the date effect of Edit Widget in 1.0)"
section: "documents"
description: "Evan, the plan for your 1:09 PM &quot;do it&quot; is written, and the build is on the board as 14 steps (T-6818 to T-6831, under T-6808). Maren&#x27;s drawing is documents/app/project-screen.md; the plan is section 23 of the Builder&#x27;s\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6807-date-effect.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 42 · Wed Dec 2</span><span><code>ops/plans/T-6807-date-effect.md</code></span></div><h1>T-6807: draft reply to an Investor on #325 (the date effect of Edit Widget in 1.0)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Draft for the Operator to post on #325, answering c7354015890 (1:09 PM ET, 2026-12-02). Not posted by the company.
Figures: ADR-008 section 23.8. Release row as of 12-01: `ops/milestones.json`.

---

Evan, the plan for your 1:09 PM "do it" is written, and the build is on the board as 14 steps (T-6818 to T-6831, under T-6808). Maren's drawing is `documents/app/project-screen.md`; the plan is section 23 of the Builder's record (ADR-008). The settings Page docs, the tap and button settings docs, the app guide and the open tasks that change are updated.

**Date effect.** Edit Widget on the Home Screen in 1.0 is about 1.5 weeks of work (1 to 3). The three-part screen and the one-part skip are about 0.25 weeks net, because they replace work already planned. Together, if Edit Widget is built, the likely release moves from Tue, July 13, 2027 to about Sun, July 25, 2027. The range moves from April 4 to December 6, 2027 to April 11, 2027 to January 1, 2028; the late end assumes every part runs long at once. If Edit Widget is left out, only the half-day check stays, and the likely release moves from Tue, July 13, 2027 to about Thu, July 15, 2027; the range from April 4 to December 6, 2027 to April 5 to December 12, 2027. These are our estimates, not measured yet; the release row changes only when Ines accepts them.

**Two things iOS may not allow, which we will check first (T-6825):**
1. The Edit Widget card is one list that iOS draws, with no section headings. We have not yet checked whether "what a tap or a button does" can be offered there. If it can't, Edit Widget is left out, by your 2:14 PM rule.
2. You approved one place for a widget's settings. The app can read what someone picked in Edit Widget but cannot change what that card shows. So a change made in the app may not show up in the card. Your 2:14 PM rule settles this: if iOS can't keep the card and the app's Settings in step both ways, Edit Widget is left out of 1.0.

The first build step (T-6825, a check on the Simulator) answers both.

**One question:** your rule says a project with only one widget, page or extension opens straight on it. We have read "extension" as a Script or a Shortcuts action: something in the project that runs outside a widget or a page. So a project with only a Script would open straight on its file. Is that what you meant?
{% endraw %}

</div>
