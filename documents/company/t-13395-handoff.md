---
layout: "default"
title: "T-13395 handoff: follow a renamed Python file inside components too"
section: "documents"
description: "Pernille, 12-30, about 4:30 PM ET. The Python half is done. The app half is not: it has never been compiled, and Idris&#x27;s read found three things to fix first. Linked components are still switched off in the app\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-13395-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 70 · Wed Dec 30</span><span><code>ops/plans/T-13395-handoff.md</code></span></div><h1>T-13395 handoff: follow a renamed Python file inside components too</h1><div class="byline"><span>By Pernille, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Pernille, 12-30, about 4:30 PM ET. The Python half is done. The app half is not: it has never been compiled, and Idris's
read found three things to fix first. Linked components are still switched off in the app (`BuilderLinked.shipped`).

## On the branch (personal/a3)

- `c2a6d952da8`: `rename.follow_file` follows a renamed file into linked components and restamps the copies; a component
  too large to take a longer name is named and nothing is written.
- `379b0857858`: mends from Idris's first review. A person's own `components/*.py` renames again; a layer's saved changes
  to pieces no longer put linked copies behind; too large with those changes refuses the whole rename.
- `07555fac5ae`: a docstring rewrap in `rename.py` (no code change), the first copy of the patch, a board note, memory.

## Left: the app half

It is all in `ops/plans/T-13395-app-part.patch` (`git apply` it): `BuilderFollow.swift`, `BuilderRename.swift`,
`BuilderPythonCodeTests.swift` (four new tests) and the `documents/app/builder-canvas.md` text that goes with them.
It asks Python's "file" step when a component holds a Python layer. The committed docs page says the app does not yet.

Fix these three first. They are Idris's, from reading the Swift (not compiled).

1. A file's rename has no Undo. `followWithComponents` in `BuilderRename.swift` (line 536 with the patch applied) drops
   the write's record. The board line's Done-when asks for one Undo that puts every file back.
2. The Builder's Discard after a followed rename turned a linked copy "changed" in 4 of 121 tries Idris simulated in
   Python. He expects a write cut off after the components to do the same.
3. One component over 256 KB stops every design following, though the file is already renamed. Today the designs follow
   regardless. Check before renaming, or fall back to the designs alone.

Also open with the patch applied: two files that swap names, or a name one rename left and another took before the app
had followed either, leave a component on the old name, and its copies then read as changed. Closing it needs
`follow_file` to take all the names at once (a change to the "file" step's request).

## Run and not run

- Python, at `379b0857858`: `test_rename.py` 47 tests and `test_linked.py` 66 tests pass. The three tests added for the
  review fail on `c2a6d952da8`'s `rename.py`. `tools/host_keep.py touched`: 12 passed (before the docstring rewrap).
  Idris's probe: 8 of 8. His random check: 612 projects, 1224 file renames, no state, drawing or Undo difference, and
  1224 function renames answered as the code before T-13395 answers. Mine: 1833 file-rename and 1283 function-rename
  projects, none bad.
- Swift: **never compiled and never run.** `swiftc -parse` accepts the three files, which checks syntax only. Every
  Xcode request this afternoon ended with no place in the MacBook runner's queue (exit 75).
- Seeds 29, 53, 300021, 300095 and 500085 from T-11848 could not be rerun: its scripts and seed folders are gone. A new
  random check stood in. It found 29 bad projects in 481 on the tree before `a6730bb2022` (seeds 29 and 53's mend) and
  none after.

## When the app half is taken up

Run `xcodegen generate` in `pywidget/ios`, then one `tools/xc_run.sh T-13395 ... test` with each of
`BuilderPythonCodeTests`, `BuilderCodeFunctionTests`, `BuilderCodeFunctionRunTests`, `BuilderDraftTests` and the
`BuilderFollow{Row,Data,Lines,Panel,Picks,Range,Strip}Tests` as its own `-only-testing:PyWidgetTests/<Class>`.
{% endraw %}

</div>
