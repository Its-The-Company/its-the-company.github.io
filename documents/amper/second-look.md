---
layout: "default"
title: "Second look at the changed parts"
section: "documents"
description: "Stands with changes. Tracing and the names hold. &quot;169 found, none wrong&quot; doesn&#x27;t."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/second-look.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-python-to-layers/second-look.md</code></span></div><h1>Second look at the changed parts</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**Stands with changes.** Tracing and the names hold. "169 found, none wrong" doesn't.

## High

1. **Four of the 169 are wrong.** I reran the harness and read every pair. `music_player` `HStack#1` and `Spacer#1`: Small's went to Medium's. `groceries_by_aisle` `Spacer#2`: Large's went to Medium's, after a small edit. `steps_bars` `HStack#1`: the bars went to the weekday letters. In `card_classes`, four places became two, so the Done card's change paints every card.
   Mend: ask when two places meet or a place's sizes change; correct the claim.
2. **Short edits move a change silently.** I exchanged High and Low in `ui.Text(deg(HIGH)).bold()`: "4 of 4 found", changes swapped. `Hole` drops every call's words, not only drawing calls'. Two neighbouring labels reworded did the same. By what it draws, a low of 9 went to a gust of 9.
   Mend: blank only `ui.` calls (tried: fixes the exchange, not the bars); ask about reworded neighbours and figures matching in one scene only.
3. **Edits in helper files aren't seen.** Places can name `parts.py`; `follow` compares the main file only. A text put first in the helper left `Text#1` on the wrong text. None of the 20 edits touches a helper.
   Mend: fingerprint and compare each file.

## Medium

4. **Outside edits can't be followed as tried.** `follow` finds a renamed function by its old lines; section 2 keeps only fingerprints.
   Mend: match functions by their calls, and test without the old text.
5. **Size on a symbol.** Read in `TreeNodes.swift`: a symbol's size is its font's, so a frame changes only the space. Type and Size also write the same `font`.
   Mend: Size sets a symbol's font; say how the two combine.
6. **Colour on stacks, spacers and dividers has no rule.** On a stack it reaches the pieces inside, against measure 3. A divider ignores it (read in the code).
   Mend: say which kinds offer Colour.
7. **The task order has a circle.** Part A, after tasks 1 to 4, needs "every hidden edit said", which task 9 builds. Task 3 takes `places.py` from `follow.py`, but the drawing step (56 of the 169) is only in `try_scripts.py`.
   Mend: move that measure to part B; name both files.

## Low

8. `truth_way` misses a name without its kind of piece (planted: 0 mixed) and judges the first scene only.
9. Which edits are small, middling or rewrites isn't recorded.

## Tried and could not break

- `truth_way` can fail. Numbers dropped: 208 places mixed. One name for all: 106 of 106 scripts. Last step only: 51 places.
- Adding a size, a text put first and a moved line came right, as did the 49 `study_dashboard` pairs, by my reading.
- Hidden: 1,263 cases left out, none refused for its layout.
- Every other total I checked agrees with the JSON files. Files named exist, or are marked new.

Not looked at: `blind/edits-2/` (appeared while I worked), the drawings, any iPhone or Simulator.

## Third look, at the mended matching

**<span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">Blind</span> edits, all four sets:** 532 matches. None clearly wrong; one doubtful: `card_classes`' background went from four cards to five, so a change paints Done too.

**My 12 edits, aimed at mistakes:** 25 of 66 wrong, in 10 edits.

- Very likely: `slot` (Low to Wind), `sunset`, `row_funcs` (`low_row` to `wind_row`), `icon_left` (outer stack to inner).
- Likely: `stats_order`, `two_plain` (same code, data exchanged), `pill_jump`, `dot`, `badge_note`.
- Less likely: `lines`.

**Smallest mends. Together all 25 ask, and four good matches are lost (three blind, one mine).**

1. `settle`: a place must still draw a whole text, symbol or word of four letters it drew before. Stops 13, costs `hill_profile` over a comma.
2. `carry`: ask when any step lost its partner. Stops `pill_jump` and the doubtful card.
3. When every word in a helper's call is asked about, ask about its shapes and stacks.
4. A stack must still hold all its found pieces.
5. A changed shape, or a spacer, must keep its stack and the pieces before it. `Hole` hides colours.

Shaped on my own edits; of the blind sets only `edits-4` came after. Not tried: edits in helper files.
{% endraw %}

</div>
