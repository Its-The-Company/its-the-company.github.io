---
layout: "default"
title: "T-4184 handoff (Idris, rewritten 2026-12-07 afternoon on personal/b2 from main b7eac6083f)"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. The packet gives one step today: T-0866 (P1, &quot;Tell people when a sibling file leaves widgets stale&quot;). T-0510 is ticked; its words are Maren&#x27;s T-7647. Earlier\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 47 · Mon Dec 7</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff (Idris, rewritten 2026-12-07 afternoon on personal/b2 from main b7eac6083f)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. The packet gives one step today: T-0866 (P1, "Tell
people when a sibling file leaves widgets stale"). T-0510 is ticked; its words are Maren's T-7647. Earlier sessions'
notes (T-5930, T-0510, T-7003, T-6891, T-7186, the reviews of 3ad6e81937 to 9a8c10bb65) are in this file's history:
`git log -p -- ops/plans/T-4184-handoff.md` (last full version at 58cca59af8).

## Where T-0866 stands

On main: ProjectSendPlan (1c955ed795), every Widget part sent at a boundary (T-1905), the clock when a widget draws
work older than its send (e46997fee5), catch-up (672bb5a1ee), vo.stale.sent (849f40fd3e), the console line for a
failed refresh (8fe9475eb7, bbfa137160), `send_refused_at` (ab7dfaf526), the take-back resend (035cfd48bb).

This session: 8c9d8e082b T-0866 (partial), Pernille's L1 and L2 on a8e34f6d18. L1: the take-back resend asks
every window's refusals (everyModel), so refused in window A and taken back in B clears the clock. L2: the editor
keeps every id a file's refusals were for beside widgetRefused; when a send of that file goes in to another id (or
as no widget), sendWent clears the refusals in every window and WidgetScriptSave.clearRefusals takes the mark off
each such folder whose .sent.json names a file of that name, under its state.lock. The save-level pin in
testARefusedIDChangeMarksTheFolderItTakesAndTheOneItReplaces stays (the save alone has no record), now said so.
Checks: red J-20261207-1352-land-chk-a5ab71-2-04f964 (both new tests, :1122 and :1155, on the old
PyWidgetApp.swift); host 6498/0 (3.9.6, 3.13.18); whole unit target 4359/0, 5 skipped
(J-20261207-1408-land-chk-a5ab71-2-173d21, XC_WHOLE_TARGET=1; the runner warned the run took 1107 s of its 1200 s
limit, T-7071); UI Projects + AddWidget 11/0, 1 skipped (J-20261207-1438-land-chk-a5ab71-2-123b70).
feature_session.py check: MERGE POINT: yes.

Left on T-0866:
- Copy, waits on Maren (<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>, DRAFT in pywidget/docs/design/ide/project-save.md s3): `con.refresh.fail` (built behind
  the draft words, ConsoleModel.refreshFailedLine) and `st.main` (the console says it; built behind the draft words).
- The project rows `st.fail` / `st.main` (project-save.md s3). Since T-7465 the project page marks a failing widget
  from status.json (ProjectCards: the warning mark, "Failing since"), which covers `st.fail`'s place; `st.main` has
  no row on the page yet. Its words are DRAFT, so it waits on Maren's copy with the rest.
- Not seen on the Simulator yet: a refused send's clock on a placed widget (iPhone 17e Simulator Home Screen).
- Not checked: a mark left by another file's refusal on a widget whose record names this file is cleared by this
  file's send to another id, then written again by that file's retry at the next boundary (not tested).

## Other open review findings (not T-0866)

Pernille's Lows on 9a8c10bb65 (T-0510, ticked): L1 Duplicate (ProjectCardActions.swift:101) and Go Back
(ProjectHistory.swift:519/523) don't call ScriptLibraryUpdates.changed(); L2 AppIntentsTests.swift:100 checks only the
dialog's type. Put on the board as T-7685 (Idris, P3, part of T-4184; its docs page documents/app/shortcuts.md is new, noted). L3 goes with Maren's T-7647.

## Threads only the old version recorded (read them at 58cca59af8)

T-7003 (dice and coin): (1) the roll starting at the touch is not in code (two routes in
documents/app/animation-premade.md, a decision beyond the step); waits on an Investor's (1) and a phone film; seen-test
patch in scratch T-7003-idris. T-6891: Pernille's Medium (test_premade_tictactoe.py:91 lists its own LINES) and Low
(tictactoe.py:52-54) on 3f4940530e. `swift test` in pywidget/ios/Core does not build on its own (LaneGuard needs
LaneEntry from ExtensionLane.swift).

## Next

Pernille's review of the branch (Commandment 13, once per merge), then the merge with --task T-0866
(feature_session.py landed T-4184 --since b7eac6083f).
{% endraw %}

</div>
