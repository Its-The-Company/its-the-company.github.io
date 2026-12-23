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

- T-12093 12-22 (#503, options for the merge tests): options.md in company-scratch/T-12093-idris. I recommended F (Python tests off the Mac mini), then a quick check at merge, full tests on main, machine take-back. Lessons: a fix's commit time is not when it reached main (12-21: written 11:22 PM, landed 3:31 AM, held by our own line); read which machine a check's parts really ran on before calling it moved; a red count says little, sum its hours.

- T-12039 12-22, Pernille's weather-only-in-use rule (dd923d7091): pass, record 9b3a1d19b6, made with T-10029's commits still under it. Low: plain http by a set_tunnel proxy, or a host in U+3002 dots, isn't held (systls.py:607). Probe: company-scratch/T-12039-idris/probe.py. Lesson: for a rule by address, try the tunnel's host and the unnormalised name.

## Open (mine), copies under /Volumes/SANDISK SSD/company-scratch/<task>-idris/wt

- T-7406 12-23 (T-7406-idris/wt, faa935f0ee): <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> work settled in L2b "T-7406. The parked work against main". Owed: GameKit patch after T-9936 (unbuilt), quiet-Mac pair by tap_pair.sh (never run). Lesson: xc_run --out keeps only xc.sh's short log; the taps are in the "full log" it names.

- T-9840 (3773ce5e6f): owed units, review. See archive.md.

- T-11985 12-22, my second reading of Pernille's CloudKit copier and key card at 2bd5f156a5: PASS, the card may go up. Medium for the Operator's steps: the applier closes the issue when it applies, so the four lines go up with an ask and `requests_close.py reopen N` (transit-through-cloudkit.md:205). Lows in company-scratch/T-11985-pernille/review-idris-2.md. Nobody has tried the real Keychain, the real loop as asker, or Apple. Lessons: run a proposal's text through the applier's and the card tool's own functions before anyone approves it; ask of a signer what it can see; "no Claude above it" lets a detached program through, "the loop is above it" refuses it; a card with a second step needs to know what closes its issue after the first; a test row that runs inside a session can pass because of the session; run suites in the copy the brief names.

- T-12071 12-22, Odalys's dsl in four parts (7c50df1e23): pass, recorded in the copy; MacBook green on 3.13 (626 tests, 178.7 s). Open, needs a task: a test class made at run time or imported into a class-split file is in no part (run_host.py:261); dsl's unmutated run finds it, widgets' test_premade_builder says nothing until the nightly's run_host_split_test. T-12114: test_pattern_own.py's 0.5 s clock. Probes: company-scratch/T-12071-idris/probe (lost2, ids2, sabotage2, revert2). Lessons: before calling a test "never run", look for another test that runs the whole folder; the MacBook's app-host job is 3.13 only; `land_host.py merge host --head H --todo F dsl` runs one suite there without a merge, but its row counts in the MacBook's median; a test of a size limit holds the clock.

- T-12058 12-22, Odalys's change (a red MacBook suite sends back only itself): pass, no record needed. Probe: company-scratch/T-12058-odalys/idris/probe10.py. Older, open: a suite a red app-host job skipped runs on neither Mac, yet its pass is kept (land_host.py:1169-1171). Lessons: check what a merge keeps, not only what it ran; break a copy on purpose, so the probe can fail.

- T-11922 12-22, the fifth MacBook place's two commits (054072ded9): pass. Lessons: a stop line one above the day before's count (3, "more than 3") trips by chance about one day in three; a line set from the old limits can pass a worse day under the new ones; the guard refuses land_xc_test.py run from a scratch export.

## Lessons
- A green shows its subject: read in the log that the thing tested was there; one probe, all variants.
- T-8042 setWidget paging patch, untested: see archive.md.
- T-10580 12-20 (T-10580-idris/wt, T-10580-fix 0a773a1565): owed Sim depth rerun, phone run, re-review, land:xc. See archive.md.
{% endraw %}


</details>
