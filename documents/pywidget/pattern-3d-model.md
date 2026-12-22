---
layout: "default"
title: "Pattern: draw a 3D model (T-10414)"
section: "documents"
description: "The Pattern layer&#x27;s solid kind turns one of the five regular solids and draws its corners&#x27; edges as lines (PatternFigure.solid()). A model generalises it: a 3D file the person adds to the project is read once, at\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/pattern-3d-model.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 61 · Mon Dec 21</span><span><code>pywidget/docs/design/pattern-3d-model.md</code></span></div><h1>Pattern: draw a 3D model (T-10414)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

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
draws the result as edges. Later, the same mesh can also be drawn as flat-shaded faces.

## Where it sits after T-10128

T-10128 made Pattern an everyday layer in the Add menu's Content group, and the Patterns premade's figures are
Components that each add one ordinary Pattern layer. A model is a **figure source** of that same layer, not a new
block:

- Swift: `PatternMesh` (`pywidget/ios/Shared/Animation/PatternMesh.swift`, Foundation only, so the Core package's
  `swift test` covers it and the widget extension compiles it) holds the readers, the simplifier and the figure.
  `PatternFigure.model(_:tip:phase:)` is the one entry point in `PatternFigure.swift`. `solid()` and the model share
  one projection function, `PatternFigure.projected`, so both turn, tip and foreshorten a corner the same way.
- The model is not in `PatternFigure.kinds`. That table must match Python's `_pattern.KINDS` (the golden check in
  PatternFigureTests). The Builder side adds the kind when it carries the model to the renderer (below).

## File formats

All of these readers are written by us from the public file formats. No code is taken from any other project.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: File formats, scrolls sideways" style="--tw:816px" markdown="1">

| Format | Read | Notes |
|---|---|---|
| `.obj` (Wavefront, text) | now | `v x y z [w]` corners; `f` faces of 3 or more corners, written as `i`, `i/t`, `i//n` or `i/t/n`. Indices start at 1, and a negative index counts back from the last corner. Other lines (`vt`, `vn`, `g`, `o`, `s`, `usemtl`, `mtllib`, `l`, comments) are skipped. Taken as Y up. |
| `.stl` ASCII | now | `solid` ... `facet normal` / `outer loop` / `vertex x y z` x3 / `endloop` / `endfacet` ... `endsolid`. Taken as Z up and turned to Y up. |
| `.stl` binary | now | An 80-byte header, a little-endian UInt32 triangle count, then 50 bytes per triangle (a normal, three corners as Float32, 2 attribute bytes). A file whose size is exactly 84 + 50 x count is binary, even if its header starts with "solid". |
| `.glb` (glTF binary) | later, if a small self-written reader fits | Needs the JSON chunk, buffer views, accessors and index types. This is only worth adding if it stays a few hundred lines with the same no-trap rules. The app says nothing about `.glb` until then. |

</div>


STL corners are welded by their exact coordinates, so that triangles share corners and their edges are drawn once.

**A bad file is a plain error, never a crash.** Each reader throws `PatternMesh.ReadError`, a typed error with a
message a person can read. The cases are an empty file; a file that is neither `.obj` nor `.stl`; a line that can't be
read (with its line number); a face that names a corner the file doesn't have; a number that isn't finite; a binary
STL shorter than its own count; an ASCII STL that ends inside a triangle; a model with no faces; and a file over
64 MB. No read uses a force unwrap or an index taken from the file without a range check. Binary numbers are put
together byte by byte, because half of a binary STL's records are not 4-byte aligned.

## The drawing budget and simplifying at import

Each edge is drawn as a move and a line, so it is 2 path elements (`PatternMesh.elements`). The budgets are those of
`_pattern.py`:

- One figure is at most `PatternFigure.stillMost` (1200) commands, which is 600 edges.
- A drawn loop's frames together are at most `PatternFigure.drawnMost` (30000) path elements (`PATTERN_DRAWN_MOST`),
  so a loop of `f` frames gives each frame `drawnMost / f`.

`PatternMesh.budget(frames:)` is the smaller of the two. A loop of 30 frames gets 1000 elements, or 500 edges.
`PatternMesh.imported(_:fileName:most:)` has no default budget (T-11374, review Low 2): the caller passes
`budget(frames:)` for the loop it draws, so an import can never keep a figure over `stillMost`, which the renderer
refuses.

`PatternMesh.fitted(_:most:)` simplifies a model whose edges are over the budget. It uses **vertex clustering**: the
model is centred and scaled into the unit ball, and a grid of g x g x g cells is laid over it. Every corner moves to
the mean of the corners in its cell. A face that loses a corner to a repeat drops that repeat, and a face left with
fewer than 3 corners is dropped. Edges are taken from the faces again, as (smaller, larger) index pairs with no
duplicates. A binary search over g finds the finest grid that fits. g = 1 leaves at most one point, so the search
always ends, and the result is checked against the budget before it is returned. A model already inside the budget is
not changed. This runs once at import, never per frame, and the file saved in the project is the simplified mesh.

## Drawing

- **Edges (now):** each corner is centred, scaled to radius 1, turned about the upright by `360 x phase + 20` degrees
  and tipped toward the viewer by `tip` degrees (the Pattern's `b`, 1 to 90, default 24). It is then foreshortened by
  `1 / (1 + 0.18 z)` and placed at `0.5 +/- 0.4 x`. These are `solid()`'s numbers. A regular solid turns 90 or 180
  degrees per loop because it looks the same after that; a model has no such symmetry, so it turns a full turn per
  loop, and phase 0 and phase 1 are the same frame. Every point lands between 0.012 and 0.988.
- **Flat-shaded faces (T-11374, the geometry; the renderer and the Draw row are still to come):**
  `PatternMesh.shaded` (`PatternFigure.modelFaces`) gives each face it draws as its outline (a move, a line to each
  further corner, a close) and a shade from `ambient` (0.3) to 1. The corners are scaled and turned as for the edges
  (`PatternFigure.rotated`, the first half of `projected`, which now calls it). A face's normal is Newell's, from its
  corners in the file's order (counter-clockwise seen from outside, as .obj and .stl write them), so a quad that is not
  quite flat still has one. A face is turned away, and skipped, when its normal points away from the eye at
  z = -1/0.18, where the foreshortening looks from. This is the eye's own view, not the normal's z, so a side face the
  foreshortening shows is drawn. A face whose corners lie in a line has no normal and is skipped. The rest are drawn
  back to front by the mean depth of their corners, a tie in the mesh's order. The shade is
  `ambient + (1 - ambient) x max(0, normal . light)`, with a fixed light mostly from the viewer's side, a little to the
  left and above. The renderer is to fill each face with the layer's ink at that shade. A face costs its corners plus
  a close, so a faces budget counts faces in place of edges; `fitted` still counts edges (left for the Draw row).
- **Scale (T-11374, review Low 1):** every coordinate is divided by the largest one's size before centring and the
  norm (`PatternMesh.inBall`), so a finite coordinate of any size (1e200, 1.7e308, 1e-200) scales as 1 does, and a
  coordinate that is not finite (only a mesh made in code can hold one) counts as 0. No drawn point is NaN or outside
  0 to 1.
- **The tip shows the underside:** `solid()`'s tip turns the top away from the viewer, so the viewer looks from a
  little below. Edges never showed which side was near; faces do. The light's place and whether the model tips the
  other way are for the design review of the Faces drawing.
- **Still or looping:** as every Pattern. A still model is drawn at `phase` (or at the phase from data); a loop draws
  `frames` figures over `seconds`, and Always On and Reduce Motion show frame 0.

## Builder rows (to come, Pernille and Idris)

In the Pattern block (`pywidget/python/pywidget_builder/blocks/pattern.py`), with `ui.Pattern` in
`pywidget/python/pywidget_ui`:

- **Model**: a file picker for `.obj` or `.stl`. It is shown when the kind is `model`. Import reads, simplifies and
  saves the mesh in the project, and a bad file shows the reader's message under the row.
- **Draw**: Edges or Faces (Faces once flat shading lands).
- **Up**: Y or Z, for a model drawn lying on its side.
- **Tip**: the existing `b` row, as for `solid`.
- **Motion, frames, seconds, ink, line width, ground**: the Pattern block's existing rows.

The docs page `documents/app/builder-blocks.md` gets the Model rows when they ship.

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

**Runs so far (12-21):** PatternFigureTests and PatternMeshTests, 13/0, on the iPhone 17e Simulator (MacBook job
J-20261221-1105-land-chk-a5ab71-5-57c793 at f55bcfad, 400.2 s; the in-work check runs only the two classes that
changed). The same 13, 0 failures, in a host `swift test` of the two Pattern files alone. The whole PyWidgetTests
target has not run yet; the merge runs it.

**T-11374 (12-21, evening):** host `swift test` of the two Pattern files with PatternFigureTests and PatternMeshTests,
17 tests, 0 failures (a scratch package, because the Core package does not build on the host at 8c402116ff: see
ops/plans/T-11374-handoff.md). Two deliberate breaks, culling by the normal's z alone and no pre-scale, each turned
tests red. The Simulator runs of PatternMeshTests and of the whole PyWidgetTests target got no test slot in three
asks (the MacBook pre-merge queue's 1200 s bound each time); they wait on a test slot and the merge.
{% endraw %}

</div>
