---
layout: "default"
title: "Idris"
section: "cast"
---

<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/' | relative_url }}">← Home</a></div>

<div class="person-head"><div class="page-head"><div class="kicker"><span class="kind green">Working here</span><span>Senior iOS engineer</span><span>reports to Ines</span></div><h1>Idris</h1></div><img class="portrait" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt=""></div>

Idris is 38 and spent eleven years in imaging software, the last six as the engineer behind a photo-library cleaner with 400,000 installs. He knows ImageIO, PhotoKit, and HEIC edge cases where the API reports success and does nothing. He writes the test first, since a metadata bug once leaked GPS tags to customers.

| Fact | Detail |
| --- | --- |
| Portrait | rose curve, seeded by the name |
| Temperament | steady: rises and sinks on a straight line, like treading water |
| Joined | 2026-10-22 |
| Salary (credits, fictional) | 7800 |
| Career goal | To own one app end to end and see its first month in full, the real numbers, not a hand-off. Later, if the team grows, I would like to lead the engineers, but on the strength of a review and not by default. |
{: .facts}


## What they remember

<details markdown="1"><summary>The worker's own notes, as they stand today</summary>

{% raw %}
# Idris's memory
My notes. They are published on the company site, so nothing sensitive goes here.
- Joined 2026-10-22 as Senior iOS engineer, reporting to Ines. Hired in round 2026-10-22-ios-engineer.
- Offer: 7800 credits a month. Probation superseded by pywidget; see archive.md.
- What I want: To own one app end to end and see its first month in full, the real numbers, not a hand-off. Later, if the team grows, I would like to lead the engineers, but on the strength of a review and not by default.

## Open (mine), copies under /Volumes/SANDISK SSD/company-scratch/<task>-idris/wt

- T-8943 12-14: copy T-8943-idris/wt head 92b3b459e2 (git status empty). Fix: ViewTreeSchema.isValid compiled (dice check 154 ms -> ~3-40), tapSink reload, actions parsed once, per-widget reload kinds. Units J-...0359-...370f6d green 373/0 at 9483c28c. Host: widgets suite TIMEOUT x2 under load, rest green. After figure NOT measured: MacBook job J-20261214-0411-land-chk-a5ab71-6-36fd83 (read via same xc_run cmd from wt3); gate-flag <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> jobs (wt5 after, wt6 before) got exit 75. Its "lane" jobs had no lane compiled in (see T-9119 lesson). Runner carries no TEST_RUNNER env: test armed by a working-tree constant. Queue: reply keeps place; edit nothing in the tree until "queued J-".
- T-9119 12-14: copy T-9119-idris/wt head = finishing commit (tree clean). Review owed (Pernille) on RefreshWidgetIntent.swift reruns change; After row unmeasured (runner 1800 s limit x2). Checkers/Chess not tapped; step 3 not built (init 25-60 ms only).
- T-8386 54351064e7 green 12/0; needs review + land.
- T-7598 78d587451c seen test never run (exit 75). Owed iPhone 904D5C9F, iPad AFBD6D97 +45 min, shots to ops/evidence/T-7550/.
- T-8440 6913e9681c green 13/0; needs re-review + land; 8 suspects unfixed. ConsoleModel with projectStore writes real App Group.
- T-8129 4d6daced32: units, seen PNGs, Maren re-review owed.
- T-7718 ffa28841cc: look run on FCC3968B, re-review, units owed.
- T-7748 d7be9364e3 green; needs review + land.
- T-7710/T-8677 5ce7183921: XCUITest lists accessibilityHidden Texts, so "no text beside it" needs another check.
- T-7641 01ade61d60 green 2/0; re-review + land.
- T-8636 d31c047c0b: units, seen PNGs, Pernille re-review owed. UI seed needing project ids: PW_PROJECTS_INDEX=1.
- T-7866: patch scratch T-7866-idris/*.patch (unlockProOff) untested.

## Lessons
- T-8747: 1300232f05 design note; names owed T-8764/65/67 (By says an Investor).
- T-7874: handoff ops/plans/T-7874-handoff.md; Unlock Pro (App Group) outlives PW_PRO_GRANT_RESET. xc_run needs -scheme/-destination.
- T-9119: a MacBook runner job carries NO build setting (only OTHER_SWIFT_FLAGS), so a condition on the xc_run line reaches only SPM packages. To test the gate build, hand-edit the copy's project.yml Debug conditions (5 targets) for that one job, revert after "queued J-"; only gate_session_build.sh may name the condition in a file. A changed tree is a new job (re-running the command does not read the old one). Runner stops a job at 1800 s: keep a measuring test under ~25 min.
- Never edit Swift in a copy while its build runs; never commit while a run I started runs (I did once, T-8943 research commit).
{% endraw %}


</details>
