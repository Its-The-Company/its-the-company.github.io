---
layout: "default"
title: "T-4477 handoff (lane-a2, session of 2026-12-09 08:25 to 10:0x ET; before it 06:10 to 08:3x and 04:03 to 05:3x ET)"
section: "documents"
description: "T-7471 (eb5fe02aae) and T-7472 (41c153c7cf) are on main; nothing of either is left here. No step was committed this session. The worktree is left clean; everything below is in scratch /Volumes/SANDISK\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4477-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-4477-handoff.md</code></span></div><h1>T-4477 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-a2, session of 2026-12-09 8:25 AM to 10:0x ET; before it 6:10 AM to 08:3x and 4:03 AM to 05:3x ET)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-7471 (eb5fe02aae) and T-7472 (41c153c7cf) are on main; nothing of either is left here. No step was committed this
session. The worktree is left clean; everything below is in scratch `/Volumes/SANDISK SSD/company-scratch/T-4477-idris`.

## T-7462 (Open the Builder when a new widget is made): not committed

- The work: `t7462-worktree-at-3cae916eae.patch` (`git apply --check` clean on 3cae916eae; the same content as
  t7462-worktree-at-5d0c86c793.patch, only the hunk offsets moved). It does not touch ProjectBrowser.swift.
- Green so far (all with this patch): host suites (6838 tests, 0 failed); the four unit classes NewProjectTests,
  ProjectCardActionsTests, PageStandInTests, ProjectShareTests (J-20261209-0637-...-288d04, 45 tests, 0 failures);
  build-for-testing on the Mac mini, exit 0 (ops/runs/xcodebuild-20261209-083100.log).
- UI, passed (the 6:37 AM, 7:21 AM, 7:35 AM and 8:14 AM jobs together; none gave a whole-group verdict, each was cut at the
  runner's limit): AIEditApply 1, AIEditChat 1, AIEditEntry 5, AppPicturesMore 7 (iPad two-windows skipped by design),
  BuilderCodeView 4 of 6, AIEditNoChange 2, BuilderAddConnect 2, BuilderAnimationPro 1, BuilderCanvas 2, BuilderFiles
  testADesignEditIsKept... (473 s). Never reached: BuilderCodeView testRunTheWidget... and testThePreviewFolds...,
  BuilderCodeDisplay (its one test timed out at 10 min on 7:21 AM), BuilderFiles testABuilderFileIsMarked... (timed out at
  10 min on 7:21 AM), all of NewWidgetLandingUITests, and the other classes of the plan.
- ProStoreTests testBuyGrants... fails on the runner with a StoreKit 30 s time-out in every job (T-7462 doesn't touch
  the store; the runner's own issue).

### The stall (what is proved, what is not)
- Every card press in the 4 jobs (34 of 34) is followed by XCTest's 60 s "App animations complete notification not
  received"; main's old list row menu idled in 0.3 s (J-20261209-0505-xc-test, ProjectsTransferUITests). So each
  `openProjectPage` use costs about 2 minutes, which is why groups overran and two tests hit 10 minutes.
- Probe J-20261209-0911-land-chk-a5ab71-2-46d708 (log copy probe-0911.log; probe patch
  `t7462-stall-probe-at-3cae916eae.patch`: StallProbeUITests + a PW_PROBE switch in ProjectBrowser.swift):
  a FOLDER row's menu stalls the same 60 s (and a tap at the top didn't close it: 2 more stalls), in all three variants:
  default, the card's onAppear/onDisappear moved outside the menu ("outside"), the card's drag removed ("nodrag").
  So the cause is NOT the card's sample run (the old guess) nor the card's drag alone: it is page-wide, any context
  menu on the redrawn Projects page. The card data in that probe is spoiled (the folder menu was still open, so the
  card press hit {-1,-1}).
- Not yet run: variant D, "nodragall" (the folder row's drag and drop removed too, card drag removed), added to the
  probe patch this session but NOT compiled (its mini build waited 20 min for the machine's lock and was stopped); the
  menu-closing tap moved to (0.05, 0.15), and the probe prints whether the card is hittable before its press. Run
  `-only-testing:PyWidgetUITests/StallProbeUITests` (about 20 min of runner time). If D idles, the drag interaction
  beside the menu is the cause; if not, compare with a plain `List` row + `.contextMenu` on this page.
- Is it felt by a person? Nothing seen so far says so: the menus open and every action in them works (the tests pass
  after the wait). If D confirms drag and nothing visible moves, fix it in the helper, not the app.

### Next, in order
1. Apply t7462-worktree-at-3cae916eae.patch; run probe D (apply the probe patch too, then take it out before any commit).
2. Fix (app or helper, by the rule above), then rerun BuilderCodeDisplayUITests, BuilderFilesUITests,
   NewWidgetLandingUITests and BuilderCodeViewUITests first, then the plan's other UI classes ~4 at a time.
3. The whole PyWidgetTests target; set builder-canvas.md's "Status: partial ... no test below has a result yet" to the
   results; the step's one commit (Plain/Evidence/ws).

## T-7801 (Connect a data file in the Builder): not started, waits on Maren
- Its line: "Maren draws its own screens first inside the approved look, then Idris builds them." No such drawing is on
  main yet (builder-layout-2.md frame 28 draws only the menu row). T-7800 (52d13a4133) already built the least sheet
  (BuilderConnectData.swift, documented in builder-canvas.md "Connect a data file"), marked "for Maren to redraw".
- Left for the step once Maren's screens exist: ADR-008 s10's differences from T-7800 (the function picked by default is
  `read`; the outputs of the first good answer are offered to name, T-7800 names them itself; the Builder names the file
  and reason when its imports decide where it runs), now read with <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> 193475684c (#325 c7552334918: every function
  that fits runs inside the widget); and builder-blocks.md's section with its code-drawn diagram.

## Queue notes
- The mini's Simulator gate sent both `--here` test asks to the runner (an app running in its Simulator at 8:31 AM; CPU
  30% idle at 8:52 AM). Builds `--here` ran on the mini. The probe waited 2637 s for a runner place (one 1200 s give-up
  first); the old group jobs held both of this clone's slots until 9:11 AM.
{% endraw %}

</div>
