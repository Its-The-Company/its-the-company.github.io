---
layout: "default"
title: "The rules for a change to a piece"
section: "documents"
description: "T-12771. Pernille, 2026-12-24, after four reviews. This is what tasks 1 to 4 and 10 of the plan build to. &quot;Tried&quot; means tried on this Mac by try_scripts.py; the rest is design, not tried."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/rules.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/any-python-to-layers/rules.md</code></span></div><h1>The rules for a change to a piece</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12771. Pernille, 2026-12-24, after four reviews. This is what tasks 1 to 4 and 10 of [the plan](any-python-to-layers.html) build to. "Tried" means tried on this Mac by `try_scripts.py`; the rest is design, not tried.

## 1. A place, and its name

A piece's place is the way of calls from the drawing function down to the call that made it. Each call is named by its function, what it calls, and which one of those it is in that function, from the top. No line numbers. In front stands the kind of piece, because one call can make two: `ui.Button("add", "Add")` makes a button and its words.

- **Tried:** 3,145 pieces, 955 places, none without a name. To judge the names, every call in each script was given a number, the script was drawn again, and the numbers were compared with the names: no name covered two different calls, in 105 scripts and in the 20 new ones.
- **A chain over several lines** (`ui.Text("a")` and `.bold()` on the next) is named by the position of each method's own name, because that is what Python reports. The first try missed this: 13 places in 10 scripts were shared without a word. A reviewer found it.
- **What shares a place, and is shown as one row:** pieces made by one call in a loop, and pieces Python makes for the script with no call in its text (`map(ui.Text, words)`, code run by `exec`). Two such maps inside one stack can't be told apart. Neither the names nor the numbers see that. A piece kept in a cache (`@lru_cache`) belongs to the first place that asked for it.
- **A piece whose last call is not in the text** has no place. It is counted, shown as "drawn another way", and can't be changed. The first try skipped such a step and gave the piece its parent's name.

## 2. What the design keeps

The design file keeps, for each changed place: its name, the kind of piece, and the changes. Beside them, for each function that draws, the list of its calls: what is called, and a fingerprint of its own arguments.

**Never a copy of the code.** The first draft kept one. A key typed in the code and later deleted would have stayed in the design, and gone with it when the project was sent to a friend.

## 3. Which change is put where

Changes are put on the finished drawing, after the code has run. First round: five settings, always for the whole place.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 3. Which change is put where, scrolls sideways" style="--tw:498px" markdown="1">

| Setting | How it is put on |
|---|---|
| Colour | **Offered for texts, symbols, shapes, bars and gauges only.** A shape's is its fill or outline (122 of 942 places when the reviewer counted), a gauge's or a bar's is its tint, a text's or a symbol's is its own colour. Innermost, so that it wins over a colour given to a stack around it. Light and Dark both. Not offered for a stack, where it would reach the pieces inside; for a spacer, which draws nothing; or for a divider, which ignores it (read in the code) |
| Type | The text's own font is replaced. 105 texts have none of their own; 40 of those get a parent's. They get one of their own, and the panel shows what they had from their parent |
| Size | A text's **and a symbol's** size is its font's: a frame would change only the space around a symbol (read in `TreeNodes.swift`). For shapes, bars and gauges the frame that sets the size is replaced; with none, one is added innermost, before the background. Not offered for stacks and spacers in the first round |
| Type and Size together | Both write the same font, so they are kept as two changes and put on as one: the family and weight from Type, the size from Size, and whatever neither says from the code's own font. Taking one back leaves the other |
| Own words | Only for a Text. If the code changes the words, the panel says so first |
| Hidden | Left out, so the gap closes. In a Board, where leaving a cell out moves the others, it is made invisible in place |

</div>


**Second round, with rules of their own to write:** spacing (a new padding adds to the code's and doesn't replace it, and must go inside the background); a background (24 places have one that is itself a piece); corners (after the background, before a shadow); see-through (multiplies); and one row of a loop only. That last one follows the number and not the thing: hide the third habit, delete the first, and another habit is hidden. It needs the code to name its rows (`k=`).

**A refused change never stops the drawing.** If the finished drawing isn't valid with a change on it, that change is left out, the rest is drawn, and the Builder says which one.

## 4. The code was edited

**In the app** (the editor, Edit with AI) both texts are there. The app draws both with the same data at the same moment and gives each change a new place, in this order:

1. **The whole widget still draws exactly the same:** each place is the one that draws where it drew, unless its call stands elsewhere now. Two scores that are both 0 and changed lines look the same and are not: there the calls decide, or the person is asked. The app is quiet only about a piece whose calls, and all they are made from, read as before.
2. **By its calls.** Every file of the script is compared, not only the main one. Functions are matched by name, then by the calls in them (six in ten alike, and no rival close). A call is found by its whole text if that is there once on each side, and the rest are lined up in order. Calls that read alike and aren't as many as before are asked about. A reworded call is the same one only if it is the only one of its kind left over in the function on both sides. One that moved to another function is found by its own arguments, if only one fits.
3. **Checked by what it draws.** It is asked about after all if its sizes changed, if two old places would become one, if it no longer draws any word or symbol it drew, if a step on the way lost its partner, if a stack lost a piece that is still there, or if a spacer or a changed shape stands after other pieces than before.
4. **Found by what it draws:** words or a symbol that one place drew and no other did, and one new place draws and no other does. A lone figure doesn't count: a low of 9 is not a gust of 9. **What is found this way is always listed to be checked, never quiet,** in the same look too: "Done" may be Water's before the edit and Books' after it.
5. **Otherwise the person is asked.**

**What was found is a proposal, not a fact.** The app stays quiet about a change only where the piece's own calls, and all they are made from, read as before, and besides that the whole widget still draws the same, or that text or symbol does, alone in its look and in an unchanged row (changed on 2026-12-24, after a <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> test: [matching.md](matching.html)). Every other change is put back on and listed under "changes to check", ringed on the stage, with "Keep" and "Choose another". If the project is sent before that, the widget draws the code's own look there. We added this after two reviewers had fooled the matching one after the other (below): more rules make mistakes rarer, and only looking makes them seen.

**Outside the app** (a file changed in Files) there is no old text and no old drawing, only the fingerprints, so only step 2 works, and every change found is listed to be checked. Step 2 needs a fingerprint of each call and never the text itself. **Until that has run, the widget draws the code's own look, without the changes.** The app matches when the project is opened and before anything is sent to the Home Screen. The widget itself never matches: a reviewer measured 6 ms at the median and 32 at the most on this Mac, too much for each update. It compares one fingerprint of the file with the one the changes belong to.

**An edit that a change hides is said.** If the person made the title green in Layers and now writes `.foreground_style(blue)` in the code, nothing would seem to happen. The app says "Changed in Layers, so this edit won't show", with "Use the code's".

**Tried on 76 edits written by helpers who had not seen this plan** (`blind/`, `--after`; each script carries its request, for example "bigger buttons" or "split this into functions"), with the plan's own trial code. The numbers of the code built since are in [matching.md](matching.html): it is quiet far less often.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 4. The code was edited, scrolls sideways" data-n="2 3 4 5 6 7" style="--tw:490px" markdown="1">

| Edits | Places | Found | Of these, sure enough to say nothing | Shown to be checked | Asked | Wrong |
|---|---|---|---|---|---|---|
| `edits`, 20 | 229 | 152 | 87 | 65 | 77 | 0 |
| `edits-2`, 20 | 220 | 145 | 63 | 82 | 75 | 0 |
| `edits-3`, 16 | 161 | 132 | 53 | 79 | 29 | 0 |
| `edits-4`, 20 | 129 | 99 | 39 | 60 | 30 | 0 |
| **All 76** | **739** | **528** | **242** | **286** | **211** | **0** |

</div>


"Wrong" was judged by reading each match beside both texts, by Idris and by me; for three scripts he read only the printed pairs. In 41 of the 76 nothing at all was asked. A person changes a few places and not all of them, so most would see one or two rows.

**How it got there, for these numbers are kinder than the matching deserves:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 4. The code was edited, scrolls sideways" style="--tw:909px" markdown="1">

| When | On what | Wrong |
|---|---|---|
| First matching | `edits`: we wrote "169 found, none wrong". I had looked only at pairs that drew something different. Idris read all | 4, and four places of `card_classes` made two |
| The same | `edits-2`, never seen before: 171 found | 2 texts of `space_launch_card`, and 8 places of `dice` made 4 |
| Mended | `edits-3`, never seen before: 134 found | 1 (`match_score`) |
| Mended again | `edits-4`, never seen before: 100 found | 0 |
| The same | 12 edits Idris wrote to fool it (`aimed-1`): 66 found | **25** |
| Mended with his rules; as it stands | 14 edits Odalys wrote to fool it (`aimed-2`): 76 found | **14**, and 2 in doubt |

</div>


Most of the 14 have one cause: the code reads the same, but the thing it draws has changed. A sleep ring put before the two others makes "ring 1" the sleep ring. **Of the 22 matches in her edits that the app would have kept quiet about, none was wrong.** Her three smaller rules ([third look](third-look.html)) would ask about 10 of the 14 and lose none of the 528. They are not in `follow.py`; task 3 takes them, and tests them on edits nobody has seen.

## 5. Where the changes live, and what they don't reach

- They belong to the design, in the project's folder. **Sending the project takes them along; sending only `habits.py` leaves them behind.** The app says so when a file with changes is shared by itself.
- The widget on the Home Screen keeps its older look until the project is saved and sent, as with every change in the Builder.
- **A friend's project never runs before Make It Mine** (ADR-012), so its pieces can't be shown before that. The sheet "Open as Layers" comes after it.

## 6. Pieces that show only in other cases

A piece that is drawn only when the list is empty has no row until the app has seen it. The app has two sources: what the widget really drew earlier, and trying. Tried: other hours and days, and each value at the top of the script emptied, set to zero or turned round, at most 60 tries. It found **96 of the 172** places our scripts show only in other scenes, and 10 of 15 in the new scripts. 70 of 875 tries made the script stop, which has to be caught and says nothing about the script. So the screen says there may be others, and a place met later is simply a new row.

Trying must not fetch, save or send anything. In the app that is a run on a copy of the data, as Test in the Builder does. That part is not tried.

## 7. Files the first draft forgot

`builder_run.py` (the app's end of a Builder run), the bridge contract, the design's schema, and `_validate.py` (a changed drawing goes through the same check). `pywidget_ui/__init__.py` has 751 tokens left under its limit, so the new code is a file of its own beside it.
{% endraw %}

</div>
