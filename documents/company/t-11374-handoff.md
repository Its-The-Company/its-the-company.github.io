---
layout: "default"
title: "T-11374 handoff: drawing 3D models in the Pattern layer"
section: "documents"
description: "Tests: host swift test of the two Pattern files with PatternFigureTests and PatternMeshTests, 17/0 (a scratch package, /Volumes/SANDISK SSD/company-scratch/T-11374-idris/host). Two deliberate breaks (culling by the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11374-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-11374-handoff.md</code></span></div><h1>T-11374 handoff: drawing 3D models in the Pattern layer</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Board line T-11374 (P1, from T-10414; Investor ask an Investor #503 c7861358163; design
pywidget/docs/design/pattern-3d-model.md). Idris, session of 2026-12-21 4 PM to 6 PM ET, <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b2, branch personal/b2.
This was a partial slice: the line stays open.

## Done this session (commit a5229e7eb2)

- **Part 2, flat-shaded faces (the geometry).** `PatternMesh.shaded(_:tip:phase:)` and its entry point
  `PatternFigure.modelFaces(_:tip:phase:)` give each face the viewer sees as its outline (move, lines, close) and a
  shade from `PatternMesh.ambient` (0.3) to 1. Faces are ordered back to front by the mean depth of their corners (a tie
  in the mesh's order). A face is skipped when its Newell normal points away from the eye at z = -1/0.18 (the
  foreshortening's own eye, not the normal's z) or when it has no normal. The shade is ambient plus Lambert against a
  fixed light (`PatternMesh.light`). `PatternFigure.projected` now calls `rotated` then `foreshortened`, the same
  arithmetic in the same order; the solid() golden check still passes.
- **Review Low 1 (Pernille).** `PatternMesh.inBall` divides every coordinate by the largest one's size before
  centring and the norm, so 1e200, 1.7e308 and 1e-200 scale as 1 does. `normalized()`, `figure()` and `shaded()` all
  use it. A coordinate that is not finite (only a mesh made in code) counts as 0, so no drawn point is NaN or outside 0
  to 1.
- **Review Low 2 (Pernille).** `PatternMesh.imported(_:fileName:most:)` has no default budget; callers pass
  `PatternMesh.budget(frames:)`. Only the tests called it.
- Tests in `PatternMeshTests` (4 new, 1 changed): order, culling (including a wall the eye sees though its normal has
  no z), shade, a turning cube, huge and tiny coordinates, and the explicit budget.
- The design doc's Drawing, budget and Tests sections say all of this.

Tests: host `swift test` of the two Pattern files with PatternFigureTests and PatternMeshTests, 17/0 (a scratch
package, /Volumes/SANDISK SSD/company-scratch/T-11374-idris/host). Two deliberate breaks (culling by the normal's z
alone; no pre-scale) turned 3 of the new tests red, 132 failures. Xcode build-for-testing of the changed tree (app,
extensions, PyWidgetTests): exit 0, ops/runs/xcodebuild-20261221-172045.log.
**The Simulator runs have not run.** Three asks (4:19 PM narrowed to PatternFigureTests and PatternMeshTests; 4:40 PM and
5:00 PM the whole PyWidgetTests target with XC_WHOLE_TARGET=1) were each sent by the load gate from `--here` to the
MacBook pre-merge queue and left it at its 1200 s bound with no place and no job ID (exit 75). They wait on a test slot;
the merge runs the whole target.

## Left (not in this slice)

1. **Part 1, Builder rows and the model kind**: `pywidget/python/pywidget_builder/blocks/pattern.py`,
   `pywidget/python/pywidget_ui/_pattern.py` (Model, Draw, Up rows; the kind carried to the renderer).
2. **The renderer for faces**: `PatternFrame` fills each `Shaded` face with the layer's ink at its shade, once the
   model kind reaches `PatternDrawn`. Nothing draws `modelFaces` in the app yet.
3. **Part 3, import and the ReadError message UI.** The import calls `imported(_:fileName:most:)` with
   `budget(frames:)` for the layer's frames.
4. **Part 4, `documents/app/builder-blocks.md`** Model rows.
5. **Part 5, `.glb`**, only if a small self-written reader fits.
6. **Review Low 3**, Release import speed.

## Findings

- **The faces budget is not the edges budget.** A face costs its corners plus a close (n + 1 elements); `fitted`
  counts edges (2 per edge). A closed triangle mesh has E = 1.5 F, so faces cost 4F against edges' 3F: a mesh fitted for
  edges can be a third over the budget when drawn as faces. The Draw row's work should fit by the drawn measure.
- **The tip shows the underside.** `solid()`'s tip turns the top away, so the viewer looks from a little below. Edges
  never showed this; faces do. The light's place and the tip's direction want a design review (Maren) with the
  renderer.
- **The Core package fails to build on the host at HEAD** (`swift build` in pywidget/ios/Core: LaneGuard.swift cannot
  find `WidgetPythonLimits` and `LaneEntry`; the files they live in are not linked into Core/Sources). The Xcode
  PyWidgetTests target builds (build-for-testing exit 0 at 8c402116ff, log ops/runs/xcodebuild-20261221-160623.log).
  Not fixed here; the host check above used a scratch package of the two Pattern files.
- **A model is drawn as its mirror image** (from T-10414, not changed here). The projection is x right, y up, z away
  from the viewer, a left-handed view, and .obj and .stl corners are right-handed, so an asymmetric model shows
  flipped (lettering would read backwards). Culling and depth order are right in 3D; only the picture is mirrored.
  The fix belongs in the model path (negate z, or x, on reading or before turning, and reverse each face's order so
  the faces stay outward), not in `projected`, which solid()'s golden check holds. It matters for the Faces
  renderer's review.
- In this lane, a Simulator `test` run through the route only queues a lane-outbox job that runs after landing
  (ops/lane-outbox/b2-1797886972915111000-88560.json, PatternMeshTests at HEAD); with `--here` the load gate sent the
  asks to the MacBook pre-merge queue instead (above).
{% endraw %}

</div>
