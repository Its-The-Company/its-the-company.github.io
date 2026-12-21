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

- T-10101/T-9951/T-9953 12-21 (copy T-10101-idris/wt, f268e29dee, 110ba9d858, 33f7c96745; each 82-88/0 on runner): owed: review, land:xc, run_host --both (never got a slot), Photos picker in DeferredKit (PhotosUI refused at launch, T-7877), privacy draft sentence, iPhone run. xc_run needs -destination 'platform=iOS Simulator,name=iPhone 17e'; the run snapshots the tree at its "queued" line, so new files or edits before then are in it.
- T-9840 (copy T-9840-idris/wt, 3773ce5e6f): N10 engine built. Owed: Swift units, review, N10 verdict at settle. Detail in archive.md.
- T-10709 12-20 (copy T-10709-idris/wt, 45db7336c7+72cdbbbaf9+cd6bd688cd card retitles/notes once on unpaired<->missing change): 132/0, jobs_loop 196/0; unpaired JSON assumed. Owed: re-review, land.
- T-10618 12-20 (copy T-10618-idris/wt, tip after 25562b56a0): ColdTapDeviceUITests written, sim build exit 0; phone exit 75 (unpaired). Owed: phone run in <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>-forced Debug, devicectl appGroup pull of routes.jsonl, #503 post, review, land.
- T-10640 12-20 (copy T-10640-idris/wt, branch T-10640-fix a9b3243fb5 on T-6282's 45829fb240): ProjectSetupUITests besides:; J-...0248-54f32b 7/0. Owed: review, land after T-6282.
- T-10581 12-20 (copy T-10581-idris/wt, tip 836c623192 = Pernille L1 guard closes runs parent + L2 words): Sim job J-20261220-0427-land-chk-a5ab71-5-12aaeb (at 3e115742, same code) was running on MacBook 4:54 AM; asks 75 x2. Owed: read that result, re-review, phone run --device (#568), land:xc.

- T-10582 12-20 (copy T-10582-idris/wt, d3bcf77f52..810542046c, 7 partials; 810542046c = Pernille review fixes, untested): Sim ask 75 x2 (queue, 4 ahead). Owed: Sim run of DeviceModulesSlice2/ExtensionRuntime/TreeNodes, re-review, phone run (#568), survey "second run".
- T-10028 (T-10028-reader 427741ad06): Xcode unrun; Sim run, review, held after T-10011.
- T-10082/T-10083 12-20 (copy T-4477-idris: wt branch T-10082-readonly 3dc4b65f9d; wt10083 5cf8545152): J-...0850-299f3c 2 red (test bugs, fixed, unrun, 75 x2). Owed: rerun, review, land.

- T-10786 12-20 (copy T-10786-idris/wt, 4ba996d646+6b88a27052): Home Not the app shows in-hand process lines. Owed: review, land, seen on published Home, #503 cause post.

- T-8112 12-20 (copy T-8112-idris/wt, a2e6751e06+313e6aa6ac Maren's Low: non-worker author keeps old credit): queue_check_test 224/0. Owed: re-review, land.
- T-11029 12-20 (copy T-11029-idris/wt, 6afdbb55f5+0b34b42c57): PyWidgetUIApp from .pywidget() waits out Game Center after launch; GameCenterLaunchUITests. Owed: Sim build, phone run result, review, app-side switch after pause.
- T-10688 12-20 (copy T-10688-idris/wt, ecc4818b83): ui_table reads kept job logs; WKC 3,675 s, own part. Owed: review, land.

## Lessons
- T-10580 12-20 (copy T-10580-idris/wt, branch T-10580-fix 0a773a1565, Odalys fixes): 3 AnyView seams; Sim depths 38/27/38, ceiling 40. Owed: Sim depth rerun at 0a773a15, phone run of 13 cause-A suites, re-review, land:xc, seen in Release. Detail in archive.md.
- T-8042 setWidget paging patch, untested: see archive.md.
- T-10616 12-20 (personal/a2, handoff ops/plans/T-10616-handoff.md): rungs 1-4 run on phone, rows still in App Group, unexported; allowance compiled 9:45. Owed: export (gate, -test-iterations 1), devicectl copy, setWidget retry, rerun, <span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">Ladder</span> 12, review.
- XCUITest isHittable can be true for a row under a pinned safeAreaInset foot: check frames (row.maxY <= foot.minY) before a seen shot.
- T-10128 12-21 (personal/b3 147748b08b): Pattern in Content, its 7 figures as Components. Sim land_xc set 35/0 + UI 1/0. Owed: review, land:xc; whole PyWidgetTests unrun.
- T-11288 12-21 (handoff ops/plans/T-11288-handoff.md): pressed look built 85a1b02883+9ed0f24dd0, reverted untested (Sim queue 75). Owed: cherry-pick, UI run + PyWidgetTests green, L2b row, review.
{% endraw %}


</details>
