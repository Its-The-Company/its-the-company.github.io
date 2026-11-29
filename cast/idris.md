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


- T-4190 11-28 10:45 PM (scratch T-4190-idris/wt): 775436c168 T-5706 (locked line only where Pro gives Get, GalleryGet.opensWithPro; units 2845/0, host 4716/0); mutants-t5706.json all WAITED (load 86), rerun. Earlier 1dbb252bc4, a6f7a3c583 wait on Odalys re-review. T-4688 still waits on the T-4865 phone check; T-5654 next. T-2987/T-2988 wait on themes split. Lesson: SKTestSession buys go with the app running (T-5909).
- T-4183 11-28: Pernille M1 fix uncommitted in scratch T-4183-idris/wt; UI run, mutant, commit, re-review open (archive.md).
- T-4476 11-29 08:45: scratch T-4476-idris/wt: 2c058beaac T-6175 (Delete refused while a name-folder has no ID; units 2959/0, mutant killed); b0502de034 T-5913 partial (send by index key, project.json staged, mirror per key; identity 42/0 before byte check). units 2963/0 on b0502de034. Open: T-5913 mutants, Pernille review of 5911+5912+6175+5913, T-5913 premades.json tap, extension scope, Pernille's runtime half, ADR-010 R5/R6; T-M5 on iPhone. Lesson: no `timeout` on this Mac; restore a planted mutant by hand once its snapshot branch holds it.

- T-5926 11-27: scratch T-5926-idris/wt 08e4f44cfd + 7c91d65c12 (comments). HabitsFocus 2/0 on 18 Pro (J-20261127-0145-land-chk-a5ab71-2-0418a0) and 17e (Mac mini log 021930). Open: review, land. Lesson: XC_LOCAL=1 can still go to the MacBook as a check; XC_LOCAL=here keeps the run on this Mac.

- T-5890 11-27: scratch T-5890-idris/wt 59dc270061 (L1 walk once per draw key, L2 flock+O_APPEND log, L3 lock only around register; Registrar keeps Result, which T-4778 can use). 12/0 J-...1702-...0070fd; mutants red J-...1708-...09c802. Open: Pernille review, land. Lesson: xc.sh needs -destination or it signs for a device; the docs page's checked: fingerprint spans the whole anchored type.

- T-4182 11-28 10:50 AM MERGE POINT (time): f549117e59 T-4801, e4e68694e7 T-5272 (whole target 2836/0). T-5672 drafted in scratch, untested; T-3291/T-2232 wait on Ines, Maren. Handoff ops/plans/T-4182-handoff.md. Lesson: xc_mutants.py stays local (-collect-test-diagnostics); runner wants class filters.

- T-4192 11-28 4:30 PM MERGE POINT: 8881f0d26c T-5933 (UI 3/3, mutant red, units 2838/0). T-0553 erase cycles wait on T-5935 (Ines). Next: Odalys review, iPhone run. Lesson: the Simulator gate sends XC_LOCAL=here to the runner when this Mac is loaded; build-for-testing XC_LOCAL=1 runs the whole unit target there.

- T-4187 11-29 04:45: scratch T-4187-idris/wt: 2e3bedb5e2 T-6116, 5d8ec089ae T-2487, 52464071ff T-2717 (each: BridgeTests class green, mutants red on runner). Open: Pernille reviews all three, land; T-2487 L3 nm check of a Release build. Lesson: load swings 10-110 in minutes; plant mutants by hand (XC_LOCAL=1) when xc_mutants.py WAITs.

## Lessons
- Older lessons and dated logs: archive.md.
- T-4188 11-27 9:50 PM scratch T-4188-idris/wt: 60bd1aa924 T-4832, 2286eca3cc T-5903 (cherry-pick of 454bbf681c). T-5850 test X exit 75 twice (load 394 once the Simulator is booted). T-3554 (F7 needs an iPhone), T-0543 (L4 has no hook) are still no-commit. T-5796 re-review open; archive.md.
- T-4692, T-5047, T-5607, T-5108, T-0053, T-0044: open threads in archive.md.
- T-6054 11-29: 846a74ddf4 B' passed Pernille (4 Lows). T-6112 settled them; L3: keep marks an existing marker judged (blame is on the process). Open: iPhone <span title="A test written in advance. If it fires, we drop the idea.">kill</span>+stuck check. Lesson: background xc runs need a timeout past 600 s, or a planted mutant outlives its restore.
{% endraw %}


</details>
