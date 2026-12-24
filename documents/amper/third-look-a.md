---
layout: "default"
title: "A third look: 13 more Pages"
section: "documents"
description: "Pernille, 24 December 2026, for T-12769. Read and reasoned; nothing was run on a phone."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/third-look-a.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pages-any/third-look-a.md</code></span></div><h1>A third look: 13 more Pages</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 24 December 2026, for T-12769. Read and reasoned; nothing was run on a phone.

**9 of the 13 are whole and 4 are smaller.** iOS forbids none of what is missing; naming it in rows 7, 12 and 13 brings all four back.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:722px" markdown="1">

| Page | Verdict | What is missing or limits it |
|---|---|---|
| 1 Packing list, 14 Paddle game, 23 Calculator, 39 Flashcards | whole | – |
| 9 Drawing tool | smaller | Saving the drawing alone (1); a slider (2) |
| 10 Pixel art | whole | Python can write this picture itself (3) |
| 12 Pattern maker | smaller | Sliders (2); saving the drawing alone (1) |
| 15 Falling blocks | whole | A sound may come a little late (4) |
| 17 Solitaire | whole | Python draws the drag (5) |
| 41 Trace a letter | whole | The person supplies the letter's points |
| 42 Timeline | whole | Python draws the zoom (5) |
| 49 Piano | smaller | A note that starts as the finger lands (4) |
| 68 Chart to hear and touch | smaller | Touch while VoiceOver is on (6) |

</div>


## Read in the code and the plan

1. Row 10 saves "a Page's picture", buttons and sliders included. Only `free-area.md:44` saves the area alone. Python can't draw the shapes into a file: Pillow isn't in the app (`packages/manifest.toml:139-142`).
2. No row says slider, and Screen 2's Add menu has none (`draw.py:299-300`). Today every tap waits its turn (`ProjectPage.swift:217, 252`); a slider doing that would fall behind the finger.
3. `zlib` ships (`runtime/stdlib-manifest.json:2962`), enough to write a small PNG.
4. A Dice run held Python 60 to 79 ms (`free-area.md:71`). Row 13's beat doesn't cover a key pressed at any moment. PyWidget starts sounds only if a test fails (`free-area.md:177`), and no widget runs in that test.
5. Screen 4 lets a finger move one named thing (`draw.py:401`), not whichever card it lands on. No row has PyWidget zoom. Python can do both from row 12's touches, if row 1's test passes.
6. The plan's VoiceOver list has labels, named parts and speech (`free-area.md:152-158`), and nothing that passes the finger through. That VoiceOver otherwise keeps the finger is general knowledge, not checked.

## What to add

- **Row 7:** a slider; while it moves, only the newest value runs.
- **Row 12:** save the area alone; pixels; touch that works with VoiceOver on.
- **Row 13:** PyWidget starts a sound when a finger lands, several at once, and stops it at the <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>.

## The count

`pages-any.md:134` says 15, 20, 27, 40, 45. Its script now prints less:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The count, scrolls sideways" data-n="2 3 4 5 6" style="--tw:350px" markdown="1">

| Whole after row | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|
| The script today | 14 | 18 | 26 | 40 | 45 |
| Without these four | 14 | 16 | 22 | 36 | 41 |

</div>
{% endraw %}

</div>
