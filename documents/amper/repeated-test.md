---
layout: "default"
title: "The repeated test: what to measure, and what each result means"
section: "documents"
description: "T-12771. Pernille, 2026-12-24. The study of 12-22 (Converting a Python widget) ends with &quot;run copy_trees.py again, then decide&quot;. an Investor kept that decision for the Investors (#503, 12-21: &quot;prompt when it&#x27;s time to\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/repeated-test.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-python-to-layers/repeated-test.md</code></span></div><h1>The repeated test: what to measure, and what each result means</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12771. Pernille, 2026-12-24. The study of 12-22 ([Converting a Python widget](python-to-builder.html)) ends with "run `copy_trees.py` again, then decide". an Investor kept that decision for the Investors (#503, 12-21: "prompt when it's time to assess the results and decide how to move forward"), and the board has it as T-11702. This page says what the run must measure, so that the Investors decide on the right numbers, and what I recommend for each result.

## When

- **Part C, the copy into plain layers (measures 7 and 8):** as T-11702 says, once the study's three steps are on main. One GitHub issue then puts the result to the Investors. It waits for nothing in this plan.
- **Part A, on a Mac and one iPhone (measures 1 to 6):** after tasks 1 to 4 of [the plan](any-python-to-layers.html). It says whether pieces are shown at all.
- **Part B, with people (measure 9):** when pieces can be picked and changed on a screen.

## On which scripts

1. **The study's 38** (23 premades, 15 Gallery scripts), as before, so the numbers can be compared.
2. **Our 131** in `scripts/`, as they are. They may not be changed to pass.
3. **What is in `blind/`:** 20 new scripts and 76 edits, written on 12-24 by helpers who had not seen the plan, and 26 edits two reviewers wrote to fool the matching (`aimed-1`, `aimed-2`). They have been run, and the matching was changed after them, so from now on they show that nothing got worse, no more.
4. **At least 40 fresh ones that nobody here wrote for this plan:** twenty made by the app's own Edit with AI from requests written down beforehand, and twenty real edits, again by Edit with AI. With them come twelve edits written to fool the matching, by somebody who hasn't seen the earlier ones. All are committed before the first run, and each edit says whether it is small, middling or a rewrite. **Set 4 decides wherever the sets differ.** A script with no other scenes gets two, written by somebody who doesn't know the result; without them it would pass measure 8 by itself.

## The measures

"Today" is this folder's harness on 12-24, on set 2 unless it says otherwise.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The measures, scrolls sideways" data-n="1" style="--tw:1320px" markdown="1">

| # | Measure, and how | Today | Good | Not good, and then |
|---|---|---|---|---|
| 1 | **The Python layer draws what the script draws.** Each script, size and scene, by the app's own end of a run, compared byte by byte (`layer_way`) | 184 of 198 sizes, 99 of 105 scripts, first scene. Set 3: 39 of 39 sizes. Taps not tried | All but those with a written-down reason; none unexplained. A tap changes both alike | Mend it first. Every other promise stands on it |
| 2 | **Every piece has a place, and no place covers two calls** (`pieces_way`, `truth_way`) | 3,145 of 3,145 pieces, 0 of 955 places mixed. Set 3: 937 of 937, 0 of 285 | 99 of 100 pieces; 0 mixed | From 95 to 99: the rest are one row, "drawn another way". Under 95, or any mixed that can't be mended: keep the closed layer |
| 3 | **A change reaches its piece and no other.** For every place and each of the five settings: put the change on, and compare every other piece. Then 20 scripts as pictures from the Simulator | Not tried. Measure 2 shows only that the aim is right | 0 wrong; the change is seen in all 20 pictures | One setting fails: leave it out. Colour fails: stop |
| 4 | **A change is found again after the code is edited.** Every match is read by somebody who built none of it, not only those that look different | By machine: 4,997 found, 172 asked, 0 wrong, 125 rightly gone. The 76 edits of set 3: 528 of 739 found (242 sure enough to say nothing), 211 asked, 0 wrong. The last 14 aimed ones: 14 of 76 wrong, 0 of the 22 sure ones | **None wrong among those the app says nothing about**, in any set. In the 20 fresh edits at most 1 in 50 of the others wrong. Small edits: 9 of 10 places found | A quiet one wrong: list every change to be checked after every edit. More than 1 in 50: ask about every change in a function that was edited. Too many asked: build "The code changed" before the screens that change a piece |
| 5 | **Time on an iPhone.** Ten scripts, the slowest of each group, as a closed layer and with ten changes | On a Mac: 1 to 1.5 ms more at the median, about 30 ms at most | At most 20 ms more at the median and 50 ms at most; no run lost to the 2 second limit | Work the places out once, when the project is saved, and keep them |
| 6 | **Memory and size on an iPhone.** The same ten | Not measured | No widget over its 30 MB; no design over the 480 KB a run may write | Limit how many changes a layer holds (64 first) |
| 7 | **Copied into plain layers, at one moment** (`copy_trees.py` on set 1, `copy_way` on the others) | Set 1: 77 of 131 (the study). Set 2: 96 of 198 the same and 11 close. Set 3: 19 of 39 and 2 | 8 of 10 sizes the same or close | See part C |
| 8 | **The same copy with other data.** Each script's other scenes, against the copy made from the first. The words are left out of the comparison, so this count is a kind one | Set 2: 17 of 198 sizes; 4 of 105 scripts at every size. Set 3: 4 of 39 sizes; 2 of 20 scripts | Half of the scripts, at every size | See part C |
| 9 | **People can do it.** Five people, one script each that they didn't write: another colour for the title, larger words in every row, one piece hidden, a text of their own on top; then find the hidden piece, edit the title's colour in the code, add a line to the code before the others and check the changes, and put the widget on the Home Screen | Nothing | Four of five do all of it, without help, in under 8 minutes, and answer "Did your code change?" rightly. Every edit that a change hides was said, and nobody kept a change that sat on the wrong piece | Watch where they stop, change that screen, ask five others. Twice not good: closed layer only |

</div>


The limits are my judgement, set before the run so that nobody can fit them to the result. **20 edits can't show that a wrong one is rare,** only that it isn't common, which is why the machine's edits and the aimed ones stay. Measure 2's check has two holes to close first (Idris): it doesn't notice a name that lost its kind of piece, and it looks at each script's first scene only. The five people are asked by the Investors, or are testers who said yes; workers contact nobody.

## What I recommend for each result

**Part A.** Measures 1 to 6 good, or mended as the last column says: build the screens. Any "stop": the Python layer stays closed. The sheet, the choice of what to show, and the sentences for scripts that can't are still built, since they need no pieces.

**Part B.** Good: it ships to everyone. Not good twice: closed layer only.

**Part C: "Make a Builder copy", the Investors' decision.** Both 7 and 8 good: build the study's steps 4 to 6 for the scripts that pass, and tell the person how each compared. **8 not good: I would recommend against it, whatever 7 says.** A copy that looks right today and wrong tomorrow is the worst result there is: the person thinks their script is safe in layers, and it isn't. 4 of 105 scripts pass 8 today, so I expect to recommend no.

This adds to the study's own rule, which asked for "about 100 of the 131 views alike" at the moment of copying. That can be reached: the harness estimates 180 of our 198 sizes with thirteen more things the Builder could write (one of the thirteen is "not explained", 7 sizes, so take it as an upper guess). But 17 were still right with other data. The first number alone would lead to the wrong decision.

**The converter that keeps some code** (the study's steps 4 and 5: an `if` becomes "show when", a loop becomes a Repeat, and what can't be read stays as code layers) was not tried here. What we know: the code changes the words of 265 of 428 texts, so many texts would stay code or need a value the script hands over. That it isn't worth it is judgement. If the Investors want it known, the next step is to do it by hand on ten scripts.

## How to run it

```
D=pywidget/docs/design/any-python-to-layers     (as a full path)
python3 $D/try_scripts.py --json results.json                                        (set 2, about 30 seconds)
python3 $D/try_scripts.py --scripts $D/blind --only new --json blind-results.json    (set 3, the new scripts)
python3 $D/try_scripts.py --after $D/blind/edits -vv                                 (set 3, the edits, also -2 to -4; every match on a line)
python3 $D/try_scripts.py --scripts $D/blind/aimed-1/old --after $D/blind/aimed-1/new -vv    (the edits meant to fool it, also aimed-2)
python3 $D/try_scripts.py --study                                                    (the study's scripts: places)
python3 $D/cost.py                                                                   (time, on a Mac)
python3 pywidget/docs/research/python-to-builder/copy_trees.py                       (the study's copy)
```

Run it from an empty folder: some scripts save files where they stand. Keep today's JSON files, and put new ones beside them with the date in the name. Whoever runs the test did not build what it measures.
{% endraw %}

</div>
