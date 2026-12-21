---
layout: "default"
title: "Keep the main account&#x27;s three places full (T-8048)"
section: "documents"
description: "L. The fix (3fde59a3d2) reached main&#x27;s first-parent line at 2026-12-10 07:22:19 ET. The session then running (stream 20261210-053713, started 5:37 AM) began before it, so L is the start of the next stream\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/main-places.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/main-places.md</code></span></div><h1>Keep the main account's three places full (T-8048)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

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

The check waits on its own board line, T-8075 (T-8048 stays open, linked "needs T-8075", until it is run). T-8075's
result is below.

## Result (T-8075, Odalys, run 12-21)

**L.** The fix (3fde59a3d2) reached main's first-parent line at 2026-12-10 7:22:19 AM ET. The session then running
(stream 20261210-053713, started 5:37 AM) began before it, so L is the start of the next stream, 20261210-120937:
its first timestamp, **2026-12-10 12:09:41 PM ET**. The window after is 12-10 12:09:41 PM to 12-13 12:09:41 PM; the window
before is 12-07 12:09:41 PM to 12-10 12:09:41 PM.

**How it was read.** Run as written above, the command now prints "main: no coordinator stream ... nothing to judge"
(exit 2): `tools/runs_archive.py` moves each finished stream to `ops/runs-archive/*.jsonl.gz` after 48 hours, and
`capacity_slots.py` reads only `ops/runs/*-coord.jsonl`. The 28 archived coordinator streams of 12-06 to 12-14 were
unpacked unchanged into a scratch folder and main's tool was run on them, from the main checkout (c1601c000f):

    python3 tools/capacity_slots.py --root /tmp/t8075.noindex --main-check 2.4 \
      --since "2026-12-10 12:09:41" --until "2026-12-13 12:09:41"

Printed (exit 1):

    main: at work in 1.39 of its 3 places on average, 2026-12-10 12:09 PM to 2026-12-13 12:09 PM (72.0 h of record); target 2.4: not met

The 3 days before L, same streams, `--main-check 0`:

    main: at work in 1.28 of its 3 places on average, 2026-12-07 12:09 PM to 2026-12-10 12:09 PM (72.0 h of record); target 0: met


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Result (T-8075, Odalys, run 12-21), scrolls sideways" data-n="2 3" style="--tw:443px" markdown="1">

| Kind | Before L, place-h | After L, place-h | Change |
|---|---:|---:|---:|
| work (helpers, capped at 3) | 92.5 | 99.9 | +7.4 |
| asleep | 37.9 | **62.2** | +24.3 |
| merge | 17.2 | 21.5 | +4.3 |
| no-session | 4.1 | 14.9 | +10.8 |
| awake | 21.5 | 8.0 | -13.5 |
| own-check | 28.3 | 6.8 | -21.5 |
| timer | 14.5 | 2.6 | -11.9 |
| over (a 4th or 5th helper) | 3.4 | 10.0 | +6.6 |

</div>


**Target 2.4: not met.** Helpers rose from 1.28 to 1.39 places. The part of the fix aimed at cause 1 took: the
session's own test runs and retry timers fell from 42.8 to 9.4 place-hours. The freed time went to empty places asleep
(+24.3) and between sessions (+10.8), not to helpers.

**Ticked app steps, the quality number.** Source: done lines in main's `log/board-archive.md` (ops/board.md held no
done line in either window), counted by the time in their "-- DONE" stamp. These are every account's ticks on main,
not main's account alone.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Result (T-8075, Odalys, run 12-21), scrolls sideways" data-n="2 3" style="--tw:445px" markdown="1">

| App kinds counted | 3 days before L | 3 days after L |
|---|---:|---:|
| build, fix, ios, runtime, release, bug (`tools/queue_inventory.py`'s app kinds) | 80 | 72 |
| the same plus test, design, docs (this plan's list above) | 95 | 90 |

</div>


Helpers rose and ticked app steps did not. By this plan's rule above, that reads as agents waiting rather than
working, so the test slots are the next fix. The board line's rule names the largest empty kind instead: **asleep**
(62.2 place-hours, 28.8% of main's places). Both are recorded. Ticks lag the work and every account ticks on main, so
a fall of 8 is no proof either way.

**What the asleep hours followed.** A one-off split (a scratch script, not the tool) of each window's asleep
place-hours by the result text of the turn that ended just before, matched on words in this order, a turn naming
several reasons counting under the first: week budget ("budget", "resets at", "left this week", "no new agents"),
then a full test slot or high load, then lines on hold, then a merge, then a review, then anything else. The order
matters: checked after merge, the budget turns counted as merges.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Result (T-8075, Odalys, run 12-21), scrolls sideways" data-n="2 3" style="--tw:466px" markdown="1">

| Turn before named | Before L, asleep place-h | After L, asleep place-h |
|---|---:|---:|
| main's week budget (e.g. 12-12 10:16 PM: "held for budget: main has $19 left this week and resets at 2:00 AM ET") | 1.4 | 28.6 |
| a full test slot or high load | 15.1 | 0.3 |
| lines on hold | 0.5 | 5.6 |
| a merge | 12.4 | 9.0 |
| a review | 1.0 | 0.0 |
| anything else | 7.6 | 18.8 |
| all asleep | 37.9 | 62.2 |

</div>


(T-8048's own split, over its 12-07 2:18 PM to 12-10 3 AM window, found 26.3 after a full slot or high load; this
split is narrower on the words and the window, so 15.1 is its like-for-like figure.) The asleep hours moved from test
waits to main's week budget.

**A later reading**, the same way: from 12-19 10:12 AM (no main stream after the 12-17 3:01 PM stream ended, 4:31 PM) to 12-21 4:30 AM,
main was at work in 1.82 of 3 places (42.3 h of record; target 2.4: not met). Asleep was again the largest empty kind,
21.6 place-hours, 17.0%.

Next fix: T-11240 (fill main's places that sleep empty). T-8048 stays open and needs it.

## T-11240: asleep by reason (Odalys, 12-21)

Board line T-11240, from T-8075's reading (12-10 12:09 PM to 12-13 12:09 PM ET: 1.39 of 3 places, target 2.4 not met,
asleep the largest empty kind at 62.2 place-hours). `tools/capacity_slots.py --main-check` now also prints **asleep by
reason**: each asleep place-hour goes to the reason the closing words of the turn that ended just before it give
(the stream's `result` text; `ASLEEP_REASONS`, first match wins, in this order): week budget (main's weekly limit or
the session's share of it, "out of usage", "paused until", "$47 left"), lines on hold (a <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span>, a trial, waiting on an
Investor's answer, "app work resumes"), test slot (slots full, a free slot, the load, a refusal), merge; else other;
"no turn yet" before the first turn. Tests: `tests/capacity_slots_test.py` class AsleepByReason.

**A correction first.** Main has had 6 places since 12-15 1:17 PM ET (ops/dispatch.json "sessions", 0b7a620b24,
Evan's word; 4 from 12-14 7:48 AM), but the tool's place history still ended at 3 (12-06). Every reading of main
after 12-14 7:48 AM was made against 3 places: the board line's "1.82 of 3, asleep 21.6" (12-19 10:12 PM to 12-21
4:30 AM) counted helpers past 3 as "over" and two empty places of every hour as not there. The history now follows
dispatch.json's git log (also a and b: b 0 on 12-14 3:18 to 3:57 PM, both 0 since 12-20 11:13 PM), and
`--main-check` warns when ops/dispatch.json gives main a count the history does not end at. T-8075's own window
(12-10 to 12-13) had 3 places and stands.

Command, run 12-21 5:00 AM ET from this copy against the main checkout's records (the coordinator streams start
12-19 10:12 AM; the streams before that are no longer in ops/runs/, so "the last 3 days" holds 42.8 h of record):

    python3 tools/capacity_slots.py --root [local folder] \
      --since "2026-12-18 05:00" --until "2026-12-21 05:00" --main-check 2.4

Result, 12-19 10:12 AM to 12-21 5:00 AM ET, 6 places: at work in **2.29 of 6** on average (98.1 helper-hours). Empty:
asleep 46.2 place-hours (the largest), merge 39.6, own-check 27.3, timer 25.0, awake 11.9, no-session 8.6. With the old
3 places the same run read 1.81 of 3, asleep 21.6 (12-21 5:00 AM; 1.82 at 4:30 AM on the board line).

Asleep by reason (place-hours):


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: T-11240: asleep by reason (Odalys, 12-21), scrolls sideways" data-n="3 4" style="--tw:474px" markdown="1">

| Reason | 12-19 10:12 AM to 12-21 5:00 AM | of it, to 12-20 2:00 AM | of it, after 12-20 2:00 AM |
|---|---:|---:|---:|
| week budget | 30.6 (66%) | 30.5 | 0.1 |
| merge | 7.5 (16%) | 0.0 | 7.5 |
| lines on hold | 4.3 (9%) | 4.0 | 0.3 |
| other | 3.0 (7%) | 1.1 | 1.9 |
| test slot | 0.8 (2%) | 0.0 | 0.8 |
| all asleep | 46.2 | 35.7 | 10.6 |

</div>


(The two windows are separate runs with `--until "2026-12-20 02:00"` and `--since "2026-12-20 02:00"`; 0.1 h is lost
to rounding.)

**The largest reason is the week budget, and it was real.** The dispatcher held main from 12-17 3:33 PM ET to 12-20
2:00 AM ET ("rate-limit pause until 2026-12-20T02:00:00-05:00; week at 100%", ops/runs/dispatch.log), and 2:00 AM
Sunday is main's weekly reset (the /usage read of 12-21 4:34 AM: "resets Dec 27 at 2am"). Its /usage reads failed
through 12-19, so the pause rested on an old reading (2520 minutes old at 12:15 AM 12-20, dispatch.log), and the
session reported one meter line at 9:02 PM showing 10% of a new week; it treated that line as unreliable, and the
pause ends at the week's own reset time, so I count the limit as real. On 12-19 the kept-running session itself ran on account a ("this session is on account a, which is
already running its own 3 sessions", its 10:18 AM turn), so a start in an empty place would have spent another
account's week. Nothing is to be spent past it, and nothing was. The lines-on-hold 4.0 in the same stretch follow
turns that waited on Jeremy's theme answers or named a held line (1:22 to 4:39 PM 12-19); main was under the same
pause then.

After the reset main read 2.82 of 6 (12-20 2:00 AM to 12-21 5:00 AM), and the empty places were mostly merges running
(36.6 place-hours), not sleep. The 7.5 asleep after "merge" words overlap the app pause (ops/pause_app.json, on since
12-20 on an Investor #503 c7889287914, 10:23 AM, "Do this immediately" 11:12 AM: only process lines are dealt) and the hold on other work while the merge speedups
landed (an Investor #503 c7901295230, 11:11 PM): the coordinator was waiting on one merge at a time by <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>.

### The proposal (the week's rule is the Investors')

Main's week is the limit, not its places: with a fixed weekly pool, filling more places earlier in the week only
moves the empty hours to its end. The rule for main's week was set on 12-20 2:11 PM ET (an Investor #503 c7892809932,
#574 option C: full speed, workers until 97% of the week, then only landing, answers and reports), after this stall,
so no new card is opened: it would re-ask a question decided a day ago. The options, for the weekly review:

- **A (recommended): keep the 12-20 rule; the company changes its measure.** Hours main is past its week line count
  as "week budget", apart from the empty places, and the places target is judged on the hours main has week left,
  against its real count (6 places; four-fifths of 6 is 4.8, the 2.4 on T-8075's line was four-fifths of 3). Who
  decides: Ines (the measure is the company's). Nothing spends more.
- **B: pace main's week to last 7 days** (a daily share). The places stay partly empty every day instead of empty for
  2 to 3 days at the end; the same work per week; it reverses "full speed" (#517, #574), so it is the Investors'.
- **C: more weekly usage for main.** Spends money: the Investors' "approve" only.

The company recommends A; its decision is board line T-11246 (Ines, by 12-28). After main's next crossing of the 97% line, the ruling's own report (merges landed, hours
with no merge tried) goes beside this table.
{% endraw %}

</div>
