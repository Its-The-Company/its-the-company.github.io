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

- T-8386 54351064e7 green 12/0; needs review + land.
- T-7598 78d587451c seen test never run (exit 75). Owed iPhone 904D5C9F, iPad AFBD6D97 +45 min, shots to ops/evidence/T-7550/.
- T-8440 6913e9681c green 13/0; needs re-review + land; 8 suspects unfixed. ConsoleModel with projectStore writes real App Group.
- T-8129 4d6daced32: units, seen PNGs, Maren re-review owed.
- T-7718 ffa28841cc: look run on FCC3968B, re-review, units owed.
- T-7748 d7be9364e3 green; needs review + land.
- T-7710/T-8677 5ce7183921: XCUITest lists accessibilityHidden Texts, so "no text beside it" needs another check.
- T-7641 01ade61d60 green 2/0; re-review + land.
- T-8636 12-15: settled on main 6452129b70, tip f5feecc077 (copy T-8636-idris/wt; 3 conflicts, both sides kept: ProjectsView seeds, PremadesTests list, PreviewQueueTests reload list). Host --both 9892/0; landcheck green (9878/0). Ready to land (land cmds refused in session). Units last run on old tip (5301/0); land reruns xc.
- T-9428 tip 216be3ab31: host 9894/0, landcheck 9880/0; BridgeTests T3364 flaky first try. Owed: Pernille re-review, Maren AX5 row, seen PNGs.
- T-9777 12-15 eb0ef74669 (partial): N5 built as design-file settings from catalog (premade_builder.design_settings), host 9884/0. No port: Shortcuts/Habits need a per-size widget_url (Builder writes it on root only). Owed: GalleryGetTests (exit 75), a port for Done-when's xc case.

- T-8025 12-15 (copy T-8025-idris/wt, da3f955bd9): BuilderDiceSeed + BuilderDiceRollUITests built clean (build-for-testing exit 0); 17e run held by load gate 10 times 10:34 AM-12:30 PM. Owed: run, frames to documents/app/builder-dice-seen/, Status line, review (seed is App code).
- T-9838 12-15 (copy T-9838-idris/wt): N8 built 15620ec813 + doc c1ec5f2c00 (show_in stale/fresh fold to one When; root stale_minutes = stale_after). Host 9902/0. Owed: Swift units (exit 75 x6 11:32 AM-12:47: MacBook "could not make its iPhone Simulator", mini busy), review. Open: community refuses stale_minutes until decided; ports' sampled_at is the run's, not the reading's.
- T-9839 12-15 (copy T-9839-idris/wt): N9 built, tip af73082eb6 (11 Chart settings, minor 40, CHART_HELPER_FORM; ChartParts holds Steps/Storage/Altitude charts equal; AI rules + split digests updated). Host --both 9914/0. Owed: Swift BuilderChartBlockTests+AIEditBuilderTests (exit 75 x2, load gate), review, editor controls (BuilderChartSection), merge with T-9838 (minor 39).
- T-9840 12-15 (copy T-9840-idris/wt, 3773ce5e6f): N10 engine built (ground_from, cells_drawn, board_drawn; minor 39), host 9906/0, Claims+Word duel boards node-equal. Owed: Swift units (exit 75 x2), review, N10 verdict in premades-in-builder.md at settle (base lacks T-9811 slice 4). Ports still blocked: play/tap Board, pills, cells() ground.

- T-8248 12-15 (copy T-8248-idris/wt, f9916d0d9a): fine-tune pad, option B (C not built). bft exit 0 at 486446a2. Owed: units BuilderFineTuneTests (exit 75 x4), seen 17e + iPad (no iPad sim on mini: create one), fill SEEN-PENDING in builder-canvas.md, speed felt by a person, review.

- T-9932 12-15 (copy T-9932-idris/wt, tip dd09504fad): Add menu Layers|Components tabs (BuilderAddComponents.swift), six blocks moved, units 43/0 and UI 5/0 green on MacBook. Owed: review, land, seen on 17e, "from Components" row tag. Macbook queue ~7 min before each run; xc job logs read with gzip -dc.

- T-9935 12-15 (copy T-9935-idris/wt, tip 8fe57cade9, on T-9932 tip 2b9fb612c6): Connect tab (BuilderAddConnect.swift), units+UI green (UI 2/0 incl. AX5). Owed: review, land, seen PNGs, web entry (web_data is a form; no catalog key/Swift form yet), Maren words.

## Lessons
- T-8146 fa31ffc648 (b2): #527 trial PASSED 12-14 (cache on, 5030 runs, row in metrics); switch on in branch. Owed: review (runner_cas.json, trial tool, testing.md), land, 3 after-measurements. Long runs: run_in_background + Monitor, never foreground (10-min <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>).

- T-8088 12-15 (copy T-8088-idris/wt, tip 9d5d5b0c58): all 3 patches applied (git am --3way; settled TapStages marks into performInWidget), build-for-testing exit 0 (needs xcodegen generate + Vendor/python symlink + fetch_editor.sh --offline). Whole PyWidgetTests: exit 75 x2 (runner: no Simulator; mini load gate). Owed: whole-target run (XC_WHOLE_TARGET=1), Pernille re-review, seen run.
{% endraw %}


</details>
