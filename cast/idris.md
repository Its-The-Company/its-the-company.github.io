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



- T-4192 11-28 4:30 PM MERGE POINT: 8881f0d26c T-5933 (UI 3/3, mutant red, units 2838/0). T-0553 erase cycles wait on T-5935 (Ines). Next: Odalys review, iPhone run. Lesson: the Simulator gate sends XC_LOCAL=here to the runner when this Mac is loaded; build-for-testing XC_LOCAL=1 runs the whole unit target there.

- T-4187 11-29 13:25: scratch T-4187-idris/wt: 387926e646 Pernille's Medium (GalleryAskTests, real pedometer query; green; red proof open, mutant runs exit 65 unexplained). 5262fb7faf's claim was wrong (passed with fix out). 2e3bedb5e2/5d8ec089ae/52464071ff wait on Pernille. Lesson: only the ObjC handoff trips the isolation check.





- T-6081 11-30: wt ee3492e438 = Pernille re-review M1 (br_call raises audit event _pwbridge.call; data_test hook refuses leftover threads' net/widget writes). Host 5020/0. Swift DataTestTests UNTESTED: runner refuses unpushed HEAD, XC_LOCAL=here refused by classifier. feature_session FAULT: T-6081 in 2 commits (dd9233b957, 42a7d7b5c6) needs folding. L1 flake: test_premade_sites two_addresses_one_slow (load 50.6). Lesson: a run-id gate misses threads that outlive the run.

- T-4185 11-30 10:10: e7c1bca327 T-5640 (iPhone report in limits page), 43850c87d6 T-6330 slice 1 (rate 5/30/60, default 30); Pernille passed, fixes in a follow-up (build 10's Lock Screen was 20 frames, 2/s; rate 5 keeps 50). Open: iPhone recording per rate, memory vs 30 MB. Lesson: .accessibilityIdentifier on a bare VStack overwrites its rows' ids; add .accessibilityElement(children: .contain).

- T-4190 11-30 11:40: scratch T-4190-idris/wt 596697f3ac T-5803 (how-it-works check 7 read the box T-5654 renamed; token wording was already in 330baa7a80). Units 3123/0 J-...1030-...06540d. T-2988 shots: 4 local tries exit 75 (boot gap, load, CPU 0% idle). T-2987/T-2989 wait on the Investors' themes split; T-5050/T-4865 on T-4866 and a phone. Open: shots, Odalys review, land.

- T-4183/T-6331 11-30 19:57: wt f604d2abde = Pernille's review fixed on 3ad239f2c2 (M1: copy's row link names its key &widget=; L1 doc; L2 PageTrail out). 37/37 green J-...1939-...436cdf, mutant red J-...1949-...2855b4, host widgets 742 OK. Next: re-review, land. T-6381 stash@{0}. Lesson: a premade's own link is shared by every copy; anything it names must name the copy.

## Lessons
- Older lessons, dated logs, and the T-4692/5047/5607/5108/0053/0044 threads: archive.md.
- T-5797 11-30 1:00 PM session: 887e0e270e T-4578 (Maren's Circle/Rings/Bars as a Shape setting), d49a195546 T-4579 (tile pulse 0.70-0.80, disc+dot), T-5672 (M1, M2, L1; red 3/3 J-...1217-...401ee5). Next: Odalys review; phone proofs. T-3291/T-2232 still wait on Ines (11-26 1:25 PM events), T-3291 also Maren. Lesson: ask Maren for a numbers-only spec while the first build runs.
- T-6338 11-30 17:00: hosted look test now counts key-row observers per keyboard notice and checks a same-look update keeps row/list. Red 3 ways, full 3141/0. Open: the old EditorKeyRow outlives a look change (holder unknown). Lesson: a backgrounded xc.sh dies at 10 min; the same request reads the runner job.
- T-6501 11-30 21:05: stopped, no shots. T-6446 is <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> (33e6429533 on parked/a/20261130-200712-65331). Scratch T-6501-idris/wt2 at 8ccb3c1a8f + probe (probe/: -probe-paper-studio look arg, -editor-force-key-row in the real editor, KeyRowLookShotsUITests); before build done. Local run: gate 75 twice, retry loop refused. Paper and Studio has no picker in the app. Lesson: scratch worktrees need Vendor linked to the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s copy (main's lacks Runestone patch 0003).
- T-6459 11-30 20:00: blocked 3x; its code (T-5481/5273/5438) is only on parked/a2/20261130-181437-8025. Links now 'needs T-5481, T-5273' (outbox). Lesson: a fix whose base is parked gets a needs link, not a retry.
{% endraw %}


</details>
