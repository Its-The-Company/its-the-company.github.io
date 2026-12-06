---
layout: "default"
title: "Equal accounts at full speed (an Investor #325, 12-06)"
section: "documents"
description: "All three accounts use their plans fully on the product, with the same settings and an even share of work that does not overlap. Nothing that holds work back for pacing alone stays."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/equal-accounts-full-speed.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 46 · Sun Dec 6</span><span><code>ops/plans/equal-accounts-full-speed.md</code></span></div><h1>Equal accounts at full speed (an Investor #325, 12-06)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Asked: Evan, #325 c7461202459 (11:58 AM ET 12-06), plan mode; answers c7461367102 (12:10 PM ET). <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">Ruling</span> recorded in
log/rulings.md (2026-12-06 11:58 AM). Written by the coordinator, main account.

## Goal
All three accounts use their plans fully on the product, with the same settings and an even share of work that does not
overlap. Nothing that holds work back for pacing alone stays.

## What the records showed (12:01 PM ET)
- Week used: a 17%, b 12%, main 6%; every five-hour window read 0% (ops/metrics/dispatch_meters.jsonl, 11:30-11:37 AM).
- Every account was on Double Spread (ops/usage_mode.json), which held main's pool to 3.
- Sessions at once: main 6, a 3, b 2 (ops/areas.json slots_by_account). A personal account can run at most 3
  (tools/areas.py SLOTS_MAX: personal_tick.sh takes slots 1 to 3).
- The MacBook runner runs 4 jobs at once (ops/runner_slots.json, T-7071); in-work checks before review may hold 2
  (tools/land_xc.py in_work_cap); merges keep their own. My own last four tries all came back "full".
- Open steps by area: a 94 (Builder 53, Widgets 41), b about 63, main 23, most of main's held on a phone or an upload.

## What the answers decided, and what was done at once
1. Sessions (Q1: 6 each if it helps, else fewer and larger). Six personal sessions each would put 12 to 18 sessions
   on the Mac mini, whose room is 6 to 9, behind 4 runner slots: more waiting, not more work. So: **3 each, each a
   whole feature batch** (main 6 -> 3, b 2 -> 3; commits fedbdea9ee, 774eeb6b15). Raise it only when the runner
   stops being the limit (T-7531 measures that).
2. Pace (Q2: cut what limits work). **Lock In for every account today** (ops/lock_in.json, 12:10 PM ET); T-7530
   makes full speed the standing pace so no daily step is needed. The weekly limit still stops an account, and an
   account at its limit still gets an issue for the Investors to restart it (an Investor 11-25 6:49 PM).
3. Test Mac (Q3: do what is recommended). T-7531, below.
4. Areas (Q4 A). **Widgets on the Home Screen moved from a to main** (774eeb6b15): a keeps the Builder (53 steps),
   main has Widgets plus release, foundations and Pages (64), b keeps scripts, editor, premades and Gallery (about 63).
   Running sessions on the moved features finish first; main never takes a feature another account holds.
5. New features (Q5 A). T-7532: a list for the Investors' approve; nothing is added before it.

## Steps
- **T-7530** (tools, Odalys): a "full" pace in tools/usage_mode.py and tools/governor.py: the whole pool the machine
  allows, every day, until the weekly limit; every account set to it; Spread and Double Spread stay readable for old
  records but are no longer offered. Tests in tests/.
- **T-7531** (tools, Odalys): measure first (origin/macbook-results, ops/metrics/land_xc.jsonl, a day), then: a
  check before review runs only the test classes the change touches (the merge still runs the whole unit suite),
  and the 2 in-work slots are shared one per account in turn, so no session waits behind another account's run.
  Recommended because 81% of the runner's time went to these checks (T-7194's count, 12-03 to 12-04), and the
  packets ask those checks for the whole unit target, which the merge then runs again. Risk: a test outside the touched classes goes red only in the merge (T-6741, 12-02); the merge
  then names it and the worker fixes it in the same copy.
  **Measured (Odalys, 12-05 12:10 PM to 12-06 12:10 PM ET; ops/metrics/land_xc.jsonl, xc_route.jsonl, origin/macbook-results).**
  Replay: `python3 tools/in_work_replay.py --since 2026-12-05T12:10 --until 2026-12-06T12:10` prints every number
  below from the ledger except two one-off counts, named where they stand: origin/macbook-results' 48.1 slot-hours and
  244 results (another branch, which the script does not read) and the narrowing replay (it needs each commit's diff
  against main). Review L5: the first version also took the gaps, spells and answered column from a one-off count
  whose rule was not kept; the script now prints them, by the rules in its docstring, and the figures below are its.
  The runner ran 48.1 slot-hours (244 results, one-off); the ledger's result rows hold 39.6 of them: in-work checks
  27.1 (170 results), merge.sh's checks 5.4 (21), <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> land checks 7.1 (26). The table's 183 in-work jobs are the
  queued rows: 170 with a result in the window, 2 with one after it, 11 dropped. Every account's checkouts share one
  clone, so the 2 in-work slots were first come for all.

<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Steps, scrolls sideways" data-n="2 3 6 7" style="--tw:854px" markdown="1">

  | account (checkouts) | in-work jobs | whole-target | whole median | narrowed median | <span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> (75) | answered |
  |---|---|---|---|---|---|---|
  | a (a, a2, a3) | 79 | 38 | 14.7 min | 4.0 min | 254 | 72 |
  | b (b, b2, b3) | 56 | 24 | 14.5 min | 4.4 min | 262 | 51 |
  | main (itsthecompany, scratch wt, diag) | 48 | 2 | 15.5 min | 5.6 min | 311 | 47 |

</div>

  Medians and "answered" count results inside the window. Whole-target in-work runs took 13.3 slot-hours (a 8.0,
  b 4.8, main 0.5), half of all in-work time. One session's (checkout and task) capped asks came 3.1 min apart
  (median, p90 8.3; 11% of gaps over 480 s). Waiting spells (a session's asks to its queued row, or to its last ask
  before 480 s of silence) summed a 16.6 h, b 8.0 h, main 20.2 h (median 5.0, 5.0, 7.2 min); sessions wait side by
  side, so the hours overlap. Of the 827 capped asks (an in-work slot held from its queued row to its result or
  dropped row): in 190 the asker's account held no slot while one other account held both; in 120 its own account
  held both; in 285 it held one; in 232 it held none and the two were split over others. Correction (Pernille's
  review L2): the first version said 145 and 72, from a one-off count that held a job with no result for 20 minutes;
  it did not reproduce, and the script's rule is the cap's own. Her replay on main's ledger gives 190 and 120 too.
  Merge waits stayed short: merge.sh's checks queued to started median 0.3 min (p90 2.1, max 2.3), lane land checks
  0.3 (p90 1.0, max 1.7), because merges never pass through the in-work cap. Replay of the narrowing rule on the 64
  whole-target commits (one-off): 38 narrow (median 3 classes, at most 10), 34 of them with results that ran 8.5
  slot-hours, about 2.5 at the narrowed median: some 6 slot-hours a day back. The other 26 touched only UI test files
  or no app file and keep the whole target (a follow-up could answer those without a unit run).
  **Changed (tools/land_xc.py).** (a) narrow_in_work: an in-work xc-test of the whole PyWidgetTests target runs
  the test classes the diff against main touches (changed test files, <Type>Tests for changed app files,
  caller-named classes); it says what it narrowed, and XC_WHOLE_TARGET=1 keeps the whole target; merge.sh's checks
  and an ask with no filter (the full suite, UI target included) are never narrowed (review M1: the merge runs
  PyWidgetTests only, so nothing else would catch a UI class an app change breaks). None of the day's 64
  whole-target asks had no filter, so the replay above stands. (b) a capped asker is noted in the clone's waiting
  list, one seat per checkout path; a free slot goes to the account holding the fewest in-work slots (ties: longest
  waiting), so each gets one before any gets two. The cap's count is unchanged, so the runner (in_work_jobs) needs
  no change.
  **Not measured (review L3).** A slot kept free for another account's waiter sits idle until that waiter asks
  again: up to WAITER_FRESH_S (480 s) each time, about the asks' gap (median 3.1 min) on a typical turn. The day
  above ran before the rule, so its records cannot show that idle time. From the change on, each such hold is a
  "capped" row naming "ahead", and tools/in_work_replay.py prints the idle seconds (held_for_waiter: each hold to the
  next in-work job, at most 480 s, overlaps once; review L4) for any window;
  read it after a day of the rule and weigh it against the waits it removes before keeping it.
- **T-7532** (plan, Ines with Wrenna): every category with few runnable steps (release, foundations, Pages, packages,
  Settings and Pro, accessibility, a person's own widgets): what it still lacks against the build brief and the plan,
  and up to three features each would gain, each with a time estimate. Posted on #325 for approve.

## Risks
- Full speed fills the weekly limits early; accounts then wait for their reset (accepted by Evan).
- Moving a category mid-session: covered by the dispatcher's claims and main-feature's exit 2.

## Left out
- Raising a personal account past 3 sessions (needs personal_tick.sh changes; only after T-7531 shows room).
- More runner slots (T-7071 measured 4 as the most whole-suite runs an hour).
{% endraw %}

</div>
