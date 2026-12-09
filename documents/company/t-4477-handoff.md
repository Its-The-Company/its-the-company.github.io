---
layout: "default"
title: "T-4477 handoff (lane-a2, session of 2026-12-09 04:03 ET to 05:3x ET; before it lane-a3, 12-08 21:50 to 12-09 00:2x)"
section: "documents"
description: "T-7471 is on main (eb5fe02aae); nothing of it is left here."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-4477-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 49 · Wed Dec 9</span><span><code>ops/plans/T-4477-handoff.md</code></span></div><h1>T-4477 handoff (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-a2, session of 2026-12-09 4:03 AM ET to 05:3x ET; before it lane-a3, 12-08 9:50 PM to 12-09 00:2x)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-7471 is on main (eb5fe02aae); nothing of it is left here.

## T-7462 (Open the Builder when a new widget is made): not committed, UI suites still not read (session 8, 12-09 4:03 AM-05:3x ET)
- The work is one patch on this branch's HEAD now: scratch T-4477-idris/t7462-worktree-at-22dcf30a81.patch (`git apply`
  on 22dcf30a81; adds NewWidgetLandingUITests.swift; ops/metrics, ops/site-checks and app-guide-shots left out). It is
  also left in the worktree, uncommitted. The older t7462-worktree-at-8983748ead.patch is superseded.
- What this session changed in it: `git apply -3` on 22dcf30a81. ProjectsView.swift's conflict settled for the swap
  (ProjectBrowser in place of the old List; main's only change there was the old List's "Export as Zip" -> "Export
  Project…", which the swap removes; the file's header and the other menus keep main's wording). projects-page.md's
  "The swap" lines say Export Project… as main now does. AppPicturesMoreUITests/testEveryPremadePage now reads each
  premade's families from catalog.json and waits for its Small well, or its first family's where it has no Small
  (checkers and chess are systemLarge only): the test's own fault, not the app's.
- Results this session: host suites green (`host_keep.py run --task T-7462`: 2 interpreters, 50 suites, 6838 tests, 0
  failed). build-for-testing green on the Mac mini (`--here`, exit 0, ops/runs/xcodebuild-20261209-044630.log, warnings
  only). Nothing else ran: two `--local` build asks, one `--local` UI ask (group 1 below) and two `--here` unit asks (the
  mini busy, so it went to the runner queue) each ended "no place in the queue after 1200 s", exit 75. The queue held
  2 jobs of this clone throughout with 2-4 waiting ahead.
- BuilderCodeViewUITests "Send can't be tapped" (line 568): not rerun. The test's own comment shows the same failure on
  main's route before T-7462 (J-20261208-0551-...-380833, passed in J-...-0639-...-083322), and T-7462 changes only its
  way to the project page (`openProjectPage`), so it looks like a known flake; it still needs a run to say so.
- Next, in order: re-ask the four unit classes (NewProjectTests, ProjectCardActionsTests, PageStandInTests,
  ProjectShareTests); the UI suites in groups of 6, group 1 first: NewWidgetLandingUITests, AppPicturesMoreUITests,
  BuilderCodeViewUITests, AIEditApply, AIEditChat, AIEditEntry; then the other 25 of the plan's 31 in groups of 5-6;
  then the whole PyWidgetTests target; then set builder-canvas.md's "Status: partial ... no test below has a result
  yet" line (line 718) to the results, and the step's one commit (Plain/Evidence/ws). The runner queue, not the code,
  is what has stopped this step two sessions running: launch every ask at the session's start.

## T-7472 (Switch the Builder's preview between light and dark): drafted, never compiled, not started as a step
- In scratch T-4477-idris/t7472/: t7472-tracked.patch (BuilderCanvasView.swift, Localizable.xcstrings,
  builder-blocks.md) and t7472-new.tar (App/Builder/BuilderLook.swift, Tests/BuilderLookTests.swift,
  UITests/BuilderLookUITests.swift, scripts/builder_look_svg.py, documents/app/builder-look.svg; untar at the
  worktree root). Taken out of the tree so the T-7462 runs test T-7462 alone; apply after T-7462's commit.
- What it is: a sun/moon button `builder.look` beside Theme in the tool row; the canvas's BuilderCanvasWell alone gets
  `.environment(\.colorScheme, look.scheme)`; label "Widget shown in Light/Dark", hint names the other. View state
  only (no design edit, no Undo). The UI test reads the canvas ground (light > 180, dark < 90) and the tool row staying
  light. Never compiled yet; the docs' "Tests." line holds RESULTS until a run; the diagram's dark ground (#1c1c1e) is a
  sketch, check it against the real Paper dark ground from the run's print.
{% endraw %}

</div>
