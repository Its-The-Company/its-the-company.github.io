---
layout: "default"
title: "T-12835 handoff: the Home Screen designer&#x27;s next abilities (2026-12-24)"
section: "documents"
description: "Nine tasks sit on one branch: T-9422 with T-10428, T-9274, T-11549, T-11548, T-8659, T-8653, and since the evening T-9275 with T-10482 and T-12682. None has landed, so none is done: each one&#x27;s &quot;Done when&quot; asks for the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12835-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12835-handoff.md</code></span></div><h1>T-12835 handoff: the Home Screen designer's next abilities (2026-12-24)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Author: Idris. Branch personal/a2 (worktree company-personal/a2). The instructions are ops/plans/heavy-wave-1224.md,
its rules and part 4. This note is what the next session needs to start; the commits hold the rest.

## December 25: joined with T-12399 (newest, and wins where the rest differs)

- The commits were moved onto main d79959c6a0, so every hash below is an old one.
- **T-12399 carries icon sets, pictures and frames on main** (ProjectExtras.swift). T-9275's own road for them is gone from
  the export, the import and the backup, with its words for what stays out. Its tests stay, rewritten: a set the app can't read,
  or one outside `icons/`, now travels as it is, and only a set whose file isn't there loses its output.
- Nothing below was run on this joined tree.

## Since 8:17 PM ET on December 24 (newer than what follows it)

- **The branch now stands on main 5ae855ae9c, which holds T-12673 (the Layouts tab).** Every hash below that was made before
  the move has a new one; the old tip is kept at refs/settle/personal/a2. The only conflict was in
  documents/app/home-screen-layouts.md, and both new sections were kept.
- **Two app commits came after the move's start.** 952cf46d79 rewrites three closures in LayoutAppKindWords.swift so the
  privacy test can name each unit (13 tests, passed after). 121beb5e61 makes LayoutsTabUITests pick "Any app" from T-11548's
  new add list; without it that test could not have passed.
- **The review is on record.** Pernille read the joined app change at 121beb5e61, 3457c9b0d0 included: a pass, by reading only
  (1e6b59d0cd). Any further app commit needs a new reading and a new record. One comment is left wrong on purpose:
  LayoutsTabUITests.swift:131 says "Add closes it", and the button is Done.
- **Before T-12678 opens the Background screen:** `HomeScreenLayout.holdsSomething` doesn't count a page's tile set, so a
  layout that holds only a background is not saved, and is deleted. Nobody can reach that today.
- **Compiled on this tree with swiftc, not Xcode, at 1e6b59d0cd (9:09 PM ET):** all 472 app files with their function
  bodies, the three extensions and all 157 UI test files (ops/runs/T-12835-compile-app.log). No error in any file this
  branch changed. The only five errors are in RunestoneEngine.swift, and they are the check's own: its saved copy of the
  editor (tests-typecheck/editor-6847af1233) lacks our patches 0003 and 0004, which this worktree's Vendor/Runestone has.
  Make that saved copy again before the next use. All 465 unit test files compile on this
  tree too, 0 errors (9:19 PM ET, ops/runs/T-12835-compile-tests.log).
- **Python tests on this tree (10:10 PM ET):** the twelve suites that read the app's code pass, 2,876 tests
  (ops/runs/T-12835-host-app.log). The Builder's failed two tests at first, one of them
  test_ready_web.FeedReader.test_a_feed_with_unclosed_tags, with the Mac mini under heavy load, and passed when run again.
  The whole landing check first ran out of its 15 minutes on the busy Mac mini, naming no failed test
  (ops/runs/T-12835-landcheck3.log).

## Where it stands

Nine tasks sit on one branch: T-9422 with T-10428, T-9274, T-11549, T-11548, T-8659, T-8653, and since the evening T-9275
with T-10482 and T-12682. None has landed, so none is done: each one's "Done when" asks for the landing's own Xcode check.

- **Xcode, the first joined head 18cbd07bd1:** fourteen unit classes in the iPhone 17e Simulator on the Mac mini, 400
  tests, 0 failures, no second tries (ops/runs/xcodebuild-20261224-173644.log).
- **Xcode since then:** see "The run of the evening" below.
- **A small Mac program, not Xcode, at c0fea78720:** 283 tests, 0 failures, from HomeScreenLayoutTests,
  HomeScreenPlacementTests, IconSetReaderTests, LayoutAppNamesTests, LayoutEditorAppsTests, LayoutProposalTests,
  ProjectBackupTests, ProjectTransferTests and TiledGroundTests, leaving out the cases that need UIKit, the Gallery or a
  layout's backup, and with two icon set tests of its own. With three faults planted in the export, 15 of 48 failed. It
  draws no screen, so it says nothing about the views (scratch T-12835-idris/evening/mac/final.log and red.log). At the last
  app commit, 3457c9b0d0, only the export and backup tests ran there again: 48 tests, 0 failures; with the old check put
  back, the import test failed (low3.log, low3red.log).

### The run of the evening

**It never started. No Xcode test has run on any commit after 18cbd07bd1.** The run was asked for five times between 6:25 PM
and 8:02 PM ET, the last time on 3457c9b0d0, for the unit and UI classes at the end of this note. The Mac mini was busy, so
it waited for a place on the MacBook. At 8:01 PM one other check was still ahead of it, and I took it out of the
line, since no run was to start after 8:02 PM. Nothing was built and no test was red. Asked again from this copy before
9:01 PM it keeps its place; later it goes to the end of the line. **The three UI classes have never run, and nobody has seen
the evening's screens.**

**The compile check with swiftc, at 3457c9b0d0, is half done.** The app's module (its declarations) and all 463 unit test
files compile, 0 errors. My own time limit then stopped it in the middle of the app's function bodies: of the 19 app files
changed since 18cbd07bd1 only ProjectBackup and IconSetReader were compiled that far, and the UI tests were not reached. The
other 17 are compiled only as declarations here (some also ran in the small Mac program). It had also shown five errors in
RunestoneEngine.swift, members of the editor's text view it couldn't find. That file hasn't changed since 18cbd07bd1, where
Xcode built it, so the likely cause is the check's own copy of the editor; I haven't proved that. **So the Background screen
and the other views may still hold a compile error: compile them first.**

## What was built and mended in the evening

- **Turning a layout's pages (78bebc6a59, T-9422):** Pernille's five points on the slide. The row's place is the one number
  that is animated; nothing on its way is moved, a page is only added. Known and not mended: a finger that catches a chip's
  slide between far pages (1 to 15, say) swaps the far page still in view for the neighbour.
- **Icon sets in a project (8f7400de3c, ca4c486613, 5c3223b4d5, 361ecf5792, c0fea78720, T-9275 with T-10482):** a set is
  made and deleted from the project's parts list, and a project's export and backup carry it. A set that could not come back
  in is left out of the export with its output, and named. **The + menu does not offer it**: the coordinator's decision, until
  the icons can be put on the Home Screen (T-9276). To turn it on in T-9276: make `ProjectIconSetFiles.offered` true, and
  take out `isOffered`, the launch argument `-offer-icon-sets` and testNoIconSetIsOfferedYet. T-9275 is partial until then.
  Pictures inside icons/ that a set uses are not carried or named yet; T-12399 does pictures, frames and icons in the same
  files (ProjectTransfer.swift, ProjectBackup.swift), so the two will clash.
- **Pernille read the whole branch at c0fea78720: a pass, by reading only, with three Lows, all mended.** 95bfe2ab92: two
  document pages still said an icon set is left behind. 3457c9b0d0: what an export or a backup leaves out is no longer
  blamed on its size, and a zip with a folder named like a set no longer costs the project its pywidget.json. That second
  one is app code nobody else has read yet, and its two sentences ("…since PyWidget couldn't import it again: …" and "…isn't
  in the backup: PyWidget couldn't restore it.") are drafts for Maren.
- **The Background screen (266f216f3a, T-12682):** a new screen that no menu opens. Pernille passed it as a partial.
  Different from the drawing or missing: None (the row "Built-in") isn't in the drawing; colour editing and the four sliders
  are missing; loop and Moving have no field in `WavesSet`; the "Aa" colour is not there; the editor's canvas still draws the
  built-in waves whatever the page holds; the waves on offer are steeper than the built-in ones, about 0.83 against 0.55.
- **Maren's words** are in for icon sets and the Background screen. `fileStays` ("The icon set is out of the project, but its
  file, …, couldn't be deleted and is still there.") is a draft of mine that she hasn't read. When T-12678 opens the
  Background screen, "You can't change Rain's background here yet." goes in the same commit, and the menu row is
  "Background…". She is owed a look at both on the smallest iPhone at large text; the delete warning and `full` are longest.
- An unused line ("%@ of %lld") is out of Localizable.xcstrings: its use had gone on this branch, and the catalog's test was
  red for it. That test now passes.

## What the first reading found, and what was done

Pernille read T-9422, T-11548 and T-8653 at 5aad7f7ddc. All six points were real and are mended (e1ed14ba41, 8e34f367f2,
18cbd07bd1). One leaves a number to check: a tile set may ask for 34 band edges over a page at most. **34 is twice the
built-in set's 17, chosen and not measured.**

A second reading of the icon set, the AI's plan and the screenshot reader found six more small faults, mended in 7120ca414b
and 5f5e8fd006.

**Right to left.** SwiftUI mirrors the canvas's offsets in a right to left layout, so the pages would have gone against the
finger there. The app is English only today. The canvas is held left to right. No test covers it, and a real Arabic or
Hebrew Home Screen runs its pages right to left, which the canvas does not show.

**Refused:** the document tests (tests/site_documents_test.py). The security guard refused the command that held them, so
they are owed; they last passed before the evening's edits to home-screen-layouts.md, project-import.md, project-backup.md and
project-screen.md.

## Owed, by task


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Owed, by task, scrolls sideways" style="--tw:724px" markdown="1">

| Task | Built | Owed before it is done |
|---|---|---|
| T-9422 | swipe between pages, dots, VoiceOver's swipe | a finger, and VoiceOver, on a real iPhone; its step T-9289, below |
| T-10428 | the whole size reason, in T-9422's commit | its look on the 17e, light and dark |
| T-9289 | nothing on this branch: only the designer opened from Projects is given an opener | opening a widget from the designer the Gallery's Layouts <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> leads to |
| T-9274 | the icon set's file, reader, drawings, docs page and diagram | the landing's check |
| T-9275 | made, deleted, exported, backed up | the + entry, with T-9276; T-12399's join |
| T-10482 | Delete asks first and removes the output and its file only | the landing's check |
| T-11549 | the screenshot reader; nothing calls it | one real Home Screen screenshot on the company iPhone |
| T-11548 | one add list with a search | testThreeLettersThreeTapsThreePlaces seen on the 17e; five pasted names with one Undo seen there |
| T-8659 | the plan's file and two layout tools, no screen yet | T-12692 and T-12665 on main first |
| T-8653 | a page's own tile set in the layout file and tiles.json | the 34 edges measured on an iPhone; T-12673 and T-12674 on main first |
| T-12682 | the Background screen, opened by nothing | T-12678's menu row; colours, sliders, the canvas's own drawing |

</div>


All also owe a second worker's record on the final head. The board's line for T-8653 says the layout file's version "stays
1"; it is version 3.

**Only a real iPhone can say:** the page swipe under a finger and with VoiceOver, one real Home Screen screenshot for
T-11549, and how long a widget takes to draw with 34 band edges.

## Next step

1. Compile the app's own files, then ask for the run named under "The run of the evening", with the classes below.
   testAThreeFingerSwipeLeftIsTheNextPage shows which
   way iOS hands over VoiceOver's swipe; if it is red, turn the two edges round in LayoutPaging.page(from:toward:count:). If
   it is skipped, only an iPhone can say.
2. Look at the swipe, the add list and the Background screen on the 17e Simulator, light and dark.
3. Get a reading of 3457c9b0d0, a few lines, and the record on the final head.
4. Join in this order: T-12673 and T-12674 before T-8653; T-12692 before T-8659; T-10080 before ProjectsView.swift is
   touched again; T-12399 beside T-9275.
5. Then T-9289, T-12678 (it opens the Background screen), T-9276, and T-11550 only if T-11549 reads a real screenshot.

The unit classes: HomeScreenLayoutTests, TiledGroundTests, LayoutAppNamesTests, LayoutEditorAppsTests, LayoutProposalTests,
AIEditLayoutToolsTests, IconSetReaderTests, HomeScreenPlacementTests, HomeScreenStepsModelTests, AppOpenCountTests,
ProjectBackupTests, ProjectTransferTests, ProjectShareTests, LayoutShortcutTests, ProjectPartsTests, ProjectPartsListTests,
LayoutBackgroundTests. The UI classes: LayoutDesignerUITests, LayoutShortcutUITests, ProjectPartsListUITests.

A layout file with a new key goes up one version (`HomeScreenLayout.version`, 3 now), and is written at the lowest version
that holds what it uses.
{% endraw %}

</div>
