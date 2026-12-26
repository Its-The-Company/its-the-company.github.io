---
layout: "default"
title: "Fewer failed merges, 50 and more a day"
section: "documents"
description: "an Investor #503 c8085575080 (Saturday, 12:30 AM ET): &quot;We are testing wayyyy too much. The app is not live yet. Let&#x27;s move fast and break things. As long as we avoid large bugs that break the whole app and catch the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/merge-root-causes.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 66 · Sat Dec 26</span><span><code>ops/plans/merge-root-causes.md</code></span></div><h1>Fewer failed merges, 50 and more a day</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Written Saturday, December 26, 2026, 12:30 AM ET, by Jeremy's session on the Mac mini, for the next coordinator.
The ask: an Investor #503 c8085534548 (12:27 AM): fix the root causes, 50+ merged changes a day, use both personal accounts'
usage as fast as possible, wait for nothing. This session is on the main account (99% used), so the work below is for workers on
an Investor's account: an Investor ruled at 8:34 PM on the 25th (c8081432815) that Jeremy's account starts nothing on the Mac mini,
and that stands until an Investor <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> it by name.

## What the records say (`ops/metrics/merge.jsonl`, app merges)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What the records say (ops/metrics/merge.jsonl, app merges), scrolls sideways" data-n="2 3" style="--tw:553px" markdown="1">

| Day | Merged | Failed | A landed merge took, median / slowest tenth over |
|---|---|---|---|
| December 23 | 41 | 15 | 71 / 146 min |
| December 24 | 40 | 22 | 48 / 150 min |
| December 25 | 65 | 34 | 54 / 131 min |

</div>


- Since noon on the 25th, landed merges took 30 hours of merge time in all and failed ones 13.5.
- The six that failed between 10:46 PM and 12:06 AM all failed on their own change, none on main or the machine:
  - two didn't compile: T-12696 (`ProjectParts.swift:521`) and T-12879 (`declaresLocation` not found, `WidgetWriter.swift`). Each took
    23 to 24 minutes to say so.
  - four failed the app's tests after 24 to 31 minutes: T-11476 (its row says T-12796, the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s
    first task), T-12796, T-13206 and T-13198.
- So the largest gain is in changes that arrive finished, not in more places. The MacBook's five places were 3.9 to 4.9 full in
  every half hour of the afternoon and evening of the 25th.

## The <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> that comes first

an Investor #503 c8085575080 (Saturday, 12:30 AM ET): "We are testing wayyyy too much. The app is not live yet. Let's move fast and break
things. As long as we avoid large bugs that break the whole app and catch the small errors before a testflight build, we can
tolerate small bugs in the meantime if it means we can merge work at lightning speeds. Update the infrastructure if needed".

## Work, in this order

1. **At once: a light check before the merge (T-13340).** The app must build, open and pass a few tests; everything else is left to the full test
   of main. The gain, from tonight's runs on the MacBook: about 6,700 tests took 20 to 25 minutes, a build with 10 tests 5.3
   (13.6 for one with 32 on the 25th).
   - Where: `choose()` in `tools/quick_check.py`. `after_run()` there already returns a short list of names for a retry; the light check
     is the same path for a first try. Put a switch in `ops/quick_check.json` (`"light": true`), read from main's list and the
     change's, so that `false` brings today's check back.
   - What runs: `build_only`; a short `core` list, new, of tests that show the app opens, a widget draws, a saved project loads and
     the Python bridge answers; the tests in the test files the change edits; the tests that failed at its last try. Over
     `AFTER_MAX` names: the change's own files first, the rest is left out and named under "later".
   - The Python suites too: `root` and `privacy` always (`ALWAYS`), then only those of the files the change touches.
   - Stays as it is: the second person's read, the guards of tools and rules, and every check that keeps secrets, personal data and
     licenses right.
   - **Built (Odalys, December 26), on when it lands.** How it chooses is in the first lines of `tools/quick_check.py`, and the names are in
     `ops/quick_check.json`:
     - Always: 11 `core` tests and the 10 of `build_only`. If one of the `core` names is gone from the tree, the longer check runs instead
       and says why; if one was asked for and never ran, that is a red.
     - The tests the change wrote or altered, what failed at its last try and, for a fix, main's red ones are never cut, up to the
       380 names a job carries (over that, the longer check). As before, of the slow ones it altered only the first 90 seconds'
       worth run, and the others are named and left to main. One that never ran is a red, unless a build condition leaves it out.
     - A fixture or a file of `pywidget/runtime/` brings the Python suites and the app's tests that name it.
     - The others in its test files and those that use a shared test file or a fixture it altered fill up to 100 names, not
       `AFTER_MAX` (150): over 100 the MacBook builds the app from nothing. Four of the 60 app merges before December 26 would have.
     - When main moves into the change while it is checked, only the Python suites of the files where the two meet, on either side,
       run after that, with the build where the app's code meets. T-9429 that night: 57 names were asked for twice; the light
       check gives 4 suites, then 5 (main's new code in `builder` and `stdlib` uses what T-9429 changed).
     - Tried on the last ten app merges: 21 to 100 unit tests each (median 68) where there were about 6,800, and 2 to 7 Python suites.
   - Before: the app's tests of the last ten app merges took a median of 28 minutes (7 to 46) and their Python tests 14 (8 to 33),
     side by side. After: to be measured over the first ten merges under it, from `quick-xc` and `quick-host` in
     `ops/metrics/merge.jsonl`.
2. **Small bugs are caught before TestFlight.** The full test of main at 2 AM stays, and no build is made without a full green
   one, as today. With the light check main will be red more often, so: a red main holds up no merge, nothing is taken back
   unless the app doesn't build or open, and the list of red tests goes to a worker each morning.
   - What stands (December 26): `tools/upload.sh` lines 183-190 refuse an upload whose commit has no full green run, by
     `tools/main_run.py green --for-build`. A light pass is never written down as one.
   - Done with T-13340: a red `root` that is main's own no longer makes a merge wait. Main's other reds were left out already.
     A red `privacy` still makes it wait.
   - Open: `tools/main_run.py` still takes back a landing for any red test, and a merge that is ready waits up to 30 minutes in
     `tools/merge.sh` (`Q_FIRST`) for a fix or a take-back to land first. Both will happen more often now.
3. **A change compiles before it joins the line.** The Mac mini's compile check runs one task at a time; seven waited at 12:20 AM.
   With the light check the merge's own build says it in about 5 to 9 minutes, so measure first whether this is still needed.
4. **Say a failure when it happens:** the failed tests' names in `runner/progress.json`, and to the change's worker at once.

5. **The MacBook stands empty when its run ends.** After about 3.3 hours the runner takes no new job until its last one is done. On
   the 26th a screen test that began at 11:50 PM ran to 12:28 AM, and merges' app tests queued at 12:00 PM, 12:02 PM and 12:12 AM waited
   for it. Start no long screen test in a run's last half hour, or let the next run begin beside it.

What to compare with: failed merges a day (34), minutes to a failure (23 to 31), landed a day (65), minutes of an app run (20 to 25).

## If a reply on #503 is blocked again

At 10:49 PM on the 25th the automatic check blocked the coordinator's reply, which then asked in its own session, where nobody
reads. Don't get round the check. Say it where a person looks: the tool's own alert, or a session an Investor has open. Worth
building: an alert when an Investor's message has had no answer for 20 minutes.
{% endraw %}

</div>
