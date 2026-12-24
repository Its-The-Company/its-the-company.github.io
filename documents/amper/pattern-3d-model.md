---
layout: "default"
title: "Pattern: draw a 3D model (T-10414)"
section: "documents"
description: "The Pattern layer&#x27;s solid kind turns one of the five regular solids and draws its corners&#x27; edges as lines (PatternFigure.solid()). A model generalises it: a 3D file the person adds to the project is read once, at\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/pattern-3d-model.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/pattern-3d-model.md</code></span></div><h1>Pattern: draw a 3D model (T-10414)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Owner: Idris, with Pernille for the Builder and Python side. Investor ask an Investor #503 c7861358163 (12-19): "Can
this be extrapolated to draw any 3D model? Consider building this for any arbitrary 3D shape, and whether this is best
done using Sculta".

## What it is

The Pattern layer's `solid` kind turns one of the five regular solids and draws its corners' edges as lines
(`PatternFigure.solid()`). A **model** generalises it: a 3D file the person adds to the project is read once, at
import, into corners and faces; the renderer turns and projects those corners with the same math as `solid()` and
draws the result as edges, or (T-11374) as flat-shaded faces.

## Where it sits after T-10128

T-10128 made Pattern an everyday layer in the Add menu's Content group, and the Patterns premade's figures are
Components that each add one ordinary Pattern layer. A model is a **figure source** of that same layer, not a new
block:

- Swift: `PatternMesh` (`pywidget/ios/Shared/Animation/PatternMesh.swift`, Foundation only, so the Core package's
  `swift test` covers it and the widget extension compiles it) holds the readers, the simplifier and the figure.
  `PatternFigure.model(_:tip:phase:)` is the one entry point in `PatternFigure.swift`. `solid()` and the model share
  one projection function, `PatternFigure.projected`, so both turn, tip and foreshorten a corner the same way.
- The model is not in `PatternFigure.kinds`. That table must match Python's `_pattern.KINDS` (the golden check in
  PatternFigureTests). It is a kind beside them: `"model"` (`_pattern.MODEL`), drawn by its own function.

## How the model reaches the renderer (T-11374)

`ui.Pattern.model(mesh, ...)` (`pywidget_ui/_pattern_model.py`, a file of its own so a widget with no model never
compiles it) puts the mesh in the tree once, and Swift turns it for every frame:

- **A loop** is `ui.Animation`'s drawn `"pattern"`: `{"kind": "model", "corners": [x0, y0, z0, x1, ...], "faces":
  [[0, 1, 2], ...], "draw", "up", "tip", "stroke" or "fill", "width", "ground"}`. One full turn over its frames.
- **A still** is a `Path` whose `model` holds the same mesh, `draw`, `up`, `tip` and a `phase`, in place of
  `commands`. It is not an Animation, so it needs no Pro and counts no frames.
- Limits, the same in `ui.validate` and Swift's `ModelFigure`: 1,200 path elements a figure, 30,000 a loop, 900 corners,
  2,400 face corners, and a coordinate within 1,000. The tree's schema holds the corners and the coordinate; it
  can't add up the faces' corners or count path elements. `ModelFigure` is failable: a tree that breaks any of them draws nothing and never traps.
- A mesh is also at most 32 KB of JSON. `ui.validate` and both readers of the design file hold that
  (`_pattern_model.MODEL_BYTES_MOST`, `BuilderDesignReader.meshMaxBytes`). The renderer and the schema do not: a mesh is
  over 32 KB only when its numbers are written longer than they need to be, which costs the tree room and not the
  drawing, and the tree has its own limit of 512 KB.
- **Many models in one widget.** Every copy in every size shares 272 KB of the tree (`pattern.PATTERN_TREE_MOST`).
  Checked at four sizes: ten models of 6.5 KB (300 faces) are drawn, or four of the largest, about 15 KB. One more and
  each of them draws the faint cube instead, since an equal share is then too small for any; the tree is still accepted.
  The design file's own 256 KB holds about 16 of the largest. Past that the save is refused in the reader's words ("This
  design is larger than the Builder reads (256 KB)."), the saved file stays as it was, and Undo takes the model back.

The mesh is in the file's own axes, right-handed, and `up` says which axis is upright. **The mirror image is fixed
here** (a finding of the first slice): the view is x right, y up, z away from the viewer, a left-handed one, so
`PatternMesh.facingViewer` negates the axis toward the viewer and each face's order is reversed, which keeps faces
outward. `solid()` and `projected` are unchanged.

## File formats

All of these readers are written by us from the public file formats. No code is taken from any other project.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: File formats, scrolls sideways" style="--tw:816px" markdown="1">

| Format | Read | Notes |
|---|---|---|
| `.obj` (Wavefront, text) | now | `v x y z [w]` corners; `f` faces of 3 or more corners, written as `i`, `i/t`, `i//n` or `i/t/n`. Indices start at 1, and a negative index counts back from the last corner. Other lines (`vt`, `vn`, `g`, `o`, `s`, `usemtl`, `mtllib`, `l`, comments) are skipped. Taken as Y up. |
| `.stl` ASCII | now | `solid` ... `facet normal` / `outer loop` / `vertex x y z` x3 / `endloop` / `endfacet` ... `endsolid`. Taken as Z up. |
| `.stl` binary | now | An 80-byte header, a little-endian UInt32 triangle count, then 50 bytes per triangle (a normal, three corners as Float32, 2 attribute bytes). A file whose size is exactly 84 + 50 x count is binary, even if its header starts with "solid". |
| `.glb` (glTF binary) | later, if a small self-written reader fits | Needs the JSON chunk, buffer views, accessors and index types. This is only worth adding if it stays a few hundred lines with the same no-trap rules. The app says nothing about `.glb` until then. |

</div>


**Text or binary (T-11374 review, 12-22).** A text `.stl` starts with "solid" and its first 1,024 bytes hold no control
character but tabs and line ends. A byte past ASCII is text, so a solid can be named in any language and encoding, and a
UTF-8 mark at the start of either format is skipped. A binary file is not taken for text: the last byte of its count is
0 for any count 64 MB has room for.

STL corners are welded by their exact coordinates, so that triangles share corners and their edges are drawn once.

**A bad file is a plain error, never a crash.** Each reader throws `PatternMesh.ReadError`, a typed error with a
message a person can read. The cases are an empty file; a file that is neither `.obj` nor `.stl`; a line that can't be
read (with its line number); a face that names a corner the file doesn't have; a number that isn't finite; a binary
STL shorter than its own count; an ASCII STL that ends inside a triangle; a model with no faces; a model that can't be
simplified to fit; and a file over 64 MB. No read uses a force unwrap or an index taken from the file without a range check. Binary numbers are put
together byte by byte, because half of a binary STL's records are not 4-byte aligned.

## The drawing budget and simplifying at import

Each edge is drawn as a move and a line, so it is 2 path elements (`PatternMesh.elements`). The budgets are those of
`_pattern.py`:

- One figure is at most `PatternFigure.stillMost` (1200) commands, which is 600 edges.
- A drawn loop's frames together are at most `PatternFigure.drawnMost` (30000) path elements (`PATTERN_DRAWN_MOST`),
  so a loop of `f` frames gives each frame `drawnMost / f`.

`PatternMesh.budget(frames:)` is the smaller of the two. A loop of 30 frames gets 1000 elements, or 500 edges.
`PatternMesh.imported(_:fileName:most:draw:)` has no default budget (T-11374, review Low 2): the caller passes
`budget(frames:)` for the loop it draws, so an import can never keep a figure over `stillMost`, which the renderer
refuses.

**The budget is by the measure a model is drawn with.** A face costs its corners and a close, so a closed mesh of
triangles costs a third more as faces than as edges. `draw` says which is counted; nil counts the larger, which is what
the Builder's import asks, so the Draw as row can change without the file. A mesh is fitted to the frames the block has
when it is imported. If the loop is made longer later, the compiler gives it fewer frames, and choosing the file again
simplifies it for the longer loop.

`PatternMesh.fitted(_:most:draw:)` simplifies a model that is over the budget. It uses **vertex clustering**: the
model is centred and scaled into the unit ball, and a grid of g x g x g cells is laid over it. Every corner moves to
the mean of the corners in its cell. A face that loses a corner to a repeat drops that repeat, and a face left with
fewer than 3 corners is dropped. A face with the same corners in the same order as one already kept is dropped too,
wherever it starts; in the other order it is that face's back, and is kept, as a thin sheet is seen from both sides.
Edges are taken from the faces again, as (smaller, larger) index pairs with no duplicates. A binary search over g finds
the finest grid that fits. g = 1 leaves at most one point, so the search always ends, and the result is checked against
the budget before it is returned. When not even g = 2 fits (a tangle of separate faces in a loop of more than about 65
frames), nothing is left to draw, and `imported` throws `tooDetailed`, whose words are shown under the Model row. A model already inside the budget is
not changed. This runs once at import, never per frame, and the project's design file holds the simplified mesh.

**Speed (T-11374, review Low 3).** The search asks `clusterFits` of each grid, which counts faces and stops at the
first one past the budget, where it used to build a whole mesh per grid; and a mesh's sides are sorted as numbers, not
kept in a set. Measured on the Mac mini with `swiftc -O`, a binary .stl of 1,001,112 triangles (50 MB): read 2.4 s and
fitted 5.2 s before, read 0.67 s and fitted 0.28 s after, the two results the same bit for bit at eight budgets. The
review's own 23 s case was not repeated. A phone has not been measured.

**Each face once (review, 12-22).** Repeats used to be kept, counted against the budget and drawn again on the same spot.
5,000 large scattered triangles were imported as nothing, and a ball with 20% noise as 26 corners; they now give 8
corners and 112 faces, and 63 corners and 237 faces. A smooth ball of 1,001,112 triangles keeps 300 faces where it kept
192. Its import takes as long as before: read 0.70 to 0.86 s and fitted 0.26 to 0.32 s, in turns with the old build on a
busy Mac mini (0.77 to 1.22 s and 0.32 to 0.81 s).

**Memory, not changed.** The review measured 1.17 GB at the peak for a 65 MB binary `.stl` of random triangles, where no
corner is shared. The welding table and a list for every face hold most of it.

## Drawing

- **Edges:** each corner is centred, scaled to radius 1, turned about the upright by `360 x phase + 20` degrees
  and tipped toward the viewer by `tip` degrees (the Pattern's `b`, 1 to 90, default 24). It is then foreshortened by
  `1 / (1 + 0.18 z)` and placed at `0.5 +/- 0.4 x`. These are `solid()`'s numbers. A regular solid turns 90 or 180
  degrees per loop because it looks the same after that; a model has no such symmetry, so it turns a full turn per
  loop, and phase 0 and phase 1 are the same frame. Every point lands between 0.012 and 0.988.
- **Flat-shaded faces (T-11374):**
  `PatternMesh.shaded` (`PatternFigure.modelFaces`) gives each face it draws as its outline (a move, a line to each
  further corner, a close) and a shade from `ambient` (0.3) to 1. The corners are scaled and turned as for the edges
  (`PatternFigure.rotated`, the first half of `projected`, which now calls it). A face's normal is Newell's, from its
  corners in the file's order (counter-clockwise seen from outside, as .obj and .stl write them), so a quad that is not
  quite flat still has one. A face is turned away, and skipped, when its normal points away from the eye at
  z = -1/0.18, where the foreshortening looks from. This is the eye's own view, not the normal's z, so a side face the
  foreshortening shows is drawn. A face whose corners lie in a line has no normal and is skipped. The rest are drawn
  back to front by the mean depth of their corners, a tie in the mesh's order. The shade is
  `ambient + (1 - ambient) x max(0, normal . light)`, with a fixed light mostly from the viewer's side, a little to the
  left and above.
- **How the renderer fills them (`ModelFaces` in `PatternFrame.swift`):** the faces make a mask, and the layer's one
  ink (a colour, a gradient or data's) shows through it. Each face first clears its place in the mask, then fills it at
  its shade, so a near face covers what is behind it instead of adding to it. Every side of a face is moved out by 0.4
  points, and the shade is added to the cleared place (`plusLighter`), so no hairline shows between two faces that share
  a side.
- **Scale (T-11374, review Low 1):** every coordinate is divided by the largest one's size before centring and the
  norm (`PatternMesh.inBall`), so a finite coordinate of any size (1e200, 1.7e308, 1e-200) scales as 1 does, and a
  coordinate that is not finite (only a mesh made in code can hold one) counts as 0. No drawn point is NaN or outside
  0 to 1.
- **The lit faces are the most solid ones,** so in a dark ink on a light card, as in light mode by default, the face
  toward the light is drawn darkest. A tinted or clear widget keeps only how solid a picture is, which is why the shade
  is how solid and not how bright. Which way it should read in light mode is for the design review of the Faces drawing.
- **The tip shows the underside:** `solid()`'s tip turns the top away from the viewer, so the viewer looks from a
  little below. Edges never showed which side was near; faces do. The light's place and whether the model tips the
  other way are for the design review of the Faces drawing.
- **Still or looping:** as every Pattern. A still model is drawn at `phase` (or at the phase from data); a loop draws
  `frames` figures over `seconds`, and Always On and Reduce Motion show frame 0.

## Builder rows (T-11374)

In the Pattern block (`pywidget_builder/blocks/pattern.py`, catalog minor 43; `BuilderPatternRules.swift` and
`BuilderPatternSection.swift`), shown when the kind is `model`. For a person: `documents/app/builder-blocks.md`.

**Beside the person's own function (T-11441, minor 42; settled 12-22).** A Pattern has two settings that say what draws
it, and one order for them everywhere: `draws` is read first, then `kind`. The model is a kind, so it is one of the
figures under the Draws row's *A figure*. With `draws` `function` the person's function is drawn, whatever the kind
(`pattern.is_model`, `make`; `BuilderPattern.drawsModel`), the model's rows are hidden, and its mesh is not counted in
the tree's budget, since it is not in the tree. Both readers of the design file take such a design as it is, and the
model's settings stay in it: Draws back to *A figure* draws the model again. `BuilderPattern.changeDraws` clears `a`, `b`,
`c` and `detail` either way, so the model's Tilt (`b`) is not handed to the function, nor a function's `b` read as a
Tilt; the mesh, the file's name, Draw as and Up are not touched. In a widget that holds both a model and a function layer,
the mesh takes its own bytes of `PATTERN_TREE_MOST` first and the function's points share what is left (`own_share`);
when both loop they halve `PATTERN_DRAWN_MOST` (`drawn_share`). The two names that met are kept apart: `PATTERN_DRAWS` is
the setting `draws` (figure, function), `PATTERN_MODEL_DRAWS` the setting `draw` (edges, faces).

- **Model**: the system's document picker for one `.obj` or `.stl`, handing over a copy that is deleted once read.
  `BuilderPatternModel.take` reads and simplifies it off the main actor and sets `model`, `model_name` and `up` as one
  edit, so one Undo takes it back. A bad file changes nothing and the reader's message is shown under the row.
- `model` is a setting of a new type, `mesh`, held in the design file itself, as a Shape's own points are; there is no
  second file to lose, copy or sync. `design.is_mesh` and `BuilderDesignReader.isMesh` take the same values.
- **Edit with AI never changes a mesh.** Its rules say so, and `AIEditBuilder.modelProblem` refuses a design whose model
  is not, number for number, one the earlier design held, or whose Pattern still of the kind model lost its own. Such a
  Pattern may be restyled, moved, copied, made another kind or deleted (review, 12-22).
- **Draw as** (`draw`; Maren, 12-22: not "Draw", one letter from the row Draws) Edges or Faces, and **Up** (`up`) Y or Z.
- **Tilt** is the `b` row, as for `solid`. Motion, frames, seconds, ink, line width and ground are the block's own rows.
  One colour, `stroke`, is both drawings' ink; the width row is hidden for Faces.
- The mesh counts in the widget's shared tree budget for every copy of the layer, still or looping. A copy past its
  share, or a layer with no model yet, draws a faint `cube.transparent`.

## Sculta

Sculta (github.com/wrong-nebula/sculta) is a 3D modelling program under GPL-3.0. **It is not shipped in the app, and no
code from it is used.** GPL-3.0 code inside an App Store app is a licence conflict (Commandment 6 asks us to check
every outside asset's licence), and the app does not need a modeller to draw a model. A person may make a model with
Sculta, or with any other tool, on a computer, export it as `.obj` or `.stl`, and import that file. The file is their
own work. Our readers know only the public formats.

## Tests

PyWidgetTests `PatternMeshTests` (in `Tests/Core`, so `swift test` runs it too):

- The fixture `pywidget/tests/fixtures/pattern-mesh/wedge.obj` (written by us; a lopsided shape using quads, `v//n`
  faces and a negative index) draws as a turning figure. Its commands differ between phase 0, 0.25 and 0.5, phase 1
  equals phase 0, and every point is inside 0 to 1.
- A binary and an ASCII STL, built inside the test, read to the same mesh. A binary file whose header starts with
  "solid" still reads as binary.
- A model over the budget (a sphere of about 20,000 faces built in the test) is imported to fit `budget(frames: 1)`
  (`stillMost`) and `budget(frames: 30)`, and still has edges.
- Coordinates of 1e200, 1.7e308 and 1e-200, read from a file or made in code, scale into the unit ball, and every
  drawn point, edges and faces, is finite and inside 0 to 1. So is a mesh made in code holding an infinity or a NaN.
- Faces (T-11374), from corners given already turned: drawn far to near; a face turned away, a wall whose normal has
  no z but faces the eye, an edge-on face and a face naming a missing corner each handled as above; a face square to
  the light has shade 1, one facing the viewer `ambient + (1 - ambient) x -light.z`, one seen but turned from the
  light `ambient`, and one tipped toward the light more than one tipped away. A cube turned through 20 phases draws 1
  to 3 faces, never a face and its opposite, never a face and its reverse, always back to front, each a quad with a
  close; its front face's shade changes as it turns.
- Bad files (empty, truncated binary, ASCII ending inside a triangle, an index out of range, NaN, no faces, an unknown
  extension) each give their `ReadError` and never a crash.
- `solid()` is unchanged: the existing golden check in PatternFigureTests still passes.
- A model fitted by each measure stays inside it, a model reads the right way round and is not its mirror image, and
  `clusterFits` agrees with the mesh it stands for on 11 grids of three meshes (T-11374).

And, for T-11374:

- `pywidget/tests/dsl/test_pattern_model.py` (host): the trees `ui.Pattern.model` makes, what it and the validator
  refuse, and Swift's limits read from its source. It writes `pywidget/tests/fixtures/pattern-model.json`.
- `PatternModelTests` (Simulator) draws those same trees: edges and faces, still and turning, a near face covering a far
  one, an L that reads as an L, every bad mesh drawing nothing, and the schema.
- `pywidget/tests/builder/test_pattern_model_block.py` (host): the block compiles, stills and loops, its shares of the
  tree and of a loop's drawing, and the design's refusals; `cases.expect.json` holds them for both readers.
- `BuilderPatternTests` (Core): a file becomes one edit the strict reader takes. `BuilderPatternModelTests` (app): on a
  real new widget, a placed Pattern given `wedge.obj` compiles, runs, holds the model still and then looping, and is
  drawn turning; four bad files and a missing one each give their message and change nothing.

**Runs so far (12-21):** PatternFigureTests and PatternMeshTests, 13/0, on the iPhone 17e Simulator (MacBook job
J-20261221-1105-land-chk-a5ab71-5-57c793 at f55bcfad, 400.2 s; the in-work check runs only the two classes that
changed). The same 13, 0 failures, in a host `swift test` of the two Pattern files alone. The whole PyWidgetTests
target has not run yet; the merge runs it.

**T-11374 (12-21, evening):** host `swift test` of the two Pattern files with PatternFigureTests and PatternMeshTests,
17 tests, 0 failures (a scratch package, because the Core package does not build on the host at 8c402116ff:
`LaneGuard.swift` cannot find `WidgetPythonLimits` and `LaneEntry`). Two deliberate breaks, culling by the normal's z alone and no pre-scale, each turned
tests red. The Simulator runs of PatternMeshTests and of the whole PyWidgetTests target got no test slot in three
asks (the MacBook pre-merge queue's 1200 s bound each time); they wait on a test slot and the merge.

**T-11374 (12-22, early):** MacBook job J-20261222-0018-land-chk-a5ab71-1-10852e, iPhone 17e Simulator: 140 tests in 8
classes, 138 passed. Two of PatternModelTests failed: a pale hairline between faces that share a side (a real fault, fixed
in `ModelFaces`) and a bad test value. Both were changed after that run and checked on the Mac alone, by the same code
drawn there; the run of 2:50 AM below has them green on a Simulator.

**T-11374 (12-22, after the review):** host only. PatternFigureTests and PatternMeshTests 25/0, and with the review's
fixes taken out the three new tests fail; BuilderPatternTests, BuilderDesignReaderTests and the Edit with AI model test
24/0; the Python builder and dsl suites 1,959/0. The Simulator run got no test slot in three asks.

**T-11374 (12-22, 2:50 AM):** MacBook job J-20261222-0223-land-chk-a5ab71-5-53b07f at e9a2373e6a, the classes the change
touches: 185 tests, 0 failures, the two changed after the first run among them (`testABadModelDrawsNothingAndNeverTraps`
and `testAFaceCoversTheOneBehindItAndSharedSidesLetNothingThrough`).

**T-11374 (12-22, 8:58 AM), on newer main:** the whole PyWidgetTests target, MacBook job
J-20261222-0854-land-chk-a5ab71-1-5665f4 at 10f6dbba28: 5,584 tests, 5 skipped, 0 failures at the end. Two gallery tests
of other widgets, Distance and Progress, failed first and passed on the automatic second try, as they do in other
branches' runs of that day (T-7904).

**T-11374 (12-22, 9:43 AM), settled beside the person's own function (T-11441):** no run named above covers the settled
code. Host `swift test` of BuilderPatternTests, BuilderDesignReaderTests, PatternFigureTests and PatternMeshTests 53/0, in
a scratch package with stand-ins for the names Core does not hold. The new cases are `WithAFunction` in
`test_pattern_model_block.py` (the function drawn and the model kept, a missing function's words, the shares of the two
in one widget, still and looping, inside 512 KB), `testMyFunctionDrawsAndAModelWaitsUnderIt` in BuilderPatternTests, two
more in the Edit with AI model test, and `pattern-model-under-a-function` for both readers of the design file.
{% endraw %}

</div>
