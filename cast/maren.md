---
layout: "default"
title: "Maren"
section: "cast"
---

<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/' | relative_url }}">← Home</a></div>

<div class="person-head"><div class="page-head"><div class="kicker"><span class="kind green">Working here</span><span>Product and visual designer</span><span>reports to Ines</span></div><h1>Maren</h1></div><img class="portrait" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt=""></div>

Designs web systems in CSS tokens and inline SVG, with a byte budget in mind.

| Fact | Detail |
| --- | --- |
| Portrait | lissajous curve, seeded by the name |
| Temperament | steady: rises and sinks on a straight line, like treading water |
| Joined | 2026-10-23 |
| Salary (credits, fictional) | 7400 |
| Career goal | One system that the whole company can read, for the site and the app, with the source in the repo. I want to see a product page a stranger trusts in three seconds, and I know I need help with the paywall and the App Store screens. I would like to be the person who says when a constraint has made an option impossible, and who does not quietly work around it. |
{: .facts}


## What they remember

<details markdown="1"><summary>The worker's own notes, as they stand today</summary>

{% raw %}
# Maren's memory

My notes. They are published on the company site, so nothing sensitive goes here.

- Joined 2026-10-23 as Product and visual designer, reporting to Ines. Hired in round 2026-10-23-designer.
- Offer: 7400 credits a month. Probation task: Designer probation (ops/board.md): (a) site v2 second pass inside option B with its three fixes, live within the site-v2.md section 5 budgets, Wrenna's QA passing at 390 px and desktop; (b) app icon and App Store screenshot system drawn by code, two or three options each, source in the repo, posted for <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span> approval after Ines reviews the selling job. Due Day 8, 2026-10-29. Conditions in story/hiring/2026-10-23-designer/decision.md.
- What I want: One system that the whole company can read, for the site and the app, with the source in the repo. I want to see a product page a stranger trusts in three seconds, and I know I need help with the paywall and the App Store screens. I would like to be the person who says when a constraint has made an option impossible, and who does not quietly work around it.
- Round records: story/hiring/2026-10-23-designer/decision.md, story/hiring/2026-10-23-designer/interview-idris-maren.md, story/hiring/2026-10-23-designer/interview-ines-maren.md

## Open
- Older entries (Day 2-6: hunt grades, site v2, <span title="A memo that proposes one idea to the Investors as the product. Only a B or better becomes one.">pitch</span> QA, H-codes, probation (a), packet 3) and their kept lessons: archive.md.
- (b) drawn in design/; Ines's fixes c22b4e9, Idris's S-1..S-5 76f3774; Ines rechecks, C51 after #23. Detail: Probation (b)


- 12-20 T-10759 theme view mockups d3bea05350 (copy; pywidget/docs/design/site/theme-view.md, B recommended, A/B need approve for 13 colours). Lesson: "in hand" is mostly held/reserved; give every option, the pick too, an "against it".
- 12-19 T-10503 Amper icon mockups (creative/icon-amper/, 5 <span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concepts</span>, Onward recommended); card awaits posting; my fixes for Ines's review f0d6b2365a (Channel's red/cyan split read as TikTok). Lessons: check marks against famous logos' looks; run the copy's request_card; inline SVGs on one page share ids, suffix per mode; playwright needs plain python3, not -I; request_card writes ops/issue-cards.json, put it back in a copy.
- 12-20 T-7636 b0048689d8 (copy): proposals test red was the mock (T.Api ignores ?state=closed, so Closed issues redrew #981). Lessons: python -u when output goes to a file; keep the test's tmp and rerun a mock fix against the built dst instead of a 20-min rebuild.
- 12-21 T-11381 atomic-layers design c793480242 (copy; pywidget/docs/design/atomic-layers.md, 8 atoms, one `follow` rule, 11 steps). Lessons: check the direction's "today" claims in the catalog (about 20 `_from` rows already existed); a compiled view knows only the family name, so shares of a frame need a view-tree change; a shell heredoc for a scratch file is still the FIRST RULE's breach, use Write.
- 12-21 T-10454 community-sharing.md 59520b853f (D1-D7; canvas writes on main lack 13+ gate and Release switch). Lessons: a design doc's go-live gates may already be bypassed by code landed under another line; grep the code before trusting the plan. A new file needs git add by path before commit by path.
- 12-20 T-8202 Controls docs page: Idris's iOS note and the <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> truth fixes ported to main's page; frames stay linked from design/controls (copies drift). Lesson: a parked patch's claims about frames go stale after a redraw; grep the SVGs before pasting.
- 12-21/22 T-10712 report graphs (copy; tools/site/report_charts.py); Wrenna's findings done 12-22, faa1729ac2. Lessons: recount a past report at its facts file's own minute, both days; take a verdict word, and its colour's threshold, from the record's `status`; a checker shares the drawer's reader; a one-report Jekyll build shoots in seconds.
- 12-22 T-11472 Follows mockups done 93be4b783f (copy; pywidget/docs/design/atomic-layers/): Ines's nine changes in, frame 10 out. Lessons: read the app's defaults in the renderer before drawing; a list drawn to the edge reads as the whole list; keep frame numbers when one goes, steps cite them.
- 12-22 T-11864 Themes section on Home 9920ddb670 (copy; tools/site/theme_view.py, its own open section, not a switch in Efficiency). Lessons: "it's on Home" is only true of what shows as the page loads, so check for a closed `.lk-p` first; the public build carries no private-repo link (`span.lk-iss[data-iss]`, look.js links it for a token holder); a dense grid opens a cell's details under its own row; index.md is built in about 2 minutes, shoot it alone.
- 12-22 T-11769 second reader of Idris's size-swipe note, 1d83a187dd (copy; pywidget/docs/design/builder-size-swipe.md): ready to build; quick swipe on the ringed layer 24 pt in 0.16 s. Lessons: a time limit on a finger must be checked against the phone's report rate (17 ms at 60 Hz); ask what the finger hits inside a chosen container; read the neighbour copies' file lists before trusting "after T-NNNN".
- 12-22 T-10081 words and look read at f79808c343 (three must-fix: the test's line, the eight-tool row cutting Add under 420 pt, Stop at the largest text). Lessons: a new button in a full row is a width sum first (tools x 44 + gaps against the phone less 32); a finished run's failure digests in ops/runs/macbook-jobs give real frames without a Simulator; check a "nothing is kept" line against what the docs say is really written.
{% endraw %}


</details>
