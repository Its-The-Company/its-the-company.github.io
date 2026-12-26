---
layout: "default"
title: "T-11848: main has it. Nothing here is to be built or applied"
section: "documents"
description: "Both faults need a Python layer that has a file or a function of its own for one size (by_size). With such layers, 21 copies in 685 random projects changed state. With none, no copy did in 377, and the updates after 118\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11848-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 66 · Sat Dec 26</span><span><code>ops/plans/T-11848-handoff.md</code></span></div><h1>T-11848: main has it. Nothing here is to be built or applied</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 2026-12-26, about 5:00 AM ET. This replaces my 4:20 AM note, which told the reader to run, commit and merge a
second version of the same change. Don't.

- **Main has the feature.** 4442c27f2f (built as 0e2a5e0f41, inside the T-12796 merge) renames a function in the project's
  component files and gives each linked copy its new stamp (`linked.restamps`).
- **Tonight's patch must not be applied** (`T-11848-final.patch` in `/Volumes/SANDISK SSD/company-scratch/T-11848-pernille`).
  I built it without knowing main's was about to land. It changes the same functions another way, and it doesn't compile:
  BuilderRename.swift:573 calls `BuilderLinked.isComponentFile`, which is `BuilderLinkedChange`'s. It is kept to be read:
  its `linked.restamp` kept every copy's state in 305 random projects.

## What main's version does (main at f8ebba5cda, on this Mac's Python; not seen in the app)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What main&#x27;s version does (main at f8ebba5cda, on this Mac&#x27;s Python; not seen in…, scrolls sideways" style="--tw:640px" markdown="1">

| Question | Answer |
|---|---|
| Does a copy keep its state after a function's rename? | **Not always.** See fault 1. |
| And after a data name's? | Yes: 918 renames over random projects, no copy changed. |
| A copy that is behind, its Python layer with a file of its own, then Update | Right for a file set for every size. **Wrong with a setting for one size:** fault 2. |
| A component at 256 KB, a longer name | **Raises** `BlocksError`, "This design is larger than the Builder reads (256 KB).", not a refusal that names the component. Nothing is written. A widget's design at the limit does the same, and did before T-11848. |
| Undo | Every file back, byte for byte, after each of 1,389 random renames. |

</div>


Both faults need a Python layer that has a file or a function of its own for one size (`by_size`). With such layers, 21
copies in 685 random projects changed state. With none, no copy did in 377, and the updates after 118 of those renames were right.

1. **A linked copy reads as behind, or, inside another copy, as changed here.** The copy has its own function or file on
   that layer. The rename then writes the size's function in the component and not in the copy, or in the copy and not in
   the component, so the two no longer match. Seeds 29 and 53 (fuzz.py); 500085 and 500147 with `NO_SIZE_FILE=1`. An
   Update of such a copy then changes what that size draws: in seed 29 Medium goes from `draw` to `todays_word`.
2. **After an Update, one size draws a function its file no longer has** (`next_word` in actions.py). Seeds 300021 and
   300095 (fuzz2.py): the component's main file was swapped before the rename. Seed 500085: it follows from fault 1.

To run one, from `/Volumes/SANDISK SSD/company-scratch/T-11848-pernille/main/s` (`../tree` is main's code; `run_on.py` runs a
script on it; fuzz.py is in `T-11848-odalys` beside it, fuzz2.py and show.py in `T-11848-pernille/fz`):

    python3 -B run_on.py ../tree/pywidget ../../fz/show.py 29 card          # one seed, before and after, and updated
    python3 -B run_on.py ../tree/pywidget ../../fz/fuzz2.py 300000 55       # random projects for 55 seconds

The faults are on T-13395's line, which mends them.

## T-11848's Done-when

- test_rename.py (42 tests) and test_linked.py (56, with `test_a_rename_keeps_every_state`): on main, and green here.
  That test has no layer with a setting for one size, so it doesn't see fault 1.
- `BuilderFunctionScreenTests/testARenameWritesAComponentFileAndItsUndoPutsItBack`: on main, and passed on the MacBook at
  3:15 AM ET in J-20261226-0257-land-chk-a5ab71-5-07c05a (7,001 tests, none failed), on 05c9c8633b. rename.py, linked.py,
  BuilderRename.swift and the test are the same on main.
- **Left:** `documents/app/builder-blocks.md` doesn't say that a rename reaches components (the line leaves the page to the
  last step of linked components). And whoever closes the line decides whether fault 1, "stay what they were", may wait
  for T-13395.
{% endraw %}

</div>
