---
layout: "default"
title: "Builder fine-tune pad"
section: "documents"
description: "Moving and resizing a piece on the Builder&#x27;s stage is hard when the finger covers the piece. Like holding the spacebar to move the text cursor, a fine-tune pad separates where the finger is from what it moves: a panel\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/builder-fine-tune-pad.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/builder-fine-tune-pad.md</code></span></div><h1>Builder fine-tune pad</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Asked by an Investor in plan mode, #503 c7639284474 (6:54 PM ET 12-11); questions c7639323635 (6:55 PM ET); answers
c7639416940 (7:00 PM ET).

## The goal

Moving and resizing a piece on the Builder's stage is hard when the finger covers the piece. Like holding the spacebar to
move the text cursor, a fine-tune pad separates where the finger is from what it moves: a panel under the stage shows
the chosen piece's outline, and dragging there moves or resizes the piece on the stage.

## What the answers decided

- **Opening (Q1):** a Fine-tune button beside the chosen piece opens the pad, and it stays until closed (B). Showing it
  always under the stage while a piece is chosen (C) is to be considered if it can be done elegantly: the mockups draw
  both, and the Investors choose from them.
- **Contents (Q2, B):** the piece's outline (drag inside to move, an edge or a corner to resize), nudge arrows of one
  point a tap, and the live size and position.
- **Text (Q3, A):** a text size slider on the pad when the piece is text.
- **Speed (Q4):** try which feels most useful: the same distance as the finger, a quarter of it, and a switch between
  the two. The build keeps the speed in one place so the trial is cheap, and the docs record what each felt like.
- **Mockups (Q5, B):** iPhone and iPad together, before anything is built.

## Steps

1. **Mockups** (Maren): code-drawn frames for the iPhone 17e and an iPad: the pad closed (the Fine-tune button),
   moving, resizing a corner, a text piece with its slider, and option C (always shown). Posted for the Investors; the
   build waits for their look.
2. **Build** (Idris with Maren): the pad as the chosen mockups draw it, over the existing stage model (the drag, the
   resize handles, Keep proportions, zoom, and the X, Y and size steppers already in a layer's row), with the speed
   trial, VoiceOver actions (never drag-only), and the seen check on the iPhone 17e and iPad Simulators.

## Risks

- Room on an iPhone 17e: the stage, the pad and the layer list compete for height; the mockups must show all three.
- Finding it: a button is seen, a gesture is not; option C removes the step but costs room.
- Two ways to move one piece: the stage and the pad must stay in step (one model, not two).

## What it leaves out

Rotation, multi-select and snapping to other pieces (Q2's option C, not chosen) stay out of this plan.
{% endraw %}

</div>
