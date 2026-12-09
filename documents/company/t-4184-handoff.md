---
layout: "default"
title: "T-4184 handoff (Idris, rewritten 2026-12-09 ~06:5x on personal/b2 at main 6f7a56a663)"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186, T-0866&#x27;s earlier slices and reviews, the LaunchWarmups fix) are in this file&#x27;s history: git log -p --\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff (Idris, rewritten 2026-12-09 ~06:5x on personal/b2 at main 6f7a56a663)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186,
T-0866's earlier slices and reviews, the LaunchWarmups fix) are in this file's history:
`git log -p -- ops/plans/T-4184-handoff.md`.

## On this branch

Nothing of the feature's own: the branch is main 6f7a56a663. T-0866's slice (746816a6e6), T-7829 (657402bc9b) and the
LaunchWarmups test fix (ddb0e2e2a0) are on main.

## Built, not committed (session of 12-09 4:15 AM, stopped at minute ~165 with no test run)

Four steps are built and sit as patches in `/Volumes/SANDISK SSD/company-scratch/T-4184-idris/`. The working tree is
clean (the patches are the only copy). Apply from the repository root, in this order; each was checked with
`git apply --check` on top of the one before, at 6f7a56a663:

1. `t7758-only.patch` (T-7758): WidgetWriter's one-widget refresh tells ScriptLibraryUpdates when the drawn name
   changes; `ProjectScriptPickTests.testScriptsThatShareATitleKeepTheirOwnEntries`; shortcuts.md/.svg/_svg.py.
2. `t7720-7685-after-t7758.patch` (T-7720 and T-7685 together). Their files do not overlap, so commit by path:
   T-7720 = PyWidgetApp.swift, WidgetScriptSaveTests.swift, documents/app/edit-with-ai.md;
   T-7685 = ProjectCardActions.swift, ProjectHistory.swift, ScriptLibraryUpdates.swift, ScriptLibraryUpdatesTests.swift,
   documents/app/shortcuts.md. Contents as in this file's previous version.
3. `t7830/t7830.patch` (T-7830, new this session, never compiled): `ConsoleModel.saveEveryWindow(stopAtRefused:)` is
   internal and returns the first refused window; Builder Undo and the project screen's `.onAppear` (ProjectsView),
   Back up (BackupFlow.backUp), History's Go Back (`stopAtRefused: true`, so it still stops at the first refused
   save) and also `ProjectShare.unsaved` (Share's check, the same loop, not named on the board line) call it.
   Test: `WidgetScriptSaveTests.testEveryOtherActionThatSavesEveryWindowTriesAMissedClearOnce` (one clearTried per
   action), with the old test's setup moved into `withAMissedClear(_:_:)`. Docs: documents/app/project-save.md (the
   boundary paragraph and step 1 of the diagram's words) and row 5 of pywidget/docs/design/ide/project-save.md.
   Its red is still to make: put one call site back to a per-window loop and expect two tries for that action.
   The view call sites (Undo, page opening) are covered only by calling saveEveryWindow directly.

## Checks this session

- T-7758 host: `host_keep.py run --task T-7758` green, 2 interpreters, 50 suites, 6838 tests, 0 failed.
- Nothing reached the MacBook runner. Ten asks, all exit 75 "no place in the queue": the setup build-for-testing
  (twice), T-7758's unit classes (4 times, the last two with LAND_XC_QUEUE_WAIT_S=1800) and its UI suites
  ProjectsUITests/AddWidgetTests (4 times). The two places were held by whole-target PyWidgetTests checks of other
  <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span> (about 45 minutes each), and a seat in waiting.json is one per checkout, so a timed-out ask goes to the back.
- The whole unit target was not run (the same queue).

## Left

- T-7758, T-7720, T-7685, T-7830: every xc check in `feature_session.py plan T-4184 <step>` (build, unit, UI for
  T-7758). Ask one at a time from this checkout (one queue seat per checkout), with LAND_XC_QUEUE_WAIT_S=1800.
- T-0866's rest waits on Maren's copy (<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>): `st.main` and `con.refresh.fail` (project-save.md s3, DRAFT). Not landed
  as of 12-09 06:5x; it needs a person's answer.
- T-0866's red for 335e76e71b's test (a bare loop in `saveEveryWindow`, expect ["tide", "tide"] for the rename).
- Not seen on the Simulator: a refused send's clock on a placed widget (needs a person, a phone or the runner).

## Next

A session at a quieter hour for the runner: apply the patches above in order and commit T-7758, T-7720, T-7685,
T-7830 one each with Plain/Evidence/ws once each step's checks are green. Pernille reviews once at the merge.
{% endraw %}

</div>
