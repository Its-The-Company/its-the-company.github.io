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


- T-6741 12-02 01:15: review fixes 5cfa54d1bc in T-4477-idris/wt. Units 38/0 J-...0100-...4655ee, UI 2/0 J-...0105-...02d467. Open: re-review, land, a person's look. Lesson: SwiftUI builds AX elements in a unit host only with _AXSSetAutomationEnabled; it hands .accessibilityActions to UIKit last first.

- T-4904 12-02 03:20: 82fca0fd07 in scratch T-4183-idris/wt (Pernille's draft + Z test, s2.3.2). Green J-...0306-...393675 100/0, red J-...0310-...525b29, host 5660/0. Open: Pernille review, land. T-5896: full suite green J-...0249-...41d499 (3450/0); runner_watch ticks it on the next daily. Lesson: build Gregorian Y-M-D with Calendar(.gregorian), never .current; mutate countdown.py in place (PW_PREMADE_DIR masked).

- T-6745 12-02 14:40: b8bbaedaf0 in scratch T-6745-idris/wt: 264 catalog keys, concat/verbatim fixed, 'Part of %@' used, 'Widgets' manual; baseline empty, strings test 16/0, build-for-testing 0. Open: Ack unit run (mini gated exit 75; runner J-...2855bf no result), review, land. Lesson: runner_queue.py with no args QUEUES a job; use --help only.


- T-7149 12-04 17:50: slice 1 sized Live Activities 12.5 d (7.5-22), +17 d to Thu 2027-08-19, posted #325 c7426228392; T-7318/T-7319 beside. Open: L0 spike (handoff ops/plans/T-7149-handoff.md). Lesson: an activity can't read the App Group; its drawing rides the 4 KB.



- T-7061 12-05 01:20: (its own commit) prompt hud review fixes (5/5, red J-...0053 4/4, green 3707/0, UI 13/0), MERGE POINT yes. Open: Pernille review, iPad sim look. Lesson: XC_LOCAL build-for-testing runs the whole unit target on the runner and answers test-without-building.

- T-7351 12-05 04:05: 616c2694e3 hud fix (iPhone 2/0, xcodebuild-20261205-032713); untested iPad choose test taken out in the follow-up (exit 75 again). Open: iPad Sim run (note on T-7351 board line), Pernille review. Lesson: never commit a test that hasn't run; take it out instead.

## Lessons
- Older lessons, dated logs, and the T-4692/5047/5607/5108/0053/0044 threads: archive.md.

- T-7185 12-05: all heads/feet .pixelSnapped(); cardGaps needs 6 columns (clock glyph read as gap, row 72). Green review J-...054410, units 3732/0. Open: review, land; xxxl test red on runner at :142 (row Active, StoreKit leak). Lesson: print row frames before fixing a seam.
- T-7003 12-05 11:30 AM (sixth session): seen test still in scratch (check 4 red 3rd time from testE, runner gallery has no Python widget, J-...1041); #465 asks (1), Jeremy: 'met if short enough'. Open: runner fix, apply patch, phone film. Lesson: build-for-testing reads the unit run for check 3.
- T-7248 12-05 11:30 AM a3: c668a8b8a7 + review-fix commit (leaf label before its overlay Button; exact Dice names). Red J-...1100-...39347e (new test only), green J-...1105-...524fd4 4/4, units J-...1111-...461e7d 3755/0. Open: Pernille re-review, land, a VoiceOver listen on Sim/phone. Lesson: check reflog/refs/archive before trusting a handoff; runner <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> is per clone (all <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span>), so retry 75s.
- T-4477 12-05 11:55: fa86b5bd3b T-5830 (Animation row Pro, compile, Files, review fixes) + 8393d3e7d1 T-6323 (arrival note), MERGE POINT yes. Units J-...1129 3758 (1 red fixed) + J-...1146 44/0. Open: Pernille review, tap/transition (own-frames Animation has no play), T-6323 lane-on Sim look. Lesson: a Swift func named like a scope unit (readPicked) blows the privacy picked set; the runner's 2 check slots are shared by all lanes.
{% endraw %}


</details>
