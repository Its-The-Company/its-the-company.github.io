---
layout: "default"
title: "Holiday promotion: the most from three accounts until January 3"
section: "documents"
description: "The most progress on the app&#x27;s abilities and planned features while usage counts half, without slowing the Mac mini, in a way that puts everything back by itself on January 3 at 7 PM ET."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/holiday-promo.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 68 · Mon Dec 28</span><span><code>ops/plans/holiday-promo.md</code></span></div><h1>Holiday promotion: the most from three accounts until January 3</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Asked by an Investor, plan mode, #503 c7935330837 (10:10 PM ET 12-21); decided by his answers, c7935533140 (10:19 PM ET).

## Goal

The most progress on the app's abilities and planned features while usage counts half, without slowing the Mac mini, in a
way that puts everything back by itself on January 3 at 7 PM ET.

## What the answers decided

1. **Effort:** Opus 5.6 at Max for hard work (designs, difficult builds, reviews, finding causes), Extra high for the rest.
2. **Free resets:** we tell the Investors when each account's week is nearly used up, by December 24, 9 PM ET at the
   latest; they press it.
3. **Extra agents:** get the next features designed, tested and reviewed ahead, so builds go through with fewer retries.
   His note: also do whatever reduces the bottleneck, by faster merging, by grouping more features into a merge without
   reducing how well it works, or anything else.
4. **Fable 5.2:** stays off (the verdict given him at 10:15 PM ET; no answer changed it).

## Steps

- **T-11698, the switch** (Odalys, first). One file with an end time; all accounts read it. Details below.
- **T-11699, the merge queue** (Odalys, Opus Max). Measure where the 80 tries of 12-21 lost their time, then make the
  largest cut first. Goes with T-11089 (the Python host check) and T-11330 (test slots), both open.
- **T-11700, the work ahead** (Ines, Opus Max). Name the next ten features with no design note or test plan, in board
  order, and hand each to its owner, so extra agents always have work that needs no test slot.
- **T-11701, the resets** (Operator). One card for each account when its week passes 90%, or by December 24, 9 PM ET.

## More each day (an Investor c7935761250, 10:29 PM ET; an Investor c7935894191, 10:35 PM ET 12-21)

**Targets, estimates until T-11699 measures:** 60 app changes merged a day by Wednesday 12-23 and 80 by the weekend (12-21: 37;
best day 44, 12-06), on about 60 points of weekly usage a day for the three accounts together (12-21: 28; a point buys twice the
work until January 3). 60 a day uses what is left by December 24, 9 PM ET.

**Limits, measured 12-21 (ops/metrics/merge.jsonl):** the merge turn was held 18.1 hours, a median of 26 minutes for each run,
and most of its 29 groups held one change; both personal accounts were stopped from about 8 PM; the MacBook runs four test jobs
at once, two of them for unfinished work.

**Added to the plan:**

- T-11699 (Pernille, 12-22): more finished steps in each app merge.
  - **Tried before:** a target of 5 to 8 steps a batch, since November 25; riders (a waiting change goes onto one tree with the
    merge that holds the turn, and both are checked once), since November; and a first build on 12-22 that kept one movable
    record for each batch. Its review proved that it could lose finished steps, so none of it is used.
  - **What is different:** a rider no longer needs a run of its own. On 12-21, 22 of 29 merge groups held one change, and
    beside at least 14 of those a finished, reviewed branch of a personal account waited with no run. Such a step is now put in
    line at its exact commit when its session hands it over, and the next app merge takes it with the others, up to three. It is
    only an offer: no branch or copy is moved, a step that fails its checks is taken out, marked and sent back, and one that no
    merge takes is landed by its own account, as before. The main account's steps are not <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>: they stay in line with their
    own runs, where the next merge already takes them.
  - **How it is judged:** steps landed for each app merge turn, over the two days after it is switched on. Since 12-15 the mean
    is 1.7, and 45 of 66 turns carried one. If the mean is no higher after two days, or one finished step is lost, it goes back.
  - **Why three and not six:** about 30 in 100 of the accounts' changes are red at their first check. Idris's review of 12-22
    estimates that a merge taking six of them is red nine times in ten and lands 0.73 steps a round, against 0.88 when it takes
    three. The limit was six before this, so it goes to three when this is switched on.
  - **The way back:** `"parked": false` and `"max": 6` in ops/merge_group.json. Steps already in line are then landed by their own
    accounts.
  - **Not changed:** the hand-in stays at 100 minutes, because a later one gives 2.2 steps a batch against 2.0 and only 7 of 273
    account sessions of 12-19 to 12-22 ended by it. The app tests are not split further: their median was 15.2 minutes before the
    split and is 17.7 since. Checking the next group while the current one is checked stays on hold.
- T-11089: skip the Python check (median 16 minutes) when a change touches nothing it tests. Every check stays.
- T-11700: the first six batches, two for each account, sharing no files.
- T-11698: main's places 6 to 10, kept full. Two builders side by side in each personal session, tried first on one session.
- Claude Code stays at 2.1.354 until January 3 unless a newer one is needed: a version change stopped both accounts on 12-21.
- Not counted on: a second Mac for tests (#492; real money, the Investors' choice).

## Risks

- Max takes longer for each task and can overthink a simple one: only hard work gets it.
- More agents bring more merges into a queue that is already the limit: extra places take work that needs no test slot.
- The Mac mini's disk is near its line (18 GB free at 10:11 PM ET, no new sessions under 10).
- A reset pressed early wastes what is left of that week; one not pressed by December 25, 2:59 AM ET is lost.

## Left out

A second merge <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>, a third Mac (#492, an open question of its own), more sessions for each personal account than 3 (the
slots are named in Investor-owned lists), and Fable.

## Facts (Wrenna, read 10:10 AM to 10:14 PM ET 12-21)

- **Promotion:** support.claude.com/en/articles/19096155-holiday-2026-usage-promotion. December 21, 2 PM ET to
  January 3, 7 PM ET. Usage counts half toward the 5-hour and weekly limits; Fable too on Max. Not the API, not usage
  credits. Headless sessions are not named there; article 15036540 says they draw from the subscription's limits.
- **Free reset:** pressed by hand in Settings > Usage, one for each account, by December 24, 11:59 PM PT (December 25,
  2:59 AM ET). Clears the 5-hour and weekly usage, Fable's too. The usual weekly reset time does not move.
- **Fable resets:** by hand, one to three for each account, until March 8, 2027. They restore Fable's weekly usage and
  the 5-hour window only.
- **Effort:** Anthropic: start Opus 5.6 at medium and go higher where quality is worth the cost; max suits "hard problems",
  "may show diminishing returns and is prone to overthinking". Artificial Analysis index: max 65, xhigh 62, high 61,
  medium 59 (search excerpts). Third-party blogs put max at about 3 times xhigh's tokens. An agent can be started at
  max by its call; settings files refuse max.
- **Fable 5.2 against Opus 5.6:** no published result has Fable clearly ahead; in Anthropic's launch post Opus leads every
  row. Fable costs twice as much on the API. Verdict told to Jeremy: stay on Opus 5.6.

## What limits us (measured 12-21)

- Usage at 10:10 PM ET: main 22% (week resets Sunday 2 AM ET). At about 8 PM ET: Evan's 38% (Saturday 10 AM ET),
  Jeremy's 52% (Saturday 2 PM ET). Main went from 9% to 22% in the last 21 hours, nearly all before the promotion
  or in its first hours; at half counting that is about 6 to 7 points a day.
- App merges on 12-21: 80 tries, 37 merged. Waiting for the app turn 20.7 hours in all; checks 21.8 hours in all. The
  MacBook runs 4 test jobs at once, 2 of them for work in progress.
- The Mac mini's memory is not the limit (62% free); its disk is near it (18 to 19 GB free; no new sessions under 10).
- In code: main at most 6 sessions (tools/dispatch.py MAIN_MAX), each personal account at most 3 (SLOTS_PER_ACCOUNT, and
  the slots named in the deny lists).

## The switch (T-11698)

One file with a start and an end time, read by the places that choose model and effort, so the old values come back on
January 3 at 7 PM ET with no edit (the pattern of tools/review_trial.py). While it is on:

- Max: lines of kind design, research and plan; reviews (this sets aside the Sonnet trial of tools/review_trial.py, T-9506,
  until its own end); any line whose last Model note says "Opus max", which is how a difficult build or a hunt for a cause
  is marked.
- Extra high: every other Opus line, and the personal accounts' sessions themselves (the --effort in tools/personal_tick.sh).
- Unchanged: lines noted Sonnet or Haiku (record-keeping, the reports).
- Main's places go from 6 to 10; places 7 to 10 take only work that needs no Xcode run. Back to 6 when the switch ends or
  the machine's load or disk is over its line.

**The <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> (12-22).** Investor an Investor, about 7 PM ET: Opus 5.6 on high effort for all sessions instead of max or
xhigh. "cap" in the same file, "high", holds every effort above, on or off; main's 10 places and the reviews on Opus stay.

**Built.** The file is ops/promo_effort.json, its one reader tools/promo_effort.py: `python3 -I tools/promo_effort.py
status` says whether it is on; `off` turns it off early and `on` brings it back (then commit the file by path). `line <ID>
[<ID> ...]` and `kind <tag>` print the model and the effort of one Agent call. Record-keeping stays on Sonnet to the
switch's end; the trial's own end, 12-26, would have put it on Opus. A line counts as one that may run Xcode when its files
hold app code, when it names Xcode, a UI test or the Simulator, when it is a plan step on code, or when it is app work that
names no file: at most six of these are at work on main at once, whatever fills the other places. The site's Home
and tools/capacity_slots.py still take main's places as 6 (the tool shows agents past them as "over").

**Every Agent call names a model and an effort, and this stays after January 3.** Every worker is registered on Sonnet
(ops/agents.json), so a call that names no model runs on Sonnet whatever its effort. Main's session records hold 589 such
worker calls from 11-01 to 12-21, all run on Sonnet: 144 in November, 445 in December (31% of that month's agent calls). The
last 14, on 12-21, asked for Max or Extra high. The personal accounts' records are behind the profile wall and were not
counted. The prompts and the feature packet now name both, and every command that prints one prints both. Words may not be
enough: the coordinator's prompt has asked for a model on build calls since 11-24, and on seven days of December (12-10,
12-11, 12-13 to 12-16, 12-21) 139 of its 311 build calls still left it out. The sure stop is the model guard
(rules/hooks/model-guard.py) refusing a worker's call with no model, which only the Investors can change.

It also touches the Sonnet review trial (T-9506): of main's 184 review agents in its comparison week, 12-12 to 12-19, 73
ran on Sonnet, 58 of them because the call named no model. T-10549 has to split both weeks by the model that ran.

**Tried before?** (an Investor c7936861938; read 12-21 and 12-22 from log/optimizations.md, `python3 tools/experiments.py
list`, main's session records and ops/plans/main-places.md.) Yes, both halves in a smaller form, and neither was shown to
help.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The switch (T-11698), scrolls sideways" style="--tw:797px" markdown="1">

| Change | Earlier try | What came of it |
|---|---|---|
| Higher effort | OPT-037, 10-26 to 10-28: Pernille's work from medium to high | No effect: 0.265 follow-up fixes a task at high (34 tasks), 0.20 at medium (10) |
| Higher effort | OPT-051, 10-28 to 11-03: high effort or more on every call, against a lighter table | No effect: the lighter side finished 38.1 tasks per $100 and the higher side 34.6, inside the noise (p 0.37, 30 and 31 sessions) |
| Higher effort | Opus at Max 18 times and at Extra high 11 times before 12-21, nearly all on 10-23 | Never measured |
| More places on main | Raised four times: 2 to 4 and 4 to 6 (11-25, 11-26), 3 to 4 and 4 to 6 (12-14, 12-15) | The places were not the limit: 1.39 of 3 filled 12-10 to 12-13, 2.82 of 6 after the 12-20 reset. After the last raise the changes waiting at once went from 0-4 to 6-12, and the 12-20 sweep advised 4 while the median app merge takes over 45 minutes |
| More agents at once | OPT-052, 10-26: one LOCK IN evening against two spread days (measured afterwards, not a planned test) | No difference in tasks for each 1% of the week's usage (10.0 against 9.3 and 11.2), about 9.5 times the tasks an hour with about 7 times the agents (6.3 against 0.8 and 0.9) |

</div>


What is different now, and why it goes ahead: Max and Extra high were never measured here; Max goes only to hard work;
usage counts half until January 3, so the added effort costs about half of what it would; places 7 to 10 take no line that
may run Xcode, so they add no Xcode run and no app change to the merge queue, which the last raise made longer; load or
disk over its line puts main back at 6; and all of it ends by itself. One cost stays: the test suites of those lines share
the Mac mini's two heavy slots with the app merges' own checks.

What the earlier tries still warn of: main has not filled 6 places yet, so 10 help only with enough ready work that needs
no Xcode run. At 12:20 AM ET 12-22, 94 of 553 open lines were such work, and main-next, which offers app lines only, names 13
of them. So the notes T-11700 asks for go on the board as [design] lines whose Targets name a file under pywidget/docs/:
those it offers.

**Every change of the sprint against past tries (T-11717, 12-22).**


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The switch (T-11698), scrolls sideways" style="--tw:960px" markdown="1">

| Change | Earlier try | Verdict |
|---|---|---|
| Higher effort, more places (T-11698) | The table above | Goes ahead, measured this time: compare the tasks merged and the usage of 12-22 to 1-03 with 12-14 to 12-21 |
| Large batches (T-11699) | Target 5 to 8 steps since 11-25; 45 of the 66 app turns 12-15 to 12-21 carried one step, mean 1.7 | Changed: letting sessions run longer would have given 2.2 steps a batch in place of 2.0, so it was cut. Built instead: a finished, reviewed step rides with the next merge |
| Stop stuck sessions by progress (T-11707) | On main since 11-18, no failure found | Goes ahead, off until T-11793 is done |
| Any account takes any task (T-11638) | 12-10 and 12-13; both left a feature with one account | Goes ahead without that rule |
| Split the app tests in two (T-7796) | On since 12-11 | Not built again. No gain seen: a green app-test check took a median 14.5 min before (296 merges from 11-28) and 18.2 min after (112 merges). The suite grew in that time, so this does not show the split does harm. It takes two of the MacBook's four places: compare a day without it |
| Check the next group beside the current one | T-7795, 12-08: merging not faster | Held until the MacBook is shown to have room |
| Helpers side by side in one session | 12-13 and 12-14, the costliest days | One session first, usage for each merged change compared |

</div>


Until it lands, main starts hard work with effort "max" by hand.

**After January 3, 7 PM ET (12-28).** Investor an Investor, #699 c8170251617, 8:18 PM ET: "Up to you! Do what will maximize efficiency and
token usage". Decided: each personal account keeps 3 sessions, main keeps 6 places. Checked against the measured use on January 3, and
lowered if an account would run out before its own weekly reset.
{% endraw %}

</div>
