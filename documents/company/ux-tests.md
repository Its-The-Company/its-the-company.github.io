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

**What a run costs.** Measured on 2026-12-30, in the record of each run (`tokens` in run.json). The first four runs took 4, 8, 11
and 17 minutes of test and 4 to 17 minutes on the clock, with about one minute between runs.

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
  when a run sees the key accepted, and the issue is closed with that run named.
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
  its own count alone. Now: ten on Build 25, from Evan's answer on #633 (12-24, 8:47 AM ET), and none on Build 26. His
  answer names no build; Build 25 is the company's choice, as these ten come before the next build.
  **What the tool can't see:** what a ruling says, how many requests a run sends, and what they cost. Evan approved ten
  requests and about $10, so whoever runs T-12697 counts the requests and stops at the first of the two.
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
    for the whole key. **They can still be in a screenshot**, which is committed with the evidence, and the texts miss them
    when the tester writes them another way, with spaces between them for instance. They also go to Anthropic in the
    tester's session, as every screenshot does. **Evan is told this before the first AI goal runs.**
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
- **Pro.** Edit with AI needs Pro; the run uses a development build's test switch for Pro, never a purchase.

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
   check the key first and again after the tester, hand it to the app through the runner, stop when Anthropic refuses it
   and prepare one request for a new one (section 7), all of it tested against a made-up Anthropic and a made-up phone
   (tests/ux_key_test.py). Since 12-27 the tool can read the real key too (T-11993). No AI goal has run yet: each needs an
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
{% endraw %}

</div>
