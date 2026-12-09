---
layout: "default"
title: "T-4184 handoff (Idris, rewritten 2026-12-09 03:3x on personal/b2 from main 15a856a64c)"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186, T-0866&#x27;s earlier slices and reviews) are in this file&#x27;s history: git log -p --\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff (Idris, rewritten 2026-12-09 03:3x on personal/b2 from main 15a856a64c)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186,
T-0866's earlier slices and reviews) are in this file's history: `git log -p -- ops/plans/T-4184-handoff.md`.

## On this branch

Operator 03:4x: the branch was settled onto main b7e2bd35c0 (`lane_settle.py`). Main already held <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> b's T-0866
commit as 746816a6e6, the same diff, so 25610e8613 dropped out. The hashes below are from before the settle: a1cc6d37b3
is now b9aa0c8b3e, 8373f62036 is 7db1a015b8, and 5654b1c76a is d59a0cae0e. The patches below were checked at
5654b1c76a's tree; main has since added T-7829's 657402bc9b in PyWidgetApp.swift, so check that they still apply.

- 25610e8613, a1cc6d37b3, 8373f62036: lane b's 9c972da6b3 (T-0866, Pernille's L1 on 4ee29286b7: `saveEveryWindow`),
  535a67ff86 (its handoff) and 4f9b480e97 (Pernille's task name for review line T-7830), cherry-picked from
  <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/b/20261208-234240-20262. Its review record f4a3935328 was not brought: the review is redone on this branch.
- 5654b1c76a: the red that parked lane b. `LaunchWarmupsTests/testTheAppsGateStartedTheWarmupsOnThisNormalLaunch`
  asserted the host's applicationState is .active at the moment it looks. In lane b's land job
  J-20261208-2324-land-b-23785a the Simulator held the host at .inactive (1) from the run's first minutes (T-2027's line
  in the same job says "app state at start 1"); the gate itself had started (the test failed in 0.008 s). Of the 40
  latest MacBook jobs, 18 print that state, and only that one is at 1, the only one where this test failed. Not
  T-0866. The test now asserts `LaunchWarmups.app.active` (the gate heard the launch's activation) and prints the state
  in its message. Green: J-20261209-0136-land-chk-a5ab71-2-02119c (LaunchWarmupsTests 7/0). No red could be made to
  order (it needs an inactive host); the red is the land job's.
- The whole unit target at 5654b1c76a was asked once and went to the lane outbox
  (ops/lane-outbox/b2-1796804816212272000-92842.json: made on main when the branch lands); it has not run.

## Built and tested, not committed

None of the three steps is committed. The Operator stopped the session at T-7758 (minute 156 of 225, review still to
run), and T-7758's checks were not all in by the 3:35 cutoff. The whole diff, at this branch's base (the T-0866 files
match 335e76e71b), is `/Volumes/SANDISK SSD/company-scratch/T-4184-idris/T-7758-7720-7685.at-335e76e71b.patch`
(`git apply` from the root; checked at 5654b1c76a). The split is saved beside it: `t7758-only.patch` (T-7758 alone,
applies at 5654b1c76a) and `t7720-7685-after-t7758.patch` (the other two, on top of T-7758). `stage.py T-7758` makes the
same split from the whole patch. The plain `.patch` there fits an older base; `.backup.patch` is the same as the
at-335e76e71b one.

T-7758's checks this session, at 5654b1c76a with T-7758 alone in the tree (`plan T-4184 T-7758`):
host 6802/0 green; build J-20261209-0212-land-chk-a5ab71-3-06fd91 green, and it ran the 9 classes the change touches
(AppIntents, ProjectScriptPick, ScriptLibraryUpdates, WidgetScriptSave, WidgetWriterPass, ConsoleRunLog, RefreshTap,
WidgetStateCommit, LaunchWarmups): 273 tests, 0 failures. The plan's unit ask was answered from that same job (T-5476),
so its other classes (BridgeTests, ProjectStoreTests, ProjectTransferTests, WidgetCardTests, WidgetScriptSaveBurstTests,
ShortcutRecipeTests) did not run; the UI ask (ProjectsUITests, AddWidgetTests) got no runner place twice (exit 75).

- T-7758: WidgetWriter's one-widget refresh tells ScriptLibraryUpdates when the drawn name changes (L1; the comment
  fixed); `ProjectScriptPickTests.testScriptsThatShareATitleKeepTheirOwnEntries` pins two same-title pairs (L2);
  shortcuts.md says what search matches (L3), with the pair drawn in shortcuts.svg. Files: WidgetWriter.swift,
  WidgetWriterTests.swift, AppIntentsTests.swift, shortcuts.md/.svg/_svg.py, ScriptLibraryUpdates.swift (part).
- T-7720: `aiEditClosed` (also History's Go Back) drops every window's refusals of a file no longer on disk and clears
  their marks; `testAFileEditWithAIRemovesLosesItsRefusalsClock`; edit-with-ai.md has a section. Files:
  PyWidgetApp.swift, WidgetScriptSaveTests.swift, edit-with-ai.md.
- T-7685: Duplicate and Go Back (adds or removes a top-level .py) call ScriptLibraryUpdates.changed(); tests in
  ScriptLibraryUpdatesTests (not the AppIntentsTests/ProjectStoreTests the Done line names); shortcuts.md has the line.
  Files: ProjectCardActions.swift, ProjectHistory.swift, ScriptLibraryUpdatesTests.swift, the rest of SLU and
  shortcuts.md.
- Their reds and greens at the older bases are in this file's history (J-20261208-1356-...-485489 red,
  J-20261208-1437-...-383927 green, J-20261208-2100-land-chk-a5ab71-1-06a72a 319/0 at 335e76e71b).

## Left

- T-0866 copy, waits on Maren (<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>): `st.main` and `con.refresh.fail` (project-save.md s3, DRAFT).
- T-0866's red for 335e76e71b's test: put `saveEveryWindow` back to a bare loop and run only that test (expect
  ["tide", "tide"] for the rename).
- Not seen on the Simulator: a refused send's clock on a placed widget (needs a person, a phone or the MacBook runner).
- The runner queue was the limit this session: a --local ask waited 20 to 58 minutes for a place.

## Next

Pernille's review of the branch (T-0866's slice and 5654b1c76a) and the merge with --task. Then a session commits the
three steps, one each, in the order T-7758, T-7720, T-7685, with Plain/Evidence/ws. For T-7758, what is still owed is
the plan's unit classes not run above and the two UI suites; ask them early, the queue took 20 to 58 minutes tonight.
{% endraw %}

</div>
