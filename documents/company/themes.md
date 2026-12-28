---
layout: "default"
title: "The work in themes (Jeremy&#x27;s plan, 12-19)"
section: "documents"
description: "The board holds 442 open app lines and 161 of them are P0, so neither the list nor the priority says what the company is building or what comes next. Group every line into a few themes, rank the themes, let that order\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/themes.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 67 · Sun Dec 27</span><span><code>ops/plans/themes.md</code></span></div><h1>The work in themes (Jeremy's plan, 12-19)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Operator, Sat 12-19, 1:50 PM ET, from main at 0715ffed11. Asked by Jeremy on #503 in plan mode: 1:18 PM ET
(c7872322414), answers at 1:41 PM (c7872656293), 1:44 PM (c7872702998) and 1:48 PM (c7872754389). Data:
`ops/plans/themes.json` (the order, and each open app line's theme).

## Goal

The board holds 442 open app lines and 161 of them are P0, so neither the list nor the priority says what the
company is building or what comes next. Group every line into a few themes, rank the themes, let that order decide
what each session takes, and show each theme's size and status, without a big new system.

## What the answers decided

- **Thirteen themes, in this order** (Jeremy's ten; Shortcuts and icon packs after Premades, 2:05 PM; Community
  sharing after it; Visual theming after that):

  1. **Builder abilities**: what a Builder design can do: layers, components, data, actions, Pattern drawing.
  2. **Builder screen**: the Builder's editing screen: panels, tabs, canvas, iPad layout, the mockups.
  3. **Phone widgets**: widgets on the Home Screen: taps, refresh, speed, failure marks, animation limits.
  4. **Projects**: the project screen, Edit Widget, a placed widget's options, Pages, one project file and ID.
  5. **AI**: Edit with AI and the AI's project sessions.
  6. **Premades**: the ready-made widgets, their redesigns in Layers, the Gallery and its search.
  7. **Shortcuts and icon packs** (Jeremy, 2:05 PM ET, c7872996363): single shortcut icons (Shortcut tiles, designed
     icons, icon sets) and widgets that are grids of shortcuts (the launcher widgets, pages of them, a Builder design
     reading the person's saved apps). Left where they were: the Shortcuts premade (T-10011, paired with Habits in one
     redesign, Premades) and PyWidget's own alternate app icon (T-8857, Designer).
  8. **Community sharing**: sharing widgets with other people (community Gallery items, the public canvas, reporting
     and blocking, the 13+ rule). Jeremy: a step to put a lot of thought into later. It starts with a design step.
  9. **Visual theming**: every look and theme change: widget themes and theme kits, and any change of visual
     direction (Jeremy: "we may also pivot to changing the visual direction at some point").
  10. **Python**: the code editor, running scripts, device and web access from scripts, packages.
  11. **Designer**: the Home Screen Designer and the Invisible background.
  12. **Release**: TestFlight builds and their test widgets, the App Store page and limits, privacy wording, every
      feature free.
  13. **Tests**: fixing failing test jobs and tidying tests; no features.
- **Everything stays in 1.0.** Nothing leaves the board.
- **P0 means** the top theme's current work, or something broken. Other asks become P1, ranked by their theme.
- **The theme order steers every account** through one small dispatcher change (below). Lines can still be moved by
  hand when needed.
- **Cheap to show:** a plan page (this one) with each theme's size and status, no new site page.

## Is it worth it? (Jeremy: "investigate whether this ... will add meaningful value")

Yes, on the records, with two safeguards.

- **The work is spread thin today.** Main's record of work in hand holds 48 lines across 11 themes (recounted
  2:10 PM with the 13 themes): 8 in Community sharing and 7 in Designer, but only 7 in Builder abilities. About 21 are
  started work held partway (about 12 wait on a test run, 9 on a review or merge). Most of the rest were never started:
  planned batches reserved in the record (the Community sharing and Designer lines from the #524 plan, T-8908, T-7447,
  T-9830, T-10454), and a reservation fences a line from the other two accounts too. (Corrected 2:10 PM: the first
  version said "most are held partway".) Each started line holds files, a copy on the SSD and a test slot later.
  Finishing fewer things at a time is the surest way to get more of them finished.
- **The dispatcher can't focus by itself.** It takes Investor asks before any priority and older asks first. Most
  open lines are asks, so order follows the date of the ask: Gallery search (T-8776) is handed out ahead of the
  Builder today.
- **Themes make the reports readable.** "Builder abilities: 73 open, 6 merged this week" says more than a list of IDs.
- **Safeguard 1, broken things first.** A theme order alone would make a broken widget tap wait behind 73 Builder
  lines. So anything broken (a [fix] line at P0, or a line whose own tests went red) goes ahead of every theme.
- **Safeguard 2, the theme order is read, not frozen.** It lives in one small file, so moving a theme up is a one-line
  change on an Investor's word, and new lines get their theme from their feature, so the map doesn't need tending.
- **Measured after a week** (step 4): lines in hand per theme, features finished and app merges per day, before and
  after. If focus doesn't improve, the ranking is switched off and this page says so.

## Improvements over the plain idea

- **No board reshuffle.** The answers chose "only the top theme's lines moved up the board". Once the dispatcher reads
  the theme order, moving lines changes nothing, so no line is moved and the board keeps its history.
- **New lines place themselves.** A new line's theme comes from its feature link. A line with no feature is named
  "unthemed" in `main-next` and placed in the map by this session when it is added. Until then it ranks right after
  the top theme, so a new Investor ask is never buried.
- **One status table, made by the tool.** `dispatch.py themes` prints each theme's open lines, P0s, lines in hand and
  merges in the last 7 days. The twice-daily report carries it, so the Investors see the themes without opening a page.
- **Tests stop crowding P0.** 60 of the 69 Tests lines are P0 "fix the failed MacBook job" lines, filed automatically
  when a job failed. Many may be stale. Step 2 closes those whose suite now passes and drops the rest to P2; a test that
  blocks a merge is still fixed by that merge.

## Paths: walking a few trails, not spreading everywhere (Jeremy, 2:05 PM ET)

Jeremy: "walk across particularly important paths first, like a hiker, instead of slowly expanding across every
path, like a slime colony", without changing how a single task is done, and with the machine as fast as possible.

**Does ranking by theme reach that? Only partly.** Three obstacles:

1. **A theme is a region, not a path.** Builder abilities alone is 72 lines. Ranked first, it is still 72 trails at
   once: every session takes the next free line in it, so the spread moves inside the theme rather than stopping.
2. **The spread comes from waiting and from reserving.** Of the 48 lines in main's record of work in hand, about 21 are
   started work held partway: about 12 wait on a test run (mostly the Mac mini's load check) and about 9 on a review
   or a merge. Each time one waits, its session starts something new. The other 27 or so wait on another line or an
   Investor, and many of those were never started: whole planned batches reserved in the record (the #524 Community
   sharing and Designer lines), which also fences them from the other accounts. An order can't fix either. The test
   iPhone (#561) can take part of the test-run wait.
3. **New asks start new trails.** Each Investor ask goes in at the top, so every day starts a few more.

**Proposed (small), not yet approved: a path is the unit of focus; themes stay the map.** Jeremy's word at 1:48 PM
covers ranking by theme (T-10451 as first written); the paths key below is a proposal and is built only on his yes.

- A **path** is a short list (about 7 to 13 lines) with a finish line a person can see. At most **three** are active.
  Their lines are dealt first, after broken things. Inside a path, **a held line's owed review, merge or test run
  comes before a new line of the same path**: finish before start.
- **Three at once is the machine's width, not a compromise.** Up to twelve sessions run (ops/dispatch.json: 6 main, 3 each on a and b). One
  path of about ten lines can keep three or four sessions busy before they reach for the same files. Three paths in
  different parts of the app (Builder designs, the Builder screen, the widget's tap code) keep all twelve busy
  without collisions. When a path has nothing free (every line taken, waiting or holding files), the session takes
  the next line by theme order as planned, so no session idles and speed is kept.
- **When a path finishes**, the next one is named from the top theme still open and posted on #503. A new Investor
  ask joins a path's list, or waits in its theme. Only something broken jumps the queue.
- **Paths cross themes, and should.** The first path below is mostly Premades lines, though Builder abilities ranks
  higher: it is the trail that makes the Builder's promise true for every widget the app ships.

**The first three paths** (`ops/plans/themes.json` "paths"):

1. **Every premade is a Builder design.** Finish: each Gallery premade opens and edits in Layers, its charts and
   boards drawn as the premade draws them. T-9429, T-9863, T-9839, T-9840, T-9892, T-10028, T-10029, T-10011, T-10012,
   T-10021, T-10064, T-7839.
2. **The Builder's editing screen from its mockups.** Finish: the roomier editing screen matches its mockups on iPhone
   and iPad, frame by frame. T-9428, T-10076, T-10080, T-10082 to T-10088, T-7803, T-7464, T-7808.
3. **A widget tap answers at once.** Finish: a placed widget redraws in under a second after a tap on the iPhone 17e
   Simulator, cold and warm, on iOS 26 and 27. T-7406, T-8943, T-9065, T-9119, T-9887, T-8088, T-10436. Path 1 needs
   T-9887 (each size's own tap address), so this path also clears path 1's way.

Next in line: Pattern drawing (T-10128, T-10435, T-10414, T-10415), then the Builder survey rounds.

**How large a change, honestly.** Small. Nothing in how a task is built, reviewed, tested or merged changes.
T-10451 grows by one sort key (a path's lines first, its held work before its new lines) and the file it reads gains
a "paths" list: about a session's work with its tests. Two behaviours do change: a session finishing a path's waiting
work before starting new lines, and a new ask joining a path instead of the top of the board. Those two are the point.
What the paths can't change is the wait for test runs; that stays a process question, and the test iPhone helps.

## Status, 1:50 PM ET 12-19


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Status, 1:50 PM ET 12-19, scrolls sideways" data-n="1 3 4 5 6" style="--tw:430px" markdown="1">

| # | Theme | Lines | P0 | P1 | P2-P3 |
| --- | --- | --- | --- | --- | --- |
| 1 | Builder abilities | 72 | 41 | 25 | 6 |
| 2 | Builder screen | 40 | 15 | 19 | 6 |
| 3 | Phone widgets | 59 | 13 | 17 | 29 |
| 4 | Projects | 34 | 8 | 21 | 5 |
| 5 | AI | 12 | 7 | 5 | 0 |
| 6 | Premades | 46 | 13 | 10 | 23 |
| 7 | Shortcuts and icon packs | 19 | 2 | 11 | 6 |
| 8 | Community sharing | 11 | 0 | 7 | 4 |
| 9 | Visual theming | 9 | 1 | 8 | 0 |
| 10 | Python | 22 | 0 | 11 | 11 |
| 11 | Designer | 31 | 0 | 13 | 18 |
| 12 | Release | 19 | 1 | 11 | 7 |
| 13 | Tests | 69 | 60 | 0 | 9 |

</div>


In main's record of work in hand (48 lines, recounted 2:10 PM): Community sharing 8, Builder abilities 7, Designer 7,
Premades 5, Shortcuts and icon packs 5, Phone widgets 4, Builder screen 4, AI 3, Release 1, Tests 1, and 3 no longer
open. About 21 are started work held partway; most of the rest are planned batches reserved and never started.

Main's own sessions are paused until the weekly reset (Sun 12-20 2:00 AM ET); the other two accounts work on.

## Steps (board lines)

1. **T-10451 Rank app lines by theme in the dispatcher** ([tools], Odalys, P1). `tools/dispatch.py` reads
   `ops/plans/themes.json`. Order for app lines: broken first, then theme, then Investor ask, P0, work held up and board
   order as today. The standing firsts (merge-first unblockers) keep their place. The 48-hour "old Investor line" rule
   applies within a theme only. Plus `dispatch.py themes` (the status table), the report facts' theme table, and
   "unthemed" lines named in `main-next`. Tests in tests/. If Jeremy says yes to paths (proposed 2:05 PM, above), a second slice: the active paths' lines are dealt first, after broken lines, each path's held work
   (an owed review, merge or test run) before its new lines; with nothing free in a path, theme order as before.
2. **T-10453 Set priorities by theme and triage the failed-job lines** ([plan], Ines, P1, after step 1). P0 stays on Builder
   abilities and broken lines. Other P0 asks become P1 (`board_tick.py move --prio`, nothing else moves). The 60
   failed-MacBook-job lines are checked against the latest runs and closed when green, or set to P2.
3. **T-10454 Design community sharing before any of it is built** ([design], Maren with Ines, P2). Starts when theme 6
   (Premades) is the top theme. The 10 Community sharing lines wait on it.
4. **T-10455 Check after a week whether themes helped** ([measure], Odalys, P2, a week after T-10451 lands). Compare the week before and after
   step 1: lines in hand per theme, features finished, app merges a day, partial copies on the SSD. Report on #503 with
   a keep, change or switch-off recommendation. **Done 12-27 (T-11216, #503 c8139424862): keep.** Result below.

### Step 4's result, read 11:35 PM ET 12-27


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Step 4&#x27;s result, read 11:35 PM ET 12-27, scrolls sideways" style="--tw:960px" markdown="1">

| | Week before, to 4:23 PM ET 12-19 | Theme week, to 4:23 PM ET 12-26 |
| --- | --- | --- |
| App changes merged | 101 (14.4 a day) | 240 (34.3 a day) |
| Of those, Builder abilities | 20 | 89 |
| Features finished with an app change merged in the week | 14 (26 with cleanups) | 20 (73 with cleanups) |
| Lines in hand | 48, 7 in Builder abilities (2:10 PM ET 12-19) | 26, 15 in Builder abilities (11:34 PM ET 12-27) |
| Live copies on the SSD | 23.97 GB (2:13 PM ET 12-19) | 22.8 GB (5:05 PM ET 12-26) |

</div>


- Work is more focused. The extra merges can't be credited to the themes: no account worked for 42 hours of the week
  before, merging got faster, and Evan made the Builder the main milestone on 12-25.
- Merges are placed by the theme map as it stood on 12-27. No reading of lines in hand was taken at the week's end, and
  the 12-19 count was narrower than the tool's.
- 207 of 650 open app lines had no theme on 12-27; they rank right after the top theme, so the order misses them.

The same post's usage figures: 97 app changes on 12-22 to 12-24 for 290 to 338 points (3.0 to 3.5 each; the good week's
was 1.37), with usage counting half since 12-21, 2 PM ET. **For the next reading:** a free reset does not move the week's
reset time, so counting only a week's new highs (T-11216's first command) gave 151 points. Count every rise instead.
Jeremy's meter also fell twice with no recorded reason (52% to 23% on 12-23, 57% to 21% on 12-24); hence the range.

## Step 2 done

Ines, Sun 12-20, 3:23 PM ET (T-10453), read against main's live board at 3:14 PM. In this <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> every change is
queued in `ops/lane-outbox/` and reaches the board when the branch lands; a line claimed or changed by then is
refused there and goes to `ops/lane-outbox/failed/` for a person. Each move puts the line just before the open line
that already follows it, so the order of open lines does not change and no line is reworded.

- **P0 to P1: 50 app lines.** 49 in the themes from Builder screen to Release, plus T-10616 (the size-<span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">ladder</span> run on
  the company iPhone, an Investor ask with no theme yet): judged by hand, since it is neither Builder abilities nor
  broken.
- **Kept at P0: 52.** 43 Builder abilities lines (T-10074 and T-10580 among them are also [fix] lines). 8 broken
  lines, each a [fix] at P0: T-7406, T-8943, T-9065, T-10073 (Phone widgets), T-7003, T-10077 (Premades), T-9181 (AI),
  T-10075 (Projects). No line counted as broken because its own tests went red: main's record of work in hand held 52
  entries and none was fix work. T-10688 (count WidgetKitCheckTests' whole time each night) was judged by hand. It is
  in Tests but is not a failed-job line, so it stays at P0: it is the fix for the time limit that most of the failed
  jobs share.
- **Failed-job lines: 6 ticked, 45 set to P2.** 52 were open when the pass started. The other 8 of the 60 had closed
  before it: T-10306 (12-19), T-5854 (12-19), T-6271, T-7428, T-7854, T-7866, and T-8043 and T-8058 (re-runs that
  passed). T-8062 was closed by Idris at 3:22 PM during the pass, so its move was taken back out.
  - The check was `python3 tools/failed_job_recheck.py plan` plus a read of each failing test's newest later run
    (`origin/macbook-results`). The tool's own rule covered none of the 52, because it asks for a whole job that passed
    with nothing skipped anywhere. Judged by hand, 6 were green: the test that failed ran in the newest job that covers
    it, the job was complete, on main, with the same options, and that test was neither failing nor skipped. These
    were T-8175, T-8327 and T-8482 (that job passed), and T-8179, T-8330 and T-8355 (that job failed, but only in
    other classes). Each tick's Evidence is that run's result.json.
  - The other 45 are red on their newest run, were stopped at the time limit, or were never run again. T-8167's
    re-run (J-20261220-1413-xc-test) was still queued. At P2 they stay on T-10490's road, which reads no priority:
    a re-run that passes ticks its line.
- **One known risk at landing.** A move whose target, or the line it is placed before, closes before the branch
  lands (the re-run road ticks failed-job lines by itself) is refused on replay and listed in `failed/`. Three P2
  moves (T-8173, T-8352, T-8481) are placed before the next line that stays open, past a line ticked above. Among
  open lines their order is the same.

## Risks

- **A theme too big to finish.** Builder abilities alone has 73 lines; the themes after it could wait weeks. The
  week-1 check looks for this. A fix is to cut a theme into finishable slices, or to let the top two themes share.
- **Files in use.** When every session works in one theme they reach for the same files. The dispatcher already skips
  a line whose files are taken and deals the next free one, which may be in the next theme. That is the right fallback.
- **Wrong placements.** The map was made by rules and by hand in one pass. A line in the wrong theme is fixed by
  editing one entry in `ops/plans/themes.json`.

## What it leaves out

- No new site page, no line moved on the board, and no line reworded (step 2 changes only priorities).
- No change to the merge road or to how many sessions each account runs.
- The order of lines within a theme stays as the dispatcher has it today.

## Every open app line by theme (12-19, from main at 0715ffed11; Shortcuts and icon packs added 2:08 PM ET)

Each line's priority is as it stands today; step 2 changes them.

### 1. Builder abilities (72)

- T-7471 P0: Let a Builder button run a function of the project
- T-7810 P0: Set container alignment and spacing in the Builder
- T-7811 P0: Add the Builder's look rows
- T-7923 P0: Connect Builder widgets to the Mac mini server
- T-7927 P0: Give Builder blocks spoken labels and text fitting
- T-7996 P0: Share widget data between people with CloudKit
- T-8025 P0: Start a drawn animation on a tap in the Builder
- T-8026 P0: Let a Builder button wrap a group of layers
- T-8027 P0: Open a link from any Builder layer
- T-8028 P0: Turn a Builder layer by an angle from data
- T-8029 P0: Show a Builder time in another place's time zone
- T-8030 P0: Pad one edge of a Builder layer
- T-8031 P0: Put a value inside a Builder gauge
- T-8137 P0: Remove arbitrary limits from the Builder
- T-8244 P0: Let people set a gauge's value in the Builder
- T-8413 P0: Give a Builder Symbol an exact size and weight
- T-8414 P0: Place and size Builder layers from data
- T-8417 P0: More kinds of settings fields for Builder designs
- T-8418 P0: Board cells that hold layers, sized from data
- T-8419 P0: Give a Builder layer a layout priority
- T-8420 P0: Per-value chart colours and a fixed scale
- T-8549 P0: Fix the widget survey's draw bugs and links
- T-8550 P0: Builder look rows from the widget survey
- T-8551 P0: An Image block and motion between redraws
- T-8552 P0: Builder settings, buttons and rules from the survey
- T-8563 P0: Draw any shape point by point in the Builder
- T-8786 P0: Taps that change looks and open pages
- T-8787 P0: Uneven Board tracks and dashed chart lines
- T-8788 P0: Calendar events and device facts as Builder data
- T-8789 P0: Typed input and public writes for shared widgets
- T-8790 P0: Smooth drawn loops and more pattern kinds
- T-8791 P0: A point editor for a Builder Shape's outline
- T-9839 P0: Draw charts the way the premades draw them
- T-9840 P0: Draw board cells the way the premades draw them
- T-9883 P0: Let a Builder board switch between local and online play
- T-9892 P0: Add controls for the premade chart settings
- T-9933 P0: Repeat any layers in a grid with taps
- T-9934 P0: Give Builder saved values richer actions
- T-10074 P0: Update online games when the opponent moves
- T-10128 P0: Make Pattern an everyday layer, premade figures Components
- T-10435 P0: Let a person's own Python function draw a Pattern
- T-4477 P1: People build a widget from blocks without code
- T-6732 P1: Keep displays and rules in the design file
- T-6733 P1: Compile displays and rules to Python
- T-6735 P1: Add the outside data and source note blocks
- T-6856 P1: Let any widget or page use shared button functions
- T-6857 P1: Add ready-made button actions that need no code
- T-6858 P1: Set a button's action by tapping it in the Builder
- T-7109 P1: Add ready-made layers, data and components
- T-7453 P1: Mix fixed words and data in a text layer
- T-7891 P1: Run eligible button functions inside the widget
- T-7907 P1: Add a Board block whose cells run a function
- T-7908 P1: Let a layer's colour come from data
- T-7909 P1: Give each layer its own VoiceOver words
- T-7911 P1: Hand a bound data function the widget's state
- T-7912 P1: Compile a Builder widget in the sizes it names
- T-8082 P1: Let Builder buttons change what a widget shows
- T-8096 P1: Plan animated code-drawn premades and dynamic themes
- T-9936 P1: Post a game score from the Builder
- T-9946 P1: Small formulas in a Builder design
- T-9993 P1: Size a layer as a share of its container
- T-9994 P1: Change any setting at one widget size
- T-9995 P1: Link a component so every copy updates
- T-9996 P1: Run several steps in one tap with an if
- T-9997 P1: Work out values in a design with a formula
- T-10414 P1: Draw any 3D model in the Pattern layer
- T-6734 P2: Repeat a piece for each list item
- T-7110 P2: Keep favourite components and find more in the Gallery
- T-8161 P2: Rename list row fields that fall back to widget values
- T-8479 P2: See the run-place switch and close its race
- T-8763 P2 (held): Bundle the approved custom fonts with their credits
- T-9961 P2: Tidy the chart settings controls after review

### 2. Builder screen (40)

- T-7464 P0: Draw the Builder mockups again with a resizable preview
- T-7803 P0: Lay the Builder out in two columns on iPad
- T-7805 P0: Show a plain scripts project as the code panel alone
- T-7806 P0: Show the folded preview's last run and lines header
- T-7808 P0: Take a screenshot of every Builder frame beside its mockup
- T-7890 P0: Badge Builder buttons that run in the widget
- T-9428 P0: Build the Builder's roomier editing screen from its mockups
- T-10076 P0: Deselect a layer by tapping off the widget
- T-10082 P0: Offer turning the Builder off only from Read Only
- T-10083 P0: Give code the whole Code screen
- T-10084 P0: Pick a layer's data from a searchable menu
- T-10085 P0: <span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span> each layer's options into a compact panel
- T-10086 P0: Show only the chosen layer in the bottom panel
- T-10087 P0: Swipe smoothly between widget sizes
- T-10088 P0: Show a refresh button's function and only real sizes
- T-6718 P1: Show and edit every widget display on the canvas
- T-6736 P1: Edit screens and their rules in the Builder
- T-6737 P1: Pick an outside service in the Builder
- T-6741 P1: Build the Builder's canvas on the live widget
- T-7106 P1: Show a layer's data files and open them
- T-7107 P1: Size, place and style layers precisely in the Builder
- T-7410 P1: Show every widget size on the Builder canvas
- T-7466 P1: Fold Evan's answers into the Builder code view plan
- T-7799 P1: Offer shared button functions in the project and pickers
- T-8092 P1: Open a widget's code in the Builder
- T-8097 P1: Pick and change a Builder widget's sizes
- T-8124 P1: See the chart block on the Simulator
- T-8247 P1: Draw the Builder fine-tune pad for iPhone and iPad
- T-8248 P1: Build the Builder fine-tune pad
- T-8256 P1: Post the fine-tune pad frames for the Investors
- T-8908 P1: Stress test the Builder across every widget style
- T-9430 P1: Badge everything the Builder's Layers can edit
- T-9891 P1: Fix the six Lows from the Layers badge review
- T-10415 P1: Loop a Pattern on the widget's own background, no box
- T-6719 P2: Play and edit animations on the Builder's canvas
- T-7268 P2: Show and change which Builder piece is in front
- T-7791 P2: Check the narrower Edit Widget search still picks premades
- T-7848 P2: Colour every question's answers by the alert rule
- T-8169 P2: Give a text-only Builder button a default padding
- T-8123 P3: Say the Builder canvas is built on the editor page

### 3. Phone widgets (59)

- T-0678 P0: Make a refresh tap redraw its widget
- T-4181 P0: Widgets refresh on their own and by a tap
- T-4191 P0 (held): VoiceOver and large text work on every screen
- T-7406 P0: Shorten the wait after a widget tap on iOS 27
- T-7993 P0: Play multiplayer games anywhere through Game Center
- T-8088 P0: Run the dice taps in the widget on iOS 27
- T-8943 P0: Make a widget redraw at once after a tap
- T-9065 P0: Ask the redraw after a tap's run is recorded
- T-9119 P0: Find and cut the wait before every widget tap
- T-9887 P0: Give each widget size its own tap address
- T-10028 P0: Let the app read designs with a tap per size
- T-10073 P0: Show the failure mark only when a widget failed
- T-10081 P0: Test the widget from the Builder
- T-0866 P1: Tell people when a sibling file leaves widgets stale
- T-0956 P1: Replay the widget tests with the shipped Python layout
- T-4182 P1: A failing widget says so and can recover
- T-4184 P1: A person's own script becomes a Home Screen widget
- T-4280 P1: Run each widget in the widget or app by size
- T-4433 P1: Confirm the Lock Screen refresh tap first
- T-4435 P1: Draw the wrapped refresh glyph on both runtimes
- T-4494 P1: Prove widgets move to the app by size
- T-5662 P1: Build the animation test widget from the timer method
- T-5797 P1: Widgets animate smoothly within what Apple allows
- T-5843 P1: End the widget process only after widgets draw
- T-6081 P1: Test a project's data and its widget in the app
- T-6889 P1: Let a whole-widget tap run code without opening
- T-7467 P1: Send a Builder edit to its placed widget
- T-8654 P1: Measure three tiled loops on one clock
- T-9282 P1: Say in the code comments where a refresh tap runs
- T-10436 P1: Run iOS 26 widget taps without opening pywidget
- T-0479 P2 (held): Check VoiceOver and text size on a real iPhone
- T-0894 P2 (held): Check the widget card at large text sizes
- T-1033 P2: Rewrite four stale tests after the lock fix
- T-1882 P2: Count a fetch as good when the data arrived
- T-2021 P2: Measure the widget time budget before setting it
- T-2938 P2: Review the shared wait for the widget burst
- T-5500 P2: Check every free premade's Home Screen colours
- T-5829 P2: Animate a widget from frames as a Pro view
- T-5830 P2: Pick animation frames or take them from a video
- T-6739 P2: Check timed screens and outside data on a phone
- T-7015 P2: Measure the timer method's limits on an iPhone
- T-7042 P2: Make Test: Animation report its own numbers on an iPhone
- T-7137 P2 (held): Measure widget refresh routes on a real iPhone
- T-7734 P2: See a failed Builder widget's mark on the Home Screen
- T-8227 P2: Sort the tap rows in Export measurements by arrival
- T-8421 P2: Keep each widget tap's timed steps to that one tap
- T-8519 P2: Tidy the loose ends of where functions run
- T-8746 P2: Read the phone's calendar and reminders in widgets
- T-0044 P3: Test running marketplace Python inside a web view
- T-0245 P3: <span title="A measured fact that holds a grade below a letter, however good the rest is.">Cap</span> the size of widget view trees
- T-0590 P3: Test the widget extension's default widget choice
- T-0703 P3: Read time zone data in the extension on a phone
- T-5462 P3 (held): Measure marketplace Python on a real iPhone
- T-7148 P3: Controls that run a person's Python
- T-7149 P3: Live Activities started and updated by a person's script
- T-7175 P3: Draw the Controls setting
- T-7827 P3: Make the cancelled-read test tell first-kept from last-kept
- T-8202 P3: Write the Controls setting section of the how-it-works page
- T-8205 P3: Live Activity frames: docs page and Simulator check

### 4. Projects (34)

- T-7804 P0: Edit Pages in the Builder
- T-9950 P0: Show a Python widget's options in its Project
- T-10075 P0: List only project widgets in the Home Screen picker
- T-10078 P0: Plan the Builder's Setup tab and a project's parts list
- T-10079 P0: Open a project to a list of its parts
- T-10080 P0: Make Setup the Builder's third tab
- T-10103 P0: Add widgets, pages and scripts to any project
- T-10127 P0: Set each placed widget's options in Edit Widget
- T-4476 P1: Projects get one file, one ID and guarded outside code
- T-4478 P1: A project shows a full-screen Page that answers taps
- T-4552 P1: Route a widget tap by its chosen action
- T-4556 P1: Draw buttons as links or intents
- T-4557 P1: Build the When tapped setting
- T-5911 P1: Move existing projects to the format 2 manifest
- T-5912 P1: Give each project one ID, checked at every listing
- T-6714 P1: Start every new Widget project with the Builder's frame
- T-6808 P1: Build the three-part project screen and Edit Widget
- T-6820 P1: Open a one-part project straight on its part
- T-6822 P1: Show what a widget shows in its Settings section
- T-6823 P1: Put When tapped and Buttons in the widget's Settings
- T-6824 P1: Edit a widget's display in place with the Builder
- T-6826 P1: Add the widget's Settings to the Edit Widget sheet
- T-6827 P1: Add When tapped to the Edit Widget sheet
- T-6828 P1: Carry an Edit Widget choice to the widget
- T-6829 P1: Run a widget once per set of placed choices
- T-6830 P1: Change a setting from Edit Widget in a UI test
- T-6831 P1: Bring the project screen's docs and app guide in line
- T-7105 P1: Give the Builder a Setup tab, opened from Projects
- T-9847 P1: Let each placed widget pick a saved setup
- T-4704 P2: Add time and stop fields to a premade's settings Page
- T-4705 P2: Habit tracker gets a Done today button
- T-6715 P2: Start every new Page project with the Builder's frame
- T-7335 P2: See a person's Page open from a tap and Shortcuts
- T-9794 P2: Tidy four small points in Projects' still pictures

### 5. AI (12)

- T-7274 P0: Run Edit with AI previews inside the preview sandbox
- T-9181 P0: Show the message box when an AI chat resumes
- T-9951 P0: Fix the Edit with AI gaps from the plane widget
- T-9991 P0: Publish exactly what Edit with AI reads
- T-10001 P0: Make Edit with AI build fast in Layers
- T-10072 P0: Let Edit with AI read big files and search
- T-10101 P0: Let Edit with AI troubleshoot widgets by itself
- T-6859 P1: Offer Edit with AI with your own key in Pro
- T-9805 P1: Offer every service option and take keys in chat
- T-9809 P1: Open a new project's own AI session at once
- T-9810 P1: Make the AI create widgets as Builder designs
- T-9953 P1: Attach pictures and files in Edit with AI

### 6. Premades (46)

- T-5795 P0: The 1.0 showcase premades are built and in the Gallery
- T-6890 P0: Build a widget pet premade
- T-7003 P0: Start the dice and coin animation at the tap
- T-7005 P0: Animate chess piece moves as a proof of <span title="One product idea inside a lane. C1 is the lane&#x27;s first idea.">concept</span>
- T-9429 P0: Open every installed premade in the Builder
- T-9460 P0: Show Projects' widgets and Pages as still pictures
- T-9863 P0: Open the study's widgets in Layers
- T-10011 P0: Redesign Habits and Shortcuts in Layers
- T-10012 P0: Redesign Steps, Storage and Altitude in Layers
- T-10021 P0: Keep Altitude's heights and delete them with Location
- T-10029 P0: Keep every timeline entry a premade design plans
- T-10064 P0: Offer Chess, Steps and Storage after Get
- T-10077 P0: Draw Sun and moon in the Builder from Setup
- T-4183 P1: The Gallery shows, previews and opens every premade
- T-6738 P1: Rebuild Day phases from blocks
- T-7004 P1: Add chess against the computer, with levels
- T-7839 P1: Open every premade on Layers in the Builder
- T-7939 P1: Make the Day phases widget match its frames
- T-7973 P1: Save pictures of Chess layers and its board after e4
- T-7997 P1: Add premades that probe CloudKit's edges
- T-7998 P1: Add premades that probe Game Center's edges
- T-8113 P1: Fix Pet taps that open PyWidget instead of walking
- T-8776 P1: Search and filter the Gallery
- T-4706 P2: Build the Focus timer premade
- T-4711 P2: Build the Flashcards premade
- T-4712 P2: Day phases gets Done buttons for Today's three
- T-5434 P2: Make a TV show ratings premade with its own Page
- T-7551 P2: Extra-large views for six more premades
- T-7552 P2: Run the extra-large widget pick in the UI tests
- T-7598 P2: See Day progress at extra large on a Home Screen
- T-7683 P2: Overlap clocks at extra large, once its timeline has room
- T-7688 P2: See five premades at extra large on a Home Screen
- T-8372 P2: Show Distance's device-default units as the units it draws
- T-8375 P2: Make Distance's Units choice match the units its widget shows
- T-8378 P2: Keep the GitHub budget-reserve test green under host load
- T-8410 P2: Show Next 24 hours' default units as it draws them
- T-8424 P2: Let one timeline entry repeat each minute for Overlap clocks
- T-8434 P2: Speak Overlap clocks in one 12- or 24-hour format
- T-8449 P2: Time each seen tap from its own touch
- T-8450 P2: Watch each seen tap until the face rests
- T-8455 P2: Show Overlap clocks' shared hours in the phone's hour format
- T-8462 P2: Close what the review of repeated timeline entries left open
- T-9573 P2: Make a Control's run redraw its widget on older iOS
- T-10416 P2: Walk the Gallery's long list with VoiceOver
- T-7206 P3: Tidy the three notes from the Page link review
- T-8210 P3: Test the second seat takeover and move-back

### 7. Shortcuts and icon packs (19)

- T-8216 P0: Put the launcher widgets in the internal TestFlight build
- T-8415 P0: Hand a Builder data function the person's saved launcher apps
- T-4185 P1: Launcher widgets open the apps a person chose
- T-8852 P1: Try a Shortcut tile from the designer
- T-8853 P1: Keep a designed icon in the layout and draw it
- T-8854 P1: Save an icon picture to Files or Photos
- T-8855 P1: Steps for Shortcut tiles and designed icons
- T-8856 P1: Write the phone check for Shortcuts and icons
- T-9274 P1: Read and write an icon set file strictly
- T-9275 P1: Show icon sets on the project page
- T-9276 P1: Make and edit an icon set by hand
- T-9277 P1: Save a whole set and list its steps
- T-9960 P1: Build the launcher phone test for iOS 27
- T-9278 P2: Take a theme's colours for an icon set
- T-9279 P2: Share a theme together with its icon sets
- T-9280 P2: Ask the AI to make an icon set
- T-9281 P2: Add icon sets to the phone check
- T-5978 P3: Send a tap outside launcher app boxes to Launcher Apps
- T-7495 P3: Build Home Screen pages from pywidget widgets

### 8. Community sharing (11)

- T-8861 P1: Keep the Gallery's community store in iCloud
- T-8862 P1: Share to the Gallery and My Gallery items
- T-8863 P1: Show community items in the Gallery's search
- T-8864 P1: Report, Block and the maker page
- T-8865 P1: Show community items only to people 13 or older
- T-8867 P1: Draw each waiting item for the desk
- T-8871 P1: Prove sharing end to end
- T-8764 P2: Save public canvas dots to iCloud with write limits
- T-8765 P2: Let people report a canvas dot and hide its maker
- T-8766 P2: Give the company a way to remove canvas dots
- T-10454 P2: Design community sharing before it is built

### 9. Visual theming (9)

- T-7123 P0: Draw proof-of-concept theme kits for every premade part
- T-7108 P1: Theme a widget's colours, fonts, shapes and backgrounds
- T-8713 P1: Let widgets draw in any theme
- T-8714 P1: Let Python widgets offer style options
- T-8715 P1: Let Builder designs follow the Home Screen's theme
- T-8716 P1: Pick a theme for the Home Screen or one page
- T-8717 P1: Make a widget's style for a theme by hand
- T-8718 P1: Ask the AI for themes and themed widgets
- T-8719 P1: Share themes and styles as files, with credit

### 10. Python (22)

- T-1011 P1: Make the Toggle widget test actually check something
- T-3399 P1: Add the Investors' encryption answer to the app's settings
- T-4186 P1: The editor completes code, shows errors and previews
- T-4187 P1: Scripts run, ask questions and stop cleanly
- T-4188 P1: Location, steps and notifications work in scripts and widgets
- T-4189 P1: Scripts reach any https service through iOS
- T-4192 P1: Python in the app: smaller bundle, installable packages
- T-4203 P1: Device test of every https host we call
- T-4281 P1: Show where a widget runs, its memory and time
- T-8083 P1: Keep the keyboard clear and give code more room
- T-9193 P1: Plan one place for keys and secrets
- T-3554 P2: Tidy the time reserve's edge cases and docs
- T-7785 P2: Make the theme maker test put the default theme back
- T-7904 P2: Make the Distance and Progress gallery checks pass
- T-8473 P2: Stop two tests leaving cache files in the app's Python
- T-8999 P2: Pass the bridge tests on host Python 3.15
- T-0518 P3: Draw the idle console input bar when ready
- T-0543 P3: Add limits to notification scheduling
- T-7351 P3: Settle Pernille's Lows on the prompt hud fixes
- T-7520 P3: Finish the console's spec items and Maren's traceback review
- T-7991 P3: Keep stray output and live passwords off a prompt's run
- T-8488 P3: Keep eight more unit tests out of the App Group

### 11. Designer (31)

- T-8653 P1: Keep a tile set in the Home Screen layout file
- T-8655 P1: Choose a widget's place in Edit Widget
- T-8656 P1: Measure the Home Screen grid on every iPhone size
- T-8657 P1: Add widgets and apps from the Home Screen Designer
- T-8658 P1: Size, background and open from the designer's selection
- T-8659 P1: Ask the AI for a whole Home Screen
- T-8660 P1: Build a proposed Home Screen at once, with one Undo
- T-8661 P1: Give Builder designs the screen's tiled background
- T-8662 P1: Store, review and privacy words for the designer
- T-8777 P1: Open the Gallery as the Home Screen Designer's picker
- T-9422 P1: Swipe between Home Screen pages in the designer
- T-9424 P1: Show real widget previews by project in the designer's Add
- T-10428 P1: Show the whole size reason in the designer
- T-4869 P2: Check the Home Screen label under a placed widget
- T-6961 P2: An Invisible background that matches the Home Screen
- T-8100 P2: Settle which frame a wallpaper piece must fill
- T-8101 P2: Measure the Home Screen grid of the iPhone 16 size
- T-8103 P2: Add Invisible to the theme's background choices
- T-8104 P2: Keep the picked Home Screen screenshot on the device
- T-8105 P2: Work out a widget's piece of the screenshot
- T-8106 P2: Choose the widget's place for an Invisible background
- T-8107 P2: Draw the cut piece as the widget's background
- T-8108 P2: Say when an Invisible background won't line up
- T-8109 P2: Show Small and Large Invisible widgets lining up
- T-8110 P2: Write the Invisible background's page and diagram
- T-8857 P2: Let people pick PyWidget's alternate icon
- T-9289 P2: Open a widget from the Gallery's Layouts designer
- T-7716 P3: Check the Home Screen row and steady its look test
- T-7718 P3: Keep the layout screen title whole
- T-8129 P3: Count app opens for the Home Screen planner
- T-9392 P3: Tidy three small points from the app-open counts review

### 12. Release (19)

- T-10025 P0: Keep every feature free and drop Pro marks
- T-0788 P1 (held): Do the final sweep of launch posts and press kit
- T-4193 P1: TestFlight builds and the App Store page are ready
- T-5658 P1: Build the permissions test widget
- T-5659 P1: Build the taps and buttons test widget
- T-5660 P1: Build the Python in the widget test widget
- T-5661 P1: Build the shipped libraries test widget
- T-5708 P1 (held): Clear the add-to-home steps before TestFlight
- T-5796 P1: Internal TestFlight builds carry the test widgets
- T-6666 P1 (held): Set the app's privacy policy link so Release archives pass
- T-8358 P1: Approve the App Store in-widget limits and turn them on
- T-8359 P1: Add a stricter module list for App Store widget runs
- T-5663 P2: Build the Builder edge cases test widget
- T-5664 P2: Build the Page and project test widget
- T-5665 P2: Review the test widget list
- T-5820 P2: Confirm App Store Connect accepts the motion purpose string
- T-6057 P2: Run a test widget's checks in the app itself
- T-8422 P2: Correct the StoreKit cut's page and test its asking path
- T-0047 P3: Add the privacy strings for location and motion

### 13. Tests (69)

- T-5854 P0: Fix a MacBook test job that failed
- T-6271 P0: Fix a MacBook test job that failed
- T-6282 P0: Fix the failed MacBook job for ConsoleEditorUITests
- T-7428 P0: Fix the failed MacBook job for SettingsUITests
- T-7768 P0: Fix the failed MacBook job for AIEditChatUITests
- T-7854 P0: Fix the failed MacBook job for BuilderLayerDataUITests
- T-7866 P0: Fix the failed MacBook job for AIEditNoChangeUITests
- T-8042 P0: Fix the failed MacBook job for AIEditEntryUITests
- T-8043 P0: Fix the failed MacBook job for AcknowledgementsUITests
- T-8058 P0: Fix the failed MacBook job for AIEditNoChangeUITests
- T-8062 P0: Fix the failed MacBook job for AIEditSettingsUITests
- T-8165 P0: Fix the failed MacBook job for AIEditChatUITests
- T-8166 P0: Fix the failed MacBook job for AIEditBackgroundUITests
- T-8167 P0: Fix the failed MacBook job for BuilderAppearanceUITests
- T-8173 P0: Fix the failed MacBook job for BuilderCodeViewUITests
- T-8175 P0: Fix the failed MacBook job for AcknowledgementsUITests
- T-8179 P0: Fix the failed MacBook job for AIEditSettingsUITests
- T-8327 P0: Fix the failed MacBook job for AcknowledgementsUITests
- T-8330 P0: Fix the failed MacBook job for AIEditNoChangeUITests
- T-8336 P0: Fix the failed MacBook job for AIEditBackgroundUITests
- T-8339 P0: Fix the failed MacBook job for AddWidgetTests
- T-8351 P0: Fix the failed MacBook job for AIEditChatUITests
- T-8352 P0: Fix the failed MacBook job for AIEditApplyUITests
- T-8355 P0: Fix the failed MacBook job for AIEditEntryUITests
- T-8425 P0: Fix the failed MacBook job for BuilderButtonFunctionUITests
- T-8428 P0: Fix the failed MacBook job for AIEditNoChangeUITests
- T-8435 P0: Fix the failed MacBook job for AIEditBackgroundUITests
- T-8480 P0: Fix the failed MacBook job for AIEditChatUITests
- T-8481 P0: Fix the failed MacBook job for AIEditSettingsUITests
- T-8482 P0: Fix the failed MacBook job for AIEditApplyUITests
- T-9161 P0: Fix the failed MacBook job for BuilderAppearanceUITests
- T-9162 P0: Fix the failed MacBook job for BuilderCodeViewUITests
- T-9163 P0: Fix the failed MacBook job for AIEditSettingsUITests
- T-9164 P0: Fix the failed MacBook job for AIEditEntryUITests
- T-9165 P0: Fix the failed MacBook job for AIEditBackgroundUITests
- T-9649 P0: Fix the failed MacBook job for AIEditEntryUITests
- T-9650 P0: Fix the failed MacBook job for AcknowledgementsUITests
- T-9657 P0: Fix the failed MacBook job for AIEditPanelUITests
- T-9658 P0: Fix the failed MacBook job for AIEditApplyUITests
- T-9665 P0: Fix the failed MacBook job for AIEditEverywhereUITests
- T-9666 P0: Fix the failed MacBook job for AIEditNoChangeUITests
- T-9673 P0: Fix the failed MacBook job for AppPicturesUITests
- T-9674 P0: Fix the failed MacBook job for AIEditBackgroundUITests
- T-9681 P0: Fix the failed MacBook job for BuilderAddConnectUITests
- T-9682 P0: Fix the failed MacBook job for BuilderButtonFunctionUITests
- T-9964 P0: Fix the failed MacBook job for AppPicturesMoreUITests
- T-9966 P0: Fix the failed MacBook job for AIEditApplyUITests
- T-9971 P0: Fix the failed MacBook job for AIEditBackgroundUITests
- T-9976 P0: Fix the failed MacBook job for AddWidgetTests
- T-9977 P0: Fix the failed MacBook job for BuilderAddConnectUITests
- T-9982 P0: Fix the failed MacBook job for AIEditEntryUITests
- T-9987 P0: Fix the failed MacBook job for BuilderAnimationProUITests
- T-10118 P0: Fix the failed MacBook job for BuilderButtonFunctionUITests
- T-10120 P0: Fix the failed MacBook job for AIEditChatUITests
- T-10122 P0: Fix the failed MacBook job for AppPicturesMoreUITests
- T-10123 P0: Fix the failed MacBook job for AIEditBackgroundUITests
- T-10124 P0: Fix the failed MacBook job for AddWidgetTests
- T-10125 P0: Fix the failed MacBook job for AcknowledgementsUITests
- T-10306 P0: Fix the failed MacBook job for BuilderColumnsUITests
- T-10439 P0: Fix the failed MacBook job for BuilderAnimationProUITests
- T-1181 P2: Fix a held finding from the Pernille review
- T-1290 P2: Stop test runs rewriting time-based snapshot images
- T-8698 P2: Stop UI tests leaving the Pro switch on
- T-8727 P2: Keep the guide look's reveal goal inside its band
- T-9311 P2: Time the first merge jobs with the cache on
- T-7641 P3: Clear leftover test packages before the Packages UI tests
- T-7696 P3: Test the editor settings rows in Settings
- T-8367 P3: Widget tests find their row among many widgets
- T-8967 P3: Turn Unlock Pro off reliably in the Builder animation test
{% endraw %}

</div>
