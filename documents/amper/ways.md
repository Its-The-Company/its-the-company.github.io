---
layout: "default"
title: "The ways to convert, compared"
section: "documents"
description: "T-12771. Pernille, 2026-12-24. Numbers marked T are from try_scripts.py over our 131 test scripts (105 draw a widget, at 198 sizes in all), run on this Mac. Numbers marked S are from the earlier study, Converting a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/ways.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-python-to-layers/ways.md</code></span></div><h1>The ways to convert, compared</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12771. Pernille, 2026-12-24. Numbers marked **T** are from `try_scripts.py` over our 131 test scripts (105 draw a widget, at 198 sizes in all), run on this Mac. Numbers marked **S** are from the earlier study, [Converting a Python widget into a Builder widget](python-to-builder.html). What has neither mark is judgement.

## The seven ways, side by side


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The seven ways, side by side, scrolls sideways" style="--tw:1920px" markdown="1">

| Way | Loops | Conditions | Live data | Code edited again | What is lost |
|---|---|---|---|---|---|
| **1. Read the code**, write layers from it | 216 of 927 views stand in a loop (S). A loop can become a Repeat only if its list is plain data | Every branch can be read, but not when each shows | Not known: the reader sees a name, not a value | Read again. Whatever was changed in the Builder is overwritten or has to be merged | 583 of 900 views can't be read safely (T). Only 4 of 105 scripts can be read whole |
| **2. Run it once, copy the drawing** into layers | Six rows become six separate layers. 292 of 955 places draw more than once (T) | Only the branch drawn that minute. 172 places in 50 scripts were not on show (T) | Frozen. 17 of 198 sizes still right with other data (T) | Start over | 91 of 198 sizes differ at once (T); most of the rest when the data changes |
| **3. Copy the drawing, take the values from the code** at each update | A row too many or too few has no layer | As way 2 | Words, numbers and colours follow. 1,249 of 1,410 later moments kept the same pieces (S) | The values lose their layer when the code's order changes | The script must go on running anyway, only to feed copies of its own pieces |
| **4. The script as one closed layer** (being built, T-11691) | As the code | As the code | As the code | Nothing to do | Nothing. 184 of 198 sizes the same as the script by itself (T). But nothing inside can be touched |
| **5. The script as one layer whose pieces can be picked and restyled** (recommended) | One row for the loop, "Row × 6", changed as one | Pieces seen once stay in the list; other cases can be looked at | As the code | Each change is found again by its place, or asked about | What way 4 loses, and no more. Pieces can't be reordered, or added inside the code's own stacks |
| **6. Write each change back into the code** | One changed number changes every row, and every other use of the same helper | As the code | As the code | It is the code | Only a look typed as a plain value can be changed. A person's own file is rewritten |
| **7. AI rewrites the script** as layers | Depends on the answer | Only what a design can say: "show when", not any Python | As far as the design can follow a value | Ask again; the answer may differ | Not known without comparing. Costs an AI request each time |
| **1 to 3 mixed, the rest left as code layers** (the study's steps 4 to 6) | A Repeat where the list can be read, a code layer where not | "Show when" where the `if` is simple, a code layer where not | Where a value can be named | Start over, or merge | Not tried. Judged below |

</div>


**The mix, judged and not tried.** It gives real layers where it works, which no other way does. Against it: the code changes the words of 265 of 428 texts (T), so many texts would stay code or need a value the script hands over; the script is cut into parts that must still share its data and its saved values; and later edits to the script don't reach the copy. an Investor was offered this converter and kept the decision until the three steps before it are built (T-11702). [The repeated test](repeated-test.html) says how to try it if it is wanted.

Another, **keeping code and layers in step both ways**, was ruled out (#325 c7149027427 A), and nothing measured here speaks for opening it again: only 317 of 900 views could be read back.

## Why way 5

**It is the only one that lets a person change the look by touch and keeps the program.** The others force a choice: way 4 keeps everything and opens nothing; ways 1, 2 and 7 open the drawing and lose what makes it a program.

It rests on one fact, tried here: **every finished piece can be traced to the place in the code that made it.** The place is the way of calls from the drawing function down to the `ui.Text(...)`, with no line numbers.

- 3,145 pieces, 955 places, none without one (T). The study's 38 scripts: 4,652 pieces, 1,706 places, none without one (S's scripts, this harness). 20 scripts written without knowing the plan: 937 pieces, 285 places, none without one.
- No place covers two different calls: 0 of 955, and 0 of the 285. This was judged by numbering every call and drawing again, which doesn't use the names it judges. The first draft's test of it couldn't have failed; a reviewer said so.
- **Not tried:** putting a real change on, setting by setting, and looking at it. [The rules for it](rules.html) are written; task 2 tries them.

## Code edited after pieces were changed

The old code's calls are lined up with the new code's (`follow.py`). Eight kinds of edit were made by machine (T):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Code edited after pieces were changed, scrolls sideways" data-n="4" style="--tw:742px" markdown="1">

| Edit | Found again | Asked about, or rightly gone | Given to the wrong piece |
|---|---|---|---|
| A comment above every function | 959 of 959 | 0 | 0 |
| A new text first in a stack | 905 of 905 | 0 | 0 |
| The first piece written twice | 684 of 816 | 132: which of two alike is the old one can't be known | 0 |
| Other words in one text | 487 of 488 | 1 | 0 |
| Two functions change places | 197 of 197 | 0 | 0 |
| A function renamed | 274 of 297 | 23 | 0 |
| The first piece taken out | 684 of 816 | 125 are gone, 7 asked | 0 |
| The first two pieces change places | 807 of 816 | 9 | 0 |

</div>


Together 4,997 found, 172 asked, none wrong, 125 gone. For one script the edits were also made in a file beside the main one; the renaming there no longer ran. A function was renamed in 27 scripts; two of them no longer ran and are left out. Counting calls without comparing the texts, the simpler idea, gave 113 changes to the wrong piece after one new text. So the comparison is needed, not a refinement.

**The machine's edits are too kind.** In 76 edits by helpers who hadn't seen the plan, 528 of 739 places were found and 211 asked about, none wrong as we read them. In 14 edits written to fool the matching, 14 of 76 were wrong. So what is found is shown to the person, but for the pieces that still draw the same. The tables and the order of steps are in [the rules](rules.html), section 4. No edit by a person outside the company or by Edit with AI was tried ([repeated-test.md](repeated-test.html), measure 4).

## Four traps in way 5, and what the plan does about each

1. **A colour that means something.** In 76 of 1,127 places the code itself changes the colour, for example when a bus is late (T). One colour painted over it would hide that. The panel says "The code changes this colour" before it is painted over.
2. **Words that are data.** The code changes the words of 265 of the 428 texts (T). For those the row Words says "From the code" and typing own words asks first.
3. **Shapes keep their colour elsewhere than texts do.** A shape's fill is part of the shape, and a colour put round it is not seen. Changes must be made where each kind of piece keeps its setting.
4. **Time.** Finding a place means walking up the calls for every piece. The first try took 1 to 1.5 ms more a run at the median and about 30 ms more for the slowest (study_dashboard, space_launch_card), where the runs themselves take 0.5 and 2 to 4 ms, on this Mac with other work going on (`cost.py`). So places are recorded only in the Builder, and in a widget only for a layer that has changes; and it must be made quicker. Not measured on an iPhone.

## What AI is for

Only on request, never as the way in. Three jobs: split one long function so its pieces get names; draw a finished picture (matplotlib, Pillow) again with pieces; add or move a piece inside the code. In each the code file changes, and Edit with AI already asks before it does that. **The app checks the result, not the AI:** it draws old and new at each size and in each case and says "the same" only when the drawings are equal.

## What no way can do

These can't be held as separate layers with the program gone, by any of the ways (Idris's judgement from writing them, not a measurement): simulations (life_grid), a new random draw each time, shapes worked out point by point (tree_fractal, spiral_year), and code that builds its drawing from a description it reads (from_spec, layout_engine, reduce_stack). With way 5 they open as the rest do, because the program stays: all six draw the same as a Python layer as by themselves.
{% endraw %}

</div>
