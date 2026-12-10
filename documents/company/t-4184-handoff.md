---
layout: "default"
title: "T-4184 handoff (Idris, rewritten 2026-12-09 ~18:4x on personal/b)"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186, T-7758, T-0866&#x27;s earlier slices and reviews, the runner&#x27;s queue and the false green of a narrowed build)\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff (Idris, rewritten 2026-12-09 ~18:4x on personal/b)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186,
T-7758, T-0866's earlier slices and reviews, the runner's queue and the false green of a narrowed build) are in this
file's history: `git log -p -- ops/plans/T-4184-handoff.md`.

## On this branch (personal/b, session 12, from main at 1a1f83fefe), for Pernille's one review at the merge

- e6e6dcff7f: the card sync put T-7963 and T-7964 (the Lows of session 11's review) in T-4184's steps.
- ed00be2191 T-7963: closing the Builder's AI chat calls `ConsoleModel.aiEditClosed`
  (testTheBuilderChatsUndoOfAFileLosesItsRefusalsClock). Red J-...2027-...06ac2c; green unit J-...2118-...220161
  (509 tests), UI J-...2140-...24547c.
- ef8309d34a T-7964: the project screen's opening and Builder Undo go through
  pywidget/ios/App/Projects/ProjectScreenSaves.swift, which the tests drive; Go Back stops at a refused save. Red
  (three mutants) J-...2211-...43ea15; green J-...2317-...4700d8 (524 tests). Her L3 (T-7685's counted tests sit in
  ScriptLibraryUpdatesTests) is a note on T-7685's line through the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> outbox.
- Not run: the whole unit target (no time before the session's limit); landing runs it.
- Session 11's steps (T-7720, T-7685, T-7830) are on main, unticked: `feature_session.py landed T-4184` ticks them.

## Left

- T-0866's rest waits on Maren's copy (<span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>): `st.main` and `con.refresh.fail` (project-save.md s3, still DRAFT at
  12-09 ~8:10 AM). It needs a person's answer. Also T-0866's red for 335e76e71b's test (a bare loop in
  `saveEveryWindow`, expect ["tide", "tide"] for the rename).
- Not seen on the Simulator: a refused send's clock on a placed widget (needs a person, a phone or the runner).
- The feature's own Done when (seen on the iPhone: editor to placed widget, a helper change, the Shortcuts picker)
  is the merge's iPhone run.

## Next

After this branch merges: `python3 tools/feature_session.py landed T-4184 --since <main before the merge>`, then
T-0866 once Maren's copy is in.
{% endraw %}

</div>
