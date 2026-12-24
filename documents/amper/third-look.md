---
layout: "default"
title: "Third look (Odalys, T-12771)"
section: "documents"
description: "14 edits, 117 places: 76 matched (60 right, 14 wrong, 2 doubtful), 41 asked."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/third-look.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-python-to-layers/third-look.md</code></span></div><h1>Third look (Odalys, T-12771)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
14 edits, 117 places: 76 matched (60 right, 14 wrong, 2 doubtful), 41 asked.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" data-n="2" style="--tw:756px" markdown="1">

| Edit | Wrong | Let through because | Likely |
|---|---|---|---|
| rings: sleep added before two rings | 6 | `ring(0, 130)` reads the same but draws sleep now | common |
| two_habits: values exchanged | 4 | both lines say "minutes"; bars follow | common |
| match_day: teams exchanged | 2 | both names hold "Rovers" | fairly |
| shopping: list reordered | 1 | "Green apples", "Green tea" | common |
| chores: washer's bar gone, robot's new | 1 | only bar on each side; `WORDLESS` lacks bars | sometimes |

</div>


In two_habits and shopping a person might want the colour to stay on the top line. I counted them wrong because the words check exists to ask there.

Doubtful: lamp (2), "80 percent" to "35 percent" and its bar.

Smallest rules, tried on a copy. Ask when:

- **A.** the new words are what another old piece drew, and not what this one drew.
- **N.** a helper is called more or fewer times, and a shape in it with unchanged code draws differently.
- **D.** a ProgressView or Gauge has a different first argument.

Together they ask about 10 of the 14 and lose none of the 528 matches in the four earlier sets. I wrote them after seeing my edits, so test them on new ones.

Still wrong: two stacks in rings, two bars in two_habits. Untried: ask about a stack when all its shapes are asked, and a bar when the words beside it are.
{% endraw %}

</div>
