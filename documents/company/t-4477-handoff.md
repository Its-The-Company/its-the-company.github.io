---
layout: "default"
title: "T-4477 handoff (personal/b2, session of 2026-12-10 08:4x to 10:3x ET; before it lane-a 12-09 20:2x to 00:18, lane-a2 12-09)"
section: "documents"
description: "No step was committed this session. The worktree is left clean; T-7462&#x27;s work is in scratch /Volumes/SANDISK SSD/company-scratch/T-4477-idris, patch t7462-worktree-at-054219fe26.patch (the final state, saved 12-10\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4477-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/T-4477-handoff.md</code></span></div><h1>T-4477 handoff (personal/b2, session of 2026-12-10 08:4x to 10:3x ET; before it <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-a 12-09 20:2x to 12:18 AM, lane-a2 12-09)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
No step was committed this session. The worktree is left clean; T-7462's work is in scratch
`/Volumes/SANDISK SSD/company-scratch/T-4477-idris`, patch `t7462-worktree-at-054219fe26.patch` (the final state,
saved 12-10 10:4x; applies to 054219fe26 with `git apply --3way`, includes the new
`UITests/NewWidgetLandingUITests.swift`). It is lane-a's <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> draft (refs/archive/parked/a/20261210-001809-99020,
which lane-a's note in scratch never got to: its "-final" patch was never written) settled onto this branch, plus this
session's fixes below. T-7930 (lane-a's kept commit) is on main as ee07d87e39, so nothing of it is left to take in.

## T-7462 (Open the Builder when a new widget is made) with T-7838 (Evan's choice A, #325 c7553613651): not committed

T-7838 must ride in T-7462's one commit (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> db30458c4d), so neither lands alone.

- **Settled this session:**
  - Conflicts: `UITestLaunch.swift` (main's `forgetPro` beside T-7462's `projectDrag`), `AppPicturesMoreUITests`
    (main's `RepoPremadeCatalog` with T-7462's `premades` filter), `documents/app/builder-canvas.md` (main's T-7895,
    T-7935, T-7930 sections first, then T-7462's). The markers were removed with the Edit tool; lane-a's `sed -i` on
    that file had been refused by security-guard (Commandment 14), this one was not.
  - Swept main's newer suites to `openProjectPage`: BuilderSavedState, BuilderShape, BuilderButtonFunction,
    BuilderTheme's `reopen`, RunLog's ssl test.
  - ProjectBrowserUITests: the search ends by clearing its words (iOS 27's toolbar search has no Cancel); the sort
    menu is asked for again when its first tap only ended the search's focus.
  - ProjectsTransferUITests: the card says "2 scripts" (the old row said "2 files").
  - ScrollSmoothnessUITests: cards are found by identifier at any element type, and scrolled to (the page is a lazy
    grid, newest first, and the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> now starts with Chess, Checkers, Tic-tac-toe, so Countdown is off screen).
  - T-7838: `NewWidgetLandingUITests.testEveryWayOfMakingAWidgetOpensOnLayers` (+ Widget alone, with a Page, with a
    Script: editing on Layers, not "Locked", selected, `builder.layer.refresh_button.1` listed). From scratch makes no
    Builder files (new-project.md), so it is not a way; Gallery copies are left to T-7839 (Chess's is ChessDesignUITests').
    Docs: builder-canvas.md's T-7462 section has an "On Layers, every way (T-7838)" bullet.
- **Results (this branch's base 054219fe26 with the patch):**
  - Host suites: 47 suites, 6523 tests, 0 failed (host_keep, both interpreters).
  - build-for-testing + touched unit classes: J-20261210-0850-...-4068cd, exit 0, 46 tests, 0 failures.
  - UI green: BuilderSavedState, BuilderShape, BuilderButtonFunction, BuilderTheme 11/11 (J-20261210-0909-...-07643f);
    NewWidgetLanding 3/3 (incl. T-7838's) and ProjectsTransfer (J-20261210-0918-...-361731).
  - UI red in J-20261210-0918: ProjectBrowser (sort menu, fixed after), ScrollSmoothness (off-screen cards, fixed
    after), RunLog testRunLogsAndActivityNameTheWidgetAndALostFileFails (Settings > Widget run logs lists no seeded
    log; not on the swap's path, also red in lane-a's J-20261209-2334; NOT run on main, so not known to be main's).
  - UI green: ProjectSetup, BuilderFiles, NewProjectChooser, ProjectsUITests, ProjectPage 12/12
    (J-20261210-0927-...-1638e4); AIEditApply, AIEditChat, AIEditEntry, AIEditNoChange, BuilderCanvas 11/11
    (J-20261210-0954-...-16bf24).
  - Still red at the final patch (J-20261210-1003-...-27b842, after two fixes each):
    - ProjectBrowserUITests now passes the search and the sort (iOS 27's pull-down menu keeps item words, not
      identifiers: matched by "Name") and stops at :155, "Hikes isn't in the tree under Outdoors" (the Move tree).
      Its first run ever (its skip waited for the swap), so each step may need settling; read the shot at :155.
    - ScrollSmoothnessUITests finds Countdown but no "Countdown 2": the shelf now holds about 21 premades, so
      PW_SEED_GETS=18 never goes round to a second copy. Not the swap's: main's own test has the same count. Raise
      PW_SEED_GETS above the shelf (or look for a premade's second copy that exists) and rerun.
- Earlier (lane-a, older base, same test files): AIEdit* 9, BuilderAddConnect 2, BuilderAnimationPro 1, BuilderCanvas
  2, BuilderCodeDisplay 1, BuilderFiles 2, BuilderAppearance 1, BuilderCodeView 5/6, BuilderLayerList 5, BuilderLayout 5,
  DataTest 3, Shell 10/11, Gallery 15/17, NewProjectChooser 1, ProjectConsoles 1, ProjectLastRuns 1, ProjectPage 2,
  AppPicturesMore 7; the reds there (BuilderCodeView chat under the keyboard, BuilderLayerData, BuilderReadyMade,
  Gallery dots, Shell link) were red on main too (job IDs in lane-a's note, refs/archive/parked/a/20261210-001809-99020).
  Whole PyWidgetTests at lane-a's state: 4602, 0 failures (J-20261210-0002-...-3157cc).

### Next, in order
1. `git apply --3way` the patch, `git add` the conflicted paths if any, `cd pywidget/ios && xcodegen generate`,
   build-for-testing (XC_TASK T-7462).
2. ProjectBrowserUITests from :155 and ScrollSmoothness's seed count (above); RunLog's run-log test on main once (a clean copy of main, not this branch:
   `jobs.py create` from a lane only queues for after the land).
3. The plan's other UI classes on this base (not rerun here: AppPicturesMore, BuilderAddConnect, BuilderAnimationPro,
   BuilderAppearance, BuilderCodeDisplay, BuilderCodeView, BuilderLayerData, BuilderLayerList, BuilderLayout,
   BuilderReadyMade, DataTest, Gallery, ProjectConsoles, ProjectLastRuns, Shell, WidgetKitCheck), about 5 at a time (6 hit the runner's 1800 s limit), then the whole
   PyWidgetTests target (XC_WHOLE_TARGET=1).
4. builder-canvas.md's T-7462 section: replace "Status: partial ... no test below has a result yet" with the results,
   add T-7838's test to "Tests", and drop the stale "Still owed" bullets (the 12-06 classifier refusal; AIEditEntry
   is swept). Then the one commit, T-7462 and T-7838 together (Plain/Evidence/ws; Evidence: NewWidgetLandingUITests'
   kept shots; the 3:19 AM 12-10 ruling makes a Simulator shot the seen check).

## T-7801 (Connect a data file in the Builder): not started, waits on Maren
- Its line: "Maren draws its own screens first inside the approved look, then Idris builds them." No such drawing is on
  this branch (12-10 09:5x: nothing in creative/approved.md or pywidget/docs/design names T-7801; builder-layout-2.md
  frame 28 draws only the menu row). T-7800 (52d13a4133) already built the least sheet (BuilderConnectData.swift).
- Left for the step once Maren's screens exist: ADR-008 s10's differences from T-7800 (the function picked by default is
  `read`; the outputs of the first good answer are offered to name; the Builder names the file and reason when its
  imports decide where it runs), read with ruling 193475684c (#325 c7552334918: every function that fits runs inside
  the widget); and builder-blocks.md's section with its code-drawn diagram.

## Queue notes
- This clone's two runner places are shared by every lane of it; a 5-class group with ScrollSmoothness, Transfer and
  RunLog took 1507 s on the runner. A foreground wait over 10 minutes is moved to the background and killed at 10 more:
  start host_keep and every runner wait with run_in_background.

## lane-a3, 12-10 10:2x to 16:0x ET: T-8102 fixed after review, T-8101 not done

- **T-8102** is on branch T-8102-idris: 4ef480e9c0 (be78d32a32 cherry-picked; this supersedes personal/a3's
  be78d32a32 and 7bdc7a415e) plus e470769305 and the docs commit after it. Pernille's review of be78d32a32
  FAILED (Medium: the 95 % self-check passed on a plain wallpaper, because the scaled copy filled the edge with black
  and carried the icons onto the wallpaper). Fixed: the copy holds wallpaper only, the check uses the moved rule and a
  floor of points, and a drawn-picture test proves it fails on plain (red in target: J-20261210-1558-land-chk-a5ab71-3-21ff2e). Lows fixed too: the dark check compares the wallpaper, and the scan's exemption is worded right and tested.
  Rerun `J-20261210-1541-land-chk-a5ab71-3-520252`: 6/6 green, rest against edit 0 in light and dark, check 9.37 and
  6.56 found at 0.95. **Needs a fresh review** (not Pernille's earlier verdict).
- **T-8101** is not done. The Mac mini's Simulator gate refused its 6 local tries from 10:57 AM to 1:05 PM (xc_route.jsonl).
  Simulator "T8101 iPhone 16" (2AF529A1-03C5-4E58-888C-0DFFC8749F8F) is left unbooted for it.
{% endraw %}

</div>
