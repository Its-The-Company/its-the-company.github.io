---
layout: "default"
title: "T-4184 handoff (Idris, rewritten 2026-12-10 ~07:00 on personal/a3; session 14 added 2026-12-11 on personal/b3)"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186, T-7758, T-0866&#x27;s earlier slices and reviews, the runner&#x27;s queue and the false green of a narrowed build\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff (Idris, rewritten 2026-12-10 ~7:00 AM on personal/a3; session 14 added 2026-12-11 on personal/b3)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Feature: A person's own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186,
T-7758, T-0866's earlier slices and reviews, the runner's queue and the false green of a narrowed build, session 12's
branch personal/b) are in this file's history: `git log -p -- ops/plans/T-4184-handoff.md`.

## Session 14 (personal/b3, 2026-12-11 ~3:05 AM-, from main at ee96a27a6e)

T-0866's copy: the two console lines now say Maren's approved words (T-8095, copy-card-pending.md T-0866 section).
- `ConsoleModel.mainImportLine` (new) is `st.main`'s console form; `sayMainImport` calls it.
- `ConsoleModel.refreshFailedLine(_:file:)` (the `id:` argument is gone, the words dropped [id]) with the card's
  variants: no line, no type (the place follows "failed"; the old "An error" stand-in is gone), `InternalError`
  ("didn't start", no fix line), timeout as the main line with TimeoutError.
- Tests: WidgetScriptSaveTests' assertions on the old words swapped; testTheRefreshFailedLine... now pins all
  four variants exactly. Pernille's L1 on 0f3abe2a2f (T-7995's test): a widget-only Builder project keeps no main.py,
  so the test asserts that and writes c's main.py itself. Her L2: the comments now say job 07ae77 held both mutants'
  reds in one run; a red for each mutant alone is still owed.
- documents/app/project-save.md and its drawing project-save-import-main.svg carry the new words; the page now
  documents con.refresh.fail too.
- Checks: host_keep for T-0866 green (25 suites, 3744 tests, 0 failed, 04:0x). Build + WidgetScriptSaveTests/
  LaunchWarmupsTests (xc_run narrows a whole-target ask to those 2 classes, T-7531; the merge runs the whole target):
  green, J-20261211-0413-land-chk-a5ab71-3-512677 (153 tests, 0 failures, at the exact Swift diff). UI pair (ProjectsUITests, AddWidgetTests) not run: no UITest quotes the old words (grep), no slot left. The build job queued at 3:05 AM
  (J-20261211-0312-...-189a8d) went out before the edits were in and does not count.
- Partial: T-0866 stays open. Not built: `st.main`'s Widget-row form (a tap opens the file at the import);
  `con.part.notsent` is still DRAFT <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span>; the refusal clock is not seen on the Simulator. For Maren: Ines's Low,
  the timeout form's "Fix the error" reads oddly after TimeoutError ("Fix the cause"?); the approved words are
  kept until she rules.
- On main as 1f4adb8de5 (landed from another copy of the same change, f3f233148f); Pernille's record for it is
  76de5a38af: pass. Its notes: the comment at WidgetScriptSaveTests.swift:1389 says a red for each mutant alone is
  still owed, and Left below now carries that item; Ines's "Fix the cause" is Maren's call on the card. Session 14's
  own copy (99696182ad, record abef69edfb, "No note") was dropped in session 15's settle as a duplicate of main's.
  Pernille's Lows from reading that same app change, for the next session:
  - L1: WidgetScriptSaveTests.swift:847, the "no line" case passes no `file:`, so a mutant that names a file there
    would pass; give it one.
  - L2: copy-card-pending.md:167,182 is stale (still says the Swift keeps its DRAFT marks; old test line numbers).
  - L3: PyWidgetApp.swift:1230 `ConsoleModel.mainImportLine` returns a String while
    `WidgetScriptSave.mainImportLine(in:)` returns a line number: one name, two meanings.

Steps 2-5 of this session, no commit (each blocked, not started):
- T-0678: Done needs an iOS 18 tap test (Xcode 27.1 offers no iOS 18 runtime); on 26.0 the tap ran in the app.
  log/decisions.md T-4415 settled only the button's look; no <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> on app-side taps counting, and T-5522 is
  unmeasured. ops/plans/T-0678-handoff.md updated.
- T-4280: its rest is T-4494 (internal build + recording, Ines's two readings).
- T-1882: B5's wiring waits on T-0678, and nothing in Swift writes or reads fields.json yet.
- T-2021: n >= 20 warm and cold gate runs on the mini (--here, idle >= 40%); none fit this session.

## Session 13 (personal/a3, from main at 8de99e3222), merged; Pernille's review passed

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

- T-0866's rest (Maren's st.main and con.refresh.fail are in, session 14): `st.main`'s Widget-row form (a tap opens
  the file at the import); `con.part.notsent` (still DRAFT C51); the refusal clock on a placed widget, not seen on the
  Simulator (needs a person, a phone or the runner); Maren to rule on Ines's "Fix the cause" Low; a red for each of
  session 13's mutants alone.
- Pernille's session-14 Lows L1-L3: done in session 15 (below); her once-per-merge review passed (record 5304e62eab).
- Her session-15 Low: pywidget/docs/design/copy-card-pending.md:184 puts Idris's update inside Maren's first-person
  paragraph; move it under his own Status line.
- Blocked steps: T-0678 (no iOS 18 runtime; no ruling on app-side taps), T-4280 (T-4494), T-1882 (T-0678),
  T-2021 (n >= 20 warm and cold gate runs on the mini).
- The feature's own Done when (seen on the iPhone 17e Simulator: editor to placed widget, a helper change, the
  Shortcuts picker) is the merge's Simulator run.

## Next

T-0866 stays open (partial). Next: `st.main`'s Widget-row form, then the blocked steps as their blockers clear.
What session 15 found for the row form (not started): no widget on the project screen shows any status line today
(no `st.notsent`, `st.fail` or `st.clash`); since T-6818 the screen draws widgets as cards two to a row
(`ProjectGroupsSections.card`, ProjectSetup.swift) plus a Last runs row each, not spec 11.4's 64-tall rows. So the row
form needs Maren to say where the warning sits on a card (or the Last runs row), then: `ProjectSetupModel` runs
`WidgetScriptSave.mainImport` for each widget output on reload, the line drawn with the warn glyph (11.11's a11y), a
tap routed as `.fileLine(file, line:)` (WidgetTapRouting.swift:229, AppShell's `openAt`), a test, and the look.

## Session 15 (personal/b2, 2026-12-12 ~4:25 PM ET, from main at e2632eb11d)

No step: the packet gave 0 (the branch already carried its one, T-0866). Landcheck found that step on main already;
the settle dropped the branch's copy and its duplicate review record, and kept only session 14's notes: Idris's
memory line, the T-0678 still-blocked note, and this handoff. No app code on the branch, so no review and no Xcode run.

## Session 15, Idris's step (personal/b2, 2026-12-12 ~4:31-5:15 PM ET, the same session as above)

- ce42ecaf8d T-0866 (partial): Pernille's session-14 Lows. L1: the "no line" case of
  testTheRefreshFailedLineNamesTheFileAndOnlyAScriptsFailure gives a file (pkg/util.py); a host scratch copy of the
  place switch showed a file-naming mutant passes the old case and fails the new one. L2: copy-card-pending.md's
  T-0866 section says the words are in since 1f4adb8de5 and names the tests, not line numbers. L3:
  `WidgetScriptSave.mainImportLine(in:)` is now `mainImportLineNumber(in:)` (test testMainImportLineNumberReadsTokens);
  `ConsoleModel.mainImportLine` keeps the console's words. No new user-facing words.
- Checks: host_keep 50 suites, 7742 tests, 0 failed. WidgetScriptSaveTests + WidgetScriptSaveBurstTests
  J-20261212-1632-land-chk-a5ab71-3-49575c (147, 0 failures). UI ProjectsUITests + AddWidgetTests
  J-20261212-1643-land-chk-a5ab71-3-56a43a (11, 1 skipped, 0 failures). The whole unit target was asked twice; the
  mini's boot gate refused --here both times and the runner narrowed it to the same two classes
  (J-20261212-1643-land-chk-a5ab71-4-59cd05 and J-20261212-1710-land-chk-a5ab71-3-182f99, 147/0 each). A true whole
  run is owed: the merge runs it.
- Not built: `st.main`'s Widget-row form (see Next: it needs Maren's placement on today's cards). MERGE POINT: yes.
{% endraw %}

</div>
