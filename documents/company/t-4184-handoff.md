---
layout: "default"
title: "T-4184 handoff (Idris, rewritten 2026-12-09 ~18:4x on personal/b)"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186, T-7758, T-0866&#x27;s earlier slices and reviews, the runner&#x27;s queue and the false green of a narrowed build)\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff (Idris, rewritten 2026-12-09 ~18:4x on personal/b)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186,
T-7758, T-0866's earlier slices and reviews, the runner's queue and the false green of a narrowed build) are in this
file's history: `git log -p -- ops/plans/T-4184-handoff.md`.

## On this branch (personal/b, from main at 85fdfa0d3f), for Pernille's one review at the merge

- 3da56f7cd6 T-7720: `ConsoleModel.aiEditClosed` drops every window's refusals of a file no longer on disk and the
  clocks only they made. Red J-20261208-1356-land-chk-a5ab71-2-485489; green J-20261209-1626-land-chk-a5ab71-2-42d0cd
  (495 tests, 0 failures).
- 910aea43ea T-7685: Duplicate and History's Go Back tell ScriptLibraryUpdates. Reds J-20261208-1447-...-08bc57
  (Duplicate) and J-20261208-1356 (Go Back); green J-20261209-1654-land-chk-a5ab71-3-196044 (543 tests). Her L2
  (the dialog's words) was already AppIntentsTests.testTheDialogSaysRow35WhenNothingPrinted (T-7708).
- a9445ccc3b T-7830: Builder Undo, the project screen's opening, Back up, Share's check and Go Back call
  `saveEveryWindow(stopAtRefused:)`. Red J-20261209-1724-land-chk-a5ab71-2-359329 (["tide", "tide"] for Back up);
  green J-20261209-1732-land-chk-a5ab71-1-208740 (530 tests). Not in the patch as built: the test's local async
  helper had to be `@MainActor` (Swift 6 inferred it `@concurrent`; the first red ask did not compile).
- Whole unit target at a9445ccc3b: J-20261209-1816-land-chk-a5ab71-3-093f16, 4584 tests, 0 failures, 5 skipped
  (XC_WHOLE_TARGET=1).
- The session check said MERGE POINT: yes after T-7830 (120 minutes).
- Pernille's review of the three: pass, record 6c7db8a096 (ops/reviews/bacc737850b1...). Her Lows are on the board
  as T-7963 (closing the Builder's AI chat skips `aiEditClosed`, BuilderScreen.swift:300) and T-7964 (tests through
  Builder Undo and the screen's onAppear, and a refused save that stops Go Back), both part of T-4184.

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
