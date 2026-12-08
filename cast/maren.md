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


- 12-01 T-6572: pro_card.$status APPROVED (inside voice item 8; state_words.py archive gate passes). Lesson: a PROPOSED row inside the guide blocks the store archive; approve it when the guide covers it.
- 12-01 T-6307: site_t4109 red: titles "T-5047 at <hash>: ..." and "T-4914 handoff: ..." kept their ID. Fixed in tools/site/shorttitle.py (LEAD_ID_AT; REVIEW takes a bracket after the ID), no document edited. Lesson: fix the derivation, not the records; new review-record title shapes need a lead rule.
- 12-03 T-5708: add-sheet steps checked on iPhone 17e Sim (iOS 27); home1/home2/lock2 corrected, approve card drafted (ops/requests/t5708-add-steps-card.md). Lessons: PyWidget's widget picker opens on Python location widget (no Gallery items), say "swipe to Python widget"; "TEST_RUNNER_X=" as an xc.sh arg is a build setting (never reaches the test) but keeps the run on the Mac mini.
- 12-05 T-6617: site_home_replace_test red nightly = no Playwright on host; LiveRunning now skipTest (import and launch), run passes 9 tests, 1 skipped. Lesson: macOS has no `timeout`; use tools/with_timeout.py SECONDS LOG -- cmd. This suite builds the site first (~150-220 s).
- 12-05 T-7445: Builder layout 2 mockups (pywidget/docs/design/builder-layout-2/, kit.py idiom, Swiss tokens); build lines T-7454..7459 wait for Investors on #325. Lessons: Playwright is only in /usr/bin/python3; board_tick add writes the main checkout's board, wants --by and no Base/By, titles <=10 words/64 chars, names <=48; kit's contrast check sees text under overlays, so check only overlay words there.
- 12-07 T-0447: 2nd pass on 56 prompt pictures PASS (board note, this commit). Lesson: at AX5, UIAlertController scrolls title/Cancel out of view with a field and hyphenates; that is the system's, note it, don't fail it.
- 12-07 T-6757: failure mark vs refresh button decided (screens.md box "The failure mark and the refresh button"; state-spec s2 note): button stays top right (Investor #325 c7141696226), the slot moves to bottom right; build line T-7686 (Idris). Lessons: a screens.md "## " box needs an anchor+fingerprint (how_it_works.py missing() fails otherwise); board_tick add wants a docs page in an app line's Done when.
- 12-07 T-7647: Siri/Shortcut words, copy-card T-0510 rows 26-39 (title: main.py = project name). Lesson: Apple leaves the app name out of responses; name PyWidget only where the next step is.
- 12-08 T-7479: Code Size row seen light/dark, doc says the arrow does not dim at 100%. Lesson: xc_run exit 75 with "your turn is kept" = ask again; the UI run took ~12 min, so background it and wait with tools/with_timeout.py sleep.
{% endraw %}


</details>
