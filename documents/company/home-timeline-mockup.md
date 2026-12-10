---
layout: "default"
title: "Home: the session timeline (T-5892 mock-up)"
section: "documents"
description: "A timeline with one row per session. Each row shows what that session was working on at each point in the past, with now at the right edge. The rows sit under three account headings, as the three-session system runs\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/home-timeline-mockup.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/home-timeline-mockup.md</code></span></div><h1>Home: the session timeline (T-5892 mock-up)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-10, for board line T-5892, part of T-5919. Asked by Evan (an Investor, #325 c7182877444, 11:45 PM ET
11-25): "It would be helpful if such a timeline was included on the new Home screen (add this to the Home redesign
task)". This is a mock-up for the Investors on #325. Nothing is built, and no site file changes.

## What it is

A timeline with one row per session. Each row shows what that session was working on at each point in the past, with
now at the right edge. The rows sit under three account headings, as the three-session system runs today
(ops/areas.json; `python3 tools/areas.py sessions` reads 3 for the Main account, 3 for Evan's account and 3 for
Jeremy's account):

- **Main account**: the kept-running coordinator, and its feature sessions (up to 6).
- **Evan's account**: sessions 1 to 3.
- **Jeremy's account**: sessions 1 to 3.

Each stretch on a row is one piece of work: a feature or a board line, by its task number. Tap or hover a stretch to
read its name, its times and how it ended. Apart from the headings and the legend, the timeline has no words.

The starting point is Mockup B of the This Session flowchart (ops/plans/T-4010-flowchart.md, "One track per task").
B drew one vertical track per task through the stage rows. Here the track belongs to a session rather than a task,
and time runs left to right instead of the stages running down. A session's stages become the colours along its track.
B's marks stay: a dotted line for work not yet taken up, a filled dot where work reached main.

## The mock-up

**All rows are real.** Every stretch and mark below was drawn from the company's own records in the main checkout for
12-10, 6:00 to 10:00 AM ET (desktop) and 7:00 to 10:00 AM ET (phone): ops/metrics/handout.jsonl, ops/metrics/flow.jsonl
and ops/metrics/merge.jsonl and ops/metrics/land_xc.jsonl. The only exception is the Main account's "Feature sessions" row:
it reads "not recorded yet" because no record holds it (Data, gap 1). A throwaway script drew the frames by the rules
in "Data" below. One input was typed in by hand: the coordinator's span, 5:37 AM onward. I read it from its transcript
(ops/runs/20261210-053713-coord.jsonl, last written 9:56 AM) and the supervisor log, because no record gives it as a
field (gap 2).

Legend (the same marks in text and in the drawing):


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The mock-up, scrolls sideways" style="--tw:724px" markdown="1">

| Text | Drawing | Meaning |
| --- | --- | --- |
| `.` | dotted grey line | Handed out to the session, not taken up yet (or nothing recorded after the hand-out) |
| `=` | blue bar (`--accent`) | Building: the session holds the work |
| `~` | green bar (`--ok`), cut from the blue by a hairline | Checks: tools/merge.sh is checking it |
| `M` | green dot | Merged to main |
| `x` | red cross (`--hot`) | Checks refused it, or its iPhone tests failed; the session keeps it |
| blank | nothing | No work in the session |

</div>


### Desktop (a 1280 window; the last 4 hours, 3 minutes a column)

```text
                   6 AM                7                   8                   9                   10
                   |                   |                   |                   |                   |
Main account
  Coordinator      =============M===x=x=======x======x============M================================
  Feature sessions not recorded yet (see Data, gap 1)
Evan's account
  Session 1        M====x======x=========~M     ====x===================x====x========x============
                   T-5795             T-6253    T-4183
  Session 2        ==============================~~~~~~~~~~~M  =======~M..=========~~~~M======M===M
                   T-4477                                      T-7481    T-6936        T-6454 T-8063
  Session 3        ===============================~~~~~~~~~~~~~~~~M.==============M==MM=====M......
                   T-4184                                         T-8085               T-6453  T-5892
Jeremy's account
  Session 1        ~~~~~~~~~M=~~M ===M.....========================================================
                   T-7161   T-4840        T-8076
  Session 2        M==M.===M=========x===~~~~~M ...=============~M==~~~M===========================
                    T-6165 T-8048                  T-8048              T-4477
  Session 3        ====================================================~~~~~~~~M .....==M==========
                   T-8059                                                        T-7481 T-5984
```

### Phone (390 wide; the last 3 hours, 5 minutes a column; the name goes above each bar, so nothing scrolls sideways)

```text
  7 AM        8           9           10
  |           |           |           |
Main account
  Coordinator
  ====x===x=======M===================
  Feature sessions: not recorded yet
Evan's account
  Session 1
  =M   ===x===========x==x====x=======
       T-4183
  Session 2
  ======~~~~~~M ====~M.=====~~M====M=M
  T-4477              T-6936   T-6454
  Session 3
  ======~~~~~~~~~~M=========MMM==~M...
  T-4184          T-8085      T-6453
Jeremy's account
  Session 1
  ..==================================
    T-8076
  Session 2
  =~~~M..========M=~~M================
  T-8048 T-8048      T-4477
  Session 3
  ===================~~~~~M...=M======
  T-8059                       T-5984
```

### The same frames drawn (inline SVG, light and dark from one source)

GitHub's markdown does not draw inline SVG, so each drawing is in a block below. To see it, save the block as a
`.svg` file and open it in a browser. The colours are the site's own tokens from tools/site/assets/site.css, inside the
approved look (creative/approved.md items 1 and 6). Dark mode follows the system setting
(`prefers-color-scheme`). The desktop drawing is 12,493 B (2,259 B gzipped) and the phone drawing 9,102 B. I
looked at both at 960 and 390 wide, in light and dark.

<details><summary>Desktop SVG, 960 wide</summary>

```svg

```

</details>

<details><summary>Phone SVG, 358 wide inside a 390 page</summary>

```svg

```

</details>

### What the example shows (read from the frames, checked against the records)

- **Evan's account, session 1** was handed the feature T-5795 (The 1.0 showcase premades) at 6:00. Its step T-6890
  (a widget pet premade) failed its iPhone tests at 6:15 and 6:36, tests that session's own copy had asked for
  (land_xc's `checkout` field). It then held T-4183 (The Gallery shows, previews and opens every premade) from 7:27 AM. Its
  iPhone tests failed four times (the `x` marks at 7:41, 8:41, 8:56 and 9:23), and it was still building at 10.
- **Evan's account, session 3** merged T-4184 at 8:23 after a 50-minute check. It then merged three short lines between
  9:10 and 9:22, merged T-6453 at 9:41 and took T-5892 (this mock-up) at 9:48.
- **T-7481** (Turn on the plugins Evan approved) was handed to four sessions in two hours (Jeremy's 2 at 7:27, Evan's
  2 at 8:14, Jeremy's 3 at 9:06, Evan's 3 at 9:43). Only Evan's session 2 merged it, at 8:37. The dotted stretches
  are the other three. A timeline shows this kind of repeat at a glance, and the lists on Home today do not.
- **The Main account's coordinator** has been one session since 5:37. Its transcript was still being written at
  9:56, and tools/supervisor.sh still held its lock at 9:52. It merged T-7992 at 6:40. Checks refused T-8006 at 6:53,
  T-7989 at 6:59 and 7:22, and T-7914 at 7:42, and T-7914 merged at 8:23. The session event of 7:24 says "5:37-7:25
  AM 12-10 coordinator: ..." and reads like a close, but the session went on. It was a summary written partway
  through (gap 2).

## Data: where each row and stretch comes from

Every source below is a record the company already writes. Each one is read the way Home reads it now
(tools/site/home_flow.py, tools/site/home_sessions.py, tools/flow.py). Where no record exists, the gap is named.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Data: where each row and stretch comes from, scrolls sideways" style="--tw:640px" markdown="1">

| Part | Source |
| --- | --- |
| The account headings and how many rows each has | ops/areas.json through `tools/areas.py sessions_of` (main 3, Evan's 3, Jeremy's 3 today) |
| Which row a personal hand-out belongs to | ops/metrics/handout.jsonl: the row's `account` and its `lane` field (one <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> per session place). The name comes from tools/account_names.py, so it reads "Evan's account" or "Jeremy's account", never the letter |
| A stretch starts | The hand-out row's `at`. Two hand-outs of the same task in a row are one stretch (Evan's 1, T-6835 at 5:06 and 5:12) |
| Up next to Building | ops/metrics/flow.jsonl, that task's `being_built` row (src `claim`). If no claim exists but checks or test results follow, it builds from the hand-out |
| Checks | ops/metrics/merge.jsonl, a row whose `branch` is that session's branch and whose task matches, from `at` minus `seconds` to `at` |
| Merged, refused | The same merge row's `result` (`merged`, or `red`/`refused` with its `cause`, shown on tap) |
| iPhone tests failed | flow.jsonl `sent_back` rows from src `land_xc` for that task, or for one of its steps when the task is a feature (ops/plans/app-features.json), while the session holds it. A step's row counts only when ops/metrics/land_xc.jsonl shows that session's `checkout` queued the test |
| A stretch ends | Merged, or a flow `put_down` with no merge. After that the row is empty until the next hand-out. If nothing follows a hand-out, the stretch stays dotted up to the next one |
| The name on tap | The flow row's `title` (the board's Title slot), through the scrub as Home's names are |
| Coordinator row | Its start is the transcript's name (ops/runs/<start>-coord.jsonl) and the supervisor log's "coordinator session" line. While the transcript is still being written, the session is running. A stop is the supervisor's "coordinator ended" line or a salvage event. Main's own merges are merge.jsonl rows with `branch` "detached" |
| Now (the right edge) | The live status Home already reads every 30 s (`fw`, home_sessions.compact): each session's state now, so the last stretch grows between builds |

</div>


Gaps the build has to close first (each is a T-5837 slice, not part of this mock-up):

1. **Main's feature sessions have no history.** `<git common dir>/main-in-hand.json` holds only the current state and
   is overwritten. It needs an append-only row each time the main session takes, holds, drops or merges a feature,
   with its seat. Until that record exists, the Main account gets the Coordinator row only, with its merges on it.
2. **Session spans are not a field.** log/events.jsonl `session` rows are free-text summaries, and they are not
   always written at a close: today's 7:24 row says "5:37-7:25 AM" while the same session ran past 9:56. The build
   needs a row with `start` when a coordinator session starts and `end` when it stops, written by the tool that
   starts it. Until then, the span is read from the transcript and the supervisor log, as above.
3. **Features vs steps.** A hand-out can name a feature (T-5795 on Evan's 1 at 6:00), while the work is recorded
   under its steps' numbers, and flow.jsonl's rows for a step carry no session. The frames join a step to its feature
   (ops/plans/app-features.json) and to its session through land_xc's `checkout` field. That covers test runs only:
   a step's claim or merge names no session. The build needs a session field on those rows, or this join.

## What it replaces on Home

Home now has the Work Now block (tools/site/home_flow.py `flow_html`, the B3 flowchart). It has one closed line per
account, which opens to its sessions, features and tasks with their stages, then the merge turn, the checks, and the
day's merges. The timeline takes the place of:

- **The account lines and their task lists.** What each session holds is the right edge of its row, and what it held
  before is the row itself.
- **The day's merges list.** Each merge is a dot on the row of the session that made it, with its time on tap.
- **The checks list.** A session in checks is the green stretch at its right edge.

Nothing shows twice. These stay, because the timeline does not show them: Blocked or waiting (lines that no session
holds), How the work runs (T-5919's text and three-session diagram), the task graph link, and the Work panel's
largest hold. Whether Up next and the merge turn stay is open choice 4.

## Open choices for the Investors

1. **How far back.** I recommend 4 hours on desktop and 3 on phone, so the row fits with no sideways scroll. The other
   ways: the whole day with sideways scrolling, or a 3 h / 12 h / 24 h choice above the timeline.
2. **Main's feature sessions.** I recommend one Coordinator row until gap 1's record exists, and then one row per
   feature session. The other way: build the record first and add the timeline only when every row is real.
3. **Hand-outs nobody took** (the dotted stretches, such as T-7481's three). I recommend showing them, because they
   are true and they show repeated work. The other way: hide any under 10 minutes.
4. **Up next and the merge turn.** I recommend one short "Next: T-..." line under each account heading, with the merge
   turn left out because the green stretch shows it. The other way: keep both as small lists below the timeline.
5. **Phone layout.** I recommend every account open, since 7 rows fit in about 520 px. The other way: each account
   closed until tapped, as Work Now is today.

Each choice stays inside the approved site look, so none needs a style approval. The timeline as a whole goes to
#325 first, as the board line says.
{% endraw %}

</div>
