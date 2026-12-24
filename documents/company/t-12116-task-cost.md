---
layout: "default"
title: "T-12116: what one finished app task costs, and what to change"
section: "documents"
description: "All dollars are API prices, as tools/session_cost.py uses. They are not what the plan bills."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-12116-task-cost.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/T-12116-task-cost.md</code></span></div><h1>T-12116: what one finished app task costs, and what to change</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Odalys, 12-22, read between 8:43 and about 9 PM ET. The research, as it was handed in, for an Investor #503 c7975164207. What was built from it that night is under "Built on 12-22" at the end; the reading below was brought up to date with it.

## The answer

- A finished app task cost **$18 of worker time on average, $10 in the middle case** (74 tasks, main's records). Coordination adds about $4.
- With everything counted (other work, unfinished work, coordination), the company used about **$109 for each app task merged** since Sunday 2 AM ET 12-20. On the meters that is 3.4 points a task.
- **The largest single part is waiting: 42% of a task's worker cost.** The tests themselves cost no usage. A worker's stored context is dropped after 5 minutes without a call. Our workers wait in steps of about 10 minutes, so each wait makes the next turn pay for the whole context again, at 25 times the price of reading it from the store.
- Almost all of that is waiting for the worker's own test runs, not for merges. So tonight's merge changes don't remove it.
- The best change is small: **wait in steps of 4 minutes.** On the same records it would have saved 20 to 35% of a finished task's worker cost if always followed. I expect 15 to 28%.

All dollars are API prices, as tools/session_cost.py uses. They are not what the plan bills.

## What was read, and how sure it is

**Measured**
- `session_cost.py summary --since 2026-12-13 --by account`: 328 sessions, $7,641. Main $4,712, b $1,108, a $1,057, account not named $764.
- Main's 31 coordinator session records, message by message: 941 worker runs and 31 main threads, $5,422. Tokens stored and tokens read back are exact for each message.
- App merges in ops/metrics/merge.jsonl: 148 merges since 12-13, naming 123 different tasks. Since Sunday 2 AM ET: 51 tasks.
- The accounts' meters in dispatch_meters.jsonl.

**Estimated**
- Written text (21% of cost) and input that no message shows (8%) are exact for each session only. I shared them among its messages, by length and by number of tool calls.
- What each cached token was (rules, code, test output, own writing) follows from the size of each result.
- Every saving below. They replay the same records with one thing changed.

**How runs were matched to tasks.** By the task ID in the worker call's description, or else the first ID in its packet. A run naming several merged tasks is split evenly. 74 of the 123 merged tasks have a run in main's records. The other 49 were built on the personal accounts.

**What is missing**
- The personal accounts' records name no task and give only cost by command, so they are not in the task split. They started on 12-19; before that those accounts have no cost record at all.
- Sessions typed by hand have no cost record.
- ops/metrics/merge.jsonl names only the lead task of some merges. 19 finished build steps went in under another task's name; they are shown apart below.

**Do dollars follow the meter?** Roughly, yes. One point was $22 to $27 before the holiday offer began (2 PM ET 12-21) and $37 to $40 after it, when usage counts half. That held on main and on the two personal accounts together (with the unnamed sessions counted as theirs). How the plan weighs stored context is not published, so percentages here are of dollars.

## Where a finished task's cost goes

74 merged app tasks, $1,350 of worker time, 12-13 to 12-22. Each dollar is in one row.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Where a finished task&#x27;s cost goes, scrolls sideways" style="--tw:631px" markdown="1">

| Part | Share | Before 2 PM 12-21 | After |
|---|---|---|---|
| Waiting: context paid for again after a wait | 36.6% | 41.1% | 23.8% |
| Waiting: the waiting turns themselves | 5.0% | 6.0% | 2.0% |
| Building | 16.7% | 21.6% | 2.4% |
| Fixing what a review found | 10.2% | 4.6% | 26.4% |
| Reading code, rules and diffs | 9.8% | 8.4% | 13.7% |
| Review rounds | 8.6% | 4.1% | 21.8% |
| Session start (prompt, rules, tools) | 7.8% | 8.0% | 7.3% |
| Fixing after a red merge | 2.9% | 3.8% | 0.2% |
| Test output read by the model | 1.7% | 1.8% | 1.3% |
| Merging and asking again | 0.7% | 0.5% | 1.3% |

</div>


- "After" is $345 of the $1,350, mostly late work on a few tasks at max or extra high effort. So its building share is low.
- By whole runs, waits and reading included: first build 48%, fixing after a review 28%, reviews 15%, fixing after a red 9%.
- 41 of the 74 tasks had two or more review calls. The average is about two.
- Coordination is on top: $1,023 of main's $5,422 (19%). Turns that wake or wait are 24% of it; turns after a merge command are 7%.
- **Asking again for the merge turn** was refused 658 times since 12-13, but it is now cheap: 84 of those are from 12-21 and 12-22, and since T-10785 plain code runs the merges.

**What the workers waited for** (the $495 of context paid again): their own Xcode runs 69%, Python and other suites 29%, merges 1%.

**The two ways to wait, measured before 12-21 2 PM on these tasks:** a waiting turn that kept its context cost $0.03. A turn that had lost it cost $0.40 more. At the larger contexts since, the figures are $0.09 and $1.24.

## Where all of main's usage went


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Where all of main&#x27;s usage went, scrolls sideways" style="--tw:817px" markdown="1">

| | 12-13 to 12-18 | 12-20 to 2 PM 12-21 | Since 2 PM 12-21 | All |
|---|---|---|---|---|
| Recorded | $1,768 (*) | $991 (*) | $2,451 | $5,422 |
| App tasks merged under their own name | 44% | 23% | 14% | 25% |
| App steps merged under another task's name | 15% | 2% | 5% | 7% |
| App design, plans and research, finished | 2% | 1% | 14% | 7% |
| App work still open on 12-22 | 6% | 6% | 22% | 13% |
| App work closed without a result | 1% | 4% | 0% | 1% |
| Tools, process, site and other | 5% | 35% | 36% | 27% |
| Coordination | 27% | 30% | 8% | 19% |

</div>


(*) The dated columns leave out the two coordinator sessions of 12-19. "All" has them.

- **Work that never merged** is 13% still open and 1% closed. Much of the open part may still merge, so 14% is the most it can be.
- Since 12-20, more than a third of main's usage went to work that is not the app. Much of it answers the Investors' own asks (T-11638, T-11698, T-11699).

## The changes, best first

Savings are percent of a finished task's worker cost. Numbers 2 to 4 are counted after number 1, so they can be added. Effort at high, merging after a quick check (T-12106) and files free at review (T-12115) are not counted.

### 1. Wait in steps of 4 minutes

- **What:** a small tool, `tools/wait_for.sh <log or job>`, that returns when the run ends or after 4 minutes with one line. Workers call it again until the run ends. If the wait will pass about 1 hour 45 minutes, the worker commits and ends instead. The prompts today say the opposite: "its end wakes you (no sleep or poll)".
- **Saving:** 35% on the tasks before 2 PM 12-21 and 20% after it, if always followed. I expect 15 to 28%, taking four waits in five. On all main's workers it is 23% if always followed.
- **Basis:** the 2,103 waits of 4.5 minutes or more that lost their context in main's records, each replayed with short waits, the extra turns paid for. The personal accounts show the same habit: 22% of their worker cost is charged to wait commands and wake-ups, against 25% on main.
- **Faults:** none expected. No test, review or check changes.
- **Speed:** a finished run is noticed within 4 minutes, not up to 10.
- **Files:** tools/wait_for.sh and its test (new), ops/prompts/coordinator.md, ops/prompts/<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>.md, ops/prompts/work.md, and the packet text in tools/feature_session.py.
- **Size:** small.
- **Investor's word:** not needed.
- **Tried before:** none found by tools/tried_before.py. It matches words, so that is no proof.
- **If workers don't follow it:** Claude Code can keep a worker's context for an hour with one setting (`CLAUDE_CODE_SUBAGENT_PROMPT_CACHE_TTL=1h`). Every store then costs 60% more. It would have saved 31% before 2 PM 12-21 but only 11% after, and 1% on main's other work since. Use one or the other, not both.

### 2. Keep a worker's context under 200,000 tokens

- **What:** a worker's context is summed up only at about 367,000 tokens, and since the switch to Opus 5.6 many pass 200,000. Set `CLAUDE_CODE_AUTO_COMPACT_WINDOW=200000` where sessions start.
- **Saving:** 4 to 6%. Estimated, taking 45,000 tokens to start again after each summary.
- **Faults:** a small risk. A summary can lose a detail. Before 2 PM 12-21 the runs on these tasks passed 200,000 only 38 times, so most already worked under it.
- **Speed:** about the same.
- **Files:** tools/supervisor.sh, tools/personal_tick.sh.
- **Size:** small. First check on one worker that the setting reaches workers; the manual does not say so for this one.
- **Investor's word:** not needed.

### 3. Start workers without add-ons they don't use

- **What:** main's sessions load 11 plugins, 37 skills and the Claude Docs connector. In 941 worker runs, workers called a skill 8 times and a plugin's reviewer twice, and never used the connector.
- **Saving:** about 3%. On the same Claude Code version, workers started at 26,300 tokens with main's add-ons and 18,400 without: measured. On today's version they start at about 34,900. I took 14,000 as avoidable there, which is a guess until tried.
- **Faults:** none expected. **Speed:** slightly faster starts.
- **Files:** the connector is one line in tools/supervisor.sh (`ENABLE_CLAUDEAI_MCP_SERVERS=false`). The plugins are in the Claude Code settings.
- **Size:** small.
- **Investor's word:** yes for the plugins, since the Investors own those settings. No for the connector.

### 4. Fewer Xcode runs for each task

- **What:** all named tests of a step in one run, and no second run when no file changed. Once T-12106 runs the full tests on main all the time, workers stop running the whole unit target before hand-in.
- **Saving:** 2 to 4%, a rough estimate. After number 1 a wait is cheap, so the gain here is mostly time.
- **Basis:** workers started about 14 Xcode runs a task (middle case 10), counted from their commands, retries for a full slot included. I did not measure how many were repeats.
- **Faults:** the last part moves some reds from before the merge to after it. Do it only once T-12106 takes back a bad change by itself.
- **Speed:** the best of the six after number 1. It frees test places and load on the Mac mini.
- **Files:** ops/prompts/coordinator.md, ops/prompts/lane.md, tools/feature_session.py, tools/xc_run.sh.
- **Size:** medium. Count the repeats first.
- **Investor's word:** not for the first two parts. Tell them before the last.

### 5. A limit on work that is not the app

- **What:** a set share of places for tools and process work, for example one place in six, with app tasks filling the rest.
- **Saving:** none on a task's own cost. It lowers the $109. If the share fell from 36% to 15% and the usage went to app work at the same cost, each app task would cost about a quarter less, all counted.
- **Faults:** none directly. Slower repair of the company's own tools.
- **Speed:** more app tasks, if merges keep up.
- **Files:** tools/dispatch.py, tools/kind_first.py.
- **Size:** medium.
- **Investor's word:** yes. Their <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> of 12-22 put merge speed ahead of other process work, and much of this work is their own asks.

### 6. Record cost by task on every account

- **What:** each cost row names its task and counts the waits that lost their context. The personal accounts' rows get the same two fields from their own plain-code step.
- **Saving:** none. Without it, 49 of 123 merged tasks have no cost and the changes above can't be proved on two of three accounts.
- **Faults and speed:** no effect.
- **Files:** tools/session_cost.py and its test. tools/personal_tick.sh if the row needs the lane's task passed in.
- **Size:** small. Build it with number 1.
- **Investor's word:** not needed. T-11216 can use it.

## Before and after

**The baseline, fixed.** Main's coordinator session records, 12-13 to 8:45 PM ET 12-22.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Before and after, scrolls sideways" style="--tw:770px" markdown="1">

| Number | All | Before 2 PM 12-21 | After |
|---|---|---|---|
| Worker cost of a merged app task, mean | $18.24 (74) | $13.60 (64) | $47.98 (10) |
| The same, middle case | $10.16 | $8.32 | $28.50 |
| Share paid again after waits, merged app tasks | 36.6% | 41.1% | 23.8% |
| Share paid again after waits, main's other workers | 22.8% | 36.0% | 14.9% |
| Waits that lost their context, all workers | 2,103 | 1,776 | 327 |
| Tokens a worker starts with, middle case | | 26,300 (18,400 without add-ons) | about 34,900 |

</div>


In the first two rows a task counts by when it merged. In the others, work counts by when its session began.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Before and after, scrolls sideways" style="--tw:561px" markdown="1">

| Number, since Sunday 2 AM ET 12-20 | |
|---|---|
| App tasks merged | 51 |
| Recorded cost, all accounts | $5,562 |
| Cost for each merged app task, all counted | $109 |
| Points used | main 79, b 53, a 42: 174 |
| Points for each merged app task | 3.4 |
| The same with holiday usage counted in full | about 5.4 |
| Good week, 12-07 to 12-11 (T-10730) | 1.37 points for each app change |

</div>


**How to read each change**
1. **Waits:** the share paid again after waits. It moves little with effort or task size, so it is the fair test. Goal: under 10% of worker cost within two days of the change. If it is still over 20%, switch to the one-hour setting.
2. **Context limit:** the largest context of each run, and red merges after a passed review for the week before and after. If reds rise, go back.
3. **Add-ons:** the tokens of each worker's first message.
4. **Xcode runs:** runs a task, and faults found on main after a merge.
5. **Share for the app:** the table "Where all of main's usage went", each week.

Effort fell to high at 7:35 PM ET 12-22 and the merge changes go in tonight. So dollars a task will fall without any of this. Judge number 1 by its share, not by dollars. The share may rise first, since less thinking makes waits a larger part.

**To read it again:** `python3 tools/session_cost.py summary --by task --merged-app --since 2026-12-24` in the main folder (add `--until` for a closed stretch; leave out `--merged-app` for all workers). It prints the share paid again for each account and for the costliest tasks.
- For the baseline's own days it reads **35.1%**, not 36.6%: 74 tasks, $492 paid again of $1,400. The dollars paid again are the same within 1%; its total is 4% higher, since it shares a session's cost among messages by their own usage only. Compare it with 35.1%.
- All of main's workers for those days: 26.5% (the research's way: 27.1%).
- Personal accounts: their rows hold this only from the day the change lands. They have no "before" but the 22% of worker cost charged to wait commands and wake-ups, which is another measure.
- Each worker's first and largest context are in the same rows ("runs": "start", "max"), for changes 2 and 3.

## Looked at, and would not do

- **Fewer or lighter reviews.** Reviews are 15% of a task by whole runs and find real faults. Sonnet for reviews already has a trial (T-10549, due 12-26); wait for it.
- **Calling the same reviewer back for the second look.** Its context has been dropped by then, so it costs about what a new reviewer does. A later review already costs half a first one ($0.38 against $0.76, middle case).
- **Cutting test output.** It is under 2% of a task. An earlier limit on command output was stopped on 12-20: it led to 12.6% more tool calls.
- **Fewer safety checks.** The input no message shows is 8% of cost, about 1,500 tokens for each tool call. It is probably the automatic safety check, which I could not prove. Not worth weakening.
- **Shorter rules for workers.** The whole session start is 8%, and number 3 takes the part nobody uses.
- **A daily limit on usage.** The Investors said no (12-14 and 12-20).
- **More places.** Left to the Investors, as Evan's 8:37 PM ruling says.
- **Faster merges to save usage.** Merging is under 1% of a task's cost. T-12106 is right for speed, but won't lower usage much.

## Built on 12-22

- **1, waits.** tools/wait_for.sh and one waiting rule in the coordinator's, the work session's and the lanes' prompts and in the feature packet. Only workers need it: Claude Code keeps a session's own thread for an hour and its subagents for 5 minutes (code.claude.com/docs/en/prompt-caching; today's coordinator record shows the same).
- **2, context limit.** `CLAUDE_CODE_AUTO_COMPACT_WINDOW=200000` where main's sessions, a lane's work session and a main worker start. It reaches workers: the subagents page says a subagent uses the lowest of its own setting, the model's window "and the window the variable sets". It also holds for the coordinator's own thread, which now sums itself up near 200,000 tokens, not 400,000.
- **3, the connector.** Off for main's coordinator, work and inbox sessions while reports run in sessions of their own (ops/report_run.json). Correction to number 3 above: workers never used it, but the report sessions do, 23 times in the four reports of 12-21 and 12-22, for the report's document. They keep it. The lanes never had it.
- **6, cost by task.** "runs" in each row of tools/session_cost.py, and `summary --by task`.
- Not built: 4 and 5, and the plugins (the Investors' settings).
{% endraw %}

</div>
