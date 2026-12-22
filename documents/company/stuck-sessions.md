---
layout: "default"
title: "T-11707: stop a session when it is stuck, not on a clock"
section: "documents"
description: "Work is time less the time the session&#x27;s app tests ran or waited."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/stuck-sessions.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 62 · Tue Dec 22</span><span><code>ops/plans/stuck-sessions.md</code></span></div><h1>T-11707: stop a session when it is stuck, not on a clock</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Asked by an Investor (#503 c7936127745) and an Investor (#503 c7936134922), 12-21. Study and code by Odalys, 12-22.
Status: built and switched off. The 225 minutes stay in force until the one line under "Turning it on" is changed.

## In short

- From December 1 to 21 the 225 minute clock stopped nine sessions of the personal accounts. All nine were working:
  each had a commit or a passing app test at most 45 minutes of work before the cut, and output at most 7 minutes
  before.
- No record shows a stuck session in those three weeks. I went through the 228 that ran 150 minutes or more or were cut.
- So the gain to expect is working sessions that are no longer cut, not stuck ones caught. The check is what makes it
  safe to move the clock from 225 to 480 minutes.
- Every 2 minutes it looks at each session for three signs: no output, the same thing failing again and again, or two
  hours of work with no result. It tells the session first, and stops it only if nothing changes.
- By the records, neither a loop nor two hours without a result would have stopped any of the nine, nor any of the main
  account's 64 sessions since November 1 that ran past 225 minutes. Silence could be checked only at a session's end.

## What happens to a session


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What happens to a session, scrolls sideways" style="--tw:776px" markdown="1">

| Sign | It is told after | It is stopped after |
|---|---|---|
| Silent | 12 minutes without output; 20 when it waits for an agent; 60 when only background commands run, or the command's own time limit plus 15 if that is longer | 15 more minutes without output |
| Going in circles | the same command, or the same tests, failed 5 times in a row for the same agent, which changed nothing in between | it has read the notice, run that command twice more, and 30 minutes went by with no change by anybody |
| No result | 120 minutes of work without a commit, a passing test or a finished agent | it has read the notice, and worked 30 minutes with no change by anybody |

</div>


- **Waiting is not being stuck.** Work time stands still while a command of the session's own runs in the background, and
  while a test run or a merge is open: a test waits for its slot there, a merge for its turn. One exception: the runs of
  an agent going in circles are the loop itself, not a wait.
- **A session waiting for its agent** is busy as long as the agent gets somewhere: the agent's edits, commits and passing
  tests count as the session's. After two hours of work with no result it is told, agent or not, and stopped only if
  nobody changes anything for 30 more minutes. The task's words are milder ("a running agent is busy"); taken to the
  letter, the third sign could never speak in a session that works through agents.
- **Told.** The session and each of its agents read the notice once, at their next tool call, through a hook that was
  registered already (tools/ssd_guard.py). A silent session makes no call, so for it the notice and the 15 minutes are
  all.
- **Stopped.** As after the old clock: its commits go on to land, its unfinished lines go back on the board, and what it
  had not committed is kept on a <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> branch.
- **The far clock.** Whatever the signs miss is stopped at 480 minutes.
- **A broken check stops nothing.** Only one exit code stops a session. A crash, a check that hangs, a missing or an
  unreadable file stops nothing and is said in the account's log. That log never holds a command's text.

## The nine sessions the clock stopped

Work is time less the time the session's app tests ran or waited.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The nine sessions the clock stopped, scrolls sideways" data-n="2" style="--tw:876px" markdown="1">

| Started | Session | Line | Work since a commit or a passing app test | Last output | Commits, passing app runs |
|---|---|---|---|---|---|
| 12-03 6:33 PM | b2 | T-4183 | 12 min | 4 min before | 4, 14 |
| 12-06 4:55 PM | a3 | T-7550 | 14 min | 5 s | 3, 8 |
| 12-07 1:11 AM | a3 | T-7591 | 39 min | 7 min | 1, 6 |
| 12-07 4:32 AM | b3 | T-7541 | 20 min | 3 s | 2, 5 |
| 12-09 10:09 AM | a2 | T-4477 | 21 min | 4 s | 1, 2 |
| 12-09 8:33 PM | a | T-4477 | 45 min | 5 s | 0, 4 |
| 12-10 7:31 AM | a | T-4183 | 9 min | 5 s | 4, 8 |
| 12-10 10:32 AM | a2 | T-8104 | 11 min | 50 s | 4, 4 |
| 12-10 6:32 PM | b3 | T-4193 | 2 min | 4 s | 1, 11 |

</div>


Eight of the nine left 3 to 44 changed files uncommitted. The longest any of them worked without a result was 112 minutes.

## What each sign would have done, December 1 to 21

987 sessions ran 5 minutes or more (median 64); 149 ran 150 or more, 12 ran 220 or more. The 228 studied ended by
themselves (131), by the account's own guard (68), by the clock (9), by the tick (7), by another signal (6), at a usage
limit (4) or by the stream check (3).

- **Silent:** none at its end: the longest any of the 987 had been quiet when it ended was 9 minutes. Quiet spells in the
  middle of a personal session are in no record a worker may read.
- **Going in circles:** none. Of 2,661 app test runs with a verdict 879 were red, and the same tests were red again with
  nothing changed in the app at most twice in a row (7 times).
- **No result:** at most 8 sessions told. A session's edits, Python tests and agents' reports are in no record a worker
  may read, so these are the most it can have been:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What each sign would have done, December 1 to 21, scrolls sideways" data-n="1 2 3 4" style="--tw:264px" markdown="1">

| Limit, minutes of work | Told | Had a result later | Still none 30 minutes later |
|---|---|---|---|
| 60 | 134 | 85 | 33 |
| 90 | 33 | 18 | 8 |
| **120** | **8** | **2** | **5** |
| 150 | 5 | 2 | 1 |
| 180 | 1 | 1 | 0 |

</div>


Five of the 228 ended more than 120 minutes of work after their last known result (T-8100, T-8368, T-8720, and T-8907
twice). None of them has an app test result, so the records can't show whether they were stuck. The notice would have
asked them to commit what they had.

**The main account's 654 sessions since November 1** are the only ones whose output a worker may read. The same code, run
over them as if every 2 minutes, would have told one (an agent's test was red five times in a row; 2 minutes later it had
moved on) and stopped none for a loop or for no result. 64 of them ran past 225 minutes, the longest 22 hours. Silence is
left out: many lines carry no time, so a gap in a replay proves nothing.

**The third sign will seldom speak.** Those sessions nearly always had a command in the background, which holds the work
clock: 1 to 9% of their time counted as work. That is on purpose. With only tests and merges holding it, five of them
would have been stopped while they waited, two for a script of their own and three for a message or a wake-up. How it is
in a personal session is in no record I may read; the switched-off check's lines in the log will show it.

Both results rest on where the replay puts a line that carries no time. The news that a background command is over I put
at the end of the wait it ended. Put at the start of that wait, 4 to 45% of the time counted as work, and two coordinators
waiting for a message would have been stopped. The running check looks every 2 minutes and has no such question.

## Earlier tries, and what is different this time


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Earlier tries, and what is different this time, scrolls sideways" style="--tw:640px" markdown="1">

| Try | What came of it |
|---|---|
| T-0489, 10-27: the 225 minute stop, against a session that never ends | the clock this replaces; T-4912 (11-18) marked it harmful |
| T-0772, 10-30: a detector for repeated failures | not built: the same failure came 3 or more times in a row 0 times in 234 threads |
| T-2607, 11-05: the main account's watch for silence | 8 hung commands stopped, 11-06 to 11-09 |
| T-4909, 11-18: the clock off for the main account | its 4 stops in 14 days had all hit working sessions. The personal accounts' 225 minutes were left as a follow-up, and never done |
| T-5808: a feature session hands in after 100 minutes | only feature sessions read it, 7 of the 273 personal account sessions of December 19 to 22 (T-11699's count); the others have only the clock |

</div>


T-0772's reason still holds: stuck loops are rare here. What is new is the Investors' ask to drop the clock, and that the
session is only warned at first. The check costs no usage: it reads the session's output file, 1.7 seconds of processor
time for the largest on record (49 MB).

The silent sign is the main account's own code and limits (tools/stall_watch.py). Different here:

- A far clock stays. The main account's sessions also end at a context size; the personal ones have no such rule.
- Two signs are new: going in circles, and no result.
- The session is told first. The main account's watch stops without a word.
- A background command may be quiet for its own time limit plus 15 minutes. The main account's watch gives it 60 minutes,
  and its four stops since November 18 (61 to 65 minutes) all hit sessions waiting on timers of their own.

## Files the line does not name

- **tools/ssd_guard.py** (10 lines): only a hook can tell a running session something, and the hooks' own folders are the
  Investors'. This registered hook is the company's own file and runs before every Bash, Monitor, Read, Grep and Glob
  call. It prints a waiting notice on a call it allows; a fault there costs no call.
- **tools/personal_claims.py**: a claim on a board line lives as long as the longest session, 227 minutes. With the far
  clock on, another account could take a line from a session at work after that. The claim now follows the switch; while
  the switch is off, nothing changes.
- New: tools/stuck_notice.py (the note between the check and the hook) and ops/session_clock.json (the switch).

## Does a long session shorten its own context?

Yes, since the Claude Code version that came in on the evening of December 21 (2.1.354). A context that reaches about
365,000 tokens is shortened to about 50,000 and the work goes on: 24 times so far in the main account's three sessions on
that version, each time an agent's context. The agent was quiet for 6 seconds to 1.3 minutes, far below the 12 minutes of
the first sign. A session's own context had not got that far (the largest was 353,536), so for that one it is expected,
not seen. If it holds there too, our rule that ends a main account session at 450,000 tokens will not be reached any more.

With the version before (2.1.307) it never happened: 0 times in the main account's 651 sessions since November 1, whose
contexts grew to 828,300 tokens. The personal accounts got the new version on December 21 at 10:29 PM. None of their 2,787
sessions on record since November shows a shortening, and how large their contexts get is not recorded. None is known to
have ended because its context was full: since November 29, 1,627 ended "completed" and 15 on an error (13 usage limits, 2
failed sign-ins).

To count again: the start hook runs once more after each shortening. In a main account session's output that is a
`SessionStart:compact` line; in a personal account's log it is `system/hook_started` above 1 on the "session: events" line.

## Turning it on

1. Wait until T-11699's carry-over is live on main. Its first build was replaced on 12-22 at 1:14 AM, so its board line
   says when; there is no setting to look for yet.
2. Try the notice once. No live session has shown it yet; the tests end at the hook's output. In a live session, from the
   main folder, run the command below. Its next command should show the words. The same with `[]` for the list takes it
   down. Then look at the lines it left in that session's output: a personal account is stopped by any line whose `type`
   is not on the list in rules/personal_lane.py (KNOWN_EVENTS). Hooks' lines are on it, so I expect none.
3. **The one line: in ops/session_clock.json change `"on": false` to `"on": true`.** In the same commit change one row of
   tests/personal_claims_test.py, "the limit is the session's 225 minutes and 120 s grace": it pins the old figure and
   goes red with the switch on. Eleven other suites that touch claims, the holder or this check were green with it on.

```
python3 -I -c 'import sys; sys.path.insert(0, "tools"); import stuck_notice as s; s.leave(".git/lane-stuck", sys.argv[1], [{"id": "try-1", "text": "Progress check: this is a test."}])' "$CLAUDE_CODE_SESSION_ID"
```

From then on the signs count for every running session, and each session that starts gets the 480 minutes. To go back, set
it to false when no personal session is older than 225 minutes: claims fall back to 227 minutes at once.

## What to watch

- `grep 'session progress:' ops/runs/personal-tick-*.log`. Switched off, the check already runs beside every session and
  says "would tell" and "would stop": read those before turning it on, the silent ones first. Silence is the one sign that
  stops a session which has not read the notice.
- Once on, read every stop by hand. One stop of a session that was working is reason to turn it off.
- Sessions stopped by the clock: nine in the three weeks above. Expected with the far clock: none.

## Left open

- A loop with small changes in between is not caught (T-4184, 12-04: 13 red runs in a row, the app changed each time). Nor
  is a wait in the background for something that never comes. The far clock ends both.
- A red test run in the background whose output goes through `tail` ends as "completed", so it counts as a pass and the
  session goes on longer than it should.
- Four displays still take 225 minutes, or 4 hours, as the longest session, and would drop a longer one:
  tools/site/running.py, tools/site/home_sessions.py, tools/operator_activity.py, tools/personal_meter_copy.py.
- Once on, a claim nobody gave back lasts 482 minutes instead of 227. A stopped account's claims are still swept.
- A session still takes no new line after 165 minutes, as today.

## How it was counted

Starts, ends and reasons: ops/runs/personal-tick-a.log and -b.log. Commits: git's own log of each account's copy. App
tests: ops/metrics/xc_route.jsonl and land_xc.jsonl. The main account's sessions: ops/runs and ops/runs-archive. No
personal account's profile folder was opened.
{% endraw %}

</div>
