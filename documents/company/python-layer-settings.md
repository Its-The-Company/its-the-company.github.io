---
layout: "default"
title: "A Python layer&#x27;s own settings"
section: "documents"
description: "The answer (Maren, 2026-12-28, for Evan&#x27;s question of 8:46 PM ET, #688 c8170844230). Yes, build it. A Python layer can have settings a person changes by hand: a color, words, a number with a slider, a choice, on or off\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/python-layer-settings.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 68 · Mon Dec 28</span><span><code>ops/plans/python-layer-settings.md</code></span></div><h1>A Python layer's own settings</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**The answer** (Maren, 2026-12-28, for Evan's question of 8:46 PM ET, #688 c8170844230). Yes, build it. A Python layer can have settings a person changes by hand: a color, words, a number with a slider, a choice, on or off. It stays a Python layer. Four things carry the plan:

1. **The code names the settings; the layer keeps the values.** The names are the `SETUP` lines Amper already has. The function takes them as `settings`. Two copies of one layer can have different colors.
2. **Most of the framework exists.** Missing: a number with a slider, a free color, keeping values on the layer, the rows on its panel, the check, and AI writing the lines.
3. **Nothing is hidden silently.** A setting that does nothing stays and says so.
4. **The test needs steps 1 to 5 below.** January 15 likely holds, but loses its only spare day. It needs T-9934's next step on main by Wed December 30, and T-13680 started by Mon January 4. We know on Fri January 8.

Drawings: `pywidget/docs/design/python-layer-settings/settings-light.png` and `settings-dark.png`, drawn by `sheet.py`. The example's code is `petals.py`; `try_it.py` runs today's readers and the check on it.

## Is it still a Python layer?

- Yes. What makes a layer ordinary is that every part of it can be changed by hand. Here only what the code offers can.
- So the order Evan set for Edit with AI (T-13680, 7:49 PM 12-28) stands: ordinary layers first, a Python layer only for the part that would look worse without it. Settings don't turn that part into an ordinary layer, and they are no reason to choose Python more often.
- No code and full code use the same thing. With Python hidden, a person sees rows. With Python shown, the same rows, and the lines behind them.
- **Beside pieces** (T-12826): pieces restyle what the code drew, like one text's font. Settings change what the code works out, like how many petals. Both can be on one layer.

## Where our 8:46 answer was wrong

- We said the controls and AI writing them were all that is missing. A number with a slider and a free color don't exist as settings either: `SETUP` has no number, and its color is a pick from named ones without a dark side. Nothing keeps values on a layer yet.
- We said Amper leaves out a setting that changes nothing. It can't: "nothing" can be true only now. In the example, Petals changes nothing until the first glass is drunk. So it stays and says so.
- We said less than is true about what exists: the lines, their two readers, the rows in Setup and AI's knowledge of them are in the app (T-9950, T-12978).

## 1. Where a setting lives


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Where a setting lives, scrolls sideways" style="--tw:851px" markdown="1">

| | (a) in the widget's Setup, marked for a layer | (b) named in the code, values on the layer |
|---|---|---|
| Two copies, two colors | No: both read the same name | **Yes** |
| New to learn in code | A mark for the layer | One argument, `settings` |
| Readers | Carry it today | Carry the lines; the values are new |
| Where a person finds it | Away from the layer, among the widget's own | On the layer they tapped |
| Follow a value, Edit Widget | Yes | Not in the first version |

</div>


**Pick: (b).**

- The values are kept in the layer's row of the design, next to `file`, `function` and `pieces`. Only changed ones are kept; the rest use the code's starting value.
- **They travel with the code:** the lines are in the layer's file and the values in its row, none in the project or the widget, so a saved component can carry both (T-14494 decides how).
- The function is given `settings`, a plain dictionary, beside `data`, `state`, `family`, `date` and `ctx`. The widget's own Setup values stay in `data`, so the two never clash.
- A color arrives as a color the drawing can use, with its light and dark side, never as text.
- One file has one list. A layer shows only the settings its function reads. When Amper can't tell which it reads, it shows them all.
- A file that is a whole widget, held in a layer, keeps its settings in Setup as today (T-12664).
- The design's readers check only the shape of a kept value, never against the code. Otherwise an edit to the code could make a design refuse to open.

## 2. Which kinds, and how many


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. Which kinds, and how many, scrolls sideways" style="--tw:727px" markdown="1">

| Kind | Row | State today |
|---|---|---|
| Color | The color row of any layer: a color with light and dark, or the theme's | New here; the row and how it is saved exist |
| Number | Field, minus and plus, slider under it; `min`, `max`, `step` | New; Turn has the same row |
| Words | Text field, `max` letters | Exists in `SETUP` |
| Choice | Menu | Exists |
| On or off | Switch | Exists |
| Symbol | The symbol picker | Exists, so it comes along |

</div>


- **No picture** in the first version: an Image layer over or under it does that. No place, list, date or time: those belong to the whole widget.
- **At most 12**, the limit `SETUP` has. AI is told to offer 3 to 6: what a person changes most.
- A number is refused in a whole widget's own `SETUP` at first, with a reason, until Setup has the row.

## 3. Who writes them

Edit with AI writes them beside the function. A person who codes writes the same lines, and the rows appear. From `petals.py`:

```python
SETUP = [
    {"key": "petal", "kind": "color", "label": "Petals", "default": "accent"},
    {"key": "goal", "kind": "number", "label": "Goal", "min": 4, "max": 12, "default": 8},
    {"key": "shape", "kind": "choice", "label": "Shape", "options": ["Round", "Slim"]},
    {"key": "word", "kind": "text", "label": "Word", "max": 8, "default": "glasses"},
    {"key": "count", "kind": "toggle", "label": "Show the Count", "default": True},
]

def flower(data, settings):
    goal = settings["goal"]
```

Tried today: the app's reader takes the choice, words and on-or-off lines, and refuses the whole list because of the color and the number. The code reader already finds all five names in `flower` without running it.

## 4. The check

- **How:** draw with the starting values twice, with the date and data held still, to know the drawing repeats. Then change one setting at a time (a number to its least and most, each other choice, the switch the other way, another color, other words) and compare what was drawn, piece by piece, not pixels. At each size the widget offers.
- **When:** after AI writes or changes the code, before the person sees it; and in the Builder when the code is saved. Not on the Home Screen.
- If two drawings with the same values differ (chance in the code), Amper can't judge, and says nothing.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 4. The check, scrolls sideways" style="--tw:937px" markdown="1">

| What happens | With AI | On the panel |
|---|---|---|
| The code never reads it | Mended before it is handed over | "Its code doesn't use this" |
| Read, but the drawing is the same | AI is told, and mends it or says when it counts | "Changes nothing right now" |
| Gone from the code, or another kind now | AI is told to keep names | "Shape is no longer a setting here", once, in its row's place; its value is kept in case it returns. Another kind: "Shape works differently now, so it starts over" |
| Kept value outside new limits | | Nearest one allowed is used, and shown |
| A value stops the drawing | Mended before it is handed over | The last value that drew comes back: "The drawing stopped with Goal at 12. So Goal is back at 11." |

</div>


On the Home Screen a drawing that stops follows today's rule for a stopped layer. Amper never swaps in starting values there: a wrong goal would look right.

## 5. The words


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 5. The words, scrolls sideways" style="--tw:790px" markdown="1">

| Place | Python hidden | Python shown |
|---|---|---|
| Top of the panel | "Draws a flower that gains a petal with each glass of water." "Written by AI, December 28" | The same, and Draws: "flower() in petals.py" |
| Heading | Settings | Settings |
| No settings | "Nothing here can be set by hand yet" "Its size, place and background can." | The same |
| Then | Ask AI for Settings… (Pro) | The same, and Add in Code |
| Setting not read | "Changes nothing" | "Its code doesn't use this" |
| No difference now | "Changes nothing right now" | The same |
| Gone from the code | "Shape is no longer a setting here" | The same |
| Another kind now | "Shape works differently now, so it starts over" | The same |
| Stopped | "The drawing stopped with Goal at 12" "So Goal is back at 11." Fix with AI… (Pro) | The same, and "Go to line 14", as Fix with AI says it today |
| Bottom | Change with AI… (Pro), Show Python | Change with AI… (Pro), Run it now |

</div>


Changing a setting never uses AI and costs nothing, with or without Pro.

## Build steps

Sizes are of finished steps, from git: landings, files, lines added, and the clock from first to last landing. Work before the first landing isn't in them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Build steps, scrolls sideways" style="--tw:1313px" markdown="1">

| # | Step | Files | Next to a finished one | Waits for |
|---|---|---|---|---|
| 1 | Read a number and a free color; give the function `settings` | `project_code.py`, `PythonSetup.swift`, `_layer.py`, `setup_declarations.json` | T-9950: 6, 42 files, +2,267, 5 hours. About half | T-9934's next step, for `_layer.py` |
| 2 | Keep the values on the layer, both readers alike, and in the made code | new file like `pieces.py`, `blocks/python.py`, one line in `design.py`, `BuilderDesignReader.swift`, the catalog's number | T-11476: 2, 48 files, +3,576, 1.5 hours. Smaller | 1; a turn in the design files' line |
| 3 | The rows on the panel, redrawn on letting go, one Undo each | new Swift file beside `BuilderPythonSection.swift` | T-12664: 4, 7 files, +1,135, 2.5 hours. T-12604: 5, 56 files, +1,742, 3.5 hours. Between them | 2 |
| 4 | The check, its lines, and going back to the last value | new Python file; the file of step 3 | None of its kind. The trial is about 100 lines and works on one example | 1 for the check, 3 for the lines |
| 5 | Edit with AI writes them; Ask AI for Settings… | `AIEditInstructions.swift`, `AIEditPythonLayer.swift` | T-11805's AI half: 3, 20 files, +664, 2.5 hours | 2, 4 and T-13680 |
| 6 | A look on an iPhone, `documents/app/builder.md` | docs | | 3, 5 |
| Later | Follow a value; a number in the widget's own Setup; Edit Widget | | | |

</div>


**What holds these files now** (the board and a dozen likely working copies, 9:30 PM 12-28; not every copy was read): T-9934's next step, written and not on main, changes `_layer.py` (step 1), `design.py`, `catalog.py` and `BuilderDesignReader.swift` (step 2), and `AIEditInstructions.swift` (step 5). It should land first. It was moved onto newer main at 9:11 PM tonight, so it is moving, though the plan of 6 PM says nobody is on it. T-8763, before it in the line, has nobody. No copy we read changes the panel or `PythonSetup.swift`. T-14206 (Idris, now) has the code screen. T-14208 will reword `BuilderPythonRows.swift`, so step 3 goes in a file of its own. T-13680's stated wait is half gone: T-14135 is done.

**January 15.** The test needs 1 to 5. Without them a person who gets a Python layer from AI can only ask AI again, and that is what the test is about.

- A Builder task took a middle time of 24 hours from first commit to done, and one in four over 71 ([`builder-ready.md`](builder-ready.html)). Steps 1, 2, 3 and 5 follow each other; 4 runs beside 2 and 3. So: four days in the middle, and a guess of Fri January 8, or Tue January 12 to be careful.
- **What it does to the date:** step 2 takes a turn, up to a day, in the line that sets it. The careful count ends that line on Thu January 14, with one day for last looks. So the careful date loses that day, or becomes Mon January 18. The middle count, January 11, still leaves room.
- **What else could move it:** step 1 can't start before T-9934's next step is on main, nor step 5 before T-13680, which has no date.
- **If it's late:** on January 8 we say so, and the test waits for step 5, or starts without it if the Investors say no.

## Not checked

Nothing was run in the app or on an iPhone. The check was tried on one function. How often AI writes good settings is unknown until step 5. How long the check takes on an iPhone, at up to 12 settings and every size, is unmeasured; step 4 measures it first.
{% endraw %}

</div>
