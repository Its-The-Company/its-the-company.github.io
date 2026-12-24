---
layout: "default"
title: "Review: are the verdicts right?"
section: "documents"
description: "34 of 40 verdicts held, 29 of them in full. Six are wrong (one arguable), all making the Builder look weaker than it is. Five &quot;missing&quot; lists name something not needed."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/review-verdicts.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-widget-from-layers/review-verdicts.md</code></span></div><h1>Review: are the verdicts right?</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, T-12770, 2026-12-24. Forty random rows of `widgets.psv`, checked against the code.

**34 of 40 verdicts held, 29 of them in full.** Six are wrong (one arguable), all making the Builder look weaker than it is. Five "missing" lists name something not needed.

This is from reading the code. For rows marked * I also compiled a small design with no function of the person's own. Nothing was seen on a screen. B is `python/pywidget_builder/`, A is `ios/App/Builder/`.

## Verdict wrong


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Verdict wrong, scrolls sideways" style="--tw:795px" markdown="1">

| Id | Given | Mine | What decides it |
|---|---|---|---|
| n077 times table | python | layers | It never changes: typed Text in Rows, like n244 and n081 |
| n127 phrases * | python | layers | A Next button, and a Text per phrase shown "Only when it is" 0, 1, 2; "0" also matches nothing saved (B `compiler.py:1107-1118`, A `BuilderStateLooks.swift:196`) |
| n216 road-trip card * | python | layers | Sixteen On and off buttons, each with its own saved value. Slow to make; no one-tap clear |
| n006 24-hour ring * | python | layers | Two fixed arcs, and one drawn as far as Sky colours' `day_phase` (B `ready.py:153`, `blocks/shape.py:11`) |
| n061 photo in two tones | no | python | A function may give an Image PNG bytes or a grid of colours (B `blocks/image.py:6-13`). Not tried: reading the photo's file |
| n058 a photo each day * (arguable) | python | layers, for seven | Seven Images, each shown when Last updated's `weekday` is its day (B `ready.py:81`), as of the last run |

</div>


## Missing list wrong


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Missing list wrong, scrolls sideways" style="--tw:585px" markdown="1">

| Id | Not needed | Why |
|---|---|---|
| n200 burndown | many-lines | Two Charts with the same ends line up (B `blocks/chart.py`) |
| n255 two web numbers | many-lines | The same; both ends are in the app (A `BuilderChartSection.swift:100`) |
| n262 Lock Screen moon | follow | A Symbol takes its name from data (B `blocks/symbol.py:24`) |
| n143 umbrella | follow | Show when on a word |
| n214 riddle a day | table | A Setup list item can hold two texts (B `catalog.py:254`) |

</div>


n175 is layers, but not by Displays: the app can't yet give a display a rule (A `BuilderDisplays.swift:8-10`). Show when with Sky colours' `part` "Night" does it.

## The same mistakes elsewhere

Judged from each row's one line, so each needs a look.

1. **A few fixed things chosen or ticked by a tap need no list.** Layers: n207, n224, n100, n132, n147. Arguable: n075, n212, n039.
2. **One thing for each weekday works today.** Layers: n041, n045. Arguable: n021.
3. **Seven things can stand in for "one a day".** If n058 counts, so may quote-card, n072, n079, n087, n089, n094, n103, n148 and n238. Use one rule for all; I would keep them python and say "a week's worth works today".
4. **Follows is named where something else serves.** Layers: n070 (twelve shapes, each shown "At least" its number) and n233 (a Progress bar with a total of 100). n194 needs only web-form.
5. **"No" where a function could draw it.** Python: n060, image-porthole (a picture with clear cells), n086, n123 (an outline from points), n162 (surface-wheel has its gap and is python) and n170 (so do n111 and type-ring-text).
6. **`table` where a Setup list with two texts would do.** word-of-the-day, n025, n072, n078.
7. **The other way: n253 is not layers.** "Open now" compares the time with the hours, and rests on display rules the app doesn't offer. Python, missing now and list-rows.

## What it changes

- Only n200 and n255 name `many-lines`, so nothing in the table needs it.
- "Made today" goes from 120 to about 132: four clear sample rows and nine from 1, 2 and 4 in, n253 out. Counted by hand; `count.py` was not run.
- Rank the five general things again: `today-one` and `table` may lose rows.

## Not checked

Nothing was drawn, so legibility and size are unknown. I read the survey's own design for only two sampled rows, quick-tap and surface-glass. surface-glass stays "no": the drawing code has a material, the Builder has no row for it, and T-12345 asks for a phone check first.
{% endraw %}

</div>
