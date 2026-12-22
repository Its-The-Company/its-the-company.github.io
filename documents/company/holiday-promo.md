---
layout: "default"
title: "Holiday promotion: the most from three accounts until January 3"
section: "documents"
description: "The most progress on the app&#x27;s abilities and planned features while usage counts half, without slowing the Mac mini, in a way that puts everything back by itself on January 3 at 7 PM ET."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/holiday-promo.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 61 · Mon Dec 21</span><span><code>ops/plans/holiday-promo.md</code></span></div><h1>Holiday promotion: the most from three accounts until January 3</h1></div>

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

- T-11699: batches of about ten steps for each session, with files reserved when a batch is handed out and a failed step taken
  out while the rest merge. Today's rule (tools/batch_size.py) gives ten; the 100-minute hand-in ends most sessions at two or
  three. The hand-in time rises as far as the 225-minute session limit allows. Go down to five or six if taking out bad steps
  costs more than it saves.
- T-11699: check the next group while the current one is being checked; skip the Python check (median 16 minutes) when a change
  touches nothing it tests (T-11089); split the app tests (median 17 minutes) in two. Every check stays.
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

Until it lands, main starts hard work with effort "max" by hand.
{% endraw %}

</div>
