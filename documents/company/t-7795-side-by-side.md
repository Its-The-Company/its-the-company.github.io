---
layout: "default"
title: "T-7795: merge app changes side by side when their files differ"
section: "documents"
description: "Keep it on. It does what it was built for, safely: the lanes&#x27; road waits fell by more than half, lanes reach the turn queue, and two lane pairs merged as one group, with no double merge, no stuck seat and main never\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-7795-side-by-side.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 51 · Fri Dec 11</span><span><code>ops/plans/T-7795-side-by-side.md</code></span></div><h1>T-7795: merge app changes side by side when their files differ</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Owner: Odalys. From an Investor #325 c7520061857 (12-08, 9:27 AM ET, "Proceed with your recommendations"). Status: done, the switch kept on.
The change is a second seat on the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span>' merge road, behind a switch. It merged 12-08 (c97afd4d23, follow-ups 610b3a1f28),
the switch went on at 5:27 PM ET 12-08 (e95bfdf7d8), and the first real pair went through that evening. "Before and after"
below has the merge turn's waits the day before and the days after: no double merge, no stuck seat, main never red; the
lanes' road waits fell, the turn's waits rose, and the turn, mostly the MacBook's unit-test job, is now the limit. The first design, a second seat inside `tools/merge.sh` (commit fabb01d438), is not merged: it is
kept on `parked/T-7795-second-seat`, because the 10:12 AM finding under "Before" showed the gap was in front of `merge.sh`.

## Targets (the line's, in the words of what changed)

Changed from the board's "tools/merge.sh": `tools/personal_tick.sh` (the road lock), `tools/land_xc.py` (`road_held` also
reads the second seat), `tools/personal_land.sh` (`road_check` names it), `tests/merge_side_by_side_test.sh` (new), this
file, and the switch `ops/merge_road_two.json` (not created: absent is off). `tools/merge.sh` is not touched.

## The problem

`tools/merge.sh` already merges app changes that wait for the app turn in a group (T-5822, `ops/merge_group.json`, max 2,
on since 11-24): the run holding the turn takes the others waiting, checks one tree, merges them together when their files
do not clash. But a lane's run reaches `merge.sh` through `tools/personal_tick.sh` `merge_now`, which takes the machine's
`.merge-road` lock for the whole run ("one lane's checks at a time"). So a lane is never a second waiter in `merge.sh`'s
ticket queue while another lane is in it: in the 24 hours to 12-08 10:15 AM, 53 lane runs of `merge.sh` (60 s or more) had a
most-concurrent count of 1. On 12-08 morning four lane sessions sat with reviewed work waiting, one merge at a time.

## The change

`ops/merge_road_two.json`, in the main folder, `{"on": true}`: on. No file, or anything else: off, and `merge_now` is
exactly the old code. Read at each use (`road_two` in `personal_tick.sh`), so a flip needs no restart.

On: a lane that finds `.merge-road` held by a live run of another lane takes the road's second seat, `.merge-road.2`, the
same kind of lock (mkdir; the holder's pid in `pid`, its lane in `lane`; taken over when its holder is gone or is
`MERGE_LOCK_MAX_S` old; a stale one is said), and runs `tools/merge.sh` beside the first. Everything before the lock is
kept, so the order and the guards hold:

- At most two lanes on the road: the first lock and the second seat. A third waits with the old words.
- A lane's own branch is never merged twice: the seat is refused to the lane that holds the first lock (its `lane` file; no
  `lane` file, as while the lock is only being made, is no seat either), and `.busy-<id>` and the `.landing` look stay (a
  second tick of one lane finds its busy mark; the seat it made is let go).
- Main never takes an untested pair: this script does not decide that. `merge.sh` does, by its app turn and its group's
  rules (T-5822, T-5811); two runs that are not grouped still take the app turn one after the other, each rebased on the
  main the first left and checked on it. Nothing in `merge.sh` changed.
- First come, first served (T-5739), the road's turn (T-5715), the pause and the review look run before the lock as before: the
  second seat goes to the oldest asker left.
- `tools/land_xc.py` `road_held` reads both locks, so a land on the second seat lets the road go while its MacBook job runs
  (T-5700) as the first does; `tools/personal_land.sh` `road_check` counts a second seat as in the way of flipping the road.
- Off again while a pair is in: the pair finishes (a held seat is let go by its run); the next lane waits as before.

What it does and does not do (the honest limit): a group is built by the run that takes the app turn, once, from the changes
already waiting in the queue at that moment (`group_try`, before its checks). A second lane starts its `merge.sh` a tick
after the first, so unless it is waiting by the time the first has the turn it queues behind and merges alone after the
first, as before, but already past the road lock: it takes the turn the moment the first lets it go, not on the lane's next
tick. A pair merges "together" only when the second reaches the ticket queue in time. If the one real pair shows no groups
at all, the next line is `merge.sh` (the leader waiting a few seconds for a rider), not this one.

## Switch and test

`ops/merge_road_two.json`: `{"on": true}` to turn on; delete the file or `{"on": false}` to turn off. The suite is
`tests/merge_side_by_side_test.sh` (the personal-pool fixture: the real tick, a stand-in `merge.sh` that holds a lane's run so
two overlap): off, in five forms (no file, false, the string "true", not JSON, a nested "on" key), the old wait; on, a second lane enters while
the first is in `merge.sh`, a third waits, the first lands and the second after it; a lane's own lock, a lock with no lane, a
busy mark, a live and a dead second seat, a dead one swept with the switch off or the first lock free, a killed holder, a live seat past the 3-hour ceiling; off again with a pair in; a red of the second; `road_held` and `road_check`.

Known limit, written down (Pernille's review of e3b5bf2a18, finding 3): a takeover of a gone holder's lock, the second seat's
and the first lock's alike, moves the lock aside with `mv`, reads its pid, and removes it only if it is still the holder it
meant, else moves it back. Between the move-aside and the move-back no lock is there, so a third run's `mkdir` can win it;
the mover's move-back then finds a directory in its place. It is one run's tick in a window of milliseconds, only when a
lock changes hands in that same moment, and merge.sh's own ticket lock still lets one fast-forward of main happen at a
time, so the cost is two lanes where one was meant (three runs at most) and never a double merge of one branch (the
lane's `.busy` mark and `.landing` look stay). A fix that is the same for both locks is not small: it needs a guard
directory every taker, plain `mkdir` ones too, honours, or a lock that is renamed to its new holder in one step. Not done
here. `seat_sweep` (a dead second seat removed on every tick that reaches the lock, switch on or off) uses the same
`seat_take`, so it has the same window and no new one.

To turn on: one real pair watched through (two lane branches with different files; each lane's `merge-road-<lane>.log`; the
rows in `ops/metrics/merge.jsonl` with `group` or `rode_with` if they were grouped, and their `turn_wait_s`), then the file.
Before it is on, this is a change to the road to main: it needs a review by someone other than its author.

## Before

### The 10:12 AM question: why did four lanes sit idle at 7-9 AM when merge groups are on (max 2, since 11-24)?

Groups were not the thing in the way, and neither was the turn. Three findings, each from a record:

1. **5:38 to 8:17 AM, main was red** (`.git/personal-ready/runner_watch.json`, last episode: line T-7771,
   `ConsoleEditorOpenTests/testALookChangedWhileOpenRedrawsTheLintLabels`; ended at 8:16:52 by the land job
   `J-20261208-0756-land-b3-04542a`, T-7723). While main is red, `tools/land_xc.py` does not queue lands
   (`red_hold`, "not queued: main is red", T-3213) and `merge.sh` ends at once in a wait on `app-unit-tests`. That is the
   48 rows of 18 s or less in the 55 merge rows of that stretch (turn wait: 2 s in all). Nobody was waiting for the turn.
2. **Lane runs never meet in `merge.sh`.** `tools/personal_tick.sh` `merge_now` takes the machine's `.merge-road` lock
   ("one lane's checks at a time") before it calls `merge.sh`, and keeps a lane that changes app code behind another
   lane's turn on the road (T-5715, T-5739). In the 24 hours to 10:15 AM, 53 lane runs of `merge.sh` (60 s or more) had a
   most-concurrent count of **1**; the 11 copies' runs reached 2; all together 3. A group needs a second live waiter's
   ticket in `merge.sh`'s queue, and a lane is never one while another lane holds the road. Group leader runs on record: 33
   (20 merged, 9 red, 3 with none able to ride, 1 waited), and 23 riders; none between 12-07 12:40 AM and 12-08 9:33 AM
   (T-7199's group, red at the unit tests), and the next at 10:11 AM (T-7199 rode with T-4186, merged).
3. **After the red ended (8:17 AM), the four lanes (a, a3, b, b2; T-7711, T-4477, T-7544, T-4186) queued their land jobs
   at 8:12 and went through one at a time:** T-4477 merged 8:38, T-7711 8:58, T-4186 at 10:11 AM (with T-7199 riding). Each one's merge.sh
   run was alone in the turn (`turn_queue` 0, turn wait 0 until 9:33), 600 to 1,200 s of it waiting for its own
   MacBook job (`xc_waited_s` 616 and 891 s). The turn was never the wait; the road and the unit-test job were.

So the gap is the **lane road lock in `tools/personal_tick.sh`**, and a second mechanism inside `merge.sh` (the first design
of this line, <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>) would see the same one-at-a-time stream from the lanes that groups do. The smallest change that
closes it is there: let a second lane take the road while the first is inside `merge.sh`, so the second reaches
`merge.sh`'s ticket queue and the group that exists (max 2; its own overlap rules; checked once) can take it. That is the
change above.

### The turn's waits (all app runs, not only lanes)

Source: `ops/metrics/merge.jsonl`, rows with `app` true and `say_only` false, the 24 hours to 12-08 9:33 AM ET (the last
row when this was measured): 123 rows, 41 merged, 72 waits (all `app-unit-tests`, the MacBook's job queue answering 75),
5 red at review, 3 red unit tests, 1 red at the main folder, 1 refused (main folder dirty).

- `turn_wait_s` above 0: 10 rows. Seconds: 1, 1, 36, 189, 569, 924, 956, 1043, 1121, 1177. Median 747 s, total 6,017 s,
  longest 1,177 s (about 20 minutes: one whole turn). 7 of them waited 60 s or more.
- Of the 41 merged, 4 waited for the turn first (2,572 s together); the other 37 took it at once.
- `turn_queue` (how many were waiting ahead on arrival) was 0 on all 123 rows: nobody was ever queued behind another waiter
  at the moment they arrived.
- The turn was held 17.3 of the 24 hours (the union of the runs that took it).
- The three-hour gap with no app merge, 5:37 to 8:38 AM: 55 rows, **2 s of turn wait in all**. 48 of the rows were
  `app-unit-tests` waits of 18 s or less (the MacBook route answering 75 with the job queued), and two long ones
  (1,499 s and 921 s) were `xc_waited_s` of 899 and 891 s. The idle lane sessions that morning were waiting on the
  MacBook's unit-test queue far more than on the turn.

So the turn is a real limit at some hours (the afternoon of 12-07: 924 to 1,177 s waits, back to back) and not the limit
the morning of 12-08. A second seat on the road cannot shorten the turn itself; it moves the lane waits from the road lock to
the turn queue, where groups can take them. It adds a second unit-test job to the MacBook only when a pair is not grouped. If the "After" shows the MacBook queue is the limit, the next line is there
(T-7781's test queue), not here.

How to read it again (the query behind these numbers):

```
python3 - <<'E'
import json, datetime as D, statistics as S
rows = [json.loads(l) for l in open("ops/metrics/merge.jsonl") if l.strip()]
P = lambda s: D.datetime.fromisoformat(s[:-2] + ":" + s[-2:])
end = P(rows[-1]["at"]); r = [x for x in rows if P(x["at"]) >= end - D.timedelta(days=1) and x["app"] and not x["say_only"]]
tw = [x["turn_wait_s"] for x in r if x["turn_wait_s"] > 0]
print(len(r), len(tw), sorted(tw), S.median(tw), sum(tw))
E
```

## Before and after

Measured 12:35 PM ET 12-11 by Odalys from the main checkout's live records. The switch went on at 5:27 PM ET 12-08, so
"day one" is the 24 hours to 5:27 PM ET 12-09 and "day two" the 24 hours to 5:27 PM ET 12-10; "Before" is the 24 hours to
9:33 AM ET 12-08 above. `merge.sh` writes no `side_by_side` field (it is untouched), so pairs are counted from the lanes'
own records: the tick's "starts on the merge road['s second seat beside personal/X]" lines in `ops/runs/personal-tick-a.log`
and `-b.log`, each matched to the next "tools/merge.sh ended with exit N" line in that lane's `ops/runs/merge-road-<lane>.log`,
and to its row in `ops/metrics/merge.jsonl`.

### The merge turn's waits (the Before query, end moved)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The merge turn&#x27;s waits (the Before query, end moved), scrolls sideways" data-n="2 3 4 8" style="--tw:718px" markdown="1">

| 24 hours to | app rows | merged | rows with a turn wait | median | total | longest | arrived behind a waiter (`turn_queue` > 0) |
|---|---|---|---|---|---|---|---|
| Before: 9:33 AM ET 12-08 | 123 | 41 | 10 | 747 s | 6,017 s | 1,177 s | 0 |
| Day one: 5:27 PM ET 12-09 | 66 | 31 | 34 | 1,049 s | 66,748 s | 5,989 s | 18 |
| Day two: 5:27 PM ET 12-10 | 119 | 31 | 32 | 1,260.5 s | 50,388 s | 5,110 s | 15 |

</div>


The waits at the lanes' road lock, read from the tick logs (a lane's first "waits: another lane's checks hold the merge
road" line for a task to its next "starts on the merge road" line):


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The merge turn&#x27;s waits (the Before query, end moved), scrolls sideways" data-n="2 3" style="--tw:460px" markdown="1">

| 24 hours to | lane starts on the road | of them, waited at the road lock first | road wait in all |
|---|---|---|---|
| Before: 9:33 AM ET 12-08 | 148 | 52 | 36,682 s |
| Day one | 97 | 9 | 15,916 s |
| Day two | 179 | 12 | 22,230 s |

</div>


So the wait moved, as the plan said it would ("it moves the lane waits from the road lock to the turn queue"): road waits
fell by 57% on day one, turn waits rose elevenfold, and road plus turn together rose (42,699 s before, 82,664 s on day one,
72,618 s on day two). Runs now arrive behind a waiter in `merge.sh` (`turn_queue` above 0 on 18 and 15 rows; 0 on the Before day).

### Pairs

From 5:27 PM ET 12-08 to 12:35 PM ET 12-11 (67 hours):

- **102 lane runs of `merge.sh` started on the second seat** (34 on day one), every one beside a live run of another lane.
  Retries of one lane and task beside one first lane and task folded together, that is **59 pairs** (24 on day one); 16 of
  them were two app changes. The most lane runs of 60 s or more in `merge.sh` at once: **2** (Before, the same count: 1).
  One lane in both seats at once: never.
- **The second's wait for the first.** Without the seat, the second would have waited at the road until the first's run
  ended: median 809 s over the 59 pairs (1,603 s over the 16 app pairs). On the seat, the app second waited in the turn
  instead: median 1,625 s (0 to 5,791 s). An app second gains only when it rides with the first: it takes the turn about
  when it would have taken the road.
- **Grouped lane pairs: 3** (the Before day: none; a lane could not be a second waiter). b2 T-7573 with a T-5795 (12:27 AM 12-09) and b T-4184 with
  a2 T-4187 (1:10 AM 12-10) merged together, checked once. b3 T-7823 with a2 T-5795 (the first pair, 6:40 PM 12-08) went red
  at the unit tests as a group; `merge.sh` split it and each merged alone (T-5795 7:34 PM, T-7823 8:11 PM).
- **Redone: that one group,** checked a second time each alone. Two second-seat runs ended "main moved" (a3 T-4187,
  5:56 PM 12-09; b40 T-7255, 3:19 PM 12-10), each when main moved in files its checks read, by a commit that was not its
  pair's first (the Operator's records round 5:52 PM and a board commit 5:55 PM; T-8006's merge 3:16 PM): the old
  backstop, as it would have run alone.
- **Double merge: none.** Eight heads appear twice among the 249 merged rows; all eight are a group's leader and riders
  sharing one tip (the same pattern: 13 in 12-01 to 5:27 PM 12-08).
- **Stuck seat: none.** No "second seat was left by a run that is gone" line in either tick log, and no `.merge-road.2`
  at 12:35 PM 12-11.
- **Red: none from the seat.** Main was not red once since the switch went on (`runner_watch.json`: no episode after the
  one that ended 8:16 AM 12-08). Second-seat runs: 56 app ones ended 11 merged, 34 red at review, 8 refused "main folder
  dirty", 2 waiting on the unit tests, 1 main moved; 46 others ended 45 merged, 1 main moved. All 34 review reds are
  one branch, a3 T-7894, on the evening of 12-09 (32 of them from 10:39 AM to 11:50 PM, 1 to 5 s each), asking again every tick: with the seat free it re-ran where
  it used to wait at the road. "Main folder dirty" refusals: 24 of 398 rows after, 67 of 1,183 from 11-24 to the switch
  (6.0% and 5.7%).

### Why the turn's waits grew: the MacBook's unit-test job

The turn was held 17.3 hours of the Before day (as measured above), 15.9 of day one and 15.0 of day two, and each merged app change held it a
median 1,105 s, 1,134 s and 1,218 s, most of it the unit-test check: median 811 s Before, 1,067 s day one, 1,129 s day two.
App merges a day fell from 41 to 31 and 31. The seat does not lengthen that check: after the switch, unit-test checks that
ran while another app run was in `merge.sh` took a median 1,113.5 s (54), and those alone 1,175 s (28). The check grew for
reasons outside this line (more tests, the MacBook's own load).

### Conclusion

**Keep it on.** It does what it was built for, safely: the lanes' road waits fell by more than half, lanes reach the turn
queue, and two lane pairs merged as one group, with no double merge, no stuck seat and main never red. It did not make
merging faster: the limit is the app turn, and the turn is mostly the MacBook's unit-test job. The next line is there:
T-8146 ("Let merge test builds use the compile cache", Idris, P1), not this one. Found here and put on the board: two
second-seat runs waited 4,466 s (a2 T-7939, 12-09) and 5,791 s (b2 T-4186, 12-10) for the turn and were then refused for a
dirty main folder, so the whole wait was lost; that is `merge.sh`'s order, not the seat.

How to read it again:

```
END=2026-12-09T17:27:00-05:00 python3 - <<'E'
import json, os, datetime as D, statistics as S
rows = [json.loads(l) for l in open("ops/metrics/merge.jsonl") if l.strip()]
P = lambda s: D.datetime.fromisoformat(s if s[-3] == ":" else s[:-2] + ":" + s[-2:])
end = P(os.environ["END"]); r = [x for x in rows if end - D.timedelta(days=1) <= P(x["at"]) <= end and x["app"] and not x["say_only"]]
tw = [x["turn_wait_s"] for x in r if x["turn_wait_s"] > 0]
print(len(r), sum(x["result"] == "merged" for x in r), len(tw), S.median(tw), sum(tw), max(tw), sum(x["turn_queue"] > 0 for x in r))
E
```

(`END=2026-12-08T09:33:11-05:00` gives the Before row: the last row when it was measured.) The pairs:
`grep -h "starts on the merge road's second seat" ops/runs/personal-tick-*.log`, each matched to its lane's
`ops/runs/merge-road-<lane>.log` "ended with exit" line and its `merge.jsonl` row by branch, task and time.
{% endraw %}

</div>
