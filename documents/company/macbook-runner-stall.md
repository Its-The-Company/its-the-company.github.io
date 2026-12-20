---
layout: "default"
title: "T-10701: the MacBook runner &quot;returning no results&quot; (12-20)"
section: "documents"
description: "Odalys, 12-20 about 07:10 to 07:45 ET. Investor ask: an Investor #503 c7886330791, 7:02 AM ET."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/macbook-runner-stall.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/macbook-runner-stall.md</code></span></div><h1>T-10701: the MacBook runner "returning no results" (12-20)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 12-20 about 7:10 AM to 7:45 AM ET. Investor ask: an Investor #503 c7886330791, 7:02 AM ET.

## Cause

The MacBook is not the cause, and nobody needs to do anything at the MacBook. The runner was up the whole time. Its check-in said "busy", progress.json was written every 60 s through 7:09 AM, it was on mains power, memory pressure was normal, it ran runner 55, and it was not paused (ops/jobs/pause.json said `{"paused": false}`).

The results did come back. origin/macbook-results has a result.json for every job named as missing:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Cause, scrolls sideways" style="--tw:816px" markdown="1">

| job | finished (ET) | status |
|---|---|---|
| J-20261220-0524-land-chk-a5ab71-3-425bb6 | 6:28:59 AM | failed |
| J-20261220-0605-land-b8-59a405 | 6:31:40 AM | passed |
| J-20261220-0606-land-a23-18ac9c | 6:31:57 AM | passed |
| J-20261220-0535-land-chk-a5ab71-1-25beb2 | 6:35:24 AM | passed (11 tests) |
| J-20261220-0528-xc-test | 7:00:42 AM | failed, exit 65 (BuilderGaugeValueUITests) |
| J-20261220-0613-xc-test, J-20261220-0625-xc-test | still running at 7:09 AM | - |

</div>


Two separate things made the runner look stalled.

**1. Workers' checks had no place on the runner (the cause of the exit 75s).**

- The runner runs at most `in_work_jobs` (2, in ops/runner_slots.json) jobs at once that are not a merge's. T-8360 tried 3 and reverted it.
- The nightly full suite's parts (`xc_route daily`, created_by "daily") are such jobs. So are tools/failed_job_recheck.py's re-runs (created_by "recheck"). Each takes about 2,400 s.
- `DAILY_AT_ONCE = 2` dates from the six-slot runner. On its own, it fills both places.
- Nightly jobs and re-runs held both places from 5:37 AM to 6:09 AM and again from 6:35 AM onwards:
  - 0357-xc-test-2 (daily) and 0445 (recheck), 5:37 AM to 6:09 AM
  - between 6:09 AM and 6:35 AM one place went to workers' checks in turn (0524, then 0535), beside 0445 and then 0528 (daily)
  - 0528 and 0613 (daily), 6:35 AM to 7:00 AM
  - 0613 and 0625 (recheck), from 7:00 AM
- Workers' checks therefore waited 45 to 54 minutes to start on the MacBook:
  - 0524: queued 5:24 AM, started about 6:09 AM, finished 6:28 AM
  - 0535: queued 5:35 AM, started 6:29 AM
  - 0629 and 0635: still unstarted at 7:09 AM
- Two of the runner's four slots sat idle meanwhile. Only a merge's job may use them.
- On the Mac mini, the two waiting checks held tools/land_xc.py's in-work <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> of 2. The slot notes in .git/xc-check name J-20261220-0629 (T-10640) and J-20261220-0635 (T-10616).
- So every other worker's xc.sh waited about 1,200 s for a place and left with "no result yet ... exit 75" and no job. ops/metrics/xc_route.jsonl has 28 "check waiting" answers from 5:30 AM to 7:08 AM. 25 of them carry `"job": null`, and none says "checked" after 5:35 AM. In ops/metrics/land_xc.jsonl the rows are `capped`, `live 2, cap 2, held {a: 1, b: 1}`.

**2. The result folders under ops/runs/macbook-jobs are copied only when someone reads the result.**

- xc_route's `state()` (keep_logs) makes a folder when someone reads that job.
- `sweep_logs` reaches only from tools/land_xc.py's `sweep` or `xc_route.py logs --sweep`. Nothing schedules either of them now: <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span> go through tools/merge.sh (T-5256), and the jobs loop has no logs sweep.
- A check whose caller was turned away (cause 1) is never read, so its folder never appears. For example, 0535's asker re-asked at 6:27 AM, before 0535 ran.
- At 7:10 AM, origin still had joblogs refs for exactly the eight finished jobs with no folder: 0357-xc-test-2, 0445, 0524, 0528, 0535, 0605, 0606-a23, 0606-a56.
- The newest folder, 0520, is just the last result that someone read.

**The watcher is not the cause.**

- tools/runner_watch.py does stop at its 120 s limit on every pass. A dry-run tick on a copy of its state took 175 s (35 s user, 84 s system) on the loaded Mac mini.
- It only writes board lines and metrics, and copies no result.
- `hold --main <main HEAD>` exits 1 (no hold), and `status` shows no red. So it holds no lane.
- Its daily row says observed_min 91.5 of 431, because its samples rarely finish. That is a measurement gap worth its own line, not this stall.

## Fix

The gate works from both sides, and both sides read the same knob.

**1. tools/xc_route.py, `daily`.**

- `daily_at_once()` = main's ops/runner_slots.json `in_work_jobs` less one, at least 1, so 1 today. When the knob can't be read it falls back to DAILY_AT_ONCE (2).
- A recheck re-run made in the last 8 h with no result counts against that room, as a daily part does.

**2. tools/failed_job_recheck.py, step 3.**

- A re-run is not queued while daily's jobs made in the last 8 h with no result fill `in_work_jobs` less one (`World.nightly_full`). It says why, and the next step tries again.
- When the knob can't be read, there is no gate.

**The effect.** The nightly suite and the re-runs together keep at most one of the runner's two in-work places, so a worker's check always has the other.

**Replay of 12-20.** This is reasoned from the runner's FIFO order of in-work jobs, not measured:

- None of the pairs above could have formed: 0357-xc-test-2 beside 0445, 0528 beside 0613, 0528 beside 0625, and 0613 beside 0625.
- So one place stayed free for 0524, 0535, 0629 and 0635 throughout.
- Each would have waited only behind other workers' checks, which ran 6 to 13 min each on 12-20, not behind 40-minute nightly parts.

**Cost.**

- Under load the nightly suite runs one part at a time, not two. The UI target is about 9,650 s, so it finishes later in the morning. Its parts already ran into the working day on 12-18 and 12-19.
- A failed-job line waiting for its re-run stays held while a daily part runs, for up to one part's run, about 40 minutes.

**What remains.**

- Cause 2 (folders only on read) is left as it was. The smallest follow-up is a jobs-loop entry running `python3 -I tools/xc_route.py logs --sweep` every 15 minutes. It deletes spent joblogs refs on origin, so it is a new push from main and its own decision.
- A daily part and a re-run that become due in the same minute can still both be queued: each reads the other's job file only once it is on main. That overlap lasts at most one part.

**Tests.**

- tests/xc_route_test.py: PASS 210, FAIL 0, with two new T-10701 checks:
  - with in_work_jobs 2 and a 1-hour-old recheck with no result, no part is queued (a 9-hour-old one does not count)
  - once the re-run's result is in, exactly one part is queued
- Mutants of xc_route.py, run in scratch copies:
  - without the recheck count: 208/2, both new checks fail
  - with DAILY_AT_ONCE in place of the knob: 208/2, both new checks fail
- tests/failed_job_recheck_test.py: 106 passed, 0 failed, with three new T-10701 checks:
  - with no knob, there is no gate
  - with in_work_jobs 2 and a 1-hour-old daily part with no result, no re-run is queued and the reply names that part (a 10-hour-old one does not count)
  - once the part's result is in, the re-run is queued
- Mutants of failed_job_recheck.py:
  - no gate: 105/1
  - no 8-hour window: 104/2
  - `knob` in place of `knob - 1`: 105/1

## Seen check

Not seen as a new folder. This copy must not write main's ops/runs/macbook-jobs, nor delete refs on origin, and reading a result does both. What was seen: J-20261220-0535 and J-20261220-0528 have result.json on origin/macbook-results (6:35:24 AM and 7:00:42 AM).

Their folders appear when someone reads them on main, either a re-ask by the job's caller or `python3 -I tools/xc_route.py logs --sweep` from main. The queue change takes effect only once it is on main, because `daily` runs from main's supervisor tick.

Notes:

- I ran one `git fetch origin macbook-results` in main's clone to read the runner's 7:09 AM progress. That moves only the remote-tracking ref.
- A safety check refused an `rm -rf` of two scratch folders. They did not exist, so the step was dropped, not retried.
{% endraw %}

</div>
