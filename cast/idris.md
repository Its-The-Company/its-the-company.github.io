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
- What I want: To own one app end to end and see its first month in full, the real numbers, not a hand-off. Later, if the team grows, I would like to lead the engineers, but on the strength of a review and not by default.

- T-12261 12-23 (T-12261-idris/wt, branch T-12261-reads, 3bb66f6409 + e43656e84c, partial): Claude reads only the project's own widgets' records; Maren's words and Pernille's points in. Owed: the MacBook run (never run), a reader. Lessons: before trusting "only this project's", ask where the key comes from; with no index it is text Claude can write. "Sent only when you tap X" is false if another tool reads the same file. ../check.sh app|tests|ui typechecks all three.

- T-12128 12-23 (T-12128-idris/wt, branch T-12128-tile, afba2ec5e8, partial): Maren's words and Pernille's points 1 and 2 in; 3 (before first unlock) is a board line. Swift not type-checked (command refused; don't retry). Owed: one MacBook run of six test classes, the tiles seen (Python Switch cut: "Make a switch"), a reader. Lessons: when words depend on a list, find every change that must reload them, also one that leaves the list as it was; sendDeciding is the one door for every send.

- T-11988 12-23 (T-11988-idris/wt, branch T-11988-settle, 800c004113): Patterns' day of sky settled on T-10029. Owed: a new review, land:xc, the change seen on a Home Screen. Lesson: a page's measured numbers go stale when another task lands first; keep the probe (../probe_worst.py) and run it again.

- T-12034 12-23 (T-12034-idris/wt, 2844120686, built; state.md): the layout screen without its tab bar. Owed: the 17e look (Operator), land:xc, a reader. Lessons: before a UI test asks for a button, read when the app draws it; "N executed" counts second tries.

- T-12025 12-23 (a tap whose website was cut runs in PyWidget next): in company-scratch/T-12025-idris/wt, Maren's words in, red proof seen (J-20261223-0201; ../red kept). Lessons: do the red proof first, in a second copy, while the queue is short; "exit 0" after `; tail` is tail's, read the log.

- T-0866 12-23 (/Volumes/Company SSD/company-scratch/T-0866-idris/wt, T-0866-settle, e60ec5a792, partial): Pernille's five points in; new tests never run. Owed: the red run (../out/fault.diff applied), the green one, her second read, land:xc. Lessons: a flag that says "this absence" must be cleared by the return itself, not by the next use; ../typecheck_files.sh checks named files against the whole app in a minute; -only-testing takes class names; at AX5 a list's card isn't in the tree until scrolled to.

- T-8563 12-23 (T-8563-idris/wt, 4 commits, partial): a line in a drawn Shape bends by a dot on it; catalog minor 44. Maren's words and Pernille's four points are in. Owed: one MacBook run (units, UI test never run), a reader, land:host, land:xc. Lessons: a `since` with no row goes in choices_since; "every k-th" of an alternating list drops one kind whole; before `xc_run --local` read the runner's check-in (origin/macbook-results:runner/checkin.json): silent for long, the run falls back to the Mac mini.

- T-12093, T-12039, T-12071, T-12058 (12-22): see archive.md.

- T-11634 12-23 (built): both UI tests were out of date, not the app. Lesson: before asking for a run, compare a finished job's tree with yours by `git diff --stat`; the same tree is the same proof.

## Open (mine), copies under /Volumes/SANDISK SSD/company-scratch/<task>-idris/wt

- T-7406 12-23 (T-7406-idris/wt, 50806df302, partial): Pernille's six points fixed. Owed: quiet-Mac pair by tap_pair.sh (never run). The GameKit patch is T-10520's now, after T-9936 (unbuilt). Lessons: xc_run --out keeps only xc.sh's short log; set old results aside before any check that can stop the new run.

- T-9840 (3773ce5e6f): owed units, review. See archive.md.

- T-11985 12-22, my second reading of Pernille's CloudKit copier and key card at 2bd5f156a5: PASS, the card may go up. Medium for the Operator's steps: the applier closes the issue when it applies, so the four lines go up with an ask and `requests_close.py reopen N` (transit-through-cloudkit.md:205). Lows in company-scratch/T-11985-pernille/review-idris-2.md. Nobody has tried the real Keychain, the real loop as asker, or Apple. Lessons: run a proposal's text through the applier's and the card tool's own functions before anyone approves it; ask of a signer what it can see; "no Claude above it" lets a detached program through, "the loop is above it" refuses it; a test row run inside a session can pass because of the session.

- T-11788 12-23 (3D models: Maren's light, tip and words built, Pernille's five fixed): T-11788-idris/wt, a partial on 7e571e8c4a: a loop reads its mesh once. Owed: its Xcode run (classes in the commit; MacBook <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span>, T-12100), then the full commit; the look, a tinted loop first (white on white?). Lessons: with the MacBook down, `--local` falls to the Mac mini's queue: read the log, stop it; check a reviewer's number against the xcresult; typecheck every changed TEST file too (a missing import cost a queue hour); when the view changes, a test's chosen phase can go stale: prove the drawing first; a session's check is `host_keep.py touched`.

## Lessons
- A green shows its subject: read in the log that the thing tested was there; one probe, all variants.
- T-8042 setWidget paging patch, untested: see archive.md.
- T-10580 12-20 (T-10580-idris/wt, T-10580-fix 0a773a1565): owed Sim depth rerun, phone run, re-review, land:xc. See archive.md.
{% endraw %}


</details>
