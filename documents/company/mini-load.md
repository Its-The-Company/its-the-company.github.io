---
layout: "default"
title: "Why the Mac mini&#x27;s load rose, and what brings it down (T-11765, Odalys, 12-27)"
section: "documents"
description: "The load follows how many sessions work at once and how much of the day an Xcode build runs. It did not rise at the same number of sessions. The quiet week the limit was learned from is what was unusual."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/mini-load.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 67 · Sun Dec 27</span><span><code>ops/plans/mini-load.md</code></span></div><h1>Why the Mac mini's load rose, and what brings it down (T-11765, Odalys, 12-27)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
"Load per core" is the 1-minute load divided by 8 processors, one row a minute in ops/metrics/machine.jsonl.

## The answer

The load follows how many sessions work at once and how much of the day an Xcode build runs. It did not rise at the same
number of sessions. The quiet week the limit was learned from is what was unusual.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The answer, scrolls sideways" data-n="2 3 4" style="--tw:289px" markdown="1">

| Day | Load per core | Minutes with a build | Sessions (mean) |
|---|---|---|---|
| 12-17 | 0.9 | 3% | 0.9 |
| 12-18 | 0.7 | 0% | 0.0 |
| 12-19 | 1.4 | 10% | 2.0 |
| 12-20 | 4.6 | 34% | 6.1 |
| 12-22 | 3.0 | 35% | 5.7 |
| 12-24 | 5.1 | 84% | 6.7 |
| 12-25 | 6.9 | 78% | 7.7 |
| 12-26 | 6.1 | 52% | 8.2 |

</div>


With 6 or 7 sessions the load per core was 4.0 on 12-01 to 12-11 and 5.5 on 12-25 to 12-27; with 8 or 9, 6.3 and 6.5.

## What the load is made of

Counted every 2 seconds, 9:20 to 9:53 AM ET 12-27, with 3 sessions and my own runs taken out. This was a light hour
(load per core 1.3 to 2.1), so the shares may differ when it is at 6; the recorder now keeps them for every minute.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What the load is made of, scrolls sideways" style="--tw:739px" markdown="1">

| | No compile running (376 samples) | Compile running (516) |
|---|---|---|
| Xcode's compiler | 3% | **54%** |
| git, all callers | **35%** | 14% |
| Everything else, no one program over 10% | 62% | 32% |
| Processes waiting on a disk, beside those running | 2.8 against 5.5 | 0.8 against 15.2 |

</div>


1. **One Xcode build** takes about 3.5 of the 8 processors. Building is what the Mac mini is kept for, so this stays.
2. **git** takes 0.6 to 0.9 of a processor in this light hour. At 12:38 AM on 12-26, at a load of 56, the Operator's
   reading had it first, at 2.6 processors. No single caller stands out: tools/dispatch.py has about a third of it, and
   land_host, runner_watch, live_status, xc_route, quick_check and apply_proposal share the rest.
3. **Not the cause:** the jobs loop's background jobs (about 1.25 processes at a time in all), and the command guard
   (0.3% of the machine; it does have one very slow case, below).

## Why git costs so much

Git's own packing has been off since the crash of 12-06, so each commit, fetch and checkout leaves loose files behind:
353,000 of them, 6.6 GB, most since 12-22. Each read opens them one by one. The same reads, from the real store and from
a scratch store that has the same objects in a pack (processor seconds, middle of 3 runs; the packed store was on the
external disk):


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Why git costs so much, scrolls sideways" style="--tw:606px" markdown="1">

| git command | Loose, as now | Packed | Packed is |
|---|---|---|---|
| log, 3,000 commits | 0.14 | 0.04 | 0.3 |
| log with file names, 3,000 commits | 2.51 | 0.49 | 0.2 |
| log with file names, 300 merges | 0.26 | 0.08 | 0.3 |
| the last commit of one file | 0.65 | 0.32 | 0.5 |
| log with line counts, 200 commits | 3.67 | 2.12 | 0.6 |
| changed lines since 12-26 (the dispatcher's) | 16.82 | 10.47 | 0.6 |
| list the objects of 300 commits | 0.26 | 0.17 | 0.7 |
| grep in tools/ | 0.13 | 0.12 | no change |

</div>


## What changed

- **tools/git_pack.py**, a job of the jobs loop: at most one short run an hour, on one thread at low priority, under one
  lock. It waits while a merge or any other git packing runs, or under 5 GB free. It prunes nothing: a loose file goes
  only after its object is in a pack. On a scratch copy of 60,000 real objects the runs took 164, 48 and 1 seconds, 118
  processor seconds in all; 1.1 GB became 0.34 GB and no object was missing.
- **It is on, from when this lands.** Packing has been the Operator's decision since 12-06 (ops/plans/disk-room.md), and
  the Operator (<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a) turned it on on 12-27. To stop it, set `git_pack` to `"off": true` in ops/jobs_config.json. The
  first eight hours or more (a run waits while a merge is on) pack what has piled up and give
  back about 4.6 GB; after that it runs about once a day.
- **The recorder names the load.** Each row of machine.jsonl now has `runnable_by` (the programs that were running, a git
  by what called it) and `disk_wait`. `python3 tools/machine_load.py summary` prints the shares.
- **The limit no longer climbs with the trouble it watches.** It was worked out again every 15 minutes from the last 168
  hours, so the bad hours raised it from 3.48 to 9.31, and T-11765 could have closed itself at a load of 9. Now a line
  is judged by the limit it opened with, and an open line's hours are left out of the next baseline. Read on the live
  records at the same moment: 8.88 before, 3.48 after.

## What to expect

Packing should take about 40% off git's processor time, so 6% to 14% off the load, going by the two shares above. That is
an estimate: nothing has been packed on the real store yet. **It will not hold a full day under 3.48.** A pool of 6 to 9
sessions has run at 4 to 6.5 since 12-01, and 3.48 was learned in a quiet week. The line can close
only when the limit fits the work, or when fewer sessions or builds run. That is a decision, and it has its own board line.

To check it: time the table's reads again on the real store once `python3 tools/git_pack.py status` says under 10,000
loose files, and read ops/metrics/git_pack.jsonl for each run. The recorder starts with the same landing, so it has no
full day from before the switch; the light-hour shares above are the only ones from before.

## Also found

- **The hourly quality numbers have not been written since 11-17.** Each run is stopped at its 180-second limit, 81 of 81
  since 12-24, at about 60 processor minutes a day. It reads all 5,638 versions of the board every time.
  A run with no limit, at low priority, was still going after 16 minutes and 5 processor minutes, when I stopped it.
- **One rule of the command guard takes time by the square of a command's length:** 2.9 s at 10,000 characters and 79 s
  at 40,000; one real call ran for about 10 minutes. The guard is the Investors' file and my copy of it for a test was
  refused, so the change is on the board, untested.
{% endraw %}

</div>
