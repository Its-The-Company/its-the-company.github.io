---
layout: "default"
title: "Which place in the code made each piece"
section: "documents"
description: "T-12795, Pernille, 24 December 2026. This is task 1 of any-python-to-layers.md, the Python half. The code is python/pywidget_ui/_places.py and its test is tests/dsl/test_places.py. Since 25 December (T-12826) the app&#x27;s\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/recording.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 67 · Sun Dec 27</span><span><code>pywidget/docs/design/python-pieces/recording.md</code></span></div><h1>Which place in the code made each piece</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12795, Pernille, 24 December 2026. This is task 1 of [any-python-to-layers.md](any-python-to-layers.html), the Python half. The code is `python/pywidget_ui/_places.py` and its test is `tests/dsl/test_places.py`. Since 25 December (T-12826) the app's Python uses it in two places: a widget with changes of the person's, and a preview that asks. No screen does yet.

## What it does

When the Builder shows a Python layer's pieces, it must know which line of the person's code made each one. While a recording is on, every piece remembers which calls were going on when it was made. Afterwards each piece can be asked for the name of its place:

```python
with _places.Recording(folder) as rec:
    ...run the script and draw...
rec.place_of(piece)     # a view, or its part of the finished drawing: a name, or None
rec.table(drawing)      # every piece's place, small enough to send beside the drawing
```

A name is the kind of piece, then one step for each call on the way down to it: the file, the function, what is called, and which one of those it is in that function.

```python
("Text", ("habits.py", "draw", "row", 2), ("habits.py", "row", "ui.Text", 1))
```

There are no line numbers in it, so adding a line above changes nothing. A piece whose last call is not in the text has no place, and the table counts it: `-1` for that case, `-2` for a piece the folder's code did not make, such as a design's own views.

**With no recording, nothing of this runs.** With one on, the drawing is still the same bytes, because the place is kept beside a piece and never in it. A file is read when its code first runs, and is parsed only when a name is first asked for.

## What the test shows

All 151 scripts of the study, on Python 3.13, in every scene, entry and size:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What the test shows, scrolls sideways" style="--tw:624px" markdown="1">

| | |
|---|---|
| Widget scripts, all of which draw | 125, in 400 scenes |
| Scripts that say they are something else | 26. One of them, `lamp_control.py`, a Control Center switch, draws a widget too, so 126 of the 151 draw. It isn't in these counts |
| Pieces drawn | 10,425 |
| Pieces with no place | 0 |
| Different places | 1,428, one for each kind of piece from each different run of calls |
| Drawings changed by a recording | 0 |

</div>


The judge is separate from the code it judges: a copy of each script has every call numbered, and two pieces with one name must have the same numbers. This closes both holes Idris found in measure 2. The kind of piece is now part of what is judged, and every scene is looked at. The test also spoils the names in three ways, one of them by dropping the kind, and fails if the judge misses it.

## What it costs

On a Mac with other work running, in thousandths of a second of processor time, over the 125 scripts, beside the trial's own code run the same way:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What it costs, scrolls sideways" data-n="2 4 5" style="--tw:512px" markdown="1">

| Added to one run | Trial, median | Trial, most | Now, median | Now, most |
|---|---|---|---|---|
| While it draws | 1.45 | 34.90 | 0.19 | 6.39 |
| Naming every piece afterwards | 0.84 | 3.89 | 0.59 | 3.38 |
| Both together | 2.26 | 36.78 | 0.78 | 9.76 |

</div>


The names were the same as the trial's in all 125. Two later runs of `test_places.py --cost` gave 0.72 and 0.70 for both together at the median, 3.77 and 4.83 at most. The highest numbers are partly the busy Mac: a run with no recording also moved by several thousandths. A recorded run and its names held 239 KB at the median, 711 KB at most.

**None of this was measured on an iPhone.** The limits (20 ms more at the median, 50 at most) are for an iPhone, so they are not yet shown to be met.

## What the app needs of it

**In `pywidget_ui`: nothing is needed.** While on, a recording replaces three functions, `_user_site`, `Node.to_dict` and `_same.share`, and puts them back when it ends, after an error too. If a reviewer wants the first one written in the open, `__init__.py` takes `_PLACES = None` above `_user_site`, and this as that function's first lines; `Recording` then sets `_PLACES` in place of replacing the function:

```python
    if _PLACES is not None:
        return _PLACES.site()
```

`__init__.py` is close to its size limit (751 tokens left today).

**After it stopped a script, the runtime calls `_places.off()`.** The app stops a slow script with an error that can land between any two lines, `Recording`'s own too. `off` puts the drawing back to plain, and is harmless when nothing is on. If it isn't called, the next recording still begins: it takes over from one whose `with` is no longer running. One that is held at a `yield` or an `await` counts as running. Where frames can't be read (the preview of Edit with AI), a recording that was stopped as it began ends by itself, but one that is on stays on until `off`. A test puts an error at every line and looks.

**In the runtime (written 25 December 2026, T-12826; Python only, no Swift asks yet).** A preview that carries `"places": true` gets one more record beside its drawing. The words of the request and the record are in the [bridge contract](bridge-contract.html), section 7, "Preview run".

1. `runner.py` turns a `Recording` on before the main code runs, for a view made when a file is imported needs its place too, and `off` is called last, whatever ended the run. The design's own generated file is left out.
2. `widget_tree.py`, `build`, hands over the finished document before it is written, and `builder_run.Places` makes a table for each entry's view.
3. The record goes out after the drawing's, and never without one. If the tables can't be made, it says so and the drawing stands.

This differs from the first plan in two ways. The plan put the request in "Builder run", but that preview is a stranger's file, whose Python never runs, so it would have had no place to tell. And the pieces are counted with each object's members in sorted order, as the drawing is written: in the order Python made them, a gauge's two labels had each other's numbers.

**In `_pwbridge` (section 4): one new function, `calls()`.** The preview of Edit with AI may not look at Python's frames, so Python cannot see the calls there. `calls()` gives a list of `(code object, position in bytes)`, innermost first. It is `br_site`'s walk with `PyFrame_GetCode` and `PyFrame_GetLasti`, and it hands out no frame. Until it exists, pieces in that preview have no place and draw as before. The test uses a stand-in for it. Handing code objects to guarded code needs the reviewer's own look.

## What it does not do

- Two calls share a place if they are the same call in the text: a loop, or a function saved by `lru_cache` and used twice. Text run by `exec` has none of its own.
- A step on the way down that is not written as a call (an operator, a property, a loop asking for its next) is left out of the name. If two of them lead to one call below, those pieces share a name. No script of the 151 does this.
- A view made before the recording began has no place.
- When a later entry's piece is wholly the same as the first entry's, it is written as "the same", and the first entry's place stands for it.
- Python before 3.11 gives no places (the app has 3.15.1), and only one recording can be on at a time. When two threads begin at the same moment, the first goes on, and the second waits until it has begun and is refused. That wait can be long: on a Mac, with 6 threads that began and ended recordings without a pause, one begin took about 50 to 270 ms. The app begins them from one thread, so nothing waits there. The end of a recording ends only that one.
- **Turn a `Recording` on with `with`, or from a plain function.** If a <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">generator</span> calls its `__enter__` by hand and is then closed or dropped, the recording counts as running for ever, and every later one is refused until `off()`. The app's two uses are a `with` and a plain function.
- A chain of hundreds of calls (600 `.line()` in one chart) may be too long to read, depending on the Python. The file draws as before, and its pieces have no place.

## Owed

1. The time and memory on an iPhone, over the same scripts.
2. `calls()` in C, its Swift half, and a run in the real guarded preview.
3. The Swift half of the preview's request and record, and a preview seen with them on an iPhone.
4. A second reader's look at the mends. Idris read the code before them ([review.md](review.html)).
{% endraw %}

</div>
