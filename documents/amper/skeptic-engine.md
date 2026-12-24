---
layout: "default"
title: "Trying to prove the engine side wrong"
section: "documents"
description: "T-12771. Odalys, 2026-12-24. Mac only: small scripts against the harness and _layer.py; the app&#x27;s code was read."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/skeptic-engine.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-python-to-layers/skeptic-engine.md</code></span></div><h1>Trying to prove the engine side wrong</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12771. Odalys, 2026-12-24. Mac only: small scripts against the harness and `_layer.py`; the app's code was read.

**Verdict: stands with changes.** "Reaches no other piece" isn't proved, and is false in some common code. Settle 1 to 4 before task 1.

## High

**1. Some pieces silently share a place.** `Places.key` drops a step it can't name, so the piece takes its caller's place.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: High, scrolls sideways" style="--tw:640px" markdown="1">

| Code | Result |
|---|---|
| `.add("title")`, `.add("sub")` chained, each on its own line | All texts, one place |
| `ui.Button("add", "Add")` | Button and its words, one place: opacity and padding land twice |
| A helper from a package; `ui.VStack(*map(ui.Text, words))` | The stack and all in it, one place |
| Two `map` calls looped over | Words of both, one place |
| `exec` | Whole drawing, one place |
| A helper with `@lru_cache` | The place of whoever called first |

</div>


Ten of the 105 scripts have it already: 13 places hold unlike or nested pieces (flash_card, pomodoro). "None without one" can't see this.
*Do:* match a chained call by its method's position. Never drop a step of the person's code. Add "which piece of this call" to the name. Count shared places in measure 2.

**2. "Reaches no other piece" was tested by a check that can't fail.** The same key chooses the pieces and judges them. I put every piece of a script in one place: still "0 wrongly coloured".
*Do:* say "not tested". Judge task 2 against labels written in the scripts by hand.

**3. The plan doesn't say what a widget does when the code was edited outside the Builder.** It can update before the Builder is opened. Matching old names to new code by name alone put 113 of 895 on the wrong piece after one new text (ways.md).
*Do:* keep a fingerprint of the code. If it differs, draw the code's own look until changes are matched, or match in the run. Name the task. Matching takes 6 ms at the median, 32 at most, on this Mac; `cost.py` leaves it out.

**4. The settings need written rules.** Task 2 has one clause.

- **Colour:** 122 of 942 places keep it in the shape; gauges and bars use a tint. Elsewhere it goes first in the piece's list: the innermost wins. Light and Dark both need one.
- **Type:** 105 texts have no font of their own; 40 get a parent's. Start from that.
- **Padding, opacity:** replace; adding applies twice. New padding goes inside the background.
- **Size:** replace the right frame; seven places fill the space.
- **Background, corners:** in 24 places the background is a piece of its own. Corners go after it, before a shadow.
- **Hidden:** leaving a piece out closes the gap; opacity 0 keeps it. Say which. Leaving out a Board cell is refused, and the layer would show an error. Drop a refused change, not the drawing.

## Medium

**5. "Only this one" follows the number; the drawing says so, the page doesn't.** Hide the third habit, reorder the list, and another habit is hidden. *Do:* say it on the page; follow the code's own `k` where there is one (the layer strips it now). One view placed twice can't be changed singly: `_walk` answers once for both.

**6. The finder does guess.** `follow.py` says "never put somewhere else". Swap and reword "Score" and "Level" in one edit, and each gets the other's change. *Do:* ask when neighbours were reworded together.

**7. The table misses things.**
- Words: promised on the page, absent from task 2 and measure 3.
- How the app learns a piece's place: no task names `builder_run.py`, the bridge contract, the schema or `_validate.py`. Tasks 6 and 7 need it.
- `__init__.py` had 751 tokens of room (code-layer.md). Use a new file.

## Low

- All totals and group rows reproduce. "107 alike" is 96 the same and 11 close.
- "180 with thirteen more things" counts "unexplained" as one.
- The 26 scripts that draw nothing say so in a "Kind:" line; recognising them is untested.

## Couldn't break

Loops, comprehensions, lambdas, partials, decorators, <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">generator</span> functions and pieces styled by a caller were right. Without column positions no piece has a place, which is loud; I found nothing in the app that removes them.
{% endraw %}

</div>
