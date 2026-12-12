---
layout: "default"
title: "Edit with AI, re-scoped: in the Builder&#x27;s panel and across the app (plan mode with Evan, #503, 12-11)"
section: "documents"
description: "Edit with AI stops being an overlay on the Builder. It becomes a feature of the whole app: scoped to the project you are in, and app-wide outside one, with a list of its sessions across projects."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/ai-everywhere.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/ai-everywhere.md</code></span></div><h1>Edit with AI, re-scoped: in the Builder's panel and across the app (plan mode with Evan, #503, 12-11)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Operator, 9:05 PM ET 12-11. Evan's message in plan mode, #503 c7641743981 (8:54 PM ET). His answers: c7641812525
(8:57 PM ET) to the questions c7641763628, and c7641859941 (9:00 PM ET) to c7641819384.

## Goal
Edit with AI stops being an overlay on the Builder. It becomes a feature of the whole app: scoped to the project
you are in, and app-wide outside one, with a list of its sessions across projects.

## What the answers decided
1. One AI button in the top bar of every main screen. Inside a project it opens that project's session; outside one
   it opens an app-wide session.
2. In the Builder, the button swaps the Layers or Code panel for the chat, with the stage still showing above. Layers,
   Code or the button again returns to the tab you were on. No second layer of scrolling.
3. Outside a project it creates projects, renames them and files them into folders at once, with Undo. Deleting and
   any settings change ask first.
4. Settings: it changes PyWidget's own settings (asking first). For iOS settings it opens the right page and says
   what to change; iOS does not let an app change them.
5. A Sessions list in the chat shows each project's session with its state (working, waiting, done). Tapping one
   opens its project. Sessions run while PyWidget is open, and resume when it is opened again (iOS pauses an app's
   work soon after it leaves the screen).
6. Searching the Gallery is one of the app-wide session's tools (Evan's message).

Unchanged: Pro only, the person's own Anthropic key, requests straight from the phone to Anthropic, Claude runs no
code (ai-edit.md, T-7102).

## Steps (board lines)
- T-8258 [design] Maren: mockups (iPhone 17e and iPad), posted on #503 before building. (T-8265 was combined into it
  on Evan's word, #503 c7641908821, 9:03 PM ET.)
- T-8266 [build] the Builder's panel swap (2).
- T-8267 [build] the top-bar button on every main screen and the app-wide session (1).
- T-8268 [build] the app-wide tools: create, rename, folders with Undo; delete asks first; Gallery search (3, 6).
- T-8269 [build] settings: PyWidget's own (asking first) and the iOS settings page (4).
- T-8270 [build] the Sessions list (5).

## Debugging with the AI (Evan, #503 c7642058675, 9:11 PM ET)
- T-8273 [build] the project's session reads its own widgets' measurements (runs, Button routes, taps), in every build.
- T-8274 [build] it asks the person to tap a widget Button on the Home Screen and reads the taps when PyWidget opens again.
- T-8277 [build] for every user (Evan, #503 c7642298437, 9:24 PM ET; replaced the Developer-mode-only T-8275), it reads
  everything PyWidget records about itself on the phone and writes findings for the developers; the person reads them
  first and shares them from the share sheet if they choose. It cannot read the app's Swift source: that is not on the phone.

## Risks
- An app-wide agent can change every project. Undo for create, rename and folders is needed from the first build;
  deleting asks.
- Several sessions at once cost the person's own key more; the Sessions list shows which are working.
- The Builder's room on the iPhone 17e is already tight (T-8255); the chat must fit the same panel.

## Left out
Changing iOS settings; running sessions while PyWidget is closed; any change to who pays (still the person's key).
{% endraw %}

</div>
