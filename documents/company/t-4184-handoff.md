---
layout: "default"
title: "T-4184 handoff (Idris, rewritten 2026-12-10 ~07:00 on personal/a3)"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186, T-7758, T-0866&#x27;s earlier slices and reviews, the runner&#x27;s queue and the false green of a narrowed build\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff (Idris, rewritten 2026-12-10 ~7:00 AM on personal/a3)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186,
T-7758, T-0866's earlier slices and reviews, the runner's queue and the false green of a narrowed build, session 12's
branch personal/b) are in this file's history: `git log -p -- ops/plans/T-4184-handoff.md`.

## On this branch (personal/a3, session 13, from main at 8de99e3222), for Pernille's one review at the merge

Test and docs only; no app code changed.

- 7c8607c992 T-0866 (partial slice): the red its Left asked for. testAnActionThatSavesEveryWindowTriesAMissedClearOnce fails
  with ["tide", "tide"] for the rename when ConsoleModel.saveEveryWindow is a bare loop outside asBoundary:
  J-20261210-0552-land-chk-a5ab71-2-07ae77. The test's comment names the run.
- 03000c3fc1 T-7995: new testBuilderUndoClosesTheProjectsBuilderViewsInEveryWindow (a Builder project, widget.py open in two
  windows, main.py in a third; Turn off by an edit, then Undo through ProjectScreenSaves.undoing). Red in the same
  job with the close loop reaching only the window that ran Undo (`[model]`): window b kept widget.py. Green:
  J-20261210-0559-land-chk-a5ab71-2-139766 (WidgetScriptSaveTests 146/0), UI J-20261210-0615-land-chk-a5ab71-4-35c52b
  (11, 1 skipped, 0 failures), host 7116 green. documents/app/project-save.md documents it.
- Not run: the whole unit target (no app code changed this session; landing runs it). MERGE POINT: yes.
- Session 12's steps T-7963 (16e27bb1c1) and T-7964 (c58b9f465b) are on main, unticked:
  `python3 tools/feature_session.py landed T-4184` gives their ticks.
- Pernille's once-per-merge review (8de99e3222..HEAD): pass. Lows for the next session:
  - L1: pywidget/ios/Tests/WidgetScriptSaveTests.swift:1495 writes main.py only if BuilderStart didn't create it.
  - L2: job 07ae77 holds the reds of both mutants in one run.

## Left

- T-0866's rest waits on Maren's copy (<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>): `st.main` and `con.refresh.fail` (pywidget/docs/design/ide/project-save.md
  s3 and s5, still DRAFT at 12-10 ~6:00 AM). It needs a person's answer.
- Not seen on the Simulator: a refused send's clock on a placed widget (needs a person, a phone or the runner).
- The feature's own Done when (seen on the iPhone: editor to placed widget, a helper change, the Shortcuts picker)
  is the merge's iPhone run.

## Next

After this branch merges: `python3 tools/feature_session.py landed T-4184 --since <main before the merge>`, then
T-0866 once Maren's copy is in.
{% endraw %}

</div>
