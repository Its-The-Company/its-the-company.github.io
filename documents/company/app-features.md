---
layout: "default"
title: "The app queue as features (T-4116)"
section: "documents"
description: "Ines with Idris, 2026-11-12. Two sittings: lane a until 11:10 AM ET, where the session stopped at the usage limit, and lane b from 1:23 PM ET. Ask: Investor an Investor #41 c6814024711 (10:58 PM ET 11-11: the app is\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/app-features.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 22 · Thu Nov 12</span><span><code>ops/plans/app-features.md</code></span></div><h1>The app queue as features (T-4116)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines with Idris, 2026-11-12. Two sittings: <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a until 11:10 AM ET, where the session stopped at the usage limit,
and lane b from 1:23 PM ET. Ask: Investor an Investor #41 c6814024711 (10:58 PM ET 11-11: the app is early in its
building, not in polish; restructure the app lines into bigger changes that run quicker and show the constructive
approach) and an Investor #41 c6814286499 (11:13 PM ET 11-11: build a way to merge tasks so fewer iPhone tests are
needed). Part of T-4092. It builds on ops/plans/task-process-redesign.md (T-4122), section 4.1.

The list is data: ops/plans/app-features.json. Its check is ops/plans/app-features-check.py, which reads the board
and the audit's ledger and fails on a judged line that sits in no feature, a line in two, a step that left the
board without a tick, and a target path that does not exist. A step ticked after the list was written is done, not
a fault: the script counts and names it (changed at closing, 6:4x PM ET 11-12; before that it failed on the first
step anyone finished). Every count here is that script's output at 1:3x PM ET 11-12 unless a line names another
source. Sections 1 and 2 are its `--table` and `--md` output and go stale as steps finish; run the script for the
live list.

**Updated 12:5x AM ET 11-14 (Ines, T-4413).** The audit has judged 45 more open app lines keep since the list
was written. 40 of them are now steps of the feature they belong to, and 5 are listed outside with a reason
(section 8). The table in section 1 and all of section 2 are the script's output at that time. The counts in the
prose of sections 0, 1, 3 and 5 are still those of 11-12.

**Corrected 9:4x AM ET 11-14 (Idris, T-4194), for Ines.** Ten of the 85 names under "Test classes for a step"
were test files, not XCTest classes (`grep -rn "class .*: XCTestCase" pywidget/ios` holds no class by those
names), so as `-only-testing` values they ran nothing. Each is now the class or classes its file declares or
extends, on seven cards (2.1, 2.2, 2.3, 2.5, 2.8, 2.9, 2.10); all 85 names are classes now. Six of the ten files
only add methods to BridgeTests, so four cards that did not name it now do (2.1, 2.3, 2.5, 2.10): a step there
runs all 170 BridgeTests methods where the file held 4 to 27 of them. That costs run time, not coverage, and is
yours to weigh; the session tool still takes a file's name and runs only that file's tests. Four lines the check
showed as judged and in no feature are placed: T-4415, T-4416 and T-4417 in T-4181 (each line's own Links field
and its ledger row say so), and T-3675 in T-4185 (from T-3664; its ledger row owes it a fresh read, since it may
be a tick). The reasons are in the JSON under "placed". Only those lines of sections 1 and 2 changed; the rest
is still the 12:5x AM output. The list holds 250 steps and the check shows no fault.

**Dated line, 3:19 AM ET 12-10 (Ines, T-6256): no phone proof gates a feature.** an Investor, #325 c7266537020
(8:54 PM ET 11-29, recorded in `log/rulings.md`): the Investors install and test each new TestFlight build, so
no formal phone test blocks work. Where this page says a feature's done condition is seen "on the iPhone", or a
merge point carries "one iPhone run", read: on its tests and the iPhone 17e Simulator. What is worth trying on a
phone goes on the Investors' TestFlight list (#422), which holds nothing up. The "where" of ten features in
ops/plans/app-features.json says so (T-4181, T-4185, T-4188, T-4191, T-4193, T-4476, T-4477, T-4478, T-5796,
T-5797), and `tools/feature_session.py packet` prints the done condition that way.

## 0. In five lines

1. **The open app lines are now 14 features.** 206 of the 300 open app lines sit inside a feature as its steps.
   Each feature has one owner, one reviewer, and a done condition a person can see on the iPhone.
2. **Nothing was deleted or reworded.** Every step keeps its ID, text and citations. It now names its feature in
   its Links field, so the board shows 14 pieces of the app being built and what is left in each.
3. **Proposal: a feature is built in long sessions with a commit per step.** Each step is checked on the Mac by
   the test classes its card names. No step has its own iPhone run, merge or review line.
4. **A session's end is the merge point: one review, one iPhone run, one merge.** A session takes ten steps at
   most. What it committed merges as one piece, and the next session starts at the first open step.
5. **187 of the 206 steps are code. As lines they are 187 merges. As features they are 27 at the fewest.** Three
   build lines (T-4194, T-4195, T-4196) make it run. Until T-4194 is on, by 11-18, steps run one at a time as
   today. Idris read the proposal against the build tools and corrected four points; they are marked in 3.2.

Order within the Builder and premade lines (T-8134, an Investor #325 c7606012828 and c7606721944, 12-10): every open feature line is P0, most-needed first; the counts and order are in ops/plans/premades-builder.md, "Order: widgets that need it".

## 1. The 14 features


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The 14 features, scrolls sideways" data-n="1 5 6 7" style="--tw:691px" markdown="1">

| # | Feature | Owner | Reviewer | P | Steps | Held |
|---|---|---|---|---|---|---|
| 2.1 | T-4180: Every premade widget draws on the iPhone | Idris | Pernille | P0 | 22 | 1 |
| 2.2 | T-4181: Widgets refresh on their own and by a tap | Idris | Pernille | P0 | 38 | 3 |
| 2.3 | T-4182: A failing widget says so and can recover | Idris | Pernille | P1 | 25 | 0 |
| 2.4 | T-4183: The Gallery shows, previews and opens every premade | Idris | Pernille | P1 | 15 | 0 |
| 2.5 | T-4184: A person's own script becomes a Home Screen widget | Idris | Pernille | P1 | 19 | 1 |
| 2.6 | T-4185: Launcher widgets open the apps a person chose | Idris | Pernille | P1 | 16 | 0 |
| 2.7 | T-4186: The editor completes code, shows errors and previews | Idris | Pernille | P1 | 19 | 3 |
| 2.8 | T-4187: Scripts run, ask questions and stop cleanly | Idris | Pernille | P1 | 12 | 1 |
| 2.9 | T-4188: Location, steps and notifications work in scripts and widgets | Idris | Odalys | P1 | 18 | 3 |
| 2.10 | T-4189: Scripts reach any https service through iOS | Pernille | Idris | P1 | 12 | 1 |
| 2.11 | T-4190: Settings and Pro: buy, restore, themes | Idris | Odalys | P1 | 21 | 1 |
| 2.12 | T-4191: VoiceOver and large text work on every screen | Idris | Maren | P2 | 6 | 0 |
| 2.13 | T-4192: Python in the app: smaller bundle, installable packages | Pernille | Odalys | P1 | 9 | 3 |
| 2.14 | T-4193: TestFlight builds and the App Store page are ready | Ines | Odalys | P1 | 18 | 7 |

</div>


The table is the script's `--table` output at 12:5x AM ET 11-14 (T-4413): 246 steps, 226 of them open. What
follows, down to the list of shared Targets, is the count of 11-12, kept as written; section 8 has the count of
11-14.

Where the 300 open app lines are (the script's default output):

- 206 are steps of a feature: 201 that the audit judged keep or rewrite, and 5 written today after the audit had
  judged the app queue (T-4199, T-4201, T-4202, T-4203, T-4205). Each of the five comes from a step of a feature
  and sits in that feature; the reason is in the JSON under "added".
- 11 are listed outside a feature, each with its reason (section 4).
- 5 the audit marked remove or merge (T-0067, T-2267, T-2456, T-2496, T-3675). T-4101 applies those.
- 76 are review lines the audit has not judged yet (T-4098), and 2 are plan lines: this one and T-4124.

Of the 206 steps: 136 build, 27 fix, 22 test, 7 release, 5 plan, 4 research, 2 docs, 1 runtime, 1 ios, 1 design.
24 are held. 43 belong to a worker who is not the feature's owner (section 3.2, point 8).

Between the two sittings five steps were finished and ticked (T-3757, T-3798, T-3784, T-3565, T-2282) and left the
list, and the five new lines above joined it. The total stayed at 206.

Features that share a Target (one path equal to, or inside, the other). Such a pair is not built at the same time;
every other pair can be built side by side:

- T-4181 and T-4189: `pywidget/ios/App/Runtime/_pywidget_runtime`
- T-4182 and T-4186: `pywidget/ios/Shared/RunLog/TracebackFold.swift`
- T-4183 and T-4187: `pywidget/examples/tip_splitter.py`
- T-4186 and T-4188: `pywidget/ios/App/Runtime/pywidget`
- T-4186 and T-4189: `pywidget/ios/App/Runtime/pywidget`
- T-4187 and T-4188: `pywidget/ios/App/Device/PromptDesk.swift`
- T-4188 and T-4189: `pywidget/ios/App/Runtime/pywidget`
- T-4190 and T-4191: `pywidget/ios/App/Store/ProPaywallView.swift`

## 2. Each feature's card and checklist

The card is what T-4122 asks every task to carry: a done test, the files it targets, the commit it was written
against, and who made it. For a feature the done test is `seen:`, what a person sees on the device, with the
evidence that shows it. "Test classes for a step" are the classes a session runs after a step that touched that
area. A session takes a feature's open steps P0 first, then in the order listed.

### 2.1 T-4180: Every premade widget draws on the iPhone

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Pernille. **Priority:** P0.
- **Done when:** `seen:` on the iPhone, each of the twelve premades, placed on the Home Screen, draws its own content in light and dark in every size it offers, the Lock Screen sizes included; a premade placed before the app was ever opened draws too.
- **Seen on:** the iPhone 17e Simulator, then the next TestFlight build on the Investors' iPhone, where the fault was seen.
- **Evidence:** one Home Screen screenshot per premade in light and in dark, kept under pywidget/app-guide-shots/.
- **Targets:** `pywidget/ios/Shared/TreeView.swift`, `pywidget/ios/Shared/TreeNodes.swift`, `pywidget/ios/Shared/TreeTimeline.swift`, `pywidget/ios/Shared/TreeRules.swift`, `pywidget/ios/Shared/Premades.swift`, `pywidget/ios/Shared/FirstRender.swift`, `pywidget/ios/Widget/PyWidget.swift`, `pywidget/ios/App/Bridge/WidgetWriter.swift`.
- **Test classes for a step:** BridgeTests, PremadeSnapshotTests, PremadesTests, TreeNodesTests, TreeTimelineTests, FirstRenderTests, WidgetStepTimeoutTests, WidgetKitCheckTests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 22 lines, 1 of them held, 4 done since the list was written.

- T-3783 [build] Idris, P0, open: Keep finding why only Countdown draws on the iPhone
- T-3814 [build] done, ticked 2026-11-12 17:40: Keep the bundled Countdown picture from hiding the bug
- T-4088 [fix] done, ticked 2026-11-13 10:29: Fix the refused MacBook test job of the iPhone hunt
- T-3279 [build] Idris, P1, open: Draw a premade picked before the first app open
- T-3280 [test] Idris, P2, open: Test the placed widget path in the premade suite again
- T-3560 [test] Idris, P2, open: Tighten the per-premade first-render tests
- T-3899 [fix] done, ticked 2026-11-13 11:38: Let free widgets draw when the store check hangs
- T-3900 [fix] done, ticked 2026-11-12 23:16: Wait once per refresh when a shared step hangs
- T-4239 [build] Idris, P2, open: Tidy the five small points from the refresh review
- T-4302 [test] Idris, P3, open: Pin own-widget saves not waiting on StoreKit
- T-0306 [build] Idris, P2, open: Check the gallery trees in every widget family
- T-0024 [build] Idris, P2, open: Check Lock Screen corner clipping in the Simulator
- T-0472 [build] Idris, P2, open: Fix the stale clock size on Lock Screen widgets
- T-1100 [build] Idris, P2, open: Dim the Toggle track in stripped color modes
- T-1011 [test] Idris, P1, open: Make the Toggle widget test actually check something
- T-0590 [test] Idris, P3, held: Test the widget extension's default widget choice
- T-1925 [build] Idris, P2, open: Run the renderer tests and add a snapshot test
- T-1284 [test] Idris, P2, open: Test that unsafe links in tree views draw no link
- T-1181 [fix] Idris, P2, open: Fix a held finding from the Pernille review
- T-0245 [build] Pernille, P3, open: <span title="A measured fact that holds a grade below a letter, however good the rest is.">Cap</span> the size of widget view trees
- T-1290 [build] Idris, P2, open: Stop test runs rewriting time-based snapshot images
- T-4043 [review] Pernille, P1, open: Check finished work before it ships

### 2.2 T-4181: Widgets refresh on their own and by a tap

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Pernille. **Priority:** P0.
- **Done when:** `seen:` on the iPhone, tapping the refresh button on a placed widget reruns its script without opening the app, and the widget shows the new value with its age line; a widget that reads the web does the same; a widget left alone refreshes by itself, for everyone (background refresh is free: #278, 9:43 PM ET 11-16; 06-decisions.md item 9, T-4669).
- **Seen on:** the iPhone 17e Simulator; time and memory inside the widget are then measured on the Investors' iPhone with the internal gate build.
- **Evidence:** a screen recording of the tap and the new value, and the measured time and memory figures.
- **Targets:** `pywidget/ios/Shared/ExtensionLane.swift`, `pywidget/ios/Shared/RefreshAsks.swift`, `pywidget/ios/Shared/RefreshOutcomeRule.swift`, `pywidget/ios/Shared/RefreshSchedule.swift`, `pywidget/ios/Shared/RefreshWidgetsIntent.swift`, `pywidget/ios/Shared/AgeLine.swift`, `pywidget/ios/Shared/PythonRuntime.swift`, `pywidget/ios/App/Runtime/_pywidget_runtime`.
- **Test classes for a step:** ExtensionLaneTests, ExtensionBridgeTests, ExtensionRuntimeTests, TreeNodesTests, LaneRestBenchTests, LaneWarmWindowTests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 38 lines, 3 of them held, 1 done since the list was written.

- T-0675 [build] done, ticked 2026-11-13 07:31: Run Python widget scripts inside the widget extension
- T-0678 [build] Idris, P1, open: Run the refresh button inside the widget extension
- T-4415 [build] Idris, P2, open: Decide what the refresh button shows when nothing can run
- T-4416 [build] Idris, P2, open: Pin the app's refresh-tap install with a test
- T-4417 [build] Idris, P3, open: Close the rerun rule's test gaps
- T-0972 [build] Idris, P1, open: Decide how a script's refresh path is chosen on send
- T-4280 [build] Idris, P1, open: Run each widget in the widget or app by size
- T-1440 [build] Idris, P1, open: Add a refresh control and age line to widgets
- T-1441 [build] Pernille, P1, held: Show the age line in premade widgets and gallery
- T-1457 [build] Idris, P2, open: Match the corner glyphs to the app's accent colors
- T-1833 [build] Pernille, P2, open: Stop a refresh button counting as a tap control
- T-1882 [build] Idris, P2, open: Count a fetch as good when the data arrived
- T-1972 [build] Idris, P2, open: Test that one refresh tap writes only one row
- T-2912 [test] Odalys, P3, open: Two small follow-ups from the refresh-ask review
- T-0682 [build] Idris, P1, open: Fetch bound field data inside widget timelines
- T-0687 [build] Idris, P1, open: Run network fetches inside the extension on the Simulator
- T-0696 [build] Idris, P1, open: Measure peak memory for fetches in the extension
- T-0700 [build] Idris, P3, open: Use one check for being in the extension
- T-2260 [fix] Idris, P1, open: Make closed widget turns draw their timeline
- T-4404 [build] Idris, P2, open: Stop late widget reloads writing as the extension ends
- T-4405 [build] Idris, P3, open: Make the lane's ended flag cover the guard's exit
- T-4406 [build] Idris, P3, open: Stop the closed-row race test failing on a slow runner
- T-0793 [build] Idris, P1, held: Add background refresh for widgets in version 1.0
- T-0795 [plan] Ines, P1, held: Decide whether background refresh stays in 1.0
- T-2373 [build] Idris, P1, open: Gate background refresh behind Pro, not premades
- T-2317 [release] Idris, P2, open: Compile the widget refresh code out of Release
- T-2021 [build] Idris, P2, open: Measure the widget time budget before setting it
- T-2097 [build] Idris, P1, open: Read free memory in the widget extension on a device
- T-2044 [build] Idris, P2, open: Widen the timing margin of a flaky widget test
- T-2046 [build] Idris, P3, open: Make an early-ending widget test less timing-sensitive
- T-2047 [build] Idris, P3, open: Add a missing test for the widget turn order
- T-2099 [build] Idris, P3, open: Tidy the widget test defaults for memory headroom
- T-0956 [build] Pernille, P1, open: Replay the widget tests with the shipped Python layout
- T-1033 [fix] Pernille, P2, open: Rewrite four stale tests after the lock fix
- T-2938 [review] Pernille, P2, open: Review the shared wait for the widget burst
- T-4032 [review] Pernille, P1, open: Check finished work before it ships
- T-4046 [review] Pernille, P1, open: Check finished work before it ships
- T-4049 [review] Pernille, P1, open: Check finished work before it ships

### 2.3 T-4182: A failing widget says so and can recover

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Pernille. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, a widget whose script fails shows the red badge on the Home Screen; its Activity screen lists each run with its time, result and error; after one good run in the app, the person's say-so <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> the mark and the widget draws again; run history older than 14 days is gone.
- **Seen on:** the iPhone 17e Simulator.
- **Evidence:** screenshots of the badged widget, the Activity screen and the widget after the say-so.
- **Targets:** `pywidget/ios/Shared/LaneGuard.swift`, `pywidget/ios/Shared/WidgetStatus.swift`, `pywidget/ios/Shared/RunLog`, `pywidget/ios/Shared/Bridge/WidgetRunLog.swift`, `pywidget/ios/App/Bridge/LaunchRunLog.swift`, `pywidget/ios/App/WidgetRunView.swift`.
- **Test classes for a step:** BridgeTests, LaunchRunLogTests, CardMarksTests, WidgetWriterPassTests, ConsoleRunLogTests, ShortcutRunLogTests, RunLogUITests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 25 lines, 0 of them held, 3 done since the list was written.

- T-0048 [plan] Idris, P1, open: Add the per-widget Activity screen and Run as widget
- T-1764 [build] Idris, P1, open: Write each widget run record when the run ends
- T-3895 [build] done, ticked 2026-11-12 23:58: Record widget runs that never start in the extension
- T-4244 [build] Idris, P2, open: Show could not start in the Run log
- T-1765 [build] Idris, P1, open: Stop a file from forging expired run records
- T-1766 [docs] Pernille, P2, open: Document the forging risk in the widget runtime header
- T-1643 [build] Idris, P1, open: Let a person's say-so lift a widget demotion
- T-3791 [build] Idris, P1, open: Add the say-so button that lifts a widget demotion
- T-3792 [build] Idris, P2, open: Show a lifted widget running again in test L
- T-3291 [build] Idris, P1, open: Mark failed widgets with the red badge
- T-3282 [build] Idris, P1, open: Cap how much of the run marker the widget reads
- T-3310 [build] Idris, P2, open: Cap the demotion list read in the widget
- T-2836 [build] Idris, P2, open: Give a report demotion its demoted mark and row
- T-2841 [build] Idris, P3, open: Pin the two open cases of the memory-skip badge gap
- T-2232 [build] Idris, P2, open: Make the peak memory figure mean one thing
- T-0198 [build] Idris, P2, open: Record expired runs in the widget status file
- T-2491 [build] Idris, P1, open: Stop the stuck extension from recreating deleted widget folders
- T-2492 [build] Idris, P2, open: Record a widget <span title="A test written in advance. If it fires, we drop the idea.">kill</span> after it returns to the extension
- T-2493 [build] Idris, P2, open: Keep locked premades out of the run log
- T-2497 [build] Idris, P3, open: Fix the stuck-row test that cannot fail
- T-1677 [build] Idris, P1, open: Finish recording the last run report at launch
- T-3758 [fix] done, ticked 2026-11-12 15:23: Prune run history while the app stays open
- T-4205 [fix] done, ticked 2026-11-12 15:23: Prune run history when a background start times out
- T-3294 [test] Idris, P3, open: Close four small holes in the widget safety tests
- T-4076 [review] Pernille, P1, open: Check finished work before it ships

### 2.4 T-4183: The Gallery shows, previews and opens every premade

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Pernille. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, the Gallery lists all twelve premades, all free, each with a live preview in light and dark; a premade's page swipes through every size; Open source makes an editable copy; the bundled examples and the Shortcut recipes open from it; the tour's third page changes the countdown's date.
- **Seen on:** the iPhone 17e Simulator, and the iPad Simulator for the two-column layout.
- **Evidence:** screenshots of the Gallery and one premade page in light and dark, kept under pywidget/app-guide-shots/.
- **Targets:** `pywidget/ios/App/Gallery`, `pywidget/ios/App/GalleryTileRule.swift`, `pywidget/ios/App/Examples.swift`, `pywidget/examples`, `pywidget/widgets`.
- **Test classes for a step:** GalleryFaceTests, GalleryModelRunAllTests, GalleryModesSnapshotTests, GalleryPagerTests, GalleryPreviewTests, GalleryPushTests, ExamplesBundleTests, GalleryUITests, ExamplesUITests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 15 lines, 0 of them held, 1 done since the list was written.

- T-0191 [build] Idris, P1, open: Build the gallery screen and its preview route
- T-2268 [build] Idris, P1, open: Finish the gallery screens and pictures
- T-2296 [build] Idris, P1, open; a session is on it now: Finish the gallery pager, iPad layout and detail foot
- T-0193 [build] Idris, P2, open: Build page three of the first-run tour
- T-0811 [build] Idris, P1, open: Give the bundled examples an iPhone entry point
- T-0901 [build] Idris, P1, open: Open a free premade as an editable copy
- T-3440 [build] Idris, P2, open: Offer the Shortcut recipes in the Gallery as copies
- T-2372 [build] Idris, P1, open: Make all twelve premades free
- T-2723 [test] Idris, P2, open: Run the new earthquakes example in the Simulator
- T-2409 [release] Wrenna, P2, open: Check the USGS earthquake feed before building on it
- T-4139 [fix] Idris, P2, open: Check the gallery well's clipped left edge
- T-4148 [fix] done, ticked 2026-11-12 20:45: Fix a MacBook test job that failed
- T-4047 [review] Pernille, P1, open: Check finished work before it ships
- T-4060 [review] Pernille, P1, open: Check finished work before it ships
- T-4082 [review] Pernille, P1, open: Check finished work before it ships

### 2.5 T-4184: A person's own script becomes a Home Screen widget

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Pernille. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, a script with a helper file, saved as a widget and placed, draws the script's output; after the helper file changes the widget updates or says it is out of date; the Shortcuts app's Run Script action lists every saved script and runs one.
- **Seen on:** the iPhone 17e Simulator.
- **Evidence:** a screen recording from the editor to the placed widget, and a screenshot of the Shortcuts picker.
- **Targets:** `pywidget/ios/App/Projects`, `pywidget/ios/App/Intents`, `pywidget/ios/App/WidgetInstallView.swift`, `pywidget/ios/Shared/WidgetPlacement.swift`.
- **Test classes for a step:** WidgetScriptSaveTests, WidgetScriptSaveBurstTests, BridgeTests, ProjectStoreTests, ProjectTransferTests, WidgetCardTests, AppIntentsTests, ShortcutRecipeTests, ProjectsUITests, AddWidgetTests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 19 lines, 1 of them held.

- T-0906 [build] Idris, P1, open: Fix project send failures on a full disk
- T-1905 [build] Idris, P1, open: Send project files in one safe swap
- T-0866 [build] Idris, P1, open: Tell people when a sibling file leaves widgets stale
- T-0976 [build] Idris, P1, open: Ignore a run that started before the send
- T-0749 [build] Idris, P2, held: Copy a project's sibling files when saving a widget
- T-2154 [build] Idris, P3, open: Stop a project folder colliding with the main script
- T-2155 [docs] Idris, P3, open: Note that old project copies stay after a rename
- T-0725 [build] Idris, P3, open: Fix small faults in project export
- T-1242 [fix] Idris, P3, open: Fix two project note faults found in review
- T-0892 [test] Idris, P1, open: Make the first-widget flow test start clean
- T-0893 [build] Idris, P3, open: Fix three small widget card faults
- T-0561 [build] Idris, P2, open: Align the widget run scan test with its done rule
- T-1652 [fix] Idris, P2, open: Fix two UI tests that fail only in full runs
- T-0790 [build] Idris, P1, open: List saved scripts in the Shortcuts run picker
- T-0510 [build] Idris, P2, open: Save widget scripts where Shortcuts expects them
- T-0032 [build] Idris, P1, open: Probe what the Shortcuts share sheet hands the app
- T-4022 [review] Pernille, P1, open: Check finished work before it ships
- T-4024 [review] Pernille, P1, open: Check finished work before it ships
- T-4040 [review] Pernille, P1, open: Check finished work before it ships

### 2.6 T-4185: Launcher widgets open the apps a person chose

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Pernille. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, each of the six launcher widgets on the Home Screen opens the chosen app from each slot with one tap; in Settings, under Widgets, Launcher Apps, a person adds, reorders and removes apps and the widget follows.
- **Seen on:** the iPhone 17e Simulator; the real tap on the Investors' iPhone with the TestFlight build (widget taps seen there on build 7, #319: a premade and a script widget, not yet a launcher slot); the iPad in the iPad Simulator (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> #299: no iPad is bought).
- **Evidence:** a screen recording of a tap opening the chosen app and of the editor changing a slot.
- **Targets:** `pywidget/ios/App/Launcher`, `pywidget/ios/App/LauncherTapHandling.swift`, `pywidget/ios/App/WidgetTapRouting.swift`, `pywidget/ios/Shared/LauncherSlots.swift`, `pywidget/ios/Shared/LauncherPremadeSlots.swift`, `pywidget/ios/Shared/WidgetTapLink.swift`, `pywidget/ios/scripts/debug_url_scheme.sh`.
- **Test classes for a step:** WidgetTapRoutingTests, LauncherTapUITests, LauncherWindowsUITests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 16 lines, 0 of them held, 6 done since the list was written.
- **Launcher release step:** its three open choices (each premade list decided again, LauncherPremade deleted with the move into pro-flags.json, Maren's tap question) are one checklist with their owners: pywidget/docs/design/launcher/editor.md s11c (T-5016).

- T-2551 [build] Pernille, P1, open: Build all six app launcher premades
- T-3664 [build] done, ticked 2026-11-12 14:58: Let people choose the app behind each launcher slot
- T-3688 [build] done, ticked 2026-11-12 14:58: Build the launcher editor screens and their UI test
- T-3674 [research] done, ticked 2026-11-12 18:20: Fill the launcher's list of known apps
- T-3675 [build] Idris, P2, open: Pass the launcher editor's saved apps to the launcher widgets
- T-3852 [build] done, ticked 2026-11-12 16:02: Call the launcher slot writer from the editor, reload widgets
- T-3847 [fix] Idris, P2, open: Test the launcher link through the real URL entry point
- T-3848 [fix] done, ticked 2026-11-12 19:09: Keep a second launcher tap from dropping a script's prompt
- T-3849 [test] Pernille, P2, open: Rerun the launcher sheet UI test on its own commit
- T-4220 [test] Idris, P2, open: Run the launcher build's tests on a schedule
- T-3764 [build] Idris, P1, open: Make the iPad window test fail without the fix
- T-3765 [build] Idris, P1, open: Check a real widget tap on the TestFlight build
- T-3766 [build] done, ticked 2026-11-12 16:09: Let the Debug scheme step remove only its own entry
- T-3970 [review] Pernille, P1, open: Check finished work before it ships
- T-4020 [review] Pernille, P1, open: Check finished work before it ships
- T-4068 [review] Pernille, P1, open: Check finished work before it ships

### 2.7 T-4186: The editor completes code, shows errors and previews

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Pernille. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, typing a module name and a dot lists completions; a mistake is marked on its line with its message; the preview pane draws the unsaved script as a widget; a failed run shows a folded traceback and tapping a frame opens that line; search matches are amber.
- **Seen on:** the iPhone 17e Simulator.
- **Evidence:** screenshots of the completion list, an inline error, the preview pane and the folded traceback, in light and dark.
- **Targets:** `pywidget/ios/App/Editor`, `pywidget/ios/Shared/RunLog/TracebackFold.swift`, `pywidget/ios/App/Runtime/pywidget`.
- **Test classes for a step:** EditorToolingTests, EditorGateTests, EditorCaptureMapTests, ConsoleEditorOpenTests, ConsoleEditorUITests, EditorGateUITests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 20 lines, 3 of them held.

- T-0656 [build] Idris, P1, open: Add completions and inline errors to the editor
- T-2261 [build] Idris, P1, open: Build and test the editor completion changes
- T-2512 [build] Idris, P1, open: Editor checks never wait behind a stuck script or Stop
- T-2513 [runtime] Idris, P2, open: Completion sees the same modules during a run
- T-2869 [build] Idris, P1, open: Test completion with the stdlib as compiled-only files
- T-2870 [build] Idris, P2, open: Close the small gaps left in the completion import guard
- T-4256 [build] Idris, P1, open; a session is on it now: Lighten the marks and colour their line numbers
- T-4257 [build] Idris, P2, open: Show problem words beside the marked line
- T-4290 [build] Idris, P3, open: Measure the list text inset per size
- T-4291 [build] Idris, P3, open: Prove AX rows grow to fit
- T-4292 [build] Idris, P3, open: Add the spoken problem strings to the catalog
- T-0192 [build] Idris, P1, open: Add the editor preview pane
- T-0389 [build] Idris, P1, open: Show a folded traceback with tappable frames
- T-0635 [build] Idris, P2, open: Tint editor search matches amber
- T-4281 [build] Idris, P1, open: Show where a widget runs, its memory and time
- T-0630 [build] Idris, P3, held: Add alternates to the quote key in the key row
- T-0588 [test] Idris, P3, held: Test the on-screen keyboard's delete key
- T-0863 [test] Idris, P2, held: Fix a 2,000-line file picture test failing palette check
- T-4048 [review] Pernille, P1, open: Check finished work before it ships
- T-6807 [plan] and T-6808 [build], Idris, P1, added 12-02: the three-part project screen and Edit Widget (section 12)
- T-0518 [build] Idris, P3, open: Draw the idle console input bar when ready

### 2.8 T-4187: Scripts run, ask questions and stop cleanly

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Pernille. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, the tip splitter example asks for the bill and the tip with native prompts and prints the split; Stop ends a script that loops forever and the next run starts; no prompt appears after its run has ended.
- **Seen on:** the iPhone 17e Simulator.
- **Evidence:** a screen recording of the tip splitter and of Stop on a looping script.
- **Targets:** `pywidget/ios/Shared/Bridge/PyBridge.swift`, `pywidget/ios/Shared/Bridge/pwbridge.c`, `pywidget/ios/App/Device/PromptDesk.swift`, `pywidget/ios/App/PromptsCodec.swift`, `pywidget/ios/App/ReplBar.swift`, `pywidget/tests/bridge`, `pywidget/examples/tip_splitter.py`.
- **Test classes for a step:** BridgeTests, BridgeFixtureTests, PromptDeskTests, PromptPlacementTests, ConsoleModelsTests, InputHoldUITests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 11 lines, 1 of them held.

- T-0447 [build] Idris, P1, open: Show native prompts when a script asks the user
- T-0458 [build] Pernille, P2, open: Make the tip splitter use native prompts
- T-2583 [build] Idris, P1, open: Prompt alerts never vanish unseen when UIKit drops them
- T-3098 [fix] Idris, P2, open: Keep input prompts from following a finished run
- T-2947 [fix] Idris, P2, open: Keep input records from following a run's end
- T-2057 [fix] Idris, P2, open: Fix four small faults in the run bridge
- T-2487 [fix] Idris, P3, open: Bridge test hooks and forged finished
- T-2266 [test] Idris, P1, open: Run the stuck-signal tests on the MacBook
- T-2717 [fix] Idris, P3, open: Close two small Restart races around the stuck mark
- T-0392 [build] Pernille, P3, held: Move test sources into fixture files
- T-2629 [review] Pernille, P1, open: Finish the prompt alert checks once the suite is green

### 2.9 T-4188: Location, steps and notifications work in scripts and widgets

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Odalys. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, after Allow, the distance premade shows the distance to a saved place; with location off it says so in plain words; the steps premade shows today's count, or a plain line where the device has no sensor; a notification a script schedules arrives once; a slow sensor never leaves another widget blank.
- **Seen on:** the iPhone 17e Simulator; the time zone read inside the widget needs a real iPhone.
- **Evidence:** screenshots of the distance and steps premades in each state, and of the delivered notification.
- **Targets:** `pywidget/ios/App/Device`, `pywidget/ios/Shared/Bridge/LaneDevice.swift`, `pywidget/ios/Shared/Bridge/DeviceSupport.swift`, `pywidget/ios/Shared/ZoneProbe.swift`, `pywidget/ios/Privacy`, `pywidget/ios/App/Runtime/pywidget`.
- **Test classes for a step:** DeviceModulesFixtureTests, DeviceModulesSlice2Tests, LocationAuthorizationChangeTests, LocationCacheFollowUpTests, ZoneProbeTests, BridgeTests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 18 lines, 3 of them held, 1 done since the list was written.

- T-0053 [build] Idris, P2, open: Fix widget extension location updates
- T-0063 [build] Idris, P3, held: Add a location-off state to the distance premade
- T-0047 [build] no owner, P3, held: Add the privacy strings for location and motion
- T-0046 [research] no owner, P3, held: Read Apple pages to confirm 24 device API facts
- T-3564 [build] Idris, P2, open: Stop other errors saying a sensor is missing
- T-4201 [fix] done, ticked 2026-11-12 14:32: Keep today's sensor reading after a timeout
- T-3552 [test] Idris, P1, open: Test gallery and widget runs together with a stalled sensor
- T-3554 [build] Idris, P2, open: Tidy the time reserve's edge cases and docs
- T-3716 [test] Idris, P2, open: Find why the Simulator location test now fails
- T-4089 [fix] Odalys, P0, open: Fix the location bridge test that failed on the MacBook
- T-1241 [fix] Idris, P3, open: Fix the backup mark on the location cache
- T-0550 [build] Idris, P3, open: Verify file bookmarks by reading the target back
- T-0703 [test] Pernille, P3, open: Read time zone data in the extension on a phone
- T-0543 [build] Idris, P3, open: Add limits to notification scheduling
- T-1671 [fix] Idris, P3, open: Fix the notification thread type check order
- T-1672 [fix] Idris, P2, open: Fix the per-run notification cap resetting
- T-2027 [build] Idris, P2, open: Re-run the notification test on a fresh Simulator
- T-4058 [review] Idris, P1, open: Check finished work before it ships

### 2.10 T-4189: Scripts reach any https service through iOS

- **Owner:** Pernille. **Reviewer (Commandment 13, once per merge):** Idris. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, a script calls a public https service with a request body and with a picture download, and its widget draws the answer; the same call written with Python's own urllib works; the app build holds no OpenSSL and its build check says so.
- **Seen on:** the iPhone 17e Simulator.
- **Evidence:** a screenshot of the widget drawing the fetched answer, and the build check's output.
- **Targets:** `pywidget/ios/Shared/NetFetch.swift`, `pywidget/ios/Shared/Bridge/NetCall.swift`, `pywidget/ios/App/Runtime/_pywidget_runtime`, `pywidget/ios/App/Runtime/pywidget`, `tools/openssl_gate.py`, `pywidget/ios/project.yml`.
- **Test classes for a step:** NetFetchTests, NetFetchCharsetTests, DeviceCallFixtureTests, BridgeTests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 12 lines, 1 of them held, 2 done since the list was written.

- T-3400 [build] done, ticked 2026-11-13 12:33: Send Python's https through iOS and drop the OpenSSL modules
- T-3401 [build] Idris, P2, open: Add a general web request call and an OpenSSL check
- T-4202 [build] Pernille, P1, open: Strip OpenSSL from the app with system https
- T-4203 [build] Pernille, P1, open: Device test of every https host we call
- T-3820 [build] done, ticked 2026-11-13 13:42: Add the general web request call to the app
- T-3821 [build] Idris, P2, open: Pass large web bodies through a file
- T-4311 [ios] Idris, P1, open: Name certificate failures right in net.request
- T-3822 [build] Idris, P2, open: Turn on the OpenSSL check in the app build
- T-4142 [fix] Idris, P2, open: Make the OpenSSL check fail on unreadable files
- T-3823 [review] Pernille, P2, open: Review the OpenSSL symbol check
- T-3399 [release] Idris, P1, held: Add the Investors' encryption answer to the app's settings
- T-4312 [review] Idris, P1, open: Review the https shim fixes

### 2.11 T-4190: Settings and Pro: buy, restore, themes

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Odalys. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, Settings matches the design in light and dark; the Pro screen names only what decision 9 puts in Pro (advanced Python libraries, Buttons in widgets, Python running within the widget), in words the Investors have approved, and shows no price until they decide the pay model after a working prototype (#278, 9:43 PM ET 11-16; T-4669); a test purchase with the StoreKit test file (its price a test value, not a chosen one) unlocks those features, and Pro themes only once the Investors settle which themes are free (open, 06-decisions.md item 9); Restore brings them back, and Ask to Buy shows waiting for approval; Acknowledgements lists every bundled package; the rating request appears once after a real success.
- **Seen on:** the iPhone 17e Simulator with the StoreKit test file.
- **Evidence:** screenshots of Settings, the Pro screen before and after the test purchase, the theme picker and Acknowledgements.
- **Targets:** `pywidget/ios/App/Settings`, `pywidget/ios/App/Store`, `pywidget/ios/App/SettingsProRowRule.swift`, `pywidget/ios/Shared/ProFlags.swift`, `pywidget/ios/Shared/ProEntitlement.swift`, `pywidget/ios/Shared/ProCardView.swift`, `pywidget/ios/App/Acknowledgements.swift`, `pywidget/ios/App/RatingRequestRule.swift`, `pywidget/ios/StoreKit`.
- **Test classes for a step:** ProPaywallTests, ProStoreTests, ProFlagsContractTests, SettingsLookTests, ThemeTests, EditorThemeCatalogTests, AcknowledgementsTests, ProPaywallUITests, SettingsUITests, AcknowledgementsUITests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 21 lines, 1 of them held, 1 done since the list was written.

- T-0657 [build] Idris, P1, open: Build the Settings screen
- T-4199 [build] done, ticked 2026-11-12 13:53: Retake the Settings shots with the Testers group
- T-2498 [test] Idris, P2, open: Test the waiting-for-approval and failed-restore Settings rows
- T-2500 [build] Idris, P3, open: Settings cleanups: Copy string, spec words, strings check
- T-2914 [build] Idris, P3, open: Close the hairline gap in the About card
- T-0272 [build] Idris, P3, open: Add a theme picker to Settings
- T-2987 [build] Idris, P1, open: Turn on the approved Pro flags and themes
- T-2988 [build] Idris, P2, open: Finish the editor theme picker on the Pro screen
- T-2989 [test] Idris, P1, open: Add the theme picker UI test for the freeze row
- T-2458 [build] Idris, P2, open: Compile and picture the new Pro screen words
- T-2549 [build] Idris, P2, open: Picture the Pro screen and finish its word changes
- T-0861 [build] Idris, P1, open: Fix three red paywall pictures for the alpha
- T-2040 [fix] Idris, P2, open: Investigate a paywall UI test that failed once
- T-3745 [test] Idris, P1, open: Stop the Pro store test timing out
- T-0591 [build] Idris, P3, held: Ship only the Pro card words in the app bundles
- T-0042 [build] Idris, P2, open: Add an Acknowledgements screen for vendored packages
- T-0623 [build] Idris, P3, open: Fix the licence wording in Acknowledgements rows
- T-0273 [build] Idris, P2, open: Ask for an App Store rating after a real success
- T-4031 [review] Pernille, P1, open: Check finished work before it ships
- T-4067 [review] Pernille, P1, open: Check finished work before it ships
- T-4077 [review] Pernille, P1, open: Check finished work before it ships

### 2.12 T-4191: VoiceOver and large text work on every screen

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Maren. **Priority:** P2.
- **Done when:** `seen:` on the iPhone, with VoiceOver on, every screen reads its controls by name and in order; at the largest text size nothing is cut off in the Gallery, the editor, the console, Settings, the Pro screen and the widget card.
- **Seen on:** the iPhone 17e Simulator for text size; VoiceOver needs a real iPhone, in the Investors' hands.
- **Evidence:** screenshots of each screen at the largest text size, and a screen recording with VoiceOver on.
- **Targets:** `pywidget/docs/design/ide/a11y-labels.json`, `pywidget/ios/App/ConsoleTextView.swift`, `pywidget/ios/App/NavigationTitleAppearance.swift`, `pywidget/ios/App/Store/ProPaywallView.swift`.
- **Test classes for a step:** ChooseCardLockVoiceOverTests, HUDAnnouncementTests, SystemStringsTests, WidgetCardTests, ProPaywallUITests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 6 lines, 0 of them held.

- T-1117 [build] Idris, P2, open: Make the app's spoken labels read correctly for VoiceOver
- T-0479 [build] Idris, P2, open: Check VoiceOver and text size on a real iPhone
- T-1445 [build] Idris, P2, open: Make navigation bars readable at large text sizes
- T-1444 [build] Idris, P2, open: Make the Pro footer and button fit large text
- T-0894 [test] Idris, P2, open: Check the widget card at large text sizes
- T-1243 [fix] Idris, P3, open: Fix a should-fix accessibility point in the copy message

### 2.13 T-4192: Python in the app: smaller bundle, installable packages

- **Owner:** Pernille. **Reviewer (Commandment 13, once per merge):** Odalys. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, the release build starts Python and runs a script; a person picks a package file in Files, the app installs it and a script imports it; a refused package shows its reason in plain words; the app's size is the figure the store page states.
- **Seen on:** the iPhone 17e Simulator with a Release build.
- **Evidence:** a screen recording of a package install and import, and the measured bundle size.
- **Targets:** `pywidget/ios/scripts/install_stdlib.sh`, `pywidget/ios/scripts/install_packages.sh`, `pywidget/ios/scripts/make_stdlib_zip.py`, `pywidget/ios/scripts/stdlib_cut.py`, `pywidget/packages`, `tools/pkg_sandbox.py`.
- **Test classes for a step:** AppPackagesLayoutTests, PackageSmokeTests, ExtensionRuntimeTests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 9 lines, 3 of them held.

- T-0299 [build] Pernille, P0, open: Keep real packages out until the sandbox is fixed
- T-0801 [build] Pernille, P3, held: Block Mach lookups by default in the package sandbox
- T-0043 [ios] Idris, P1, open: Strip unneeded Python modules from the release bundle
- T-0213 [build] Idris, P2, open: Measure the Python bundle options on the Simulator
- T-0212 [build] Idris, P2, open: Let people install a package file in the app
- T-0422 [build] Idris, P2, open: Tighten the package install script checks
- T-0631 [build] Pernille, P3, held: Test that package folders are counted as bundled
- T-0289 [build] Pernille, P3, open: Build the widget state module for scripts
- T-0553 [test] Idris, P3, held: Find why a stdlib size check failed once

### 2.14 T-4193: TestFlight builds and the App Store page are ready

- **Owner:** Ines. **Reviewer (Commandment 13, once per merge):** Odalys. **Priority:** P1.
- **Done when:** `seen:` on the iPhone, a build installed from TestFlight opens to the Gallery and a placed widget draws; each build's What to Test note lists what it adds and fixes; the store page draft shows its name, captions, pictures and privacy answers with nothing marked open.
- **Seen on:** the Investors' iPhone, from TestFlight.
- **Evidence:** the Investors' word or screenshot on #41, the build's row in ops/testflight-internal.tsv, and the store page draft.
- **Targets:** `tools/upload.sh`, `pywidget/ios/scripts/gate_session_build.sh`, `pywidget/docs/release`, `ops/testflight-internal.tsv`, `pywidget/app-guide-shots`.
- **Test classes for a step:** MeasurementExportTests, SettingsUITests.
- **Base:** `a42f0cc866`. **By:** Ines, T-4116 (Investor an Investor #41 c6814024711; an Investor #41 c6814286499).
- **Checklist:** 18 lines, 7 of them held, 1 done since the list was written.

- T-2943 [build] Idris, P1, open: Send up the gate build and confirm it stays internal
- T-2691 [build] Idris, P1, open: Check every archive for the phone test marker, Organizer too
- T-3281 [build] Idris, P1, open: Run the gate build's Settings row once
- T-2612 [build] Idris, P3, open: Tidy the upload pin reading edge cases
- T-3081 [release] Idris, P2, open: Add the Python frameworks' debug symbols to test builds
- T-3350 [release] Idris, P1, open: Describe each TestFlight build in detail
- T-0757 [build] done, ticked 2026-11-13 07:39: Install a signed build on the Investors' iPhone
- T-0556 [test] Idris, P2, open: Take the app pictures that were missing
- T-0261 [design] Maren, P3, open: Apply the chosen store caption wording
- T-0045 [research] Person, P2, held: Search trademarks and domains for three product names
- T-0337 [research] Wrenna, P2, held: Confirm the revenue memo's facts from Apple pages
- T-0771 [release] Odalys, P2, held: Ask Investors for the Pro purchase setup
- T-1119 [plan] Ines, P2, held: Investors answer two App Store Connect questions
- T-1216 [plan] Ines, P2, held: Ask Investors for App Store Connect contact details
- T-1154 [plan] Ines, P2, held: Ask the Investors to approve PyWidget's voice
- T-0788 [release] Wrenna, P1, held: Do the final sweep of launch posts and press kit
- T-3349 [review] Odalys, P2, open: Review the Release privacy scan before TestFlight
- T-4063 [review] Pernille, P1, open: Check finished work before it ships

## 3. How app work is sliced: the proposal

### 3.1 Today

App work is cut into lines of about 45 minutes. Each line has its own session, its own Mac checks, its own iPhone
run at the merge, its own merge try and its own review line. What that costs, as measured in
ops/plans/efficiency-review.md 2.2 and ops/plans/task-process-redesign.md 4.3:

- 847 app tasks had commits since 10-29, with a median of one commit each.
- A task queued a median of 2 MacBook jobs (109 tasks). Of the 118 iPhone results with a verdict from 11-06 to
  11-12, 37 were red (31%). A pass takes 384 s.
- Built to merged took a median 9.1 hours for the 188 tasks merged since 11-09.
- Every line starts a fresh session that reads the same start prompt again: a median 24,298 tokens at the first
  call (5 sessions).

The work is not that small. The 206 steps describe 14 things a person can see the app do. The slicing made each
one look like 6 to 27 unrelated repairs.

### 3.2 Proposed: the feature session

Idris read my first draft of this section against the build and merge tools (the headers of tools/xc.sh,
tools/xc_route.py and tools/personal_land.sh) and corrected four points. They are marked with his name. One of
them corrects my own T-4122 text, section 4.1: "one build, then test-without-building" is wrong for a step that
changes Swift.

1. **The feature is the task.** On the board, in dispatch and at the merge the unit is the feature line. Its steps
   stay on the board as its checklist and are not handed out one by one.
2. **One worker, one long session.** A session takes one worker's open steps of one feature: P0 first, then in
   the order listed, skipping a step that is held or whose "needs" is still open.
3. **One full build, then a commit per step.** After each step the session runs the Mac host checks, and the test
   classes the card names for the files that step touched. A step that changed Swift gets an incremental build
   first; without it the test run would pass against the old build (Idris). Then it commits: one step, one commit,
   the step's ID in the subject. These builds and test runs happen on the Mac mini under its one Xcode lock. The
   MacBook only runs commits that are already on main (Idris; tools/xc_route.py says the same).
4. **The session's end is the merge point.** The session ends when the done condition can be shown, when its
   block or its usage ends, or when ten steps are on the branch. Then the branch merges as one piece: one review,
   one iPhone run, one merge. The steps that merged tick from their commits. The next session starts from main at
   the first open step, so a session that is cut short loses nothing it committed. My first draft kept one branch
   for a feature across sessions. Idris pointed out that the merge step takes an account's branch at every session
   end, so a kept branch would need a change to the merge tools. This form needs none. The ten is a bound I chose;
   the counts in 3.4 decide whether it moves.
5. **One review for the merge.** The card's reviewer, who is not the author, reads the step commits without the
   author's reasoning (Commandment 13). The merge step already writes one review line for a branch that carries
   several tasks (T-4061 covers eight). No step gets a review line of its own.
6. **A red at the merge is found inside the feature.** `git bisect` over the step commits with the failing test
   class, in the feature's next session, by local builds. Not a series of merge runs.
7. **A review finding is a note on the feature**, fixed as a commit in its next session, not a new line (T-4122,
   3.5). A finding that would hold a TestFlight build is fixed before the feature is ticked.
8. **One owner answers for the feature; each worker runs their own steps.** 43 of the 206 steps belong to someone
   who is not the feature's owner: a runtime step by Pernille inside one of Idris's features, a design read by
   Maren, store words by Wrenna. Another worker cannot commit onto the owner's branch (Idris). So that worker's
   code steps of the feature are their own session with its own merge, and the owner's next session starts from
   main with them in it. A read or a wording check is a note on the feature.
9. **A held step does not hold a merge.** It holds the tick. 24 steps are held. A held step that belongs to
   version 1.1 leaves the feature by a recorded decision, not by silence.
10. **The owner ticks the feature when the `seen:` condition has its evidence**: the screenshot or recording the
    card names. Six cards name a real iPhone (T-4180, T-4181, T-4185, T-4188, T-4191, T-4193). The company has the
    Simulator only. Those features merge on Simulator evidence, and only their tick waits for the TestFlight build
    in the Investors' hands.
11. **Order, and how many at once.** The two P0 features first (T-4180, T-4181). Two features that share a Target
    (section 1) go one behind the other. Feature sessions on different lanes still share the one Xcode lock for
    every build and test run, so they wait on each other there (Idris). There is no bound on how many app feature
    sessions run at once (T-4587, Investor an Investor #41 c6923065128: remove arbitrary limits): the lanes' own
    pools are the bound. The lock wait each run records (ops/metrics/xc.jsonl) is still read; the earlier bound of
    two was one I chose, and it is gone.

    **Changed 2026-11-16 (Idris, T-4587).** The Investors asked for feature sessions across the board and for any
    limit that is not needed to go (an Investor, #41
    (private) 11:55 AM ET; log/rulings.md):
    "If it will increase efficiency, we should enable it across the board. Remove any arbitrary limits that may
    hinder productivity, if they are not necessary". So ops/feature_sessions.json now names all 14 features, not
    T-4191 alone, and the bound of two at once is gone: the switch names no "most", tools/feature_session.py `due`
    and tools/dispatch.py hold back no feature for a count, and the lanes' own pools are the only ceiling. The
    bound was mine to choose, not a fault the tools guard against. What stays, because it is needed: two features
    that share a Target still run one behind the other (two branches editing one file would collide at the merge);
    a session takes one feature (its branch lands as one piece, item 4); and ten steps on a branch is still the
    merge point until the 3.4 counts say otherwise. The cost is the one this item named: more sessions wait on the
    one Xcode lock. The lock wait in ops/metrics/xc.jsonl (3.4, the fifth count) is read with the week's counts; if
    it eats the gain, a "most": N in the switch brings a ceiling back without a code change.
12. **What stays line-sized.** A crash, a data loss or an App Review reject found on a TestFlight build runs
    alone, P0, as today, and shares a grouped iPhone run at the merge (T-4122, 4.3). Tools, site and research
    lines do not change.

### 3.3 What it should save

Arithmetic on the list, not a measurement. 187 of the 206 steps are code. As lines, each is a session, a merge try
and a review line: 187 of each. With a merge at most every ten steps the 14 features need 27 merges at the fewest.
Sessions will end early, and other workers' steps merge on their own, so I expect more; twice that is 54.

iPhone runs are the part that depends on reds. Today a passing change draws 1.5 iPhone results (124 results for 81
passes). At that rate 187 lines are about 280 runs, and 27 to 54 merges are about 40 to 80: 3.5 to 7 times
fewer. Idris expects a merge of ten steps to go red more often than a line's 31%, and puts the saving at 2 to 4.6
times. I agree with the direction. If a feature merge draws three results, twice today's rate, 27 to 54 merges are
about 80 to 160 runs, 1.7 to 3.5 times fewer. The real rate is the first thing counted.

The full Xcode build happens once a session, and a Swift step pays an incremental build, not a full one.

### 3.4 What gets counted, from the first feature merge

- iPhone results per step merged (ops/metrics/land_xc.jsonl; today 1.5 per passing change).
- The red share at feature merges, beside the 31% for lines.
- Hours from a session's first step commit to its merge (ops/metrics/flow.jsonl; today a median 9.1 for a line).
- How often a step that was green in its session is the cause of a red at the merge, and how long the bisect took.
- Seconds waited at the Xcode lock per run, with two feature sessions at once (ops/metrics/xc.jsonl).
- Review findings per step, before and after, to see whether one larger review reads worse.

T-4194 writes the counts into this file after its first week.

### 3.5 The first trial, and until then

First trial: T-4191, VoiceOver and large text. It has six steps, one owner and a fixed done condition. Idris chose
it over the two P0 features: T-4181 has 27 steps, the wrong size for a trial, and the open bug hunt in T-4180 adds
steps as it runs. T-4180 is second. I leaned to a P0 feature first and he is right: the P0 steps lose nothing,
because they keep running as lines until the feature session exists.

The links are set now, so the board already shows the 14 features and their steps. Nothing about a running session
changes today.

## 4. Lines left outside a feature, and why

- T-3877: merge work, active in Idris's copy: recutting <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> tasks onto main. Each recut task sits in its own feature.
- T-2538: merge work: five parked fixes. Four of them are open lines inside features (T-0273, T-1972, T-1181, T-0198); the fifth is a tool fix.
- T-3773: a process decision of mine (how review findings reach the board), not app building.
- T-3370: a site file (tools/site/assets/issuecount.js); the inventory files it under the app by its kind tag.
- T-0449: version 1.1 by my ruling on its line; T-4101 moves it out of the 1.0 queue.
- T-3345: closes when T-0449 leaves the 1.0 queue.
- T-0044: a trial for after 1.0 (marketplace Python in a web view), held.
- T-0101: a design note for version 1.1 (online packages), held.
- T-0902: a precedent check for after 1.0, held.
- T-2377: the version 1.1 plan, held.
- T-2378: the plan for 1.2 and later, held.

Added 12:5x AM ET 11-14 (T-4413), from the lines the audit judged keep after the list was written:

- T-4092: the queue audit's umbrella line, mine: a process line, not app building. The inventory files it under the app by its words.
- T-4221: a tool fix (tools/task_names_store.py), not app work; the inventory files it under the app by its kind tag.
- T-4304: a Handbook note on which changes get a review line: a process note, not app building. The inventory files it under the app by its words (TestFlight, App Store).
- T-4286: waits on the Restructuring's new feature list: a one-day phone probe for the Builder (does an imported font draw in a widget), and the Builder is none of the 14 features. Not placed and not decided here.
- T-4301: waits on Restructuring decision 9 (are any premades Pro). As written it follows T-3899, a step of T-4180, in WidgetWriter.swift; if every premade is free, what is left of it is background refresh's, T-4181. Not placed until 9 is answered. *11-17 (T-4669):* 9 is answered: all 12 premades free and unmarked, background refresh free (#278, 9:43 PM ET 11-16); premades that use a Pro feature carry a Pro tag (#41, 12:27 AM ET 11-17), so its gate read is T-4692's to judge.

The 76 open review lines are not placed. T-4098 judges them. My recommendation to that slice: a review line on a
step of a feature folds into that feature's one review at its merge.

*12:5x AM ET 11-14 (T-4413):* T-4098 and the judging slices have judged them. Of the 75 open app review lines,
25 are kept and are now steps of the feature whose code they read (section 8); 45 are marked remove, 1 merge and
3 tick, and leave the board at the apply; 1 (T-4418) has no ledger row yet.

## 5. On the board now, and what comes next

- **The 14 feature lines**, T-4180 to T-4193, were added in the first sitting and held for a day, so that no
  session would take one before its steps were linked. The <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> is lifted now. A feature line is not handed out
  while one of its steps is open (tools/board_links.py, held_by).
- **All 206 steps name their feature** in their Links field: "part of" the feature, with any "needs" the step
  already had kept. They were set through `tools/board_tick.py links` from the script's `--links` output, and none
  was refused. Two steps, T-2296 and T-3814, have sessions on them; Idris, their owner, agreed to the link.
- **These changes are queued.** This sitting ran on lane b, where a change to an existing board line waits in the
  lane's outbox and reaches the board when the branch merges: the 206 links, the 14 lifted holds and the notes.
  New lines are written to the board at once.
- **Three build lines** are on the board, part of T-4092, each with its design and its done condition:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 5. On the board now, and what comes next, scrolls sideways" style="--tw:867px" markdown="1">

| Line | What | Who | Date |
|---|---|---|---|
| T-4194 | The feature session (3.2) | Idris | on by Wednesday 11-18; first feature merged by Friday 11-20; a week's counts by 11-27 |
| T-4195 | An iPhone pass is reused when the app's inputs are unchanged (T-4122, 4.2) | Idris | Thursday 11-19 |
| T-4196 | App changes waiting to merge share one iPhone run (T-4122, 4.3) | Idris with Odalys | on by Monday 11-23; measured to 11-30 |

</div>


- **The dates are Idris's**, and mine to hold or move in the open. My draft had 11-16, 11-17 and 11-18. He could
  not hold them: the parts that touch the merge tools wait on the audit-implementation session's one batch a day
  (rule 62). T-4122 said the grouped iPhone run would be on by 11-18. It is now 11-23, so its measured week ends
  on the freeze day, 11-30.
- **Not done here.** The five lines the audit marked remove or merge wait for T-4101. The 76 review lines wait
  for T-4098. T-4195 and T-4196 have no short name in ops/task-names.tsv, because their titles are over 48
  characters; the site shows the title.
- **Closing, 6:4x PM ET 11-12.** The lane b branch merged (989c0239ef, a4a15dc8fb, d84c7fee52 on main): all 206
  links, the 14 lifted holds and the note on T-4191 are on the board. Since the post at 1:39 PM, eight steps were
  finished and ticked (T-3664, T-3688, T-3758, T-3766, T-3852, T-4199, T-4201, T-4205), so 198 are open. T-4195 and
  T-4196 now have short names in ops/task-names.tsv. T-4098 carries a note on the 76 review lines: judge them by
  feature. T-4212, an app line written this afternoon, was given "part of T-4185" by its author; it is not in the
  list, and the board's Links field, not this file, is the live record of what belongs to a feature.

## 6. What would make this fail, and what is not measured

- **It arrives late.** The feature session is on by 11-18 and the freeze is 11-30. That is twelve days of use
  before the freeze. The grouping on the board helps from today; the faster running does not.
- **Larger merges go red more often.** A red at the merge then costs a bisect. Guard: the card's test classes
  after every step, and the bound of ten steps. Not measured yet: how often a change that was green in its session
  goes red at the merge. T-4194 counts it, and it decides the ten.
- **Feature sessions wait on each other at the one Xcode lock.** Every per-step build and test run is local.
  Guard: two app feature sessions at a time until the lock wait is read.
- **One larger review is a worse review.** Guard: the reviewer reads commit by commit, and each commit is one
  step, the size of today's line; ten steps is one sitting. Count: findings per step, before and after.
- **A session stops in the middle of a feature.** It happened to this task at 11:10 AM today. Guard: the session's
  end is a merge point, so what was committed merges and the next session starts at the first open step.
- **The card's test classes miss a break somewhere else.** Guard: the whole suite still runs on the iPhone
  Simulator at every merge, and main's own green check stands behind it.
- **Six done conditions need a real iPhone.** Those ticks wait on a TestFlight build and a look by the Investors.
  The merges do not wait.
- **A feature is the wrong size.** T-4181 has 27 steps and T-4191 has six. Guard: a feature is split by a recorded
  decision when its first merge shows two done conditions inside it.
- **A P0 fix waits behind slower work in its feature.** Guard: a session takes P0 steps first, and a crash, a data
  loss or an App Review reject runs alone.
- **The 27 is arithmetic.** No feature has merged this way yet. The first week's counts replace it.
- **The merge tools have one owner for now** (the audit-implementation session, rule 62). T-4194, T-4195 and
  T-4196 wait on its daily batch for the parts that touch them. Odalys has not yet confirmed her side of T-4196.

## 7. T-4195: an iPhone pass is reused when the app's inputs did not change

Idris, 2026-11-12. Design: [`ops/plans/task-process-redesign.md`](task-process-redesign.html) 4.2. Code: `tools/xc_inputs.py` (the key),
`tools/xc_green.py` (the kept passes), `tools/land_xc.py` (the reuse and its record), `tests/xc_inputs_test.py`.
The two counts below come from `python3 -I ops/plans/app-features-count.py`.

### 7.1 What is built

- **The key** is one hash over what the iPhone build and PyWidgetTests read at a commit. It covers all of
  `pywidget/`; `tools/xc.sh`; every `tools/` file that xc.sh, `project.yml` or a script under
  `pywidget/ios/scripts` names, and the modules those import (23 files today, `python3 -I tools/xc_inputs.py list`
  prints them); and `log/assets.md`, which the "Install Python packages" build phase reads. All of `pywidget/` is
  in because 34 test files build a path from their own place in the source tree and read fixtures through it, so
  no folder there can be called unread without checking each test. The rule has a version, and the tool's own bytes are hashed with it, so a
  change to the rule cancels every kept pass.
- **What is kept.** Only a pass (exit 0), for 24 hours from its own result. A red at a key takes the key out. A wait
  (75), a job the runner stopped (143) and a job the runner could not take (3) neither keep nor remove anything.
- **The reuse.** `land_xc.py` prequeue, ensure and check look for the commit's tree first (T-3759), then for its
  key. A pass found by the key is the answer: no job is queued, and one row with event "reused" goes into
  `ops/metrics/land_xc.jsonl`. The row names the key, the rule, and the pass: its job, commit, tree and time. The
  merge queue's gate calls `land_xc.py check`, so it is answered the same way and no pipeline tool changed.
- **Found while reading the build.** `log/assets.md` is read by the build, but land_xc.py's list of paths no Xcode
  run reads (T-3102) had all of `log/` on it. It now counts that one file as read.
- **Tests.** 87 checks, all passing. 16 bugs planted one at a time in a scratch copy were each caught.

### 7.2 The count: how much of the 384 s is the build

At most about 74 s, a fifth. Three quarters of the run is the tests themselves.

The window is the redesign's own: result rows from 2026-11-06 8:43 AM to 2026-11-12 6:48 AM ET. 124 rows, 118
with a verdict, 81 passes with a median of 384.0 s. All 81 carry both marks.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 7.2 The count: how much of the 384 s is the build, scrolls sideways" data-n="4" style="--tw:571px" markdown="1">

| Part of a passing run | Median | Quartiles | Share of its job |
|---|---|---|---|
| Before xc.sh starts: the runner's fetch checks, unpack and xcodegen | 13.1 s | 11 to 19 s | 4% |
| xc.sh's start to the end of the first test class: build, install, launch | 74.0 s | 56 to 98 s | 20% |
| From there to the job's end: the test classes, the verdict, the shutdown | 282.0 s | 257 to 308 s | 76% |

</div>


- **How it was measured.** The job list is the main checkout's `ops/metrics/land_xc.jsonl` (the file is not in
  git, and this worktree has none). Each job's times are in the runner's `result.json` on
  `origin/macbook-results`. Two marks cut the job's counted seconds: the time in the name of xc.sh's log, and the
  first "Test Suite ... passed at" line the summary kept.
- **The same count on a later window** (to 6:50 PM 11-12, 103 passes, median 387.9 s): 12.7 s, 73.0 s, 303.0 s.
  Reds in the first window (37, both marks on 29): 15.6 s, 61.0 s, 236.0 s.
- **What it is not.** The records hold no mark between the end of the build and the first test, so 74 s is the
  build's upper bound: it includes the install on the Simulator and the test host's launch. The runner runs one
  `xcodebuild test`, not a build-for-testing and a test-without-building. Each job builds in its own folder, so
  every build is a full one. The three medians are each their own and do not add up to 384 (they sum to 369).
  About 26 s more lie around the steps (the checkout before them, reading the log after); the 384 s does not
  count them.
  `ops/metrics/xc.jsonl` holds the Mac mini's own runs and no split of build and test, so it was not used.
- **What it means for the redesign's open question.** Running only the touched test classes would be cheap. Such
  a run would cost about 87 s (13 + 74) plus those classes' own time, against 384 s. That is an estimate from
  these medians; no filtered run was timed.

### 7.3 What the key would have answered last week: nothing (an estimate)

I replayed last week's jobs against the key: 149 jobs that ran and returned a verdict, 11-06 to 7:09 PM 11-12.
A job counts as answered when a pass with its key was kept at the moment it was queued.

- **0 of 149 would have been reused.** The 149 jobs have 144 different keys, and none matched a pass that was
  kept when the job was queued.
- **Why.** The land already asks for an iPhone run only when a branch changes what the app is built from. 146 of
  the 149 branches changed an input themselves. A branch that changes only records or host tools rarely reaches
  the MacBook (3 of the 149 did), so there is almost no run for the key to save.
- **A finer key would not help.** Leaving out the app guide, `templates/`, `pywidget/tools/` and the docs outside
  `docs/design/` also gives 0 of 149. I did not check that those folders are unread, and I propose no line for it.
- **Where a reuse can still come from.** The same app content checked a second time after only records moved:
  a gate train and its spare's land with a record commit between them, or a lane's retry under another id. Last
  week five jobs repeated an earlier job's key, and none of them was queued after a pass at that key.
- **So the expected week's count is close to zero.** The key is safe and costs about one second a check. If the
  week's count is zero, section 4.2 should come out of the redesign's "three layers" arithmetic.

### 7.4 The week's count of reuses (T-4223 writes it here)

Not counted yet: no reuse can exist before this lands. T-4223 (Idris) runs, a week after the land:

`python3 -I ops/plans/app-features-count.py reuses <main checkout>/ops/metrics/land_xc.jsonl --since <land> --until <land + 7 days>`

It writes here: the window; checks answered by the app key and by the tree key, the gate's apart from the
lanes'; jobs queued; results; and the saved MacBook minutes as an estimate. It also says whether the done
condition's first half is met: a land's record that shows a reused pass by its key.

**Live check, 9:10 AM ET 2026-11-14 (Idris). This is not the week's count.** The window runs from the land
(52aa4b75fb, 7:31 PM 11-12) to the record's last row (8:02 AM 11-14): 66 rows. Jobs: 36 queued, all by the main
gate's check (slots m, m2, m3 and m5); no lane's land queued one. Results read: 30, of them 24 passes and 6 reds.
Six jobs had no result read, so nothing was kept for them. Kept passes: 18 are in the store now, one for every pass
read in its last 24 hours, the newest J-20261114-0751-land-m-269dc7 (T-4431). The 6 older passes are past the 24
hours and no longer there to read. Each of the 18 rows carries the key I get again from its commit, and has its
pass row in the record. Reuses: none, by key or by tree, and none should have fired. I took the key of each queued
job's commit (`python3 -I tools/xc_inputs.py key <commit>`, one rule for the whole window): 36 jobs, 36 keys. Every
job changed app files against its base, so no job had a pass kept at its key when it was queued. No bug found and
no tool changed. `tests/xc_inputs_test.py` passes 87 checks and `tests/land_xc_test.py` 50.

The check found two things that the week's count should be read with:

- **The main gate answers a repeat itself, before the key is asked.** `main_gate.py check` looks for its own
  verdict by its own content key first. T-3900's land at 11:16 PM 11-12 shows it: "already verified:
  J-20261112-2258-land-m2-5857de passed this content". Every path the gate's key covers is inside the app key
  (read on three trees: the window's first job, its last, and main), so the same app key is the same gate key, and
  the gate's verdict is found first. Through the main gate a "reused" row can then only name a pass that another
  road kept. All 36 jobs were the main gate's, so the row the done condition asks for needs a lane's land or the
  merge queue's gate, and neither queued a job in this window.
- **A document under `pywidget/docs` ends a kept pass.** Main took 526 commits after the land, up to 3e2954af2c
  (8:54 AM 11-14). The key held through 486 of them and changed at 40. At 22 the gate's key changed too. The other
  18 changed only documents under `pywidget/docs` (reviews, how-it-works, decisions), which the gate's key leaves
  out and this key keeps in (7.1). T-4431's pass, read at 8:02 AM, stopped matching main two commits after it
  landed, at a review file (5be3b1f655). It cost no job here: the 36 jobs have 36 different gate keys as well. I
  propose no change to the rule today; T-4223 weighs it with the week's numbers.

**Reading, 11:4x AM ET 2026-11-19 (Idris, T-4195's done condition).** The main checkout's
`ops/metrics/land_xc.jsonl` from 8:02 AM 11-14 to its last row (11:05 AM 11-19): 592 rows, 293 jobs queued (117
by the main gate's slots, 176 by lanes), 156 results (144 passes, median 454 s; 10 reds; 2 errors). **6 rows are
"reused", all by the app key (rule t4195-v1), none by tree, none through the main gate** (its own verdict answers
first, 7.4). Three came through a lane's prequeue, three at a land:


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 7.4 The week&#x27;s count of reuses (T-4223 writes it here), scrolls sideways" style="--tw:761px" markdown="1">

| Time (ET) | Lane, task | Via | Key (first 12) | Pass it named |
|---|---|---|---|---|
| 11-15 6:36 AM | a3, T-4089+T-4430+T-4280 | prequeue | 68cd5054abb2 | J-20261115-0550-land-a45-45e595 |
| 11-15 6:25 PM | a, T-4282+T-4293+T-4512 | prequeue | e464a9e4a815 | J-20261115-1802-land-a45-142e5a |
| 11-16 7:13 PM | a50, T-4494 | prequeue | 949de4190bfd | J-20261116-1858-land-a3-365856 |
| 11-17 12:58 AM | b3, T-4182 | at land | c8844b40cfda | J-20261117-0042-land-b3-37aaa8 |
| 11-18 12:46 AM | g11, T-4817+T-4796 | at land | 2e20d8cde31e | J-20261118-0007-land-g10-56245a |
| 11-18 1:05 AM | g10, T-4796 | at land | 1d9a618c5b12 | J-20261118-0047-land-b40-549235 |

</div>


Each named pass has its own "passed" row in the record, read 0.5 to 30 minutes before the reuse. I made the
T-4182 key again from the pass's commit (a85e176c83), the landed head (a98d07901f, on main) and the lane's tip
(8a10936fcb): all three give c8844b40cfda..., and lane b3 queued nothing more until 5:02 PM. One reuse (a50,
T-4494) was followed 14 s later by a queued job for the same task, a new prequeue on a moved tip, so it saved
no job. The others each saved one MacBook job: about 5 x 454 s, some 38 minutes in five days, against 293 jobs
queued. That fits 7.3: the key is rarely the answer, and when it is, the cause is the same content landed again
after a retry or a shared pass between lanes. No tool changed.

**Read again at the tick, 2 PM ET 2026-11-19 (Idris).** To the record's last row (1:48 PM 11-19): 594 rows after
8:02 AM 11-14, still 6 "reused". The six are lines 578, 650, 739, 754, 874 and 879 of the main checkout's
`ops/metrics/land_xc.jsonl` (a row in the order of the table). The land's record the done condition asks for is
line 754: event "reused", via "at land", by_key "app", rule t4195-v1, key c8844b40cfda128d..., task T-4182 on b3,
pass_job J-20261117-0042-land-b3-37aaa8 at a85e176c83. The count covers 5 days and 6 hours, not a full 7: 6 reuses,
5 jobs saved. The two optional pipeline edits (7.5) are still not on main: `merge_queue.py` counts in `xc_reused`
only a pass kept by tree, and `personal_land.sh`'s floor still leaves out the build's other paths. They stay with
the audit-implementation session; the line is done without them.

### 7.5 Not done

- A pass that ran on the Mac mini (the land's fallback, the gate's run "here") is not kept by the key. Only a
  MacBook job read through `land_xc.py` is.
- A job already queued for a lane before a kept pass answers it is not withdrawn. T-3759's reuse by tree has the
  same gap.
- The gate's own count of reuses does not count one the key answered. The note on T-4195's line gives the
  audit-implementation session the two lines for it (rule 62).
- The land's rule for when a branch needs the iPhone run at all (`personal_land.sh`, floor) names fewer paths than
  the build reads. It leaves out `pywidget/tests/` fixtures, `pywidget/licenses/`, `log/assets.md` and the
  top-level tools the build runs. That is in the same note; I changed nothing there.

## 8. T-4413: the lines judged after the list was written (12:5x AM ET 11-14)

Ines, lane a2. The list was the state of 11-12. On 11-13 the audit wrote a verdict for the lines the list had left
alone, most of them review lines, and for lines written during the Restructuring (ledger rows of slices 2, 3 and
4, all dated 11-13). At 12:35 AM ET 11-14 the check showed 47 faults: 45 lines judged keep that sat in no
feature and were not listed outside, and 2 entries in "added" that the ledger had judged since. It now shows none.

### 8.1 What was done

- **40 lines are steps of a feature.** 15 are app work (12 build, 2 test, 1 ios) and 25 are review lines. No
  feature was renamed, split or joined, and no Target, test class or done condition changed: the grouping waits
  on the Restructuring (an Investor #41 c6854106654; the Operator's note on T-4092, 08:4x 11-13).
- **5 lines are listed outside,** each with its reason in section 4: three are not app work (T-4092, T-4221,
  T-4304) and two wait on the Restructuring and are not decided here (8.3).
- **T-4202 and T-4203 left "added".** The ledger judged both keep on 11-13. Both stay steps of T-4189.
- **The check has two new parts.** It now fails on a "placed" entry whose line is a step of no feature, so a
  reason cannot outlive its line. It also prints the lines whose ledger verdict is tick (3 now: T-3495, T-3680,
  T-3718), which it used to leave out, so the counts add up: 298 open app lines are 242 kept (226 in a feature,
  16 outside), 48 marked remove or merge, 3 marked tick and 5 with no ledger row.

### 8.2 How each line was placed

In this order, and the first that answers decides:

1. The line's own Links field, where its author set one (6 lines: T-4220, T-4280, T-4281, T-4404 to T-4406).
2. The link in its ledger row, where the judging or the links step (T-4098) had set one (13 more lines). For a
   review line the rule is T-4409's: a kept review line is part of the feature whose code it reads.
3. The step it comes from. A fix that came out of the review of a step sits in that step's feature, as the
   lines in "added" do.
4. The files it changes or reads, matched against the features' Targets.

The other 21 lines had no feature in their ledger row and were placed by 3 and 4. For two of them the row's flag
had named another feature by subject: T-4239 (T-4181) and T-4291 (T-4191). Two more flags named two features and
the list took one of them: T-4290 (T-4186 or T-4191) and T-4244 (T-4182 or T-4187). The list follows the step and
the file. A feature's Targets are what keeps two features from being built at the same time, and a step whose
files sit in another feature's Targets would break that without the table showing it.

The counts in this section, and the files behind rule 4, are the output of `ops/plans/T-4413-placed-counts.py`
(`--match` prints each line's files and the features whose Targets hold them).

Each reason is in ops/plans/app-features.json under "placed". This is their copy:

**T-4180: Every premade widget draws on the iPhone** (3)

- T-4239: from T-4238, Pernille's review of T-3900, a step of this feature; its five points are in App/Bridge/WidgetWriter.swift, a Target here. The ledger's flag named T-4181 by content; the list goes by the step a line comes from and by its file.
- T-4302: from T-4300, the review of T-4277, a fix that came out of the review of T-3899, a step of this feature; the missing test is on App/Bridge/WidgetWriter.swift:406, a Target here, beside the hung-store tests in WidgetStepTimeoutTests, a test class on this card.
- T-4043: review of T-1289 (a703a964ae: Shared/TreeNodes.swift, TreeRules.swift and TreeView.swift, all Targets here). A kept review line is part of the feature whose code it reads (T-4409's rule).

**T-4181: Widgets refresh on their own and by a tap** (8)

- T-4280: its own Links field says part of T-4181, and Restructuring decision 14's answer names it: 'the lane choice per widget (refresh feature, T-4181)' (06-decisions.md, Changes).
- T-4404: its own Links field says part of T-4181; from T-3825, Pernille's re-check of T-2494; the code is Shared/ExtensionLane.swift, a Target here.
- T-4405: its own Links field says part of T-4181; from T-3825 (L2); the code is Shared/ExtensionLane.swift, a Target here.
- T-4406: its own Links field says part of T-4181; from T-3825 (L3); the test is in ExtensionLaneTests, a test class on this card.
- T-2938: review of T-2048's change to Shared/ExtensionLane.swift (29b7d6165), a Target here. That commit is not on main (ledger row, 11-13), so the read waits until the fix lands again.
- T-4032: review of T-2230 (749b555036: Shared/ExtensionLane.swift, a Target here).
- T-4046: review of T-1972, an open step of this feature (ledger link, 11-13).
- T-4049: review of T-1732 (1e8077ff42: App/Runtime/_pywidget_runtime/lane.py, the Python half of the widget lane). The folder is a Target here and of T-4189; the lane is this feature's.

**T-4182: A failing widget says so and can recover** (2)

- T-4244: from T-4242, Pernille's review of T-3895, a step of this feature; the fix is in Shared/RunLog/RunLogExport.swift, inside a Target here.
- T-4076: review of T-1643, an open step of this feature (ledger link, 11-13).

**T-4183: The Gallery shows, previews and opens every premade** (3)

- T-4047: review of T-2409, an open step of this feature (ledger link, 11-13).
- T-4060: review of T-2296, an open step of this feature (ledger link, 11-13).
- T-4082: review of T-3563 (pywidget/widgets/premade, inside a Target here; ledger link, 11-13). By subject (sensors) T-4188 would also fit; the feature session may move it.

**T-4184: A person's own script becomes a Home Screen widget** (3)

- T-4022: review of T-1442 (c70fdd74f5: the words iOS shows outside the app). Two of its four app files are Targets here (App/Intents/RunScriptIntents.swift, Shared/WidgetPlacement.swift); one is T-4181's and one T-4180's, and its test class (SystemStringsTests) is on T-4191's card. Most files decide; the feature session may move it.
- T-4024: review of T-2316 (0e3126a7a3: App/Intents/RunScriptIntents.swift, inside a Target here). Restructuring decision 9 decides whether the gate it reads stays as written (ledger row); the file is this feature's either way.
- T-4040: review of T-0945 (8c1bbebdc2: App/Projects/WidgetScriptSave.swift, inside a Target here, and Shared/WidgetPlacement.swift, a Target here).

**T-4185: Launcher widgets open the apps a person chose** (4)

- T-4220: its own Links field says part of T-4185; from T-4217, Pernille's review of this feature's steps (t4185-steps-pernille.md, S8).
- T-3970: review of T-3675 (Shared/LauncherSlots.swift and LauncherPremadeSlots.swift, Targets here; ledger link, 11-13).
- T-4020: review of T-3664, a step of this feature (ledger link, 11-13).
- T-4068: review of T-3763 (App/WidgetTapRouting.swift, a Target here; ledger link, 11-13).

**T-4186: The editor completes code, shows errors and previews** (7)

- T-4256: from T-4253, Maren's design read of T-2261, a step of this feature; the marks are drawn in App/Editor, a Target here. A worker copy is held for it (ledger: active), so it is listed and not changed.
- T-4257: from T-4253 (finding 5), Maren's design read of T-2261, a step of this feature; the label is the editor's (spec s3.3).
- T-4290: from T-4289, Pernille's review of T-4258, which comes from T-4253 and so from T-2261, a step of this feature; the fix is in App/Editor/CompletionList.swift, inside a Target here. Large text is also T-4191's subject, but no Target of T-4191 holds an editor file.
- T-4291: from T-4289 (L2); the test is CompletionUITests, on the editor's completion list (App/Editor/CompletionPopover.swift, inside a Target here). The ledger's flag named T-4191 by subject; the list goes by the step a line comes from and by its file.
- T-4292: from T-4289 (L3); the two strings are in App/Editor/EditorMarks.swift, inside a Target here.
- T-4281: its own Links field says part of T-4186 and needs T-4280, and Restructuring decision 14's answer names it: 'the editor's lane, memory and time display (editor feature, T-4186)' (06-decisions.md, Changes).
- T-4048: review of T-0622 (50a8e26197: App/Editor/EditorBench.swift, inside a Target here, with EditorGateUITests, a test class on this card).

**T-4187: Scripts run, ask questions and stop cleanly** (1)

- T-2629: the re-review of T-2603 and T-2604, findings F1 and F2 of the re-review of T-2583, a step of this feature (74fba4bd3: App/Device/PromptDesk.swift, a Target here; PromptPlacementTests, a test class on this card).

**T-4188: Location, steps and notifications work in scripts and widgets** (1)

- T-4058: review of T-0703, an open step of this feature (ledger link, 11-13).

**T-4189: Scripts reach any https service through iOS** (3)

- T-4311: from T-4309, Pernille's review of T-3820, a step of this feature; the fix is in Shared/NetFetch.swift, a Target here.
- T-3823: review of T-3401's first slice (tools/openssl_gate.py, a Target here); T-3401 is a step of this feature. It closes when T-4142, also a step here, lands (ledger link: needs T-4142).
- T-4312: review of the https shim fixes (cff2e415eb: App/Runtime/_pywidget_runtime/systls.py); the shim is T-3400's, a step of this feature. The folder is also a Target of T-4181; the shim is this feature's.

**T-4190: Settings and Pro: buy, restore, themes** (3)

- T-4031: review of T-0444 (1f342fb236: App/Acknowledgements.swift, a Target here).
- T-4067: review of T-2715 (the Settings title: App/SceneFile.swift and SettingsUITests, a test class on this card; ledger link, 11-13).
- T-4077: review of T-2499 (App/Settings/SettingsView.swift, inside a Target here; ledger link, 11-13).

**T-4193: TestFlight builds and the App Store page are ready** (2)

- T-3349: review of T-1839, the Release-only privacy scan build phase, which decides whether a Release build fails before upload (ledger link, 11-13).
- T-4063: review of T-2318 (what the Release app carries: ProjectManifestReader.swift moved to Core, project.yml; ledger link, 11-13).

### 8.3 Waiting on the Restructuring, not decided

- **T-4301** waits on Restructuring decision 9 (are any premades Pro). As written it follows T-3899, a step of
  T-4180, in WidgetWriter.swift; if every premade is free, what is left of it is background refresh's, T-4181.
  Not placed until 9 is answered.
  *11-17 (T-4669):* 9 is answered (#278, 9:43 PM ET 11-16): all 12 premades free and unmarked, background refresh
  free; premades that use a Pro feature carry a Pro tag (#41, 12:27 AM ET 11-17), so its gate read is T-4692's to judge.
- **T-4286** waits on the Restructuring's new feature list. It is a one-day phone probe for the Builder, and the
  Builder is none of the 14 features (06-decisions.md, Changes: "New features ... The Builder").

Three placed lines carry an open decision in their ledger row that does not move them: T-4024 (decision 9 decides
whether the gate it reads stays; the file is T-4184's either way), and T-4257 and T-4281 (decision 22 may change
how they look, not which feature builds them).

### 8.4 Left open

- **The board's Links fields are not changed.** 34 of the 40 lines do not yet say "part of" their feature on this
  lane's copy of the board. The script's `--links` output holds the value for each (no cycle). Setting them is
  the links step's work (T-4412, T-4098) and the apply's.
- **21 ledger rows name no feature yet.** Eight are the review lines of step 2 of ops/plans/T-4098-handoff.md
  (T-4022, T-4024, T-4031, T-4032, T-4040, T-4043, T-4048, T-4049). The other 13 are the lines placed by rules 3
  and 4 above. Their features are decided here; the links step takes them from "placed".
- **Five app lines have no ledger row** and are not in the list: T-4414 to T-4418, written on 11-13 from T-0678
  and T-1440. Each already says "part of T-4181" on the board. They are placed when they are judged.
- **The two P0 features grew.** T-4180 has 3 more lines (P1, P2, P3) and T-4181 has 8 more. Whether phase A's
  phone proof waits for every step of T-4180 is not decided by this list.
- **Two placements are close calls** and say so in their reason: T-4022 (its files span three features) and
  T-4082 (premade files, sensor subject). The feature session may move either.
- **A review line is a step like any other to the feature session tool** (`tools/feature_session.py packet`
  lists T-4312 among Idris's steps of T-4189). Whether a session takes a review beside its build steps is
  T-4194's to settle.
- **The merge estimate counts review lines.** "One merge for every ten steps" now gives 31 at the fewest; with
  the 25 review lines left out it is 29. Under 3.2 point 5, still a proposal, a kept review folds into the
  feature's one review.

## 10. T-4823: features become their own record, process work included (11:15 PM ET 11-18)

Asked: an Investor #41 c6968175224 (10:31 PM ET 11-17), ruling #41 c6969647537 (12:06 AM ET 11-18), #325 c6998574912
with the Operator's reply c6998606674 item 2. Every task is in one feature; features are records F-N in one list.

- The record: `ops/plans/features.json`, written by `tools/feature_record.py build --write` from this plan and the
  board of 11:15 PM ET 11-18. The 14 app features are F-1..F-14 (their T-IDs kept as `alias`); this file and
  `app-features.json` stay their plan. Each feature has id, alias, title, kind (app or process), priority, status,
  scope (its members' Targets), members and origin (why its members are together).
- Grouping by code, no model: two open lines share a feature when one comes from the other, when they name the same
  plan page, when they come from the same Investor comment (the request, not a comment cited for context), or when
  their Targets are the same set. A line whose Targets hold a gate or scheduler file (merge limit 1) is always alone.
- What it gave: 217 features. Process: 9 features of 2 to 6 lines (29 lines) and 142 one-task features (24 of them
  alone because they touch the gate or scheduler). App, outside the 14: 6 new groups (42 lines) and 46 one-task.
  Most process lines share no source, plan, request or Targets with another open line, so by proof they stand alone.
- The add's rule (`feature_record.py place`, called from `feature_place.py at_add` for every new line, any kind):
  join an open task with the same Targets and Done when (a tool's line: same tool and same test or record), unless
  that task is waiting to merge, past ~45 min, has another owner, or sits in another feature than the one the line
  names; then a new task linked to it in its feature. Otherwise the feature the line names, else the feature of the
  line it comes from, else the app feature the placing rules give; none or two: a new one-task feature.
- Today the add prints the answer and writes no line; `feature_record.py sync --write` puts every open line not
  yet in the record into it by the same rule. Acting on a join at the add, running sync after each add, the
  card's Feature field, and process features in `feature_session.py` are the follow-up line from T-4823.

## 11. T-4823: process lines placed at the add, the replay, and place turned on (11-19)

- The add (`feature_place.py at_add`, from `board_tick.py add`) now places a line that is not app work by the
  features record's answer (`feature_record.py place`), with the app lines' proof rules. One process feature by
  proof: the line gets "part of <that feature's line>" (its alias, else its one umbrella: the open member another
  member names with "part of"); a feature with no line of its own gets no link, only a message naming it. None or
  two: flagged, never guessed and never held; it runs alone as a one-task feature (Evan #41 c6968663984). A P0 or
  Investor-cited flag says "for Ines". A line with a gate or scheduler file in its Targets is never grouped. A
  process line whose source sits in an app feature is flagged, not placed there: the record groups process work
  with process work (build), and the first replay put 8 lines into app features that way.
- Replay, board of 9:42 AM ET 11-19, record of 8:31 AM 11-19. App steps (`feature_place.py replay`): 185 judged
  <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span>, 14 placed in the feature the list has, 0 in another, 171 flagged. Process lines (each open process line
  taken out of the record and judged blind, its own Links set to none; `python3 ops/plans/T-4823-replay-process.py .`):
  195 lines; 24 put in the feature the record has (5 linked to its line, 19 in a feature with no line, so no link
  written), 1 in another (T-4823 itself: its source T-4814 is in F-135, the record grouped it by its Investor
  comment into F-128; no link would be written), 144 flagged, 27 alone for gate or scheduler files. Before the
  app-feature flag the same replay gave 9 wrong of 33. Two of the 144 flags (T-3823, T-0863) are steps a person
  listed in an app feature, which no add is.
- Read with care: the record was built with the same "comes from" key the add uses, so agreement on those lines is
  partly by construction; the plan, comment and Targets keys the build also used are not in the add's rule, which
  is why most grouped process lines come back flagged (they run alone, as before).
- Misplacement rate: 0 of 14 app placements, 1 of 25 process placements (4%), 0 of the 19 links the add would
  write. `ops/feature_place.json` is set to place on that count. Hold stays off.

## 12. T-6807 and T-6808: the three-part project screen, the widget's Settings and Edit Widget (12-02)

Part of T-4186 (T-6807's Links). Asked: an Investor #325 c7354015890 (1:09 PM ET 12-02), "do it" to the proposal
c7352449012 (11:46 AM ET), with Edit Widget on the Home Screen in 1.0 and the one-part skip; limited by c7355832862
(2:14 PM ET 12-02): Edit Widget only if it and the app's Settings stay in step both ways. Plan: ADR-008 section 23.
Drawing: `documents/app/project-screen.md` (Maren, 54127455c9).

- **Owner:** Idris. **Reviewer (Commandment 13, once per merge):** Pernille; Maren checks the look. **Priority:** P1.
- **Done when:** `seen:` on the iPhone 17e Simulator, a project opens on Widgets, Pages and Shared; a one-widget
  project opens straight on its widget; a widget shows its display, one Settings section and its files; a Settings
  edit is seen by the placed widget; Edit Widget on a long-press shows the same Settings, kept in step both ways (or is
  left out of 1.0 if T-6825 says no); light and dark.
  *2026-12-02: "a one-widget project opens straight on its widget" is withdrawn by Evan's rule of 5:01 PM ET (#325
  c7360113379, `log/rulings.md` 5:01 PM): every project opens on its project page, one with a single Widget, Page or
  Script too (one card), with Add for a Script, Widget or Page always in view; T-6820 is not built.*
- **Evidence:** screenshots of the three-part screen, a widget opened and the Edit Widget card, light and dark; the
  land:xc runs of the steps' tests.
- **Targets:** `pywidget/ios/App/Projects`, `pywidget/ios/App/Pages`, `pywidget/ios/Shared/WidgetPlacement.swift`,
  `pywidget/ios/Widget`, `documents/app/project-screen.md`.
- **Test classes for a step:** ProjectPartsTests, ProjectSetupUITests, PremadeSettingsTests, WidgetActionSettingTests,
  WidgetPlacementTests, ProjectSendPlanTests, BuilderCanvasUITests, EditWidgetUITests (new).
- **Open before building:** whether tap and button choices can be offered in the Edit Widget card, and whether its
  card and the app's Settings can be kept in step both ways (spike T-6825); a "no" on either check means Edit Widget is
  left out of 1.0, per the 2:14 PM ruling (#325 c7355832862), and T-6826 to T-6830 are dropped; what an
  "extension" is (asked in [`ops/plans/T-6807-date-effect.md`](t-6807-date-effect.html)).
- **Date effect:** built, likely 1.75 slot weeks later (Sun 2027-07-25); Edit Widget left out, 0.35 (Thu 2027-07-15)
  (ADR-008 s23.8), not yet in `ops/milestones.json`.
- **Steps (each about 45 minutes, Idris, P1, part of T-6808), in order:**

- T-6818 [build] Group a project's parts as Widgets, Pages and Shared
- T-6819 [build] Draw the project screen in three parts
- T-6820 withdrawn by the 5:01 PM rule (#325 c7360113379): every project opens on its project page, not built
- T-6821 [build] Open a widget on its display, Settings and files
- T-6822 [build] Show what a widget shows in its Settings section
- T-6823 [build] Put When tapped and Buttons in the widget's Settings
- T-6824 [build] Edit a widget's display in place with the Builder
- T-6825 [build] Find what Edit Widget can show on iOS 27
- T-6826 [build] Add the widget's Settings to the Edit Widget sheet
- T-6827 [build] Add When tapped to the Edit Widget sheet (only if T-6825 finds it can)
- T-6828 [build] Keep the Edit Widget card and the widget's Settings in step both ways (nothing per placed copy)
- T-6829 dropped by the 2:14 PM ruling (#325 c7355832862): no per-placed-copy choices
- T-6830 [build] Change a setting from Edit Widget in a UI test
- T-6831 [build] Bring the project screen's docs page and app guide in line

## 13. Invisible background

T-6962 (Ines, 10:3x AM ET 12-10). Asked: an Investor #325 c7372164600 (3:21 AM ET 12-03), one premade background choice
in the Builder, "Invisible": the person's screenshot of an empty Home Screen page, cut at the place the widget sits, so
what draws on top looks like part of the Home Screen (an app launcher at the largest size is the first use); and
c7372241928 (3:25 AM ET 12-03): "Add this to the board as another feature I am excited for". Builder step until today:
T-6961. Idris's research so far: [`ops/plans/T-6961-handoff.md`](t-6961-handoff.html) (12-08).

- **The umbrella is T-6961, not a new ID.** Evan starred T-6961 on Home (`investors/favorites.json`, commit
  97019c8a61). `tools/fav_notice.py` posts on #325 when a starred line is ticked on main, and an umbrella's tick is
  refused while any of its steps is open, so his star now means "tell me when the whole feature is done". A new
  umbrella would leave his star on a line that closes early and ask him to star again. T-6961's title and Done when
  already describe the whole feature. Its line carries a note saying so (queued from lane a3; it reaches the board
  when this branch lands).
- **Where it sits: inside the Builder, beside its steps.** T-6961 has been a listed step of T-4477 in
  `ops/plans/app-features.json` since 12-03, and the record (`ops/plans/features.json`) has it in F-16, the Builder.
  The twelve steps say "part of T-6961, T-4477", the form T-6808's steps use (section 12), so the add placed each of
  them in F-16 and `app-features-sync.py` lists them under T-4477 (its dry run, 12-10). They change the Builder's own
  files, so the session rule (3.2, item 11) would not run them beside the Builder anyway. What this costs: T-4477
  can't be ticked until the Invisible background is done. If the Builder should close without it, T-6961 becomes its
  own entry in the features list. That is a follow-up line, not done here: `feature_record.py` has no move, and a
  rebuild gives every feature after it a new F-number.
- **Owner:** Idris, with Maren on the look. **Reviewer (Commandment 13, once per merge):** Pernille, for the Swift and
  the Python; Maren checks the look. **Priority:** P2, as T-6961 had it, behind the Builder's P0 steps. Evan can raise
  it with a word on #325.
- **Done when:** `seen:` on the iPhone 17e Simulator, a Small and a Large widget with the Invisible background placed
  where the person said, their edges lining up with the wallpaper around them, light and dark; docs page
  `documents/app/builder-files.md` says how to set it up (T-6961's words; T-8110 writes the page
  `documents/app/invisible-background.md` and points to it from there).
- **Seen on:** the iPhone 17e Simulator (iOS 27). No phone proof gates it (#325 c7266537020). Evan's picture comes from a
  393 x 852 point screen, so what to try on a phone, including whether the wallpaper's motion moves it under a still
  widget, which no Simulator shows, goes on the Investors' TestFlight list (#422).
- **Evidence:** T-8109's Home Screen screenshots, light and dark, with their edge check, in `ops/evidence/T-6961/`;
  the land:xc runs of the steps; the docs page with its code-drawn diagram.
- **Targets:** `pywidget/ios/App/Invisible` (new), `pywidget/ios/App/Builder`, `pywidget/ios/Widget`,
  `pywidget/ios/App/Layouts/HomeScreenGridTable.swift`, `pywidget/python/pywidget_builder`,
  `documents/app/invisible-background.md` (new), `documents/app/home-screen-layouts.md`,
  `documents/app/builder-files.md`.
- **Test classes for a step:** HomeScreenGridUITests, HomeScreenGuideTests, BuilderCanvasUITests,
  BuilderLayerStyleTests, BuilderAppearanceUITests, InvisiblePieceTests (new), InvisibleStoreTests (new),
  InvisibleBackgroundUITests (new); in Python, `pywidget/tests/builder/test_theme.py` and `test_invisible.py` (new).
- **Open before building:**
  1. *A widget can't learn its place on the screen.* Checked 12-08 (Idris) against Apple's TimelineProviderContext
     page, saved under `research/inbound/apple/`: WidgetKit tells a widget its family, its size, the places it may
     appear and whether it is a gallery preview, and nothing about where it sits. So the person names the place.
  2. *A widget can't read the wallpaper.* Stated on T-6961, not yet checked against Apple's pages: T-8099 reads them.
     Until then the card says it is expected, not shown. The screenshot is the source either way.
  3. *Tinted and Clear.* Apple's Widgets HIG page (saved 11-04): in the clear look the system desaturates the widget
     and adds translucency and the Liquid Glass material; in the tinted look it desaturates the widget and applies
     the person's tint. So the picture can line up only in the full-colour looks, light and dark. T-8108 says so in
     the app and checks whether WidgetKit's rendering mode lets the widget draw a plain background there instead.
  4. *The grid is measured, not guessed.* T-7492's table (`HomeScreenGridTable.swift`) has one size measured:
     390 x 844 points (iPhone 17e, 16e, 14, 13 Pro, 13, 12 Pro, 12), iOS 27, standard icons, read from earlier
     Simulator logs. Every other iPhone size, the iPad, Large icons and Display Zoom are unmeasured. Its re-check,
     HomeScreenGridUITests, has never run. Evan's picture is 1179 x 2556 pixels, a 393 x 852 point screen, which is
     unmeasured: T-8101 measures it. Each further size is one run, added as a step when someone takes it. Until a
     size is measured the app refuses it with a reason, as the Home Screen guide does. The iPad (portrait and
     landscape) is not in this card.
  5. *Which edge.* For the 17e's Small widget the company has two numbers: 162 x 162 points, the frame the widget
     draws in (`documents/app/widget-sizes.md`), and 166 x 166, SpringBoard's frame (the icons' span and 4 points each
     side, the table). The piece must fill the first. T-8100 settles it on the Simulator.
  6. *The screenshot.* Evan's is an empty page in edit mode, where SpringBoard draws the icon grid smaller. Whether
     the wallpaper also moves or scales there is not known. T-8102 measures it, and whether Dark mode's dimming
     changes a dark wallpaper.
  7. *Memory.* The app cuts the piece, so the widget never decodes the whole screenshot. T-8107 measures the widget's
     memory with a Large piece loaded; nothing on this page claims a number before then.
- **Promises and privacy (Commandment 6).** The screenshot stays on the device, in the app group container the widget
  reads; it is never uploaded and never written into a design file that can be shared (a shared file carries the
  choice and the place only). The system Photos picker needs no Photos access; T-8104 checks that no new purpose
  string or App Privacy answer is needed. The app never says it always matches: it says when it won't (a new
  wallpaper, a moved widget, Large icons, Tinted or Clear, a dimmed dark wallpaper, an unmeasured size).
- **Date effect:** not yet estimated. Twelve steps of about 45 minutes is about nine hours of step work before review
  and merges. It is not turned into a date and not in `ops/milestones.json`. Whether it is in 1.0 is not decided.
- **Steps (each about 45 minutes, P2, part of T-6961 and T-4477), in order; the "needs" are on the lines:**

- T-8099 [research] Check that no iOS API gives an app the wallpaper (Idris)
- T-8100 [test] Settle which frame a wallpaper piece must fill (Idris)
- T-8101 [test] Measure the Home Screen grid of the iPhone 16 size, 393 x 852 points (Idris)
- T-8102 [test] Check an edit-mode screenshot shows the wallpaper unmoved (Idris)
- T-8103 [build] Add Invisible to the theme's background choices (Idris with Pernille; needs T-7108)
- T-8104 [build] Keep the picked Home Screen screenshot on the device (Idris with Maren)
- T-8105 [build] Work out a widget's piece of the screenshot (Idris; needs T-8100)
- T-8106 [build] Choose the widget's place for an Invisible background (Idris with Maren; needs T-8105, T-8103, T-8104)
- T-8107 [build] Draw the cut piece as the widget's background (Idris; needs T-8106)
- T-8108 [build] Say when an Invisible background won't line up (Idris with Maren; needs T-8107, T-8102)
- T-8109 [test] Show Small and Large Invisible widgets lining up (Idris; needs T-8108)
- T-8110 [docs] Write the Invisible background's page and diagram (Idris with Maren; needs T-8109)
{% endraw %}

</div>
