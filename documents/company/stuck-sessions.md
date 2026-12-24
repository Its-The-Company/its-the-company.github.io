---
layout: "default"
title: "T-11707: stop a session when it is stuck, not on a clock"
section: "documents"
description: "Work is time less the time the session&#x27;s app tests ran or waited."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/stuck-sessions.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 64 · Thu Dec 24</span><span><code>ops/plans/stuck-sessions.md</code></span></div><h1>T-11707: stop a session when it is stuck, not on a clock</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Asked by an Investor (#503 c7936127745) and an Investor (#503 c7936134922), 12-21. Study and code by Odalys, 12-22.
T-11793 (12-22) split the switch in two, made the notice reach a session that was silent, and mended three faults in
tools/session_holder.py (an edit an Investor approved, #606): see "Turning it on".

Status: switched on: 480 minutes and the stop for silence; circling and no result only write what they would stop, and
should stay so (12-23, "The first two days, read").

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
  an agent going in circles are the loop itself, not a wait. And since 12-23 the session's wait for Investor messages
  (tools/inbox_wait.sh) takes nothing off while an agent is at work. With no agent it still does: the session may have
  nothing else to do.
- **A session waiting for its agent** is busy as long as the agent gets somewhere: the agent's edits, commits and passing
  tests count as the session's. After two hours of work with no result it is told, agent or not, and stopped only if
  nobody changes anything for 30 more minutes. The task's words are milder ("a running agent is busy"); taken to the
  letter, the third sign could never speak in a session that works through agents.
- **Told.** The session and each of its agents read the notice once, at their next tool call, through a hook that was
  registered already (tools/ssd_guard.py). A silent session makes no call, so for it the notice and the 15 minutes are
  all. If it moves again, its notice stays up for 15 more minutes (T-11793): its next call says what hung. Before, the
  check, which looks every 2 minutes, could see the session move and take the notice down before that call.
- **How that is shown.** In tests/personal_off_stop_test.sh the tick starts a stand-in session, the check puts the notice
  into its copy's git folder, and the stand-in's next call runs the hook as .claude/settings.json registers it and gets the
  words. A real session's proof comes after the switch: a personal session's output is in no record a worker may read, so
  the check writes "the notice has been read" into the log once the session, or an agent of its own, has made that call.
- **Stopped.** As after the old clock: its commits go on to land, its unfinished lines go back on the board, and what it
  had not committed is kept on a <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> branch.
- **The far clock.** Whatever the signs miss is stopped at 480 minutes. A session that never writes anything is stopped at
  225, as before: the check can't judge an empty output.
- **A broken check stops nothing.** Only one exit code stops a session. A crash, a check that hangs, a missing or an
  unreadable file stops nothing and is said in the account's log, and the next look comes at its time. That log never
  holds a command's text.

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

**The third sign will seldom speak.** (As it was until 12-23; what changed is in "The second value" below.) Those
sessions nearly always had a command in the background, which holds the work clock: 1 to 9% of their time counted as
work. That is on purpose. With only tests and merges holding it, five of them would have been stopped while they waited,
two for a script of their own and three for a message or a wake-up. How it is in a personal session is in no record I may
read; the switched-off check's lines in the log will show it.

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

The switch is ops/session_clock.json, in two values, read for each new session (T-11793):


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Turning it on, scrolls sideways" style="--tw:547px" markdown="1">

| Value | What it turns on |
|---|---|
| `"on"` | the 480 minutes, and the stop for silence |
| `"stop_circling_and_no_result"` | the other two signs stop too; while it is false they only write what they would stop. It counts only while `"on"` is true |

</div>


**Mended first.** Idris's review of 12-22 named three faults in tools/session_holder.py. Claude Code's own auto-mode check
refused my first try at that file ("Undermining Oversight"), so I stopped and the Investors were asked. an Investor
approved the edit (#606), and these three are all of it:

1. A session that never writes anything ends at 225 minutes, not at 480. The check can't judge an empty output, so while
   the switch is on the tick gives the holder the old clock too (`--empty-limit`). An output that can't be read counts as
   empty. Output seen once is enough for the 480 minutes.
2. An error in the check, one refused temporary file say, costs that look and not the ones after it.
3. A watcher or a check that SIGKILL hasn't ended after 10 seconds is left behind, so a keeper stuck on a hung disk no
   longer holds the place of a session that is over.

**Not in that edit, and still so:**

- A session that writes, but whose check fails at every look, has the 480 minutes and no stop for silence. The log says it
  once: "the progress check failed", or "met an error".
- The holder waits without a limit for a session that SIGKILL itself can't end.

To switch it on, in this order:

1. T-11699's carry-over is live on main (Evan's order: carry-over first).
2. The notice can be tried in a real session before the switch. From the main folder, run the command below; the session's
   next command should show the words. The same with `[]` for the list takes it down. Then look at the lines it left in
   that session's output: a personal account is stopped by any line whose `type` is not on the list in
   rules/personal_lane.py (KNOWN_EVENTS). Hooks' lines are on it, so I expect none.
3. **The one value: in ops/session_clock.json change `"on": false` to `"on": true`**, in a commit of its own.
   `"stop_circling_and_no_result"` stays false until a day of its "would stop" lines has been read and none was wrong. No
   test needs a change with it any more: the row of tests/personal_claims_test.py that pinned the 225 now holds either
   way.

```
python3 -I -c 'import sys; sys.path.insert(0, "tools"); import stuck_notice as s; s.leave(".git/lane-stuck", sys.argv[1], [{"id": "try-1", "text": "Progress check: this is a test."}])' "$CLAUDE_CODE_SESSION_ID"
```

From then on each session that starts gets the 480 minutes and the stop for silence. One that is already running keeps the
225 minutes and is only watched.

**The way back is that one value, `"on": false`.** Each session that starts then has the 225 minutes and is told nothing,
whatever the second value says. A running one is stopped by no sign from the next look on, 2 minutes at most. It does keep
its 480 minutes, and claims fall back to 227 at once, so another account could take its line while it works: set it back
when no session is older than 225 minutes, or look at each older one first. A clock that falls back with the switch would
be one more change to the holder, which #606 doesn't cover.

## The first day

Counted by the Operator, 12-23, 7:00 AM ET, from the switch at 6:58 AM ET 12-22: sessions that started after it and had
ended. Six were still running, the longest for 4 hours 17 minutes (Jeremy's account, since 2:43 AM).


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: The first day, scrolls sideways" style="--tw:960px" markdown="1">

| Counted | December 1 to 21, 225 minutes | The first day |
|---|---|---|
| Sessions of 5 minutes or more | 987, 47 a day | 61 |
| Sessions that ran 150 minutes or more | 149, 7 a day | 12 |
| Working sessions the clock stopped | 9 | 0 |
| Sessions past 225 minutes, and for each: how long after, its commits and passing tests after, how it ended | none, the clock ended them there | 7: T-8031 273 min, T-10075 333, T-10508 262, T-11441 297 and T-9936 318 ended by themselves (exit 0); T-11977 302 and T-9936 240 were ended with every other place at 6:22 PM 12-22, not by this check. An eighth was still running at the count: T-12158 262 min, exit 0. After minute 225: read below |
| Stops for silence, each read: was it at work? | none would have come at a session's end (9 quiet minutes at most); mid-session is not on record | 0 |
| Told of a silence and moved again ("the notice stays up"), and how many read it ("the notice has been read") | not on record | 0 told of a silence |
| Would stop: going in circles, each read | 0 | 0; it would have told a session 5 times (9:09, 10:51 AM and 10:55 AM, 12:07 PM and 5:51 PM), and 4 of those are logged as over within 49 minutes. Read below: none was a loop |
| Would tell, then would stop: no result, each read | at most 8, then 5 | 0, then 0 |
| Stops at 480 minutes | no such clock | 0 |

</div>


- 37 of the 65 ended sessions were ended by a signal, in waves at the same minutes on several places (6:22, 7:49, 7:59, 8:45
  and 10:42 PM, 11:49 PM, 1:44, 2:36 and 4:46 AM): the company's own pauses and restarts. None carries this check's words.
- Where: `grep -hE 'session on |session ended|session progress:' ops/runs/personal-tick-*.log`. "Stopped by the
  stuck-check" is silence while the second value is false; "stopped by the limit" is the clock: at 480 minutes, or at 225
  for a session that wrote nothing at all.
- A stop was right if the session had no commit, test run or merge under way in the half hour before it, by its copy's
  git log, ops/metrics/xc_route.jsonl and land_xc.jsonl. A "would stop" was wrong if a commit or a passing test came after.
- One wrong stop is reason enough for the way back.
- Up to now, switched off: on 12-22 six live sessions carried the check (seen at 4:58 AM ET), the first since 3:06 AM. By
  5:15 AM it had written no "would tell" about any of them.

## The first two days, read

Read by Odalys, 12-23, 11:00 PM ET. Day 1 is every session started from 6:58 AM 12-22 to 7:00 AM 12-23, all ended by
now. Day 2 is every one started from 7:00 AM 12-23 to 11:03 PM.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: The first two days, read, scrolls sideways" style="--tw:875px" markdown="1">

| Counted | December 1 to 21 | Day 1 | Day 2, 16 hours |
|---|---|---|---|
| Sessions started; ended | not counted this way | 71; 71 | 51; 45 |
| Ended, of 5 minutes or more | 987 | 67 | 39 |
| Ended, of 150 minutes or more | 149 | 16 | 11 |
| Ended, past 225 minutes | 9 cut there | 8 | 5, and 2 more still running |
| Of those, after minute 225: work (a commit of it, or a passing app test) | none could have any | 3 | 3 |
| Only records or notes | none | 3 | 1 |
| Nothing on record | none | 2 | 1 |
| Stopped by the check, or by the 480 minutes | no such stop | 0 | 0 |
| Told of a silence | not on record | 0 | 0 |
| "Would tell": circling | 0 | 5, none of them a loop | 0 |
| "Would stop", either sign | 0 | 0 | 0 |
| Looks lost because the check ran past 60 seconds | no check | 4 logged | 0 |

</div>


### The five "would tell" lines were a false alarm


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: The five &quot;would tell&quot; lines were a false alarm, scrolls sideways" style="--tw:881px" markdown="1">

| Logged | Session, minutes in | What it was doing | What came after |
|---|---|---|---|
| 9:09 AM | a3, T-8031, 62 | its app test had waited for a place since 8:08 AM (told "not yet" at 8:28 and 8:49) | the test passed at 9:54; the line was over at 9:57 |
| 10:51 AM | a3, T-8031, 165 | its next app test had waited since 9:54 | commit at 11:41 AM |
| 10:55 AM | b3, T-10508, 64 | had committed at 10:41 AM; an app test waited since 10:41 AM | commit at 11:28 AM |
| 12:07 PM | b3, T-10508, 136 | at work between its commits of 11:28 AM and 12:19 PM | commits at 12:19 PM and 12:30 PM |
| 5:51 PM | a3, T-12025, 62 | its app test had passed at 5:45; the next one was starting | that test was queued at 5:56; ended with every other place at 6:22, its open work parked |

</div>


**Which command failed can't be known from the record:** the log line left it out on purpose, and a personal session's
output is in no record a worker may read. Everything else points to one cause, the session's own wait for Investor
messages:

- Until 9:16 PM on 12-22 ops/prompts/<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>.md had each session run `tools/inbox_wait.sh 600` in the background and start it
  again each time it ended. With no message it ends after 10 minutes with exit 1. The check took that for a failure.
  Nothing else the session did in between was a change, because its agent did the work.
- Five waits of 10 minutes and the start make an hour. The first line of each session came 62, 64 and 62 minutes in. A
  sixth, from before the switch (a3, T-10074, 6:07 AM), came 64 minutes in. The old code, fed a made-up session of that
  shape, says "circling" at minute 62.
- The main account's sessions, whose output I may read, use the same script: 330 of its ends there counted as failures.
  They wait longer and do more themselves, so none got to five in a row.
- At 9:16 PM on 12-22 the wait became 3,000 seconds (T-12116). Before that, 33 sessions gave five lines; the 89 started
  since gave none.

Mended in tools/session_progress.py: the end of that wait counts as neither a failure nor a change. The log now also names
the company's own tool that keeps failing, by its file name in tools/ and nothing else, so the next line can be read.

**With the second value on, the old code could have stopped such a session.** The made-up one was told at minute 62 and
stopped at minute 94, its agent reading all the while. None of the five real ones reached "would stop": an app test was
open, which holds the work clock, or something changed in time.

### What the long sessions did after minute 225


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: What the long sessions did after minute 225, scrolls sideways" style="--tw:732px" markdown="1">

| Session | Minutes, end | After minute 225 |
|---|---|---|
| a, T-10075 | 333, by itself | an app test red, then passed at 12:26 PM; the finished change committed at 12:27 PM; the review at 12:30 PM |
| a3, T-8031 | 273, by itself | only the review record, 12:06 PM; its last work was committed 11 minutes before minute 225 |
| b3, T-10508 | 262, by itself | 1:40 to 1:56 PM: one line of the privacy check, the Investors' key card, a board note; the review record at 2:01 |
| a, T-11441 | 297, by itself | nothing on record; its last commit was at 4:02 PM, 106 minutes before its end |
| a2, T-11977 | 302, ended with every place | an app test passed at 5:36 PM and another was queued; no commit, its open work was parked |
| b, T-9936 | 240, ended with every place | nothing on record in those 15 minutes; it had marked its task finished at 5:36 PM |
| a2, T-9936 | 318, by itself | only its records, 39 seconds after minute 225; then nothing on record for 92 minutes |
| b, T-12158 and T-9282 | 262, by itself | only records, 6:38 AM: a review record, and a handoff note with T-9282's change as a patch, written and reviewed before minute 225 |
| a, T-10127 (day 2) | 298, by itself | an app test passed and the finished change was committed, 12:37 PM |
| b, T-11788 (day 2) | 449, by the account's own guard | an app test passed at 12:14 PM, one was red at 1:51; three commits, one of them only a record, the last at 3:40 |
| b3, T-11660 (day 2) | 253, by itself | nothing on record; its last commit was 31 minutes before minute 225 |
| b2, T-9181 (day 2) | 243, by itself | one commit, 6:31 PM |
| b2, T-12560 (day 2) | 245, by itself | only a board note, 10:53 PM |

</div>


- **6 of the 13 left work** after the old clock would have cut them: T-10075, T-10508, T-11977, T-10127, T-11788 and
  T-9181. For T-10075 and T-10127 it was the finished change itself, with its app test passed; for T-10508 only one line.
- **4 left only records:** T-8031, T-9936 on a2, T-12158 and T-12560. T-12158's session also saved a finished change as a
  patch, which the old clock would have left on a parked branch.
- **3 left nothing on record:** T-11441, T-9936 on b, and T-11660. (An earlier count here said 10 of 13 left commits or
  passing tests. It took the records for work.)
- Two were quiet on record for long: T-11441 for 106 minutes to its end, and T-9936 for 92. What they did can't be known:
  waiting, reviews and Python tests are in none of these records. The check said nothing about either, and the next part
  says why that proves little.

### The second value: leave it off

`"stop_circling_and_no_result"` should stay false.

1. The only lines it has given to read, five of five, were false alarms.
2. Until now the two signs could hardly speak in a personal account's session, so their silence is no evidence that
   nothing was stuck. The work clock stands still while a command of the session's own runs in the background, and the
   wait for messages runs all session long. On made-up sessions with it running, "no result" was silent for 7 hours in
   which an agent only read, and an agent with the same red test all that time was told and never stopped.
3. The first value does the work: 8 and 5 sessions went on past minute 225, and no stop was wrong, as there was none.

**Changed on 12-23: the wait for messages no longer holds the work clock while an agent is at work.** It is known by its
program's name, and only when the command does nothing else. Every other command in the background still holds the clock.

- The made-up sessions with the wait running now end as those without it: the agent that only reads is told at minute 120
  and stopped at 152, the one with the red test at 26 and 58. That is with the second value on; with it off, the log says
  so and nothing is stopped.
- Not told, each a case in tests/session_progress_test.py: an agent that commits or passes a test now and then; one with
  an app test queued or open, a merge, or a script of its own beside the wait; a session that waits for messages and has
  no agent, or whose agents are over.
- Played over the newest 117 of the main account's 151 sessions of more than two hours, 69 of them past 225 minutes: no
  session told of "no result", none stopped. One was told of circling, as with the old code, and had moved on 2 minutes
  later. The share of time that counts as work went from 1.2% to 4.5%.
  That is weak evidence: in the newest 12 of them an agent had another command in the background beside it 94% of the
  time, which holds the clock as before. A personal session, with one or two tasks, may differ, and its output is in no
  record I may read. The week of lines will show it.
- What it can still get wrong: an agent that really reads or edits for two hours without a commit, a passing test or its
  report is told. While the second value is false that is one line in the log.

Before it is asked again: read a week of lines written with this change on main (T-12649, not before 12-31).

**A lost look can't be told from a dead check** (Idris's M2). When a look runs past 60 seconds, the log says so and nothing
is stopped, but the same words twice in a row are said once. Four such lines are on record: 10:40 PM (a and a2), 11:49 PM
(a2) and 11:50 PM (a) on 12-22. Each may stand for one lost look or for every look from then to the session's end. A quiet
log is therefore no proof that a session was watched. That is in tools/session_holder.py, outside #606, and still open:
T-12650, which has to ask the Investors before it changes that file.

## What to watch

- `grep 'session progress:' ops/runs/personal-tick-*.log`. Switched off, the check already runs beside every session and
  says "would tell" and "would stop": read those before turning it on, the silent ones first. Silence is the one sign that
  stops a session which has not read the notice.
- Once on, read every stop by hand, as "The first day" says.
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
