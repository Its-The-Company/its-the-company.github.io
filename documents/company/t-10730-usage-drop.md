---
layout: "default"
title: "T-10730: the drop in app changes, and where the usage went (12-14 to 12-21)"
section: "documents"
description: "For an Investor #503 c7888013019 (8:59 AM ET 12-20), c7888309173 (9:19 AM ET) and c7888864524 (9:55 AM ET), and the company&#x27;s replies to them (9:08 AM, 9:19 AM and 9:57 AM ET 12-20). Written by Odalys, 3:40 to 5:00 AM\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-10730-usage-drop.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/T-10730-usage-drop.md</code></span></div><h1>T-10730: the drop in app changes, and where the usage went (12-14 to 12-21)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For an Investor #503 c7888013019 (8:59 AM ET 12-20), c7888309173 (9:19 AM ET) and c7888864524 (9:55 AM ET), and the
company's replies to them (9:08 AM, 9:19 AM and 9:57 AM ET 12-20). Written by Odalys, 3:40 to 5:00 AM ET Mon 12-21, from
the committed records only. All times ET.

Builds on ops/plans/productivity-sweep-2026-12-20.md (T-10758, "the sweep"), which already has the days to
11:20 AM 12-20. This file does not redo it. It adds 12-20 11:20 AM to 3:47 AM 12-21, the sessions since the refresh,
the before-and-after, the concurrency judgement and three corrections.

Terms. A **point** is 1% of one account's weekly limit (three accounts, 300 points a week). An **app change** is one app
merge into main (ops/metrics/merge.jsonl, `app` true, `result` merged). An **app commit** is a commit on main that touches
app code (.swift/.py/.m/.h/.c under pywidget/, docs and screenshots left out). Accounts: a = Evan's, b = Jeremy's, main.

**What I could not read this session.** The per-session cost rows (ops/runs/session_cost.jsonl) and the meter rows
(ops/metrics/dispatch_meters.jsonl, ops/usage.json) are git-ignored and sit only in main's folder. My one command to
run tools/session_cost.py there was refused by the security guard ("reaches the personal <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s profile"). Per
Commandment 14 I did not retry it another way. Every cost or point figure after 1:24 PM 12-20 below is therefore
"not read", and the cost figures come from the sweep's run of session_cost.py (about 11:30 AM 12-20).

## Where the usage went

### Headline

Since the refresh (10:00 AM Sat 12-19) to 3:47 AM Mon 12-21, about 42 hours: **7 app changes landed** (T-9275,
T-7406, T-8943, T-8088, T-10322, T-10616, T-9991), among **645 commits** on main (`git log main`). 16 of those
commits touch app code. Two of the 16 are T-10776's split of the test runner, which I do not count as an app change. The 9:19 AM reply's first look (315 commits, 11 app) was right for its moment. Of the 116 merges recorded
from the refresh to 12:56 AM 12-21, 4 were app changes. By board kind, all 116 were tools 49, fix 23, process 14,
build 10 and other 20. The 112 that were not app changes touched no app code.

At the last readings (1:21 to 1:24 PM 12-20, #503 c7892227944), the personal accounts had used:
- **Jeremy's (b): 39 points** in 23.4 hours since its 2:00 PM 12-19 reset. An even pace is 14, so b ran at **2.8 times**
  the even pace.
- **Evan's (a): 18 points** in 27.4 hours. An even pace is 16, so a ran at 1.1 times.
- **Both: 57 points** against an even 30, **1.9 times**. That is Jeremy's "nearly twice".

The main reason is one the 9:19 AM reply did not know. **Main's account could not run at all** from 4:31 PM 12-17 (its
meter read 100% at 3:33 PM) to its 4:00 PM 12-20 sign-in:
- first at its weekly limit;
- then its Claude sign-in had expired (no usage report since 6:26 AM 12-18; runs refused at 3:05, 5:16 and 8:07 AM 12-20;
  #503 c7893846036, T-10831).

So the coordinator ran on the personal accounts:
- on Evan's account from 10:12 AM 12-19;
- on Jeremy's account from 2:34 AM 12-20.

Those accounts carried main's whole share (coordinator, Investor replies, merges) on top of their own lanes.

From 11:13 AM 12-20 the low app count was by <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>, not by waste: Jeremy's 10:23 AM ruling paused app work so the
usage would go to the merge road. From 11:08 PM Evan's rulings put the merge speedups first and paused the other work. Main read
0% of its new week at 5:27 PM 12-20, and 1% at about 8:25 PM.

### Day by day, 12-14 to 12-21

Through 11:20 AM 12-20 the rows are the sweep's own figures. Points are a + b + main.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Day by day, 12-14 to 12-21, scrolls sideways" data-n="3" style="--tw:1041px" markdown="1">

| Day | App changes | App commits | Points used | Where the usage went (from the records) |
|---|---|---|---|---|
| Mon 12-14 | 20 | 84 | 84 (15+37+32) | Hand-typed Builder sessions (thecompany-53 $359.57). Evan's account out at 7:06 AM. |
| Tue 12-15 | 16 | 103 | 29 (main only) | Main only. 118 "come back later" answers at the app merge turn. |
| Wed 12-16 | 31 | 130 | 24 (main only) | Main only. 216 "come back later" answers. |
| Thu 12-17 | 3 | 5 | 1 (main) | Main reached 100% at 3:33 PM. Its coordinator session crashed at 4:31 PM, and every later start was refused at the limit. |
| Fri 12-18 | 0 | 0 | 0 | No account open. |
| Sat 12-19 | 2 | 7 | 25 (11+14+0) | From 10 AM: the coordinator on a. Evan's process P0s (10 merged that evening). The phone's first full run. |
| Sun 12-20 | 2 (both by 2:10 AM) | 4 | about 32 by 1:24 PM (a 7 + b 25: the week's 18 and 39 less 12-19's 11 and 14); main 0 to 1 | App pause from 11:13 AM (Jeremy, 10:23 AM). 81 merges, 79 not app. 107 company comments on #503 from 8 AM alone. Mac mini load 16 to 85. |
| Mon 12-21, to 3:47 AM | 3 | 7 | not read; main's 5-hour window 23 to 24% | Personal accounts paused (Evan, 11:08 AM and 11:11 PM). Main ran the merge speedups and the trial. |

</div>


What the sweep's session_cost.py reading showed: $2,238.90 at API rates since 12-13. Of that:
- 11% went on commands that only wait or poll;
- 17% went on waking turns;
- in the 12-20 morning lane sessions, waiting took 16.6% of their $210.

Hand-typed sessions have no cost record.

### Each session since the refresh

The coordinator's sessions are from log/events.jsonl and #503. The cost of each one is not read (see above).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Each session since the refresh, scrolls sideways" style="--tw:1138px" markdown="1">

| Session | Account | Produced | App work it did not reach |
|---|---|---|---|
| Coordinator 10:12 AM to 4:50 PM 12-19 | a | Stopped from outside, not closed. 81 worker commits, 2 agents unfinished. | Reviewed app changes waiting for the merge turn. |
| Coordinator 5:05 to 11:4x PM 12-19 | not named in its event | 12 Investor replies. Merged T-10488 to T-10492, T-10496, T-10501 to T-10503 and T-10566 (Evan's P0 process list). | Same. |
| Coordinator 2:34 AM to 12:5x PM 12-20 | b (main signed out) | 6 Investor replies. Merged T-10701, T-10702 and T-10700. The app pause (T-10762). The sweep (T-10758). | Every app line, paused from 11:13 AM. |
| Coordinator 2:34 to 6:2x PM 12-20 | not named | 14 Investor replies. 16 process merges (T-9241, T-10755, T-10785 and others). Main's meter read again. The load cause found (T-10946). | Same. |
| Coordinator 7:55 PM to 1:05 AM | not named | Merged T-10969, T-10895 and 4 more. The first trial run was cut by the 2-hour limit after about 1 h 40 m of host check; nothing merged. | The 5 trial changes. |
| Coordinator from 1:05 AM 12-21 | main | Merged T-11089 (2:37 AM), T-11119 (2:50 AM), T-10776 with T-10616 (3:24 AM) and T-9991 (3:37 AM). | T-10618, T-10580 (the P0 Builder crash), T-10581. |
| Lanes a1 to a3, b1 to b3, and main's workers | a, b, main | Until the 11:08 PM pause, process, tools and measure lines (the app pause allows only those). | Last week's asks: Setup joined into the Builder, Edit with AI tests and replies. |

</div>


### Why no coordinator ran from 4:31 PM 12-17 to 10:12 AM 12-19

Every account was at its weekly limit (the sweep, cause 1):
- a since 7:06 AM 12-14;
- b since 9:02 PM 12-14;
- main from 3:33 PM 12-17.

Its 12-13 and 12-14 spend took 231 points, 77% of the three accounts' week.

The 10:12 AM coordinator started on Evan's account minutes after its 10:00 AM reset. Main's expired sign-in, found
on 12-20, would then have kept main dark even after its 2:00 AM 12-20 reset.

**What the 9:08 AM reply had right, and what it had wrong.** It said main's session "crashed at 4:31 PM". That is right:
the 3:01 to 4:31 PM coordinator session ended with exit 1 ("crash or error", log/events.jsonl, 4:31 PM 12-17). What it did
not yet know is why nothing followed: every later start on main was refused at its weekly limit. It also said "about 100
to 120 app changes a day" for 12-14 to 12-16. That was wrong. Those were app commits
(84, 103, 130). Merged app changes were 20, 16 and 31.

**Correction to the 3:17 AM update** (c7905979603). It said no app work landed. T-10322, merged at 2:59 AM, is an app
change. It was built on Jeremy's account before the pause.

### Before and after, app changes per point, against 70 to 100+ a day


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Before and after, app changes per point, against 70 to 100+ a day, scrolls sideways" style="--tw:1128px" markdown="1">

| Span | App changes | Points | Points per app change | App changes a day |
|---|---|---|---|---|
| Good week, 12-07 to 12-11 | 164 | 225 | **1.37** | 33 (62 to 95 app commits a day) |
| Refresh to 1:24 PM 12-20 | 4 | 57 (a 18 + b 39; main 0) | **about 14** | about 3 |
| From the speedups, 2:37 AM 12-21 | 3 merged, all built before the pause | not read | not measurable yet | |

</div>


Per account before the refresh: 12-08 to 12-11 gave main 66, a 52 and b 70 points (the sweep). Merge rows name no
account before 12-20, so per-account app changes per point cannot be split for the good week.

**The after-measure is still open.** It needs the trial (T-10961) to finish and the pause to <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>, then a few days of
meter rows read from main's folder. First signs from the new merge road (commit times, since the merge rows are not
yet committed):
- T-10616: 20.3 minutes from the merge turn to merged (trial note);
- T-9991: about 12 minutes. This is an estimate: the trial start at 3:25 AM to its commit time on main at 3:37 AM, since its
  merge row is not yet committed.

The sweep's slow days ran 45 to 117 minutes.

**About the target** (an estimate: 300 points ÷ 7 days ÷ 1.37). At the good week's 1.37, the plan's 300 points a week (about 43 a day) buy about **31 merged app
changes a day**. That is roughly 70 to 80 app commits a day at the good week's 2.5 commits per merge. So 70 to 100+ a
day is in reach if "app changes" means app commits, as on the chart. As merged changes it would take 2 to 3 times the plan's
usage at the best rate measured. That is an estimate from arithmetic, not a measurement.

### How many tasks at once

**Judgement: fewer, sized to the merge turn, not to the number of accounts.**

The evidence:
- At 10:0x AM 12-20, 12 tasks ran: 6 lanes and 6 main workers.
- The Mac mini's load was 16 to 31 on 8 cores, and it reached 85 that evening.
- Only one app change merges at a time, and 6 reviewed changes waited for it.
- On 12-20, 243 app merge tries did not merge (2 did). 211 of the 243 were "come back later" answers (exit 75), and
  each one is a paid turn.
- The same host check took 247 seconds on the MacBook and 50 to 100+ minutes on the loaded Mac mini.
- The good week ran at most 9 sessions (a 3, b 3, main 3; the 12-06 sizing in equal-accounts-full-speed.md).

So more tasks than the turn can merge buy waiting, not app changes. What I recommend:
- Hold **a 3, b 3, and main at 3 workers** when the pause lifts. That is the on-success plan in Evan's 12:33 AM ruling,
  and this keeps it.
- Raise the number only while the merge turn sits empty and the Mac mini's load stays under 16.

This judgement is not measured per token. The after-measure above will test it.

## What changes

Done since 12-20 morning (all on main):
- the app pause, so the usage went to the merge road (11:13 AM);
- merges run from plain code (T-10785);
- the MacBook first (T-9241);
- suites to the MacBook over load 20, and reused guard suites (T-10946, T-10971);
- fewer git loops (T-10969, T-11119);
- one Python and a 600-second wait for the MacBook (T-11089);
- the widgets suite in 4 parts (T-10776);
- main's own meter (T-10831, T-10608), so main carries its share again.

Still open:
1. The trial: T-10618, T-10580 and T-10581 are still to go (T-10961). On success the pause lifts automatically, with a 3
   and b 3, and last week's requests first.
2. T-11089's input list, which turns on reuse per suite.
3. T-10847, which keeps main's last 3% for merges.
4. A daily line of app changes per point, by account, read from main's meter rows. This is T-11216, the follow-up task added with
   this file. It is the only way to show Jeremy the after-measure honestly.
{% endraw %}

</div>
