---
layout: "default"
title: "The app task graph"
section: "documents"
description: "One picture of the app&#x27;s work that shows what is being built, what can&#x27;t start, and why, so a stuck task or a rule that isn&#x27;t enforced is plain to see. Only app tasks: the other areas get graphs of their own later."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/task-graph.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 40 · Mon Nov 30</span><span><code>ops/plans/task-graph.md</code></span></div><h1>The app task graph</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
From an Investor, #325, 7:12 PM ET 11-30 (plan mode, c7296066375); answers at 7:19 PM ET (c7296191229), recorded in
log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md.

## The goal
One picture of the app's work that shows what is being built, what can't start, and why, so a stuck task or a rule that
isn't enforced is plain to see. Only app tasks: the other areas get graphs of their own later.

## How it is drawn (the answers)
- Rows from top to bottom by "needs": a task that waits on nothing is in the top row, and a task that needs it sits
  below, joined by an edge.
- Bubbles by "part of": a feature bubble holds its steps; a category bubble holds its features; an account bubble holds
  its categories.
- A worker is a label and outline on each task, not a bubble: workers cross features (Q1 A).
- Top row, left to right: free to start; waiting on a file overlap (yellow); held (red). Green: being built, with its
  stage (building, review, merging). Every red names its issue; a red with no issue is the company's fault to fix.
- Finished tasks hidden, shown by a toggle (Q4).
- Desktop and mobile layouts.

## What the answers decided
- Q2 B: feature-level "needs" is removed. A step names the exact task it waits for. Each feature line's needs becomes
  needs on the exact steps that wait, or is dropped where nothing waits (the Builder's steps merged while Foundations
  was open).
- Q3: a live site page, redrawn every 15 minutes. It replaces Home's task list if it shows current work better, else it
  is linked from Home.
- Q5 A: a code-drawn mockup from today's real app tasks is posted on #325 before anything is built.

## Steps
1. T-6492 The mockup (Maren, with the data from the board, features record, areas and in-hand record): desktop and mobile,
   code-drawn SVG, posted on #325.
2. T-6493 Remove feature-level needs (Odalys): move each to the exact steps, refuse it at add, and check it in the sweep.
3. T-6494 The live page (Odalys and Maren), after Evan answers on the mockup.

## Risks
- The page is public: it shows task titles and states only, never a private issue's text or an unfixed weakness.
- Data that is wrong today (stale feature records, T-6482; lines with no Links field, T-6475) shows up wrong in the
  graph until those land.

## Left out
Graphs for the other areas (process, site, research), until the app graph proves itself.
{% endraw %}

</div>
