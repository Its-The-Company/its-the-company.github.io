---
layout: "default"
title: "T-4184 handoff (Idris, rewritten 2026-12-08 15:1x on personal/b2 from main aada7d101d)"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186, T-0866&#x27;s earlier slices and reviews) are in this file&#x27;s history: git log -p --\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff (Idris, rewritten 2026-12-08 15:1x on personal/b2 from main aada7d101d)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186,
T-0866's earlier slices and reviews) are in this file's history: `git log -p -- ops/plans/T-4184-handoff.md`.

## On this branch

95c0cbf327 T-0866 (partial): Pernille's L1-L3 on 9da25b5c6b. A clear that misses a widget's state.lock is tried again
only from the next boundary (`asBoundary` numbers each boundary; a rename's saves and a delete's send are one), test
`testAClearThatMissesTheLockIsTriedOncePerBoundary` with the seam `WidgetScriptSave.clearTried`; project-save.md row 5
says L2 (Builder and Gallery refusals live in no window) and L3 (a closed window drops its missed clears). Red
J-20261208-1425-land-chk-a5ab71-2-426d98, green J-20261208-1437-...-383927.

The unit-target run asked at the committed state (-only-testing:PyWidgetTests) was narrowed by the runner (T-7531) to
the 3 classes the commit touches: 148/0, J-20261208-1504-land-chk-a5ab71-2-460a3a. The whole target was not run; the
merge runs it.

check said MERGE POINT: yes at minute 101, right after this commit, so the session stopped there.

## Built and tested, not committed (left in the worktree, and as a patch)

Three steps are done in the working tree of personal/b2, uncommitted because the hand-in came first. The same diff is
saved at `/Volumes/SANDISK SSD/company-scratch/T-4184-idris/T-7758-7720-7685.patch` (git apply from the root).
Split them by step when committing: `stage.py` beside the patch stages the T-0866/T-7758 intermediate versions of the
mixed files (PyWidgetApp.swift and WidgetScriptSaveTests.swift hold T-7720 too; ScriptLibraryUpdates.swift and
shortcuts.md hold T-7685 too).

- T-7758: WidgetWriter's one-widget refresh tells ScriptLibraryUpdates when the drawn name changes (L1; the comment
  fixed); `ProjectScriptPickTests.testScriptsThatShareATitleKeepTheirOwnEntries` pins two same-title pairs with row 39's
  existing rule, no new words (L2); shortcuts.md says what search matches (L3), with the pair drawn in shortcuts.svg.
  `BridgeTests.testARunThatDrawsANewNameTellsTheScriptList` red J-20261208-1356-...-485489, green J-...-1437-...-383927.
- T-7720: `aiEditClosed` (also History's Go Back) drops every window's refusals of a file no longer on disk and clears
  their marks; `testAFileEditWithAIRemovesLosesItsRefusalsClock`, red J-...-1356-...-485489, green J-...-1437-...-383927;
  edit-with-ai.md has a section.
- T-7685: Duplicate and Go Back (adds or removes a top-level .py) call ScriptLibraryUpdates.changed(); tests in
  ScriptLibraryUpdatesTests (counted, the store's own `tell`). Duplicate red J-...-1447-...-08bc57, green
  J-...-1453-...-54056f; Go Back red J-...-1356-...-485489, green J-...-1437-...-383927. The dialog's words (her L2)
  were already pinned by T-7708. shortcuts.md has the line. The tests sit in ScriptLibraryUpdatesTests, not the
  AppIntentsTests/ProjectStoreTests the Done line names.
- Host suites 6726/0; UI ProjectsUITests + AddWidgetTests 11, 1 skipped, 0 failures (J-...-1453-...-54056f).

## Left

- T-0866 copy, waits on Maren (<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>): `st.main` (project-save.md s3, DRAFT; no project-page row yet).
- Not seen on the Simulator: a refused send's clock on a placed widget (needs a person, a phone or the MacBook runner).

## Next

Commit the three steps above (one each, in the order T-7758, T-7720, T-7685, with Plain/Evidence/ws), run check, then
Pernille's review of the branch (not by me) and the merge with --task.
{% endraw %}

</div>
