---
layout: "default"
title: "T-6253: what is really left in phase B"
section: "documents"
description: "The ticks are queued in this lane&#x27;s outbox and reach the board when the branch lands."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-6253-phase-b-left.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 50 · Thu Dec 10</span><span><code>ops/plans/T-6253-phase-b-left.md</code></span></div><h1>T-6253: what is really left in phase B</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, Thu 2026-12-10 5:28 AM ET. Asked by an Investor, #325 c7266045868, Sun 11-29 8:19 PM ET: "What is left in
phase B? most of these bullets are already implemented". Scope as changed by T-6256 under an Investor's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span>
(log/rulings.md 2026-11-29 8:54 PM, #325 c7266537020): no phone proof closes anything in B. Where a phone adds
something, the item goes on the Investors' TestFlight list (#422; plan.md dated line 12-10), which holds nothing up.

Method. Every open line on ops/board.md (main at 2dbe8b2c2a) that says "part of" a phase B feature (T-4181 to
T-4192, with Developer mode T-4688) was checked against main's code, tests and `git log main`. A line was ticked
only where the work its Done-when asks for is a commit on main I could see, with its test or review. T-4190 (Pro)
and T-4688 (Developer mode) have no open lines. Two grep hits are not steps: the T-4187 umbrella line (its note says
"part of T-4186") and T-0479 (Links: none since T-6256; its note says "no longer part of T-4191").

## Ticked today (9 lines, each with its commit and evidence)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Ticked today (9 lines, each with its commit and evidence), scrolls sideways" style="--tw:886px" markdown="1">

| Line | Feature | What it was | Commit | Worker |
|---|---|---|---|---|
| T-0793 | T-4181 | Background refresh for widgets (BGAppRefreshTask) | 68b4c9b1c5 | Idris |
| T-7140 | T-4181 | When the app's memory peak check holds against a save | 5517332c2d | Idris |
| T-6112 | T-4181 | Four Lows of the stuck-marker review | 14f6fe6ed2 | Idris |
| T-6971 | T-4183 | Add-sheet steps pinned by GalleryFaceTests | 35a854df8d, 92e920a115 | Maren |
| T-7963 | T-4184 | Builder AI chat closing clears stale widget clocks | 16e27bb1c1 | Idris |
| T-7964 | T-4184 | Save-all screens and Go Back's refused stop tested | c58b9f465b | Idris |
| T-7666 | T-4186 | Last Keep wording gone from Edit with AI | 6159354384 | Pernille |
| T-7859 | T-4187 | A late question never reaches the console | 7a9bb15469 (review f46857bcf4) | Idris |
| T-3401 | T-4189 | net.request, large bodies through a file, OpenSSL build gate | slices T-3820 to T-3823, c8ab8a1c00 | Idris, Pernille |

</div>


The ticks are queued in this <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s outbox and reach the board when the branch lands.

## Left in phase B

One fact covers much of T-4181: the widget extension lane (a widget's script running inside the widget, not the
app) is off in every shipped build (pywidget/ios/Shared/LaneGuard.swift); it is on only in a forced Debug or
lane-gate build. Six T-4181 lines (T-0678, T-0956, T-2021, T-4280, T-4494, T-5843) need that lane on, and T-1882
waits on T-0678. T-4280 and T-4494 are counted below as truly left, because widgets moving by size is an Investor
ruling (#283). Whether 1.0 ships with the lane on is the largest open question in B, and it is not yet recorded.

### T-4181 Widgets refresh on their own and by a tap (13 open)
- Truly left (4): T-6889 a whole-widget tap runs code without opening the app (merged, reviewed; its UI test has
  not run, the Simulator boot gate refused it); T-5820 App Store Connect accepts the motion purpose string (an
  Investor read of App Store Connect: App Review risk); T-4494 and T-4280 widgets move to the app by size (items 1
  and 2 merged; the Simulator recording with the lane on and the Investor readings are left; Investor ruling #283).
- TestFlight list: leave a placed widget a few hours with PyWidget closed and see it update by itself; with
  When tapped set to "Run without opening PyWidget", a tap runs and the app stays closed (once T-6889's test is
  green); the refresh glyph looks right and one tap gives one run row; every free premade looks right on the Home
  Screen in light and dark. For the Investors in App Store Connect, not the phone: a build carrying c08d9c8062
  processed with no missing-purpose-string mail (T-5820).
- Could move out of B (9): T-0678, T-0956, T-2021, T-5843 and T-1882 (all extension lane work; out if 1.0 keeps the
  lane off), T-1033 (four test mutants), T-4433 (Lock Screen tap, off for now), T-4435 (glyph on iOS 27.2 and a
  placed shot), T-5500 (premade colour test needs its Simulator run).

### T-4182 A failing widget says so and can recover (1 open)
- Truly left: nothing. Badge, Activity screen and 14-day keep are in code and tests.
- TestFlight list: a widget whose script fails shows the red badge on the Home Screen; its Activity lists the runs;
  the say-so <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> the mark.
- Could move out of B (1): T-7827, a test Low (first-kept vs last-kept reader).

### T-4183 The Gallery shows, previews and opens every premade (4 open)
- Truly left (2): T-4468 premade setup pages (all code and UI tests merged; a Simulator recording of placed widgets
  showing the values set is the one thing missing); T-5708 add-to-Home-Screen wording (Simulator check done; the six
  steps wait on the Investors' approve on #462).
- Also to settle: the umbrella says all twelve premades are free, but pro-flags.json tags Habits as Pro.
- TestFlight list: Get each of the seven set-up premades (Countdown, Sky, Overlap clocks, Distance, Habits, GitHub,
  Shortcuts), set it up, place it and see the widget show the setting.
- Could move out of B (2): T-6808 three-part project screen and Edit Widget (overtaken: setup went to T-7105 in the
  Builder, Edit Widget is out of 1.0 by T-6825; close or rewrite), T-7206 Page link review notes (P3, mostly
  overtaken).

### T-4184 A person's own script becomes a Home Screen widget (2 open)
- Truly left (1): T-0866 tell people when a helper file leaves widgets stale (code merged through 746816a6e6; the
  st.main and con.refresh.fail wording is still DRAFT <span title="Commandment 51: the Investors approve every visual before it ships.">C51</span> for Maren, plus a red-first test and a Simulator check).
- TestFlight list: make a script with a helper file, save it as a widget and place it; change only the helper and
  see the widget update or say it is out of date; Shortcuts' Run Script lists the scripts.
- Could move out of B (1): T-7995 Builder Undo test in every window (coverage Low).

### T-4185 Launcher widgets open the apps a person chose (1 open)
- Truly left (1): T-5978 a tap outside the app boxes opens Launcher Apps. It and the whole feature wait on the
  launcher release step (T-3107, #192): the six launchers are still behind the PYWIDGET_LAUNCHER build flag.
- TestFlight list, once released: each launcher slot opens its app; Launcher Apps adds, reorders and removes apps.
- Could move out of B: none.

### T-4186 The editor completes code, shows errors and previews (9 open)
- Truly left (3): T-7274 Edit with AI previews in the preview sandbox (P0 by an Investor 12-09; sandbox work merged;
  previews still switched off at AIEditPreview.swift:70, privacy and review-notes text, and the file half of the
  sandbox test left; that test is an Xcode run, so it cannot go on the TestFlight list); T-7724 a test that the
  preview guard refuses other callbacks (backs T-7274's safety claim); T-6859 Edit with AI with your own key in Pro
  (code merged; the Release settings test exits 75; a real key waits on decision card #442).
- TestFlight list: after #442, with Pro, paste your own key in Settings and Edit with AI edits a file; without Pro
  the button shows the Pro tag.
- Could move out of B (6): T-7519 console under a flood (the try made frame drops worse, not merged), T-7520 console
  spec extras and Maren's traceback review, T-0518 idle console bar (needs an evaluator not planned), T-7522 iPad key
  row shots, T-7785 theme maker test cleanup, T-4281 where a widget runs and its memory and time (asked on #283;
  waits on T-4280).

### T-4187 Scripts run, ask questions and stop cleanly (3 open)
- Truly left (2): T-7904 the Distance and Progress Gallery tests are red on main (cause found, fix written, not
  committed); T-7991 stray output and a password typed in a live run showing on the console (I2 must be fixed).
- TestFlight list: the tip splitter asks for the bill and tip with native prompts and prints the split; Distance
  and Progress draw in the Gallery (after T-7904).
- Could move out of B (1): T-7351 the iPad "choose over a sheet" run.

### T-4188 Location, steps and notifications work in scripts and widgets (4 open)
- Truly left (1): T-0047 the Local Network purpose string is missing from project.yml (App Review needs it; a patch
  is <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> at refs/archive/parked/b/20261203-133545-18944; Maren approves the wording).
- TestFlight list: #422 part C already holds Motion, Location and the Steps-off check; add the Local Network prompt
  when a script reaches a server on the home network.
- Could move out of B (3): T-0046 tagging 24 device facts (28 [M] tags left), T-0543 L4 keychain purge of a removed
  widget, T-3554 F7 one Simulator timing measure.

### T-4189 Scripts reach any https service through iOS (2 open)
- Truly left (2): T-4203 a Simulator run against every https host we call, with the review's edge cases (self-signed,
  TLS 1.0, redirect, empty POST, Bearer header); T-3399 ITSAppUsesNonExemptEncryption in project.yml (runnable now:
  an Investor answered A on #446).
- TestFlight list: premades and examples that call the web load; App Store Connect no longer asks the encryption
  question on the next build.
- Could move out of B: none.

### T-4190 Pro and T-4688 Developer mode
- Nothing open.

### T-4191 VoiceOver and large text work on every screen (1 open, held)
- Truly left (1): T-0894 the widget card at large text and on the Lock Screen (test M rebuilt, J and M not run).
  By an Investor's order of 7:31 AM ET 12-01 (#414 c7311254926) accessibility runs on the Simulator until close to
  release and VoiceOver on a phone near launch, so this feature can sit after the rest of B.
- TestFlight list: #422 part E, near launch (VoiceOver, largest text). T-0479 is already outside B.
- Could move out of B: the whole feature, by the 12-01 order, if the Investors agree.

### T-4192 Python in the app: smaller bundle, installable packages (1 open)
- Truly left: nothing in code; PackagesFilesUITests and PackageSmokeTests are on main.
- TestFlight list: nothing new (every TestFlight build starts Python and runs a script).
- Could move out of B (1): T-6557 the download size on the store page (waits on T-6666, the privacy policy link
  that blocks the Release archive).

## Counts

- Open step lines under phase B: 50 before this task (52 grep hits, less the two above), 41 after.
- Ticked by this task: 9.
- Of the 41: 17 truly left, 24 follow-ups that could move out of B.
- Feature umbrella lines still open: 11 (T-4181 to T-4189, T-4191, T-4192); none ticked, each still has an open step.
- On 11-29 the count was 103 open lines.
{% endraw %}

</div>
