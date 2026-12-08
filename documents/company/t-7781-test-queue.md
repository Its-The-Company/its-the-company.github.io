---
layout: "default"
title: "T-7781: queue held-back test runs in order instead of turning them away"
section: "documents"
description: "tools/land_xc.py. A pre-merge check from a worker that finds no free MacBook place (the cap of in_work_cap(), 2 today) no longer exits 75 with nothing queued and expects to be asked again. With the switch on it keeps\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7781-test-queue.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 48 · Tue Dec 8</span><span><code>ops/plans/T-7781-test-queue.md</code></span></div><h1>T-7781: queue held-back test runs in order instead of turning them away</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 2026-12-08. From Investor an Investor, "Do A" (#325 c7517014258, 7:31 AM ET 12-08).

## What changed

tools/land_xc.py. A pre-merge check from a worker that finds no free MacBook place (the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> of in_work_cap(), 2
today) no longer exits 75 with nothing queued and expects to be asked again. With the switch on it keeps its place
and waits inside the call, up to a bound, then runs.

- Switch: `ops/land_xc_queue.json`, `{"on": false, "wait_s": 1200}`, read at every call (`queue_plan`). Absent,
  unreadable or anything but `true`: today's road, line for line (`_premerge` calls `_premerge_once` alone). It is
  a committed file, so a checkout reads the copy it has: flipping it on main reaches a worker's copy at its next
  merge of main.
- Bound: `LAND_XC_QUEUE_WAIT_S` (seconds; the file's `wait_s`; default 1200, at most 1800; 0 turns the queue off for
  that call). The job's own wait (`seconds`, up to LIMIT_S 1800) comes after, so wait plus run stays under an agent's
  3,600 s background call. When the bound runs out the call exits 75 as today, one `capped` row, one `queue_wait`
  row (outcome `bound`).
- Place: the caller is written to `<git common>/xc-check/waiting.json` with its arrival time kept, its pid and a
  heartbeat at every poll (POLL_S, 20 s). It holds no lock between polls: the admission lock (T-7194 (2)) is taken
  and let go inside each pass, as before; `waiting.lock` is held for milliseconds only, to write that file.
- Order: arrival (in 5-second buckets, QUEUE_TIE_S). Callers in one bucket go by T-7531's rule: the account holding
  fewer in-work places first, then the earlier. A caller whose own job already runs its request still reads it first.
- A dead waiter lapses: its pid gone, or no heartbeat for QUEUE_FRESH_S (300 s). A caller whose parent has gone
  stops at its next poll (outcome `gone`) and leaves the queue.
- tools/merge.sh's own checks are uncapped and never wait here.
- Rows: while it waits the call writes no `capped` row (the old one a re-ask wrote each time); it writes one
  `queue_wait` row when it leaves (outcome `place`, `bound` or `gone`, `waited_s`, `polls`). A turn-away is still a
  `capped` row, now only when a bound ran out.

Known limits: a freed place can stand idle up to one poll (20 s) before its waiter notices; the order is among
callers that have the switch on (a checkout on an older base still re-asks and is judged by T-7531's rule).

Test: tests/land_xc_queue_test.py (order kept, the tie rule, a dead waiter lapses, the bound returns 75, off = the
old path, merge.sh not queued, no lock held through the wait, a gone parent).

## Before

Measured 12-08 7:40 AM ET from the main checkout's ops/metrics/land_xc.jsonl and xc_route.jsonl (all rows by `at`).


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Before, scrolls sideways" style="--tw:640px" markdown="1">

| 12-07 2:00 PM to 12-08 7:00 AM ET (17 h) | count |
|---|---|
| `capped` rows (turn-aways; 75 with nothing queued) | 704 (worker 671, unknown 33; 170 name a waiter ahead) |
| in-work checks queued (`queued`, why `check`, who worker) | 111 |
| pre-merge check results read (`result`, id chk-*) | 120 (84 passed, 33 failed, 3 timed out) |
| `waited_out` rows (job queued, its caller's wait ran out) | 17 |
| xc_route answers `check waiting` (xc.sh, the caller was told to ask again) | 710 |
| xc_route answers `checked` / `ran` | 121 / 40 |
| distinct tasks turned away | 35 |

</div>


The 24 hours 12-07 7:00 AM to 12-08 7:00 AM ET: 925 `capped` rows (892 worker, 33 unknown; 185 with a waiter ahead),
162 in-work checks queued, 173 results (118 passed, 49 failed, 6 timed out), 30 `waited_out`, 934 `check waiting`,
173 `checked`, 69 `ran`, 43 distinct tasks turned away.

Read as: about 5.9 turn-aways for each check that ran (704 to 120), and each one was an agent call that returned
nothing and had to be repeated.

## After

(The Operator fills this a day after the switch is on: the same table for the 24 hours after the flip, with the flip's
time, from the same two files. Wanted: `capped` rows and `check waiting` answers down to the bound-outs only;
`queue_wait` rows by outcome (place / bound / gone) and their median `waited_s`; checks run and results read per
hour against the day before; any `queue_wait` outcome `bound` with its task, and anything a waiter held up.)

Flip steps: one real job through it first (the file set to `{"on": true}` in one checkout only), read its `queue_wait`
row and that waiting.json lost its entry, then on for all.
{% endraw %}

</div>
