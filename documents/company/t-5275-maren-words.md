---
layout: "default"
title: "T-5275: the two lane sentences, for Maren to read as a pair"
section: "documents"
description: "Both sentences can reach the same person for the same script. The send line shows in the console when a send keeps a widget in PyWidget&#x27;s lane. The import line shows on the first widget run when a late scan or the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-5275-maren-words.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/T-5275-maren-words.md</code></span></div><h1>T-5275: the two <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> sentences, for Maren to read as a pair</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Asked by Idris, 2026-12-06, from Pernille's T-5215 M2 (pywidget/docs/reviews/t4181-e8df7e0c-pernille.md). Nothing
here is approved yet. This page holds the question; Maren's answer goes on the T-5275 board line and below.

## Why a pair

Both sentences can reach the same person for the same script. The send line shows in the console when a send keeps a
widget in PyWidget's lane. The import line shows on the first widget run when a late scan or the extension's finder
meets an import a widget can't use on its own; the widget then moves to PyWidget by itself (`refused_import`). Pernille
asked for the two to be read together, so that they say the same thing in the same words.

## The two sentences, as the code holds them now

Both are in `pywidget/ios/App/Runtime/_pywidget_runtime/lane.py`, `MESSAGES`. `%s` is the module as the script wrote it
(`ssl`, `pywidget.http`, `csv`).

1. **Send line** (`lane_send`), after a send:
   "This widget updates when PyWidget runs it, not on its own, because it uses ssl. The script was still sent."
   Maren approved this one alone on 2026-11-21 (commit 1156e09928). It is unchanged.
2. **Import line** (`lane_import`), at the first widget run, and from the save-time scan:
   "csv can't be used in a widget that runs on its own, so this widget updates when PyWidget runs it instead."
   New in T-4836. It replaces "csv can't be used in a widget that runs on its own. Remove the import, or set "lane"
   to "app" in pywidget.json.", which asked for an edit to a file the app can neither make nor edit.

## What to answer

- Approve both as written, or give the words to change. Idris then updates lane.py and the tests that pin them
  (`pywidget/tests/bridge/test_lane.py`; `pywidget/ios/Tests/SendLaneTests.swift` pins "because it uses" and "This
  widget updates").
- One question of my own: the import line starts with the module's name, so its first word is lower case ("csv
  can't..."). The send line puts the module at the end. Should the import line follow it ("This widget updates when
  PyWidget runs it, because csv can't be used in a widget that runs on its own.")?

## Still open on T-5275 after the answer

- Seen on the iPhone 17e Simulator: sending a script that imports ssl prints the approved sentence.
- pywidget/docs/how-it-works/script-to-home-screen.md quotes it.
- No lane-on TestFlight build carries the draft until then.
{% endraw %}

</div>
