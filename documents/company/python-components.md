---
layout: "default"
title: "Components: what they are, and saving your own"
section: "documents"
description: "Maren, T-14494, December 30, 2026. A design, not built. Evan asked for the definition and the saving on December 28 and 30."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/python-components.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 70 · Wed Dec 30</span><span><code>ops/plans/python-components.md</code></span></div><h1>Components: what they are, and saving your own</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, T-14494, December 30, 2026. A design, not built. Evan asked for the definition and the saving on December 28 and 30.

**In short.** You can save any layer, any group or any Python layer as a Component, and add it in every project. What you add is yours to change and changes nothing else. One question for the Investors is at the end; four of the seven steps can start before the answer.

Pictures, in light and dark: the Components page, saving your own, changing a saved one, renaming and deleting. The dark ones sit beside them (`page-dark.png` and so on).

## 1. What a Component is

**A Component is a part already put together for one job, from one or more layers (a Python layer counts): you add it in one tap, then change it like any layer.**

The test, in order:

1. Does it stand on the Home Screen by itself? It's a **widget**.
2. Does it arrive knowing what it's for? It's a **Component**.
3. If you have to say what it's for, it's a **Layer**.

How many layers it has doesn't matter. Whether it's *worth building in* is Evan's separate rule (1 widget in 20 would use it).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What a Component is, scrolls sideways" style="--tw:891px" markdown="1">

| Example | Answer | Why | Today |
|---|---|---|---|
| Text | Layer | You bring the words | Same |
| Image | Layer | You bring the picture | Same |
| Row | Layer | It only lines things up | Same |
| Button | Layer | You say what a tap does | Same |
| Python | Layer | Empty until code fills it | Same |
| Chart | Component | For showing numbers over a range, though it's one layer | Same |
| Ring gauge | Component | For one value on its way to a limit | Same |
| Die | Component | For rolling | Same |
| Leaderboard | Component | For this week's best score | Same |
| Snowflake, a pattern | Component | It arrives as a finished figure | Pattern is still in Layers; T-14546 moves it |
| QR Code | Component | For one link to scan | An Image setting that only Search finds. Give it a row in Components |
| Dice | Widget | It stands on the Home Screen by itself | Same |

</div>


The test disagrees with today's app twice, at Pattern and QR Code.

## 2. What a saved one carries


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. What a saved one carries, scrolls sideways" style="--tw:640px" markdown="1">

| Carried | How |
|---|---|
| Its layers, with their look and settings | As they are |
| Python code | The file itself, with its settings and the values you gave them |
| Pictures, and an Animation's frames | The files |
| The code that gets its data, and its buttons' functions | The files. Ready-made data (Weather, Now) is added again as it is today |
| Theme colors | By name, so "Theme's accent" becomes the new widget's accent. A color you picked yourself stays that color |

</div>


**Not carried:** what you've counted or saved, what the data last said, permissions, and the keys and passwords Amper keeps. A password typed into the code itself does travel, because it's part of the code.

**Is a used copy its own, or does it follow? Its own.**

- **Why.** What you add is ordinary layers from then on, so every setting works as it does today. There are no "linked" marks and no question of which copy changed. The design file needs nothing new.
- **What it costs.** If you used it in five places and want all five changed, you change five, or add the new one again. And if we build following copies later, those already added can't be found and won't follow.
- **The other way** is what we have half built, switched off: copies that change together after you tap Update (T-11845, T-11846, T-11847, T-9995). It's right for someone with the same header in ten widgets, but a copy can then be in four states, and settings carry "this copy only" marks.

**When it's added,** each of these has one answer:

- **Python code:** every copy gets a file of its own (`petals.py`, then `petals_2.py`). Otherwise changing one copy with AI would change the other. The cost is more files in the project.
- **Data code:** shared if the project has the same file, word for word; otherwise added under a free name.
- **Pictures:** the same rule as data code.
- **A saved value the widget already has,** such as Count: the new one becomes Count 2, so two counters never become one. Python code that reads a saved value by name can't be renamed safely. It uses the widget's own, and Amper says so once: "Flower uses this widget's Glasses."
- **Undo** takes back the layers and the files together.

**What feeds a copy.** Built-in layers let you pick their data on the panel, as today. A Python layer reads its data by name, so an added Flower counts Glasses, which comes along and starts at zero. To make it show the widget's Cups instead, you change its code, by hand or with Edit with AI. Picking it on the panel is "Follow a value" in [the Python layer's settings](python-layer-settings.html), left for later there.

**What can't be saved in the first version,** each said in a sentence where Save Component… would be: the whole widget (duplicate it instead), one layer inside a List's row or a Board's cell, a Python layer whose file is a widget itself, and one whose file uses other files of the project ("Its Python uses helper.py too. Put both in one file first.").

## 3. Saving your own

1. **From where:** the last row of any layer's panel, and the menu when you hold a layer in Layers: **Save Component…** It's the same for a single layer, a group (Row, Column, Layers) and a Python layer.
2. **The sheet:** its picture, which Amper draws from the part itself; its name; and what comes with it. Then Save. The name you gave the layer is filled in. A layer you never named gets a free one ("Text 2"), so Amper never offers to replace something by accident.
3. **Which settings show:** all of them, and there's nothing to choose. A Python layer shows the settings its code names. In a group you tap a part and change it, as today. Hiding some would add a setting for everybody.
4. **Change it:** change any copy, then Save Component… again under the same name. The button then says **Replace**, and a line says the old one can't be brought back. Under another name it's a new one. No separate editor.
5. **Rename and delete:** the "…" on its row in Add. A new name shows in Add; layers you've added keep theirs. A name that's taken can't be chosen. Delete asks first, as there's no Undo: "Copies you've added stay as they are."
6. **In another project:** it's simply there. The saved ones belong to you, not to a project.
7. **The Gallery, later:** a saved Component is one file that holds everything it needs, with room for its maker, credits and a version. So it can go through the same sending and review as a widget, where the check for passwords belongs.

**Words that go.** "Make Component…", "Use it again, and change every copy at once", "Used in 4 places" and "They no longer change together" belong to copies that follow. Save Component… takes the place of Make Component…; the app never shows both.

## 4. The Components page

It's the Components part of Add's Layers tab, where it is today:

- **Yours** first, newest first, each with its own small picture.
- **Ready-made** next, with the line "Add one, then change it like any layer." under it: Board, Chart, Progress bar, Ring gauge, Flipbook, Die, Online game, Leaderboard, QR Code.
- **Patterns** last, as one row that opens every figure (T-14546).
- **Search** finds yours by name along with everything else.
- With none saved, it looks as it does today: no Yours, no Ready-made heading.

Today Components comes after three other groups, so reaching Yours takes a scroll or a search. The shorter list (T-14719) is the place to mend that; if the Investors choose it, these groups go under More in the same order.

## 5. Python layers to offer ready-made

Four, from the 13 widgets we made both ways (T-14465). The code exists, but each still reads sample data and has no settings.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 5. Python layers to offer ready-made, scrolls sideways" style="--tw:1279px" markdown="1">

| Name | Built-in layers draw it? | Why offer it | Data | Settings |
|---|---|---|---|---|
| **Hours of the day** | Worse: the line has one color, and dry hours still get bars | Both judges preferred Python | Weather, ready-made | Warm, Cold, Rain on or off |
| **Year in dots** | Nearly: without the shading | Both judges preferred Python | The date only | Color, Ring Today |
| **Month** | As well, but with 22 layers and 102 rows to set, against 8 and 17 | One part instead of a widget full | The date; busy days from Calendar | Color, First Day, Show Busy Days |
| **Year of days** | As well, but the drawing is 284 KB against 46 | Small enough to share a widget | The days you marked. No ready-made data gives this yet | Color, Weeks |

</div>


Counts and sizes are for the whole test widget.

**Left out:** Rain radar (no ready-made radar data); a breathing flower, a clock face and battery rings (built-in layers do as well, or nearly); a tappable grid and map outlines (Board and Shape's Map exist).

Evan said ready-made ones can come later, if they prove useful. So saving comes first.

## 6. Edit with AI

- **Sees** a short list, only when a request needs it: each Component's name, what it's for, its settings and its data. Yours and ours alike.
- **May** add one, set its settings, and change that copy afterward. Its Python file is its own, so nothing else changes.
- **Saves only when asked** ("save this as a Component"). If the name is taken it asks before replacing.
- **Never** renames or deletes one, and doesn't suggest saving.
- Opens from its one place, as now.

Today the app refuses any Python layer the AI adds. So AI can't add a Component with Python in it until T-13680 is done.

## 7. Build steps

Hours are my guesses of agent work, tests and one review included, waiting for test runs not. For scale, from git, first landing to last: linked components' logic (T-11776) 3 hours, a Python layer reading its settings (T-9950) 5, one Builder panel (T-12664) 2.5.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 7. Build steps, scrolls sideways" data-n="1" style="--tw:1064px" markdown="1">

| # | Step | Main files | Waits for | Hours |
|---|---|---|---|---|
| 1 | **The Component's file:** make one from a layer, put it into another project, the rules of part 2 | new Python file beside `linked.py`, using its `make` and `place` without the link; the phone reaches it through the same `components` run | Nothing | 4 |
| 2 | **Your Components on the phone:** kept outside projects; adding copies the files in, one Undo | new Swift store like `HomeScreenLayoutStore.swift`; `BuilderReadyData.swift` | The file's shape, first thing in step 1 | 3 |
| 3 | **Save Component…:** both menus, the sheet, Replace | new Swift file; `BuilderLayerRow.swift` | 1, 2 | 3 |
| 4 | **The Components page:** Patterns' one row, QR Code, then Yours and Search | `BuilderAddComponents.swift`, `BuilderAddPopover.swift`, `BuilderAddSearch.swift` | Patterns and QR Code: nothing. Yours: 2 | 3 |
| 5 | **Rename and delete** | new small Swift file; words from `BuilderLinkedPanel.swift` | 2, 4 | 1.5 |
| 6 | **Edit with AI:** the list, adding, saving when asked | `AIEditInstructions.swift`, `AIEditPythonLayer.swift`, a new tool | 1, 2, 3; T-13680 for Python ones | 3 |
| 7 | **A look on the iPhone 17e,** light and dark, and `builder-blocks.md` | docs | 3 to 6 | 2 |
| | **Needed for "finished"** | | | **19.5** |
| 8 | Four ready-made Python layers, one session each | `ready.py`, a code file each | T-14650; 1 | 6 |
| 9 | Copies that follow, only if chosen | the half-built parts | The question below | Not sized |

</div>


**Side by side:** steps 1 and 4's first half can start now. Then 2, with 4's second half and 3 after it. Step 5 can run beside 6. The longest chain is 1, 2, 3, 6, 7: 15 hours. Neither number includes T-13680, which has its own line; without it, step 6 works for Components that have no Python. The four parts of step 8 can all run at once, except for their lines in `ready.py`.

**"Finished" needs steps 1 to 7,** since Evan named the definition and the saving. Steps 8 and 9 can come after, and so can sending a Component to the Gallery.

**On the board:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 7. Build steps, scrolls sideways" style="--tw:624px" markdown="1">

| Line | What changes |
|---|---|
| T-7110, your own library in any project | Becomes steps 1 and 2. It no longer waits for T-9995 |
| T-11845, linked copies in Layers and Add | Replaced by steps 3 to 5, which reuse its Add section and questions |
| T-14546, Pattern to Components | Is the first half of step 4. Add QR Code's row to it |
| T-10001, AI builds with Components | Step 6 is its Components part |
| T-11846, T-11847, T-9995, T-13395 | Wait for the answer below. With "its own" they leave "finished" |
| T-13680, T-14650 | Unchanged; steps 6 and 8 wait for them |

</div>


## Not checked

Nothing was run in the app or on an iPhone. Free or Pro: I found no decision about saving Components. I drew it as free; a Pro layer inside one stays Pro, as in any widget. "Nearly the same either way" comes from reading `linked.py`, not from trying it. Fonts a person added weren't looked at. How large a saved Component may be is set in step 1, by measuring. The settings in part 5 are proposals.
{% endraw %}

</div>
