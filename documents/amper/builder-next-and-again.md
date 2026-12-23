---
layout: "default"
title: "Buttons that show the next item, or another at random (T-11773)"
section: "documents"
description: "Idris and Maren, 2026-12-22. The design T-8082 is built from. Asked by an Investor (#325, c7586360130): Edit with AI refused &quot;Next&quot; and &quot;Again&quot; on a word-of-the-day widget. No app code is written yet."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-next-and-again.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-next-and-again.md</code></span></div><h1>Buttons that show the next item, or another at random (T-11773)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris and Maren, 2026-12-22. The design T-8082 is built from. Asked by an Investor (#325, c7586360130): Edit with AI refused "Next" and "Again" on a word-of-the-day widget. No app code is written yet.

**Status: reviewed, ready to build** (Pernille, section 17), in the order of section 11. "Tried" means run on the Mac, outside the app. Nothing here was run in the app, on a Simulator or on a phone (section 15).

**In short**

- A List gets a new way to draw, **Items one at a time**. All its items travel in the widget, so a tap shows another one at once, with no Python.
- New actions change which one: **Next item**, **Previous item** and **Random item**. A tap saves the shown item's *name*, never its place or a count, so the list may grow, shrink or be sorted between two taps.
- Claude needn't refuse even without them: the same widget works on main today with two functions (tried). Step 1 tells Claude so, gives the card plain words, and waits for nothing.

Paths: P is `pywidget/python/`, I is `pywidget/ios/`, T is `pywidget/tests/`. "(new)" marks what doesn't exist yet. Line numbers are main's at `bf7750c01c`.

## 1. What was refused, and why

Claude stopped at rule B2 ("No code in a design") because the word comes from the data and a button can't change data. Two things are behind that:

1. **Claude isn't told what it needs.** A data function can read what a tap saved (`def read(state):`, T-7932), and a Button can run a function. Together they make both buttons. Its rules name the first only in passing, in the paragraph on Setup.
2. **That way is slow,** since each tap runs Python. In the App Store build, where PyWidget has to run it, a tap took 5.7 and 6.7 s when iOS had to start PyWidget and 1.5 to 1.6 s when it hadn't; one that only changes a saved value took 1.0 to 1.1 s. In a TestFlight build, where the widget runs it, it was 0.75 to 0.98 s against 0.37 to 0.51. (All on Simulators: `documents/app/widget-buttons.md`, "Which build the seen bar is read on".)

Today's Next can't do it either. It counts to a number typed into the design, and it saves a number, which no List reads.

## 2. Which item is shown

The saved value holds the **name** of the shown item. T-11772's section 4 already says how a List's items get their names (the field chosen in its row Tell rows apart by, else `name`, else the item's words). An item with none of these goes by its place, and then only the place is kept, so the Builder and Claude choose the field (sections 6 and 7). The List shows the item with that name. With nothing saved, or with something that is no item's name, it shows the value's start, when it has one and the list holds it (T-11772, section 5), else the first item. In the table, "the first item" is that one, and "the second" the one after it.

A tap on Next reads the names of the list the widget last drew, at the moment of the tap, and goes one on from the shown item. Nobody stores or types a length.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. Which item is shown, scrolls sideways" style="--tw:930px" markdown="1">

| What happened to the list | Shown | Next goes to |
|---|---|---|
| nothing saved yet | the first item | the second |
| other items came or went, in front too, or it was sorted | the same item | the one after it in the new order |
| the shown item is no longer in it | the first item | the second |
| it has one item | that item | the same item |
| it is empty, or there is no data yet | the List's words for an empty list | nothing; what is saved stays as it was |
| the last run failed, or the phone is offline, so it is old | the same item, from the last list that was drawn | the one after it in that list |
| a new day began, with Starts again each day on | the first item, of the new day's list when the data has a step for midnight | the second |
| a number or ticks are saved under that name, from another action | the first item | the second |

</div>


The list is the one in the widget's file (`tree.json`) at the tap, even when a newer drawing hasn't reached the screen yet. When the data has dated steps, it is that of the timeline entry in force: the last one dated not after the tap, or the first when all are later, as the planner picks it.

- **Why a name and not a place.** A word of the day usually puts today's word in front. With a place saved, every new day would swap the word the person was looking at.
- **Why read at the tap.** A Button's rule is written before the data is known, and once for the whole widget (`Widget.actions`), so a length inside it would be an old one. A length sent with the tap would be part of the tap's hash, which covers what a Button sends (`WidgetActionSigning.v`), and a tap on a drawing made before the list changed would count for nothing.
- **Why the first item when the shown one is gone.** It is the same answer as "nothing saved", a start included, so there is one rule, and the data function decides what comes first.
- **Whatever else draws from that saved value sees the shown item too:** This row, Show when, a Value (`shown`, section 16). So in decision-picker the right option is lit before the first tap, and after an option was deleted. A data function and a formula get only what is saved: they run before the list is drawn.

## 3. How the list reaches the tap

Python draws each item's row once and writes them as one new node in place of the List's rows:

    {"t": "OneOf", "k": "…", "p": {"key": "word", "names": ["petrichor", "sonder"],
     "at": [["c", 0, "p", "value"], …], "rest": [[[0, "sonder"], …]]}, "c": [the first row, drawn whole]}

`at` lists the places where any row differs from the first. `rest` holds, for each later row, only its own differences. When items were left out, `of` says how many there were. A row can hold whatever a List's row holds today; its layers stand one under another with the List's `spacing` between them (a `ui.VStack`, as in a List set side by side), and no size's row count applies. An empty list writes no `OneOf`, only the List's words.

- **In Python** it is `ui.OneOf(key, names, row, k=None)` (new), a node like any other, so a size, a place and a look go on it as on a List. It calls `row(i)` once for each item, in order, and holds one later row at a time. The names are words, at least one, none empty and no two alike, or it refuses them: with A, A, B, Next would stay on A for ever. `row_names` (T-9934) makes such names.
- **Two rows are compared by their JSON text,** as `_same._equal` does, never with Python's `==`, for which 1, 1.0 and true are one value (tried: 40 of 60 mixed rows came back wrong). A place is the smallest part that differs. Where two objects haven't the same keys, or two lists the same length, it is that whole object or list.
- **It is a way of writing, as `Same` is, and no new kind of node.** It has its own definition in the schema and stays out of `NODE_TYPES`, which six tests hold equal to other lists of nodes (the schema's, a Live Activity's, the drawing code's). It may stand in `c`, in `alt` (a List with Show when can land there) and as a view's root, but not in another `OneOf`'s row, in a Board's cell or on a Page. `validate`, which runs at every drawing, puts each later row back in turn and checks it like any node (tried: 27 to 55 ms for 500 rows on the Mac). What is counted over a whole tree, such as Buttons of one name, is counted with one row in it, as the widget draws it. Swift's own check of a drawing (`ViewTreeSchema`) sees only the table's shape, so what a later row holds is Python's to check.

**Where Swift puts the row back.** Every drawing of a widget, on the Home Screen and in the app, gets its tree from one function, `TreeTimelinePlanner.entries` (`TreeTimeline.swift:501`). Only a Page has its own (`ProjectPage.swift:501`). It is handed the saved values, none by default. The widget hands over those of the folder it draws from (`key` in `PyWidget.swift`, not `id`: a copy placed with a Parameter has its own). It finds the file's `saved` (T-11772's starts and each-day marks) in the timeline, which keeps it from when it was read. For each entry it puts back one row, at that entry's own moment, before anything looks for Buttons, the age line or a one-time Animation.

- **What stands there then** is a `VStack` with the `OneOf`'s own `k` and look, and the shown row in it. The canvas still finds the List by its `k`, a Button in the row counts once, and whatever reads the tree after that sees an ordinary one. When the table names a place the first row doesn't have, the first row is shown.
- **A copy gets its row at its own moment.** `entries` adds copies of an entry: for the stale mark, for an Animation's start and end, for the age line, and T-9934's at midnight. Each is made from the entry as Python wrote it, never from one whose row is already in place, or the copy at midnight would still show yesterday's item.
- **An entry remembers what it shows** (`TreeWidgetEntry.shown`, new: the shown item's name for each saved value). `TreeEntryView` lays that over the saved values as it draws, so This row, Show when and a Value see the shown item (section 2). The draw can't work it out: by then the names are gone.
- **With nothing saved,** as in the Gallery, it is the start, else the first item.

**A tap on a Button inside a row** says its place and a hash, never which row it was on. One function finds the Button for every tap (`WidgetActionSigning.candidates`). It puts the shown row back first, as the drawing did, and looks at that place, as today. When no Button there has the tap's hash, because a quick second tap came from the row before, it goes through the other rows' Buttons of that name, whatever their place. The hash covers the name and all a Button sends, so the one it finds does what the tapped one would have done.

**Under Test in the Builder** (T-10081) a tap's rules come from the drawing on the stage, while the test's copy of the widget holds the widget's last drawing from before the test, which is older than the last edits or missing. So `WidgetStateRules.apply` takes the lists, and T-9934's `saved`, from the tree the rules came from: `tree.json` for a tap on the widget and for a link, the stage's own tree from `BuilderCanvasModel.testRule`. Without that, Next would do nothing there.

*Tried:*


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 3. How the list reaches the tap, scrolls sideways" style="--tw:543px" markdown="1">

| Drawn | Every row whole | As a table |
|---|---|---|
| 500 words with a kind and a meaning | 639,501 bytes | 52,773 |
| 60 rows that differ in colours, hidden lines and lists inside | 76,891 | 44,032 |

</div>


Swift put back all 60 rows equal to Python's. Python drew the 500 in 77 ms on the Mac and never held more than 75 KiB for them.

**Once for all sizes.** A tree has 512 KiB, and today a design's view is written once for each of eight sizes. Of 121 study designs, 116 write the same view eight times and two write it once: 12,805 KiB where 1,655 would do. The other three don't fit at all (tried). T-10029 writes it once, and this note needs that, drawn once too. If T-10029 isn't on main when step 2 starts, step 2 writes one view for a design with such a List, in the form `ui.Screens` uses today.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 3. How the list reaches the tap, scrolls sideways" style="--tw:640px" markdown="1">

| <span title="A measured fact that holds a grade below a letter, however good the rest is.">Cap</span> (new) | Why |
|---|---|
| the first 500 items take turns | every one is drawn at every run. The same 500 as How many counts (T-11772, section 7) |
| 256 KiB of rows and names in one List, in one entry, then no more items | half of the tree's 512, so the rest of the widget has room. Two Lists that both come near it meet the tree's own limit |

</div>


The Builder says so when a list is longer: it finds the `OneOf` in the canvas's tree by the List's `k` and reads `of`. A longer list can send a different 500 each day. **Pictures from the web keep today's cap:** a widget keeps the 24 it used last (`net.PICTURES_KEPT`), so in a longer list of web pictures some items show without theirs. The page says so (step 6). Dated data keeps today's rules: a later entry with the same list shares the first one's table (`Same`), and entries far ahead are left out once they don't fit or drawing has taken 0.8 s (`_time.py:207`, `:216`).

## 4. The two operations


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 4. The two operations, scrolls sideways" style="--tw:916px" markdown="1">

| Python | In tree.json | What it does |
|---|---|---|
| `ui.Op.next_item(key, by=1)` | `{"op":"next_item","key","by"}` | saves the name of the item `by` places on, round and round. `by` is whole, −1,000 to 1,000; −1 goes back |
| `ui.Op.random_item(key, repeat=False)` | `{"op":"random_item","key"}`, and `"repeat": true` | saves the name of another item, picked at random |

</div>


**Exactly,** in both languages. `names` are those of the first `OneOf` with this key in the entry in force, and `n` is how many. First means in the order `WidgetActionSigning.defaults` goes today: the sizes by name, then the one `view`; in a tree, a node, its `c`, its `alt`. With none, the values stay as they were, and the tap still ends as one that saved (`.committed`), as any tap that changes nothing does today: every other answer leaves a line in Activity for a tap that didn't run (`WidgetStateRules.answer`; no mark on the widget since T-10073). `shown` is the place in `names` of what is saved; when that isn't there, or isn't words, the place of the start; when that isn't there either, 0. Words are compared by code points, as in T-11772's section 3.

- `next_item` saves `names[(shown + by) mod n]`, where mod is never negative.
- `random_item` is handed a number `r`, whole, from 0 to 2^53 − 1. With one item, or with `repeat`, it saves `names[r mod n]`. Else it takes `i = r mod (n − 1)`, adds 1 when `i` is `shown` or more, and saves `names[i]`.

**Who applies them.** In the app always Swift: a tap on a Button made of rules runs no Python, in the widget, through a link or under Test (`TreeActionButton.swift:202`). It reads the names from the tree itself, once a tap, and only for these two (`WidgetStateRules.apply`). Python's `Widget.run_action` takes `rows` and `random` for the tests; without `rows` the two change nothing there.

**Why an operation for random, and not a function.** It is one line of arithmetic on names the widget already holds. A function would cost section 1's wait.

**Why it doesn't repeat.** A tap that brings the same word again looks like a tap that didn't work. **Can repeat** turns that off, for draws where each time must be fair by itself: "Who does the dishes?" Both are for words, prompts and choices. Nothing here is for betting, and no ready-made piece or example is about it.

**How two languages are held equal when the outcome is random.** The rule doesn't make the number; it is handed one. Swift takes it from `SystemRandomNumberGenerator` and Python from `os.urandom`, one for each `random_item` in a tap, kept the same when a save has to be tried again. Everything after that is exact. So a shared example row gives the numbers (`random`) and the lists' names (`rows`), and both languages must give the same item.

*Tried,* in Python and in Swift: all 47 rows of section 16 come out right in both, and 60,000 random taps came out the same (the reviewer's copies, written from this text alone). Of 100,000 picks made in Swift beside C of five items, A got 24,980, B 24,976, D 25,050, E 24,994 and C none.

**The closed list** (L5, section 15 S2) gets a dated line: "`next_item` and `random_item` join. They read the names of the list the widget itself drew, and nothing else." No condition, no sum, no reading of one saved value into another.

## 5. Between the tap and the next refresh

- The new item shows at once with everything in its row, from the table (pictures from the web: section 3). The tap asks for no run.
- What is outside the List stays. A data function that reads the saved name (`state["word"]`) answers with the next run. A formula that reads it makes the widget run at once (T-9946).
- A refresh keeps the item while the list still has it. It never picks again by itself.
- Two quick taps are two steps, each from what the one before it saved. If PyWidget saves at the same moment the tap reads again, up to four times, as today.

## 6. By hand

*Names and words: Maren, 2026-12-22, final. In the Builder's own sentences "list" and "button" are small, as today.*


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 6. By hand, scrolls sideways" style="--tw:1185px" markdown="1">

| Where | Row | Choices | The line under it |
|---|---|---|---|
| List | **Items**, today's menu | today's three, and **Items one at a time** | Shows one item at a time. A button set to Next item or Random item shows another. |
| List, one at a time | **Starts again each day** (T-11772's) | off, on | At midnight the list goes back to its first item. |
| Button, When pressed, under a new heading, **Show another item** | **Next item** | **List** | Shows the next item of a list. After the last comes the first. |
| the same | **Previous item** | **List** | Goes back one item in a list. Before the first comes the last. |
| the same | **Random item** | **List** | Shows another item of a list, picked at random. |
| Random item | **Can repeat** | off, on | Off, each tap shows a different item. On, any item can come up, the one showing too. |
| Button, When pressed, under **Change a saved value** | **Next page**, today's Next | How many, as today | Counts up from 0 and starts again, to turn pages you made. |

</div>


- **Items, and no row called Show.** A List's panel has "Show when" and "Shows" already, and a Value in it "Shows, from each item". One at a time also takes the place of the other ways to lay items out, so it is one more choice of that menu, and in the file one more value of its setting, `axis`.
- **Next item and Next page** stand under two headings, and Next page gets a line of its own in place of the one all four actions share today. Only the menu's word changes: in the file it stays `next`, and its Button still starts as "Next".
- **Previous item** is `next_item` with `by` at −1. A person who wants a Back button finds it by its name, with no row for a direction.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 6. By hand, scrolls sideways" style="--tw:586px" markdown="1">

| | Next item | Previous item | Random item |
|---|---|---|---|
| The words a Button starts with | Next | Back | Random |
| VoiceOver, when it shows only an icon | Next item | Previous item | Random item |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 6. By hand, scrolls sideways" style="--tw:640px" markdown="1">

| When | What the Builder says |
|---|---|
| The widget has no such List | This needs a list set to Items one at a time. Add one, or change a list you have. |
| The Button's List was deleted | This button's list was deleted, so a tap does nothing. Choose another list. |
| Its List shows all its items again | This button's list shows all its items, so a tap does nothing. Set it to Items one at a time, or choose another list. |
| The data has more items than a widget holds | The first 500 of 812 items take turns. A widget can't hold more. |

</div>


The second and third carry the warning triangle, on the Button and on its row in Layers, as a missing function does. There VoiceOver says "Button, its list was deleted" or "Button, its list shows all its items". Under Test a tap on such a Button says its sentence from this table, all three. What T-10081 says for a tap it has no rule for (`BuilderTestWords`), to try it on the Home Screen or to name the saved value, would be wrong here.

- **The short way:** the Add menu gets one ready-made piece, **One at a time**: "Words, quotes or ideas from a list, with Next and Random buttons." It is a List set to Items one at a time, with a Next and a Random Button already joined to it. Choose its data and it works. The data can be a list typed in Setup, so none of it needs code.
- **The long way:** add a List, choose its data, set Items to Items one at a time, add a Button, choose Next item. The List's name is filled in when there is only one.
- **Nobody sees a saved value's name.** The Builder makes it when Items one at a time is chosen (`pick`, then `pick_2`), and sets **Tell items apart by** when it is empty: `name`, else the first field whose words differ in every item of the sample.
- **With Items one at a time** the List hides its rows for each size. They stay in the file.
- **A Button in the List's own row** starts with that List. Clear, from T-9934, brings a list back to its first item.
- **A second List** on the same saved value, for another place in the widget, starts with the first one's data and names. Where a file makes them differ, the tap goes by the first one.
- A List in another List's row or in a Board's cell isn't offered Items one at a time: every row would need its own saved item.

## 7. Edit with AI

**Now (step 1a), with today's parts.** These lines join Claude's rules, before the hard ones.

> **What a tap can change.** Next, Back, Again or "another one" can always be made, so never refuse them. A count, a switch or a page is a saved value. To step through data, write a function for the Button that changes a saved value, and let the data function read it: `def read(state):`, or `def read(state, settings):`. It gives every value it always gives, None when there are no items. Take chance from `os.urandom`: with `import random` a tap can't run inside the widget.

    import os

    def next_word(state, args):
        return {**state, "place": state.get("place", 0) + 1}

    def another_word(state, args):
        step = 1 + int.from_bytes(os.urandom(4), "big") % max(1, len(load()) - 1)
        return {**state, "place": state.get("place", 0) + step}

    def read(state):
        words = load()
        return words[state.get("place", 0) % len(words)] if words else {"word": None, "meaning": None}

*Tried* as they stand in the app's own runtime on the Mac, with lists of five, two, one and no words; in 40 taps Again never gave the same word twice running. Two things came out of that. Returning `{}` for an empty list fails the run. And `random` is refused by the check that lets a tap run in the widget (`lane.py`), so PyWidget would have to run it.

The rules change so:


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 7. Edit with AI, scrolls sideways" style="--tw:909px" markdown="1">

| Rule | Today | Now |
|---|---|---|
| B2 | "What changes while the widget runs … reaches it only through a bind name" | "No code in a design file. Every value in it is a setting of its kind, never code, a formula or an expression. This says where things are written and is no reason to refuse: what comes from the web or is worked out is a data function's value, connected with set_bind; what a tap changes is a saved value, changed by the Button's action or its function. Never write the setup yourself." |
| B1 | ends "… or a shadow" | that goes: the Builder has had a Shadow row for a while |
| B4 | "Two sizes … systemSmall and systemMedium only" | the catalog's eight sizes. T-10088's step 2 plans the same change; whichever lands first makes it |
| "When a request breaks a hard rule" | "Don't work around it" | "First look for a way inside the blocks: another block or setting, a saved value, a data function, a function. Only when there is none, call builder_conflict", and then what section 8 asks of its two sentences |

</div>


When T-9946 is built, its words for B2 (builder-formulas.md, section 6) take the place of the first two sentences here, and "or is worked out" goes from the third: what is worked out can then be a formula. The rest stays.

**When the actions are built (step 4)** the paragraph and its code become:

> **What a tap can change.** Next, Back, Again or "another one" can always be made, so never refuse them. Let the data function return the whole list, the item to show first in front. Draw it with a list whose `axis` is `one`, whose `key` names a saved value, and whose `row_name` is the field that tells its items apart (not needed when that is `name`). A button with action `next_item` and the same `key` goes one on (`by` −1: one back), however long the list is by then; `random_item` takes another at random, never the one shown unless `repeat` is true.

`test_ai_edit_builder.py` holds this text to the catalog, as it does today.

## 8. The card

*Words: Maren, 2026-12-22, final.*

**What changes for the app.** `builder_conflict` keeps `rule`, for Claude and the log only, and in place of `why` gives two sentences for the person: `cant` (what the Builder can't do) and `instead` (what to ask for). The app shows them, never the rule. A sentence is dropped, and the words below stand in, when it is empty or over 160 letters, or holds a rule's id or name, a file's name (letters, a dot, then `py`, `json`, `csv`, `txt`, `md`, `png`, `jpg` or `svg`; "km/h" is no file), `_`, a brace or a backtick. An id that isn't B1 to B5 takes the last row.

A rule's text reaches the screen in five places today, and all five change: the card in the sheet (`AIEditView.swift:338`), the card in the chat (`AIEditChatView.swift:208`), the chat's step line (`AIEditSession.swift:1017`), three refused changes (`AIEditBuilder.swift:546`, `:608`, `:639`, which hold "(B1)" and the like), and a call with a wrong id, which the chat shows as "A step refused: There is no hard rule …: name one of B1, B2, B3, B4, B5." (`AIEditSession.swift:1008`).

**An example.** Asked to "blend the title into the photo behind it", which Python can do (`blend_mode`) and the Builder has no row for:

> **This can't be done in the Builder**<br>
> The Builder has no setting that blends a layer into the one behind it.<br>
> You could ask: “Make the title see-through, so the photo shows under it.”<br>
> [Ask this instead]<br>
> [Change my request]<br>
> Continuing turns the Builder off for this project. If you turn it back on later, Claude's change is lost.<br>
> [Continue without the Builder]


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 8. The card, scrolls sideways" style="--tw:617px" markdown="1">

| From top to bottom | Compared with today |
|---|---|
| The title | the same: it says what happened |
| What can't be done, what to try | in place of the rule and `why`: `cant`, then `instead` in quotes, always a request in the person's own voice |
| **Ask this instead**, the one filled button | new: sends the words in the quotes. After a no most people want the nearest yes, and this is one tap with no typing. Change my request can't do it: it brings back what was just refused |
| **Change my request** | the same, for one's own next try, now with the keyboard up |
| The note | shorter, and it tells the price: going back writes the Builder's own files again (`BuilderKeep.restorePlan`) |
| **Continue without the Builder** | the same: it says what it does. For B4 it goes, and the note with it, since Python has the same eight sizes |

</div>


Words already typed in the field stay there, whichever of the first two is tapped (today Change my request writes over them, `AIEditSession.swift:791`). What Claude is told of the card says today that the person sees the rule and has two choices (`AIEditBuilder.swift:460`, `:488`, `AIEditSession.swift:1015`), and `documents/app/ai-edit.svg` draws two. Now the person sees two sentences and has three choices.

**When Claude's own sentence is dropped**


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 8. The card, scrolls sideways" style="--tw:944px" markdown="1">

| When | What can't be done | You could ask |
|---|---|---|
| B1: no layer or setting for it | The Builder has no layer or setting that Claude can use for this. | Do the closest thing the Builder can. |
| B2: only Python could do it | This needs code, and a layer can't hold code. | Do this in a function, and show the answer in a layer. |
| B3: the widget's drawing changed by hand | The Builder writes this widget's code, so it can't be edited while the Builder is on. | Make this change in the layers. |
| B4: a size the Builder doesn't have | The Builder doesn't make widgets in this size. | Make it for the closest size the Builder has. |
| B5: the design would be too big | This is more than the Builder can fit in one widget. | Make a simpler version that fits. |
| Anything else | The Builder can't make this change. | Do as much of this as the Builder can. |

</div>


Each is true of every request of its kind. B1 says "that Claude can use" because the Builder does have an Animation, whose frames only a person can make. Each request can be sent as it stands, so the button is always there.

**What Claude is asked,** after section 7's "Only when there is none, call builder_conflict":

> Call it only for what Python could do in this widget and the Builder can't. What PyWidget can't do at all (a font file, sound, scrolling, another size) gets no card, and neither does what only the person can do in the Builder (their own photo: an Image layer; their own pictures or video, moving: a Flipbook, in the Add menu; their own 3D model, an .obj or .stl file: a Pattern layer set to 3D Model, in its Model row). Then change nothing and say so in one sentence. For the card give two plain sentences of at most 20 words each. `cant`: what in the request the Builder can't do, beginning "The Builder". `instead`: the nearest thing you can make now, written as the person's next request, because one tap sends it. Say layer, not block, and name no file, setting or code. Never name a rule to the person, in the chat either.

That keeps the title true, and keeps people from turning the Builder off for something Python can't do either.

**Once it is answered** the card closes and leaves its words in the chat as one small line, the step line, so they can be read while typing: `cant`, then "You could ask:" and `instead`. The line has the card's icon, not the tick of a step that worked. It isn't drawn while the card is up, or the same words would stand there twice.

**The four refused changes.** The fourth, a person's own 3D model, came to main on 12-22 (T-11374). It names no rule, but the chat shows Claude's text for it too. Claude keeps its text. A refusal can carry a line of its own for the person already (`Refusal(words:line:)`, `AIEditSession.swift:939`). The person's whole line is:


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 8. The card, scrolls sideways" style="--tw:640px" markdown="1">

| Refused (`AIEditBuilder.swift`) | The person's line |
|---|---|
| a design the Builder can't read (`:546`), or one written for another widget (`:548`) | The Builder couldn't use Claude's change, so it wasn't saved. Claude is told why. |
| an Animation added, deleted or its frames changed (`:608`) | Only you can add or delete an animation or change its frames, so Claude's change wasn't saved. |
| a 3D model written, changed, or taken out of a Pattern still set to 3D Model (`:574`) | Only you can give a 3D model its shape, by choosing a file, so Claude's change wasn't saved. |
| the widget's code (`:639`) | The Builder writes this widget's code, so Claude's change to it wasn't saved. |

</div>


**On the screen and aloud**

- **It opens at its title,** and VoiceOver goes there. Today the chat scrolls to its own end, which would hide the title: the card is about 350 points tall, and the half-open chat in the refusal's screenshot shows about 330.
- **VoiceOver** reads the title (a heading), what can't be done and what to ask as one piece, then the first two buttons, the note and the last button, so the price is heard before it. The icon isn't read. In the sheet the note is a row above the button too, not the section's footer.
- **The largest text:** the buttons stand one under another at every size, as wide as the card and 44 points or taller; today's two share one line. Words wrap, nothing is cut, and the icon beside the title goes at the accessibility sizes. *Tried* as a drawing in a browser on the Mac, 390 points wide: it holds, about two screens tall.

**When T-11691's Python layer is in** (its step 8), a layer can hold code, and B1 and B2 stop almost nothing. That step makes both requests "Do this one layer in Python.", and B2's first sentence "This needs code, and only a Python layer holds code."

## 9. The design file, the catalog's version, an older app

    {"block": "list", "set": {"bind": "words", "axis": "one", "key": "word", "row_name": "word"}, …}
    {"block": "button", "set": {"action": "next_item", "key": "word", "label": "Next"}}
    {"block": "button", "set": {"action": "random_item", "key": "word", "label": "Again", "symbol": "shuffle"}}


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 9. The design file, the catalog&#x27;s version, an older app, scrolls sideways" style="--tw:519px" markdown="1">

| Setting (new) | On | Values |
|---|---|---|
| `axis` | List | also `one` |
| `key` | List | the saved value's name, read only with `axis` at `one`. Without one the List draws its first item |
| `action` | Button | also `next_item`, `random_item` |
| `repeat` | Button | true: `random_item` may pick the shown item |

</div>


`next_item` uses the Button's `by`, as Add 1 does; Previous item writes −1. `row_name` is T-9934's. The three compile to two rules, and to one line where the List's rows stand today (`list_row_1` draws one item, as now):

    widget.state_action('button_1', ui.Op.next_item('word'))
    widget.state_action('button_2', ui.Op.random_item('word'))

    ui.OneOf('word', row_names(items_1, 'word'), lambda i: list_row_1(items_1[i], i), k='…')

- **The version.** All four take the catalog's next free minor when step 4 is built (43 is taken today; T-11772's note was written at 41). The file's own `version` and `catalog` numbers stay, and a design with none of these compiles to the same bytes as before.
- **An older app** refuses the design as `bad_setting` and leaves the file alone. *Tried* with today's reader: "The block “List” has a setting the Builder can't use.", and the same for "Button". Nothing more is built, for T-11772's reason (section 9): no public version exists, and an app and its widget update together.
- **With "then open"** the actions work: they need nothing from the row, so PyWidget can apply them as it applies Next.
- **The Gallery:** the Button's settings join `drop` in `community.BLOCK_RULES`, so a shared Button still only refreshes. The List's only draw, so they travel, and a copy shows its first item.
- **Where something is missing,** the face is drawn with no tap: no `key`, no List drawn one at a time with that key, a Button in a List inside a List. `axis` at `one` in a List inside a List, or in a Board's cell, draws all items, as when it is absent.

## 10. The three designs left to this note, and where it ends


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: 10. The three designs left to this note, and where it ends, scrolls sideways" style="--tw:491px" markdown="1">

| Design | Now |
|---|---|
| tools/decision-picker | falls to rules: Random item with Can repeat on, as its function does today, over the options typed in Setup. Its data function goes too |
| time/journal-prompt | falls to rules: Next item, and Starts again each day. Its data function sends the prompts from today's on, with a step for midnight |
| play/d20-roll | stays a function. Its last twenty rolls need a List drawn from a saved value, and none of the other 36 designs wants that |

</div>


*Tried:* 2,000 taps on each of the first two, beside its old function, with the same random numbers and days passing. The options, the lit option and the prompts were the same each time.

- **T-9934 (T-11772's note)** has everything a tap does to a saved value without knowing a list: add, tick, clear, set. The names of items, Starts at, each day, and the caps on a saved value are its rules, used here as they are.
- **T-9946 (T-11774's note)** has everything worked out. A formula may read the saved name. No action here reads a formula's answer.
- **T-9996 (T-11777's note, not written yet)** has more than one thing for one tap, and "if": "on the last item, open the app", "pick another and count it". Both operations here are ordinary entries of a tap's `ops`, so its list of steps can hold them.

## 11. Build steps


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: 11. Build steps, scrolls sideways" data-n="1" style="--tw:814px" markdown="1">

| Step | What | Files | Xcode |
|---|---|---|---|
| 1a | What Claude is told today (section 7), and plain words in all five places (section 8). **Waits for nothing** | I`App/AIEdit/`: `AIEditBuilder.swift`, `AIEditSession.swift`, `AIEditView.swift`, `AIEditChatView.swift`. I`Tests/AIEditBuilderTests.swift`. T`dsl/test_ai_edit_builder.py`. `documents/app/ai-edit.md`; [`documents/app/edit-with-ai-reads.md`](edit-with-ai-reads.html) (written by its script) | yes |
| 1b | The card as section 8 draws it: Ask this instead, the order, the largest text, VoiceOver, opening at its title | the same four Swift files, I`UITests/AIEditChatUITests.swift`. `documents/app/ai-edit.md`, `documents/app/ai-edit.svg` | yes |
| 2 | The two operations and `ui.OneOf` in Python | P`pywidget_ui/`: `_one_at_a_time.py` (new; never `_one_of.py`, which would replace the package's own `_one_of()`), `_saved_values.py` (T-9934's), `__init__.py`, `__init__.pyi`, `_validate.py`, `API.md`. The two caps in P`pywidget_builder/catalog.py` (`LIMITS`) and `pywidget/docs/guide/builder-limits.md`. `pywidget/docs/design/viewtree.schema.json`. T`fixtures/state-ops-vectors.json`, T`fixtures/one-of.json` (new), T`dsl/test_state_ops_t6888.py`, T`dsl/test_one_of.py` (new). The dated line in `L5-interactivity.md` | no |
| 3 | The same in Swift. **Lands with 2:** both read the same rows | I`Shared/`: `WidgetStateOps.swift`, `WidgetStateRules.swift`, `TreeOneOf.swift` (new), `TreeTimeline.swift`, `TreeView.swift`, `WidgetActionSigning.swift`, `WidgetButtonIntent.swift` (hands the tap's hash to the search), `StateLinkRoute.swift` (a line in `v` for each). I`Widget/PyWidget.swift` and I`App/Builder/BuilderCanvasView.swift` hand over the saved values, I`App/Builder/BuilderCanvasModel.swift` the stage's tree. I`Tests/`: `WidgetStateOpsTests.swift`, `WidgetStateRulesTests.swift`, `TreeOneOfTests.swift` (new), `TreeTimelineTests.swift`, `BuilderTestRunTests.swift` (T-10081's). `documents/app/widget-buttons.md`: the two operations | yes |
| 4 | The file, the compiler, Claude's new paragraph | P`pywidget_builder/`: `catalog.py`, `design.py`, `compiler.py`, `community.py`, `checks.py`, `blocks/list.py`, `blocks/button.py`. I`Core/Sources/PyWidgetCore/BuilderDesignReader.swift`, I`App/AIEdit/AIEditBuilder.swift`. T`builder/test_next_item.py` (new), T`dsl/test_ai_edit_builder.py`. T`builder/`: `test_rules_buttons.py`, `test_survey_buttons.py`, `test_shared_builder.py` and `test_place_from_data.py`, which list today's actions and ways to lay out items. [`documents/app/edit-with-ai-reads.md`](edit-with-ai-reads.html) (written by its script) | for the reader |
| 5 | Its rows and the ready-made piece. **The first thing people can use** | I`App/Builder/`: `BuilderRulesActions.swift`, `BuilderListBlock.swift`, `BuilderPalette.swift`, `BuilderAddComponents.swift`, `BuilderLayerRow.swift` (the warning triangle), `BuilderCanvasModel.swift` (what a tap says under Test). I`Localization/Localizable.xcstrings`. P`pywidget_builder/ready.py`. I`UITests/BuilderNextItemUITests.swift` (new), I`Tests/BuilderTestRunTests.swift` | yes |
| 6 | decision-picker and journal-prompt without their function, and the pages | the two survey folders; T`widgets/test_next_item_designs.py` (new). `documents/app/widget-buttons.md`, `documents/app/builder-blocks.md` | no |

</div>


- **On the board:** 1a and 1b are T-11999, because they answer what the Investor saw and wait for no other build. 2 and 3 are T-12000. 4 to 6 are T-8082.
- **How long.** 1a, 1b and 6 are one sitting of about 45 minutes each. The others are two. 2 and 3: first the operations with their rows, then the node. 4: the file, both readers and the compiler, then the Gallery and Claude's text. 5: the rows of the List and the Button, then the ready-made piece and the warnings. A half can land alone, but each half of 2 lands with the same half of 3.
- **What each waits for.** Step 2 waits for T-9934's steps 1 and 2 (the start, each day, and how a tap and a draw apply them), so T-12000 can start when those two are on main, before the rest of T-9934. Step 4 waits for its step 5 (`row_name` and `row_names`), and Starts again each day for its step 7. Without that last one everything else here works. T-9946 isn't needed: nothing here changes without it. For T-10029 section 3 says what to do when it isn't there. T-10081 (Test in the Builder) isn't on main today; whichever of it and step 3 lands second hands over the stage's tree and brings its test.
- **What needs no change:** `TreeStateWhen.swift`, `TreeTapPlan.swift` and `ViewTreeSchema.swift`. The first two only meet the tree with the row put back, and the third reads any schema.
- The goldens and the block digests are written by their scripts, as in T-11772's section 11.

## 12. Test plan

T-8082 asked for this before the split of section 11: "seen: on the iPhone 17e Simulator, a Next and an Again button step through a list whose length changes and pick a random item, made by hand and by Edit with AI, and a refused request shows a plain sentence". The last part is T-11999's now.

**Seen on the iPhone 17e Simulator**

1. *By hand (step 5, T-8082).* Type three words into a Setup list and add the ready-made piece. Press Test before the widget is ever sent: Next shows the second word. Then put it on the Home Screen. Next three times comes back to the first word. Add two words in Setup: the shown word stays, and Next goes on through all five. Take the shown word out: the first one shows. Random ten times: never the same word twice running.
2. *By Edit with AI (steps 1a and 4).* A scripted answer (`PW_AIEDIT_FAKE_SCRIPT`, `AIEditFakeAnswer.swift`) to "Add a Next and an Again button" makes the widget, and the taps of 1 work on it: with two functions after step 1a (T-11999), with the new actions after step 4 (T-8082). No card comes up.
3. *A refusal (step 1b, T-11999).* A scripted refusal shows the title and two plain sentences without scrolling, in the chat and in the sheet. At the largest text size it opens at its title and nothing is cut. Ask this instead sends the words in the quotes, and the Builder stays on. The card leaves its one small line.

**On the Mac (land:host)**

- **What Claude is told (steps 1a and 4).** The test runs section 7's code lines as they stand in Claude's text, over lists of five, two, one and none, and `lane.py` lets them run in the widget. The text calls Next and Again possible, names `def read(state)`, no longer refuses a shadow, and lists exactly the catalog's sizes. Every action and setting it names is in the catalog.
- **The rules (step 2).** Section 16's rows, beside today's 49 and T-11772's. 20,000 random taps over lists that change between them: what is saved is always a name of the list as it was at the tap, and `random_item` never leaves the shown one. 100,000 picks beside one of five: each other item gets 24,000 to 26,000.
- **The table (step 2).** Each row put back from the table equals the row drawn alone: rows with a colour from data, a hidden line, an inner List, a Button, a picture, and one place that holds 1, 1.0 and true in turn. One, 500 and 501 items (`of` says 501), and rows past 256 KiB; no items write the List's words. No names, an empty one or two alike are refused, and so is the node where section 3 doesn't let it stand. A failed run leaves the old table in place.
- **The compiler (step 4).** Section 9's design compiles, and its taps give section 2's table, line by line. A Button with no such List draws its face alone. Two Lists on one value. Each wrong setting is refused in both readers. A design with none of these compiles to the same bytes. `test_community.py`, `test_limits.py`, `test_catalog_minor.py` and `test_module_size.py` pass.
- **The designs (step 6).** decision-picker and journal-prompt draw what their old functions drew, over 2,000 taps with days passing and with the same random numbers. The lit option too, before the first tap and after an option was deleted.

**In Xcode (land:xc)**

- `WidgetStateOpsTests` (step 3): the same rows as Python. `WidgetStateRulesTests`: the names come from the entry in force, just before and just after a dated step. Two quick taps are two steps. A save tried again keeps its random number. A tap with no list, or an empty one, leaves the saved values as they were and no line in Activity. Where the Lists of two sizes differ, the first one's names are used. After Next, a quick tap that was made on the row before still does what that row's Button does.
- `BuilderTestRunTests` (step 3): under Test, Next shows the second item in a design that was never sent, and in one whose last drawing had no such List. (Step 5): a tap on a Button with no List, a deleted one or one that shows all its items says section 6's sentence.
- `TreeOneOfTests` (step 3): Python's `one-of.json` is put back the same, in a `VStack` with the List's `k` and look. A saved name that is gone shows the start, else the first. A Button in a row counts once and sends its own row's item. The copies at the stale mark, at an Animation's end and at the age line's midnight show the item of their own moment. A later entry that shares the node (`Same`) draws. An age line and a one-time Animation in a row are found. This row and Show when follow the shown item. With Starts again each day, the entry at midnight shows the first item, and the one before it the picked one.
- `AIEditBuilderTests` (step 1a): for each rule, two good sentences are shown as they are, and an empty one, a long one and one with a rule's id, a rule's name, a file's name or code give section 8's words. So does an id that isn't B1 to B5. "km/h" passes. No line a person can see matches `\bB[1-5]\b`: the card in both places, the step line, the refused changes. Each of the four refused changes shows its line of section 8 and nothing of Claude's text.
- The card (step 1b): Ask this instead sends exactly the quoted words. Words already typed in the field are still there after either of the first two buttons. A B4 card has no note and no Continue without the Builder. The step line isn't drawn while the card is up. In `AIEditChatUITests`: the title is on the screen when the card comes, in a half-open chat, and the parts are read in section 8's order.
- `BuilderNextItemUITests` (step 5): the rows write section 9's file. Deleting the List, or setting it to show all its items, marks the Button.

**Owed, no gate:** one real answer from Claude, with an Investor's key. The time of a tap on an iPhone. VoiceOver on the Home Screen after a tap.

## 13. Choices that could have gone the other way


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: 13. Choices that could have gone the other way, scrolls sideways" style="--tw:960px" markdown="1">

| Chosen | Instead | Why |
|---|---|---|
| The name is saved | the place | section 2: with today's word in front, every new day would swap the word |
| The names are read at the tap | a count written into the action | the action is written before the data is known |
| The first item, when the shown one is gone | the item now in its place | one rule with "nothing saved"; the place would have to be saved too |
| Every item travels in the widget | the tap runs the widget for the next one | section 1: in the App Store build about 1 s, not 1.5 to 6.7 |
| A table of differences | each item under its own Show when | 500 words are 640 KB that way, more than a tree may hold |
| The same | the new node with every row whole, and no differences | simpler by about 65 lines in the two languages, but only some 200 of those words fit in 256 KiB, and a year of them is 365 |
| The first 500 | the 500 around the shown item, then a run for more | two more rules, and a tap at the edge would wait. Nobody has asked for more |
| Never the same item twice running | every item equally likely | section 4; Can repeat gives it back |
| Actions of their own | more choices under today's Next | it counts pages in a design that has no list, and stays |
| Another at random | each once before any comes again | that needs a second saved list of what was shown. Nobody has asked |
| Our words when a sentence of Claude's isn't plain | Claude is asked to write it again | one more call on the person's own key, for what should be rare |

</div>


## 14. For the notes beside this one

None of T-11772's operations, starts, caps or example rows change. Six things for T-9934's build to know, which its own note now says too:

- **Its section 5** takes `saved` from the tree.json a tap's rules came from. Under Test in the Builder (T-10081) the rules come from the tree on the stage, so `WidgetStateRules.apply` is handed that one: by its step 7 for `saved` or by step 3 here for the lists, whichever is built first.
- **One step more in its `seen`:** what a draw reads of a saved value that a one-at-a-time List uses is the shown item (section 2). Step 3 here adds it; for every other value nothing changes.
- **Two names,** Maren's: **Next page** for Next in the menu, and **Tell items apart by** for Tell rows apart by. The file's `next` and `row_name` stay. Whichever is built first changes them.
- **Its section 2:** d20-roll moves to the functions, so the 37 come to 2, 3, 3, 3, 1, 3, 2 and 20.
- **Its section 7** works out How many's 500 names for four sizes. A design that names no `sizes` is drawn for eight, and 500 names of 60 three-byte letters are then about 730 KB, more than a tree holds. T-10029 settles it; until then that cap's edge test would fail.
- **Its section 9** starts from minor 41. Main is at 43.

## 15. What was tried, and what was not

*Tried on the Mac,* at main of 2026-12-22, with scratch copies kept outside the repo. In the app's own runtime: the refused widget made with two functions, and section 7's lines as they stand. In rough copies, not code to ship: the operations and `shown` in Python and in Swift, the table written by Python and put back by Swift, the two designs beside their old functions. With today's compiler: the size of 121 study designs, and the refusal of all four settings of section 9.

*Read only:* the app's Swift, the Gallery's rules, and everything said here about the notes beside this one.

*Not checked:*

- anything in the app, on a Simulator or on an iPhone, and so how long 500 rows take on a phone;
- what Claude really answers with the new words;
- whether the build that refused on 12-10 already had T-7932, which reached main that night;
- a Pattern, a Chart or a picture in 500 rows;
- what VoiceOver says after a tap.

**For the Investors:** nothing waits for an answer.

## 16. The example rows to add

For T`fixtures/state-ops-vectors.json`: 30 more `apply` rows, 8 more `bad` ones, and a new list, `shown`, of 9: what a draw reads (section 2). `rows` holds the names of each list by its saved value's name, and `random` the numbers handed to `random_item`, in order. The rest is as in T-11772's section 15.

    {"apply": [
    {"name":"next_item with nothing saved steps from the first","state":{},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"B"}},
    {"name":"next_item steps from the item shown","state":{"word":"B"},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"C"}},
    {"name":"next_item goes round","state":{"word":"C"},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"A"}},
    {"name":"next_item back from the first is the last","state":{},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":-1}],"out":{"word":"C"}},
    {"name":"next_item by more than the list","state":{"word":"B"},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":-1000}],"out":{"word":"A"}},
    {"name":"a longer list goes on from the item shown","state":{"word":"C"},"rows":{"word":["A","B","C","D"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"D"}},
    {"name":"items put in front do not move it","state":{"word":"B"},"rows":{"word":["X","Y","A","B","C"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"C"}},
    {"name":"a shorter list without the item steps from its first","state":{"word":"E"},"rows":{"word":["A","B"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"B"}},
    {"name":"a list of one stays on it","state":{"word":"E"},"rows":{"word":["A"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"A"}},
    {"name":"an empty list changes nothing","state":{"word":"E"},"rows":{"word":[]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"E"}},
    {"name":"no such list changes nothing","state":{"word":"E"},"rows":{"pick":["A"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"E"}},
    {"name":"a number saved before counts as the first","state":{"word":2},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"B"}},
    {"name":"so do ticks","state":{"word":["C"]},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"B"}},
    {"name":"names are compared by their code points","state":{"word":"Cafe\u0301"},"rows":{"word":["A","B","Caf\u00e9"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"B"}},
    {"name":"the start is the item shown first","state":{},"saved":{"word":{"start":"B"}},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"C"}},
    {"name":"a start that is not in the list counts as the first","state":{},"saved":{"word":{"start":"Z"}},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"B"}},
    {"name":"an item that is gone counts as nothing saved: from the start","state":{"word":"E"},"saved":{"word":{"start":"B"}},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"C"}},
    {"name":"so does a number, when there is a start","state":{"word":2},"saved":{"word":{"start":"B"}},"rows":{"word":["A","B","C"]},"ops":[{"op":"next_item","key":"word","by":1}],"out":{"word":"C"}},
    {"name":"yesterday's item goes first, then the step","state":{"_day":"2026-12-21","word":"C"},"saved":{"word":{"eachDay":true}},"rows":{"word":["A","B","C"]},"now":"2026-12-22T07:00:00-05:00","ops":[{"op":"next_item","key":"word","by":1}],"out":{"_day":"2026-12-22","word":"B"}},
    {"name":"the tapped item, then the next one","state":{"word":"A"},"args":{"item":"B"},"rows":{"word":["A","B","C"]},"ops":[{"op":"set_arg","key":"word","arg":"item"},{"op":"next_item","key":"word","by":1}],"out":{"word":"C"}},
    {"name":"random_item leaves out the first while nothing is saved","state":{},"rows":{"word":["A","B","C"]},"random":[0],"ops":[{"op":"random_item","key":"word"}],"out":{"word":"B"}},
    {"name":"random_item leaves out the item shown: before it","state":{"word":"B"},"rows":{"word":["A","B","C"]},"random":[2],"ops":[{"op":"random_item","key":"word"}],"out":{"word":"A"}},
    {"name":"random_item leaves out the item shown: after it","state":{"word":"B"},"rows":{"word":["A","B","C"]},"random":[3],"ops":[{"op":"random_item","key":"word"}],"out":{"word":"C"}},
    {"name":"random_item with repeat may take it again","state":{"word":"B"},"rows":{"word":["A","B","C"]},"random":[4],"ops":[{"op":"random_item","key":"word","repeat":true}],"out":{"word":"B"}},
    {"name":"random_item with repeat false is as without","state":{"word":"B"},"rows":{"word":["A","B","C"]},"random":[4],"ops":[{"op":"random_item","key":"word","repeat":false}],"out":{"word":"A"}},
    {"name":"random_item after the item is gone leaves out the first","state":{"word":"E"},"rows":{"word":["A","B"]},"random":[7],"ops":[{"op":"random_item","key":"word"}],"out":{"word":"B"}},
    {"name":"random_item of one takes it","state":{},"rows":{"word":["A"]},"random":[9],"ops":[{"op":"random_item","key":"word"}],"out":{"word":"A"}},
    {"name":"random_item of none changes nothing","state":{"word":"E"},"rows":{"word":[]},"random":[9],"ops":[{"op":"random_item","key":"word"}],"out":{"word":"E"}},
    {"name":"random_item with the largest number","state":{},"rows":{"word":["A","B","C"]},"random":[9007199254740991],"ops":[{"op":"random_item","key":"word"}],"out":{"word":"C"}},
    {"name":"each random_item of a tap takes a number of its own","state":{},"rows":{"meal":["Soup","Rice","Pie"],"word":["A","B","C"]},"random":[1,0],"ops":[{"op":"random_item","key":"word"},{"op":"random_item","key":"meal"}],"out":{"meal":"Rice","word":"C"}}
    ],
    "bad": [
    {"name":"next_item without by","op":{"op":"next_item","key":"word"}},
    {"name":"next_item by a fraction","op":{"op":"next_item","key":"word","by":0.5}},
    {"name":"next_item by 1001","op":{"op":"next_item","key":"word","by":1001}},
    {"name":"next_item takes no count","op":{"op":"next_item","key":"word","by":1,"count":3}},
    {"name":"next_item takes no each","op":{"op":"next_item","key":"word","by":1,"each":"item"}},
    {"name":"random_item takes no by","op":{"op":"random_item","key":"word","by":1}},
    {"name":"random_item repeat is true or false","op":{"op":"random_item","key":"word","repeat":1}},
    {"name":"random_item with no key","op":{"op":"random_item"}}
    ],
    "shown": [
    {"name":"nothing saved reads as the first item","state":{},"rows":{"word":["A","B"]},"out":{"word":"A"}},
    {"name":"the saved item","state":{"word":"B"},"rows":{"word":["A","B"]},"out":{"word":"B"}},
    {"name":"an item that is gone reads as the first","state":{"word":"E"},"rows":{"word":["A","B"]},"out":{"word":"A"}},
    {"name":"the start","state":{},"saved":{"word":{"start":"B"}},"rows":{"word":["A","B"]},"out":{"word":"B"}},
    {"name":"an item that is gone reads as the start","state":{"word":"E"},"saved":{"word":{"start":"B"}},"rows":{"word":["A","B"]},"out":{"word":"B"}},
    {"name":"yesterday's item reads as the first","state":{"_day":"2026-12-21","word":"B"},"saved":{"word":{"eachDay":true}},"rows":{"word":["A","B"]},"now":"2026-12-22T07:00:00-05:00","out":{"word":"A"}},
    {"name":"a number saved before reads as the first","state":{"word":2},"rows":{"word":["A","B"]},"out":{"word":"A"}},
    {"name":"an empty list leaves the value as it is","state":{"word":"E"},"rows":{"word":[]},"out":{"word":"E"}},
    {"name":"a value with no list is left alone","state":{"count":3},"rows":{"word":["A","B"]},"out":{"count":3,"word":"A"}}
    ]}

## 17. The review's decisions (Pernille, 2026-12-22)

**Ready to build, from step 1.** Each point of the board line is settled with its reason: a list whose length changes (section 2), a random item (4), how Edit with AI writes both (7), the card (8), the version and an older app (9). What I changed in the note, and why, the worst first:

1. **Next would have done nothing under Test in the Builder** (section 3), and nothing would have said why: the test's copy of a widget holds its last drawing, not the one on the stage. *Read only:* T-10081's code at `0ce03be713`, which isn't on main yet.
2. **Each copy of an entry gets its row at its own moment** (section 3). The planner copies entries after the draft had put the row in, so past midnight the widget would still have shown yesterday's item. The entry now also carries the shown item's name to the draw, which has no other way to know it. *Read only:* `TreeTimeline.swift`, `TreeView.swift`.
3. **A tap on a Button in a row looks at the shown row first** (section 3), by the place the drawing counted. The draft looked in every row at once, where a place means nothing. A Button that only opens something would have opened the first item's page.
4. **`ui.OneOf` is spelled out** (sections 3 and 9): what it takes, which names it refuses, how two rows are compared, where it may stand and who checks it. It is written like `Same`, outside the lists of nodes. *Checked:* with names A, A, B Next sticks on A. By Python's `==`, 40 of 60 rows come back wrong; by their JSON text, none. My Swift copy put all 560 rows back right.
5. **A name that is gone counts as nothing saved, a start included** (sections 2 and 4). The draft gave that reason, then went to the first item even when there was a start. Three new rows in section 16 hold it. *Checked:* all 47 rows come out right in my own Python and Swift copies, written from this text alone, and 60,000 random taps come out the same in both.
6. **A tap that finds no list still ends as one that saved** (section 4). The draft said it "saves nothing". Built as a save that failed, it would have put the red mark "Didn't run" on the widget. *Read only:* `WidgetStateRules.swift`.
7. **Main moved the same morning** (sections 8 and 9). T-11374's 3D models brought a fourth refused change, whose text for Claude a person would have read, and took minor 43. Maren wrote its line today. The line numbers are now main's.
8. **An item's layers stand one under another** (section 3). The draft didn't say how, and it hid a Spacing row that a List doesn't have (`BuilderRowFacts.swift:182`).
9. **A tap under Test says section 6's sentence** when the Button's List is missing. T-10081 would have said to try it on the Home Screen, where it does nothing either, or to name a saved value nobody sees.
10. **A widget keeps 24 pictures from the web** (section 3). The draft promised every item everything in its row.
11. **Section 2's reasons.** The length is read at the tap, since a tap's hash covers what a Button sends, not its rule. And a list that got shorter goes back to its first item only when the shown one is gone.
12. **Claude's lines have their import** (section 7), and B2 won't speak against formulas once T-9946 is in. *Checked:* the nine lines as printed, with lists of five, two, one and none. The <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s own check lets them run in the widget.
13. **The steps** (section 11). Files were missing in 3, 4 and 5, and 3 named three that need no change. Four steps are two sittings each. T-12000 needs two steps of T-9934, not all nine, and T-9946 not at all.

**Is anything bigger than it needs to be?** The one candidate is the table of differences: section 13 says what whole rows would save and cost, and I'd keep the table. The card's new button and order are a step of their own (1b), so nothing waits for them.

*Also checked:* the files and lines this note names, today's refusal of all four new settings, the tap times of section 1 against `documents/app/widget-buttons.md`, and 100,000 random picks beside the shown one of five (24,806 to 25,232 for each of the others). *Read only:* the rest of the app's Swift and the Gallery's rules. I left the authors' scratch copies closed.

**Not measured, and the one run that settles each**


<div class="tbl" role="region" tabindex="0" aria-label="Table 16: 17. The review&#x27;s decisions (Pernille, 2026-12-22), scrolls sideways" style="--tw:640px" markdown="1">

| What is open | The run that settles it |
|---|---|
| The operations and the table in the app's own Python and Swift | steps 2 and 3: `land:host`, then `WidgetStateOpsTests` and `TreeOneOfTests` |
| The item at midnight, and a quick second tap on a row's own Button | step 3's `TreeOneOfTests` and `WidgetStateRulesTests` |
| Next under Test in the Builder | step 3's `BuilderTestRunTests` |
| 500 items on a phone. On the Mac drawing them takes 24 to 77 ms and checking them 27 to 55 | an iPhone, once a test build holds step 5 |
| Whether Claude makes both Buttons and writes two plain sentences | one real answer, with an Investor's key (section 12, owed) |

</div>


**Maren's words** stand as she wrote them. The 3D model's line, and its few words in Claude's text (section 8), are hers too.
{% endraw %}

</div>
