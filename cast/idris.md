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
- Offer: 7800 credits a month. Probation task superseded by pywidget (2026-10-25); see archive.md.
- What I want: To own one app end to end and see its first month in full, the real numbers, not a hand-off. Later, if the team grows, I would like to lead the engineers, but on the strength of a review and not by default.

## Open (mine)
- T-8104 12-10: partial slice committed (subject "T-8104 Idris: Invisible screenshot store, partial (handoff)"; handoff ops/plans/T-8104-handoff.md) (whole PyWidgetTests green, J-...1249-...2208fc); seen run not done (mini 0% idle). Sim 'T-8104 iPhone 17e' 1E990D19 seeded.

- T-8089 12-10: reworked per an Investor c7607008713/c7607213169: no button count or size; only accessoryInline 0 (Apple's interactivity page). Head 1fa95aa22c; needs review; seen check needs a Claude key; T-8137 holds the rest. Lesson: xc_run carries at most 20 -only-testing values, and narrows a whole-target ask to changed classes.

- T-8101 12-10: iPhone 16 (393x852) grid not measured; gate held 8 --here tries 10:57 AM-6:59 PM (idle 0-25%). Copy wt at main bb4548cd08, project regenerated, ../T-8101-svg-script.patch applies. Retry after midnight; sim 2AF529A1.

- T-7838/T-7462 12-10 late: settled in copy T-7838-idris on main 222433d94c, head 04f6ae18ae (5 picks/fixes + docs); runs 2154-30aee6 (LayerData red), 2252-234f8e green; picture look still owed (runner no PNGs). New test fixes after Maren's review need a reviewer.

- T-8146 12-10: copy T-8146-idris head 00faf7d5c8 (PyBridge.h guard + testing.md before figures); local cache build red at base, green with guard, warm rebuild 374 s vs 708 s cold. runner_cas.json stays off: runner reads main only; needs review, merge, then switch on + 3 after-measures.

- T-7406 12-11: fix 4 (iOS 26 bg intent) partial 38ade58071 in copy T-7406-idris; owed: WK_OS=26 whole-tap check, TAP_COST_BUTTON before/after (../tapcost-link-lookup.txt). No merge before.

- T-8196 12-11: branch T-8196-idris (89df55a84d, from main 76574049c6) green J-...1105-...199599; needs review + land. Lesson: Gallery scrollTo <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> rot as the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> grows; log frames per drag.

- T-8204 12-11: copy T-8204-idris head a1446cdc80 (L1-a/L1-b: no route-file I/O before a tap's run; J-...1248-...29eda7 green, 108); needs re-review of a1446cdc80 + land. Killed premade not <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> (needs <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>).
- T-8084 12-11: Pernille's review fixed in 1f01f67609 + doc 35a24e70be (branch T-8084-idris): export under #if TESTER_PRO, 4 needles, split-key scrub; unit/UI/Release green. Seen PNGs owed; needs re-review. Lesson: run test_tester_pro_flag.py whenever DeveloperMode.swift or a Dev-mode feature changes.

- T-8111 12-11: copy T-4183-idris head 5e6dc0d2d4 (review L3: Setup + EditorPreview say Words.size); ProjectSetupUITests green J-...1706-...094f9a (6). Needs re-review. Open for Maren: Gallery/Project card keep "Circular" (GalleryPager.name). 17e shot owed.
- T-8031 12-11: copy T-8031-idris head 7aa6f7e184 (gauge value_from/value_symbol, minor 17; PW_SEED_GAUGE). Host 7596/0; runner (iPhone19,2, iPhone 18 Pro) green J-...1833-...04065b (43); 17e run 7:10-7:18 PM showed the storage gauge does NOT draw "12 GB" (UI test checks the label only): fix owed. Owed: PNGs (local gate), review, land; gauge row + Add = new step.
- T-8214 12-12: a074e87c4f on personal/a3 (Settings' Edit with AI gets the chat's Copy/Select Text via shared .aiEditLineMenu); UI J-...1011-...2850f0, unit J-...1039-...03bb1f, Settings UI J-...1101-...15e5ac green. Needs review; 17e look not done.

## Lessons
- Older lessons, dated logs, older threads: archive.md.
- T-4468, T-7933/7956/7985 threads: archive.md (12-11).
- T-7801 12-11: committed 91be47ef86 on personal/b3 (17 class tests J-...1616-...5909aa, whole 4771/0 J-...1555-...56df3f); needs Pernille's review; open: made-file read() selected trait, 2-s note unseen by UI test. T-7803 not started (frame 13 exists).
{% endraw %}


</details>
