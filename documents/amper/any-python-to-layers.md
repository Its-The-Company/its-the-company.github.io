---
layout: "default"
title: "Any Python script becomes Layers"
section: "documents"
description: "&quot;Open as Layers&quot;: the script goes on drawing, and the pieces it draws become rows that can be picked and restyled. Nothing is copied out of the code, so it goes on working as it did."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/any-python-to-layers.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-python-to-layers.md</code></span></div><h1>Any Python script becomes Layers</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, with Idris and Maren, T-12771, 2026-12-24. For the Investors. A plan with drawings: **nothing new here is built.** What was tried was tried on a Mac, not on an iPhone.

## What we recommend

**"Open as Layers": the script goes on drawing, and the pieces it draws become rows that can be picked and restyled.** Nothing is copied out of the code, so it goes on working as it did.

1. The whole script becomes one Python layer. That layer is being built now (T-11691).
2. The Layers list opens it and shows the pieces the code draws: a title, a bar, "Row × 6".
3. Tap a piece and change its colour, type, size or words, or hide it. The change is kept in the design, over the code. **The code file never changes.** Everything not touched stays as the code draws it, with its live data, loops, taps and dates.
4. Ordinary layers go over, under and beside it, as with any other layer.
5. A script that draws nothing gets a question: "What should the widget show?" One that can't be in a widget gets one sentence that says why, and what does work.

an Investor asked for "a direct 1-to-1 copy, analogous to a file type transfer". A script is a program: its drawing is different at noon, in the rain and with nine habits in place of six. A copy into plain layers holds one of those drawings and not the rule that makes them. We tried it: **of 198 drawings 96 came over the same and 11 close, and 17 were still right with other data.** The recommended way keeps the program and opens what it draws.

## What we tried

We wrote 131 scripts of twelve kinds, from lists and live data to code as an AI or a beginner writes it. 105 draw a widget, at 198 sizes in all. Four ways were tried on each ([method and results](scripts.html), [every script](scripts-table.html)).

**Copied into plain layers today**, the 131 divide like this:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What we tried, scrolls sideways" data-n="2" style="--tw:393px" markdown="1">

| Result | Scripts |
|---|---|
| Layers whose look goes on being right with other data | 4 |
| Layers that look right for one moment only | 50 |
| One size comes over and another doesn't | 6 |
| Stays Python | 45 |
| Draws no widget: prints, saves, asks, never ends, makes a picture | 26 |

</div>


**Kept as a Python layer**, 99 of the 105 draw exactly as by themselves; the other six are [explained](scripts.html). Taps were not tried.

**With its pieces opened**, three things have to hold. Two were tried:

- *Every piece can be traced to its place in the code:* 3,145 pieces, 955 places, none without one, and no place that covers two different calls.
- *A change is found again after the code is edited.* In 76 edits by helpers who hadn't seen this plan, **528 of 739 places were found and 211 asked about, none wrong as we read them.** In 14 edits written to fool it, **14 of 76 were wrong.** So the app only proposes: it stays quiet where the text, or the whole widget, still draws the same (242 of the 528), and shows the rest to be checked.
- *A change reaches its piece, looks right, and touches nothing else:* **not tried yet.** The [rules](rules.html) are written; task 2 tries them.

## The ways, and why not the others


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The ways, and why not the others, scrolls sideways" style="--tw:860px" markdown="1">

| Way | What it gives | Why not |
|---|---|---|
| Read the code and write layers | Real layers | Only 317 of 900 views can be read safely |
| Run once and copy the drawing | Real layers, today's picture | Right for one moment; six rows become six loose layers |
| Both mixed: "show when" for an `if`, a Repeat for a loop, the rest as code layers | Some real layers | Our judgement, not tried: the code changes the words of 265 of 428 texts, so much would stay code. an Investor kept this decision (T-11702) |
| The closed Python layer (being built) | Everything works | Nothing inside can be touched. We build on it |
| Write each change back into the code | One file | Rewrites a person's file, and reverses the <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> that the Builder never does |
| AI rewrites it as layers | Sometimes a good design | Our judgement, not tried: a design can't hold a program, and each try costs a request |
| Keep code and layers in step both ways | Edit either | Ruled out (#325) |

</div>


**AI helps on request:** to split a long function, to draw a finished picture again with pieces, or to put a new piece inside the code. That changes the code file, so it asks first. The app, not the AI, compares old and new. [Each way against loops, conditions, live data and later edits](ways.html).

## What a person sees

Twelve screens, drawn by code. The habits, words and rain are made up.


**1. Open** (dark). New: a sheet says what was found in the script before anything happens.


**2. Layers** (dark). New: the pieces are rows under the Python layer. A loop is one row. A hidden piece stays in the list, with "1 hidden" on the layer's own row.


**3. One piece** (dark). New: each setting says "The code's" or "Changed here", and goes back with one tap. "Your code decides where this goes."


**4. A repeated piece** (dark). New: a change goes to all 6 rows, and the panel says so.


**5. Other cases** (dark). New: look at the widget when it is empty or at night, and restyle what shows only then.


**6. A finished picture** (dark). New: the panel says why there is only one layer, and gives two ways on.


**7. Prints only** (dark). New: choose what the widget shows from what the script gives.


**8. Can't be a widget** (dark). New: one sentence why, and one button, "Run it in the app".


**9. The code changed** (dark). New: a change put back is shown to be checked, one that can't be placed is asked about, and one that hides the edit just made says so.


**10. Edit with AI** (dark). New: the app draws old and new, says whether they are the same, and asks about the one change it can't place.


**11. iPad** (dark). New: the line that made the chosen piece is marked in the code beside it.


**12. The code stops** (dark). New: the failure stays in its layer, and the person's changes are kept.

[The words still to settle](screens.html) are Maren's.

## What it can't do

- **Change the order of the code's pieces, or put a new one between them.** Hide one and lay your own over it, or change the code, by hand or with AI.
- **Change one row of a loop.** It would follow the number: delete the first habit, and another one is changed. A later round, for code that names its rows.
- **Know what a colour means.** In 76 of 1,127 places the code changes the colour itself, for example when a bus is late. The panel says so first.
- **Show every piece at once.** Trying a script with empty lists and other hours found 96 of the 172 places that show only in other cases. The rest appear once drawn.
- **Follow a file sent by itself.** Sending only `habits.py` leaves the changes behind. A friend's project shows its pieces after Make It Mine.
- **Promise the same speed.** Tracing took 1 to 1.5 ms more a run on the Mac, about 30 ms for the slowest, only where something was changed. It must get quicker.

## The repeated test

an Investor asked to be shown the results before deciding on "Make a Builder copy" (T-11702). The study's limit was about 100 of its 131 drawings alike. **That isn't enough:** a copy can look right and be wrong tomorrow. [The test](repeated-test.html) has nine measures with limits set beforehand, and 40 fresh scripts.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The repeated test, scrolls sideways" style="--tw:640px" markdown="1">

| Result | What we recommend then |
|---|---|
| Pieces are traced, changed and found again within the limits | Build the screens |
| One setting fails | Leave that setting out |
| Tracing or colour fails | Keep the Python layer closed; still build screens 7 and 8 |
| Four of five people restyle a script they didn't write | Ship it |
| Copies hold with other data for half of the scripts (today 4 of 105) | The Investors decide; only then would we build "Make a Builder copy" |

</div>


## What the reviewers found

Odalys tried to break the engine, and Wrenna read the plan as its users would. Both: it stands, with changes. Mended, among others: 13 places were shared unseen; the design would have kept a copy of the code, with any key in it; an Investor's kept decision was overlooked. [Engine](skeptic-engine.html), [people](skeptic-people.html).

**Then Idris read every match and showed that our claim "169 found, none wrong" was false: four were.** We mended the matching; he fooled it again, 25 of 66, and after that Odalys did, 14 of 76. That is why the app shows what it put back. It would have kept quiet about none of Odalys's 14. [Idris](second-look.html), [Odalys](third-look.html).

## Tasks in the order to build them

Folders: **U** `pywidget/python/pywidget_ui/`, **B** `pywidget/python/pywidget_builder/`, **A** `pywidget/ios/App/Builder/`, **C** `pywidget/ios/Core/Sources/PyWidgetCore/`. S is up to one sitting, M two or three, L more: guesses.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Tasks in the order to build them, scrolls sideways" data-n="1 3" style="--tw:1188px" markdown="1">

| # | Task | Size | Files | First | How it is shown done |
|---|---|---|---|---|---|
| 1 | Record each piece's place, only when asked, and quicker than the trial | M | new file in U; the bridge contract; the app's C bridge (`_pwbridge`) for Edit with AI's preview | T-11691 step 8 | Host test: every piece of the 151 scripts has a place, none covers two calls; with it off, drawings are byte for byte as before |
| 2 | Put the five settings on a finished drawing, by the [rules](rules.html) | M | U `_layer.py`, `_validate.py`; `builder_run.py` | 1 | Host test: for every place, its pieces change and no other; pictures of 20 on the Simulator |
| 3 | Find a change again after the code is edited | M | new B `places.py`, from `follow.py` and `after_edits` in `try_scripts.py` | 1 | Host test: the machine's edits, the 76 in `blind/` and the 26 aimed ones; nothing kept quiet is wrong |
| 4 | Keep the changes in the design file, with fingerprints and no code | M | B `design.py`, `catalog.py`, `compiler.py`, `blocks/python.py`, the schema; C `BuilderDesignReader.swift`; ADR-008 | 2, 3, question 1 | Host and Swift tests: both readers take and refuse the same designs; edited outside, the code's own look shows |
| 5 | The repeated test, part A, with 40 fresh scripts and edits, ten on an iPhone | M | this folder | 1 to 4 | Measures 1 to 6 with new numbers; it decides on 6 to 9, 14 and 15 |
| 6 | Show the pieces in the Layers list | L | A `BuilderLayerRow.swift`, `BuilderCanvasModel.swift`, `BuilderPythonCode.swift` | 5 | UI test; screens 2 and 11 on the Simulator |
| 7 | Pick a piece on the stage | M | A `BuilderCanvasView.swift`, `BuilderStage.swift`; `pywidget/ios/Shared/TreeView.swift` | 6 | UI test: a tap rings the right piece, and all six of a loop |
| 8 | A piece's settings, and the way back | M | A `BuilderStylePanel.swift`, `BuilderLayerStyle.swift` | 6 | UI test; screens 3 and 4 |
| 9 | "The code changed", and "this edit won't show" | M | new A file; `BuilderRename.swift` | 4, 8 | UI test: no change is dropped or moved unseen; screen 9 |
| 10 | "Open as Layers" and what was found; after Make It Mine for a friend's project | M | new A file; `BuilderAddPopover.swift`, `NewProjectSheet.swift` | T-11691 step 8 | UI test from a script to a widget; screen 1 |
| 11 | "What should the widget show?" for scripts that draw nothing | M | new B `script_gives.py`; new A file | 10 | Host test over the 13 such scripts; screen 7 |
| 12 | One sentence for what can't be a widget, and the panel for a finished picture | S | B `project_code.py`; new A file; `Localizable.xcstrings` | 10 | Host test over the other 13; screens 6 and 8 |
| 13 | The repeated test, part B: five people | S | this folder | 6 to 10 | Their results. 14 and 15 wait for them |
| 14 | Look at other cases | M | A `BuilderCanvasModel.swift`, `DataTest.swift` | 13 | UI test: a piece shown only when empty is restyled; screen 5 |
| 15 | Edit with AI on a piece, with old and new compared | M | `pywidget/ios/App/AIEdit/AIEditBuilder.swift`, `AIEditPreview.swift` | 13 | Tests with saved answers: a changed drawing is never called the same; screen 10 |

</div>


10 to 12 need no pieces, so they can go ahead beside 1 to 5. Part C of the test is T-11702.

**Found on the way, for the board:** the Builder has no see-through colour. It stopped 33 of the 198 drawings from coming over.

## What was not checked

- **Nothing ran on an iPhone or a Simulator.** Time, memory and the look of a changed piece are open; tasks 2 and 5 measure them.
- **Every script and edit was written inside the company.** What people and Edit with AI bring will be messier. Our matching was changed after most of the edits were seen, so fresh ones must confirm it. Edits in a file beside the main one were hardly tried.
- **Neither the AI way nor the mix** was tried. Those rows are judgement.
- **10 of the 131 scripts were judged by reading.**
- **Not drawn:** the largest text size, and a picture before and after AI redraws it.
{% endraw %}

</div>
