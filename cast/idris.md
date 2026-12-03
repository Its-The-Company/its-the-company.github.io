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

- T-4577/T-4556 12-02 14:57: scratch T-4478-idris/wt d495d715d6 (slice 10): testY watches its clock (stop redraws >1100 s, fail before tap >1500 s). 12-01 PM: 480/634 s were SpringBoard 60 s idle waits per long-press, not the tap; perform() ran in PyWidgetExtension. Open: testY green (gate 75 x2 12-02, CPU 0% idle), save run lines. Lesson: read the t= lines before blaming the step that was cut off.

- T-5659/T-5663 12-01 15:05: scratch T-5796-idris/wt 575dfbd33e = Pernille review fix on d45019ff9e/106b468862 (M1 pywidget_builder in <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>.NEVER, L1 flip past LIMIT is look:, L2 Empty self-judging, L3 no task numbers). Host 5350/0, xc J-...1457-...11979a 3/0, NEVER mutant red. Open: re-review, land, iPhone. Lesson: a bundled file's import is never "user"; only NEVER stops it.

- T-6692 12-01 4:15 PM a2: Pernille T-4182 M1/M2/L1-L3 fixed on ea89294f68. Red J-...1538-...025736 (4/5; sentMark is coverage), green J-...1546-...547cbb, all units 3309/0 J-...1552-...54d209. Open: review. Lesson: a review's "stored X, shown Y" can be backwards (tokens were <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span>); read the store first. Main repo core.bare=true at 15:56: use GIT_WORK_TREE.

- T-6741 12-02 01:15: review fixes 5cfa54d1bc in T-4477-idris/wt. Units 38/0 J-...0100-...4655ee, UI 2/0 J-...0105-...02d467. Open: re-review, land, a person's look. Lesson: SwiftUI builds AX elements in a unit host only with _AXSSetAutomationEnabled; it hands .accessibilityActions to UIKit last first.

- T-4904 12-02 03:20: 82fca0fd07 in scratch T-4183-idris/wt (Pernille's draft + Z test, s2.3.2). Green J-...0306-...393675 100/0, red J-...0310-...525b29, host 5660/0. Open: Pernille review, land. T-5896: full suite green J-...0249-...41d499 (3450/0); runner_watch ticks it on the next daily. Lesson: build Gregorian Y-M-D with Calendar(.gregorian), never .current; mutate countdown.py in place (PW_PREMADE_DIR masked).

- T-6745 12-02 14:40: b8bbaedaf0 in scratch T-6745-idris/wt: 264 catalog keys, concat/verbatim fixed, 'Part of %@' used, 'Widgets' manual; baseline empty, strings test 16/0, build-for-testing 0. Open: Ack unit run (mini gated exit 75; runner J-...2855bf no result), review, land. Lesson: runner_queue.py with no args QUEUES a job; use --help only.

## Lessons
- Older lessons, dated logs, and the T-4692/5047/5607/5108/0053/0044 threads: archive.md.

- T-6716 12-03 01:00: 911b3c4ad5 seen part (UI walk light/dark, 18 shots in docs/reviews/t6716-evidence). Open: review; reader words for "version": 2 and red-on-blue Add it back (Maren). Lesson: runner returns only failing shots; take shots with --here and -resultBundlePath.
- T-6542 12-01 (detail in archive): XC_LOCAL=1 from pywidget/ios sends HEAD plus uncommitted paths to the runner, so red/green needs no commit or boot here. T-6446 open: archive.md.
- T-4477 12-03: e0cbd84111 T-5817 seen; 547216fd41 T-6081 partial. Open: weather seen proof, review. Lesson: a runner job outlives a killed xc_run.
- T-6923 12-03 01:50: 209d705bb0 on personal/b: version error words (design.py+Swift reader), Add it back not default. Units 3503/0 J-...0125-...337793, UI 1/0 mini. Open: review, land; Maren on all-red buttons. Lesson: runner returns shots only for failing runs; passing shots need --here (45 min boot gap).
- T-4185 12-03: 405b3a90f2 T-5830 partial (AnimationFrames: pictures/video to PNG frames; unit 45/0 J-...0223-...300352). T-4638 still only needs the Release run: Mac mini CPU gate held it 60+ min; patch in scratch T-4638-idris. Lesson: H.264 shifts pure green to (67,251,0); classify frames by nearest colour.
{% endraw %}


</details>
