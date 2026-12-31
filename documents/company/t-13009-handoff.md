---
layout: "default"
title: "T-13009, the same parts across sizes: Storage written, never seen on a Simulator"
section: "documents"
description: "It was taken off because it changes how Storage at Medium is laid out and nobody has seen that drawn. No test was red."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-13009-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 71 · Thu Dec 31</span><span><code>ops/plans/T-13009-handoff.md</code></span></div><h1>T-13009, the same parts across sizes: Storage written, never seen on a Simulator</h1><div class="byline"><span>By Pernille, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Operator, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a, 31 December 2026, 10:50 AM ET. The change is `ops/plans/T-13009-handoff.patch`, one commit by Pernille
(d8cadd4e0d5, made on 8faa14a7708 and taken off the branch again). Nothing of it is on main:

    git am --3way ops/plans/T-13009-handoff.patch

It was taken off because it changes how Storage at Medium is laid out and nobody has seen that drawn. No test was red.

## What it does (Storage only)

- Layers go from six levels to four, 137 layers to 133. The Extra Large left column names its own width and holds its two
  stamp rows itself. Medium's ring and words are two layers of the widget, the words with 120 points of left padding (the
  ring's 104 and the 16 between).
- `test_premade_builder.py` holds each size's drawn pieces to hashes made from the design at 8faa14a7708, and the depth to
  four. Pernille reports both go red with the old design. 304 tests ran, all OK, 4 skipped.
- The hashes compare the pieces drawn, not where they land, so they can't settle the padding.

## What is left for Storage

1. The iPhone 17e Simulator: Storage's Layers before and after, and Storage at Medium before and after, side by side.
2. `PremadeDesignsTests`, not run.
3. A review by someone who didn't write it. None was made.
4. The docs paragraph in the patch ends "Not yet seen on a Simulator": change it once it has been.

The first try waited behind three other checks for the MacBook. Its job, J-20261231-1018-land-chk-a5ab71-2-10ec41, was
unfinished when the run was stopped at 10:45 AM ET. The log names one failure, a Pro store test nobody asked for: the
MacBook's warm-up test, T-14826.

## What the line asks that Pernille found the format can't do today

Pernille's findings, from reading the code; nobody has checked them a second time.

- **No part can be a linked component yet.** Get gives a ready-made widget's copy no `components/` files
  (`GalleryGet.swift`), and `BuilderLinked.shipped` is false (T-9995).
- **Linking doesn't lower the depth.** A linked part's layers are still ordinary layers in the widget.
- **Distance (6 levels, 124 layers), Steps (6, 105) and Sun and moon (6, 175)** are unchanged. Pernille says they need a
  new block form, in the compiler and in Swift, to reach level four with the same picture.
{% endraw %}

</div>
