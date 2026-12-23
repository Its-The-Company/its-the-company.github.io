---
layout: "default"
title: "T-11930 handoff: project names in Control Center and Shortcuts (12-22)"
section: "documents"
description: "Done. The list iOS shows when a person adds one of their own PyWidget controls now comes from the list the app writes for Edit Widget (ProjectWidgetList). It offers the controls the projects hold, each by its own title\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-11930-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 63 · Wed Dec 23</span><span><code>ops/plans/T-11930-handoff.md</code></span></div><h1>T-11930 handoff: project names in Control Center and Shortcuts (12-22)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Author: Idris. T-11931 and Maren's T-11929 are steps combined into the T-11930 board line. Pernille's review of the whole
app change is `ops/reviews/33e090cc742bba3362670bf6f823383b0c5528868f8a01b2a28f8db1cf1e52ff.md` (pass).

## T-11930: Control Center's list (commit 9f8e8cba0f)

**Done.** The list iOS shows when a person adds one of their own PyWidget controls now comes from the list the app writes
for Edit Widget (`ProjectWidgetList`). It offers the controls the projects hold, each by its own title, else as its
widget is called, never by a key. A deleted project's control is no longer a choice. A control already placed goes on
working. Described in `documents/app/projects-page.md`, "Control Center".

**Seen.**

- J-20261222-1931-land-chk-a5ab71-2-27fb14, at 7ccf44b5c0: 538 tests, 0 failures. For this step it ran
  `ProjectWidgetListTests` (16) and `WidgetPlacementTests` (27). It did not run `WidgetControlTests` or
  `ControlCenterTests`.
- J-20261222-1621-land-chk-a5ab71-1-2151e2, at 6267662c29: 407 tests, 0 failures. It ran `WidgetControlTests` (12) and
  `ControlCenterTests` (2). `WidgetPlacement.swift` changed after this run (T-11929, 2003505d70).

**Not seen.** That a deleted project's control is left out was shown by unit tests on the shared functions the extension
calls, not on iOS's own list. `ControlCenterTests` picks a control there with its widget offered by the Debug-only test
offer.

## T-11931: no project ID after a widget's name (commit e3d7093b05)

**Done.** Shortcuts' script list, Widget run logs and the Activity page name a widget as Edit Widget does, and no name or
line under one holds a project's long ID. Where the title alone does not say which widget it is, the project's name is on
the line under it. Shortcuts' list no longer offers a deleted project's widget; a shortcut already saved still finds its
script. Described in `documents/app/shortcuts.md` (Shortcuts) and `documents/app/widget-activity.md` (run logs,
Activity).

**Seen.**

- J-20261222-1931-land-chk-a5ab71-2-27fb14, at 7ccf44b5c0: 538 tests, 0 failures. For this step it ran
  `ProjectWidgetListTests` (16) and `WidgetPlacementTests` (27). It did not run `AppIntentsTests`,
  `WidgetActivityNamesTests`, `PlacementSweepTests` or `RunLogUITests`.
- J-20261222-1621-land-chk-a5ab71-1-2151e2, at 6267662c29: 407 tests, 0 failures. It ran `AppIntentsTests` (16),
  `WidgetActivityNamesTests` (5), `PlacementSweepTests` (16) and `RunLogUITests`' named-widget test (1).
  `WidgetPlacement.swift` changed after this run (T-11929, 2003505d70).

**Not seen.** The Shortcuts app's own list was not opened; the tests ask `ScriptQuery`, which fills it.

**Not changed.** A failed run's traceback is Python's own text, and its file path still holds the ID. `idChangeLine`
(`PyWidgetApp.swift`) can still tell a person to choose an ID in Edit Widget.
{% endraw %}

</div>
