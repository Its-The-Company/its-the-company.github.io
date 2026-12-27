---
layout: "default"
title: "The words of the Python layer (T-12836)"
section: "documents"
description: "The file is the design&#x27;s path, with its folder: widgets/clock.py. Two folders may hold one file name."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/code-layer-words.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/code-layer-words.md</code></span></div><h1>The words of the Python layer (T-12836)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-24. For step 8 of [`code-layer.md`](code-layer.html), with T-12750 (a file renamed) and T-12664 (a chosen widget's values). Every sentence here follows the approved voice (creative/approved.md, item 8), and none has a Pro mark (an Investor, #503 c7778992550). Words in **bold** are a control; the rest is plain text. `habits.py`, `face`, Habits and Streak stand for the person's own names. File names are never translated.

**One rule for a name.** What a layer draws is always said as *what* in *file*:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:639px" markdown="1">

| It is | Its name | In one line |
|---|---|---|
| a widget of the project | its own name: Habits | Habits in habits.py |
| the only widget in any other file | The widget | The widget in habits.py |
| one of several widgets in a file | its variable: clock | clock in shapes.py |
| a function | with its brackets: face() | face() in clock.py |

</div>


The file is the design's path, with its folder: `widgets/clock.py`. Two folders may hold one file name.

## 1. The Add menu

In **Content**, last, after Pattern.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. The Add menu, scrolls sideways" style="--tw:293px" markdown="1">

| Where | Words |
|---|---|
| Name | **Python** |
| Line under it | Drawn by your own code |

</div>


"Python" stays the name. "Code" is the Builder's Code tab, and "Your code" would read as a way to that tab. Adding one opens the list of section 2 at once; closing the list with nothing chosen leaves the layer, which says "Choose what this layer draws" (built).

## 2. What the layer draws: the row and its list


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 2. What the layer draws: the row and its list, scrolls sideways" style="--tw:640px" markdown="1">

| Where | Words |
|---|---|
| The row | **Draws**, with the one line above as its value |
| Nothing chosen | **Draws**, value: Choose… |
| VoiceOver, the row | Draws, Habits in habits.py |
| VoiceOver's hint | Opens the list of your Python. |
| The list's title | What It Draws |
| First heading | Widgets |
| Second heading | Drawing functions |
| Third heading | Other functions |
| Line under Other functions | One of these may draw nothing. The layer says so if it does. |
| Last heading, only for the files of section 3 | Can't be a layer |
| Each entry | the name, and under it: in habits.py |
| After a choice, VoiceOver | Draws Habits in habits.py |

</div>


**The row is Draws, not Function**, because the list holds whole widgets too. A Pattern's row that chooses what draws it is Draws already. A heading with nothing under it isn't shown.

**New function** stays, and stands at the foot of the list also when the list isn't empty: whoever has three widgets may want a small drawing beside them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 2. What the layer draws: the row and its list, scrolls sideways" style="--tw:568px" markdown="1">

| Where | Words |
|---|---|
| The button | **New function** |
| Line under it | Makes a Python file with a drawing you can change. |
| After it, VoiceOver | Made face.py. This layer draws face(). |
| It couldn't be written | The file couldn't be made. Try again in a moment. |
| Nothing to choose from | Nothing here draws yet. A drawing function takes ctx and returns what to show. This one shows a word: |
| Under it, code, never translated | `def face(ctx):` and on its own line `    return ui.Text("Hello")` |

</div>


## 3. What it can't draw

In the list, dimmed, under **Can't be a layer**: the file's name, and its reason under it. VoiceOver reads both. A tap does nothing.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 3. What it can&#x27;t draw, scrolls sideways" style="--tw:596px" markdown="1">

| Section 7's row | Words |
|---|---|
| Itself, or a widget that holds it | A widget can't hold itself. |
| A Page, a Control or a Live Activity | This has a place of its own on the iPhone. A tap on this widget can open a Page. |
| A file that draws nothing | A layer can't draw this file. It needs a widget, or a function that takes ctx and returns what to show. |
| The same, for a file in sources/ | This file gives data. Add a Value to show it. |

</div>


Elsewhere:


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 3. What it can&#x27;t draw, scrolls sideways" style="--tw:960px" markdown="1">

| Section 7's row | Where | Words |
|---|---|---|
| A whole widget in a List row | the list leaves it out; under the row and in the layer's place when it was moved there (built) | A whole widget can't repeat. Choose a function that draws one row. |
| The same, in a Board cell | as above | A whole widget can't repeat. Choose a function that draws one cell. |
| The same, in an Animation's frame | as above | A whole widget can't repeat. Choose a function that draws one frame. |
| A drawing with a button, in a Button's face | in the layer's place (built) | A button can't hold another button |
| Anything else a holder can't hold (step 17, drafts for Maren) | in the layer's place (built) | A button can't hold a board. A board's cell can't hold another board. An animation's frame can't hold a move. (The thing found is named.) |
| An Animation whose frames' pictures are too much together (draft for Maren) | in the animation's place (built) | An animation's pictures are too large. Use fewer or smaller ones. |
| A layer added where its holder can't take it, such as a Board in a Button | the stage's problem line (built) | Board can't go in this Button. Choose a layer outside it, then add it again. (The outermost of them is named.) |
| Code that waits for an answer | in the layer's place (built) | the error's own words, as for any error |
| On the community canvas | the share's refusal (built, one word changed) | “Clock” draws your own Python. A shared design can't hold it. You can share the project as a file instead. |
| Video, sound, scrolling, typing | nowhere | none |

</div>


## 4. Under the row

Each is one line of small text, shown only when it is true of this layer.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 4. Under the row, scrolls sideways" style="--tw:640px" markdown="1">

| When | Words |
|---|---|
| A whole widget that names its sizes, and this widget has a size it doesn't draw at | Draws only at Small, Medium and Large. At other sizes this layer is empty. |
| One size | Draws only at Small. At other sizes this layer is empty. |
| The layer has a size of its own | Your code is told the widget's size, not this layer's. |

</div>


*Draws on* became a sentence: beside the row **Draws** it read as the same thing twice, and the sentence says what happens at the sizes left out. When the file draws at every size this widget has, nothing is said. A layer that fills the widget doesn't need the second note, for the two sizes are one.

## 5. Run it now

Under the row, when a file is chosen.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 5. Run it now, scrolls sideways" style="--tw:640px" markdown="1">

| When | Words |
|---|---|
| The button | **Run it now** |
| Line under it | Here your code draws without the web. Run it now runs the whole widget once, with the web. |
| VoiceOver's hint | Runs the whole widget once, with the web. |
| While it runs | **Running…**, dimmed; the line under it stays |
| It drew | under the button, until the next change: Drawn just now, with the web. Your next change draws without it again. |
| It drew, VoiceOver | Drawn, with the web |
| The layer's own code failed | the words in the layer's place; under the button: It ran, and habits.py stopped. The layer says why. |
| Nothing stopped, but the layer shows a message (its file or function is gone, an argument no layer gives, no view, a picture it can't read). *Draft, Idris, 12-24, for Maren* | under the button, with the layer's own words: It ran, but this layer has a problem: face() isn't in clock.py |
| The whole run failed | the run's own words (`BuilderWholeRun`), as Code's Run the widget says them |
| It ran out of time (built) | This widget's code didn't finish in 5 seconds |
| Another run is out (built) | Another run is going. Run again when it ends. |
| Claude is changing the files (built) | Wait until Claude is done. |

</div>


"The web" and not "the network": it is what the layer itself says. If the code hides its failure from the run (it drew without the answer), nothing more is said: that is what the person's code chose to show.

**One built sentence changes.** The layer says "habits.py uses the web. Tap Test to see it". Test is a play sign with no word on it, so nobody can find it by that name. Say: **habits.py uses the web. Tap Run it now to see it** (`_layer.py`, `web()`, and the tests and table that quote it).

## 6. The layers list


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 6. The layers list, scrolls sideways" style="--tw:554px" markdown="1">

| The layer | Its row |
|---|---|
| Has a file | Python, and under it: Habits in habits.py |
| Named by the person | Python: Clock face, and under it: face() in clock.py |
| Nothing chosen | Python, and under it: nothing chosen yet |
| Its file is gone | Python, and under it: habits.py isn't in this project |
| Its function or widget is gone | Python, and under it: face() isn't in clock.py |

</div>


The size, the place and the rest follow after a dot, as on every row. VoiceOver reads the same facts as the row's value.

*The project's Python files,* in Code: a file that a layer draws says "drawn by Streak" where it said "not imported yet"; for several widgets, "drawn by Streak and Today", and "drawn by Streak, Today and 2 more".

## 7. The file or the function is gone

In the layer's place, as built: "habits.py isn't in this project", "face() isn't in clock.py".

Under the row **Draws**, in the warning colour:


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 7. The file or the function is gone, scrolls sideways" style="--tw:640px" markdown="1">

| What is gone | Words |
|---|---|
| The file | habits.py isn't in this project. Choose something else, or put the file back. |
| The function | face() isn't in clock.py. Choose something else, or put it back. |
| The widget in the file | clock isn't in shapes.py. Choose something else, or put it back. |
| The file has several widgets and none is chosen | shapes.py has 2 widgets. Choose one. |

</div>


"Any more" is left out on purpose: in an imported project the file may never have been there.

## 8. A file is renamed, and a layer didn't follow (T-12750)

An alert, where the file was renamed, once the follow has failed:


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 8. A file is renamed, and a layer didn&#x27;t follow (T-12750), scrolls sideways" style="--tw:463px" markdown="1">

| | Words |
|---|---|
| Title, one widget | “Streak” still looks for habits.py |
| Title, several | 2 widgets still look for habits.py |
| Message | The file is now clock.py, but the layer that draws it couldn't be changed. Choose clock.py for that layer in the Builder, or give the file its old name again. |
| Button | **OK** |

</div>


A reason the app has (the Builder is off, a file was changed outside PyWidget) goes between the two sentences: "The Builder is off for this project." or "One of the Builder's files was changed outside PyWidget." (never "the app"). Both ways out are true in every case: the old name always works.

**At the next opening.** A follow that was cut off and is now finished says nothing: the person asked for the rename, and it is done. One that can't be finished says nothing at the opening either, and shows no alert twice. The layer, its row (section 6) and its settings (section 7) say it where it can be mended.

## 9. A chosen widget brings its values and settings (T-12664)

In the Builder's note after a choice, as after Connect.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 9. A chosen widget brings its values and settings (T-12664), scrolls sideways" style="--tw:640px" markdown="1">

| When | Words |
|---|---|
| It brought values | Added 3 values that Sky uses. |
| One value | Added 1 value that Sky uses. |
| A value's name was taken | This widget already has a value called temp, so the one from Sky is called temp_2. |
| Several were taken | 3 names were taken, so these are new: temp_2, wind_2 and rain_2. |
| A value's name is a setting's here | This widget already has a setting called city, so the value from Sky is called city_2. |
| It brought settings | Added 2 settings that Sky uses. |
| One setting | Added 1 setting that Sky uses. |
| A setting's name is taken here, so it wasn't added | This widget uses city and units for something else. For those, Sky keeps the values in its own file. |
| The same, for one | This widget uses city for something else. For that, Sky keeps the value in its own file. |
| Past 64 values | Sky uses 5 more values. This widget has room for 2, and can hold 64. Remove some you don't use, then choose Sky again. |
| Past 16 data functions | Sky uses 2 more data functions. This widget has room for 1, and can hold 16. Remove some you don't use, then choose Sky again. |
| Past the most settings | Sky uses 3 more settings. This widget has room for 1, and can hold 12. Remove some you don't use, then choose Sky again. |
| No room at all | in place of "has room for 0": This widget is full at 64. |

</div>


When it doesn't fit, nothing changes: the layer goes on drawing what it drew, and no value is added. The limits of 64, 16 and 12 are `app_manifest.py`'s `BIND_MAX` and `SOURCES_MAX` and `catalog.py`'s `SETTINGS_MAX`; read them from there, never type the numbers.

## 10. Left as they are

The words in the layer's place when the code goes wrong (section 6 of [`code-layer.md`](code-layer.html)) were read for this note, and only "Tap Test" changes. Rename File's warning, "If you rename this file, its widget loses what it has saved, such as a count or a score.", stays.
{% endraw %}

</div>
