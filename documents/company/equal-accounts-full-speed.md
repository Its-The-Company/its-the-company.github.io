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
