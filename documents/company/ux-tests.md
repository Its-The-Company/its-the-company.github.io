---
layout: "default"
title: "Automated UX tests on the company iPhone (plan)"
section: "documents"
description: "Operator, Sat 12-19, 5:4x PM ET. Asked by Evan in the Mac mini session (ruling of 12-19 5:45 PM in log/rulings.md): &quot;It is important to introduce automated testing and self-improvement as a part of this design process\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/ux-tests.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 70 · Wed Dec 30</span><span><code>ops/plans/ux-tests.md</code></span></div><h1>Automated UX tests on the company iPhone (plan)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Operator, Sat 12-19, 5:4x PM ET. Asked by Evan in the Mac mini session (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of 12-19 5:45 PM in log/rulings.md):
"It is important to introduce automated testing and self-improvement as a part of this design process. These tests
should be able to work on any app feature (including building with AI and without), home screen designer, etc. Save
detailed testing for features that are almost 100% complete (like the Builder), and hold off on doing UX tests for
unfinished features (home screen designer can wait for now) ... High-level feedback is allowed, so a feature can be
completely redesigned if there is a better solution."

A plan only. It builds on the device runs (T-10496, plan ops/plans/T-6663-device-tests.md) and starts after them.

## In short

1. A **tester** with no knowledge of the app gets a person's goal ("make a widget that counts down to my trip and put
   it on my Home Screen"), sees only the phone's screen, and uses the app by tapping and typing, keeping a
   tester's notes.
2. An **analyst** with full knowledge (the code, the design guide, the board) reads what happened and proposes fixes,
   from a label change up to a whole new design for the feature.
3. Fixes become board lines; whole redesigns become a decision card for the Investors. Every fix names the runs that
   must improve, and they run again after it lands, so the loop checks itself.
4. <span title="How much room the idea has to grow. It moves the grade up or down a step or two.">Depth</span> follows readiness: **full** tests for features whose core flow is finished, **light** blocker checks for
   ones close to it, **none** for unfinished ones (the Home Screen Designer waits).
5. It runs on every new build, plus a small nightly sample when the app's screens changed, inside a usage budget.

## 1. Why the real iPhone

The newcomer method itself could run on a Simulator. The phone makes it true to life where a Simulator fakes it:
real waits (a tap's redraw, a cold start, Python's run time, measured on the device, not the Mac's CPU); the real Home
Screen (adding a widget, its refresh over hours, what a tap on it opens); the smallest screen we support (4.7 inches,
Home button, where crowded and clipped layouts show first); the real keyboard, permission prompts and location.

## 2. What it tests now (readiness)

A feature's level is set by its core flow, not its count of open lines (the Builder has 150 of 266 lines open, most
of them survey gaps and premade steps, yet its core flow is in the builds). The levels:

- **Full:** the core flow is finished, on main and in the build the phone runs. Every goal and every persona, each build.
- **Light:** the flow works end to end but pieces are still landing. One or two goals a build, looking for blockers
  only (can a newcomer finish at all?); findings go on the feature's own lines, no redesign proposals yet.
- **Held:** no UX runs. The feature is still being built or planned.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 2. What it tests now (readiness), scrolls sideways" style="--tw:937px" markdown="1">

| Feature | Level now | Why |
| --- | --- | --- |
| Building a widget with blocks (the Builder, Layers, Components) | Full | Evan's word: about done |
| Gallery: find a premade, preview it, add it to the Home Screen | Full | 7 of 65 lines open |
| A person's own script becomes a widget (editor, run, widget) | Full | Editor 6 of 69, script-to-widget 1 of 42 lines open |
| Projects (open, organise, Widgets, Pages, Shared) | Light | 4 of 21 lines open |
| Building with AI (Edit with AI) | Light, with Evan's test key (section 7) | AI-as-Builder (F-592) and self-troubleshooting (F-616) still open |
| Pages (full-screen Page that answers taps) | Light | 5 of 32 lines open |
| Home Screen Designer | Held | Evan's word; its plan has 19 of 27 lines open |
| Launcher widgets | Held | Off in every TestFlight build (T-4185, T-8216) |
| Settings and Pro (buy, restore) | Held | Apple's payment sheets need a person and a sandbox account |

</div>


The coordinator reviews the table weekly and on any Investor word; a move up or down is a line in this file's log
(section 9). A feature moves to Full when its core-flow lines are merged and it is in the phone's build.

## 3. The tester: a newcomer by construction

- **A clean room.** Each run is a new `claude -p` session started in an empty folder outside the repository
  (/private/tmp/ux-room-<run>), with `--strict-mcp-config`, no setting sources (no CLAUDE.md, no memory, no Handbook),
  and no tools but the phone's: `screen` (a screenshot), `tap x y`, `type text`, `swipe`, `home`, `wait s`, `note text`.
  No Bash, no file reads, no web. It never sees code, docs, earlier runs or the analyst's reports.
- **What it sees.** The screenshot, as a sighted person does; it taps by position. The accessibility tree is used by the
  driver only to land a tap and to log which control it hit, never shown to the tester (it would read labels a person
  never sees). A separate VoiceOver-style run, later, gives it the tree on purpose.
- **A fresh phone each run.** The driver deletes the app and installs the build under test, so the first-launch screens
  show; the last run's widgets go with the app. **Not fresh yet (12-25):** our two test runners' icons stay on the Home
  Screen, the phone is signed in to Game Center (its banner covered part of the app in all three runs), and run 2 began on
  a Home Screen still in its editing mode from run 1.
- **A goal, not instructions.** Goals are written as a person's outcome in everyday words. A check refuses a goal that
  names a screen, a button or a feature in the app's own words (it compares the goal against the app's string catalog),
  so no goal can teach the UI.
- **Personas.** Each goal runs under a few short personas: never written code; knows Python; in a hurry on the bus;
  careful and slow; uses large text. The persona changes what it tries and how long it persists, not what it knows.
- **A tester's notes.** After each action it is asked for one `note` (on 12-25 it wrote 15 to 20 a run, some for several
  actions): what it did, what the screen then showed, which words or buttons were unclear, what it expected instead. We don't ask for its thinking (#651). It may give up, as a person
  would, after a time limit or when it says it is stuck.
- **Limits.** At most 60 actions or 20 minutes a run. A `wait` is not an action (T-13243): on 12-25 it was, and took 27,
  9 and 18 of the 60, 37 and 58 used. Only the time limit ends waiting. No run of 12-25 took over 6 minutes. The run ends with the tester's verdict (done, gave up, unsure) and
  a short "what would have helped".

## 4. The driver and the run

- **On the phone:** a small XCUITest runner that takes commands from the Mac and answers with a screenshot and the
  element it hit; it can drive the app and the Home Screen (SpringBoard) for adding widgets. Built by the company, or
  WebDriverAgent (BSD-3-Clause, its credit in the acknowledgements) if that is less work; the first step decides.
- **On the Mac mini:** a run script (tools/ux_run.py) takes the device lock from T-10496 (one phone run at a time; the
  nightly device suite and UX runs never overlap), installs the build, starts the clean-room session with the phone
  tools served to it, and records everything.
- **Recorded per run** (ops/evidence/ux/<date>/<run>/): every screenshot with its action, the tester's notes, the
  verdict, and the device's own numbers: time to finish, actions, back-steps, dead ends (a screen left with no change),
  error messages shown (not read yet), and every wait over 1 s between a tap and the screen's change (counted from the
  end of the tap, so two taps that themselves took over a minute on 12-25 were not called slow). Screenshots are the app's own
  screens: no generated images anywhere. The folder is in .gitignore, so no sweep commits a run before anyone has
  looked at it: whoever has looked at a file adds it by its name and commits it at once (`git add -f <file>`, one file
  each, never a folder; the day's report.md too).

## 5. How often

- **Every new build the phone can run** (each internal TestFlight build, and any development build that changes the
  app's screens): every goal of every Full feature, under three personas; one or two goals of each Light feature.
- **Nightly, only when the app's screens changed that day** (commits under pywidget/ios/App): a rotating sample of two
  goals on main, after the nightly device suite.
- **After a fix lands:** the goals its line names, at once, before and after compared (section 6).
- **Budget:** at most 12 runs a day, on an account with room, never on a spent account or while the company is
  paused; a build's full set can span two days. The tester uses Sonnet (cheaper, and a reasonable stand-in for an
  ordinary user); the analyst uses Opus. The budget is checked after the pilot's real costs are known. run.json holds
  no usage yet, so the three runs of 12-25 have none on record.

## The nightly runs

Evan asked on 2026-12-30 for simple <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> runs whenever the iPhone has free time, overnight above all (#688
c8212190988). The first night was 2026-12-30, started by hand (T-14821). Where this section and section 5 differ, this one
holds for the nights.

**What a night is for.** To find where people get stuck, in ordinary use of the newest main. It is not a gate: a run that
gives up is a finding, never a red, and stops nothing from landing.

**Goals.**
- An everyday outcome in the words of someone who doesn't know the app: what they want to see on the Home Screen, never a
  screen's or a button's name. `tools/ux_run.py check-goal` refuses a goal that uses the app's own words.
- Five types, and a night has at least one of each: by hand from nothing; a Gallery widget changed (its setting, colors,
  layout or code, a different depth each night); Python, by a tester told they are an experienced programmer; hand and
  Python together; and one goal that an earlier night's fix should have made easier.
- The other half of a night repeats goals with a fresh tester. A problem that two testers meet by themselves is worth more
  than two problems met once.
- AI goals are not part of the nights. They use Evan's key and have a count and a ruling of their own (section 7).
- A goal retires when three fresh testers in a row finish it with nothing new said. New ones come from what the Investors
  find by hand and from features that landed that week.

**Hours and order of work.** The device suite and the blind runs share one phone and one lock, so they take turns.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The nightly runs, scrolls sideways" style="--tw:823px" markdown="1">

| ET | On the phone | Beside it |
|---|---|---|
| from 1:00 AM | nothing | main's tip is chosen; the app (Release) and the phone runner are built, signed with what is there already |
| from 2:00 AM | the device suite's kept list | |
| then, to 5:30 AM at the latest | blind runs, back to back, at most 8 | each run's record is checked as it ends: faults, counts, pictures |
| to 8:00 AM | the device suite's weekly slices | one reader goes through all the night's runs together |
| 9:00 AM | free | the night's page is ready |

</div>


- A new run starts only if 30 minutes are left before 5:30. A run has a limit of 20 minutes and 90 actions.
- Two runs in a row that end with a fault of the tool stop the night; the reason goes on the board once.
- The phone goes back clean: the app under test is deleted, which takes its widgets off the Home Screen.

**Read the phone tool's log after every run** (`runner.log` in the run's folder), before anyone reads the tester's words. The
first night blamed the app for a fault of the tool's (T-14862).
- "Invoking UI interruption monitors for" or "Default interruption handler": the tool closed a question of the app's. The run is
  void; `ux_run.py` counts it as a fault.
- "error: -[UXDriver": the app or the tool stopped between the look and the tap. The answer still says "ok" and can read as a
  dead end, so whoever reads the run says a word about it. `ux_run.py` doesn't look for this line yet.
- A notification banner over the app: the tester can't tap it and Apple's test framework may swipe it away. The run is void.
- Apple's test framework can wait 60 s twice in one tap, past the 90 s our tool allows an answer. That voids a run; it doesn't
  misjudge one.

**From findings to fixes.**
1. The run's own page: tester, goal, finished or not, minutes, actions, each problem with its picture's number, the widget
   made and whether a person would keep it, and what could not be changed. Each problem is marked as the app's, Apple's or
   the test tool's. The tool's never reach the app's list.
2. A senior iOS engineer reads all of a night's runs at once, with the code open, and groups the problems by cause, not by
   screen. Several problems with one cause are one fix.
3. A cause goes to the board when two testers met it, or one was stopped by it. The line names the runs and pictures. What was
   met once waits in the night's page for a second sighting.
4. The fix's line names the goal that must get easier. The next night runs that goal again on a build with the fix; the line
   closes when a fresh tester gets through without meeting the problem.
5. Style of the app's own screens and accessibility are left out until the Investors say so (rulings of 12-29 and 12-30).
   How the widgets people make come out is in.

**How a night starts by itself.** Not built yet. What is there already does most of it:
- `tools/jobs_loop.py` calls `device_suite.py tick` every 15 minutes, and the suite knows the night's hours, the phone's
  state, the battery and the lock. The blind runs become one more job there, `ux_night`, with the same hours and the same
  "skipped, and why, once a day" row when the phone is missing or locked.
- The suite itself says "No Claude, no network", so the tester's sessions should not be started inside it. The change in
  `device_suite.py` is one: between the kept list and the weekly slices it leaves the phone alone until `ux_night` has
  finished or 5:30 has come.
- The job that starts a Claude session unattended has a pattern to copy, `tools/backlog_audit.sh`: a switch file, the
  governor asked first, a limit of tries, one message at the first failure.
- The build can't be the suite's own: that is a Debug build made with leave to renew signing. The night needs a Release
  build signed with the profiles on the Mac mini, and stops with a message if one has run out.
- `ops/ux_runs.json` allows a number of runs for each build number. Main's build number stays the same for weeks, so a nightly job
  needs a number per night instead. The ruling of 12-30 is the go for by-hand and Python runs; the number is the company's to set.
- The goals and which of them ran move from T-14821's scratch folder into one file in `ops/`.

**What a run costs.** Measured on 2026-12-30, in the record of each run (`tokens` in run.json). 18 runs with 11 goals
took 152 minutes of test, 167 on the clock.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The nightly runs, scrolls sideways" style="--tw:623px" markdown="1">

| Each run | Middle | Least | Most |
|---|---|---|---|
| Minutes of test | 8.4 | 1.6 | 17.0 |
| Minutes on the clock, with installing and packing up | 9.2 | 2.7 | 17.5 |
| Tokens written by the tester | 14,400 | 4,800 | 18,900 |
| Tokens read again from the cache | 3.7 million | 0.3 million | 6.9 million |

</div>


- Started by hand one after another, the last four runs had 20 to 30 seconds between them. Eight ordinary runs take about 80
  minutes, eight at the limit of 20 minutes about 2 hours 45. So "at most 8" fits only if the suite's kept list is done by
  2:45, and "30 minutes left" is enough for one run at its limit.
- The cost follows the actions, not the minutes: 38 actions in 8.6 minutes read 1.3 million tokens again, 75 actions in 7.0
  minutes read 3.6 million.
- **A second tester is worth the price.** Seven goals ran twice. Six ended finished, among them the cup counter, which the
  tool's fault had stopped the first time. The habits to tick off stopped both testers.

## 6. Feedback and self-improvement

- **The analyst** (a separate session with the full repository, the design guide in creative/approved.md, and the
  board) reads each batch of runs and writes one report (ops/evidence/ux/<date>/report.md). Each finding has: what
  happened (screenshots, the tester's own words), how many runs and personas hit it, the cause in the app (screen,
  file), severity (blocker: a newcomer can't finish; confusion: wrong turns or a wrong idea of the app; slow: a wait
  or extra steps; polish), and a proposed fix with its size.
- **Three sizes of fix.** (1) Small fixes inside the approved look and voice (a label, an order, a default, a missing
  hint, a shorter path) become board lines on the feature, P0 for blockers, each naming the goal runs that must
  improve. (2) Larger changes to a flow (a new step order, merging two screens) become lines with a short design note.
  (3) **High-level redesigns:** when the runs show the feature's idea itself confuses people, the analyst writes a
  redesign memo (ops/plans/ux/<feature>-redesign.md: the problem across runs, two or three different designs, which
  it recommends and why, the cost) and a decision card for the Investors. Anything that changes the app's visual
  direction or voice is gate 2 and always goes to them.
- **The loop closes on numbers.** After a fix lands, its named goals run again; the report says whether success rate,
  time, actions and the confusion it fixed got better. No improvement: the line reopens with the new runs attached.
  A per-feature trend (success rate, median time, actions, confusions per run) is kept in ops/metrics/ux.jsonl and
  shown on the site's Home.
- **The tests improve too.** The analyst marks findings caused by the harness (a missed tap, a goal that was unclear)
  as harness work, not app work. Each week the findings are compared with what the Investors found on TestFlight:
  what people found and the tester missed becomes a new goal or persona.
- **Where the Investors see it:** each batch's top findings in the 30-minute #503 update; a weekly UX summary on #503
  (per feature: the trend, the biggest problem, what was fixed); redesigns as their own decision issues.

## 7. Building with AI: Evan's test key (real money)

Edit with AI runs on the person's own Anthropic API key (F-379, documents/app/ai-edit.md), kept on the phone. Evan
offered a key for these tests (Mac mini session, 12-19 5:4x PM; ruling in log/rulings.md), which settles gate 3 for
this use only: the key serves the UX runs of Edit with AI on the company iPhone and nothing else (not the company's
own sessions, not investors/billing.json).

- **Where it lives.** Evan put it in the Mac mini's login Keychain himself at 5:4x PM 12-19 (service
  `company-ux-anthropic-key`, account `ux-tests`); it is never typed into a session, an issue, a file or a log.
- **Spending (Evan, 5:45 PM 12-19).** The UX tests may spend it until its credit runs out; the run budget (section 5)
  still paces them. When Anthropic refuses a request for credit or for the key itself, tools/ux_run.py stops every AI
  goal at once (the other goals go on), records why, and opens one request issue (tools/request_card.py, Kind:
  creative, real money) asking the Investors to add a new key in the same Keychain item; the AI goals start again
  when a run sees the key accepted, and the issue is closed with that run named. After the app's own billing message they
  start again only once that issue is closed ("No credit" below).
- **The guard.** rules/hooks/security-guard.py refuses every session's Keychain read, rightly. T-10508 proposes
  through the applier (Investor-owned: rules/) the narrowest exception: tools/ux_run.py alone may read this one item,
  only to hand it to the driver, never printing it. Evan approved exactly that in advance ("approve", Mac mini
  session 5:47 PM 12-19, log/rulings.md); a wider change needs its own approve. No tool reads the item any other way,
  and the AI goals waited until the exception was applied. The proposal, #613, asked for a second part too: asking Anthropic
  about the key from the Mac, one request for one token, before and after each AI goal. **Evan approved both parts on #613
  (12-22 1:55 PM ET, log/rulings.md).** The change was applied at 2:33 PM that day and taken back by the applier at
  11:29 PM, because its tests did not finish. Sent again as #636, it has been on main since 12-25, 7:24 PM ET (5d7193ce50).
- **The read itself** (T-11993, written 12-27). read_key() in tools/ux_run.py runs the one command the guard names
  (UX_KEY_READ in rules/hooks/security-guard.py), once, with its output captured, no input and a 30-second limit. When it
  gives no key, for whatever reason, the AI goal ends with exit 6, "could not be read from this Mac's login Keychain", and
  nothing that came back is printed: it may hold the key. goal_key() asks for it only after the Investors' hold and the AI
  goals' own count (next point). Three things for whoever changes it:
  - The guard refuses to run a tools/ux_run.py that holds the read until it is committed, and at all when the command is
    spelled another way or is there twice.
  - tests/ux_key_test.py takes the function out of the file and gives it a stand-in for the command. No test calls it.
  - **The real command has never been run**, so nothing has shown yet that it finds the item, or that macOS answers a session
    without a question on the screen. One left unanswered for 30 seconds is exit 6 too. The first AI goal shows it.
- **A go of its own** (T-13962, 12-27). An AI goal starts only when "ai_goals" in ops/ux_runs.json has runs left for that
  build number and names the ruling that gives them: an entry in log/rulings.md later than the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span>, with T-12697 or "AI
  goals" in its Affects line and no later entry about the AI goals or their key. Otherwise it is held (exit 5) before the
  key is asked for, however many ordinary runs the build has left; the hold on all runs applies as well. Each kind uses up
  its own count alone. Now (12-30): 14 on Build 26, from Evan's ruling on #688 (12-30, 9:49 AM ET), which says the
  newcomer tests may use Edit with AI with his key and stop if it runs out of credit. For these tests it replaces the ten
  requests and about $10 of #633 and #683: the key's own credit is the limit.
  **What the tool can't see:** what a ruling says, how many requests a run sends, and what they cost.
- **The two checks** (T-11993). Before: refused means the goal is not run. After: refused means the run has no verdict and
  is kept as a fault of ours, because credit that ran out on the way looks like a broken app; the AI goals stop as above.
  No answer after the run is only recorded. Both go through tools/terms_guard.py, as every request of ours to an outside
  host does, so the host's robots.txt is read first, once a day and without the key. If that file bars the question or
  can't be read, nothing is sent and no AI goal runs (exit 75).
  **Open: what that file says.** Nobody has read it for this; the tests use a made-up one. On 12-24 the security guard
  refused the command with which T-11993 was going to ask tools/terms_guard.py about it ("this command calls the
  Anthropic API directly"); nothing was sent, and it was not tried another way. The guard reads the words of a command,
  and for a script inside the checkout it looks at the file for Keychain reads only, so by reading it (not by trying)
  it would let tools/ux_run.py's own check start. The first AI goal shows both.
- **How the phone gets it** (T-11993, built 12-24). The run script hands the key to the phone's runner over the same
  link and with the same one-time word as every command, before there is a tester; the runner saves it in the app's
  own Keychain item, where the app looks for a key a person typed. Nothing is typed, launched or photographed for it.
  If it fails, no tester starts. The tester is told a key is already set up, as a person who has one would know.
  - *Why not the two ways first written here.* Typing it into the app's key field makes XCTest write the typed text into
    its result bundle and xcodebuild's log, both on the Mac's disk. A development-build launch setting needs new code in
    the app, puts the key in the app's environment, and can't take the key out again without one more launch.
  - *What it needs.* The runner reaches the app's Keychain items through a Keychain group, in
    pywidget/ios/UXDriver/UXDriver.entitlements; the UXDriver target alone has it. The shipped app, its extensions and
    its test target are unchanged.
  - *Taking it out.* The item carries a mark of ours. The runner deletes only an item with that mark whose key is still
    the one handed over: at the end of the run, at its time limit, after 5 minutes without a word from the Mac, and for
    a runner that was killed, at the next run's start, before anything else (iOS keeps Keychain items when an app is
    deleted). A key the app already holds that isn't ours may be a person's: it is left, and the run ends. run.json says
    what became of the key, never the key. When the runner can't reach the app's items it deletes the copy it saved in its
    own; if that fails it tries again at the end and at the next start. An earlier run's key that would not go at the
    start is tried again at the end too. A hand-over that fails keeps no evidence, unless our key may still be on the
    phone, or an earlier run's was there at the start: then run.json is kept, as a fault of ours.
  - *The tests' fake phone never gets it.* The fake phone skips the Investors' hold, so tools/ux_run.py settles that before
    it asks for the key, and gives it a made-up one (goal_key). No test calls the function that reads the real key, and
    tests/ux_key_test.py checks both.
  - *Where it can go.* Only to this Mac's own loopback addresses or an address of the phone's cable tunnel (IPv6, fd00::/8),
    each written as a plain number and a port. Any other form is refused before anything is sent.
  - *What the tester can see: the last four characters.* The app's key screen shows them for a saved key, as it does for
    everyone. They are taken out of the run's texts (the steps, the notes, the tester's last words, run.json), after a scan
    for the whole key. **They can still be in a screenshot**, and the texts miss them when the tester writes them another
    way, with spaces between them for instance. So a picture of the app's key page never goes to git: the evidence folder
    is ignored (ops/evidence/ux), and whoever commits from it looks at each picture first and leaves that one out. The
    pictures also go to Anthropic in the tester's session, as every screenshot does. **Evan is told this before the first
    AI goal runs.**
  - *Not proven yet.* **No key has been handed over on a phone**, and a Simulator run of it has not been tried either. It
    compiles for the Simulator (12-24, 9:43 AM ET, and with the review's fixes 10:35 AM; exit 0). The first build's log shows Xcode signing the runner app itself, not
    only the test bundle, with this target's entitlements file, and it filled in our team's prefix. But a Simulator build
    gets the group in a separate list and its signature holds none, so `codesign -d --entitlements` reads back empty.
    **Settled 12-25:** the runner signed for the phone holds the app's group (`codesign -d --entitlements` on
    UXDriver-Runner.app). Without the group the runner answers "unreachable", and no tester starts.
  - *The build for the phone* needed no new entry in the Investors' Apple developer account (12-25: built without
    `-allowProvisioningUpdates`, exit 0, this Mac's list of profiles unchanged). #631's approve covers another
    test program and the App Group only. If a later build asks for a sign-in, a new entry or a price, the work stops there
    and goes to the Investors. So no build of it passes `-allowProvisioningUpdates`, which lets Xcode change the account;
    `tools/xc_run.sh --device` passes it today, so it can't be used for this as it is.
- **No key in any picture or record.** The key field is masked; the run script takes no screenshot of the key step,
  and before a run's evidence is kept it scans every note and the app's log for the key (and for "sk-ant-") and drops
  the run if it appears. The evidence is committed only after that scan.
- **Pro** (T-14947, 12-30). Edit with AI needs Pro; a run turns on the tester build's own switch, never a purchase. The
  tester build is the app built for Debug, which compiles in Settings > Developer mode > Unlock Pro. Before the key, the
  phone runner opens the app, turns it on and closes the app again. Goals without --ai run on a Release build, which has
  no such switch: pywidget/ios/scripts/check_tester_pro.py fails a Release build that holds it (its one opening,
  PW_INTERNAL_TESTFLIGHT, is upload.sh's and is not set for these tests). tools/ux_run.py refuses (exit 2) an AI goal on
  a build without the switch, and any other goal on a build with it. **Not yet tried on a phone.** A tester on the
  Debug build also sees the rest of Developer mode, and it is slower than Release, so its times don't compare.
- **Running an AI goal** (T-14947). The goals are in **ops/ux_goals.json**: 18 reruns of 12-30's night and seven AI goals
  ("ai": true). `--run` is a goal's id; `--goal` is its "goal" with the file's "closing" appended. Both builds come from
  one clean copy (pywidget/ios/Vendor copied in, then `xcodegen`), into a scratch folder F, with the team id of the phone
  builds, and `tools/xc_run.sh <task> --here --out F/<log> --` before each (never --device: see "The build for the
  phone"):
  - runner: `-scheme UXDriver -destination generic/platform=iOS -derivedDataPath F/dd ... build-for-testing`
  - plain app: `-scheme PyWidget -configuration Release ... -derivedDataPath F/dd-app build`
  - tester app: the same with `-configuration Debug -derivedDataPath F/dd-ai`

  Then, from the main folder: `python3 tools/ux_run.py run --run r1-ai-1-make --persona new --ai --goal "..." --app
  F/dd-ai/Build/Products/Debug-iphoneos/PyWidget.app --bundle app.pywidget --commit <sha> --xctestrun
  F/dd/Build/Products/<the .xctestrun> --max-actions 90`. It needs a go of its own ("A go of its own" above).
- **No credit** (T-14947). Only the tests that use the key stop; the others go on. One request issue is made ready for
  the Operator to post (ops/requests/ux-ai-key-N-card.md). The tool learns it two ways. Anthropic refuses the one-token
  check (claude-sonnet-5-6, the app's standard model): before a run, it is not started (exit 6); after one, it has no
  verdict (exit 1). Or the app shows its billing message during an AI goal: that goal has no verdict and the exit is 7.
  One token can be answered where an edit is refused, so after the second kind the AI goals stay stopped, with no question
  asked, until the request is closed. **After a "no" to it, run no AI goal**: closing the issue <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> the tool's stop, and
  keeping to the no is the Operator's job.

## 8. Limits

- An AI tester is not a person. It finds dead ends, unclear words, missing cues, extra steps and slow moments well; it
  judges feel, delight and real confusion poorly, and it already knows iPhone conventions. It adds to the Investors'
  TestFlight sessions; it never replaces them.
- The app was built by Claude workers and the tester is Claude; the clean room cuts most shared context, not all of it.
- No outreach, no real customers. The phone has no Apple account (#562), but it is signed in to Game Center, and iOS's
  widget list shows the local weather: such pictures are never committed (section 4).

## 9. Steps

1. **T-10496 lands** (device runs, the device lock).
2. **The driver and the clean-room tester** (T-10508): the phone runner, tools/ux_run.py, the goal check against the
   string catalog, the evidence folder. Done when its own test drives a fixture app through a scripted goal.
   **Built 12-22; first runs on the company iPhone 12-25** (step 3). The phone runner is the company's own
   (pywidget/ios/UXDriver, not WebDriverAgent). It has no target app, so starting it leaves the build under test in place,
   and it answers only commands that carry the run's one-time word. A run's record names the build it tested (version,
   build number, commit), and a run where the phone, the phone tools or the tester failed is kept apart, with no verdict
   (the tester's own count of its calls must match the phone tools' record). tests/ux_run_test.py drives a made-up phone on
   the Mac with a stand-in tester. The Investors' hold (#503 c7898957533) is in the code: tools/ux_run.py refuses every run
   but that made-up phone's unless ops/ux_runs.json says "on": true, names the Investors' go and has runs left for that
   build number. The go is an entry in log/rulings.md later than the hold whose Affects line names the blind phone tests
   (T-10509, T-12022, or words such as "blind iPhone tests"), with no later entry naming them too. It checks which entry is
   named, not what it says, so whoever switches it on reads the go first.
   **Confirmed on the phone, 12-25:** the build installs, the runner answers over the cable, and taps, typing, swipes and
   Home work in the app and on the Home Screen. In all three runs the tester's count of its calls matched the record (77, 59
   and 79) and run.json names no fault. **How the real claude ends its phone tools:** each run found the mark that they were
   asked to end, so the mark stays as it is.
   **Not confirmed:** which way they were asked (the end of their input, an INT or a TERM; the mark doesn't say, and the
   tool itself sends a TERM once claude has ended), a run that ends at its 20 minutes, and a real AI goal. A run without the
   mark is still a harness fault with no verdict: it says "the phone tools were killed, or left no word that they were asked
   to end".
   **Faults of the tool seen in these runs** (none mended on 12-25): the picture after typing had no keyboard in
   all seven typing steps, and in six of them the next picture has it; after the seventh, another screen opened (T-13244;
   mended 12-30: the test framework puts the keyboard away while it types, and the picture was taken before it was back.
   The runner now watches for 2 s after typing; on the company iPhone SE the keyboard was there after four typings of
   four). Found and mended with it: the iPhone has no SIM, its status bar switches between "No SIM" and "SOS only", and the
   tool took that for a change of the screen, so dead_ends stayed empty and slow_waits gave the bar's timing. The
   runner now leaves the bar out. The dead_ends and slow_waits of every run before n1-05-counter (12-30) can't be used.
   **The heaviest one (T-14862, mended 12-30): the tool pressed Cancel in the app's own questions.** Every touch was asked of
   the Home Screen's app. The test framework takes an alert of another app for an interruption, presses its Cancel, and
   sends the touch to the page behind, while the record says "button 'Create'". On 12-30 all six taps on Create in two runs
   made nothing, and I first reported that as the app's fault. A touch, a swipe or typing is now asked of the app in front,
   and of the Home Screen only when that is in front or iOS asks something of its own; "aimed" in each step says which.
   A question the framework still answers by itself is a harness fault, found in the runner's log, and every run keeps that
   log. Before a silent tap is called the app's, read it. The time inside a tap now covers a wait for the app to come to
   rest, not the Home Screen, so action_ms before and after this mend don't compare.
   A run starts on whatever the last one left (T-13242). Two steps took 64 s each and were not called slow, and waits used up
   the 60 actions: since 12-30 a wait is free, and run.json lists every step over 15 s in slow_steps, with the part spent
   inside the action itself, and the tester's tokens (T-13243). Why those two took 64 s is still not known: the time was
   inside the tap, where XCTest waits up to a minute for the app to be idle, so the app may have been busy.
   AI goals (`--ai`)
   check the key first and again after the tester, turn Pro on in the tester build and hand the key to the app through the
   runner, stop when Anthropic refuses it or the app shows its billing message, and prepare one request for a new one
   (section 7), all of it tested against a made-up Anthropic and a made-up phone (tests/ux_key_test.py,
   tests/ux_run_test.py). Since 12-27 the tool can read the real key too (T-11993). No AI goal has run yet: each needs an
   Investor's go, and the first one is also the first try of that read (section 7).
   **The tool holds an AI goal by itself** (T-13962, 12-27) until ops/ux_runs.json gives AI goals a count of their own on that
   build, with the ruling behind it; ordinary runs left on the build don't start one (section 7).
3. **The pilot** (T-10509). Evan approved twelve runs on 12-25 (#648, option A): three on Build 25, then nine (3 goals x 3
   personas) on Build 26.
   - **Done 12-25, 12:37 PM to 1:01 PM ET: the three on Build 25**, one persona each: a ready-made countdown (careful, gave up
     at its 60 actions), two lines of Python (python, done), a widget made with blocks (new, gave up at 58). An
     earlier try, at 4:35 AM, was refused by the tester's own safeguards before its first action; Evan approved new
     instructions, and that run isn't counted (#651). Evidence: ops/evidence/ux/2026-12-25/.
   - **Waiting: the nine on Build 26.** Build 26 is not started, and nothing is prepared for it, until an Investor says so
     (an Investor, #503 c8072637920, 12-25). It comes after the rows of ops/plans/builder-ready.md. The widget is
     put on the Home Screen beforehand, so that the test measures editing ("After the rows" there); the tool can't do that
     yet, as each run starts by deleting the app, and its widgets with it. How to run them: ops/plans/T-10509-handoff.md.
   - **Then:** the analyst's report (ops/evidence/ux/pilot/report.md) and a comparison with the Investors' TestFlight
     findings, posted on #503 with a recommendation to keep, change or stop. Evan decides.
4. **If kept:** the goal library for every Full feature, the cadence jobs (build, nightly, after-fix), ux.jsonl and the
   Home trend, Light runs, and the AI goals with Evan's key (section 7).

Log of level changes: 12-19 5:4x PM, the table above (Operator, from Evan's words).

## Coverage

Wrenna, 12-30 (T-14824), for an Investor's ask on #688 (1:43 AM ET). A **run** is one tester trying one goal once. "n1"
goals are the first night's eleven (12-30, T-14821); "n2" goals are new. Where this differs from sections 2 to 5, it is a
proposal. How a night runs is in "The nightly runs".

- **The full round:** 20 goals, each given to one kind of user, plus three goals also tried by a second kind: **63 runs**.
- **Done:** 17 that count, from 18 run on night 1. **Left: 46**, about 7.7 phone hours.
- **Nights left:** **6** at 8 runs a night, or **2** if the device tests give up the phone as on night 1. None starts by
  itself yet.
- **Not reachable by this tester:** feel, motion, the Lock Screen, sharing between people, buying, iPad.

### After night 1 (Wed 12-30, 3:53 to 7:29 AM)

18 runs of the eleven n1 goals on the SE: **15 finished, 3 gave up.** One give-up was our test tool's fault: it pressed
Cancel in the app's own questions in n1-05's first run. It was mended that night and the goal then finished, so 17 runs
count. The other two give-ups are both testers of the habits list (n1-02).

- **Tried:** first launch and new project; making by hand; the Python editor; hand and Python together; web data in
  Python; weather without code; changing Gallery widgets (words, colors, layout, a setting, code); putting a widget on
  the Home Screen; a tap on it (cup counter, dice).
- **Fails:** a list ticked off on the Home Screen (0 of 2).
- **Not tried yet:** rings, color sets, time of day; web data without code; calendar permission; tidying projects; saving
  to a file and back; History; Pages; Edit with AI; the person who codes on no-code goals; Settings, Shortcuts and Siri (no
  goal); anything that happens later (the next day, a widget updating itself).
- "Finished" is the tester's verdict, read against the pictures in night-1.md. The earthquake numbers were not checked
  against the source. Pictures: ops/evidence/ux/2026-12-30/.

### 1. Parts of the app against goals


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 1. Parts of the app against goals, scrolls sideways" style="--tw:1222px" markdown="1">

| Part | Goals | Night 1 | Gap or limit |
| --- | --- | --- | --- |
| First launch, new project; grouping, renaming, deleting | n1-01 to 06, 08; n2-07 | launch and new project only | |
| Making by hand: words, symbols, colors; arranging parts | n1-01, 02, 03, 08, 10 | tried | |
| Lists; buttons and saved numbers | n1-02, 05, 09 | list fails; counter and dice work | |
| Rings and bars; a color set; changes by time of day | n2-04, 01, 05 | no | charts, shapes, photos, maps, QR codes: **no goal** |
| Web data, without code / in Python | n2-03 / n1-04 | Python only | |
| Phone data and permission questions | n2-06 | no | steps: Python only. Location: the picture would show where we are |
| Python editor: write, run, errors | n1-04, 05, 06 | tried | |
| Hand-made widget with some Python | n1-08, 09 | tried | |
| Gallery: find, get, add, and change what you got | n1-07 words and colors, 09 code, 10 layout, 11 setting | tried | |
| Sizes | small: most goals; medium: n2-01 | medium and large seen once (n1-02) | large: **no goal** |
| Home Screen: add a widget; its settings | all n1 but 06; n1-11 | tried | |
| Changing a placed widget; History (an old version back) | n2-02 | a city setting only (n1-11) | hours or days later: can't be seen |
| Saving to a file and bringing it back | n2-08 | no | backup of everything at once: **no goal** |
| Pages (full screens inside the app) | n2-09 | no | |
| Settings (the editor's too); Shortcuts and Siri | none | no | **no goal** |
| Edit with AI | ai-1 to 3 | no | needs a go-ahead (section 3) |
| Layouts tab (planning the Home Screen) | none | opened in passing | held by section 2; its doc says it is now built, so ask Evan |
| Lock Screen widgets; iPad and extra large size | none | no | can't: locking ends the run; we have an iPhone SE only |
| Shared widgets between people; buying Pro | none | no | can't: the phone has no Apple account |
| Keys (not built), launcher widgets (off) | none | no | nothing to test yet |

</div>


### 2. Kinds of user

**Scope goals by kind; don't give every goal to every kind.** A goal that asks for code, given to someone who can't code,
mostly tells us they can't code. Every goal times three kinds times three runs is 180 runs. On December 25 the two biggest
problems hit all three testers, but each had a different goal, so we don't yet know what the kind changes. The check:
n1-01, 07 and 10 (no code) also run as the Python programmer. If that finds nothing new, drop it; if it does, widen it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 2. Kinds of user, scrolls sideways" style="--tw:903px" markdown="1">

| Kind of user | Tester setting today | Goals | Runs |
| --- | --- | --- | --- |
| Python programmer | `python` | n1-04, 05, 06, n2-09 | 10 |
| Creative, doesn't code | `new`, or `careful` where night 1's goal says so | n1-01, 02, 03, 07, 10, 11, n2-01 to 08 | 38 |
| A mix of hand and code | `python` | n1-08, 09 | 6 |
| Describes it to AI | `new` with the AI switch | ai-1 to 3 | 9, separate |
| Extra check across kinds | `python` | n1-01, 07, 10 | 9 |

</div>


The tool has no true "creative" or "mix" tester. Two one-line settings in tools/ux_run.py would help (Odalys's to add):
"likes making things look nice, never wrote code" and "has copied bits of code, can't write it". `large-text` waits (12-29).

### 3. Goals

**Night 1's eleven, reused** (short form; the full words are with T-14821). "Home" means the Home Screen.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 3. Goals, scrolls sideways" style="--tw:951px" markdown="1">

| Goal | In the tester's words | Done when the picture shows | Night 1, finished |
| --- | --- | --- | --- |
| n1-01 | "Days left until my trip on March 14, 2027, on my home screen, no code" | the right number on Home | 1 of 1 |
| n1-02 | "Water, reading and a walk as a list I can tick off" | three items on Home, one ticked there | **0 of 2** |
| n1-03 | "Today's weather in Lisbon with a sky picture" | real weather (not typed in) and the picture on Home | 2 of 2 |
| n1-04 | "How many earthquakes in the past day, and where the biggest was" (Python) | both, matching the source, on Home | 2 of 2 |
| n1-05 | "Count my cups of coffee with one touch" (Python) | 2 on Home after two touches; "tomorrow" is not tested | 1 of 1 (and the tool's fault) |
| n1-06 | "A friend's three lines fail; mend them" | the right number of days printed | 1 of 1 |
| n1-07 | "Something ready-made: my words, dark green, yellow letters" | all three on Home | 2 of 2 |
| n1-08 | "Day of the year: built by hand, the number from Python" | title and right number on Home | 2 of 2 |
| n1-09 | "Make the ready-made dice roll 1 to 20" | code says 1 to 20 and a roll over 6 on Home | 1 of 1 |
| n1-10 | "Ready-made date: add a heart and Call Mom, date below" | that layout on Home | 1 of 1 |
| n1-11 | "Lisbon time on my home screen, then change it to Tokyo" | Tokyo on Home | 2 of 2 |

</div>


**n1-02 is a gap in the app, not in the budget.** One tester took the ready-made habit widget, which can't tick on the
Home Screen. The other built by hand, spent about 40 actions on one ticking row and ran out at 90. Its third run waits
for a fix.

**Nine new, for the gaps a newcomer is likeliest to hit** (other "no goal" parts wait). Most end inside the app.
All nine pass the tool's wording check (12-30; n2-09 first named one of the app's buttons and was reworded). After night 1,
n2-02 no longer asks for the Home Screen and n2-08 starts from a ready-made thing: a widget built by hand from nothing took
70 to 90 actions, which left no room for their later steps.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 3. Goals, scrolls sideways" style="--tw:724px" markdown="1">

| Goal | In the tester's words | Done when |
| --- | --- | --- |
| n2-01 | "Make a wide block, twice a small one: today's date on the left, Call Mom on the right, in colors that go together that you didn't pick one by one. No code." | medium size, both sides readable, one color set |
| n2-02 | "Make something that says Happy Monday, no code. Then change it to say Happy Friday. Then get the Monday one back without typing it again." | the app shows Monday again |
| n2-03 | "Show how many earthquakes there were in the past day, from (n1-04's web address). No code." | the number matches the source |
| n2-04 | "You've read 120 of 300 pages: show a ring of how far you are, no code. Then you read 30 more." | the ring shows half |
| n2-05 | "A square that says Good morning before noon and Good night after 8 PM. No code." | both rules set. **Needs a check by hand first** (not done): can it be made without code at all? It does not run until then |
| n2-06 | "Show what's next on your calendar. No code." | permission answered; an event, or "none", shows |
| n2-07 | "Get three ready-made things. Put two in a group named Morning, name the third Kitchen, then throw one away." | the group, the name and the removal show |
| n2-08 | "Take something ready-made, save it as a file on this phone for a friend, don't send it. Delete it, then bring it back." | it is back, the same as before |
| n2-09 | "A full screen inside the app with one big button that counts your push-ups. Write it yourself in Python." | the screen counts to 3 |

</div>


**Edit with AI, a small separate set.** ai-1 "describe flowers around today's date"; ai-2 "describe how warm Lisbon is now";
ai-3 "ask for a ready-made widget to look calmer and say Call Mom". Evan's ten approved requests (about $10) belong to
T-12697, so **these need a new go-ahead.** At a guessed two requests a run and about $1 a request (the approval's figure, not
measured): about $6 for one run each, $18 for three. Ask for one each first, measure, then decide.

### 4. How many runs, and how many nights

**Why three runs a goal.** One run can miss a problem. If a problem hits 1 user in 2, one run misses it half the time and
three runs 13% of the time; if it hits 1 in 3, 67% and 30%. Jakob Nielsen found that one tester hits 31% of problems on
average, and advised at least 3 users of each kind when there are three or more kinds
([NN/g, March 18, 2000](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/), read 12-30). He meant
different people. Our testers are one AI model, so repeats find less than this: treat these figures as a best case.
Night 1 still paid for its second testers: seven goals ran twice, and second testers met things the first had not (a
weather error nobody can read; a ready-made quote whose words can't be changed).

**What a run took on night 1:** 18 runs, 152 minutes of test and 167 on the clock. The middle run was just over 8 minutes of
test and 9.2 on the clock; the longest 17.0 of test. **Plan on 10 minutes a run**, worst case 23 (the 20-minute limit and
setup). The middle run's tester wrote 14,400 tokens and read 3.7 million again from the cache.

**Actions: keep 90**, not section 3's 60 (the tool's own default is still 60, so it must be passed). 13 of the 18 runs
used more than 60, and 10 of the 15 that finished. Finished runs used 13 to 22 actions from the first press of Home on.
n1-03 is tight (83 and 90).

**What is left:** 16 runs of the n1 goals, 18 of n2-01 to 06, 3 of n2-07 to 09 and 9 across kinds: **46 runs**.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 4. How many runs, and how many nights, scrolls sideways" data-n="2 3" style="--tw:445px" markdown="1">

| What limits a night | Runs a night | Nights for 46 |
| --- | --- | --- |
| "The nightly runs": blind runs between the device tests (back on since 7:34 AM, 12-30) | 8 | 6 |
| Device tests off for a whole night, as on night 1 (about 4 hours of phone) | 24 | 2 |

</div>


**Plan on 8**; 24 is the company's choice to make for one night if the findings are wanted sooner. Re-runs after fixes
come on top.

**Before night 2:** raise the run limit in ops/ux_runs.json. It allows 24 on build number 26 and 19 are used (18 runs and
one that never began), so it would stop after five. Build the app from a clean copy: night 1's first app mixed two
commits.

**Night 2 runs, in this order** (four repeats, four new; the first five fit the limit as it stands):


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 4. How many runs, and how many nights, scrolls sideways" style="--tw:547px" markdown="1">

| Order | Goal | Why |
| --- | --- | --- |
| 1 | n1-04, third run | its console message now names what to use (mended after night 1's build; no tester has seen it) |
| 2 to 5 | n2-07, 09, 08, 06 | tidying, Pages, saving to a file and calendar permission have had no run |
| 6 | n1-10 | a Gallery widget's layout: one run so far |
| 7 | n1-09 | a Gallery widget's code (hand and Python): one run so far |
| 8 | n1-03 | the night's goal built by hand from nothing; both testers got there with little room to spare |

</div>


The other n2 goals come after: most are hand-building goals, which the simpler Builder will change.

**The smaller round:** the eight core goals, n1-01, 02, 04, 05, 07, 08, 10, 11, three times each. 13 of its 24 runs are
done, so 11 are left (one is n1-02's, after its fix).

### 5. When a problem counts, when it is solved, what runs again

- **Done** is judged from the final picture and the right value, not from the tester saying "done".
- **A problem counts** as "The nightly runs" says: two testers met it, or it stopped one. A crash or lost work counts
  after one run if the pictures or code confirm it. A fault of the test tool never counts.
- **Fix the cause:** group problems with one cause and name one fix for it (an Investor's ask).
- **Solved:** the board line closes as "The nightly runs" says, when one fresh tester gets through without meeting the
  problem. We call it solved with confidence only after more: seen in 2 or 3 runs of 3, three clean runs; seen once in 3,
  five, and even then luck could explain it 13% of the time.
- **A goal runs again:** after a fix for it; when a change touches the screens it uses; otherwise not until the next full
  round. When the simpler Builder lands (approved 2:11 AM, 12-30), repeat n1-01, 02, 03, 08, 10 and n2-01 to 05.
- Each run records its commit, since main changes between nights.

**The widgets made** (an Investor, 1:48 AM). The reviewer scores each from its picture: shows what was asked; the value is
right; nothing cut off, overlapping or unreadable; the tester says they would keep it. One line on style. For Gallery
widgets, also list each change that could not be made. The app's own looks stay out unless they stop somebody.

### 6. What AI testers can't tell us

- How it feels: delight, patience, boredom, trust, whether they would return or pay.
- Motion and touch: it sees still pictures, can't pinch or hold-then-drag, and has no finger that hides things.
- What a true beginner does: it knows iPhones and Python well, and is the same AI family that built the app.
- How often a problem happens among real people (our counts are not rates), or what happens the next day.

**Questions for a person to ask testers** (drafts; the company contacts nobody):

1. After one minute, what did you think this app was for? Is there anything here you would pay for?
2. Make something you want on your Home Screen (watch, don't help). Where did you stop, and why?
3. Did any wait feel too long? Was anything hard to touch or drag? Do you like how your widget looks?
4. A week later: is it still there and still right? Did you open the app again, and for what?
{% endraw %}

</div>
