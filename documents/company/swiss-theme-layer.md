---
layout: "default"
title: "Swiss as the app&#x27;s look for now, through a theme layer (plan)"
section: "documents"
description: "Give the app one theme layer that every screen reads, and make Swiss editorial its default look for now. A later big-picture choice of look should then mostly mean new values, not rebuilt screens."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/swiss-theme-layer.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 39 · Sun Nov 29</span><span><code>ops/plans/swiss-theme-layer.md</code></span></div><h1>Swiss as the app's look for now, through a theme layer (plan)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Operator, 2026-11-29 12:3x PM ET. Plan mode with an Investor on #325: the ask is c7259545276 (12:15 PM ET), the company's questions are c7259638365 (12:22 PM ET), and the answers are c7259685913 (12:25 PM ET).

## The goal
Give the app one theme layer that every screen reads, and make Swiss editorial its default look for now. A later big-picture choice of look should then mostly mean new values, not rebuilt screens.

## What the answers decided
- **Q1, A:** build the theme layer first, then put Swiss on every screen through it.
- **Q2, A:** Swiss is approved as the default look until the Investors choose; Paper and Studio stay as themes. Recorded in `creative/approved.md` item 10.
- **Q3, A:** the mockups' signal-red accent; dark mode in Studio's black and dark greys.
- **Q4, A:** no design skill is installed. Maren reads Impeccable's iOS reference text (Apache-2.0, read only) and Apple's Human Interface Guidelines instead.
- **Jeremy's note on Q1** ("would this make our lives difficult in the long run?"): answered in the closing reply. The theme layer is the long-term part. Swiss is its first set of values, and the parts that wouldn't carry over are named under Risks.

## Today
Colours already come from 145 named colour sets, and most text uses system styles. Spacing, type sizes, corner shapes and rules are set screen by screen. The Swiss values are in `pywidget/docs/design/new-look/swiss.py`: a four-column grid between 16 pt margins with 10 pt gutters, large flush-left titles, signal red #C8281D on white in light mode, and a lighter red on near-black in dark mode.

## Steps (one board line each)
1. **T-6218, Maren: the Swiss token sheet.** Every value the layer needs (colours light and dark, type scale, spacing, radii, rules, grid), taken from swiss.py, with dark mode moved to Studio's black and dark greys, and a contrast table (4.5:1 for text). Also Paper and Studio's current values in the same shape.
2. **T-6219, Idris: the theme layer.** One theme value in the SwiftUI environment holding the tokens, with Paper, Studio and Swiss as three sets. The Swiss grid and title styles are layout pieces kept in one place, so another look can replace them without touching screens. Nothing on screen changes in this step.
3. **T-6220, Idris: Projects and the Gallery** read the layer, with Swiss as the default.
4. **T-6221, Idris: the editor with its run card, and Settings** read the layer.
5. **T-6222, Maren: the screen review.** Each moved screen checked against Apple's guidelines and Impeccable's iOS notes, on the iPhone 17e Simulator, light and dark. Screenshots go to #325.
The Builder (T-4477) and Pages (T-4478) use the layer from their first screen; that is part of their own steps, not new lines.

## Risks
- **What wouldn't carry over to another look:** Swiss's grid and its large titles move a few things by a few points. Those layout pieces, the app guide's pictures and any picture-based tests would be redone if the final look differs. The pictures would be redone at release anyway.
- **Sunk cost:** a look that's already built can make the final choice feel decided. The look picker ([`ops/plans/look-picker.md`](look-picker.html)) stays the place to compare.
- **App work first:** these lines take P1 like any Investor request and do not displace Foundations, the Builder or Pages.

## Left out
The icon, the name and the App Store page; Risograph and the other directions as built themes; any design skill installed in Claude Code.
{% endraw %}

</div>
