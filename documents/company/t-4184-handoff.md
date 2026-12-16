---
layout: "default"
title: "T-4184 handoff (Idris, rewritten 2026-12-10 ~07:00 on personal/a3; session 14 added 2026-12-11 on personal/b3; session 16 added 2026-12-12\u2026"
section: "documents"
description: "Feature: A person&#x27;s own script becomes a Home Screen widget. Older notes (T-5930, T-0510, T-7003, T-6891, T-7186, T-7758, T-0866&#x27;s earlier slices and reviews, the runner&#x27;s queue and the false green of a narrowed build\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4184-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/T-4184-handoff.md</code></span></div><h1>T-4184 handoff (Idris, rewritten 2026-12-10 ~7:00 AM on personal/a3; session 14 added 2026-12-11 on personal/b3; session 16 added 2026-12-12…</h1></div>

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

- T-0866's rest: `con.part.notsent` (still DRAFT C51); the refusal clock on a placed widget, not seen on the
  Simulator (needs a person, a phone or the runner); Maren to rule on Ines's "Fix the cause" Low. `st.main`'s row form
  is built (sessions 18-19); its look in PNGs is owed: the runner returns no PNGs, so the seen shots of
  testAWidgetThatImportsMainSaysSoOnItsRowAndTheLineOpensTheImport need a local run with T7544_SHOTS set, for Maren.
- Pernille's session-14 Lows L1-L3: done in session 15 (below); her once-per-merge review passed (record 5304e62eab).
- Her session-15 Low (copy-card-pending.md: Idris's update inside Maren's paragraph): done in session 16 (below).
- Session 13's two mutants each red alone: done in session 16 (below).
- Blocked steps: T-0678 (no iOS 18 runtime; no ruling on app-side taps), T-4280 (T-4494), T-1882 (T-0678),
  T-2021 (n >= 20 warm and cold gate runs on the mini).
- The feature's own Done when (seen on the iPhone 17e Simulator: editor to placed widget, a helper change, the
  Shortcuts picker) is the merge's Simulator run.

## Next

T-0866 stays open (partial). `st.main`'s row form is in (session 18, taken in by session 19). Left for the line: the seen PNGs of the row and
badge at Large and AX5 (a local --here run with T7544_SHOTS set), `con.part.notsent` once C51 clears, and the refusal
clock on a placed widget. Then the blocked steps as their blockers clear (T-0678, T-4280, T-1882, T-2021: see Left).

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

## Session 16 (personal/b, 2026-12-12 ~7:02 PM-, from main at a5a7716439)

No app code changed; no step finished. T-0866's slice, all partial (the line stays open):
- (a) T-8376 for Maren (its card came through the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> outbox at 7:04 PM, before 88f9ef454b; that commit queues only
  T-0866's Links edit), "Place the stale-import warning on a widget card": where st.main's warning
  sits on a card (or the Last runs row), the glyph and its VoiceOver reading, what the tap is; it cites session 15's Next
  and spec 11.4 against `ProjectGroupsSections.card`. T-0866's Links now say `needs T-8376` (a queued edit in
  ops/lane-outbox/, so it reaches the board when this branch lands). (b) Pernille's session-15 Low: copy-card-pending.md's
  T-0866 section has Maren's "For Idris, with the code" paragraph back as she wrote it, and Idris's update sits in his
  Status line.
- The owed red for each of session 13's mutants alone (one at a time in the app code, snapshot checked to hold only that
  edit, then reverted; no mutant is committed). Saving every window without `asBoundary` (`ConsoleModel.saveEveryWindow`,
  PyWidgetApp.swift): testAnActionThatSavesEveryWindowTriesAMissedClearOnce red, `["tide", "tide"]` for the rename,
  J-20261212-1925-land-chk-a5ab71-3-0524fe. The Undo close loop reaching only `[model]`
  (ProjectScreenSaves.undoing): testBuilderUndoClosesTheProjectsBuilderViewsInEveryWindow red, "window b still holds
  the Builder view after Undo", J-20261212-1926-land-chk-a5ab71-4-33bb1f. Both test comments now name their job.
- Checks: host_keep 50 suites, 7742 tests, 0 failed. Build + the whole unit target at 67bd6f20 (before the comment
  edit): J-20261212-1903-land-chk-a5ab71-1-25452d, 4834 executed, 4 skipped, 0 failures. At the comment commit the runner
  narrowed the whole-target ask to WidgetScriptSaveTests (T-7531): J-20261212-1935-land-chk-a5ab71-2-171b20, 146, 0
  failures. UI ProjectsUITests + AddWidgetTests J-20261212-1945-land-chk-a5ab71-1-21d418 (11, 1 skipped, 0 failures).
  The merge runs the whole target.
- T-0678, T-1882, T-2021: not started this session (the packet named only T-0866 as mine to build; blockers as in Left). T-0956 is Pernille's.
- Pernille's once-per-merge review (main...HEAD): pass, record aedb7e2c1f. Her Lows, for the next session:
  - L1: WidgetScriptSaveTests.swift:1391 says "the other tries not reached", but job 0524fe has 6 failures, so the
    later tries ran and failed too; correct the comment (a test-file change, so it needs a review).
  - L2: corrected above (the commit's subject and this section said 88f9ef454b added T-8376).
  - L3: she did not re-check host 7742/0 (docs and comments only); the Operator's landcheck ran 50 suites, 7730 tests,
    0 failed.

## Session 17 (personal/b, 2026-12-12 ~8:23-9:30 PM ET, from main at 3856b42b8a)

No step finished; no step's code built. Each blocker re-checked against today's board and tree, none cleared:
- T-0678: still only iOS 26.0 and 27.0 runtimes (`simctl list runtimes`); no ruling on app-side taps since
  ops/plans/T-0678-handoff.md's note; nothing new in log/rulings.md or log/decisions.md for it.
- T-4280: its rest is T-4494, still open. T-1882: waits on T-0678. T-2021: needs n >= 20 warm and cold gate runs on
  the mini (--here, idle >= 40%); the mini's load was 55-95 this evening, so none could be taken.
- T-8376 (Maren, where st.main's warning sits) is still open, so T-0866's row form is still not built.
- 528325930b T-0866 (partial): Pernille's session-16 L1: the comment above
  testAnActionThatSavesEveryWindowTriesAMissedClearOnce says job 0524fe had 6 failures and the later tries ran and failed
  too. Comment only.
- Checks at 528325930b: host_keep 50 suites, 7744 tests, 0 failed. WidgetScriptSaveTests (the runner narrows the build ask)
  J-20261212-2035-land-chk-a5ab71-1-193cb1 (146, 0 failures); UI ProjectsUITests + AddWidgetTests
  J-20261212-2042-land-chk-a5ab71-2-02e29c (11, 1 skipped, 0 failures); whole PyWidgetTests target
  J-20261212-2052-land-chk-a5ab71-2-475197 (4834 executed, 4 skipped, 0 failures).
- `feature_session.py check` reports a FAULT: "T-0866 is in 2 commits (f69a0155ce, 528325930b): fold the later ones in".
  Both are partial slices of one line, f69a0155ce is already reviewed (aedb7e2c1f), and a fold needs a rebase this lane
  may not run. The Operator's settle should fold or accept it. MERGE POINT: no for that reason alone.
- Lesson: a background xc_run is stopped at its 10 min limit; give it `timeout` 3000000 when it may wait for a slot.
  (The first whole-target run's job still finished: xc_run reads an identical queued request.)

Left and Next: as in "Left" above; T-0866 waits on T-8376; the four blocked steps as their blockers clear.

## Session 18 (personal/b2, 2026-12-13 ~12:33-2:05 AM ET, from a610829664, Maren's T-8376)

Stopped before it landed: its commits bcf489c1e6 (the build), 58b55dfc78 (this note) and Pernille's passed review
b25383af22/f47bb717f8 sit on <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/b2/20261213-023245-23907. Session 19 took the build in by path (see below).

- T-0866 (partial slice): `st.main`'s row form, as spec 11.4 (T-8376) says. `ProjectSetupModel.reload` reads each
  widget's sent folder (widgets/<key>/) with `WidgetScriptSave.mainImport` (the widget's own file named by its view)
  off the main actor, as the last runs are (`readMainImports`, superseded by a newer reload; `mainImportsLoaded` for
  tests), into `mainImports`; a reload that finds none clears it. `ProjectLastRunsRow` is a VStack: the runs button as
  it was (its `project.runs.<output>` id moved onto it), then, with an import, a hairline and the warning button
  (`project.main.<output>`; exclamationmark.triangle.fill in statusWarning, Footnote medium, label "[title], [st.main]",
  value "[path], line [n]", no hint). The card gets `ProjectMainImportBadge` (fixed 24 pt, hidden from VoiceOver) at
  the preview's top trailing corner and the words at the end of its label. The tap: `mainImportDestination(for:)` gives
  `.fileLine(project/<path>, line:)`; ProjectsView's `openLine` asks Pro's gate, then `ConsoleModel.openAt`, then
  `done()`. Seed PW_SEED_MAIN_IMPORT (Debug) for the UI test. documents/app/project-save.md says it.
- Tests: ProjectLastRunsTests testAWidgetThatImportsMainGetsTheRowsWarningAndItsTapOpensTheImport (sibling, own file
  by its view, cleared on reload) and testTheWarningReadsTheApprovedWords; UI
  testAWidgetThatImportsMainSaysSoOnItsRowAndTheLineOpensTheImport (label, value, card label, runs still open
  Activity, the line opens helper.py in the editor). Red with `readMainImports()` left out of reload (mutant, not
  committed): J-20261213-0046-land-chk-a5ab71-1-50336d, the sibling assertion, 4 failures.
- Checks: build + the touched classes (ProjectLastRunsTests, ProjectPartsTests, ProjectShareTests; the runner narrowed
  the build ask, T-7531) J-20261213-0041-land-chk-a5ab71-1-290be5 (48, 0 failures); the plan's 9-class unit ask was
  answered from that same job, so WidgetScriptSaveTests etc. ran only in the whole run. UI ProjectLastRunsUITests +
  ProjectsUITests + AddWidgetTests J-20261213-0051-land-chk-a5ab71-1-22482d (13, 1 skipped, 0 failures). Whole
  PyWidgetTests target (XC_WHOLE_TARGET=1) J-20261213-0113-land-chk-a5ab71-2-123580 (4845 executed, 5 skipped, 0
  failures). Maren's step: the whole target at a6108296 passed in J-20261213-0012-land-chk-a5ab71-1-169d93 (4843, 4
  skipped, 0 failures; xc_run read it for this session's first build ask).
- Host suites NOT run: host_keep waited in heavy_slot's queue 12:41-1:31 AM and 1:33-1:59 AM and never got a slot (load
  ~20-30, a dozen waiters); stopped at MERGE POINT: yes. The merge's landcheck runs them; owed before landing.
- Steps 3-5 not started, blockers re-checked at ~00:50: T-0678, only iOS 26.0 and 27.0 runtimes and no new ruling in
  log/rulings.md or log/decisions.md; T-4280, T-4494 still open on main's board; T-1882, waits on T-0678.

## Session 19 (personal/b2, 2026-12-13 ~3:29-5:28 AM ET, from main at 3cc1c73f70 with Maren's T-8376 345bef32ee)

- Step 1, T-8376, is Maren's 345bef32ee on this branch (her own a610829664 restored by path; spec.md's base unchanged).
- T-0866 (partial slice, one commit): session 18's bcf489c1e6 taken in by path (its five files unchanged on HEAD since
  its base 91218f48cd, so it held as built), plus Pernille's three Lows from her passed review b25383af22:
  - L1: the seed now also writes Tide chart's sent folder (a helper importing json, not main), and the UI test waits
    for Tide chart's row before saying it has no warning, so that check is no longer met by a missing folder.
  - L2: the UI test launches with `-ui-editor-probe` and waits for `sel=6` (line 2's start in "x = 1\nimport main").
  - L3: documents/app/project-save.md's date and sources (ProjectSetup.swift, both test files).
  - Host red found and fixed: privacy's PICKED_CEILING 67 -> 68. The unit diff of scope_units against 345bef32ee is
    exactly ProjectsView.swift `openLine` (reached from the files list as openFileInEditor is; calls no listed API).
    widgets was red once in the same host run under load 62 and passed alone (1096 tests).
- Checks: build + touched classes J-20261213-0337-land-chk-a5ab71-4-591b56 (48, 0 failures) and, at the final Swift,
  J-20261213-0402-land-chk-a5ab71-2-096412 (48, 0 failures; the plan's 9-class ask was answered from it). UI
  ProjectLastRunsUITests + ProjectsUITests + AddWidgetTests J-20261213-0409-land-chk-a5ab71-2-379b79 (13, 1 skipped,
  0 failures; the new test passed with the L1/L2 checks). Whole PyWidgetTests (XC_WHOLE_TARGET=1 on a build ask; a
  test-without-building ask is answered from the last build job) J-20261213-0412-land-chk-a5ab71-3-1680c8 (4845
  executed, 5 skipped, 0 failures), WidgetScriptSaveTests in it. Host at the Swift before the ceiling edit: 47 of 50
  suite runs passed (privacy red both, widgets once on 3.9 at load 62, then 1096/0 alone); after the edit
  test_user_granted_files 13/0 on 3.9 and 3.15. The full host run at the commit's content (b4ef327b3c) waited for a
  heavy slot from 4:45 AM past the session and was stopped: owed before landing (the landcheck runs it).
- Steps 3-5 re-checked ~3:40 AM, none cleared, no commit: T-0678, still only iOS 26.0 and 27.0 runtimes and no ruling on
  app-side taps; T-4280, T-4494 still open on the board; T-1882, waits on T-0678. log/rulings.md's four new rulings
  (12-13 12:29-12:45 AM) are about the Builder sessions; log/decisions.md has nothing new since 12-12 9:30 PM.

## Pernille's review (session 19)

Pernille, 2026-12-13 ~05:4x ET, b4ef327b3c with 345bef32ee and 25c4c9f2ff: pass, nothing High or Medium. Spec 11.4
items 1-6 met; `st.main` matches copy-card-pending.md:173 byte for byte; her L1-L3 on bcf489c1e6 are met; the
PICKED_CEILING 67 -> 68 is exactly ProjectsView.swift `openLine` (scope_units rerun at 345bef32ee and HEAD); the Swift
blobs of jobs 0402, 0409 and 0412 equal HEAD's. Her Lows, for the next session:
- L1 ProjectSetup.swift:266-268,281: no test pins that a newer reload supersedes or cancels the `mainImports` read, or
  the repeated-output dedupe (`lastRuns` has testASupersededReadIsCancelled; this read has no counterpart).
- L2 ProjectSetup.swift:485-488: deleting `ProjectMainImportBadge` from the card fails no test (its PNGs are owed).
- L3 ProjectSetup.swift:1082: the seed's `else { continue }` skips Tide chart's folder silently, so
  ProjectLastRunsUITests.swift:98 would pass on a missing folder again; a failed seed should be loud.

## Session 20 (personal/b2, 2026-12-14 ~8:31 AM- ET, from main at f2c134be5d, which carries session 19's 167c0cc664)

- T-0866 (partial slice): Pernille's session-19 Lows L1-L3.
  - L1: ProjectSetupModel takes a `mainImportReader` (default WidgetScriptSave.mainImport), passed to the static
    `readMainImports(_:reader:)` as `lastRunsReader` is. New ProjectLastRunsTests:
    testASupersededMainImportReadIsCancelled (the held first read is cancelled, the newer read's helper.py line 2 is
    published) and testACancelledMainImportReadStopsBetweenWidgetsAndReadsARepeatedOutputOnce (a cancelled read stops
    before widget B; [A from a, B, A from c] keeps a's import and reads a and b only). Mutants not run (queue time):
    deleting `mainImportsRead?.cancel()` should redden the first, deleting the `seen.insert` guard the second; deleting
    only the `n == mainImportsAsked` check reddens neither, since the cancel covers it.
  - L2: NOT done; red, so left out of the commit. The badge is hidden from VoiceOver, so the try was pixels: in
    testAWidgetThatImportsMainSaysSoOnItsRowAndTheLineOpensTheImport, > 20 pixels within 16 a channel of light
    statusWarning (#8F5400) in Next tide's card's top-trailing 40 pt square, 0 in Tide chart's. UI job
    J-20261214-0946-land-chk-a5ab71-1-50b9a4 (iPhone 18 Pro, iOS 27.2) found 0 on Next tide's card, though the card's
    label carried the words (the import was read). Not diagnosed: the job keeps no screenshot. Patch at
    company-scratch/T-4184-idris/s20-L2-badge-pixels.patch; next: attach the card's screenshot (keep()), then fix the
    region or colour (theme.color may not be the asset's light value; the element's frame may not be the card's).
  - L3: ProjectSeed.mainImport stops the app (preconditionFailure, "PW_SEED_MAIN_IMPORT: ...") when helper.py, the App
    Group widgets folder, a widget's send target or its sent folder cannot be written, instead of `continue`/`try?`.
- Checks: host_keep at the Swift, 50 suites on 3.9.6 and 3.13.18, 8576 tests, 0 failed. Build + touched classes
  J-20261214-0911-land-chk-a5ab71-2-435f2b (48, 0 failures; both new tests passed).
- Blocked, no commit, not re-investigated (the packet's 8:30 AM re-check): T-0678, only the iOS 26.0 and 27.0 runtimes
  exist. T-1882, waits on T-0678. T-2021, the mini is nowhere near >= 40% idle (load 13-37 this session).
- The seen PNGs (T7544_SHOTS, --here) not tried: load stayed 10-37, never idle.
- More checks: whole PyWidgetTests J-20261214-0950-land-chk-a5ab71-2-07b361 (4983 executed, 5 skipped, 0 failures;
  exit 65 from one crash, Index out of range in AIEditBackgroundTests testAStoppedRequestWithStepsDoneCarriesOn, which
  passed on its relaunch: not this change's code). Not run: the plan's 9-class ask (two exits 75; the whole target
  covers its classes); a host re-run at the final content (the UI file back to HEAD) waited for heavy slots and was
  stopped at 10:22 AM for the reply-by time; mutants of L1 and L2.
- Next: L2 (above), the seen PNGs, then T-0866's rest as in Next.

## Session 22 (copy T-4184-idris on the Mac mini, 2026-12-15 ~11:00 PM- ET, from main at 93057fbb04)

- T-0866 (partial slice, one commit): session 20's c3094f56d6 cherry-picked clean (its content was on no branch main
  holds), plus Pernille's session-20 Lows:
  - L1 (ProjectSetup.swift `readMainImports`): testACancelledMainImportRead... gains a third case, a repeated output whose
    first read finds nothing ([A from a: none, B, A from c: other.py:5]) is read once: reads a and b, publishes nothing.
  - L3 (her session-19 L2, the badge had no test): the widget card is its own view, `ProjectWidgetCard` (the body of
    ProjectGroupsSections' `card(_:)` moved unchanged), so a unit test draws it with ImageRenderer.
    testTheCardDrawsTheBadgeAtItsTopTrailingCornerOnlyWithAnImport compares the card with and without the import: > 40
    pixels differ in the top-trailing 40 pt square, none outside it, and the card is as before once the import goes.
    Compared drawing to drawing, so no theme colour is assumed (session 20's pixel try looked for #8F5400; several
    looks have statusWarning #111111, #F0F0F0 or #FFC266). Session 20's UI pixel patch is not used.
  - Mutants, one run J-20261215-2314-land-chk-a5ab71-2-25a610 (exit 65, exactly 3 failing tests): the badge line
    replaced by EmptyView reddens the card test (0 pixels changed); `seen.insert` swapped for `read[a.output] == nil`
    reddens the L1 case (reads a, b, c); the same run held T-9215's mutant (below).
- Checks: build + touched classes J-20261215-2302-land-chk-a5ab71-3-54ade4 (57, 0 failures, the cherry-pick alone); the
  plan's 9 unit classes at the final Swift J-20261215-2307-land-chk-a5ab71-5-121c65 (520 executed, 1 skipped, 0
  failures; both new tests passed); UI ProjectsUITests + AddWidgetTests J-20261215-2314-land-chk-a5ab71-3-55ccc2 (11, 1
  skipped, 0 failures).
- Not done: the seen PNGs and recording for T-4184's Done; T-0866's rest as in session 14's Next.
{% endraw %}

</div>
