---
layout: "default"
title: "T-4477 handoff (lane-a2, session of 2026-12-09 about 06:10 to 08:3x ET; before it 04:03 to 05:3x ET, and lane-a3 12-08 night)"
section: "documents"
description: "T-7471 is on main (eb5fe02aae); nothing of it is left here."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4477-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-4477-handoff.md</code></span></div><h1>T-4477 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-a2, session of 2026-12-09 about 6:10 AM to 08:3x ET; before it 4:03 AM to 05:3x ET, and lane-a3 12-08 night)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-7471 is on main (eb5fe02aae); nothing of it is left here.

## T-7462 (Open the Builder when a new widget is made): not committed, ONE RED TO FIX FIRST (session 9, 12-09 about 6:10 AM-08:3x ET)
- The work: scratch T-4477-idris/t7462-worktree-at-5d0c86c793.patch (`git apply -3` on 5d0c86c793, applied clean this
  session; same content as the older t7462-worktree-at-22dcf30a81.patch). It is also left in the worktree, staged,
  uncommitted (this note was committed by path only).
- Green this session: host suites (`host_keep.py run --task T-7462`: 2 interpreters, 50 suites, 6838 tests, 0 failed);
  the four unit classes NewProjectTests, ProjectCardActionsTests, PageStandInTests, ProjectShareTests on the MacBook
  (J-20261209-0637-land-chk-a5ab71-2-288d04: 45 tests, 0 failures); build-for-testing on the Mac mini (`--here`, exit
  0, ops/runs/xcodebuild-20261209-074252.log, warnings only).
- UI group 1 (J-20261209-0637-land-chk-a5ab71-1-0998ed): stopped at the runner's limit (3291 s), so no verdict, but
  everything that ran passed: AIEditApplyUITests 1, AIEditChatUITests 1, AIEditEntryUITests 5, AppPicturesMoreUITests 6
  (2 skipped as designed: iPad, motion), BuilderCodeViewUITests 4 of 6, including
  testClaudesChangedLinesAreMarkedAndTheCardLinksToThem (the "Send can't be tapped" one: passed, so a flake, not T-7462).
  Never reached: BuilderCodeViewUITests testRunTheWidget... (cut mid-run) and testThePreviewFolds..., and ALL of
  NewWidgetLandingUITests (the step's own test).
- UI group 2 (J-20261209-0721-land-chk-a5ab71-3-58bd44): also stopped at the limit (3076 s). Passed: AIEditNoChange 2,
  BuilderAddConnect 2, BuilderAnimationPro 1, BuilderCanvas 2. RED: BuilderCodeDisplayUITests
  testACodeWidgetAndAnUnreadableDesignAreDrawnReadOnlyWithTheWayBack and BuilderFilesUITests
  testABuilderFileIsMarkedItsFirstEditAsksAndUndoPutsItBack each "exceeded execution time allowance of 10 minutes".
  (Its first log, xcodebuild-20261209-072305, is a ProStoreTests StoreKit 30 s time-out on the runner; T-7462 does not
  touch the store.)
- THE CAUSE (read from both logs; copies in scratch g1-0637.log, g2-0721.log): the new test route
  `openProjectPage` in UITests/UITestLaunch.swift (added by T-7462's sweep: press the card 1 s, then tap
  `projects.card.menu.projectPage`). After the press and again after the tap, XCTest waits 60 s for the app to idle
  ("App animations complete notification not received"): 27 such stalls in group 1, 24 in group 2, about 2 minutes per
  use. That is why both groups overran the runner and why the two tests above passed 10 minutes. Likely the card's
  <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> context-menu copy runs `.onAppear { browser.samples?.appear(s) }` (ProjectBrowser.swift ~line 673), starting a
  sample run that keeps the app busy; not yet proved.
- Next, in order: (1) prove the cause (one card press in a UI test on the Mac mini, or a `.contextMenu(menuItems:preview:)`
  with a static preview, or guard the lifted copy's onAppear) and fix it in the app if the app is busy for a person too,
  else in the helper; (2) rerun group 2's two reds and NewWidgetLandingUITests + BuilderCodeViewUITests first; (3) the
  other UI classes of the plan's 31 in groups of ~4 (with the stall gone they should fit the runner's limit; groups of 6
  did not); (4) the whole PyWidgetTests target; (5) set builder-canvas.md line 718's "Status: partial ... no test below
  has a result yet" to the results, and the step's one commit (Plain/Evidence/ws).
- Still on the runner when this note was written (both automatic re-runs after the time-outs, the same groups, started
  8:16 AM ET, likely to hit the limit again near 9:10 AM): J-20261209-0735-land-chk-a5ab71-1-22ef36 (group 1) and
  J-20261209-0814-land-chk-a5ab71-3-1318fb (group 2). Read with `python3 tools/xc_route.py status <id>`; the logs are on
  refs/remotes/origin/joblogs/<id> after a fetch of that ref.
- Queue notes: each ask waits up to 1200 s for one of this clone's 2 runner slots and a re-ask goes to the back;
  `--here` is sent to the runner anyway when the MacBook isn't 1.25 x slower than the mini (T-5865), so it does not
  skip the queue for tests (it did for build-for-testing).

## T-7472 (Switch the Builder's preview between light and dark): drafted, never compiled, not started as a step
- In scratch T-4477-idris/t7472/: t7472-tracked.patch (BuilderCanvasView.swift, Localizable.xcstrings,
  builder-blocks.md; `git apply --check` clean on top of T-7462 this session) and t7472-new.tar
  (App/Builder/BuilderLook.swift, Tests/BuilderLookTests.swift, UITests/BuilderLookUITests.swift,
  scripts/builder_look_svg.py, documents/app/builder-look.svg; untar at the worktree root). Apply after T-7462's commit.
- What it is: a sun/moon button `builder.look` beside Theme in the tool row; the canvas's BuilderCanvasWell alone gets
  `.environment(\.colorScheme, look.scheme)`; label "Widget shown in Light/Dark", hint names the other. View state
  only (no design edit, no Undo). The UI test reads the canvas ground (light > 180, dark < 90) and the tool row staying
  light. Never compiled yet; checked this session that BuilderPreviewWords.light/.dark and the `builder.canvas`
  (widget-sized pieces layer) and `builder.tools` identifiers it uses exist. The docs' "Tests." line holds RESULTS until
  a run; the diagram's dark ground (#1c1c1e) is a sketch, check it against the real Paper dark ground from the run's
  print.
{% endraw %}

</div>
