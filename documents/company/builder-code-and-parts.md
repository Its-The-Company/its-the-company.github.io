---
layout: "default"
title: "The Builder&#x27;s code and parts (plan mode with Evan, #503, 12-11)"
section: "documents"
description: "Edit a Builder widget&#x27;s Python easily beside its Layers, without edits that break the Builder&#x27;s structure and without turning the Builder off; and move between a project&#x27;s widgets and Pages in one Builder."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/builder-code-and-parts.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/builder-code-and-parts.md</code></span></div><h1>The Builder's code and parts (plan mode with Evan, #503, 12-11)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Operator, 8:40 PM ET 12-11. Evan's feedback in plan mode (#503 c7641206455, 8:25 PM ET); his answers c7641348847
(8:33 PM ET) and c7641389819 (8:35 PM ET), to the questions c7641235522 and c7641373812.

## Goal
Edit a Builder widget's Python easily beside its Layers, without edits that break the Builder's structure and without
turning the Builder off; and move between a project's widgets and Pages in one Builder.

## What the answers decided
1. The compiled view (`widget.py`) is always view-only while the Builder is on; hand-editing it starts only after
   "Turn the Builder off" in settings. This narrows the 12-01 <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> (#325 c7330984689, "code stays editable within
   limits"): the warn-on-first-edit road of ADR-008 s9/s22 goes.
2. The Code tab opens the project's files as a list: compiled files read-only, function and helper files editable
   (Shared ones too).
3. A function opened from the Builder goes full screen, the same editor as Code showing only that function's file,
   with Run, its console (prints) and a live widget preview.
4. A rename changes the name everywhere in the project (calls, the Builder's bindings, other widgets and Pages), and
   lists the places first.
5. One Builder per project: a picker of its parts (each widget, each Page) at the top; the size swipe stays inside one
   widget (Q1 B of the second round, not a flat strip).
6. Maren mocks up all five, iPhone 17e and iPad, and posts them on #503 before any building (Q2 A).

## Steps (board lines)
- T-8258 [design] Maren: the mockups, posted on #503. Nothing below starts before Evan has seen them.
- T-8259 [design] Idris: ADR-008's amendment for 1 to 5 (supersedes the s9/s22 first-edit warning).
- T-8260 [build] compiled view read-only; "Turn the Builder off" in settings.
- T-8261 [build] the Code tab's project file list.
- T-8262 [build] one function full screen with Run, console and live preview.
- T-8263 [build] project-wide rename, listing the places first.
- T-8264 [build] the parts picker (each widget, each Page), size swipe within a widget.

## Risks (told to Evan, c7641373812)
- A Page is not a size: its own blocks, scrolling, typing; the picker keeps the Layers panel from swapping on a swipe.
- Undo, save and "Builder off" are per part today; the picker keeps them per part, so nothing project-wide is needed yet.
- It redoes part of the 12-02 three-part project screen (ADR-008 s23); Pages' Builder (T-4478) is not built, so the cost is lowest now.
- A function that takes arguments needs sample inputs to Run; the live preview competes for room on the iPhone 17e.
- Python names built at run time (getattr, strings) can't be found by a rename; its list says so.

## Left out
A flat strip of every size and Page (Q1 A, not chosen); any project-wide undo; a new design for Pages' own blocks.
{% endraw %}

</div>
