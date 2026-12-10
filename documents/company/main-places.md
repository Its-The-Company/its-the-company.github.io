---
layout: "default"
title: "Keep the main account&#x27;s three places full (T-8048)"
section: "documents"
description: "Odalys, 12-10. Board line T-8048, from T-6165 (Investor an Investor #325 c7255160286). Target: main at work in four-fifths of its 3 places (80%) on average, measured by tools/capacity_slots.py --main-check over the 3\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/main-places.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/main-places.md</code></span></div><h1>Keep the main account's three places full (T-8048)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 12-10. Board line T-8048, from T-6165 (Investor an Investor #325 c7255160286). Target: **main at work in four-fifths
of its 3 places (80%) on average**, measured by `tools/capacity_slots.py --main-check` over the 3 days after the fix
lands. The exact command is on T-8075's board line; T-8075 runs it and writes the result here.

## What was measured

Source: the coordinator streams `ops/runs/*-coord.jsonl` in the main checkout (kept from 12-07 2:18 PM ET; nothing
records main's places before that), read by `tools/capacity_slots.py`. A place is full while a helper (a build, review
or other agent the kept-running session started) runs. T-8048 taught the tool to name what each empty place was
doing instead, from the same streams:

- no-session: between two kept-running sessions (the keeper's restart gap)
- merge: a `tools/merge.sh` run of the session is running (one empty place per merge)
- own-check: the session runs a test or Xcode run itself (xc_run, xc.sh, xcodebuild, run_host, tests/run.sh)
- timer: the session is awake and waits on a timer of its own (a `sleep`, an `until` loop, a "Wait N minutes" call)
- awake: the session is in a turn doing something else (inbox, reading, writing)
- asleep: the session is between turns, waiting for a wake

A turn runs from the first timestamp after its `init` line to its `result` (the stream prints `init` as the turn
before ends, so reading `init`'s own time would count every sleep as awake). An agent resumed by SendMessage counts as
a new run, as in T-6165's count.

Command (read-only, run from this copy against the main checkout's records):

    python3 tools/capacity_slots.py --root [local folder] \
      --since "2026-12-07 14:18" --until "2026-12-10 03:00" --main-check 0

(Run on 12-10 with the target itself; the target changes only the met or not-met words, never the table.)

Result, 12-07 2:18 PM to 12-10 3:00 AM ET (60.7 h, 3 places, 182.1 place-hours):


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What was measured, scrolls sideways" data-n="2 3" style="--tw:495px" markdown="1">

| Kind | Place-hours | Places on average | Share of all |
|---|---:|---:|---:|
| work (helpers, <span title="A measured fact that holds a grade below a letter, however good the rest is.">capped</span> at 3) | 76.5 | 1.26 | 42.0% |
| asleep | 36.2 | 0.60 | 19.9% |
| own-check | 25.5 | 0.42 | 14.0% |
| awake | 19.6 | 0.32 | 10.8% |
| merge | 15.6 | 0.26 | 8.6% |
| timer | 7.3 | 0.12 | 4.0% |
| no-session | 1.4 | 0.02 | 0.8% |
| over (a 4th or 5th helper) | 2.8 | 0.05 | not in the 3 |

</div>


The board line's 79 helper-hours is 76.5 inside the 3 places plus 2.8 over them.

## Causes, ranked

The asleep time was split by the text of the turn that ended just before it (a one-off reading in the T-8048
scratch, not part of the tool): 26.3 h followed a turn that ended on a full test slot or a high load, 4.0 h on a
merge, 1.9 h on a review, 4.0 h on anything else.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Causes, ranked, scrolls sideways" data-n="1 3 4" style="--tw:520px" markdown="1">

| # | Cause | Empty place-hours | Share of 105.6 |
|---|---|---:|---:|
| 1 | **Test slots and load stopped the fill.** The session waited out full MacBook test slots or a load over 40 without starting anything: asleep after such a turn (26.3), its own test runs and tries (25.5), its retry timers (7.3) | 59.1 | 56% |
| 2 | Awake on other work with a place empty (inbox, reads, writing; no start at the wake) | 19.6 | 19% |
| 3 | A merge running in place of a helper | 15.6 | 15% |
| 4 | Asleep after a merge, review or other turn, without a start | 9.9 | 9% |
| 5 | Gaps between sessions | 1.4 | 1% |

</div>


The worst stretch shows cause 1 whole: 12-08 1:31 to 7:37 AM, about 18 place-hours. The session tried T-7199's test run
six times between 1:29 and 2:11 AM (slots full or a lost tie each time), wrote "Main's area has nothing else that can
move without a test slot, a phone, or an Investor", then at 3:15 and 4:45 AM "the load is high ... not starting
anything new". `python3 tools/areas.py lines main` lists 31 open lines in no feature today, 28 of them app kinds (8 build, 6
fix, 8 test, 2 design, 2 docs, 2 ios), and several held features
wait only on an iPhone check, which no longer holds anything up (ops/state.md, T-6256).

Waits on reviews (the board line's third suspect) are small: a running reviewer is a helper, so it counts as work, and
the time asleep after a turn that started a review is 1.9 h. Gaps between sessions are 1.4 h (three restarts in the window, of 4 to 12
minutes).

## The fix (cause 1, and the fill rule under 2 and 4)

`ops/prompts/coordinator.md` step 3:

- A place is full only while an agent works in it. A feature that is merging, waits for a test slot, or is held fills
  no place (before, "features in hand" counted building, review and merging, so a merge or a held feature took a place
  with nobody in it).
- The fill: at every wake and before any turn ends, count agents running; while fewer than the places, start the next
  piece from three sources in order: the next feature with a step and no shared Target; a second session of a feature
  in hand; up to three lines in no feature. A turn that ends with a place empty names the empty source. "Nothing can
  move" is not said while `areas.py lines main` lists an unheld app line.
- A test slot or the load holds up a test run, never a start. The session runs no Xcode run, test run or retry timer
  of its own; a queued or refused run goes back to its worker.
- The worker's packet: a queued or refused run (exit 75, "slots full") is not a stop; go on with the next step's code
  and host checks, retry after each step, reply when every step has had its run or after two hours.
- The stale "2 since 11-25" now reads 3 places since 12-06 (`python3 tools/areas.py sessions main` prints 3).

`tools/capacity_slots.py`: main's empty places by kind (above), helpers past the places as "over", and
`--main-check TARGET` (exit 0 met, 1 not met, 2 no stream in the window). Tests: `tests/capacity_slots_test.py`
(class MainPlaces).

What this does not fix: the test slots themselves. With more agents building, more runs queue for the same MacBook
slots, so the waits move from the coordinator into the agents. The measure counts an agent waiting for a slot as at
work, so the quality number goes beside it.

## How the four-fifths target is checked

The fix is a prompt change, so it starts at the first coordinator session that starts after it lands on main. Let L be
that session's start (the first `ops/runs/*-coord.jsonl` stamped after the landing commit). Three days later, from the
main checkout:

    python3 tools/capacity_slots.py --main-check <the target, four-fifths of 3> --since "<L>" --until "<L + 3 days>"

(T-8075's board line carries it with the number.) Met when it exits 0 and its first line ends in "met", not "not
met". Beside it, the quality number: app steps ticked on main in the same 3
days against the 3 days before L (`python3 tools/capacity_slots.py --main-check 0 --since "<L - 3 days>" --until
"<L>"` for the helper count before, and the board's ticked app lines by their tick dates). A rise in helpers with no
rise in ticked steps means the agents are waiting on test slots, not working, and the next fix is the slots.

The check waits on its own board line, T-8075 (T-8048 stays open, linked "needs T-8075", until it is run). This plan
holds no result yet: the result section is T-8075's to add.
{% endraw %}

</div>
