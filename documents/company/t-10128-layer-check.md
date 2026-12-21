---
layout: "default"
title: "T-10128: the other Components, checked against the Layer rule (Idris, 20 December)"
section: "documents"
description: "The rule (Investor an Investor, #503 c7817683448, 17 December at 2:14 PM ET): a Layer is a basic building block any widget can use (or a very common mix, like a Text Box); a Component is several layers together with a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-10128-layer-check.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-10128-layer-check.md</code></span></div><h1>T-10128: the other Components, checked against the Layer rule (Idris, 20 December)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The rule (Investor an Investor, #503 c7817683448, 17 December at 2:14 PM ET): a **Layer** is a basic building block any
widget can use (or a very common mix, like a Text Box); a **Component** is several layers together with a narrower
purpose. T-10128 moved Pattern to the everyday layers and offered the Patterns premade's seven figures as Components
of one Pattern layer each. The other Components in the Add menu were checked against the same rule. None was moved;
this list is for the Investors to decide.

How each was checked: what placing it adds today (`BuilderAddGroups.componentOrder` in
`pywidget/ios/App/Builder/BuilderAddComponents.swift`; `BuilderMoves.add` for a block, `ready.COMPONENTS` for a
catalog component).

## Really one layer


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Really one layer, scrolls sideways" style="--tw:428px" markdown="1">

| Component | Why it is one layer |
|---|---|
| Board | Placing it adds one `board` block: a grid whose cells your function fills, usable by any grid widget (a calendar, a habit grid, a game). Plan 7.3's Repeat would rebuild it as layers, and only then would it be a Component. |
| Chart | Placing it adds one `chart` block that draws bars, a line or a ring from any list of numbers; any widget with numbers can use it. |
| Progress bar | Placing it adds one `progress` block bound to one value: a basic piece, not a mix. |
| Ring gauge | Placing it adds one `gauge` block, a ring and its number for one value: one piece with its own drawing. |
| Flipbook | Placing it adds one `animation` block, a container whose layers play as frames, as a Row lays its layers out: a container layer. |

</div>


## Components by the rule (kept)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Components by the rule (kept), scrolls sideways" style="--tw:589px" markdown="1">

| Component | Why it is a Component |
|---|---|
| Die | Its data (Dice) plus a Column holding a Value and a Roll button: several layers for one purpose. |
| Online game | Its data (Game Center game) plus a Column of two Values and a Row of three buttons: several layers for one purpose. |
| The seven Pattern figures (T-10128) | Each is one Pattern layer with the figure's numbers, and Sky ridges and Day rose add Sky colours data with it. They are Components because the Investors asked for them to be (a narrow, ready-made use of the Pattern layer), not because they hold several layers. |

</div>


If the Investors agree, moving the five to Layers is a menu change only: the blocks and the design file stay as they
are (plan 4.2).
{% endraw %}

</div>
