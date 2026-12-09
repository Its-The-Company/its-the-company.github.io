---
layout: "default"
title: "T-4184 handoff (Idris, rewritten 2026-12-09 ~10:4x on personal/b2)"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186, T-0866&#x27;s earlier slices and reviews, the LaunchWarmups fix, the empty runner sessions of 12-09 04:15 and\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff (Idris, rewritten 2026-12-09 ~10:4x on personal/b2)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186,
T-0866's earlier slices and reviews, the LaunchWarmups fix, the empty runner sessions of 12-09 4:15 AM and 06:5x) are
in this file's history: `git log -p -- ops/plans/T-4184-handoff.md`.

## On this branch

- 6303b6251a T-7758 (finished, Plain/Evidence/ws): WidgetWriter's one-widget refresh tells ScriptLibraryUpdates
  when a run draws a new name; two scripts with one spoken title keep their own entries. Green:
  J-20261209-0958-land-chk-a5ab71-2-39dfe9 (its 12 unit classes and ProjectsUITests/AddWidgetTests, 523 tests,
  0 failures, 2 skipped), build J-20261209-0936-land-chk-a5ab71-1-3862e3, host 6838 tests on 2 interpreters.
  t7758-only.patch no longer applied on HEAD (T-7406 changed WidgetWriter.refresh); it was rebuilt by hand
  (scratch `t7758-widgetwriter-at-ed13a69098.patch`).
- The session check said MERGE POINT: yes after it (118 minutes), so the session stopped there. The whole
  PyWidgetTests target at 6303b6251a is green: J-20261209-1034-land-chk-a5ab71-1-50c05b, 4563 tests, 0 failures,
  5 skipped (XC_WHOLE_TARGET=1, else --local narrows it).

## Built, not committed (patches in `/Volumes/SANDISK SSD/company-scratch/T-4184-idris/`)

Apply from the repository root, in this order. `git apply --check` of the first is clean on 6303b6251a; the second was
clean on top of it at ed13a69098 (sum: `all-four-applied-at-ed13a69098.patch`, which holds T-7758 too).

1. `t7720-7685-after-t7758.patch` (T-7720 and T-7685). Commit by path:
   T-7720 = PyWidgetApp.swift, WidgetScriptSaveTests.swift, documents/app/edit-with-ai.md;
   T-7685 = ProjectCardActions.swift, ProjectHistory.swift, ScriptLibraryUpdates.swift, ScriptLibraryUpdatesTests.swift,
   documents/app/shortcuts.md.
2. `t7830/t7830.patch` (T-7830): `ConsoleModel.saveEveryWindow(stopAtRefused:)` for Builder Undo, ProjectsView's
   `.onAppear`, Back up, History's Go Back and ProjectShare.unsaved; test
   `WidgetScriptSaveTests.testEveryOtherActionThatSavesEveryWindowTriesAMissedClearOnce`. The green runs above
   were at T-7758 alone; T-7720, T-7685 and T-7830 have never been built. Its red is
   `t7830/red-backup-loop.patch` (on top of t7830; expect ["tide", "tide"] for Back up), to be run and recorded first.

## The runner, and a false green (for Odalys)

- Each ask took 25-30 minutes in the queue (5 ahead at the start), one ran its 1800 s out at "0 ahead" (exit 75).
- A test-without-building after a narrowed build-for-testing is a false green: the build job (T-7531 narrowed it to
  the 7 classes the change touches, 125 tests) is kept in split-pair.json as `only: ['PyWidgetTests']`, so the plan's
  12-filter test-without-building exited 0 reading it, while 7 of the 12 classes never ran. Run the plan's unit and
  UI filters as one `test` ask instead (14 filters, under the runner's 20): one queue place, and they really run.
  Event queued in ops/<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-outbox.

## Left

- T-7720, T-7685, T-7830: every check in `feature_session.py plan T-4184 <step>`, at each step's own tree.
- T-0866's rest waits on Maren's copy (<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>): `st.main` and `con.refresh.fail` (project-save.md s3, still DRAFT at
  12-09 ~8:10 AM). It needs a person's answer. Also T-0866's red for 335e76e71b's test (a bare loop in
  `saveEveryWindow`, expect ["tide", "tide"] for the rename).
- Not seen on the Simulator: a refused send's clock on a placed widget (needs a person, a phone or the runner).

## Next

After this branch merges (Pernille reviews T-7758 at the merge): a new session applies patch 1, runs T-7720's plan as
one `test` ask, commits T-7720 by path, then T-7685 the same way, then T-7830 (red first, then green).
{% endraw %}

</div>
