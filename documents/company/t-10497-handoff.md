---
layout: "default"
title: "T-10497 handoff: the phone survey, what is left (Idris, 12-20 evening)"
section: "documents"
description: "Done on 12-20 evening: shards 4 and 5 sorted, and groups 6, 7, 10 and 11 run and sorted, each in its own commit. Group 11 is one test, skipped by its guard."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-10497-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/T-10497-handoff.md</code></span></div><h1>T-10497 handoff: the phone survey, what is left (Idris, 12-20 evening)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Done on 12-20 evening: shards 4 and 5 sorted, and groups 6, 7, 10 and 11 run and sorted, each in its own commit. Group 11 is one test, skipped by its guard.

The survey is ops/plans/T-6663-device-survey.md. Section 3a has the shard results. Section 1a lists each owed check on its own line.

## Scratch

- Copy: `/Volumes/SANDISK SSD/company-scratch/T-10497-idris/wt` (main 5ffb81ab17 plus the survey commits, built for the
  phone 12-20 8:38 AM; `test-without-building` reuses that build).
- `shards.txt`: one class a line, as group, class and test count. A shard is a group.
- `runone.sh N`: runs ONE group on the phone, in the foreground, and writes `logs/sN.log`. It appends "shard N exit" to
  `logs/chain.log`. Do not use `runshards.sh` (a chain): group 6 was lost to a SIGTERM inside one on 12-20 at 11:13 AM.
  Under zsh the runner's class list must be an array. A plain `$args` goes over as a single argument.
- Full logs: `wt/ops/runs/xcodebuild-<date>-<time>.log`. Result bundles go to CompanyDerivedData and are swept, so
  copy out any screenshot you need the same day.

## Groups still unrun

Run one group at a time (`runone.sh N`), then sort it into the survey and commit it before the next. A group takes 15 to 45 min on the phone.

- **Group 3 (never run; the 12-20 chain began at group 4):** AppPicturesUITests and 17 Builder* classes, from
  BuilderAddConnect to BuilderEditingRoom. About 44 tests, BuilderCanvasUITests and BuilderChartUITests (T-9892) among them.
  Expect cause A (T-10580) and the toolbar + (T-11022) to take most of it.
- Group 8: PackagesFiles, PremadePage, ProPaywall, ProPremadeCopy, ProjectBrowser, ProjectConsoles, ProjectLastRuns,
  ProjectPage, ProjectSetup (9 classes, about 45 tests).
- Group 9: ProjectsTransfer, Projects, PromptFormAX5, RatingRequest, RunLog, SceneWindows, ScrollSmoothness, Settings,
  Shell (9 classes, about 40 tests). SettingsUITests settles shard 3's and shard 5's "no Settings row" reading.

## Checks still unrecorded

Section 1a of the survey gives each check its own line. These have no result yet:

- From a UI class not yet run: T-9892 (BuilderChartUITests, group 3), PromptFormAX5UITests (group 9) for T-0479,
  PromptFormAX5UITests and SettingsUITests (group 9) for T-4191. T-8656 has its measurement (shard 7) but the table does not have it yet. LargeContentViewerUITests needs
  TEST_RUNNER_LCV_SHOTS set to run.
- Behind the app group finder (no Home Screen widget check runs on the phone until the UI tests read the app group
  another way): T-8088, T-8943, T-7042 (failed at its first line on 12-20), T-0703, and every Home Screen widget check.
- On other branches: T-4282 (SizeLadderDeviceUITests, T-10616), T-7137 (ColdTapDeviceUITests, T-10618), the fixed
  HomeScreenGuideLookUITests for T-7718 (T-7718-idris).
- To run again: T-8025's die frames (blank on 12-19, when the phone held the app inactive).
- <span title="How many people show, in their own words, that they want this.">Need</span> a person at the phone (Commandment 53, an <span title="A GitHub issue asking the Investors for something that is blocking work.">urgent request</span> to the Investors when their turn comes): T-7598,
  T-4477, T-7406, T-7015, T-6739, T-4188 (the Allow prompts), T-4183's and T-4185's Home Screen parts, VoiceOver for T-0479 and
  T-4191, and the phone steps of ops/plans/build-15-phone-test.md.
- No phone test found yet: T-7808 (no BuilderShotsUITests in the copy), T-4203, T-3554, T-5462 (the spike's own tests).

## Readings not yet settled (survey section 3a)

- The Gallery's Get copy (3 tests in group 6, and the 2 Chess tests in group 4): the copy may lack files on a phone.
- Settings rows not found (EditorThemeMaker in group 5, AIEdit* in group 2): perhaps below the fold on the small screen.
- testLargeTextGivesMenusAndOneTileARow: likely too few drags for the 375 x 667 screen.

## New lines from this survey

- T-11022 (P1): the toolbar + on Projects opened no New Project sheet (28 tests in group 4). In group 7 the toolbar +
  opened it once (40 s into a test), and the empty-state + opened it early (4.4 s). Not settled: either an early tap
  lost (T-11044) or the toolbar button. The 21:1x notes on both lines claim a shared cause, which the logs do not show.
- T-11044 (P1): Run tapped within half a second of "ready" does nothing on the phone (14 tests in group 6, and others).
- Proposed, not filed: a phone-capable app group reader for the UI tests (survey section 4).
{% endraw %}

</div>
