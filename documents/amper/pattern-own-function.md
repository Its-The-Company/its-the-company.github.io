---
layout: "default"
title: "A Pattern drawn by the person&#x27;s own function (T-10435)"
section: "documents"
description: "Until now only the fourteen built-in kinds supply a Pattern&#x27;s points: pywidget_ui/_pattern.py in Python and the same formulas in Shared/Animation/PatternFigure.swift. This note adds a third source of points beside them\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/pattern-own-function.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 61 · Mon Dec 21</span><span><code>pywidget/docs/design/pattern-own-function.md</code></span></div><h1>A Pattern drawn by the person's own function (T-10435)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-21. Investor ask an Investor #503 c7870873810 (11:48 AM ET 12-19): "letting a person's own Python
function supply the figure's points is necessary! we should support any arbitrary drawing or animation". Builds on
T-8096 (ui.Pattern), T-8790 (the drawn loop) and T-10128 (Pattern as the everyday drawing layer).

Until now only the fourteen built-in kinds supply a Pattern's points: `pywidget_ui/_pattern.py` in Python and the same
formulas in `Shared/Animation/PatternFigure.swift`. This note adds a third source of points beside them, "My function":
a Python function of the person's own, called once for a still figure and once per frame of a loop.

## 1. Where the function runs

The function is Python, so it runs where the widget's Python runs, inside the run that draws the view tree. Swift never
calls it and never sees it; Swift sees only the points it returned.

* **Widget <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> off (every ordinary build today).** The app runs the widget's view and writes the timeline the
  extension draws (WidgetWriter). The function runs there, in the app, once per frame, inside that run's drawing
  budget (`_SCREEN_DRAW_BUDGET`, 1.5 s).
* **Widget lane on.** The extension's own run draws the view, so the function runs there, under the same limits. In
  the lane a project file can't be imported, so a Builder view runs the function's file by its path, as a run Button's
  action already does (compiler `RUN_ACTION`), never by `import`. Code written by hand defines the function in the
  widget's own file (or imports it, in the app).
* **A Page** runs in the app and draws one frame at a time; the same rules hold.

So the function's result is fixed when the timeline is written: a loop is its frames' points, carried in the tree, and
the widget plays them. A function that should change with the time of day reads the data the widget already has (a
data function, the state, the date) when the view runs, as any layer does.

## 2. Signature

```python
def figure(frame, size, numbers):
    """frame: 0 for a still, else 0 .. frames - 1
    size: (width, height) of the box the function draws in, in points
    numbers: {"a": .., "b": .., "c": .., "frames": n} (n is 1 for a still)
    returns the points of one figure"""
```

What it returns:

* a list of points, `[(x, y), ...]`: one line through them; or
* a list of such lists: several lines, each drawn on its own (a letter, a grid, rings);
* a line whose last point is its first is closed (so a fill fills it).

Points are in the box's own points, (0, 0) its top left and `size` its bottom right; a point may fall outside the box
(it is drawn, and the layer's frame clips nothing a figure kind doesn't). The box is fitted into the layer keeping its
shape (`size`'s width to height), as the built-in figures keep theirs square. Each coordinate is stored to 3 decimals
of the box (1/1000 of its side), as the built-in figures are.

In code: `ui.Pattern.own(figure, frames=None, seconds=2, size=(100, 100), a=0, b=0, c=0, stroke=..., fill=...,
line_width=..., ground=..., k=...)`. With `frames=None` it calls `figure(0, size, numbers)` once and draws a still
Path. With `frames=n` (2 to 300) it calls `figure(i, size, numbers)` for i in 0 .. n - 1 and draws them as a loop over
`seconds` (2, 5 or 10), a drawn `"pattern"` Animation whose `pattern` is `{"kind": "own", "size": [w, h], "paths":
[...]}` (one list of lines for each frame); Always On and Reduce Motion show frame 0, as every drawn loop does. A function wanting a smooth loop computes
its phase as `frame / numbers["frames"]`, so its last frame runs into its first.

## 3. Limits, and the plain message

Every failure is drawn, never raised: the layer shows one plain line in the secondary ink, in place of the figure, and
the rest of the widget draws. The words (Maren's, 12-22) name the function:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 3. Limits, and the plain message, scrolls sideways" style="--tw:640px" markdown="1">

| Failure | Words |
|---|---|
| it raises | `figure() stopped: ValueError: no figure for frame 0` |
| it runs past its time | `figure() took longer than 0.5 s` |
| its points are too many | `figure() drew more than the 30,000 points this layer holds` |
| they take too much of the tree | `figure() drew more points than fit this layer's 96 KB of the widget` |
| it returns something else | `figure() must return points, such as [(0, 0), (100, 100)]` |
| a number is not finite | `figure() returned a point that is not a finite number` |
| the Builder names a function the project no longer has | `figure() is not in this project` |
| the Builder has none chosen yet | `No function chosen yet` |

</div>


* **Time.** All frames of one layer share `OWN_SECONDS` = 0.5 s, a third of the run's 1.5 s drawing budget, so a
  widget with a function figure still draws its other layers in time. The time is measured around each call
  (datetime's clock: the library imports no `time`, by the widget lane's import rule): once the calls so far have taken more than 0.5 s, the layer stops calling and shows the message.
  It is not a line tracer: the guarded run refuses `sys.settrace` and `sys.setprofile` (pwbridge.c `k_refused`), and
  the runner's Stop already holds `sys.monitoring`. So a single call that never returns is not cut by the layer; the
  run's own time-out and Stop end that run (bridge contract, `interrupted`), and the widget keeps its last drawing, as
  any slow view does.
* **Size.** The frames of a layer together hold at most `DRAWN_MOST` (30,000) path elements, the same budget as a
  built-in drawn loop (`PATTERN_DRAWN_MOST` in the Builder): each point is one element (a closed line's repeated last
  point is its close). A still is held to `STILL_MOST` (1,200) as a built-in still is. The count is taken from each
  line's length before its points are read, so a result of millions of points is its message at once, not after
  seconds of reading; every point returned counts here, a line too short to draw included (an empty one as one).
* **Bytes, the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> that binds in practice.** A built-in loop costs the tree a few numbers; a function's frames are
  carried in the tree, about 12 bytes a point as flat lists, once in every size the widget draws (since T-10029, 12-22,
  only where the view's code asks which size it is drawing for; else once in all, and the figures below are one size's),
  and the runtime holds the whole tree to 512 KiB (`MAX_WIDGET_TREE_BYTES`). 30,000 points would be some 360 KB in each size. So one
  layer's frames are also held to `OWN_BYTES_MOST`, 96 KB of stored points (about 8,000 points), measured as written:
  one such layer in all four sizes stays under 400 KB. Two layers at their most in a four-size widget can still pass
  512 KiB; that run then ends with the runtime's tree-size error and the widget keeps its last drawing, as any
  code-drawn tree too large does. In the Builder the layer will take its share of `PATTERN_TREE_MOST` like a still
  figure (section 4), which closes that case there.
* **Once a run.** The view is drawn for each timeline entry (and, when its code asks which size it is drawing for, for
  each size; T-10029), so a layer's result (or its message)
  is kept for `OWN_KEEP_SECONDS` (2 s, the widget lane's whole run), keyed by the function object itself and its
  arguments: the function runs once a frame for the run, not once a size, and a slow function's 0.5 s is spent once.
  A function defined inside `render` is a new object each time, so it is called each time.
  **The limit this brings:** within those 2 s the key sees only the function and its arguments, never what else it
  reads. A module-level function that reads a global (one the view sets from the entry's date, say) or the clock is
  not called again for the run's later entries, so they draw the first entry's figure. Anything the figure depends on
  must come in through `a`, `b` and `c`, which are in the key: a run's entries then each draw their own. Keying on the
  entry instead would spend a slow function's 0.5 s once for every entry of the timeline.
* **Shape.** A path of fewer than two points is dropped; a number that is not finite (NaN, infinity) or not a number is
  the message above, and an integer too large for a float (past about 1e308) is the "must return points" message. An
  exception whose own text can't be read (its `__str__` raises) is named by its type alone: `figure() stopped:
  ValueError`.

## 4. The Builder's rows

Not built in T-10435's first slice (code, the renderer and the tests); built in T-11441 as catalog minor 42:
`blocks/pattern.py` PATTERN_DRAWS; the compiler's `figures` and `FIGURE_LOAD`; the app's scanner,
`BuilderPattern.figureNames` and `BuilderButtonFunctions.figures`; and the panel's rows in
`BuilderPatternSection.swift`. The loader keeps what it found for the run (the runner clears the view's module after
each run, so an edit to the file counts at the next run). The Builder's Rename follows a Button's function into a
design, not yet a figure function.

The Pattern layer gains a row **Draws** with two choices: **A figure** (the kinds, as today) and **My function**. With
My function, the Kind row and the figure's own numbers give way to:

* **Function**: the name of a top-level `def <name>(frame, size, numbers):` in one of the project's own Python files
  (beside the view, never a view file), picked from a list the app finds as it finds a Button's functions; the
  design holds only the name, never the module, so renaming the file never breaks the design (the compiled view names
  the file, so it draws `stopped: FileNotFoundError` until it is compiled again). A name the project no longer has
  draws the plain message "figure() is not in this project", and with none picked yet "No function chosen yet". A
  project with no such function shows how to write one, with two lines of code that work
  (`BuilderPatternWords.example`, a line from corner to corner).
* **a, b, c**: the numbers handed to it, 0 by default (any number within the catalog's limit), and a line under them
  saying how the function reads one.
* **Motion**, **Frames**, **Seconds**, the inks, **Line width** and **Label**: as for a figure.

The compiled view runs the function's file once per run by its path (as `RUN_ACTION` does) and hands the function to
`ui.Pattern.own`. The layer's points share the widget's tree budget as a still Pattern's commands do (`own_share()`):
a still's at 40 bytes a point, as it is written as a Path, a loop's at 12, and a loop's frames also the loops' share of
`PATTERN_DRAWN_MOST` (`drawn_share()`). The Builder's loops are called with `fit=True`: one whose frames hold more than
the layer's share is drawn in as many frames as fit (`numbers["frames"]` says how many), at least one a second and
two, before it is the message. Without it a 240-point figure at the default 24 frames was a message as soon as Motion
was set to Loop, in the eight sizes the app compiles (Pernille's review). A loop set to fewer frames than its seconds
is its still, as a kind's is. The tries share the layer's one 0.5 s, so a slow function whose loop has to be fitted (24
frames asked, 12 that fit, 25 ms a frame) can say "took longer than 0.5 s" though 12 frames alone would be in time: a
second allowance would let one layer take most of the run's 1.5 s. Setting Frames to what fits avoids it.

## 5. Beside the ready-made figures and 3D models

* **Ready-made figures** (the fourteen kinds) stay as they are: Swift computes their loop frames from a few numbers, so
  they cost the tree almost nothing and loop to 300 frames on any widget. They are the first choice under Draws.
* **3D models** (T-10414 and T-11374, a mesh from the person's own model file, turned and projected as the Solid kind
  is; [`pattern-3d-model.md`](pattern-3d-model.html)) are one more kind under **A figure**, last in the grid, not a third choice under Draws:
  every row of a kind (Tilt, Motion, Moment, the inks) is theirs too. Their corners and faces come from a file, not from
  Python, and are in the tree once, up to 32 KB; Swift projects them for every frame. `draws` is read before `kind`: with
  **My function** the function is drawn, and a model chosen before stays in the design for **A figure** again.
* **My function** is the open end: anything that can be computed as points in Python, still or looping, at the cost
  of carrying its points. A function may itself project a mesh it builds, so anything T-10414 draws can also be drawn
  here, more dearly.

All three are drawn by the same layer, with the same inks, ground and loop rules, so a person switches between them
without rebuilding the widget.

## 6. Tests

* Host (`pywidget/tests/dsl/test_pattern_own.py`): a fixture function draws a still figure and a 12-frame loop; one
  that raises, one that runs past its time and one that returns past the budget each draw their plain message, and
  the tree passes `ui.validate` and the view-tree schema (`docs/design/viewtree.schema.json`, whose Animation
  `pattern` now takes this kind beside the fourteen: kind "own", `size`, `paths`, the inks, `width` and `ground`; the
  widget checks a tree against it before drawing, so a schema that refused "own" would draw a blank widget).
* Swift (`pywidget/ios/Tests/PatternOwnTests.swift`): the same fixtures' trees (`pywidget/tests/fixtures/
  pattern-own.json`, written by the host test with `--write`), drawn by the widget's renderer (`TreeNodeView`,
  `TreeAnimation.plan`, `PatternDrawn`, `OwnFigure`, `PatternFrame`) through ImageRenderer on the Simulator, and held
  to the schema by the app's own validator (`ViewTreeSchema`); a loop that is not the frames it names, a line of
  an odd number of numbers, or more than DRAWN_MOST points in a widget draws nothing, as an unknown node does.
{% endraw %}

</div>
