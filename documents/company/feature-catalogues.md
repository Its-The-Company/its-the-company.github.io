---
layout: "default"
title: "Feature catalogues: widget functions first, then the Builder"
section: "documents"
description: "One place per hard feature that lists every kind of behaviour, every way of building it that was tried or thought of, how each was tested, its odds, and where it stands, so workers stop re-deriving what earlier research\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/feature-catalogues.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 40 · Mon Nov 30</span><span><code>ops/plans/feature-catalogues.md</code></span></div><h1>Feature catalogues: widget functions first, then the Builder</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
From an Investor, #325, 4:55 PM ET 11-30 (plan mode), answers at 5:02 PM ET (c7293271018).

## The goal
One place per hard feature that lists every kind of behaviour, every way of building it that was tried or thought of,
how each was tested, its odds, and where it stands, so workers stop re-deriving what earlier research found, and the
Investors see the state at a glance.

## The assessment (asked in the answer to Q2)
Worth it for widget functions and the Builder; not for the whole app.
- For: animation knowledge sits in four research files (widget-animations, widget-animation-limits,
  widget-one-shot-animation, widget-tap-animation), about 1,080 lines, each with its own odds; each new animation task
  starts by re-reading them. The Builder's menus and options are spread over the L17 research note and the board lines
  of three features (T-4476, T-4477, T-4478). One page each cuts that re-reading and lets a reviewer check a claim against one place.
- Against: writing each catalogue costs one or two agent sessions (about $5 to $15 each at today's median of $5.49 a
  run). Upkeep stays small: status colors come from the board without an agent; method text is a paragraph in the
  commit of a step that proves or rules out a method, only on animation and Builder steps (a few percent of those
  steps' cost). The risk is drift: an entry whose step moved but whose text did not; the status tool flags it.
- No slowdown on merges: the status is made in the records round, not in the merge's checks.

## What the answers decided
- Q1 Fable 5.2: on any account, chosen when a task needs it or is asked for, with usage in mind (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> recorded).
  The main session's agents can't choose it until its start maps Fable to 5.2 as the other accounts' do (T-6451).
- Q2 Widget functions (animation first), then the Builder.
- Q3 Status colors made from the board; method text written with the step that proves it.
- Q4 In the site's Documents tab (top-level files in documents/ publish there).
- Q5 Status levels: idea, being built, works in the Simulator, seen on a phone, ruled out.

## Steps
1. T-6451 The main session's starts map Fable to 5.2 (Odalys).
2. T-6452 The widget functions catalogue, animation first (Idris): each kind (looping, one-shot on a tap, timed,
   depending on where it is tapped), each method (frame flipbook, timer and rotation tricks, step clock, Apple's
   change animation), how each was tested, odds, evidence and status, every entry naming the board lines behind it.
3. T-6453 Status colors from the board (Odalys): a small tool reads each entry's board lines and colors it, run in
   the records round; feature packets ask for the method text in the commit that proves or rules out a method.
4. T-6454 The Builder catalogue (Idris): every menu, button and option, the solutions considered, status.

## Risks
- Drift between text and work: the status tool flags an entry whose lines changed since its text did.
- The public site: entries name methods and odds only; no unfixed weakness or private issue text is published.

## Left out
A catalogue of every feature (D) and the public project library, until these two prove their worth.
{% endraw %}

</div>
