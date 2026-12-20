---
layout: "default"
title: "T-10725: sweep of the open board (outdated, done and overlapping lines)"
section: "documents"
description: "For an Investor #503 c7887975561 (8:57 AM ET 12-20) and his P0 at 1:09 PM ET 12-20 (#503 c7891856870). Written by Ines in her copy, 12-20 from about 2:48 PM ET, against main at 1c29351d4b. The coordinator applied the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-10725-board-sweep.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/T-10725-board-sweep.md</code></span></div><h1>T-10725: sweep of the open board (outdated, done and overlapping lines)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For an Investor #503 c7887975561 (8:57 AM ET 12-20) and his P0 at 1:09 PM ET 12-20 (#503 c7891856870).
Written by Ines in her copy, 12-20 from about 2:48 PM ET, against main at 1c29351d4b. The coordinator applied the company's part after Wrenna's two reviews (see Results); the rest
waits on the Investors. Times are ET.

## Results (Ines, 3:37 PM ET 12-20)

Where this section disagrees with anything below it, this section wins. The text below is kept as written.

**Applied by the company, on main (31 closed, 3 moved):**
- 57a999ccb0 (Wrenna's first review): closed T-7734 and T-7467 (done) and T-8365 (overtaken); retitled
  T-0047; moved T-0479 and T-0703 to P1; notes on T-7939, T-7274 and T-8132.
- 9bd88132cb (Wrenna's second review, slices 3 to 6): 28 closed. 17 were repeats folded into a surviving
  line: 10 MacBook job repeats, T-8375 into T-8372, and 6 timeouts into T-10688. Another 10 never ran,
  because on 12-15 the test Mac could not start its Simulator, and 1 had expired (T-8041). The commit also
  added 20 notes and 1 link, and made 1 move (T-7274 to P1).
- Both folds held at the first review stay two lines: T-8967 and T-8698, and T-8481 and T-10439.

**Kept out on Wrenna's second review (4):**
- T-8251: it still measures the halves merges, per T-7796's Result. It should get a note for Odalys, not a
  tick; that note is not on main yet (see Left).
- T-8165: its 12-20 recheck failed on AIEditChatUITests, not the HomeScreenGrid test, so it is not the
  failure I grouped it with.
- T-0678 (a T-4181 refresh-tap step, Investor #41) and T-8415 (from the Investors' 12:31 AM ET 12-13
  typed <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>) cite the Investors, so both go on the card under "For the Investors". Both stay proposals
  to move to P1; neither theme (Phone widgets, Shortcuts and icon packs) is in an active path. The card notes
  that T-0678 is a 1.0 widget-tap step, so the Investors can strike it to keep it at P0.

**The P0 count, corrected.** I wrote "152 of the 588 open lines are P0", and that was wrong. At 0a4cfaa54d,
202 of 583 open lines were P0 by my count (Wrenna's: about 201), 51 of them failed-MacBook-job lines.
My slice 6 classes left those 51 out. After 9bd88132cb ticked 26 P0 lines, main has 173 P0 of 552 open
lines (my count, 3:37 PM ET).

**Waiting on the Investors:** the card ops/requests/t10725-sweep-card.md. It holds:
- 11 closes and 4 folds;
- the 4 community sharing links to T-10454;
- 22 moves from P0 to P1 (slice 6's 20, plus T-0678 and T-8415);
- the order of T-8788 and T-8746;
- the question about the 8 display-only P0 process lines.

Wrenna's dependency check: ticking T-10496 also frees T-10713 and T-10508, and ticking T-8100 frees T-8105.

**Left:**
- A one-by-one read of the Investor-cited lines where no check flagged anything (slice 5).
- Two same-pattern pairs, not yet judged: T-10640 and T-10697, and T-8410 beside T-8372.
- The note on T-8251 for Odalys (it still measures the halves merges, per T-7796's Result).
- T-10453 (mine): the theme-based P0 moves once the card is answered, and the triage of the failed-job
  lines to P2.

## Counts so far (slices 1, 2 and the first part of 3)

- Closed by the company: 4. Done 2 (T-7467, T-7734; T-7734's tick also frees T-7791, which needs it),
  overtaken 2 (T-8365, T-2938).
- Folded by the company: 14. Two pairs of the same fix (T-8372, T-8967) and 12 repeated MacBook job failures.
- Moved 2 (T-0703, T-0479 beside T-10613 at P1), retitled 1 (T-0047), notes 3 (T-7939, T-7274, T-8132) plus
  11 on the surviving lines of the folds.
- For the Investors: 8 lines (2 folds: T-4280, T-8791; 6 done: T-8767, T-8034, T-8137, T-10496, T-7466,
  T-8360), one order question (T-8788 and T-8746) and one question about P0.
- Left: see the last section. The Investor-cited lines of the top block and the last block were checked
  only against merge records and for the overlaps named here, not read one by one.

## How each line was judged

- **Done** only when its Done when is met on main: a merge record in ops/metrics/merge.jsonl with result
  "merged" whose head is an ancestor of HEAD, a work commit whose subject starts "T-NNNN Name:", and the
  Done when's file, text, test or pictures present now (and not already there at the line's Base). A test file
  that exists, a board note, a Records commit or an app-features sync is not evidence. The done-note names
  the workers who did the work and their commit, never Ines.
- **Overtaken** when what it asks for is already on main from other work, or its premise is no longer true.
  The tool has no withdraw mode, so an overtaken line is ticked with "no commit" and a Plain that says it
  was closed without new work, the form the archive already uses ("... no longer needs a fix").
  **Side effect, for the coordinator to weigh:** tools/report_facts.py reads such a tick as finished, not
  withdrawn. The Plain says why, so a reader of the report can tell; the counts will not.
- **Duplicate**: the survivor carries the other's Links and Investor citations (a `note` on the survivor),
  then the duplicate is ticked "no commit" saying where its work lives. The Supersedes field is not used:
  it refuses every Investor-cited line, and most overlaps here are Investor-cited.
- A line that cites an Investor message is never closed here; it is listed under "For the Investors".
  My first pass over-counted these (a match on "an Investor's iPhone" in a Done when); only lines I would
  close or fold are listed.
- Lines with work commits today (12-20) are left alone: the coordinator's current round may hold them.

Commands are double-quoted with no dollar signs, backticks or exclamation marks; the prefix is the bare ID.

## Slice 1: the named sections (board lines 210 to 373)

Sections: Lock in button and Continuous operations improvement (no open lines), Investor site request (3),
Build: pywidget (103), Priority: the site and Site v2 (6), Company tools (10), Next (14). 136 open lines read
in a compact view (ID, owner, priority, Investor citation, Links, Done when), each checked against the merge
records and the work commits, and the candidates read whole.

## Slice 2: the top block (board lines 2 to 209)

193 open lines. Read whole: the 49 without an Investor citation, and those of the 33 with a merged gate
record. The Investor-cited rest were checked by title for overlaps only. 33 have a merged gate record; nearly all are Investor-cited Builder,
designer, Gallery and theme work, or feature umbrellas, or had commits today. The entries below marked
"slice 2" come from it. Of its non-Investor lines, one is overtaken (T-2938) and one is runnable now (T-7274).
The rest of the non-Investor lines have no work on main and stay as they are.

## Review changes (Wrenna's review of 327f7a41f9, applied on main at 57a999ccb0)

The coordinator applied the ticks for T-7734, T-7467 and T-8365, the title for T-0047, the moves for T-0479 and
T-0703, and the notes for T-7939, T-7274 and T-8132. Where this section disagrees with an entry further down,
this section wins. The earlier text is kept as it was.

- **T-2938: close dropped. My reason was wrong.** I wrote that givesWay is nowhere in pywidget/ios. It is:
  `func givesWay` has been in pywidget/ios/Shared/ExtensionLane.swift since f501acb86c (11-04, T-2031 to
  T-2034), in its T-2037 form. My grep listed only the first three files it matched, and all three were docs.
  What does hold on main: the commit to review, 29b7d61651 (T-2048's shared gather window), is only on
  personal/b24, not on main. The line stays open, with a note:

      python3 tools/board_tick.py note T-2938 "T-10725 sweep (Ines 12-20): 29b7d61651 is only on personal/b24, not main; main has givesWay in its T-2037 form. Review it only if that branch is to land; otherwise close this with the branch."

- **T-8372 and T-8375: direction reversed.** T-8375's own note says it was added in error and should be folded
  into T-8372. T-8372 keeps its <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> work (refs/archive/parked/b3/20261213-165035-59266) and its "part of
  T-4183" link. Replaces the T-8372 commands in "Folded: two lines for the same fix":

      python3 tools/board_tick.py note T-8372 "T-10725 sweep (Ines 12-20): carries T-8375 (same Units fault, added in error 12-12, its own note): decide what device means (the phone's measurement system) and make the Units row and the widget use it; shot pywidget/app-guide-shots/t4468-4-distance-setup.png."
      python3 tools/board_tick.py T-8375 "(Ines, no commit; ws: widgets) Plain: Closed as a repeat: the same Distance settings bug, where the units row shows miles while the widget shows kilometres, is tracked on one line instead of two. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-8372, as T-8375's own note asked; T-10725 sweep."

- **T-8967 and T-8698: both kept.** T-8698's Targets leave out BuilderAnimationProUITests.swift, and T-8967 is a
  different race (the switch read before the stored value loads). That fold and its two commands are withdrawn.
- **T-8481 and T-10439: both kept.** They fail at different lines of
  BuilderCodeViewUITests/testClaudesChangedLinesAreMarkedAndTheCardLinksToThem (465, a scroll; 59, a tap), so
  they are not one failure. Its note on T-10439 and its tick of T-8481 are withdrawn. That leaves 8 of the 9
  MacBook groups, with 11 ticks.
- **Order.** Every fold tick cites this plan as its Evidence, and a tick refuses that path until the plan is on
  main. So this plan merges first, after the next slice. The 8 MacBook groups, T-8375 and the slice 4 folds go
  after it.
- **T-7791** (Check the narrower Edit Widget search still picks premades) needed T-7734. T-7734 is ticked, so
  T-7791 is runnable now. Nothing to apply.

## Slice 3, first part: "(before the first heading)" (board lines 374 to the end)

267 open lines. Read this time: the 32 lines with a merged gate record, the 121 lines with no Investor
citation, and the 53 "Fix the failed MacBook job" lines that tools/runner_watch.py adds, grouped by the test
that actually failed. Their titles name the first class of the test part, not the failing test, so one
failure seen on several nights became several lines with different titles. Entries from it say "slice 3".

## Closed, merged and moved

### Done on main (tick)

- **T-7467** Send a Builder edit to its placed widget (Odalys, P1, no Investor citation). Done: merged
  12-06 6:01 AM at 1a93d8b172 with suites, app-host, app-unit-tests and review green (merge.jsonl); the send is
  pywidget/ios/App/Builder/BuilderWidgetSend.swift with BuilderWidgetSendTests.swift (68112e2bd6, f22adae336,
  Pernille's review 1a93d8b172), and documents/app/widgets-on-home-screen.md says it (c40fd92e96).

      python3 tools/board_tick.py T-7467 "(Odalys+Idris, 1a93d8b172; ws: widgets) Plain: A change made in the widget Builder now reaches the copy of that widget already on the Home Screen, so people see their edit there without opening the code editor. Evidence: pywidget/ios/Tests/BuilderWidgetSendTests.swift. Detail: merged 12-06 with app unit tests and review green; closed in the T-10725 sweep."

- **T-7734** See a failed Builder widget's mark on the Home Screen (Idris, P2). Done: merged 12-08 10:36 AM at
  7fc587d71b, all four checks green; FailedBuilderMarkUITests (c3c5a9f838) placed it at Small and Medium,
  and the six shots were looked at and named in documents/app/widget-refresh-mark.md and screens.md,
  "Seen on the Home Screen (T-7734, 2026-12-08)".

      python3 tools/board_tick.py T-7734 "(Idris, 7fc587d71b; ws: widgets) Plain: A Builder widget whose script fails now shows its red mark in the bottom corner, clear of the refresh button, and pictures of it on the Home Screen at two sizes were taken and checked. Evidence: documents/app/widget-refresh-mark-seen. Detail: merged 12-08 with all checks green; closed in the T-10725 sweep."

### Overtaken (tick, no commit)

- **T-8365** Count the new main thread in the Investor waits check (Odalys, P2; "Investor" is in its title
  only, it cites no Investor message). Its premise does not hold: tools/investor_waits.py main_threads()
  reads ops/main_thread.json's current thread (503 since 12-11) and its past ones, added in e7f1d28109
  (T-6474, 11-30), before this line was written at Base 5b7f417fd7 (12-12). The hard-coded {39, 41, 325} is
  only the fallback when that file cannot be read.

      python3 tools/board_tick.py T-8365 "(Ines, no commit; ws: operations) Plain: Closed without new work: the check that lists lines waiting on an Investor already reads the current main thread from its settings file, so the fix this line asked for was on main before it was written. Evidence: tools/investor_waits.py. Detail: main_threads() since e7f1d28109 (11-30); T-10725 sweep."

- **T-2938** Review the shared wait for the widget burst (no owner, no Investor citation; slice 2). It asks
  for an independent review of Idris's 29b7d6165 (T-2048, 11-06). That commit is not on main
  (`git merge-base --is-ancestor 29b7d6165 HEAD` fails), and the code it reviews (gatherUntil, givesWay in
  ExtensionLane) is nowhere in pywidget/ios today: only in old reviews and the archived ADR-007. There is
  nothing left to review.

      python3 tools/board_tick.py T-2938 "(Ines, no commit; ws: widgets) Plain: Closed without new work: the review was of a change to how widgets share a wait during a burst of refreshes, and that change never reached the app, so there is no code left to review. Evidence: pywidget/docs/reviews/t2043-pernille.md. Detail: 29b7d6165 is not an ancestor of main; T-10725 sweep."

### Folded: two lines for the same fix (slice 3)

- **T-8372 into T-8375** (Idris, P2 both; no Investor citation, nothing links to either). Both say Distance's
  Units row shows Miles while the widget draws kilometres because the default "device" is not one of the
  options. T-8375 is the wider one (decide what "device" means, make both sides use it); it takes T-8372's
  test (PremadePageUITests reads the Units row matching the widget).

      python3 tools/board_tick.py note T-8375 "T-10725 sweep (Ines 12-20): carries T-8372 (same bug, from T-4183's 12-12 run, ops/runs/xcodebuild-20261212-180214.log); its Done when adds T-8372's test: PremadePageUITests Distance reads the Units row matching the units the widget draws."
      python3 tools/board_tick.py T-8372 "(Ines, no commit; ws: widgets) Plain: Closed as a repeat: the same Distance settings bug, where the units row shows miles while the widget shows kilometres, is tracked on one line instead of two. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-8375; T-10725 sweep."

- **T-8967 into T-8698** (Idris, P3 and P2; no Investor citation, nothing links to either). T-8698 makes every
  UI test that turns Developer mode's Unlock Pro on put it back; T-8967 is the same leak in
  BuilderAnimationProUITests (unlockProOff can skip its tap before the stored value loads). One fix, one line.

      python3 tools/board_tick.py note T-8698 "T-10725 sweep (Ines 12-20): carries T-8967: BuilderAnimationProUITests.unlockProOff (lines 58-67) can read 0 before the stored tester.pro.unlock loads and skip its tap; use GalleryUITests.unlockProOff there too (Pernille's review of 89682ca604)."
      python3 tools/board_tick.py T-8967 "(Ines, no commit; ws: widgets) Plain: Closed as a repeat: one test that can leave the Pro switch on is covered by the line that makes every such test switch it back off. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-8698; T-10725 sweep."

### Folded: the same MacBook test failure on several nights (slice 3)

Each group failed the same test in nightly ("no task, by daily") jobs on different nights. The newest line
stays open and gets a note naming the older jobs; the older lines are ticked "no commit" as repeats. None of
them cites an Investor, and the newest keeps the auto-tick tools/runner_watch.py gives it. 12 lines close, 9
stay. The other 21 failed-job lines did not parse into the same form and are left for the next slice.

- **BuilderTextFitUITests/testAPremadesLongTitleFitsItsBlock** failed in 3 daily jobs; survivor **T-10123** (J-20261217-0437-xc-test, 12-17 5:06 AM); folded: T-8167 (J-20261211-0257-xc-test), T-9164 (J-20261214-0451-xc-test).

      python3 tools/board_tick.py note T-10123 "T-10725 sweep (Ines 12-20): carries the same failure of BuilderTextFitUITests/testAPremadesLongTitleFitsItsBlock from earlier daily jobs: T-8167 (J-20261211-0257-xc-test), T-9164 (J-20261214-0451-xc-test)."
      python3 tools/board_tick.py T-8167 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-10123 (BuilderTextFitUITests/testAPremadesLongTitleFitsItsBlock); T-10725 sweep."
      python3 tools/board_tick.py T-9164 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-10123 (BuilderTextFitUITests/testAPremadesLongTitleFitsItsBlock); T-10725 sweep."

- **GalleryUITests/testADotTurnsThePage** failed in 3 daily jobs; survivor **T-8480** (J-20261213-0412-xc-test, 12-13 5:09 AM); folded: T-8173 (J-20261211-0357-xc-test), T-8336 (J-20261212-0253-xc-test).

      python3 tools/board_tick.py note T-8480 "T-10725 sweep (Ines 12-20): carries the same failure of GalleryUITests/testADotTurnsThePage from earlier daily jobs: T-8173 (J-20261211-0357-xc-test), T-8336 (J-20261212-0253-xc-test)."
      python3 tools/board_tick.py T-8173 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-8480 (GalleryUITests/testADotTurnsThePage); T-10725 sweep."
      python3 tools/board_tick.py T-8336 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-8480 (GalleryUITests/testADotTurnsThePage); T-10725 sweep."

- **BuilderListUITests/testAListDrawsOneRowPerItemOnTheCanvas** failed in 3 daily jobs; survivor **T-9162** (J-20261214-0319-xc-test, 12-14 4:39 AM); folded: T-8327 (J-20261212-0208-xc-test), T-8482 (J-20261213-0512-xc-test).

      python3 tools/board_tick.py note T-9162 "T-10725 sweep (Ines 12-20): carries the same failure of BuilderListUITests/testAListDrawsOneRowPerItemOnTheCanvas from earlier daily jobs: T-8327 (J-20261212-0208-xc-test), T-8482 (J-20261213-0512-xc-test)."
      python3 tools/board_tick.py T-8327 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-9162 (BuilderListUITests/testAListDrawsOneRowPerItemOnTheCanvas); T-10725 sweep."
      python3 tools/board_tick.py T-8482 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-9162 (BuilderListUITests/testAListDrawsOneRowPerItemOnTheCanvas); T-10725 sweep."

- **HomeScreenGridUITests/testHomeScreenIconGridMatchesTheTable** failed in 2 daily jobs; survivor **T-8355** (J-20261212-0509-xc-test, 12-12 5:39 AM); folded: T-8165 (J-20261211-0207-xc-test-2).

      python3 tools/board_tick.py note T-8355 "T-10725 sweep (Ines 12-20): carries the same failure of HomeScreenGridUITests/testHomeScreenIconGridMatchesTheTable from earlier daily jobs: T-8165 (J-20261211-0207-xc-test-2)."
      python3 tools/board_tick.py T-8165 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-8355 (HomeScreenGridUITests/testHomeScreenIconGridMatchesTheTable); T-10725 sweep."

- **AIEditSettingsUITests/testAKeySavedWithProCanBeRemovedWithoutPro** failed in 2 daily jobs; survivor **T-9163** (J-20261214-0405-xc-test, 12-14 4:44 AM); folded: T-8352 (J-20261212-0354-xc-test).

      python3 tools/board_tick.py note T-9163 "T-10725 sweep (Ines 12-20): carries the same failure of AIEditSettingsUITests/testAKeySavedWithProCanBeRemovedWithoutPro from earlier daily jobs: T-8352 (J-20261212-0354-xc-test)."
      python3 tools/board_tick.py T-8352 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-9163 (AIEditSettingsUITests/testAKeySavedWithProCanBeRemovedWithoutPro); T-10725 sweep."

- **BuilderCodeViewUITests/testClaudesChangedLinesAreMarkedAndTheCardLinksToThem** failed in 2 daily jobs; survivor **T-10439** (J-20261219-0557-xc-test-2, 12-19 12:01 PM); folded: T-8481 (J-20261213-0512-xc-test-2).

      python3 tools/board_tick.py note T-10439 "T-10725 sweep (Ines 12-20): carries the same failure of BuilderCodeViewUITests/testClaudesChangedLinesAreMarkedAndTheCardLinksToThem from earlier daily jobs: T-8481 (J-20261213-0512-xc-test-2)."
      python3 tools/board_tick.py T-8481 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-10439 (BuilderCodeViewUITests/testClaudesChangedLinesAreMarkedAndTheCardLinksToThem); T-10725 sweep."

- **BuilderGaugeValueUITests/testACircularGaugeDrawsItsBoundValueInside** failed in 2 daily jobs; survivor **T-9976** (J-20261216-0411-xc-test, 12-16 5:00 AM); folded: T-9165 (J-20261214-0451-xc-test-2).

      python3 tools/board_tick.py note T-9976 "T-10725 sweep (Ines 12-20): carries the same failure of BuilderGaugeValueUITests/testACircularGaugeDrawsItsBoundValueInside from earlier daily jobs: T-9165 (J-20261214-0451-xc-test-2)."
      python3 tools/board_tick.py T-9165 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-9976 (BuilderGaugeValueUITests/testACircularGaugeDrawsItsBoundValueInside); T-10725 sweep."

- **BuilderBindingsUITests/testASettingChangesTheValueSymbolFormatAndWhatShows** failed in 2 daily jobs; survivor **T-10120** (J-20261217-0351-xc-test-2, 12-17 4:31 AM); folded: T-9971 (J-20261216-0311-xc-test).

      python3 tools/board_tick.py note T-10120 "T-10725 sweep (Ines 12-20): carries the same failure of BuilderBindingsUITests/testASettingChangesTheValueSymbolFormatAndWhatShows from earlier daily jobs: T-9971 (J-20261216-0311-xc-test)."
      python3 tools/board_tick.py T-9971 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-10120 (BuilderBindingsUITests/testASettingChangesTheValueSymbolFormatAndWhatShows); T-10725 sweep."

- **LaneReadoutUITests/testTheStripSaysWhereTheWidgetRunsForBothLanesAndEachSource** failed in 2 daily jobs; survivor **T-10124** (J-20261217-0507-xc-test, 12-17 5:42 AM); folded: T-9977 (J-20261216-0426-xc-test).

      python3 tools/board_tick.py note T-10124 "T-10725 sweep (Ines 12-20): carries the same failure of LaneReadoutUITests/testTheStripSaysWhereTheWidgetRunsForBothLanesAndEachSource from earlier daily jobs: T-9977 (J-20261216-0426-xc-test)."
      python3 tools/board_tick.py T-9977 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: the same test failed again in a later nightly run, and that later failure is the one line kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: same failure as T-10124 (LaneReadoutUITests/testTheStripSaysWhereTheWidgetRunsForBothLanesAndEachSource); T-10725 sweep."

### Checked, kept open, with a note

- **T-7939** Make the Day phases widget match its frames (Pernille, P1). The five frame fixes merged 12-09
  5:35 PM (work 9d9132b394, merge head 4a5238fee7, app-host and review green). Not ticked: the midnight
  timeline entry joined to it at 3:02 PM that day, after the work commit, is not shown done.

      python3 tools/board_tick.py note T-7939 "T-10725 sweep (Ines 12-20): the five frame fixes merged 12-09 (9d9132b394, merge 4a5238fee7); only the joined midnight timeline entry is left to check before the tick."

- **T-6741** Build the Builder's canvas on the live widget (Idris, P1): canvas merged 12-02 (6e9728fdbb);
  the seen part waits on #425, so it stays.
- **T-0047** Add the privacy strings for location and motion (P3). Location and motion strings are in
  pywidget/ios/project.yml (lines 299, 302); stat() landed in T-0036. Only NSLocalNetworkUsageDescription is
  left, and it is still needed: scripts can reach a home server, and pywidget/docs/research/C2-device-api.md
  s1.4 says the string ships in v1. The title no longer says what is left.

      python3 tools/board_tick.py title T-0047 "Add the local network privacy string"

- **T-7274** Run Edit with AI previews inside the preview sandbox (Pernille with Idris, P0; slice 2). Its
  handoff (af6885ad36, 12-11) says part 2 waits on an iPhone; the company iPhone SE exists now, beside
  T-10581 (the AI preview's project copy on phones).

      python3 tools/board_tick.py note T-7274 "T-10725 sweep (Ines 12-20): part 2 waited on an iPhone; the company iPhone SE runs app tests now (T-10496), so it is runnable; take it with T-10581 in one phone session."

- **T-8132** Judge unknown-owner SSD scratch folders by content (Odalys, P2; slice 3). Merged 12-13
  (67332ed779) after two of Pernille's reviews, but the commits add disk_sweep.py's idle pass, and its Targets
  name tools/disk_keeper.py. Odalys says whether the idle pass covers it, then ticks it or keeps it.

      python3 tools/board_tick.py note T-8132 "T-10725 sweep (Ines 12-20): 9d05b46d44..67332ed779 (12-13, merged) clear unused SanDisk folders through disk_sweep.py idle; Odalys to say whether that covers this line, then tick it or keep it."

- **T-7161** Turn on Claude Code's Opus advisor and measure it (Odalys, P1; an Investor #325 c7401866202).
  Its Done when is met (tools/personal_tick.sh holds "--advisor opus" since 72fb17a63c, 12-10, not at Base),
  but T-8045 and T-8049 are "part of T-7161", so a tick is refused while they are open, and the measurement
  half has not been posted. Kept open, no command.
- **T-8045** Check the advisor reaches subagents and the remaining launches (Odalys, P2). The word in its
  Done when is in research/inbound/2026-12-10-claude-code-advisor.md only because the saved page quotes
  Anthropic's docs; nothing shows the check was run, and "the remaining launches" is not addressed. Kept open.

### Moved (runnable now, or ready for the phone)

The queue is P0 first, then board order within a priority, so only these change what is taken next.

- **T-0703** Read time zone data in the extension on a phone (Pernille, P3). It waited for a device; the
  company iPhone SE runs app tests now (T-10496's xc_run.sh --device). ops/plans/T-6663-device-tests.md s5 lists it among
  the checks that move to the SE, which T-10613 sorts; one phone read, best done in the same device session as T-10613 (the Investors' "run the open iPhone checks", P1).

      python3 tools/board_tick.py move T-0703 --before T-10613 --prio 1

- **T-0479** Check VoiceOver and text size on a real iPhone (Idris, P2, "after a device exists"). The device
  exists; VoiceOver and Dynamic Type are checks App Review and buyers notice. Beside T-10613 for the same
  session. (It cites an Investor ruling; a move is not a close.)

      python3 tools/board_tick.py move T-0479 --before T-10613 --prio 1

- No move needed, noted for the next sessions: T-8421, T-8422, T-8449 and T-8450 needed T-8088 (ticked
  12-20 2:12 AM), and T-7626 needed T-7117 (ticked 12-10; its week ran out 12-17), so all five are runnable now
  at P2. T-8422 (the StoreKit cut's page and its asking path) is on the money path and should be the first
  of them taken.

## For the Investors

Each of these cites an Investor message, so none is closed without your word.

- **T-4280** Run each widget in the widget or app by size (Idris, P1; an Investor #283 c6857824620).
  Proposed: fold into **T-4494** (Prove widgets move to the app by size). T-4494 says T-4280's rule is in
  code (c76347c124, 11-15) and holds everything left; T-4280's own note says "rest on T-4494". Two lines for
  one piece of work means two places for a session to start. T-4281 (show where a widget runs) "needs
T-4280"; since T-4280's rule is in code, that wait is spent, so it is re-linked first or the tick would
release it with a wait still named. Commands, once you agree:

      python3 tools/board_tick.py links T-4281 "part of T-4186"

      python3 tools/board_tick.py note T-4494 "Carries T-4280 (folded in the T-10725 sweep) and its Investor citation: an Investor #283 c6857824620 (10:46 AM 11-13, in-widget Python first, scripts too large for the widget run in the app)."
      python3 tools/board_tick.py T-4280 "(Idris, c76347c124; ws: widgets) Plain: The rule that each widget runs in the widget first and moves to the app only when it does not fit is in the app; what is left of this work is tracked on one line instead of two. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-4494 in the T-10725 sweep."

- **T-8767** Update privacy words and age rating for the canvas (Wrenna, P2; an Investor #521 c7681404405).
  Done when met: pywidget/docs/release/privacy-policy-draft.md says "public canvas" (new since Base), and
  submission-answers.md "User-Generated Content" (Wrenna, 10fe48a991 and 8fd90390ce, 12-13, merged).
  Proposed: tick.

      python3 tools/board_tick.py T-8767 "(Wrenna, 8fd90390ce; ws: app-store) Plain: The draft privacy policy and the App Store answers now cover the shared public canvas, so the age rating and privacy label match what the app lets people post. Evidence: pywidget/docs/release/privacy-policy-draft.md. Detail: T-10725 sweep."

- **T-8034** Check the six launcher premades against the Builder (Maren with Idris, P0; slice 2). Done when
  met: pywidget/docs/research/premades-builder/launcher.md holds "Verdict" (Idris's survey commit f08667f343,
  12-13, under T-4477). Proposed: tick.

      python3 tools/board_tick.py T-8034 "(Idris, f08667f343; ws: widgets) Plain: Each of the six launcher widgets was checked against what the Builder can make, with a verdict per widget saying what is missing. Evidence: pywidget/docs/research/premades-builder/launcher.md. Detail: landed with the 12-13 Builder survey; T-10725 sweep."

- **T-8137** Remove arbitrary limits from the Builder (Idris, P0; slice 2). Both parts of its Done when exist:
  pywidget/tests/builder/test_limits.py and pywidget/docs/guide/builder-limits.md (282893f675, 12-14, survey
  rounds 2 and 3). Its test passes in my copy (`python3 -m unittest tests.builder.test_limits` from pywidget/: 10 tests, OK). Proposed: tick.

      python3 tools/board_tick.py T-8137 "(Idris, 282893f675; ws: widgets) Plain: Limits in the Builder that had no reason were taken out, and every limit left is listed with why it exists, checked by a test. Evidence: pywidget/docs/guide/builder-limits.md. Detail: landed with the 12-14 survey rounds; T-10725 sweep."

- **Too many P0 lines, the biggest ordering problem on the board.** 152 of the 588 open lines are P0 (corrected in Results: 202 of 583), 80 of
  them in the top block (57 of those are app builds: the Builder survey rows T-8550 to T-8791, T-8413 to
  T-8420, the T-10079 to T-10088 editor rows, Game Center T-7993, CloudKit T-7996, the pet T-6890, the chess
  animation proof T-7005). The queue takes P0 first, then board order, so P0 no longer says what comes
  first. Proposed rule, for your word before anything moves: P0 is kept for what 1.0 needs (the Builder,
  Pages, and widget taps and buttons; crashes, data loss and App Review risks) and the process fixes you
  ordered today; the survey rows, the theme and icon-set work, Game Center, CloudKit and the community
  Gallery go to P1 or P2. With your yes, I write the full list of `move ... --prio` commands as its own slice.

- **T-10496** Run app tests on the company iPhone SE (Odalys, P1; an Investor #561 c7875661940; slice 3).
  Merged 12-19 (794e4ccc35); tests/xc_device_test.py passes in my copy (PASS 51, FAIL 0), and the phone has
  run app tests since. Proposed: tick. T-10794 (make the phone part of daily testing, P0 today) carries on.

      python3 tools/board_tick.py T-10496 "(Odalys, 794e4ccc35; ws: operations) Plain: App tests can now run on the company iPhone SE as well as on the Simulator, and a missing phone says so in one line instead of failing. Evidence: tests/xc_device_test.py. Detail: T-10725 sweep."

- **T-7466** Fold Evan's answers into the Builder code view plan (Maren with Idris, P1; slice 3). Done when
  met: pywidget/docs/research/builder-code-view.md holds "Evan's answers" (c396d53de8, 12-05). Proposed: tick.

      python3 tools/board_tick.py T-7466 "(Maren+Idris, c396d53de8; ws: design) Plain: The plan for showing a Builder widget's code now includes Evan's answers, among them Edit with AI inside the code view. Evidence: pywidget/docs/research/builder-code-view.md. Detail: T-10725 sweep."

- **T-8360** Measure the 3-copy-run trial and report it (Odalys, P1; slice 3). Done when met:
  ops/plans/T-8079-three-copy-runs.md holds "After: measured" (1852401bdc, 12-14: the wait per request rose
  from 208 to 832 s and the revert rule fired). Proposed: tick.

      python3 tools/board_tick.py T-8360 "(Odalys, 1852401bdc; ws: operations) Plain: The trial of running three test copies at once was measured: each request waited four times longer, so the trial was undone by its own rule. Evidence: ops/plans/T-8079-three-copy-runs.md. Detail: T-10725 sweep."

- **T-8791 into T-8563** (both Idris with Maren, P0). T-8563 is an Investor's own ask (#503 c7674783533,
  12-13: "drawing a shape point by point ... should be supported"); T-8791 is the same point editor from the
  widget survey (typed ruling 12-13 6:02 PM, log/rulings.md). Proposed: T-8563 carries T-8791's citation and
  its survey example (sticky-note's folded corner), and T-8791 closes.

      python3 tools/board_tick.py note T-8563 "Carries T-8791 (folded in the T-10725 sweep) and its citation: an Investor typed into a Mac mini session 12-13 18:02 (log/rulings.md), every surveyed widget Builder-friendly; example: sticky-note's folded corner (widget-survey gaps.md, fixed-path)."
      python3 tools/board_tick.py T-8791 "(Ines, no commit; ws: widgets) Plain: Closed as a repeat: drawing a shape point by point in the Builder is one piece of work, tracked on the line for the Investors' own request. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-8563; T-10725 sweep."

- **T-8788 and T-8746 overlap on the phone's calendar** (T-8788 P0 calendar events and device facts as
  Builder data, survey ruling 12-13; T-8746 P2 calendar and reminders as a ready-made source, #521
  c7681404405). Proposed: one EventKit reader, built once in T-8746, with T-8788 linked "needs T-8746" and
  its calendar part taken from it. Not a close; your word on the order, since it would make a P0 wait on a P2.

- **Two pairs from today, left alone** because the current round may hold them: T-10608 and T-10831 (both
  the main account's usage reading), and T-10713 and T-10794 (the company iPhone). Each pair should end as
  one line once the coordinator's round lands.

## Left for the next slice

- **The Investor-cited lines, read one by one:** 144 in the top block (lines 2 to 209) and 146 in
  "(before the first heading)" (lines 374 to the end). So far only their merge records and their titles
  were checked.
- **21 failed-MacBook-job lines** in forms my grouping did not parse.
- **The P0 list**, once the Investors answer the P0 question above. It includes 17 machine lines "Fix the red
  ... test" (P0 by tools/nightly_suites.py), which tick themselves when the suite passes.
- **Same-pattern lines that could be one task**, not yet judged: T-10640 and T-10697 (the same "copies made
  before launch" fix in two UI test files), and T-8410 beside T-8375 (a default unit shown unlike the one
  drawn, in Next 24 hours).
- Folds that cross sections (the phone checks in ops/plans/T-6663-device-tests.md s5 against T-10613; the
  Builder steps under T-4477) wait until every section is read.

## Slice 3, second part: the rest of the lines without an Investor citation (lines 374 to the end)

Added 12-20 from about 3:15 PM ET, after the coordinator's reply. Nothing above this heading was changed.

Of the 69 lines here that cite no Investor and are not failed-job lines, 5 have work commits (T-5964, T-6978,
T-7551, T-8132, T-9891). The others have none. They were judged by their own Until date (task-process-redesign.md:
process and tools lines carry an Until because "process and site lines outlive their reason"; app lines never
expire), what links to them, and whether main already does what they ask.

**The 17 "Fix the red ... test" lines stay P0.** tools/nightly_suites.py opened them, and each ticks itself
when its suite passes. The latest reading for 14 of them is still red on main in the 12-19 nightly run (their
notes in ops/board_notes/). The other three, T-10370, T-10371 and T-10372, have no reading yet. Seven have been
red since 12-14 or earlier (T-6978, T-7635 to T-7638, T-7765). These are the board's oldest broken things, and
the P0 slice below keeps them first.

### Expired by their own Until, nothing waiting on them (tick, no commit)

- **T-8041** Find why account a started workers with no task (Odalys, P1, Until 12-17). It asks about a single
  run of starts from 12-09 9:25 PM to 12-10 1:10 AM. tools/dispatch.py has had 31 commits since 12-10, among them
  T-7948 (12-11: one start check refuses a second start of a held task) and T-10466 (12-19: start_refusal frees
  main's working tasks). I have not checked whether either one fixes that run, so the cause may still be
  there. What holds is that its Until has passed and nothing links to it.

      python3 tools/board_tick.py T-8041 "(Ines, no commit; ws: operations) Plain: Closed without doing it: it asked why one account started empty sessions on the night of 12-09; its end date has passed, and the program that hands out work has changed in 31 commits since, so a new case would start from today's code. Evidence: ops/plans/T-10725-board-sweep.md. Detail: Until 2026-12-17 passed; T-10725 sweep."

- **T-8251** Measure the merge check run as two halves (Odalys, P2, Until 12-18). Its Done when text, "Result"
  in ops/plans/T-7796-halves.md, was already there at its Base (1f08d4fe02, 12-11 7:11 PM): T-7796 measured the
  first merge that ran as halves (1,110.8 s, green). The halves switch has been on since (ops/land_xc_halves.json
  "on": true). T-8251 wanted more merges measured, and that lapsed with its Until.

      python3 tools/board_tick.py T-8251 "(Ines, no commit; ws: operations) Plain: Closed without new work: the first merge check run as two halves was measured on 12-11 and the split has stayed on since; the further readings it asked for lapsed with its end date. Evidence: ops/plans/T-7796-halves.md. Detail: Until 2026-12-18 passed; T-10725 sweep."

### Expired, kept, with a note for the owner

Each of these still describes a real fault in a tool that is still in use. Only the date has passed. Odalys
either gives each a new Until or closes it.

      python3 tools/board_tick.py note T-8056 "T-10725 sweep (Ines 12-20): Until passed; the dispatcher still never ticks the P0 line a stuck spell opened. Odalys: a new Until, or close it."
      python3 tools/board_tick.py note T-8125 "T-10725 sweep (Ines 12-20): Until passed; a queued Xcode check can still outlive an agent's one-hour call. Odalys: a new Until, or close it."
      python3 tools/board_tick.py note T-7980 "T-10725 sweep (Ines 12-20): Until passed; mem_free.py can still shut a Simulator a pass note names. Odalys: a new Until, or close it."
      python3 tools/board_tick.py note T-8224 "T-10725 sweep (Ines 12-20): Until passed; a Read deny-rule refusal is still not counted. Odalys: a new Until, or close it."
      python3 tools/board_tick.py note T-8223 "T-10725 sweep (Ines 12-20): Until passed; the large-output rule is in ops/prompts/coordinator.md only, not in the account and report prompts. Odalys: a new Until, or close it."
      python3 tools/board_tick.py note T-8209 "T-10725 sweep (Ines 12-20): Until passed; a merge can still wait for the app turn and then be refused for a dirty main folder. Odalys: a new Until, or close it."
      python3 tools/board_tick.py note T-8210 "T-10725 sweep (Ines 12-20): Until passed; the second-seat takeover path is still untested. Odalys: a new Until, or close it."
      python3 tools/board_tick.py note T-8390 "T-10725 sweep (Ines 12-20): Until passed; the workflow collect is still slow. Odalys: a new Until, or close it."

Not touched: T-7353 (T-4187 links to it), T-8373 (T-8370 needs it) and T-5964 (T-9391 links to it; the
watcher owns it, and the 12-20 reading says free disk is 16.77 GB below its limit).

## Slice 4: the other 21 failed-MacBook-job lines

None of these cites an Investor. tools/runner_watch.py opens one line per job, and its state file means once
per job (its docstring, item 2). A line ticked here is never opened again for the same job; a new failure
on a later job opens a new line, as it should. The question from slice 3, whether a tick would come back,
is answered: no.

### Never ran: the runner could not start its Simulator on the night of 12-15 (10 lines, tick, no commit)

T-9649, T-9650, T-9657, T-9658, T-9665, T-9666, T-9673, T-9674, T-9681, T-9682: ten nightly parts between
2:19 AM and 03:18 AM on 12-15, each "ended by the runner before the job ran: could not make or find the runner's
own iPhone Simulator". No test ran, so no test failed. Nightly parts ran again on 12-16 and 12-17 (T-9964,
T-9976, T-10118, T-10123 and others record real test results from those nights), so the runner makes its
Simulator again.

      python3 tools/board_tick.py T-9649 "(Ines, no commit; ws: operations) Plain: Closed without new work: on the night of 12-15 the test Mac could not start its simulated iPhone, so these tests never ran; it has run them on later nights, so there is no failure here to fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: job never ran (12-15 runner Simulator); later nights ran; T-10725 sweep."
      python3 tools/board_tick.py T-9650 "(Ines, no commit; ws: operations) Plain: Closed without new work: on the night of 12-15 the test Mac could not start its simulated iPhone, so these tests never ran; it has run them on later nights, so there is no failure here to fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: job never ran (12-15 runner Simulator); later nights ran; T-10725 sweep."
      python3 tools/board_tick.py T-9657 "(Ines, no commit; ws: operations) Plain: Closed without new work: on the night of 12-15 the test Mac could not start its simulated iPhone, so these tests never ran; it has run them on later nights, so there is no failure here to fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: job never ran (12-15 runner Simulator); later nights ran; T-10725 sweep."
      python3 tools/board_tick.py T-9658 "(Ines, no commit; ws: operations) Plain: Closed without new work: on the night of 12-15 the test Mac could not start its simulated iPhone, so these tests never ran; it has run them on later nights, so there is no failure here to fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: job never ran (12-15 runner Simulator); later nights ran; T-10725 sweep."
      python3 tools/board_tick.py T-9665 "(Ines, no commit; ws: operations) Plain: Closed without new work: on the night of 12-15 the test Mac could not start its simulated iPhone, so these tests never ran; it has run them on later nights, so there is no failure here to fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: job never ran (12-15 runner Simulator); later nights ran; T-10725 sweep."
      python3 tools/board_tick.py T-9666 "(Ines, no commit; ws: operations) Plain: Closed without new work: on the night of 12-15 the test Mac could not start its simulated iPhone, so these tests never ran; it has run them on later nights, so there is no failure here to fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: job never ran (12-15 runner Simulator); later nights ran; T-10725 sweep."
      python3 tools/board_tick.py T-9673 "(Ines, no commit; ws: operations) Plain: Closed without new work: on the night of 12-15 the test Mac could not start its simulated iPhone, so these tests never ran; it has run them on later nights, so there is no failure here to fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: job never ran (12-15 runner Simulator); later nights ran; T-10725 sweep."
      python3 tools/board_tick.py T-9674 "(Ines, no commit; ws: operations) Plain: Closed without new work: on the night of 12-15 the test Mac could not start its simulated iPhone, so these tests never ran; it has run them on later nights, so there is no failure here to fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: job never ran (12-15 runner Simulator); later nights ran; T-10725 sweep."
      python3 tools/board_tick.py T-9681 "(Ines, no commit; ws: operations) Plain: Closed without new work: on the night of 12-15 the test Mac could not start its simulated iPhone, so these tests never ran; it has run them on later nights, so there is no failure here to fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: job never ran (12-15 runner Simulator); later nights ran; T-10725 sweep."
      python3 tools/board_tick.py T-9682 "(Ines, no commit; ws: operations) Plain: Closed without new work: on the night of 12-15 the test Mac could not start its simulated iPhone, so these tests never ran; it has run them on later nights, so there is no failure here to fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: job never ran (12-15 runner Simulator); later nights ran; T-10725 sweep."

### Timed out with WidgetKitCheckTests in the part: folded into T-10688 (6 lines)

T-10688 (Idris, P0, no Investor citation) says every nightly UI part holding WidgetKitCheckTests since 12-10
was stopped at its limit, and it sizes that part's budget. Each of these six jobs' result.json on
origin/macbook-results names WidgetKitCheckTests and ends "timeout": J-20261210-0201-xc-test-2 (T-8042),
J-20261211-0207-xc-test (T-8166), J-20261212-0308-xc-test (T-8339), J-20261213-0206-xc-test (T-8425),
J-20261214-0208-xc-test-2 (T-9161), J-20261217-0351-xc-test (T-10122).

      python3 tools/board_tick.py note T-10688 "T-10725 sweep (Ines 12-20): carries six nightly timeouts of parts holding WidgetKitCheckTests: T-8042, T-8166, T-8339, T-8425, T-9161, T-10122 (jobs 12-10 to 12-17)."
      python3 tools/board_tick.py T-8042 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: this nightly test part ran out of time because one slow test class sits in it, and the line that gives that class enough time is kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-10688 (WidgetKitCheckTests budget); T-10725 sweep."
      python3 tools/board_tick.py T-8166 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: this nightly test part ran out of time because one slow test class sits in it, and the line that gives that class enough time is kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-10688 (WidgetKitCheckTests budget); T-10725 sweep."
      python3 tools/board_tick.py T-8339 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: this nightly test part ran out of time because one slow test class sits in it, and the line that gives that class enough time is kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-10688 (WidgetKitCheckTests budget); T-10725 sweep."
      python3 tools/board_tick.py T-8425 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: this nightly test part ran out of time because one slow test class sits in it, and the line that gives that class enough time is kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-10688 (WidgetKitCheckTests budget); T-10725 sweep."
      python3 tools/board_tick.py T-9161 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: this nightly test part ran out of time because one slow test class sits in it, and the line that gives that class enough time is kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-10688 (WidgetKitCheckTests budget); T-10725 sweep."
      python3 tools/board_tick.py T-10122 "(Ines, no commit; ws: operations) Plain: Closed as a repeat: this nightly test part ran out of time because one slow test class sits in it, and the line that gives that class enough time is kept open for the fix. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-10688 (WidgetKitCheckTests budget); T-10725 sweep."

### Kept open (5 lines)

- T-7768 (12-08), T-8428 (12-13), T-9966 (12-16) and T-9987 (12-16) timed out on parts without
  WidgetKitCheckTests. They are the case T-10687 handles (a timed-out job's re-run gets a fresh limit), so its
  re-runs will tick them or show a real fault.

      python3 tools/board_tick.py note T-10687 "T-10725 sweep (Ines 12-20): four nightly timeouts without WidgetKitCheckTests wait on this re-run rule: T-7768, T-8428, T-9966, T-9987."

- T-6282 (ConsoleEditorUITests, 11-30) was red again on the 12-19 recheck
  (PremadePageUITests/testOverlapClocksTakesAPlaceOnSetupAndItsWidgetNamesIt, PremadeInputProof.swift:45).
  It is a live failure.

## Slice 5: the Investor-cited lines (top block and "(before the first heading)")

290 lines: 144 in the top block, 146 in the last. None is closed by us. What I did with each, and what I did not:
each was checked against the merge records, the evidence its Done when names (and whether that evidence was
already there at its Base), the work commits naming it, its theme and path in ops/plans/themes.json, what links
to it, and an overlap score of its title and first 600 characters against every other open line. I read the
lines where a signal fired, up to the part that settled the question (often not the whole line). Lines where
no signal fired were not read one by one. A person reading every one of them may still find a fold I missed.

### Done on main, for the Investors to close (5)

Each landed through someone else's commit and was never ticked. Four arrived in the 12-14 integration commit
282893f675 ("Builder survey rounds 2 and 3 land on main as plain commits"); that is why no commit names them.

- **T-7464** Draw the Builder mockups again with a resizable preview (Maren with Idris, P0; ruling #325
  c7485325751). "Resizable preview" is in pywidget/docs/design/builder-layout-2.md since a4c09631a5 (12-05,
  "T-7464 Maren:", merged 12-05 11:25 PM).

      python3 tools/board_tick.py T-7464 "(Maren+Idris, a4c09631a5; ws: design) Plain: The Builder mockups were drawn again with a preview you can resize between usual, expanded and folded sizes, with its size handle. Evidence: pywidget/docs/design/builder-layout-2.md. Detail: merged 12-05; T-10725 sweep."

- **T-8099** Check that no iOS API gives an app the wallpaper (Idris, P2): "## Wallpaper limit, read (T-8099,
  Idris with Maren, 2026-12-13)" in ops/plans/T-6961-handoff.md, from Apple pages saved signed out.

      python3 tools/board_tick.py T-8099 "(Idris+Maren, 282893f675; ws: research) Plain: Apple's own pages were read to confirm that no part of iOS lets an app read the person's wallpaper, which is why the Invisible background starts from a screenshot. Evidence: ops/plans/T-6961-handoff.md. Detail: section Wallpaper limit, read; T-10725 sweep."

- **T-8100** Settle which frame a wallpaper piece must fill (Idris, P2): "### The frame a widget draws in" in
  documents/app/home-screen-layouts.md ("a widget draws 2 points inside SpringBoard's frame on every side").

      python3 tools/board_tick.py T-8100 "(Idris, 282893f675; ws: widgets) Plain: It is settled, and written down, exactly which area of the screen a widget covers, so a cut piece of the wallpaper lines up with the Home Screen around it. Evidence: documents/app/home-screen-layouts.md. Detail: section The frame a widget draws in; T-10725 sweep."

- **T-8110** Write the Invisible background's page and diagram (Idris with Maren, P2): "## How to set it up
  (T-8110)" in documents/app/invisible-background.md.

      python3 tools/board_tick.py T-8110 "(Idris+Maren, 282893f675; ws: design) Plain: The app guide now has a page that walks a person through setting up an invisible widget background, step by step. Evidence: documents/app/invisible-background.md. Detail: section How to set it up; T-10725 sweep."

- **T-8096** Plan animated code-drawn premades and dynamic themes (Maren with Idris, P1): "## Recommendation"
  in ops/plans/T-8096-animated-premades.md (one Pattern layer and two data pieces, one Gallery folder).

      python3 tools/board_tick.py T-8096 "(Maren+Idris, 282893f675; ws: design) Plain: The plan for animated, code-drawn ready-made widgets is written, with a recommendation: one new drawing layer and two data pieces rather than a theme option. Evidence: ops/plans/T-8096-animated-premades.md. Detail: section Recommendation; T-10725 sweep."

Not proposed, although their file is there: T-8247 (its Done when also needs the frames posted on #503), T-9065
(needs a land:xc test), T-5462 ("Device run" was there at Base and is from the Simulator), T-6705 (also needs a
#361 post), and T-7406, T-8943, T-8908 and T-9506 (work today; the current round may hold them).

### Folds for the Investors (2)

- **T-7839 into T-9429.** Both aim for every Gallery premade to open as a Builder design on Layers. T-7839 is
  P1 (an Investor #325 c7541723391, 12-09, build 16); T-9429 is P0 (#503 c7716815902, 12-14, "installing them
  still doesn't show the Builder as an option"). Both are in path 1 ("Every premade is a Builder design"), and
  T-9429's Done when (every listed premade opens in the Builder and draws as its Python does) covers T-7839's.
  Nothing links to T-7839.

      python3 tools/board_tick.py note T-9429 "Carries T-7839 (folded in the T-10725 sweep) and its citation: an Investor #325 c7541723391 (12:45 AM ET 12-09, build 16: every premade has Layers enabled and editable by default), in T-7158's order."
      python3 tools/board_tick.py T-7839 "(Ines, no commit; ws: widgets) Plain: Closed as a repeat: making every ready-made widget open as an editable Builder design is one piece of work, tracked on the newer line that already covers it. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-9429; T-10725 sweep."

- **T-8101 into T-8656.** T-8656 measures the Home Screen grid on every iPhone size on iOS 27 (step 6 of
  home-screen-designer.md, #503 c7678006924); T-8101 measures one of those sizes, 393 x 852 pt (#325 c7372164600,
  Evan's picture). Nothing links to T-8101.

      python3 tools/board_tick.py note T-8656 "Carries T-8101 (folded in the T-10725 sweep) and its citation: an Investor #325 c7372164600; 393 x 852 pt (Evan's picture research/inbound/325/20261203T082137-IMG_7387.png) is one of the sizes."
      python3 tools/board_tick.py T-8101 "(Ines, no commit; ws: widgets) Plain: Closed as a repeat: measuring the Home Screen grid for one iPhone size is part of the line that measures it for every size. Evidence: ops/plans/T-10725-board-sweep.md. Detail: folded into T-8656; T-10725 sweep."

Overlaps read and kept as two lines: T-0678 and T-8943 (the 12-14 ruling T-9239 rewrote T-0678's Done when to
its own Simulator test), T-8414 and T-7107 (from data, against by hand), T-7912 and T-8097 (compiler, against
the picker), T-7003 and T-8025 (Python premade, against the Builder), T-7410 and T-8097 (T-8097's Done when does
not include the canvas switching sizes), and the test-widget family T-5658 to T-5664 (one widget each).

### Community sharing waits on its design (for the Investors)

Jeremy, #503 c7872656293 (1:41 PM ET 12-19): community sharing is "a step that we put a lot of thought into
later, add this after premades", and themes.md step 3 says its lines wait on T-10454. No line links to T-10454,
and at 2:10 PM on 12-19, 8 Community sharing lines were in main's record of work in hand. Linking the roots
holds the whole chain (T-8862 to T-8871 and the desk T-8866 wait on T-8861):

      python3 tools/board_tick.py links T-8861 "part of T-4477; needs T-8859, T-8860, T-10454"
      python3 tools/board_tick.py links T-8764 "part of T-4477; needs T-7996, T-7997, T-10454"
      python3 tools/board_tick.py links T-8765 "part of T-4477; needs T-10454"
      python3 tools/board_tick.py links T-8766 "part of T-4477; needs T-10454"

### The company iPhone can take the phone checks now (note)

ops/plans/T-6663-device-tests.md s5 names 16 lines the SE can run with no one there: T-4203, T-3554, T-0703,
T-4282, T-4280, T-7015, T-7042, T-6739, T-7137, T-4185, T-4188, T-0793, T-5462, T-0479, T-4191 and T-4183. Most
of them still say they wait for "a phone". T-10794 (Jeremy's P0 today) is the line that adds the phone to the
company's processes, so the list belongs there:

      python3 tools/board_tick.py note T-10794 "T-10725 sweep (Ines 12-20): the lines ops/plans/T-6663-device-tests.md s5 says the SE can run unattended, most still worded as waiting for a phone: T-4203, T-3554, T-0703, T-4282, T-4280, T-7015, T-7042, T-6739, T-7137, T-4185, T-4188, T-0793, T-5462, T-0479, T-4191, T-4183."

## Slice 6: the P0 list

The rule: Jeremy, #503 c7872656293 (1:41 PM ET 12-19): "P0 only for the top theme's current work and anything
broken; other asks P1, ranked by theme". T-10453 (mine, P1, runnable since T-10451 closed 12-19 5:44 PM) turns
this into: P0 stays on Builder abilities lines and on broken lines, and every other P0 app line becomes P1.
I also keep the lines of the three active paths in ops/plans/themes.json (Jeremy's 2:05 PM hiker analogy). They
are what is being dealt now, so I read them as "current work". That is my reading. If the Investors read the
rule more narrowly, 25 more lines go to P1.

152 P0 lines (Results corrects this to 202: these 152 were classed, and the failed-MacBook-job lines, about 50, were not), each classed by its theme from themes.json (or its "part of" umbrella's):

- Kept as broken ([fix], "Fix the red", "Fix the failed"): 30.
- Kept in an active path: 25. Kept in Builder abilities: 37.
- Kept as not app lines: 34. 23 of them are recent Investor process asks, T-10549 to T-10847 (merges,
  usage, the phone, the pause, the reports). T-4282, a phone measurement, has no theme in themes.json, so it
  landed here. The ruling's "other asks" may cover the display-only ones; that is a question
  below, not a move.
- To P1: 26 app lines. Three are feature umbrellas, T-4181, T-4191 and T-5795, which are never dealt alone.
  Their steps carry the priority, so I leave them. That leaves 23.

Each move keeps the line where it is on the board (just before the next line that is not moving), so only its
priority changes.

Ours to move (no Investor citation):

      python3 tools/board_tick.py move T-7274 --before T-7927 --prio 1
      python3 tools/board_tick.py move T-0678 --before T-1181 --prio 1
      python3 tools/board_tick.py move T-8415 --before T-8417 --prio 1

For the Investors (each cites you; to P1 on your yes):

- T-10001 Make Edit with AI build fast in Layers (AI)

      python3 tools/board_tick.py move T-10001 --before T-9964 --prio 1
- T-10072 Let Edit with AI read big files and search (AI)

      python3 tools/board_tick.py move T-10072 --before T-10128 --prio 1
- T-10101 Let Edit with AI troubleshoot widgets by itself (AI)

      python3 tools/board_tick.py move T-10101 --before T-10128 --prio 1
- T-9991 Publish exactly what Edit with AI reads (AI)

      python3 tools/board_tick.py move T-9991 --before T-9993 --prio 1
- T-7805 Show a plain scripts project as the code panel alone (Builder screen)

      python3 tools/board_tick.py move T-7805 --before T-7810 --prio 1
- T-7806 Show the folded preview's last run and lines header (Builder screen)

      python3 tools/board_tick.py move T-7806 --before T-7810 --prio 1
- T-7890 Badge Builder buttons that run in the widget (Builder screen)

      python3 tools/board_tick.py move T-7890 --before T-10080 --prio 1
- T-10081 Test the widget from the Builder (Phone widgets)

      python3 tools/board_tick.py move T-10081 --before T-10082 --prio 1
- T-7993 Play multiplayer games anywhere through Game Center (Phone widgets)

      python3 tools/board_tick.py move T-7993 --before T-8244 --prio 1
- T-6890 Build a widget pet premade (Premades)

      python3 tools/board_tick.py move T-6890 --before T-8028 --prio 1
- T-7005 Animate chess piece moves as a proof of <span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concept</span> (Premades)

      python3 tools/board_tick.py move T-7005 --before T-8026 --prio 1
- T-9460 Show Projects' widgets and Pages as still pictures (Premades)

      python3 tools/board_tick.py move T-9460 --before T-9573 --prio 1
- T-10079 Open a project to a list of its parts (Projects)

      python3 tools/board_tick.py move T-10079 --before T-10080 --prio 1
- T-10103 Add widgets, pages and scripts to any project (Projects)

      python3 tools/board_tick.py move T-10103 --before T-10128 --prio 1
- T-10127 Set each placed widget's options in Edit Widget (Projects)

      python3 tools/board_tick.py move T-10127 --before T-10128 --prio 1
- T-7804 Edit Pages in the Builder (Projects)

      python3 tools/board_tick.py move T-7804 --before T-7810 --prio 1
- T-9950 Show a Python widget's options in its Project (Projects)

      python3 tools/board_tick.py move T-9950 --before T-9951 --prio 1
- T-10025 Keep every feature free and drop Pro marks (Release)

      python3 tools/board_tick.py move T-10025 --before T-10064 --prio 1
- T-8216 Put the launcher widgets in the internal TestFlight build (Shortcuts and icon packs)

      python3 tools/board_tick.py move T-8216 --before T-7406 --prio 1
- T-7123 Draw proof-of-concept theme kits for every premade part (Visual theming)

      python3 tools/board_tick.py move T-7123 --before T-7996 --prio 1

Two of those deserve a second look before a yes: T-10025 (every feature free, the Investors' pricing decision;
it is Release work, but App Store Connect has to match it before TestFlight) and T-8216 (the launcher widgets
in the internal TestFlight build).

**A question, not a move:** the non-app P0 lines that only draw or report, and fix nothing broken: T-10609
(every account's usage on the site), T-10614 (Builder requests' progress), T-10622 and T-10712 (report graphs),
T-10759 and T-10810 (themes view), T-10786 (process tasks' progress) and T-10549 (Sonnet review week). Should
they go to P1 under the same rule? Each was set P0 by an Investor in the last two days, so I do not propose it.

## Totals for this task, and what is left

Applied on main already (57a999ccb0): ticks T-7734, T-7467, T-8365; title T-0047; moves T-0479, T-0703; notes
T-7939, T-7274, T-8132.

Proposed for the company to apply, after this plan is on main (the ticks cite it):
- Ticks: 30. Expired: T-8041, T-8251. Never ran on 12-15: 10. Folded into T-10688: 6. MacBook repeats in 8
  groups: 11. T-8375 into T-8372: 1. T-8045 stays open (the slice 2 revision).
- Notes: T-2938, T-8372, T-10688, T-10687, T-10794, the 8 surviving MacBook lines, and the 8 expired lines for Odalys.
- Moves to P1: 3 (T-7274, T-0678, T-8415).

For the Investors:
- 11 closes: T-8767, T-8034, T-8137, T-10496, T-7466, T-8360 (slice 1 to 3) and T-7464, T-8099, T-8100, T-8110,
  T-8096 (slice 5).
- 4 folds: T-4280 into T-4494, T-8791 into T-8563, T-7839 into T-9429, and T-8101 into T-8656.
- The community sharing links (4 commands).
- 20 moves from P0 to P1, and the question about display-only P0 process lines.
- The order of T-8788 and T-8746.

Left, not done in this task:
- A one-by-one read of the Investor-cited lines where no signal fired.
- T-10453 (mine): the theme-based P0 step. Slice 6 is its draft; it closes once the moves are applied.
- Same-pattern pairs still to judge: T-10640 and T-10697; T-8410 beside T-8372.

The done-note for the tick of T-10725, for the coordinator to use once the plan is on main:

    (Ines+Odalys, <the merge commit>; ws: operations) Plain: The open board was swept for finished, outdated and repeated tasks: the company closes about thirty and moves three, and the rest, which cite the Investors, are listed for their word, with the moves that make P0 mean only the current work. Evidence: ops/plans/T-10725-board-sweep.md. Detail: slices 1 to 6.
{% endraw %}

</div>
