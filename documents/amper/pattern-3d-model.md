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
- **The view holds a mesh as one JSON string** (T-11788), which `ui.Pattern.model` reads as it reads a dict. As a dict
  written in Python, each number was an object of its own while the view was compiled: loading the view of ten models of
  6.5 KB peaked at 9.15 MB of memory, and as strings at 0.33 MB (Mac mini, Python's tracemalloc; not the review's 17 MB,
  which was not reproduced).
- **Many models in one widget.** Every copy in every size shares 272 KB of the tree (`pattern.PATTERN_TREE_MOST`).
  Checked at four sizes: ten models of 6.5 KB (300 faces) are drawn, or four of the largest, about 15 KB. One more and
  each of them draws the faint cube instead, since an equal share is then too small for any; the tree is still accepted.
  Small ones among large ones are still drawn.
- **A cube says why** (T-11788). `pattern.model_words` names the limit, what the models need and what to take away, and
  the compiler gives it as a warning on each model that is a cube. The Model row shows it: "There's no room for this 3D
  model, so it shows as a cube. The widget has room for 272 KB of 3D models; its models need 302 KB, counting each of its
  4 sizes. Delete 1 of the 5 models that show as a cube, remove 1 of its 4 sizes, or choose files with fewer faces." The
  sizes are all the widget's, those where the layer is hidden too, as the tree holds each. The number to delete is counted
  from the smallest cube up, so any that many are enough; when that is every cube, the words say "delete some of its other
  3D models" if others are drawn and this one would be drawn without them, and nothing about deleting otherwise: other
  patterns can hold the whole room, and then no model's going is enough. A model in a List's rows, a Board's cells or an
  Animation's frames is told how many times it is drawn. The app's compile step drops the compiler's warnings
  (`BuilderCompile.decode`), so `BuilderPatternModel.leftOut` looks for the cube in the saved view and, only when it is
  there, compiles the design once more for the words. VoiceOver says them when they appear.
- **How many the design file holds.** The design file's own 256 KB holds about 16 of the largest. Past that the save is refused in the reader's words ("This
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


**Text or binary (T-11374 review, 12-22).** A text `.stl` starts with "solid", in capitals or not (T-11788: `SOLID` was
read as binary, with 170,926,129 triangles), and its first 1,024 bytes hold no control
character but tabs and line ends. A byte past ASCII is text, so a solid can be named in any language and encoding, and a
UTF-8 mark at the start of either format is skipped. A binary file is not taken for text: the last byte of its count is
0 for any count 64 MB has room for.

STL corners are welded by their exact coordinates, so that triangles share corners and their edges are drawn once.

**A bad file is a plain error, never a crash.** Each reader throws `PatternMesh.ReadError`, a typed error with a
message a person can read. The cases are an empty file; a file that is neither `.obj` nor `.stl`; a line that can't be
read (with its line number; T-11788: a line of more than 1 MB before any `#` is one, refused before it is split); a face
that names a corner the file doesn't have; a number that isn't finite; a binary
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
the Builder's import asks, so the Style row can change without the file. A mesh is fitted to the frames the block has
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

**Memory (T-11788).** The review measured 1.17 GB at the peak for a 65 MB binary `.stl` of random triangles, where no
corner is shared: the welding table and a list for every face held most of it. While a file is read, its faces are now two
flat lists of 32-bit numbers (`PatternMesh.Packed`), corners are welded in a table of the same numbers (`Weld`), the
corners are scaled where they lie, a text file is walked line by line and never split, and the picked file is mapped and
not copied twice. Peak memory of one import, a `swiftc -O` build of the reader alone on a busy Mac mini:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The drawing budget and simplifying at import, scrolls sideways" style="--tw:725px" markdown="1">

| File | Before | After |
|---|---|---|
| 64 MB binary `.stl`, random triangles | 1,157 MB, 19.3 s | 322 MB, 8.3 s |
| 64 MB `.obj`, all faces | 2,390 MB | 340 MB |
| 64 MB binary `.stl`, a ball of 1.34 million triangles | 428 MB | 183 MB |
| 8 MB `.obj` of blank lines | 677 MB | 18 MB |
| 64 MB `.obj` of blank lines | not tried | 136 MB |
| 64 MB `.obj`, corners alone (Pernille's review of fec2e44b03) | not tried | 606 MB, 10.9 s |
| 64 MB `.obj`, one line of it a face (the same) | 3,091 MB, 462 s at fec2e44b03 | 136 MB, 0.2 s: refused |

</div>


So 606 MB is the most measured, not the 322 MB of separate triangles. A line is split into its words, 32 bytes and more
for each, so the readers take none of more than 1 MB (`PatternMesh.longestLine`), measured before any `#`: it is a line
that can't be read. A face of 100,000 corners still fits.

The random file is 255 MB when it lies on the start-up disk, where it is mapped; on the external disk it is copied. The
old and the new reader gave the same result for nine files at five budgets, drawn three ways. A phone has not been
measured.

## Drawing

- **Edges:** each corner is centred, scaled to radius 1, turned about the upright by `360 x phase + 20` degrees
  and tipped by `tip` degrees (the Pattern's `b`, 1 to 90, default 24). It is then foreshortened by
  `1 / (1 + 0.18 z)` and placed at `0.5 +/- 0.4 x`. These are `solid()`'s numbers, but for the tip's sign (T-11788, below). A regular solid turns 90 or 180
  degrees per loop because it looks the same after that; a model has no such symmetry, so it turns a full turn per
  loop, and phase 0 and phase 1 are the same frame. Every point lands between 0.012 and 0.988.
- **Flat-shaded faces (T-11374):**
  `PatternMesh.shaded` (`PatternFigure.modelFaces`) gives each face it draws as its outline (a move, a line to each
  further corner, a close) and how lit it is, from 0 to 1. The corners are scaled and turned as for the edges
  (`PatternFigure.rotated`, the first half of `projected`, which now calls it). A face's normal is Newell's, from its
  corners in the file's order (counter-clockwise seen from outside, as .obj and .stl write them), so a quad that is not
  quite flat still has one. A face is turned away, and skipped unless it is an open part's, when its normal points away from the eye at
  z = -1/0.18, where the foreshortening looks from. This is the eye's own view, not the normal's z, so a side face the
  foreshortening shows is drawn. A face whose corners lie in a line has no normal and is skipped. The rest are drawn
  back to front by the mean depth of their corners, a tie in the mesh's order.
- **The light (T-11788, Maren):** fixed, from above, a little left and on the viewer's side: toward it is
  (-0.45, 0.8, -0.4) made a unit vector, x right, y up, z away from the viewer. With `c` the face's normal . the light,
  not cut at 0, `lit = ((1 + c) / 2) ^ 1.5`.
- **Which face is the palest (T-11788, Maren; `PatternMesh.LitFace`).** A face is drawn as a strength of the ink. Where
  the lit face is the palest the strength is `0.47 + 0.53 x (1 - lit)`; where it is the most solid, `0.37 + 0.63 x lit`.
  At the lowest of each, Paper's text ink has 3:1 against its card (3.04 light, 3.18 dark) but its accent, a new widget's
  ink, only 2.26 and 1.97: accepted, as a higher floor flattens the shading, though a flat sheet facing its palest way has
  no stronger face beside it. The renderer isn't told what is behind the model,
  so the ink says which (`ModelFigureView`), by the first rule that matches: a tinted, clear or Lock Screen widget, the
  most solid; an ink of luminance over 0.7 (white, cream), the most solid; under 0.05 (black, navy), the palest; anything
  else, or no ink of its own, the palest in light mode and the most solid in dark. Luminance is WCAG's, of the ink as the
  appearance resolves it, its opacity ignored; a gradient's is the mean of its stops'. A still and a loop use the same
  rule, and a loop's ground is not read, or the two would differ. **Known miss, accepted for 1.0:** a mid-tone ink on a card
  that goes against the mode, such as blue on navy in light mode, is shaded the wrong way round. It is still readable.
- **A sheet shows its back (T-11788, Maren; `PatternMesh.openFaces`).** Corners at the same place count as one. A face's
  side from a to b is open when no face has the side from b to a, faces joined by a side are one part, and a part with an
  open side is an open part. In one, a face turned away is drawn too, its normal reversed before it is lit; in a closed
  part it is skipped. The sort by depth stays. The open parts are worked out once for a model (`ModelFigure.open`), not for
  each frame. "No other face shares it" would not do: two halves of a card listed in opposite orders share a side.
- **How the renderer fills them (`ModelFaces` in `PatternFrame.swift`):** the faces make a mask, and the layer's one
  ink (a colour, a gradient or data's) shows through it. Each face first clears its place in the mask, then fills it at
  its strength, so a near face covers what is behind it instead of adding to it. Every side of a face is moved out by 0.4
  points, and the strength is added to the cleared place (`plusLighter`), so no hairline shows between two faces that
  share a side. On the ball, ring and flag thin seams can still be seen; one fill with `copy` removes nearly all of them on
  the Mac, and Maren recommends it only once it is seen to look the same on a Simulator, so it is not built.
- **Scale (T-11374, review Low 1):** every coordinate is divided by the largest one's size before centring and the
  norm (`PatternMesh.inBall`), so a finite coordinate of any size (1e200, 1.7e308, 1e-200) scales as 1 does, and a
  coordinate that is not finite (only a mesh made in code can hold one) counts as 0. No drawn point is NaN or outside
  0 to 1.
- **A model is seen from above (T-11788, Maren).** `solid()`'s tip turns the top away from the viewer, and a model was
  drawn with it until T-11788. `PatternMesh.view` now negates the tip, after it is held to 1 to 90, for Edges and Faces
  alike, so changing Style never flips the model. 24 degrees for every model, as before: at 12 a box's top is a sliver and
  a ring's hole closes, at 40 a house is mostly roof. The regular solids are drawn as they were. A model already in a saved
  design turns to be seen from above, which is intended.
- **A loop where the system strips colours (T-11788; `LoopInkAlone` in `PatternFrame.swift`).** A tinted or clear Home
  Screen and the Lock Screen keep how solid a picture is, not its colours. A loop's frames are opaque, as each covers the
  one before it, so there the ground and the ink were one solid block. A frame there is now white ink on black with no
  ground of its own, and the whole stack is a mask that lets white through as strongly as it is light. So a loop there looks like its
  still, a model or any other Pattern. The other drawn loops (rings, bars) are not changed: T-12270.
- **A radial gradient in a loop (T-11788).** Its radii are in units of the smaller side of the figure's own box, measured
  inside the box (`PatternFrame.measured`), as a still's are. It used to have no radius, so the figure was one colour. The
  ground is measured over the whole frame.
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
Tilt; the mesh, the file's name, Style and Upright axis are not touched. In a widget that holds both a model and a function layer,
the mesh takes its own bytes of `PATTERN_TREE_MOST` first and the function's points share what is left (`own_share`).
Since T-11788 that is so for every figure and Shape beside a model (`model_share`, `_level`): a mesh can't be drawn with
fewer bytes and they can. The models are left all but what the others need at their smallest (`figure_least`; 100 points
for a Shape's list or a function, `SHARE_LEAST_POINTS`), and never less than the equal share they had. A 6 KB model beside
a 4 x 4 Board of Patterns was a cube in a widget of 57 KB, and is drawn. When both loop they halve `PATTERN_DRAWN_MOST` (`drawn_share`). The two names that met are kept apart: `PATTERN_DRAWS` is
the setting `draws` (figure, function), `PATTERN_MODEL_DRAWS` the setting `draw` (edges, faces).

- **Model**: the system's document picker for one `.obj` or `.stl`, handing over a copy that is deleted once read.
  `BuilderPatternModel.take` reads and simplifies it off the main actor and sets `model`, `model_name` and `up` as one
  edit, so one Undo takes it back. A bad file changes nothing and the reader's message is shown under the row.
- `model` is a setting of a new type, `mesh`, held in the design file itself, as a Shape's own points are; there is no
  second file to lose, copy or sync. `design.is_mesh` and `BuilderDesignReader.isMesh` take the same values.
- **Edit with AI never changes a mesh.** Its rules say so, and `AIEditBuilder.modelProblem` refuses a design whose model
  is not, number for number, one of the person's, or whose Pattern still of the kind model has none left. Such a
  Pattern may be restyled, moved, copied, made another kind or deleted (review, 12-22). The person's are those the
  earlier design held and, since T-11788, those of the project's other designs as saved and of every design as it was
  before this request changed it. So a model may be copied into another output's design, or moved there, whether it is
  deleted from the first before or after, and one just deleted may be put back. A Pattern's model may also give way to
  another of those: a person may ask for that swap, each mesh is still one they chose, and Undo brings the old one back.
- **Style** (`draw`) Edges or Faces, and **Upright axis** (`up`) Y or Z. Only the words changed in T-11788, from Draw
  and Up; the settings and the rows' identifiers did not.
- **Tilt** is the `b` row, as for `solid`. Motion, frames, seconds, ink, line width and ground are the block's own rows.
  One colour, `stroke`, is both drawings' ink; the width row is hidden for Faces.
- The mesh counts in the widget's shared tree budget for every copy of the layer, still or looping. A copy past its
  share, or a layer with no model yet, draws a faint `cube.transparent`; the first says why under its Model row.

## Maren's decisions (T-11787, in T-11788, 12-23)

All five are built. She decided from drawings made on the Mac with the app's own code (`PatternMesh`, `PatternFigure` and
a copy of `ModelFaces`), tinted drawn as white on a flat green. **Owed: one look on a Simulator, in light, dark and
tinted.** How 1 to 3 work is under "Drawing" above.

1. **The light.** On a light widget the lit face is now the palest and the face turned away has the full ink; it was the
   other way round, so in a dark ink the lit face was the darkest. On a dark widget, and in tinted, clear and Lock Screen
   widgets, the lit face has the full ink, as before. The light moved up, because the old one gave a box seen from above
   two sides of the same shade.
2. **The tip.** 24 degrees for every model, now seen from above. The range, the Tilt row and the saved number stay.
3. **A sheet shows its back.** A flat card was empty at 20 of 40 places in its turn, and is at none now.
4. **The words,** no longer drafts:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Maren&#x27;s decisions (T-11787, in T-11788, 12-23), scrolls sideways" style="--tw:640px" markdown="1">

   | Where | Words |
   |---|---|
   | Row | Model |
   | Button, no file yet; a file chosen | Choose a File…; Change the Model |
   | Under the row | An .obj or .stl file. A detailed model is simplified to fit a widget. |
   | Row, was Up | Upright axis: Y, Z ("Up" alone reads as a direction to move) |
   | Under the row, no room | There's no room for this 3D model, so it shows as a cube. The widget has room for 272 KB of 3D models; its models need 302 KB, counting each of its 4 sizes. Delete 1 of the 5 models that show as a cube, remove 1 of its 4 sizes, or choose files with fewer faces. |
   | The same, when the compiler's words don't come | There's no room for this 3D model, so it shows as a cube. Delete a 3D model, remove a size, or choose a file with fewer faces. |
   | No faces | This file has no faces to draw. Export the model as a mesh and try again. |
   | A line that can't be read | Line 4 of the model file can't be read. Export the model again. |
   | A missing corner | Line 4 of the model file uses a corner that isn't in the file. Export the model again. |
   | A number that can't be used, an infinite one too | The model file has a number that can't be used (line 4). Export the model again. |
   | Too detailed | This model has too many separate faces to simplify for a widget. Export it with fewer faces, or give the loop fewer frames, and try again. |

</div>


   The other file messages stay as they were. "Delete 1 of the 6 models" used to be counted from the largest model, and in
   230 of 249 random designs deleting that many of the smallest was not enough (Maren's count).
5. **Draws and Style.** **Draws** (A figure, My function) stays, and the model's Draw (Edges, Faces) became **Style**, the
   word Gauge has for how it is drawn. "Shown As" is taken: in Gauge it means the number's format.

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
  the light is lit 1, one facing the viewer `((1 - light.z) / 2) ^ 1.5`, one seen but turned from the light less than
  one tipped away and still over 0, and one tipped toward the light more than one tipped away. A cube turned through 20 phases draws 1
  to 3 faces, never a face and its opposite, never a face and its reverse, always back to front, each a quad with a
  close; its front face's shade changes as it turns.
- Bad files (empty, truncated binary, ASCII ending inside a triangle, an index out of range, NaN, no faces, an unknown
  extension) each give their `ReadError` and never a crash.
- `solid()` is unchanged: the existing golden check in PatternFigureTests still passes.
- A model fitted by each measure stays inside it, a model reads the right way round and is not its mirror image, and
  `clusterFits` agrees with the mesh it stands for on 11 grids of three meshes (T-11374).
- T-11788: Maren's six strengths for a cube's three sides and the rule that says which face is the palest; a model seen
  from above at every tilt; the open parts of a cube, a cube of loose faces, a card, a card in two halves listed in
  opposite orders and a cube over a sheet, and a card drawn at all 40 places of its turn; her words; one endless line.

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

**T-11788 (12-23):** MacBook job J-20261223-0107-land-chk-a5ab71-1-1861d5, iPhone 17e Simulator: PatternMeshTests,
PatternModelTests, BuilderPatternTests, BuilderPatternModelTests and AIEditBuilderTests, 64 tests, 0 failures. Among them
`testModelsPastTheWidgetsRoomSayWhy` adds models to a real new widget until the cube appears, reads the words, deletes one
and finds the rest drawn; `testAModelIsCopiedIntoAnotherOutputsDesign` copies one through an Edit with AI session. Host:
`Room` in `test_pattern_model_block.py` holds the limit's words and the order of the shares.

**T-11788 (12-23, with Maren's decisions and Pernille's findings):** the same five classes and PatternFigureTests on an
iPhone 18 Pro Simulator (iOS 27.2), MacBook job J-20261223-0405-land-chk-a5ab71-2-125c9c: 80 tests, 79 passed. (Its log
says 81 executed and 2 failures: the test that failed was tried a second time, and failed again.) The one
failure was `testAPlacedModelDrawsStillThenLoops`, which asked for two faces of the wedge at phase 0.2; from above it
shows one face alone for 18 of its 360 degrees, its slope around 72 and its back wall around 250. The faces drawn fill the outline of the wedge's corners at
each of 360 degrees (checked in a scratch test), so the drawing was right and the test now asks at phase 0.
BuilderPatternModelTests ran again with that one change: 6 tests, 0 failures (job
J-20261223-0425-land-chk-a5ab71-1-37bd3e). `testAModelDeletedFirstCanBePutBackOrMoved` was run first on fec2e44b03's
code, where it fails (job J-20261223-0304-land-chk-a5ab71-1-36fde4): the model it puts back was refused as not the
person's own.

**T-11788 (12-23, after Pernille's last reading):** a loop read its mesh, and worked out its open parts, again for every
frame. `TreeAnimationContent` now reads the pattern once and hands it to the frames, in all four forms an Animation has
(loop, one-shot, flipbook, a Page's flipbook). `testALoopReadsItsModelOnceForAllItsFrames` counts the reads. It ran in
the job below. Host: 12 touched test files passed, among them
`test_deleting_other_models_is_said_only_when_it_can_be_enough`.

**T-11788 (12-23, on newer main, with the loop's ink alone and its radial gradient):** MacBook job
J-20261223-0925-land-chk-a5ab71-5-31cafe, 11 classes (it was asked for the whole target): 187 executed, one test failing.
PatternModelTests' new `testARadialInkIsTheSameInALoopAsInAStill`, `testALoopReadsItsModelOnceForAllItsFrames` and the light's
test, which now measures a loop in a tinted widget and on the Lock Screen too, passed. The new
`testAStrippedLoopIsItsInkAloneInEveryKind` passed for both models and failed for the lissajous, rose and solid: with no
ink named they drew in the system's black, lost on the frame's black. They are white there now; the runs
below have it. The first form of the ink alone,
`luminanceToAlpha` by itself, gave the right strength in black, seen in a small program on the Mac: on the Lock Screen,
which goes by brightness, that would not show. As a mask over white it gives white at the right strength (0.2 to 1, six
steps, to 1 in 255). Host: the block's 31 tests, premade_builder's 218 (3 skipped) and eight other files, 0 failures. One
of the 31 was red on newer main and was changed: sizes drawn alike are now written once, so its board differs by size.
For the same reason the Builder's room for models is stricter than the tree needs in a widget whose sizes draw alike:
T-12356.

**T-11788 (12-23, the whole target):** PyWidgetTests at 63b1a38e10, MacBook job
J-20261223-1122-land-chk-a5ab71-3-046035: 5,737 executed, 5 skipped, 0 failures. Then on newer main, with T-10081's tests
beside these, PatternModelTests and BuilderPatternModelTests: 22 passed (job J-20261223-1303-land-chk-a5ab71-1-0707fa). Host,
on the same code: the block's 31 tests, premade_builder's 218 (3 skipped), test_pattern's 12 and
test_pattern_model's 16, 0 failures.

Still owed: a look on a Simulator, in light, dark and tinted, at a model drawn as faces and as edges, still and looping,
and at the panel's words; nobody has looked at them on a screen. Look at a tinted loop first.
{% endraw %}

</div>
