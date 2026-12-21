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

    python3 tools/capacity_slots.py --main-check --since "<L>" --until "<L + 3 days>"

(Since T-11246 the tool works the target out itself, four-fifths of main's places over the hours it had week left; it
was written here first with a number, four-fifths of 3, and T-8075's board line carries that number.) Met when it exits 0 and its first line ends in "met", not "not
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

### T-11246: the decision (Ines, 12-21)

**Yes: option A.** `--main-check` judges main's places only on the hours main has week left, against the places it had
then, and counts the hours past its week line apart as "week budget". The 12-20 rule (an Investor #503 c7892809932, #574
C) is the Investors' and stays as it is; this changes only how the company measures. Why: past its line main starts no
worker by that ruling, so an empty place then is the rule working, not a place we failed to fill. Mixing those hours in
made 12-17 to 12-20 look like a scheduling failure when the record shows a week limit. It also flatters nothing: the
hours after the 12-20 reset are all week-left hours and read 2.82 of 6, which is short of 4.8. Odalys builds it, with a
test.

**The spec.**

1. *Source: the dispatcher's own record* (ops/runs/dispatch.log under `--root`), not the words of a turn. Main is past
   its line at a dispatcher tick when that tick's main entry is either of these:
   - `rate-limit pause until T` (the 100% case; for example 12-17 to `2026-12-20T02:00:00-05:00`). The pause runs to
     its own T even if ticks are missing.
   - `week at N% (line L%)` with N >= L. L is read from the entry, not from a constant: the line was 90% until T-10847
     made it 97% (tools/governor.py `MAIN_RESERVE_FRACTION`, 0.03), and older entries must keep their own line.
     Main's last entry of this kind is 12-17 3:00 PM, before the pause; main has not crossed since, so no `line 97%`
     entry exists yet. The test uses a made-up one.
   
   An entry that says only `reading stale (N min old)` is a failed meter reading, not a limit. Those hours stay in the
   measure. An entry with both a pause and a stale reading counts as past the line, because the pause decides.
2. *Whole wall-clock hours.* The measure goes hour by hour (5:00 to 6:00, and so on). An hour is "week budget" if the
   last dispatcher tick at or before its start showed main past its line, or if a pause record's span covers its
   start. Any other hour is "week left", including an hour with no tick before it in the window. While an hour is week
   budget, all of main's places are out of the measure: asleep, merge, own-check, timer and the rest. Those
   place-hours are reported apart under "week budget", as hours and place-hours, split into pause hours and past-line
   hours. The T-11240 split of asleep by reason is still printed, over the week-left hours only.
3. *The average* is helper-hours at work over the week-left hours, divided by the place-hours the place history gives
   for those same hours. With a 6-place history it reads "N of 6".
4. *The target: the tool works it out; 4.8 is not passed in.* The target is four-fifths (a named constant,
   `MAIN_PLACES_TARGET_FRACTION = 0.8`) of the place count, weighted by place-hours over the week-left hours. That is
   4.8 for a window wholly at 6 places. If the window spans a change from 3 to 6, the target is weighted the same way.
   The reason: the 2.4 bug was a fixed number that outlived a change in the place count. A target worked out from
   the place history cannot go stale that way.
   - `--main-check` takes its number optionally. With none, the tool works out the target. A number given still
     overrides it, so T-8075's old `--main-check 2.4` command keeps running, and the tool then prints the worked-out
     target beside the given one.
   - The help text, the header note at the top of tools/capacity_slots.py and T-8048's done-when change to the bare
     `--main-check`.
5. *Output and exit.*
   - One line gives week-left hours of the window, week-budget hours (pause / past line), the average "N of P" and
     "target T: met / not met".
   - Exit 0 if met, 1 if not met, 2 if there is no record of main, as now. Add 3 if there are no week-left hours in
     the window ("not judged: main past its line throughout").
6. *Test* (tests/capacity_slots_test.py), on a made-up dispatch log and streams:
   - a pause that starts mid-hour and ends at 2:00 AM (whole hours only);
   - a `line 97%` past-line stretch and a `line 90%` one;
   - a stale-only stretch that stays week left;
   - places going from 3 to 6 inside the window (a weighted target);
   - the derived target of 4.8 at 6 places;
   - an explicit number overriding the derived target;
   - a window that is all week budget (exit 3).

### T-11246: built (Odalys, 12-21)

`tools/capacity_slots.py`: `main_entry` reads main's own part of each dispatch.log line (the `a:` and `b:` parts on the
same line carry their own `week at 100% (line 100%)`, so only the `main: not eligible (...)` or `main=` part is read;
`main: three sessions on` says nothing of the week and changes nothing). `week_budget_hours` reads the log from 8 days
before `--since` (the 12-17 pause began before the window) and gives each whole clock hour its state as the spec says.
`main_check` takes the target as optional, works it out as `MAIN_PLACES_TARGET_FRACTION` (0.8) of the place-hours over
the week-left hours, prints a given number with the worked-out one beside it, and exits 3 with no week-left hour.
Tests: `tests/capacity_slots_test.py` class WeekLeft (7 tests, the spec's list plus a stale reading beside a week
figure and a run with no dispatch.log).

**One case the spec did not name, decided in the build.** From 12-20 2:34 AM to 5:21 PM ET every main entry read
`reading stale (2659 to 3545 min old); week at 100% (line 90%)`, with no pause (main=10.57 again from 5:36 PM). The
100% is the reading of about 12-18 6:15 AM, taken before the 12-20 2:00 AM reset: a figure of the old week. Read
literally ("week at N% (line L%)" with N >= L), those entries put 15 whole hours (3:00 AM to 6:00 PM 12-20) past the
line, while the helpers ran 53 helper-hours in them. The tool reads a stale entry as a failed reading even beside a
week figure: only a pause makes a stale entry a limit, as the spec has it for the pause. The tie-break is the decision's own sentence: "the hours after the 12-20 reset are all week-left hours and read 2.82 of 6". Run the literal way (a
scratch run, not kept), the window below would read 12.0 h week left, 1.94 of 6. If Ines wants the literal rule, it is
one condition in `main_entry`.

**The rerun.** From this copy against the main checkout's records, 12-21 about 5:30 AM ET:

    python3 tools/capacity_slots.py --root [local folder] \
      --since "2026-12-18 05:00" --until "2026-12-21 05:00" --main-check

Printed (exit 1):

    main, 2026-12-19 10:12 AM to 2026-12-21 05:00: 27.0 h week left, 15.8 h week budget (15.8 pause / 0.0 past line);
    at work in 2.82 of 6 places on average over the week-left hours; target 4.8: not met

Beside the T-11240 table (same window, same records):


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: T-11246: built (Odalys, 12-21), scrolls sideways" style="--tw:1001px" markdown="1">

| | All hours (T-11240, old measure) | Week-left hours (T-11246) | Week budget, out of the measure |
|---|---:|---:|---:|
| hours of record | 42.8 | 27.0 (12-20 2:00 AM on) | 15.8 (pause, 12-19 10:12 AM to 12-20 2:00 AM) |
| place-hours | 256.7 | 162.0 | 94.7 |
| at work, places on average | 2.29 of 6 | **2.82 of 6** | (21.9 helper-hours ran) |
| target | 2.4 given | **4.8 worked out: not met** | not judged |
| asleep, place-hours | 46.2 | 10.6 | out |
| merge, place-hours | 39.7 (39.6 in the 5:00 AM run) | 36.7 | out |
| asleep for "week budget" words | 30.6 | 0.1 | out |

</div>


Past-line hours (not a pause) in the window: none. The old command, `--main-check 2.4`, still runs: "target 2.4
(given; worked out 4.8): met". Week left, main's largest empty kind is merges running (36.7 place-hours, 22.7%), then
its own test runs (15.3) and retry timers (15.1); asleep is 10.6 (6.5%), most of it after a turn about a merge (7.5).
The empty places main can still fill are the merge and test waits, not the week.

## T-8048: merge hours (Odalys, 12-21)

The line's rule from T-8075: not met, so name the largest empty kind and fix that next. It was "merge", 36.7
place-hours of the 162.0 week-left place-hours in the T-11246 rerun (12-20 2:00 AM to 12-21 5:00 AM).

**No other line owns it.** The open lines on merges (T-11089 the host check's minutes, T-8047 a landing slot for the
a and b accounts, T-10961 the app trial, T-8251 the halves, T-8125 a queued call's hour) are about how long a merge
takes or where a <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> lands. None is about main starting no agent while its merges run, so T-8048 links to none of
them.

**What a merge place-hour is.** In `tools/capacity_slots.py` a place is empty when fewer helper agents run than main
has places. An empty place is "merge" while a background shell of main's session that names `tools/merge.sh` runs
(not `merge.sh review`), one place per shell at most, and this is decided before own-check, timer, awake and asleep.
So it means "a merge was running while a place was empty", not "the merge held the place". In those 27 hours main ran
223 such shells, 78.9 shell-hours: nearly 3 at any time, most of them a merge started again after it waited for the
app turn (each about 15 minutes). Nearly every empty place in those hours gets the merge label, whatever kept it
empty. About 3.7 of the shell-hours were runs of merge.sh's own test suites (T-10700, T-10755, T-10785), not merges: a
small label fault, left as it is.

**Does main hold a place for its own merge? No.** The coordinator sets a line merging when its merge starts (134
`main-feature ... --state merging` calls in the 12-20 and 12-21 streams), and `main-next` has not counted a merging
line since T-8152. What holds the places is `main-next`'s count of the rest of the record. Its "N of M sessions
working" counts every line in hand whose record says building or review, whether or not an agent runs for it. A
worker that ends its turn to wait for a queued Xcode run, a Simulator run or its review leaves its line "building".
The coordinator took that count as its places: a turn that ended by about 3:17 AM 12-20 said "All six places are still
filled" (that turn's time is approximate: see the first measure fault below). Over the 27 week-left hours the
coordinator streams show 2.82 agents at work on average of 6 places, while 15 of the 20 `main-next` readings in the
12-20 and 12-21 streams said 4 to 7 lines working. Each reading, beside the helpers the streams show running at its
timestamp and over the 15 minutes after it (a reading comes early in a wake, before that wake's agents start, so the
count at its own timestamp is low):


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: T-8048: merge hours (Odalys, 12-21), scrolls sideways" data-n="3 4 5" style="--tw:617px" markdown="1">

| When (ET) | main-next: working of places, to take | Helpers at the reading | Helpers, mean of the next 15 min | Helpers, most in the next 15 min |
|---|---|---:|---:|---:|
| 12-20 2:37 AM | 0 of 6, 6 | 0 | 2.8 | 6 |
| 12-20 3:02 AM | 5 of 6, 1 | 0 | 0.8 | 2 |
| 12-20 3:10 AM | 5 of 6, 1 | 1 | 0.7 | 1 |
| 12-20 3:44 AM | 5 of 6, 1 | 1 | 2.2 | 3 |
| 12-20 3:48 AM | 4 of 6, 2 | 1 | 2.7 | 4 |
| 12-20 3:52 AM | 5 of 6, 1 | 2 | 2.9 | 4 |
| 12-20 4:56 AM | 5 of 6, 1 | 2 | 3.0 | 4 |
| 12-20 6:31 AM | 5 of 6, 1 | 3 | 3.9 | 5 |
| 12-20 6:57 AM | 4 of 6, 3 | 3 | 4.1 | 5 |
| 12-20 11:24 AM | 0 of 9, 9 | 3 | 2.1 | 3 |
| 12-20 2:35 PM | 7 of 6, 0 | 0 | 0.8 | 6 |
| 12-20 2:45 PM | 4 of 6, 2 | 0 | 4.1 | 6 |
| 12-20 3:18 PM | 5 of 6, 4 | 3 | 4.8 | 6 |
| 12-20 4:12 PM | 6 of 6, 4 | 3 | 3.9 | 5 |
| 12-20 7:58 PM | 1 of 6, 5 | 0 | 1.2 | 5 |
| 12-20 9:38 PM | 5 of 6, 1 | 4 | 3.1 | 4 |
| 12-20 9:43 PM | 4 of 6, 4 | 2 | 3.4 | 4 |
| 12-21 7:01 AM | 1 of 6, 5 | 0 | 3.3 | 6 |
| 12-21 1:36 PM | 0 of 6, 6 | 0 | 2.4 | 5 |
| 12-21 1:55 PM | 6 of 6, 0 | 2 | 2.1 | 3 |

</div>


(Read from the tool results in ops/runs/2026122*-coord.jsonl, each at the newest timestamp before it; a "to take"
above M less N is a call with `--n`. The 11:24 AM reading's 9 places is that call's ops/dispatch.json. Helpers are
`capacity_slots.py`'s spans, read each minute.) In the 15 readings where the record said 4 or more working, it counted
75 lines working; the agents running in the 15 minutes after averaged 42.4 in all (62 at their most): about 1.8 lines
counted for each agent at work. A first count at the readings' own timestamps (27 agents) was too low for the reason
above and is not used. The gap is that count's, not the merges'; how many of the 36.7 merge place-hours it explains
cannot be read from the record, which keeps only its newest state.

**Not all of it is that.** 15.8 of the 36.7 place-hours fall in hours from 12-20 1:00 PM on, under the app pause
(ops/pause_app.json on from 12-20 12:25 PM to 12-21 5:57 AM), when `main-next` dealt only process and tools lines; how
much of that time a source was truly empty cannot be told from the record, which keeps only its newest state. 20.9
fall before the pause.

**Two measure faults found, not fixed here.** (1) Stream 20261220-023416 holds no result line between its lines 2402
and 22675; 320 come at its end (2:20 PM). A turn runs from an init line to its result, so the tool counts main awake
from about 3:40 AM to 2:20 PM 12-20, and every turn's closing words in those hours carry the 2:20 PM time: the T-11240
asleep-by-reason split is wrong for that stretch. The merge figure is not touched, as merge is decided before the turn
state. (2) The suites named above.

**The change** (ops/prompts/coordinator.md, under the fill rule, "Count the agents, not the record"): the places taken
are the agents running now, from the coordinator's own task list, never `main-next`'s working count; it calls
`main-next --n <places less the agents running>` and fills by the same sources. It never says the places are full
unless that many agents run. One limit: no new line while the lines in hand (building, review, merging) reach twice
the places, because each takes a copy's disk and waits on the same test slots. Why the prompt and not the tool: only
the coordinator knows which of its agents are running; `tools/dispatch.py` sees the record alone, and `--n` already
exists. `tools/capacity_slots.py` is unchanged.

**What it can and cannot show.** It fills places with agents, which is what the measure counts. More lines in hand
also wait on the same test slots, so helpers may rise while finished app steps do not; the next read puts the ticked
app steps beside the places, as T-8075's did. The read is T-11459: three days of week-left hours after this change
reaches main, L being the first coordinator stream that starts after it (as T-8075 set L).

**The done-when.** T-8048's line still says `file: ops/plans/main-places.md "2.4"`. This file has held "2.4" since
12-10, and since 12-21 also the given-target line of the old command, so that done-when no longer tells met from not
met. `tools/board_tick.py` has no mode that edits a line's Done when (its modes: tick, add, block, unblock, release,
note, wait, owner, title, answered, move, links, targets, runnable, id, dups), and the board is never written by hand.
So the done-when is not replaced yet. The one it should carry is recorded in a note on the line: this file holding a
phrase with no place count in it (the line's own ID, a colon, "target met"), which T-11459's read writes, by a note on
that line, only when `--main-check` prints met at its worked-out target. A number like 4.8 would go stale the way 2.4
did, as it holds only for a window wholly at 6 places. This section describes the phrase without writing it. T-11465
adds the mode that sets a Done when; T-8048 needs T-11459 and T-11465, and until T-11465 lands the old done-when must
not be used to tick it.
{% endraw %}

</div>
