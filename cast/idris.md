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

- T-9254 12-14: 6099a92159 (copy T-9254-idris/wt; fixes Pernille M1 timer after exec, L1 legacy run.json moves) host --both ok, units J-20261214-1801-land-chk-a5ab71-5-119470 12/0 (narrowed to BuilderFunctionScreenTests). Needs re-review + land. Limit: a Button fn naming settings/kept/apps runs as data fn. xc_run works with absolute path, no cd.
- T-8943/T-9119 12-15 group-check reds fixed: T-8943 07b3c3630b (targeted 158/0 on mini), T-9119 583364c527 (copy recreated, untested: load gate). TapStages marks must sit after LaneRestBench reading. xcodegen dirties App/Info.plist (CloudKit keys): checkout before reply. After row still unmeasured.
- T-8658 404890e6 (copy T-8658-idris/wt) units+designer UI green 100/0 (J-20261214-0953-land-chk-a5ab71-5-32aa9c). Owed: seen PNGs light/dark (--here refused, load 20; use -resultBundlePath, export attachments t8658-*), review, land. Background offers Its own only; chip-drop on page chips not built; HomeScreenRow/ProjectBrowser/LayoutEditorDebug touched for Open.
- T-8659 12-14 (copy T-8659-idris/wt, base d8301a367d, moved up from 8d50280be7 by detached checkout: it lacked T-8657): units J-...0905-...08fac1 140/0 at 2ff8cdac; UI AIEditLayoutUITests J-...1027-...33132a 2/0 at 9d6a0b8c (needs LayoutEditorDebug ProStore.start). Build/One at a time dimmed until T-8660; waves not drawn (no T-8653). Owed: seen PNGs (t8659-*, not extracted), Pernille review, host tests.
- T-8386 54351064e7 green 12/0; needs review + land.
- T-7598 78d587451c seen test never run (exit 75). Owed iPhone 904D5C9F, iPad AFBD6D97 +45 min, shots to ops/evidence/T-7550/.
- T-8440 6913e9681c green 13/0; needs re-review + land; 8 suspects unfixed. ConsoleModel with projectStore writes real App Group.
- T-8129 4d6daced32: units, seen PNGs, Maren re-review owed.
- T-7718 ffa28841cc: look run on FCC3968B, re-review, units owed.
- T-7748 d7be9364e3 green; needs review + land.
- T-7710/T-8677 5ce7183921: XCUITest lists accessibilityHidden Texts, so "no text beside it" needs another check.
- T-7641 01ade61d60 green 2/0; re-review + land.
- T-8636 12-14: settled on main 8a42a0ada2, tip a78bd2fa1a (copy T-8636-idris/wt; one conflict, list union). Units J-20261214-2240-land-chk-a5ab71-5-48deb3 5301/0, host --both 9812/0. Landcheck red only on time (widgets+dsl TIMEOUT 600 s at load 24/8 cores, no rerun reached): rerun at low load, then land. xc_run -project PyWidget.xcodeproj (runs in pywidget/ios).

- T-9428 12-15 (copy T-9428-idris/wt): Pernille's M1+Lows fixed, f9eafbdddf b94fd3ccff. Units J-20261215-0038-land-chk-a5ab71-6-498e6e 44/0; UI J-...0050-...43aeb2 7/9 (largest-size floor 2 red, measured 1 row) then J-...0109-...35cd4a green at floor 1. Owed: Pernille re-review, Maren on 1 row at AX5, seen PNGs, Page tap via askPro unchanged.

- T-9429 12-15 (copy T-9429-idris/wt): Pernille's M1-M3+Lows fixed, head e97cc40a6e; host --both 9876/0. Units not run (xc exit 75 from 3:10 AM to 5:00 AM, CPU gate): owed, one unit run (AIEditBuilder blank line only). Test "copy sent before its design" REFUSED by pre-commit test_health (reads a file as text); patch in T-9429-idris/refused-test.patch, not committed. Re-review owed. xc_run path with a space needs quotes.

- T-9430 12-15 (copy T-9430-idris/wt): Layers badge 8a431b237e (ProjectLayers.swift, cards/rows/project page, builder.md). Units NOT run: 10 tries exit 75 (other xcodebuild pid 29211). Owed: ProjectLayersTests+ProjectListingTests, seen PNGs light/dark, review. Pages never badged until T-4478.

## Lessons
- T-8146 fa31ffc648 (b2): #527 trial PASSED 12-14 (cache on, 5030 runs, row in metrics); switch on in branch. Owed: review (runner_cas.json, trial tool, testing.md), land, 3 after-measurements. Long runs: run_in_background + Monitor, never foreground (10-min <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>).
{% endraw %}


</details>
