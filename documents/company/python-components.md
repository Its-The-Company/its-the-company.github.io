---
layout: "default"
title: "Components: what they are, and saving your own"
section: "documents"
description: "Each one you add is its own. Changing it changes nothing else. To change the saved Flower, you save it again under the same name; the button says Replace, and the ones you&#x27;ve used stay as they are. Two widgets can then\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/python-components.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 70 · Wed Dec 30</span><span><code>ops/plans/python-components.md</code></span></div><h1>Components: what they are, and saving your own</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, T-14494 and T-7110, December 30, 2026. A design, not built. Evan asked for the definition and the saving on December 28 and 30. On December 30 Jeremy asked for one name to mean one Component (#725), so **that is now the version to decide on**. Answer A, which we recommended before, stays in part 9 as the simpler one.

**In short.** You can save any layer, any group or any Python layer as a Component, and add it in every project. A Component works the same way in every widget that has it. When you change one that other widgets use, Amper asks once, as you save: change it in all of them, or save yours as a new Component with its own name. Each widget keeps its own settings, such as a color, a goal or a word. There are no marks on layers and no new setting. It's about 43 hours of work against 20 for A (GUESS). It takes the place of answer B on the card, linked copies.

**Pictures,** in this order, each in light and dark (`ask-dark.png` and so on):

1. The question, when you change one that other widgets use
2. Keeping it only here, under a new name
3. Projects, with the badge
4. Getting the old one back later
5. Edit, rename and delete, from Add
6. Saving your own
7. The Components page
8. Answer A, the simpler one

## 1. What a Component is

**A Component is a part already put together for one job, from one or more layers (a Python layer counts): you add it in one tap, then set it like any layer.**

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

**Ready-made ones** (Chart, Board and so on) are a starting point. What you add is ordinary layers of that widget's own, as today, and never brings the question. Only the ones you saved are "one name, one Component".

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

### What each widget keeps for itself

Everything else belongs to the Component and is the same everywhere.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What each widget keeps for itself, scrolls sideways" style="--tw:846px" markdown="1">

| | Each widget's own | The Component's |
|---|---|---|
| A Python layer | The settings its code names (Petals, Goal, Shape, Word, Show the Count) | Its code |
| A group of built-in layers | The words, the data it shows, its colors, its picture | Which layers, their order and kinds, sizes, spacing, corners, what a tap does |
| Both | Its place and size in the widget, and what it has counted | Its name |

</div>


**This list is the weakest part of the design.** For a Python layer it's clear, because the code says what the settings are. For a group we chose it. Someone who makes a heading bigger in one widget will be asked about the others, and someone who makes it red won't. We think that's the right line, but only use will show.

When a change goes everywhere, a setting the new one no longer has is dropped, and a new setting starts at the value it was saved with. Undo brings dropped ones back.

### When it's added

- **Python code:** one file in the project, however many times you use it (`petals.py`). If the project has another file with that name, it gets a free one.
- **Data code and pictures:** shared if the project has the same file, word for word; otherwise added under a free name.
- **A saved value the widget already has,** such as Count: the new one becomes Count 2, so two counters never become one. Python code that reads a saved value by name can't be renamed safely. It uses the widget's own, and Amper says so once: "Flower uses this widget's Glasses."
- **Undo** takes back the layers and the files together.

**What feeds it.** Built-in layers let you pick their data on the panel, as today. A Python layer reads its data by name, so an added Flower counts Glasses, which comes along and starts at zero. To make it show the widget's Cups instead, you'd change its code, and that makes it another Component. Picking it on the panel is "Follow a value" in [the Python layer's settings](python-layer-settings.html), left for later there. It matters more in this version than in A.

**What can't be saved in the first version,** each said in a sentence where Save Component… would be: the whole widget (duplicate it instead), one layer inside a List's row or a Board's cell, something that has another saved Component inside it, a Python layer whose file is a widget itself, and one whose file uses other files of the project ("Its Python uses helper.py too. Put both in one file first.").

## 3. Saving your own

1. **From where:** the last row of any layer's panel, and the menu when you hold a layer in Layers: **Save Component…** It's the same for a single layer, a group (Row, Column, Layers) and a Python layer. On one you've already saved, the row says **Save as New Component…**
2. **The sheet:** its picture, which Amper draws from the part itself; its name; and what comes with it. Then Save. The name you gave the layer is filled in. A layer you never named gets a free one ("Text 2").
3. **A name you already have can't be used.** "You already have a Flower. Choose another name." There's no Replace anywhere.
4. **Which settings show:** all of them, and there's nothing to choose. A Python layer shows the settings its code names. In a group you tap a part and change it, as today.
5. **In another project:** it's simply there. The saved ones belong to you, not to a project.
6. **The Gallery, later:** a saved Component is one file that holds everything it needs, with room for its maker, credits and a version. So it can go through the same sending and review as a widget, where the check for passwords belongs.

## 4. Changing one that other widgets use

### When Amper asks

**As you save:** at the check mark, or at Save when you leave with unsaved changes. Not at the first edit, for three reasons:

- You may be trying something and undo it a moment later.
- At the first edit there's nothing to show yet. At the save Amper can draw every widget as it is and as it would be.
- Both answers keep all of your work, so hearing it late costs nothing.

**It never asks** when you change a widget's own settings (part 2), when no other widget has that Component, or when you rename it. If only this widget has it, the saved Component simply changes too. If you changed two Components, there are two questions, one after the other.

### The question

> **Save Flower**
> **3 other widgets use Flower too.** Change it in all of them, or save this one under its own name.
>
> Tea · On Home Screen
> Morning · Has it twice
> Weekend
>
> Each one keeps its own color, goal and word.
>
> **Change in All 4 Widgets** · **Save as New Component…** · Cancel

- Every other widget has a row with a small picture of it now and new, in its own color and with its own numbers. A tap shows the whole widget larger, and what it keeps.
- **Change in All** is all or nothing. If one of the projects is busy (Edit with AI is working in it, or it's open in another window on an iPad), the button is off and says which, and Save as New Component still works. If the new one can't be drawn in one of the widgets, its row says so, and the button is off too.
- Widgets on the Home Screen are sent the new one at once.
- **Save as New Component…** asks for a name, with a free one filled in. This widget's layer takes the new name. No other widget changes.
- **Cancel** goes back to the Builder. Nothing is lost, and the other widgets stay as they are.

**What this needs underneath.** Today a change in the Builder is written into the project's files as you make it, and Throw Away Changes puts them back. Two widgets of one project share the Component's file, so the second would change before you've answered. So while you're changing a Component, its new code is kept apart, for this widget only, until you answer (step 9f). If the app closes before that, or a tap on the Home Screen ends the editing, Amper asks the next time you open the widget. In the Builder's chat, "Changes apply as made." would mislead here, so the first picture leaves it out.

### Cases we looked at


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Cases we looked at, scrolls sideways" style="--tw:640px" markdown="1">

| Case | What happens |
|---|---|
| The same one twice in a widget | They're always the same. Both change together, and both take the new name |
| You rearrange, add or remove layers inside it, or drag one out | That's a change to the Component, so the question comes as you save |
| You ungroup it | It's taken apart in this widget only: ordinary layers, no question. The Component and the other widgets stay |
| You delete it from a widget | It's gone there and nowhere else |
| Its Python, by hand or with Edit with AI | Changed only from the Builder, so there's always a save where the question fits. Elsewhere in the project the file is read only, like the files the Builder makes today |
| Its Python, changed in the Files app | Amper notices the next time a widget with it is opened in the Builder, and asks the same question. Until then that one project has a different one |
| You duplicate a project | The copy counts as another widget that uses it |
| A widget from the Gallery or a shared file | Its parts arrive as ordinary layers, so a name can't clash with yours |
| A Component from the Gallery, later | The same as yours: nothing new. Different, with a name you have: it gets a free name ("Flower 2") |

</div>


## 5. Getting the old one back

- **Right after:** one Undo takes all the widgets back, and their badges go. It stays possible until one of them is changed again.
- **Later, in History:** the change is in the History of every project it reached, as "Flower changed, from Water". Go Back asks the same question when that version has an older Flower: **Put Back in All 4 Widgets**, or **Save as New Component…** to have the old one in that project only.
- **What to know:** History belongs to a project, not to one widget. Going back returns that project's other files to the same moment too, and the other projects get only the old Flower.
- A project that keeps no History today still keeps none: one that came from someone else, or a very large one.

## 6. The badge in Projects

**What it is:** a small blue circle with the Components icon at the top right corner of each widget's picture that changed without being opened, and one line on the card: "Flower changed". The widget where you made the change has none.

- **Color:** blue (`#1B6AD6` in light, `#5AA9FF` in dark). Red already means Failing, and iOS uses a blue dot for an app that was just updated. The icon and the words say it too.
- **Beside what's there:** a picture has one mark in that corner. Failing comes first, then this, then the clock.
- **Compact:** the badge is on the small picture, and the line under the name says "Flower changed". A folder shows nothing.
- **A tap** opens the widget as always. A note says "Flower changed here when you changed it in Water, 5 minutes ago", with **Show History**.
- **It goes** when that widget is opened. I'd also let it go by itself after a week, so it never becomes a chore.
- The projects keep their places under Last updated, since you didn't work on them.

**Does it help? A little.** You've just seen every one of those widgets, now and new, before you said yes. So mostly the badge repeats what you know. It's useful days later ("why does Tea look different?") or when the list was long. It's cheap and it's quiet, so I'd keep it: no number, nothing on the app's icon. But the cards already carry Failing, a clock and page marks, and this is the first other color among them. It's the last step, so it can be dropped without touching the rest.

## 7. Add's list, and Edit with AI

It's the Components part of Add's Layers tab, where it is today:

- **Yours** first, newest first, each with its own small picture and how many widgets have it.
- **Ready-made** next, with the line "Add one, then change it like any layer." under it: Board, Chart, Progress bar, Ring gauge, Flipbook, Die, Online game, Leaderboard, QR Code.
- **Patterns** last, as one row that opens every figure (T-14546).
- **Search** finds yours by name along with everything else.
- With none saved, it looks as it does today: no Yours, no Ready-made heading.

**The three dots on one of yours:**

- **Edit…** opens it by itself in the Builder, with sample numbers. Saving asks the same question, about every widget that has it. Saved as new, it's only added to the list.
- **Rename…** The new name shows in every widget, except on a layer you named yourself. Nothing looks different, so there's no question and no badge. A name you already have can't be chosen.
- **Delete…** asks first: "It's in 4 widgets. They keep theirs, but one change won't reach them all any more. This can't be undone." Each becomes an ordinary layer of its widget.

Today Components comes after three other groups, so reaching Yours takes a scroll or a search. The shorter list (T-14719) is the place to mend that; if the Investors choose it, these groups go under More in the same order.

**Edit with AI:**

- **Sees** a short list, only when a request needs it: each Component's name, what it's for, its settings and its data. Yours and ours alike.
- **May** add one, set its settings, and change it. Changing it is like changing it by hand: the question comes as you save, and you answer it, not the AI.
- **Saves only when asked** ("save this as a Component"), and asks for another name if you have that one.
- **Never** renames or deletes one, and doesn't suggest saving.
- Opens from its one place, as now.

Today the app refuses any Python layer the AI adds. So AI can't add a Component with Python in it until T-13680 is done.

**Ready-made Python layers.** Four, from the 13 widgets we made both ways (T-14465). The code exists, but each still reads sample data and has no settings. Evan said ready-made ones can come later, if they prove useful, so saving comes first.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 7. Add&#x27;s list, and Edit with AI, scrolls sideways" style="--tw:1279px" markdown="1">

| Name | Built-in layers draw it? | Why offer it | Data | Settings |
|---|---|---|---|---|
| **Hours of the day** | Worse: the line has one color, and dry hours still get bars | Both judges preferred Python | Weather, ready-made | Warm, Cold, Rain on or off |
| **Year in dots** | Nearly: without the shading | Both judges preferred Python | The date only | Color, Ring Today |
| **Month** | As well, but with 22 layers and 102 rows to set, against 8 and 17 | One part instead of a widget full | The date; busy days from Calendar | Color, First Day, Show Busy Days |
| **Year of days** | As well, but the drawing is 284 KB against 46 | Small enough to share a widget | The days you marked. No ready-made data gives this yet | Color, Weeks |

</div>


Counts and sizes are for the whole test widget. **Left out:** Rain radar (no ready-made radar data); a breathing flower, a clock face and battery rings (built-in layers do as well, or nearly); a tappable grid and map outlines (Board and Shape's Map exist).

## 8. Build steps

**Every number here is a GUESS,** in hours of agent work with tests and one review, without the waiting for test runs. For scale, from git, first landing to last: linked components' logic (T-11776) 3 hours, a Python layer reading its settings (T-9950) 5, one Builder panel (T-12664) 2.5.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 8. Build steps, scrolls sideways" data-n="1 4 5" style="--tw:805px" markdown="1">

| # | Step | Waits for | A | This version |
|---|---|---|---|---|
| 1 | **The Component's file:** make one from a layer, put it into another project, the rules of part 2. *New here:* each layer keeps the Component's name in the design file from the start, and a project has one file for it, not one for each copy | Nothing | 4 | 5 |
| 2 | **Your Components on the phone:** kept outside projects; adding copies the files in, one Undo. *The same* | 1 | 3 | 3 |
| 3 | **Save Component…:** both menus and the sheet. *New here:* no Replace; Save as New Component… | 1, 2 | 3 | 3 |
| 4 | **The Components page:** Patterns' one row, QR Code, then Yours and Search. *New here:* "In 4 widgets" | Patterns and QR Code: nothing. Yours: 2, 9a | 3 | 3 |
| 5 | **Rename and delete.** *New here:* a new name goes to every widget, and Delete takes the name off them | 2, 4, 9d | 1.5 | 2.5 |
| 6 | **Edit with AI:** the list, adding, saving when asked. *The same* | 3; T-13680 for Python ones | 3 | 3 |
| 7 | **A look on the iPhone 17e,** light and dark, and `builder-blocks.md`. *New here:* more to look at | All the others | 2 | 3 |
| 9a | Find every widget that has a Component, in all projects | 1 | | 1.5 |
| 9b | Tell a widget's own settings from a change to the Component | 1 | | 2 |
| 9c | The question: now and new for each widget, the larger view, a busy project | 3, 9a, 9b, 9f | | 4 |
| 9d | Change in all: several projects, all or nothing, with Undo, a line in each History, and the Home Screen | 2, 9a | | 4 |
| 9e | Go Back in History asks too | 9c, 9d | | 2 |
| 9f | Its new code is kept apart until you answer, and the file is read only outside the Builder | 1 | | 3 |
| 9g | Edit… from Add's list. *Can come later* | 4, 9c, 9d | | 2 |
| 9h | The badge, and its blue in every theme. *Can come later, or not at all* | 9d | | 2 |
| | **Total** | | **19.5** | **43** |
| 8 | Four ready-made Python layers, one session each. Not needed for "finished" | T-14650; 1 | 6 | 6 |

</div>


**About twice A.** Without Edit… and the badge it's 39. **Side by side,** the longest chain is 1, 2, 3, 9c, then 9e or 9g, then 7: 20 hours, against 15 for A. Neither includes T-13680, which has its own line.

**What the half-built linked copies give us** ([the design](../amper/linked-components.html), `linked.py` and the `BuilderLinked` files, switched off). From reading the code, not from trying it:

- **Can be used:** making a part from layers and putting one in; the name a layer keeps in the design file, which both readers already accept; changing several widgets with their own settings kept, all or nothing, with one Undo; sending them to the Home Screen; rename and delete.
- **Is missing:** all of that works **inside one project only**. Finding widgets in other projects, writing to several projects at once, a line in each History, and a place for Components outside projects are new. That's most of 9a and 9d.
- **Goes away:** Update, the four states a copy could be in, and the marks on each setting. So do the words "Make Component…", "Use it again, and change every copy at once" and "They no longer change together".

**On the board:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 8. Build steps, scrolls sideways" style="--tw:640px" markdown="1">

| Line | What changes |
|---|---|
| T-7110, your own library in any project | Becomes steps 1 and 2. It no longer waits for T-9995 |
| T-9995, link a component so every copy updates | Becomes 9a, 9b and 9d |
| T-11845, linked copies in Layers and Add | Becomes steps 3, 4 (Yours and Search), 5 and 7, without Replace |
| T-11846, edit a component and list what changes | Becomes 9c and 9g |
| T-11847, mark the settings that are one copy's own | Not needed: there are no marks |
| T-13395, follow a renamed Python file inside components | Still needed, for a Component's own file |
| T-14546, Pattern to Components | Is the first half of step 4. Add QR Code's row to it |
| T-14833, Edit with AI adds and saves Components | Step 6. A taken name is refused, not replaced |
| T-14834, four ready-made Python Components | Step 8, unchanged |
| T-13680, T-14650 | Unchanged; steps 6 and 8 wait for them |
| New lines | 9e, 9f and 9h |

</div>


## 9. Answer A, the simpler one

**Each one you add is its own.** Changing it changes nothing else. To change the saved Flower, you save it again under the same name; the button says Replace, and the ones you've used stay as they are. Two widgets can then each have a "Flower" that looks different. Every copy has its own Python file.

- **For it:** half the work, never a question about other widgets, and nothing on your Home Screen changes because of something you did elsewhere.
- **Against it:** to change five, you change five. And it can't be turned into the other version later without asking about every Flower that has gone its own way.

## Not checked

Nothing was run in the app or on an iPhone. Not tried: the name in the design file for a Component kept outside projects; how long the small pictures take when twenty widgets have it; a layer with different settings at each widget size. The blue was measured for contrast only in the plain light and dark theme (white on it 5.15 to 1, black on the dark one 7.97). Free or Pro: I found no decision about saving Components. I drew it as free; a Pro layer inside one stays Pro, as in any widget. Fonts a person added weren't looked at. How large a saved Component may be is set in step 1, by measuring.
{% endraw %}

</div>
