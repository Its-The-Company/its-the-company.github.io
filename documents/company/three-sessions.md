---
layout: "default"
title: "Three sessions, one for each account (T-5786)"
section: "documents"
description: "The Operator, 2026-11-24, in the Mac mini session an Investor typed into. Asked by an Investor (typed 12:10 AM ET 11-24, log/rulings.md): &quot;Build all of this in this session ... Do not stop until it is fully built\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/three-sessions.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 34 · Tue Nov 24</span><span><code>ops/plans/three-sessions.md</code></span></div><h1>Three sessions, one for each account (T-5786)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The Operator, 2026-11-24, in the Mac mini session an Investor typed into. Asked by an Investor (typed 12:10 AM ET
11-24, `log/rulings.md`): "Build all of this in this session ... Do not stop until it is fully built. Explain if
there need to be any changes to Tasks or Features (or if this system even still makes sense)." It was built while
the company was paused (an Investor, 11:16 PM ET 11-23); nothing here starts by itself before a RESUME.

## In six lines

1. **Three sessions do the work, one for each account.** Each has its own area of the app (`ops/areas.json`).
2. **The two personal accounts each run one session**, on slot 1, started by the hand-out as before, which now gives
   an account work of its own area only. `"slots"` in `ops/areas.json` is that number (1 to 3).
3. **The main account's kept-running session is the third.** It answers the Investors, sends the reports, and builds
   its own area itself with its own agents (`ops/prompts/coordinator.md`). No main one-task workers are started.
4. **A session takes a feature's steps a few at a time and merges them as one piece** with `tools/merge.sh`: one
   review, one run of the checks, one merge.
5. **The merge script lost its two big wastes.** A check that passed is not run again while what it reads is
   unchanged, and one app change is checked at a time, so a change that passed is no longer refused because another
   landed first.
6. **Nothing was deleted.** One switch (`ops/areas.json` "on": false) puts the many-worker hand-out back.

## Why (the records, 11-23)

- Both merge roads delivered the same: about 22 app code commits and 12 app tasks a day on the old road (11-13 to
  11-19), 20 and 13 in the new road's first 24 hours (`ops/plans/T-5265-measure.py`).
- On the new road, after the evening restart, 25 app merge attempts used 15.6 hours of checks and 4 merged. One
  change was refused three times with every test green because another app change had landed first.
- The main account's one-task workers merged 9 of 113 app attempts; the personal accounts' sessions 13 of 32.
- 14 sessions shared one Simulator slot on the Mac mini, three on the MacBook, and one fast-forward of main at a
  time. More workers than that made queues, not app work.
- **Correction to what the Operator told Jeremy on 11-23:** feature sessions were not "never switched on". They have
  been on for every feature since 11-17 (T-4788). What kept them small was two faults found on 11-24, both fixed here:
  - *One step a session.* The rule that sizes a feature's batch (`tools/batch_size.py`, an Investor 11-18) read the
    old gate's run time, 454 s, and so gave one step a merge. On the road in use a merged app run took about
    1,440 to 1,500 s (the median of the 21 to 24 merged app runs in the window). The rule now reads the road in use
    and gives three steps (T-5787).
  - *Most app lines ran alone.* A session takes the steps `ops/plans/app-features.json` lists. 117 open app lines
    whose own Links say "part of" a feature were not in that list, so they were handed out one at a time, each with
    a merge of its own. They are listed now (`ops/plans/app-features-sync.py`): 285 open steps, up from 168.

## How it runs


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How it runs, scrolls sideways" style="--tw:868px" markdown="1">

| Session | Account | Area (`ops/areas.json`) | Started by |
|---|---|---|---|
| The kept-running session | main | App screens, Pages and the Builder | `tools/supervisor.sh`, as the coordinator was |
| One <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> session | a (slot 1) | Widgets on the Home Screen | `tools/personal_tick.sh`, from `dispatch.py tick` |
| One lane session | b (slot 1) | Scripts and Python | the same |

</div>


- **An area** is its features, their steps, and for an app line in no feature the area whose paths hold most of the
  line's files. `python3 tools/areas.py show` prints them; `areas.py check` fails on a feature in no area or in two.
  To move a feature, change its entry and commit the file.
- **A personal account's session** is what it was on 11-23: the lane's Operator takes one feature (or one line in
  no feature), gives its steps to the worker, has another worker review the change, and the lane's tick runs
  `tools/merge.sh` when the session ends. Only the count (one session an account) and the area are new.
- **The main account's session** does the same for its own area inside the kept-running session: `feature_session.py
  packet`, a build agent in a copy, a review agent, then `tools/merge.sh` in the background.
- **The merge script** (T-5776, T-5781): passes are kept by what the check reads (`tools/check_cache.py`: the guard
  suites by the guard code, the host tests by the app's files, each other suite by the whole tree); an app change
  takes "the app turn" before its checks and holds it until it merges or stops, so app changes are checked one at
  a time on the tree that will be merged; and an app change with no good review record ends before the turn and
  before any check. `MERGE_REUSE=0` and `MERGE_APP_TURN=0` switch the first two off.
- **Seen on the real repository, 11-24:** the three changes themselves merged through `tools/merge.sh` (12:49 PM, 1:41
  and 2:11 AM ET). A say-only run on a real reviewed app change (T-5059's, 8 files, the Simulator run stubbed) took
  500 s; the same run again took 5 s, the guard suites and the host tests reused. **Not yet seen:** a real app change
  merged by the new script with its unit tests on the MacBook, and two app changes waiting on the turn. The first
  leftover copy after the RESUME is that test.

## What is off, and how each comes back


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What is off, and how each comes back, scrolls sideways" style="--tw:937px" markdown="1">

| Part | Switch | To bring it back |
|---|---|---|
| Slots 2 and 3 of each personal account; the main account's one-task workers; work outside an account's area | `ops/areas.json` "on": true | "on": false |
| The old landing road (`tools/personal_land.sh`, the land job, the merge queue, retry and parking) | `ops/merge_road.json` "road": "merge.sh" (since 11-22) | "road": "old" |
| Process lines (tools, ops, site, measure, plan, review of tools) | `ops/trim_freeze.json` (since 11-20), and no area holds them | its "allow" list, or an Investor's word |
| The comparison of the two roads (T-5265's four days, T-5567) | ended by an Investor's 12:10 AM ET 11-24 instruction | an Investor's word |

</div>


Nothing was moved to `retired/` and no file was deleted.

## Tasks and features: what changes

- **A feature is the unit a session takes, a step is one commit inside it.** That was already the rule; the two
  faults above kept it from happening.
- **Every app line should sit in a feature.** 301 of the 446 open app lines do (285 of them listed steps after the
  sync). 16 are part of two things and 129 fit none or two (`python3 tools/feature_place.py sweep`); until a person
  places them they run one at a time, in the area their files fall in.
- **Pages, the Builder and Foundations (T-4478, T-4477, T-4476) are not in the feature list file**, so they cannot be
  taken as packets. The main session works them from their board lines. Adding their three cards to
  `ops/plans/app-features.json` is the next change worth making to Features. The Builder, which sets the firm
  release date, has no step on the board yet (its first is ADR-008).
- **Stages that no longer happen:** Retry Queue (<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>), Merge queue, Merging, sent back. The site still names them.
- **The site and the reports** still count by the old stages in places (see "Known gaps").

## Added on the morning of 11-24, while the sessions ran

an Investor resumed the company at 7:00 AM ET. an Investor then asked for these in the Mac mini session (7:20, 7:30,
7:38, 8:15 and 8:16 AM ET, `log/rulings.md`). Each was built in a copy and landed through `tools/merge.sh`.

- **A worker holds categories (T-5791).** `ops/areas.json` now names ten categories, each with its features and
  paths; an account's area is a list of categories. `python3 tools/areas.py show` prints them; `python3
  tools/areas.py move <category> <account> --write` moves one and checks the file. Main: Gallery, Settings and Pro;
  release; Foundations; the Builder; Pages; the 1.0 showcase premades. Account a: Widgets on the Home Screen.
  Account b: the editor; running scripts, device features and the network; packages. One queue, one label a task:
  a worker's queue is the lines of its categories. A line has one category, its feature's; a line in no feature
  goes where most of its files are.
- **Every app line in one feature (T-5794).** Foundations, the Builder and Pages (T-4476, T-4477, T-4478) are in
  the feature list, and three features were made from lines the Investors had asked for: the 1.0 showcase premades
  (T-5795), the internal TestFlight test widgets (T-5796) and widget animation as a Pro component (T-5797). 367 of
  the 444 open app lines now sit in a feature (301 before); 63 are still flagged
  (`python3 tools/feature_place.py sweep`): not app work, machine lines that tick themselves, lines that fit only
  the closed premade-drawing feature, drafts for the Investors or for after 1.0, phone measurements, and seven the
  pass could not place with confidence.
- **The features record (`ops/plans/features.json`, F-1 to F-258)** was rebuilt from the feature list and the lines'
  Links: F-1 to F-20 are the twenty app features, each with its category and worker (`areas.py stamp --write`
  writes them; a rebuild drops them, so stamp after a rebuild). The 200 process features are left as they are
  while process work is frozen.
- **Host tests and unit tests together (T-5793).** For app code under `pywidget/ios` the two long checks start at
  the same time when the unit tests go to the MacBook, so the pair takes the longer of the two
  (`MERGE_TOGETHER=0` is the way back). A run started with a copy's older `tools/merge.sh` hands over to the main
  folder's script: the first two leftover copies were merged with their own older script on 11-24, and one of
  those runs took 51 minutes to reach a stale review.
- **A mockup of the new displays (T-5792)** is in `design/three-sessions/` (mockup.html and four screenshots), in the
  site's own stylesheet, with a list of the 54 displays that still describe the old flow. Nothing on the site was
  changed: removing those waits for the 48-hour check below (an Investor's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of 11-20 8:15 AM ET holds Home
  until the new system is proven).
- **Waiting on purpose:** new app lines joining a feature by category at the add step, and automatic moves of a
  category between workers. Both wait for the 48-hour check.
- **Found while building, and the rule that follows:** this session's own test runs held both of the Mac mini's
  heavy test slots at 8:00 AM ET while a worker's app tests waited. A build made while the sessions work runs one
  suite at a time, and only when `python3 tools/heavy_slot.py status` shows nobody waiting.

## The merge watch of 11-24 (an Investor, typed 9:06 AM ET)

an Investor told the Mac mini session to watch every merge for the rest of 11-24, fix the root cause of each one
that fails or runs long, merge the fix without asking, and say so on the main thread (`log/rulings.md`). Seven app
merge runs between 7:00 and 9:32 AM ET merged once; none of the six that failed was the change's own fault. What
each fault was, and its fix:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The merge watch of 11-24 (an Investor, typed 9:06 AM ET), scrolls sideways" style="--tw:797px" markdown="1">

| Fault (11-24, ET) | Fix | On main |
|---|---|---|
| 8:14 AM: a copy ran its own older merge script; a stale review was found after 51 minutes | The script hands over to the main folder's (T-5793) | 8:31 AM |
| 8:34 AM: every check green in 19 minutes, refused because main had changed the same worker's memory notes | Memory notes never refuse a merge; both sides' lines are kept at the rebase (T-5799) | 9:11 AM |
| 7:22 and 8:14 AM: the review no longer matched after the change was moved onto a newer main | A review made before a rebase counts while the patch is line for line the same (T-5801); any changed line, context line or added commit needs a new review | 9:40 AM |
| 7:22, 8:45 and 9:32 AM: a wall-clock test in the app's host tests failed while a worker's Xcode run loaded the Mac mini (load 50 to 400) | A failed host suite gets one recorded second run by itself; six clock-bound tests made load-tolerant; a cheaper process listing (T-5800) | 11:30 AM |
| Most app merges lost 4 to 10 minutes waiting for the MacBook to start their unit tests, while holding the one app merge turn | The runner keeps taking jobs while a poll runs (T-5805, runner 35) | see the main thread |

</div>


- **The second run** (`pywidget/tests/run_host.py`): a suite that ends FAIL or TIMEOUT runs once more after the
  others; green then is PASS, said on its line, with one row in `ops/metrics/host_second_runs.jsonl` in the main
  folder. That file is the list of tests to fix properly. Red twice is red. `PYWIDGET_HOST_SECOND_RUN=0` turns it
  off. Its first form put each suite in its own process group and failed its review: four tools stop a run by
  killing its group. That part was taken out before it merged.
- **Built and held:** a worker's local Xcode test run waits while a merge's host tests run (T-5804, in its copy,
  not merged). It would make the lanes wait up to 20 minutes for their own runs. It lands only if the second-run
  record shows load still fails merges: one or more rows a day with a second-run pass from a merge, or the
  merge's host tests still red or over about 700 s.
- **Built and switched off:** the tool suites on the MacBook (T-5798, `ops/merge_macbook.json`). 99 of the 580
  suites fail only in the MacBook's sandbox, so today it would slow merges.
- **Not done:** the app's host tests on the MacBook. They run beside the unit tests, so it would save no merge
  time, and the MacBook has no Python 3.13.
- **The rule for this session's own builds:** one suite at a time, only when nobody waits for a test slot, and no
  long run (a whole mutants check) while the sessions work. Twice on 11-24 its builds held slots a session waited
  for (8:00 and 11:00 AM ET).

## What an Investor's 11:47 AM ET instruction of 11-24 changed

an Investor, #325 c7138212344 (`log/rulings.md`): change the setup so new work is picked up, remove old parked
branches whose changes are on main, make a session's time limit hand work off safely, and do the next task
instead of waiting for a blocked one. By noon on 11-24 no personal account had merged an app change: their
sessions were on old parked branches, account b's morning ran into the session limit, and account a's first merge
gave its turn away.

- **Land items are off** (`ops/dispatch.json` "land_others": false, 11:52 AM). A session takes its own area's
  lines. Finished work that still waits on a parked branch is landed by the main account's session (T-5788) or the
  Mac mini session.
- **180 of the 244 parked branches were archived** (`tools/parked_archive.py --settled --apply`, then `--days 0
  --apply`, 11:54 AM): each is at `refs/archive/parked/...` and comes back with `git branch parked/X
  refs/archive/parked/X`. 64 were left, 17 of them holding work main lacks (`parked_archive.py --settle` lists them).
- **A lane's merge keeps its turn** (T-5809, 11:57 AM): after its host tests pass it waits up to 900 s
  (`XC_AGAIN_WAIT` in `tools/merge.sh`) for the unit-test job it queued, where before it ended in a wait at once
  and the next app change took the turn.
- **A session hands in by the clock** (T-5808 part 1, 11:59 AM): `tools/feature_session.py check` answers MERGE
  POINT: yes once a lane's session has run `hand_in_after_min` minutes (`ops/feature_sessions.json`, 100; 0 is
  off) with a step committed. On 11-24 account b's session reached its merge point at minute 201 of 225; a step
  took 39 to 67 minutes over three days. The 225-minute limit stays as the stop for a hung session.
- **Being built (T-5808 parts 3 and 2):** an account starts its next work on another slot while its finished
  branch waits to merge, still one session at a time; work set aside at the limit comes back to its own account
  as its next session.
- **The parked editor work** of account b's morning (five commits, T-5807): in a copy on main's tip. Its review
  found two real faults (a Stop that does not cancel a check just taken; two Stops that switch completion off),
  so it merges after the fix and a second review. Board line T-4186 waits on T-5807 meanwhile.

## How we will know (48 hours from the RESUME)

Same script as the comparison: `python3 ops/plans/T-5265-measure.py "<start>" "<end>"`. Before: about 22 app code
commits and 12 app tasks a day on either road. The bar: 40 or more app code commits a day with main's unit tests
green at each day's end. If it misses, `ops/areas.json` "on": false and `ops/merge_road.json` "road": "old" put
the old system back, and the Investors decide.

## Known gaps

**The leftover copies (T-5788):** still to land. When they are, the main session writes the line that task's
Done-when asks for here, with the time.

- **Work held by slots 2 and 3.** Slot 1 takes back the parked tasks of its account's slots 2 and 3. A slot that is
  set aside is never given a task, but it still starts with none while its branch waits to land or is held, so its
  tick lands or parks it (on 11-24 personal/b2 and personal/b3 each held one finished review). A retry line of a
  set-aside slot lands nothing on the merge road (`tools/personal_land.sh` refuses retry there).
- **Finished work left in copies (T-5788).** When the many-worker hand-out stopped, 22 workers' copies held app
  commits main does not have, 16 of them already reviewed. The main session lands them first
  (`ops/coord_handoff.md` lists them). The 16 open lines of accounts a and b that have such a copy wait on T-5788
  (their Links say "needs T-5788"), so no session does that work twice; ticking T-5788 frees them.
- **A line in no feature runs alone.** With one task a session (COORD on), each such line is its own session and its
  own merge. On 11-24 account a's first eleven startable lines are of that kind, ahead of its feature T-4181, which
  the board's stale check ranks last.
- **Lines of no area: 351** (247 tools, ops and site lines, frozen; 104 app lines that name only tests, shared files
  or documents). No personal account takes them; `python3 tools/areas.py lines main` lists the app ones for the main
  session.
- **The unit tests are not kept between tries for a worker's copy** (`tools/land_xc.py premerge` reuses none; a
  personal account's branch does reuse them). A retry of the main session's merge runs them again, about 10 minutes.
- **Not done, on purpose:** T-5772 (the app's host tests on the MacBook; taken off the freeze's allow list so no
  session picks it up), T-5768 and T-5750's follow-ups (they patch the main account's one-task workers, which no
  longer start). An Investor's word brings any of them back.
- **Three suites were red on main before any of this and still are:** `merge_limit_split_test.py`,
  `records_test.py` and `dispatch_tick_test.sh` (10 of 23). None is in the merge script's checks for an app change.
- **Record correction:** the done-notes of T-5776 and T-5781 name aa17e49add and 9c38533b7c, the commits in the
  copy; on main they are 35b42411da and ab71393e2c.
- **The site.** The main session's features show as in flight only while one of its agents runs. "Handed in to
  merge", "sent back" and "first try" in the reports no longer mean anything; the Home text still describes the
  old road. Left as they are: app work only.
- **Account b** had used 73% of its week at 11:16 PM 11-23 (resets Sat 11-28 2:00 PM ET).
- **A step that needs a real iPhone or an Investor's answer** stops its feature's session, as before.

## Any account takes any open task, a feature's steps too (T-11638)

an Investor, #503 c7931470451, 7:19 PM ET 12-21: "All accounts should be able to take any open task". That day ten P0
Builder steps sat for hours: a feature went out only as a whole session, which started on the premade steps, and one
account at work on one step of T-4477 kept every other step from the rest. The rule now, in `tools/dispatch.py`: **a
session holds the steps it is on and the files those steps touch, and never a feature. No two sessions get the same step,
and a feature's step never goes out on a file another session has.**

### What was tried before, what it left, and what is different

- **T-8006 (12-10)** ended the areas, so any account could take any feature. A feature in hand anywhere was still one
  session's whole.
- **T-8188 and T-8284 (12-11 to 12-13)** let a further session start on a feature beside the first, by reading which
  steps and files each session has. Where that could not be read they kept the feature whole, and the everyday cases
  were among those: an entry in main's record that names no step or no copy, one whose copy is gone, a <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> that waits
  on something, a session that has not written down what it took. Main itself was refused a feature while an account
  had any one step of it. And a step was never dealt by itself, so a P0 step waited for a whole feature session.
- Neither try was measured (`log/optimizations.md` has no entry for either, by number or by words), and no test asked
  for the outcome: that a step on a free file is dealt, whatever way its feature is in hand.
- **Different now.** The thing dealt is the step, so there is no "whole feature" left to fall back to. What can't be read
  holds only what is known of it. And the outcome is the test: `tests/dispatch_builder_steps_test.py`,
  *NeverTheWholeFeature*, has 15 ways for a feature to be in hand, each with a feature that names no files (as T-4477)
  and one that names a whole folder. The code of 12-21 kept the free step back in all 30; the first build of this
  change, sent back by its review, still did in 14.

### What holds a step

- **Someone has the step**: a claim, a hand-out, a worker copy, a packet's take record, main's record, a branch that
  waits to land, a kept piece. **Or someone has a file it names.** One holder is enough (`step_lift`, `step_sessions`).
- **Main's record** (`ops/prompts/coordinator.md` says the same). An entry at work has its own line, every step its why
  names, of any feature, and those its copy's commits carry. A held entry has no session: its why says what it waits
  for and holds nothing. An earlier build of this change, run read-only on main's live record at about 1:40 AM ET 12-22,
  kept six open steps from everyone by hold words alone; one was T-9892, a P0 Investor ask, because the hold on T-9961
  read "merge once T-9892 lands". What a held entry does hold (its line, its commits' steps, the files its copy changed)
  it lets go after six hours with no `--waits-on`, and at once while main is at its week or five-hour limit (T-8368).
- **An entry of a feature that names no step is refused at its start** (`main-feature`, exit 2), since its steps would be
  dealt to the other accounts. One already on record holds the files its copy changed, and the log names it. Main is
  also refused a step, or a file of one, that another account or another of its own sessions at work has, whatever line
  its entry is of (an entry of a line in no feature was recorded unchecked until the same review). And no account can
  claim a step that main's entry at work names in its why (`personal_claims.py` start_refusal).
- **A folder** that a building step names is held whole until the step is done; before, the first file changed in it
  freed the rest. The exception is a folder more than ten open steps name files in, such as `pywidget/ios/App/Builder`:
  held whole it would be the whole feature again, so only the files changed in it are held.
- **A step without Targets** waits only while another step without Targets of the same feature is in hand, and never
  because a step with named Targets is, nor for a file its own text mentions (`unnamed_in_hand`; main's start goes by the
  same rule). Whoever is dealt one names its files first, with `board_tick.py targets`; if two then turn out to share a
  file, the later one's rebase settles it, as it does today between features. Until its review of 12-22 this
  change held it while any session worked in its feature, so one session kept all of T-4188 and 15 of T-4181's other 17
  ready steps. Main's naming reaches the board at once. An account's waits for its branch to land, as its other board
  writes do, so until then the feature's other steps without Targets wait for it.
- **A step and any other line dealt in one pass** never share a file, a step without Targets aside.
- **Not changed:** a line in no feature waits only for a file two sessions have (an Investor's "A plus C", 12-09, T-7944),
  so it may still join a file a running step is in; pins, cooldowns, refusals, the freeze, the pause and the theme order.
  A feature's own line still goes out as one session while none of its steps is ready.

### How many steps one session gets

One step a session would have made merges smaller than they are, and main takes one app change at a time. So a session is
dealt a **batch**: several ready steps that share no file, each its own hand-out and its own claim, every other step left
free (`fill_batches`; the test is *OneSessionSeveralSteps*). The rule, and why it is this one:

- **Every session gets its first step before any gets a second**, and a step is left for each session elsewhere that has
  nothing. A batch never takes the work of an idle account.
- **The dispatcher picks the whole batch.** It alone reads every file in use, and it deals under one lock (main's batch is
  checked again under that lock when it is recorded), so two accounts asking at once can't get the same step. An account
  that gathered its own steps would need a second lock and that same read.
- **The number is `tools/batch_size.py`'s**: eight app steps on 12-22, while merges wait in line. A Python runtime step's
  batch is two; a gate or scheduler tool rides alone, as before.
- **An account's session is dealt the part of it that it starts before its hand-in: three.** A step took 38 minutes at the
  median, and a personal session starts nothing new after 100. Its steps are claimed as they are dealt, so a fourth would
  sit in one account's hands unstarted, which is what this change ends.
- **Main is shown all eight, and holds only what it starts.** `main-next` claims nothing. Main records the steps it starts
  in its first 100 minutes, and each further one just before that step's agent starts; until then it is anyone's, main's
  own other sessions included. Eight in a row take about five hours, so the first one done waits that long to merge
  unless the coordinator merges sooner.
- **One after another, each step tested and reviewed before the next, a bad one taken off** (an Investor, #503
  c7936633000, conditions 3 and 5 of T-11717: two builders side by side only after one is measured). Then one merge.
- **A step the session never started** goes back at its end with no failed try against it.
- **A session cut off midway loses no commit.** At its own time limit the branch goes on to land. At a usage limit it is
  parked whole: the half-done step goes back to everyone, its commits named on its line, and a finished one follows once
  only the parked branch names it (T-6752). So a finished step then waits for one more session. In the ten days to 12-22,
  22 of about 650 one-step sessions were parked for an unclean end, and a batch runs longer than those did.
- **No whole-feature session while a step of the feature is ready.** Its packet could only pick from the same free steps.
- **What this means for batches of ten (T-11699).** At 38 minutes a step, ten in a row take over six hours, and a personal
  session is stopped at 225 minutes. So an account's ten steps in one merge have to come from several sessions. T-11699 is
  building that end: a finished branch, however many steps are on it, waits to ride with the next app merge.

Levers. `"step_batch"` in `ops/dispatch.json`: the most steps any session is dealt or shown (not set; 5 would shorten
main's batches and leave an account's at three; 1 ends batches at the next tick). `"steps_alone": false` in the same file
is the way back with no revert, read on each pass: a feature goes out as one whole session again, none of its ready steps
alone and none in a batch, main's record keeps a feature it has from the accounts as before, and main's start is refused
by the old rule. On 12-22 the dispatcher with it off and main's own code gave the same answer in 453 made-up cases (both
deals, main's start, the hold check). Four things stay as this change made them: what a feature session's packet leaves
out beside another session (`feature_session.py`), the claim check above, the words Home gives for a wait, and the two
prompts. Missing or true: the steps one by one. `hand_in_after_min` in `ops/feature_sessions.json`: 155 gives an account's session five steps, the fifth
started at about minute 152; a sixth would not be done by the 225-minute stop, so don't go higher. T-11699 counted on
12-22 that the hand-in ended only 7 of 273 account sessions, and that a later one gave 2.2 steps a batch against 2.0. It
was read by feature sessions alone then; every batch reads it now, so count again before moving it.

### The numbers, and what to watch

- Main's live board, 1:50 to 1:56 AM ET 12-22. Before: no step dealt alone, three features to start on. With this change:
  54 of 176 ready steps have every file free, and 27 of them can start side by side with no file shared.
- Finished steps an app merge carried, the ten days to 12-22: 2.07 on average, median 2, and 29 of 145 merges had four or
  more. Over the last three days account a's merges averaged 1.45 (three at most), b's 1.86 (four at most) and main's
  2.93 (nine at most). The numbers above, three and eight, are close to those largest ones, so what should rise is the
  average; nothing here shows yet that it will.
- **To compare on 12-24**, by the same count (`ops/metrics/merge.jsonl`, and the commits with a Plain: line in each
  merge): steps for each app merge, app steps finished a day, and the usage for each. If merges carry fewer steps than
  2.07 and the merge line is longer, count the batches the hand-in time cut short; if it was most, set it to 155.
- **Lines that wait until their files are named** (`board_tick.py targets`), because they name a whole folder: T-10080 (P0,
  an Investor ask) and T-8789 (P0) first; then T-6057, T-5830 and T-6732. 29 open steps have no Targets field at all, 13
  of them in T-4181, so those go out one a feature until they are named. `targets` refused a line with no such field
  until this change; now it writes one in.

## Leftover copies landed

T-5788 (from T-5786): the 22 workers' copies holding app commits main lacked when the many-worker hand-out stopped
(11:16 PM ET 11-23) are all landed, superseded or already on main. The last, T-4182-idris (T-0048's "Failing since" on
the error card, reviewed by Pernille), merged at 12:05 AM ET 11-25 as b48092fcd6, its review record carried over the
rebase (same patch). Earlier: T-4681 at 4:50 PM, T-4192 at 5:37 PM, T-5524 at 6:23 PM ET 11-24; T-5490 was already
on main. The four app steps that waited on this line (T-4239, T-4681, T-5007, T-5657) wait on it no more.
{% endraw %}

</div>
