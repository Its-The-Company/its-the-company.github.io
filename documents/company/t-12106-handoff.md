---
layout: "default"
title: "T-12106: faster merges, handed over"
section: "documents"
description: "Copies are in /Volumes/SANDISK SSD/company-scratch/T-12106-odalys/, called $A below."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12106-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 65 · Fri Dec 25</span><span><code>ops/plans/T-12106-handoff.md</code></span></div><h1>T-12106: faster merges, handed over</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Written Friday, December 25, 2026, 7:15 PM ET, by Jeremy's session on the Mac mini, which runs on the company's main account.
That account has used 99% of its week, and an Investor moved the remaining work to the two personal accounts
(#503 c8079794562, 7:10 PM). Whoever takes this over needs nothing but this page.

Copies are in `/Volumes/SANDISK SSD/company-scratch/T-12106-odalys/`, called `$A` below.

## First, tonight

1. **Done, 7:20 PM: the slow-test rule is on main** (5d07c35550). A change that edits a test file now runs that file's other slow
   tests before it merges, up to 90 seconds in all. Reviewed by Pernille: PASS on the first commit; the second takes in
   Pernille's two improvements and had no second look, so a short one is worth having. `tests/quick_check_test.py`: 69 pass.
   Watch the next few merges that edit a test file. Copy and branch are removed.
2. **Main is red on one test**, `ExtensionLaneTests/testARecordOnlyRunThatFitsAndIsKilledSaysFitsOnItsKilledRow` (full test of
   ffd0de8472). The coordinator's answer, 7:06 PM: the test is out of date, the app is right. The mend is on branch
   T-13128-redtest and needs a second person's check. T-13128 is not to be taken back for it. Watch `ops/runs/main-run.log`:
   main's own search may start a take-back.
3. **Merge `$A/lists`** at a quiet hour: branch T-12106-<span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>-lists, f127fe2fba, review record in it. It touches
   `pywidget/tests/`, so it takes the app road. At 7:11 PM it still merged with main without a conflict.
4. **Compare builds from a kept folder with builds from nothing**, and say on #503 which is faster (promised to an Investor). If the
   kept folder doesn't help, set `"on": false` in `ops/kept_build.json`.

## What an Investor and an Investor asked for that goes on

- Look for an improvement by yourself whenever a merge or test runs longer than expected or has to be tried again
  (c8059918561). This session did that for merges, the coordinator for app tests.
- Process work only when it holds up app merges or a build (c8005955327). The Builder plan comes first (c8074096453).
- No full test suites on the Mac mini. Build 26 doesn't start until an Investor says so (c8072637920).

## Landed today

- 3:39 to 5:23 PM: five changes to the road to main, named in the log of main under T-12106.
- 7:08 PM: a change of more than 100 files keeps others back only once its own tests passed (c71a2414f9; <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> c8078443830,
  answered on #503 in 8079808117 with this evening's waiting times).

## Figures to compare with


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Figures to compare with, scrolls sideways" style="--tw:865px" markdown="1">

| Wait for a place on the MacBook, December 25 | Merges' app tests | Builders' app tests |
|---|---|---|
| 12:00 PM to 3:34 PM | median 16 min, p90 35 (21 runs) | median 97 min (4 runs) |
| 3:34 to 5:21 PM, three places for builders | median 25, p90 38 (6) | median 20 (7) |
| 5:21 to 6:55 PM, two places again | median 6, longest 20 and still waiting (7) | one run, 24 and still waiting |

</div>


- The MacBook's five places were 3.9 to 4.9 full in every half hour since noon. A fourth `merge_checks` place would only
  move the wait. Four of the six merges that ended after 6 PM had waited 11 to 28 minutes for one of the three.
- Large changes since Wednesday morning, before the new rule: 28 merges kept back. Watch how often a large change now ends
  because main moved.
- The slow-test rule, replayed on 129 merges: nothing added in half of them, at most 16 s in 9 of 10, 84 s at most. It would have
  run 3 of the 4 tests that turned main red since Wednesday.

## Open, in this order

1. **T-13096, quick checks or the full gate:** this session's advice is to stay on quick. Not decided by an Investor.
2. **The planted fault:** review and land `$A/proof-a` (0d8e3b1ab9), then put a fault on main on purpose and see it found and
   taken back. Not between 2 and 8 AM, and not while a merge on the full road runs. Then 48 hours of watching. T-12106's board
   line was archived as done on December 23 with this still open.
3. **`$A/r66t`** (branch T-12106-r66t, 3f4772d005): steadier timing tests for the runner. Not merged.
4. **Five places or six:** compare again after a day (`ops/runner_slots.json`, its note has the figures).
5. **T-12116:** two days after its change, `python3 tools/session_cost.py summary --by task --merged-app --since <date>`;
   before it was 35.1%, the goal is under 10%. Post the result.
6. **#616:** about December 29, post how many sessions ended for an unread account switch.
7. **Board lines to look at:** T-12115 (close or drop), T-12012 (closes with T-12041), T-11922 (figures into its plan, then close).
8. **A test for `failed_job_recheck_test.py`:** a worker at 6 PM, none at 7 PM, one at 11 PM: nothing is queued at 11 PM.

Ideas not started, only if they hold up merges: documents-only merges whose privacy check times out on a busy Mac mini (three of 18
since Thursday took over 10 minutes); ending one running MacBook job safely; stopping a run whose first tests all fail.

## Left to clean up

`$A/applier` and `$A/drafts-1223`, and the landed T-12106-* branches. Look before removing: `$A/applier` is on branch
T-11922-check-slots with a partial change of T-7781.
{% endraw %}

</div>
