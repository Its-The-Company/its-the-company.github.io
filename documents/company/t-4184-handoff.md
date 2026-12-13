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

- T-0866's rest (Maren's st.main and con.refresh.fail are in, session 14): `st.main`'s Widget-row form (a tap opens
  the file at the import); `con.part.notsent` (still DRAFT C51); the refusal clock on a placed widget, not seen on the
  Simulator (needs a person, a phone or the runner); Maren to rule on Ines's "Fix the cause" Low. Where the row's warning sits is now T-8376
  (Maren); T-0866 needs it.
- Pernille's session-14 Lows L1-L3: done in session 15 (below); her once-per-merge review passed (record 5304e62eab).
- Her session-15 Low (copy-card-pending.md: Idris's update inside Maren's paragraph): done in session 16 (below).
- Session 13's two mutants each red alone: done in session 16 (below).
- Blocked steps: T-0678 (no iOS 18 runtime; no ruling on app-side taps), T-4280 (T-4494), T-1882 (T-0678),
  T-2021 (n >= 20 warm and cold gate runs on the mini).
- The feature's own Done when (seen on the iPhone 17e Simulator: editor to placed widget, a helper change, the
  Shortcuts picker) is the merge's Simulator run.

## Next

T-0866 stays open (partial) and now waits on T-8376 (Maren: where the stale-import warning sits on a widget card or its
Last runs row; T-0866's Links say `needs T-8376`, so the packet gives 0 steps until it merges). When it has: the row form
(session 15's list, still true): `ProjectSetupModel` runs `WidgetScriptSave.mainImport` for each widget output on reload,
the line drawn with the warn glyph (11.11's a11y) where Maren says, a tap routed as `.fileLine(file, line:)`
(WidgetTapRouting.swift:229, AppShell's `openAt`), a test, and the look. Then the blocked steps as their blockers clear
(T-0678, T-4280, T-1882, T-2021: see Left).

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
{% endraw %}

</div>
