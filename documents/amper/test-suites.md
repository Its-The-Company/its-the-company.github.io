---
layout: "default"
title: "Test suites: the fewest widgets that test every widget feature (T-9864)"
section: "documents"
description: "In short. A person can see or touch 51 features in a widget. The script reads 146 candidate widgets and picks 18 that test all 51, in five suites of two to five widgets each. The first three suites need only one phone\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/test-suites.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 55 · Tue Dec 15</span><span><code>pywidget/docs/design/test-suites.md</code></span></div><h1>Test suites: the fewest widgets that test every widget feature (T-9864)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-15, with Idris named on the line. Investor ask (an Investor #503 c7744868238, 1:06 PM ET 12-15): "group
widgets into test suites so that the maximum amount of features can be tested using a small amount of widgets. The
investors do not have the bandwidth to individually test 100+ widgets, but we want to make sure all features work as
expected".

**In short.** A person can see or touch 51 features in a widget. The script reads 146 candidate widgets and picks 18
that test all 51, in five suites of two to five widgets each. The first three suites need only one phone. Twelve of the
18 can be placed from a TestFlight build today: eleven Gallery premades, plus the Now launcher, which is in internal
builds only. The other six are study widgets, which open in Layers once Idris's T-9863 lands. (A single greedy round
over all 146 would pick 16 widgets, but only 8 of them can be placed today; the two-round cover below costs two more
widgets and makes the first three suites runnable now.) One of the six, the To-do note, was made for the suites: on 12-15 no
other widget used a colour fade, a shadow or words struck through, though the Builder draws all three (see "The widget
made for the suites" below). It is still the only widget that shows all three.

## How it was worked out

`pywidget/tools/feature_coverage.py` (host Python, stdlib only; its test is `pywidget/tests/test_feature_coverage.py`)
reads these widgets:

- **The 23 Gallery premades.** It reads each catalog entry (sizes, Page settings, sample when empty, theme), each
  `.py` as text for the calls that make a feature (`ui.Button(`, `ui.Board(`, `pywidget.match`, and so on), and the
  `.blocks.json` where one exists.
- **The six launcher premades.** These are in internal TestFlight builds only.
- **The study's 117 widgets that build** (BUILDS and BUILDS-CLOSE). It reads each `design.json` and `data.py`, plus
  the design as built when one of the widget's gaps was closed on main
  (`pywidget/tests/builder/survey_gaps/<slug>.design.json`).

The candidates total 146, the To-do note among them. The study's four PLATFORM widgets don't build (since T-9931's
re-measure no study widget is NEEDS), and
the three shared-data premades (`pywidget/widgets/premade/shared/`) are not in the Gallery, so none of these 7 is a
candidate.

The cover is greedy and runs in two rounds:

1. **Premades.** Over the Gallery and launcher premades, it takes the widget that adds the most features not yet
   covered. Ties go to a Gallery premade, then to the widget with more features overall (it tests more along the way),
   then to the id.
2. **Study widgets.** The same rule, over the study widgets, for the features the premades leave.

One round over all 146 would need 16 widgets instead of 18, but only 8 of those 16 can be placed today. Two extra
widgets buy four more placeable today, so the suites can be run now rather than after T-9863.

What the script can and can't see:

- **A feature that needs the tester to write or run something doesn't count** (`NEEDS_SETUP` in the script). Day
  phases' train times come from a server the person runs, so it isn't counted for web data. Dial and Mosaic show an
  app only at the hour or for the number a script of the person's gives it, so they aren't counted for opening an app;
  Now, Words, Prompt and Pegboard show the saved apps with no script.

- **Premades are read as text.** A feature counts when its call is in the source. For example, `ui.Flipbook(` is the
  press animation, and `pywidget.device.location` is location. Calls hidden behind a helper count only where the premade
  imports the helper by name (`bar`, `ring`, `sym`, `stamp`). The test checks a few against the records: Dice rolls with
  a tumble, Tic-tac-toe plays online, and Weather's "cloud" is cloud cover, not iCloud.
- **StandBy.** iOS shows any Small widget in StandBy, so every Small widget counts for it.
- **Day phases still tests timed screens** without a server: in its morning and evening hours it says "No train
  times", and the day and night screens draw as usual.
- **Patterns needs Pro to move.** Its Motion setting is "Still, turning with the day" by default; "Moving" is a Pro
  option, and without Pro it draws the Pro card. An internal TestFlight build has Settings, Developer mode, Unlock
  Pro, which opens every Pro gate on that phone with nothing bought. An App Store or external TestFlight build has no
  such switch. The suites assume the internal build, which also carries the Now launcher.
- **Status words.** "In Layers today" means `PremadeDesigns.held` in the app: Quote of the day and Day progress, as
  of this commit. Neither is picked, because the premades picked cover the same features.

Run `python3 pywidget/tools/feature_coverage.py` with no flag for the feature table, or with `--suites`, `--cover` or
`--widgets`. The tables below are its output on 12-16, on main after T-9931's re-measure, with the To-do note in the study. As the Layers ports land (T-9811, T-9838 to T-9840,
T-9777, T-9863), widget statuses change. The features a suite tests don't change.

## The suites


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The suites, scrolls sideways" style="--tw:853px" markdown="1">

| Suite | Widgets | Features it tests |
|---|---|---|
| Home Screen and Lock Screen | Sky (Python premade); Distance to a saved place (Python premade) | size-small, size-medium, size-large, lock-circular, lock-rectangular, lock-inline, standby, theme, tinted, symbol, gauge, live-time, zones, refresh, empty, tap-page, set-words, set-place, size-xl, pointer, as-of, set-list, data-location |
| Live data | Storage (Python premade); Steps and floors (Python premade); Next 24 hours (Python premade); Day phases (Python premade) | progress, chart, data-device, data-motion, data-web, timed-screens, set-time |
| Taps and buttons | Habit tracker (Python premade); Shortcuts launcher (Python premade); Dice and coin (Python premade); Patterns (Python premade (a test build adds its Layers copy too)); Now (Python premade, internal TestFlight builds only) | tap-row, tap-shortcut, press-play, motion-loop, tap-app |
| Together | Chess (Python premade (a test build adds its Layers copy too)); House jobs (housemates' chore board) (study design, in Layers once T-9863 lands) | board, button-run, board-tap, online-game, shared, shared-type |
| Builder extras | Control toggle (study design, in Layers once T-9863 lands); Days since (study design, in Layers once T-9863 lands); Snippets clipboard (study design, in Layers once T-9863 lands); Top story (study design, in Layers once T-9863 lands); To-do note (study design, in Layers once T-9863 lands) | control, button-rule, set-symbol, button-copy, image, tap-web, list, fade, shadow, strikethrough |

</div>


Every widget is in the Gallery under the name shown, except as follows:

- **Now** is with the launcher widgets, in internal TestFlight builds only.
- **The study widgets** open in Layers once T-9863 lands.
- **House jobs and Top story** test the image and shared-typing features only in the version as built in
  `tests/builder/survey_gaps/`. T-9863 should open that version, not the study's first design.

## The checklists

Each step is: what to place, what to do, and what should happen. A step that doesn't happen is a fail; note the
widget, the size and what you saw. Unless a step says otherwise, place a widget from the Home Screen: touch and hold,
Edit, Add Widget, PyWidget, the widget's name.

### 1. Home Screen and Lock Screen (one iPhone, an iPad if you have one; about 5 minutes)

1. **Sky, Small, Medium and Large on the Home Screen.** Before a place is set, each says "No place set" and asks you
   to choose a place in PyWidget. It doesn't show an error or stay blank.
2. **Tap Sky** (away from its refresh button). PyWidget opens at Sky's Page. Leave Use Current Location off and set
   Place to a city in another time zone, such as Tokyo. Back on the Home Screen, each size shows today's sun path and
   the moon's phase. Medium's sunrise and dusk are in Tokyo's time, and the line "in 2 hr, 14 min" (to the next sunrise
   or sunset) goes down by itself; watch it for a minute.
3. **Tap Sky's refresh button** (the small arrow in a corner). The widget draws again, and PyWidget doesn't open.
4. **Sky on the Lock Screen,** round, rectangular, and in the one line above the clock. Each shows a short form of the
   sky.
5. **Turn on the tinted Home Screen** (Home Screen, Edit, Customize, Tinted). Sky's main parts (the sun's path, the
   moon and the big time) take the tint. Switch the phone between light and dark: Sky follows each time.
6. **StandBy.** Charge the phone on its side with StandBy on, and add Sky to StandBy's widgets. Sky is readable, and
   red at night.
7. **Distance, Small and Medium** (and Extra Large on an iPad, if you have one). On its Page, add two places to
   Places and pick Units. Allow location when PyWidget asks, once. Small shows how far away the first place is, Medium
   and Extra Large each place, each with an arrow that points toward it, and a line saying when it was measured ("as
   of"). Your location is read while PyWidget is open, so open it once after you move.

### 2. Live data (one iPhone; about 5 minutes, plus a check the next day)

1. **Storage, Small and Medium.** Small shows the free space with a bar, Medium with a ring. The free space roughly
   matches Settings, General, iPhone Storage. On an iPad, Extra Large adds a line over 30 days: on the first day it
   says "No history yet", and the line fills in over the following days. Small and Medium have no such line.
2. **Steps and floors, Small.** PyWidget asks for Motion & Fitness once: allow it. The steps are read when PyWidget
   runs, not live: walk a little, open PyWidget, then come back. The steps have risen, roughly as the Health app counts
   them, and the widget says when they were read.
3. **Next 24 hours, Medium.** On its Page, set Place (the forecast is fetched while PyWidget is open). The widget
   charts the temperature and rain for the next 24 hours, with a line under the umbrella saying when it is driest, or
   that no rain is due. This is the chart to check today, because Storage's line is on the iPad's Extra Large only and
   takes days to fill.
4. **Day phases, Medium,** between 10 AM and 4 PM. It shows its Today screen. On its Page, set Evening Starts to two
   minutes from now and leave Night Starts at 9 PM. When that minute comes, the widget changes to "No train times" with
   nothing tapped: that is its evening screen without a server, and is expected.

### 3. Taps and buttons (one iPhone; about 5 minutes)

1. **Dice and coin, Small.** Tap the dice. They tumble and land on new numbers, inside the widget. Tap the coin: it
   lands heads or tails. If PyWidget opens to make a roll, note it; the roll still counts.
2. **Habit tracker, Medium.** Add two habits on its Page. Tap the second habit's row on the widget. PyWidget opens at
   that habit, not just at the widget's Page.
3. **Shortcuts launcher, Small.** On its Page, add the name of a shortcut you have in the Shortcuts app. Tap it on the
   widget. PyWidget comes forward for a moment and the shortcut runs.
4. **Patterns, Medium.** First turn on Settings, Developer mode, Unlock Pro (internal build). On Patterns' Page, set
   Motion to Moving. Back on the Home Screen, the pattern moves by itself; watch it for ten seconds. Change Pattern on
   its Page, and the widget follows. (With Reduce Motion on, it shows one frame: that is expected.)
5. **Now, Medium** (internal TestFlight build). Save two apps in Settings, Widgets, Launcher Apps. With no script, the
   first saved app leads in the big tile and the other sits in the row. Tap one. PyWidget shows for a moment, then that
   app opens.

### 4. Together (two iPhones, each signed in to Game Center and iCloud with a different account; about 10 minutes)

1. **Chess, Large, on both phones.** Tap a piece, then a square: the piece moves. Open PyWidget once on each phone, so
   it finds your Game Center player; the widget then shows Online. Tap Online on both phones. They are paired, and a
   move on one phone shows on the other. It can take a moment, and PyWidget may come forward to send it.
2. **House jobs, Large** (once T-9863 lands). Make it in Layers and share it with the other phone's person. On one
   phone, tap a job when it is done. The other phone's widget ticks it too, after seconds to minutes. Tap Add a job
   and type one: it shows on both. The points chart counts each person's jobs.

### 5. Builder extras (one iPhone; about 5 minutes; once T-9863 lands)

1. **Control toggle.** Open Control Center, Edit, Add a Control, PyWidget's Python Switch, and choose Focus lamp. Tap
   it. It turns on and off, and its symbol and words follow.
2. **Days since, on the Lock Screen** (round, rectangular and the one line) and as a Small widget. Pick its symbol on
   its Page. It says "Not yet" until the first tap. Tap Did it today on Small: the count is 0 days.
3. **Snippets clipboard, Medium.** Tap a row, then paste in Notes. The row's words are pasted.
4. **Top story, Medium.** The top story's picture is beside its headline. Tap the headline. PyWidget comes forward for
   a moment, then the story opens in the browser.
5. **To-do note, Small.** Add up to three lines in Setup first; it starts with none. The note's paper fades from pale to deeper yellow, and the note sits on a soft shadow. Tap a
   line: a tick fills its circle and its words are struck through. Tap it again: the line comes back.

## Coverage: every feature and the widget that tests it


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Coverage: every feature and the widget that tests it, scrolls sideways" data-n="3" style="--tw:910px" markdown="1">

| Feature | Group | Widgets that have it | Tested by |
|---|---|---|---|
| A Small widget on the Home Screen (`size-small`) | Where it shows | 66 | Sky |
| A Medium widget on the Home Screen (`size-medium`) | Where it shows | 72 | Sky |
| A Large widget on the Home Screen (`size-large`) | Where it shows | 56 | Sky |
| An Extra Large widget on the iPad (landscape or portrait) (`size-xl`) | Where it shows | 11 | Distance to a saved place |
| A round widget on the Lock Screen (`lock-circular`) | Where it shows | 22 | Sky |
| A rectangular widget on the Lock Screen (`lock-rectangular`) | Where it shows | 28 | Sky |
| The one line above the clock on the Lock Screen (`lock-inline`) | Where it shows | 17 | Sky |
| A Small widget in StandBy (the phone charging on its side) (`standby`) | Where it shows | 66 | Sky |
| A control in Control Center, the Lock Screen's corners or the Action button (`control`) | Where it shows | 1 | Control toggle |
| Follows the app's theme, light and dark (`theme`) | How it looks | 125 | Sky |
| Draws its main parts in the tint on a tinted Home Screen (`tinted`) | How it looks | 25 | Sky |
| Symbols (SF Symbols) (`symbol`) | How it looks | 84 | Sky |
| A gauge or a ring that fills (`gauge`) | How it looks | 11 | Sky |
| A progress bar (`progress`) | How it looks | 13 | Storage |
| A chart (bars, a line or a ring) drawn from its data (`chart`) | How it looks | 15 | Storage |
| A list with one row per item (`list`) | How it looks | 44 | To-do note |
| A grid of cells (a game board) (`board`) | How it looks | 27 | Chess |
| A part turned to point somewhere (a compass arrow) (`pointer`) | How it looks | 6 | Distance to a saved place |
| Art or a pattern that moves by itself (`motion-loop`) | How it looks | 18 | Patterns |
| A picture (a photo or a picture drawn by code) (`image`) | How it looks | 3 | Top story |
| A colour fade (a gradient) (`fade`) | How it looks | 2 | To-do note |
| A soft shadow under a part (`shadow`) | How it looks | 2 | To-do note |
| Words struck through (`strikethrough`) | How it looks | 2 | To-do note |
| A time that counts up or down by itself, every second (`live-time`) | Time and live data | 31 | Sky |
| Clock times in other time zones (`zones`) | Time and live data | 7 | Sky |
| A different screen at different times of day (`timed-screens`) | Time and live data | 3 | Day phases |
| Says how old its data is ("as of 9:41") (`as-of`) | Time and live data | 8 | Distance to a saved place |
| A refresh button that runs it again (`refresh`) | Time and live data | 23 | Sky |
| Sample data or a plain line when it has nothing yet (`empty`) | Time and live data | 24 | Sky |
| A tap on the widget opens PyWidget at its Page (`tap-page`) | Taps and buttons | 23 | Sky |
| A tap on one row opens PyWidget at that row (`tap-row`) | Taps and buttons | 1 | Habit tracker |
| A tap opens a web page (`tap-web`) | Taps and buttons | 3 | Top story |
| A tap opens another app (`tap-app`) | Taps and buttons | 7 | Now |
| A tap runs a Shortcut (`tap-shortcut`) | Taps and buttons | 4 | Shortcuts launcher |
| A button runs the widget's own code and the widget changes (`button-run`) | Taps and buttons | 33 | Chess |
| A counting button (add one, on and off, next, reset) with no code (`button-rule`) | Taps and buttons | 7 | Control toggle |
| A button that copies words to the clipboard (`button-copy`) | Taps and buttons | 1 | Snippets clipboard |
| Tapping a cell of a grid (`board-tap`) | Taps and buttons | 23 | Chess |
| A tap plays a short animation (a die tumbles) (`press-play`) | Taps and buttons | 4 | Dice and coin |
| Settings: words, a switch, a choice (`set-words`) | Page settings | 46 | Sky |
| Settings: a list you add to, or pick one from (`set-list`) | Page settings | 24 | Distance to a saved place |
| Settings: a place (`set-place`) | Page settings | 6 | Sky |
| Settings: a time, a date or days of the week (`set-time`) | Page settings | 2 | Day phases |
| Settings: a colour, a symbol or an app (`set-symbol`) | Page settings | 5 | Days since |
| Your location (`data-location`) | Data from the phone and the web | 2 | Distance to a saved place |
| Steps from Motion & Fitness (`data-motion`) | Data from the phone and the web | 1 | Steps and floors |
| The phone's own facts (storage, battery) (`data-device`) | Data from the phone and the web | 2 | Storage |
| Data from the web (a feed or a web service) (`data-web`) | Data from the phone and the web | 19 | Next 24 hours |
| An online game with another player through Game Center (`online-game`) | Together | 10 | Chess |
| A widget shared with other people through iCloud (`shared`) | Together | 8 | House jobs (housemates' chore board) |
| Typing words into a shared widget (`shared-type`) | Together | 2 | House jobs (housemates' chore board) |

</div>


The coverage table credits the chart to Storage, but suite 2 checks it the same day on Next 24 hours, which the
script also counts among the 15 widgets with a chart. Three features rest on one widget each: Control Center, a copy button
and Motion & Fitness. If that widget's test fails, the feature has no second witness in the Gallery, so a fail there is the
feature's fail until someone shows otherwise.

## The widget made for the suites: To-do note

**A colour fade, a shadow, and words struck through** (`fade`, `shadow`, `strikethrough`: three features, so that one look
can't stand in for the other two). The Builder draws all three (T-8550: `gradient`,
`shadow`, `strikethrough` and `strikethrough_from`), but on 12-15 no design in the Gallery, the study, its as-built gaps, or the
shared premades used them. Sparkline, an example from October in `pywidget/widgets/gallery/`, draws a shadow in
Python, but the Gallery doesn't offer it. Three study widgets named them as gaps: Sticky note (`shadow`), To-do
checklist (`text-strikethrough`) and Sky gradient (`gradient-paint`, a NEEDS widget). Since T-9931 re-measured the study on
main (12-15), three study designs use one each: Sticky note the shadow, To-do checklist the struck-through words and
Sky (`time/sky`) the fade. The To-do note stays in the cover because it is the one widget that shows all three, with a
list, so one checklist step tests four features.

So the study now has one more widget, **To-do note** (`docs/research/widget-survey/time/todo-note/`, Small, BUILDS).
It is Sticky note made into a short list:

- the note sits on a medium shadow (`shadow`);
- its paper fades from the top down (`gradient` "down", pale yellow to a deeper yellow);
- three lines from Setup are a List, each line a Button that runs `tick()` with its item. A done line's words are
  struck through (`strikethrough_from` on the item's `done`), and its circle becomes a tick. What is done is kept in
  the widget's state for the day.

Its folder has the design, the data function (no lines of its own since 12-26, T-13328), a code-drawn mockup and its verdict, and it is in
the survey's tables (time: 26 widgets, 121 in all). `pywidget/tests/test_feature_coverage.py` compiles it, draws it
at Small from its `data.py` with one line done, and checks that the tree validates and holds one fade, one shadow and
the three lines' strikethrough (one on). The survey's own test (`tests/widgets/test_survey_on_main.py`) compiles, draws and validates it with the other 116. It opens in Layers with
the rest of the study once T-9863 lands. Its checklist step is the last in suite 5.

## How the suites relate to the Test widgets

Internal TestFlight builds also carry six "Test:" widgets (`documents/app/testflight-test-widgets.md`): Permissions,
Taps and buttons, Python in the widget, Libraries, Animation and Builder edge cases. Each one checks the engine underneath and marks every line pass,
fail or "not here". Permissions are asked, a Python run finishes, a library imports, and a tap reaches the code. The
suites check what a person sees on real widgets from the Gallery. Run both: a Test widget's fail points at the engine,
and a suite's fail at the widget or the feature. Neither replaces the other. None of the Test widgets draws a fade, a
shadow or struck-through words either.

## Notes for the Layers ports

- **The suites test features, not how a widget is built.** When a premade moves to Layers (T-9811), its suite step is
  the same; only its status in the table changes. Rerun the script and paste the tables.
- **House jobs and Top story count only in their as-built form** (`tests/builder/survey_gaps/chore-board.design.json`,
  `news-thumbnails.design.json`). The study's first designs have neither the typed shared entry nor the picture.
- **Control toggle is the only design with a control.** Any other widget offered as a control would need its own
  `control` object.

## Every widget and its features

The script's `--widgets` output: 146 candidates, on 12-16 with the To-do note. The rows of the study widgets that
T-13226, T-13313 and T-13328 changed are its output on 12-26.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Every widget and its features, scrolls sideways" style="--tw:1185px" markdown="1">

| Widget | Name | Status | Features |
|---|---|---|---|
| `altitude` | Altitude | Python premade | 14: size-small, size-medium, size-xl, lock-circular, lock-rectangular, standby, theme, tinted, symbol, chart, as-of, refresh, tap-page, data-location |
| `checkers` | Checkers | Python premade | 9: size-large, theme, symbol, board, refresh, tap-page, button-run, board-tap, online-game |
| `chess` | Chess | Python premade (a test build adds its Layers copy too) | 11: size-large, theme, tinted, symbol, board, refresh, tap-page, button-run, board-tap, set-words, online-game |
| `claims` | Claims | Python premade (a test build adds its Layers copy too) | 8: size-large, symbol, board, refresh, tap-page, button-run, board-tap, online-game |
| `clocks` | Overlap clocks | Python premade | 15: size-small, size-medium, lock-rectangular, lock-inline, standby, theme, tinted, symbol, progress, live-time, zones, refresh, empty, tap-page, set-list |
| `countdown` | Countdown | Python premade | 15: size-small, size-medium, size-xl, lock-circular, lock-rectangular, lock-inline, standby, theme, tinted, symbol, gauge, refresh, empty, tap-page, set-list |
| `day_phases` | Day phases | Python premade | 17: size-small, size-medium, size-large, lock-rectangular, lock-inline, standby, theme, tinted, symbol, live-time, timed-screens, as-of, refresh, tap-page, set-words, set-list, set-time |
| `dice` | Dice and coin | Python premade | 11: size-small, size-medium, standby, theme, tinted, symbol, refresh, tap-page, button-run, press-play, set-words |
| `distance` | Distance to a saved place | Python premade | 17: size-small, size-medium, size-xl, lock-rectangular, lock-inline, standby, theme, tinted, symbol, pointer, as-of, refresh, empty, tap-page, set-words, set-list, data-location |
| `dot` | Dot | Python premade | 10: size-small, size-large, standby, theme, tinted, board, refresh, tap-page, board-tap, set-words |
| `github` | GitHub repository | Python premade | 16: size-small, size-medium, size-xl, lock-rectangular, standby, theme, tinted, symbol, chart, live-time, as-of, refresh, empty, tap-page, set-words, data-web |
| `habits` | Habit tracker | Python premade | 13: size-small, size-medium, size-large, lock-circular, standby, theme, tinted, gauge, refresh, empty, tap-page, tap-row, set-list |
| `patterns` | Patterns | Python premade (a test build adds its Layers copy too) | 11: size-small, size-medium, size-large, lock-circular, standby, theme, tinted, motion-loop, refresh, tap-page, set-words |
| `progress` | Day progress | in Layers today | 15: size-small, size-medium, size-xl, lock-circular, lock-rectangular, lock-inline, standby, theme, tinted, symbol, gauge, progress, live-time, refresh, tap-page |
| `quote` | Quote of the day | in Layers today | 10: size-small, size-medium, size-large, lock-rectangular, standby, theme, tinted, symbol, refresh, tap-page |
| `shortcuts` | Shortcuts launcher | Python premade | 13: size-small, size-medium, size-large, lock-circular, standby, theme, tinted, symbol, refresh, empty, tap-page, tap-shortcut, set-list |
| `sites` | Site status | Python premade | 15: size-small, size-medium, size-large, lock-rectangular, lock-inline, standby, theme, tinted, symbol, as-of, refresh, empty, tap-page, set-list, data-web |
| `steps` | Steps and floors | Python premade | 16: size-small, size-medium, size-large, lock-circular, lock-rectangular, lock-inline, standby, theme, tinted, symbol, gauge, progress, as-of, refresh, tap-page, data-motion |
| `storage` | Storage | Python premade | 16: size-small, size-medium, size-xl, lock-circular, lock-rectangular, standby, theme, tinted, symbol, gauge, progress, chart, as-of, refresh, tap-page, data-device |
| `sun` | Sky | Python premade | 18: size-small, size-medium, size-large, lock-circular, lock-rectangular, lock-inline, standby, theme, tinted, symbol, gauge, live-time, zones, refresh, empty, tap-page, set-words, set-place |
| `tictactoe` | Tic-tac-toe | Python premade | 11: size-small, size-medium, standby, theme, symbol, board, refresh, tap-page, button-run, board-tap, online-game |
| `weather` | Next 24 hours | Python premade | 17: size-small, size-medium, size-large, lock-rectangular, lock-inline, standby, theme, tinted, symbol, chart, as-of, refresh, empty, tap-page, set-words, set-place, data-web |
| `wordduel` | Word duel | Python premade (a test build adds its Layers copy too) | 9: size-medium, theme, symbol, board, refresh, tap-page, button-run, board-tap, online-game |
| `launcher-mosaic` | Mosaic | Python premade, internal TestFlight builds only | 7: size-small, size-medium, size-large, standby, tinted, symbol, empty |
| `launcher-prompt` | Prompt | Python premade, internal TestFlight builds only | 8: size-small, size-medium, size-large, standby, tinted, symbol, empty, tap-app |
| `launcher-pegboard` | Pegboard | Python premade, internal TestFlight builds only | 8: size-small, size-medium, size-large, standby, tinted, symbol, empty, tap-app |
| `launcher-dial` | Dial | Python premade, internal TestFlight builds only | 7: size-small, size-medium, size-large, standby, tinted, symbol, empty |
| `launcher-now` | Now | Python premade, internal TestFlight builds only | 8: size-small, size-medium, size-large, standby, tinted, symbol, empty, tap-app |
| `launcher-words` | Words | Python premade, internal TestFlight builds only | 8: size-small, size-medium, size-large, standby, tinted, symbol, empty, tap-app |
| `aesthetic/sky-ridges` | Sky ridges | study design, in Layers once T-9863 lands | 3: size-medium, theme, motion-loop |
| `aesthetic/day-rose` | Day rose | study design, in Layers once T-9863 lands | 4: size-small, standby, theme, motion-loop |
| `aesthetic/turning-icosahedron` | Turning solid | study design, in Layers once T-9863 lands | 4: size-small, standby, theme, motion-loop |
| `aesthetic/koch-snowflake` | Snowflake | study design, in Layers once T-9863 lands | 4: size-small, standby, theme, motion-loop |
| `aesthetic/harmonograph-large` | Harmonograph | study design, in Layers once T-9863 lands | 3: size-large, theme, motion-loop |
| `aesthetic/truchet-wave` | Truchet wave | study design, in Layers once T-9863 lands | 3: size-medium, theme, motion-loop |
| `aesthetic/gravel-xl` | Gravel | study design, in Layers once T-9863 lands | 3: size-xl, theme, motion-loop |
| `aesthetic/sunflower-spiral` | Sunflower | study design, in Layers once T-9863 lands | 4: size-small, standby, theme, motion-loop |
| `aesthetic/spirograph-lock` | Star curve | study design, in Layers once T-9863 lands | 2: lock-circular, motion-loop |
| `aesthetic/lissajous-clock` | Lissajous clock | study design, in Layers once T-9863 lands | 3: size-medium, theme, motion-loop |
| `aesthetic/season-tree` | Season tree | study design, in Layers once T-9863 lands | 4: size-medium, theme, motion-loop, set-words |
| `aesthetic/gradient-sky-date` | Sky gradient | study design, in Layers once T-9863 lands | 4: size-small, standby, theme, set-words |
| `aesthetic/invisible-note` | Invisible note | study design, in Layers once T-9863 lands | 3: size-small, standby, theme |
| `aesthetic/weather-ridges` | Weather ridges | study design, in Layers once T-9863 lands | 4: size-medium, theme, motion-loop, set-place |
| `aesthetic/moire-rings` | Moiré | study design, in Layers once T-9863 lands | 4: size-small, standby, theme, motion-loop |
| `aesthetic/hypercube` | Hypercube | study design, in Layers once T-9863 lands | 3: size-medium, theme, motion-loop |
| `aesthetic/smooth-orbits` | Orbits | study design, in Layers once T-9863 lands | 4: size-small, standby, theme, motion-loop |
| `aesthetic/dusk-quote` | Sky quote | study design, in Layers once T-9863 lands | 2: size-large, theme |
| `aesthetic/standby-field` | Night field | study design, in Layers once T-9863 lands | 4: size-small, standby, theme, motion-loop |
| `info/weather-now` | Weather now | study design, in Layers once T-9863 lands | 10: size-small, lock-circular, lock-inline, standby, theme, symbol, gauge, set-words, set-place, data-web |
| `info/weather-hourly-strip` | Hourly strip | study design, in Layers once T-9863 lands | 6: size-medium, theme, symbol, chart, list, data-web |
| `info/weather-week-ranges` | 7-day ranges | study design, in Layers once T-9863 lands | 4: size-large, theme, symbol, list |
| `info/weather-sky-gradient` | Sky | study design, in Layers once T-9863 lands | 5: size-small, size-medium, standby, theme, symbol |
| `info/wind-compass` | Wind compass | study design, in Layers once T-9863 lands | 6: size-small, lock-circular, standby, theme, symbol, pointer |
| `info/transit-departures` | Departures | study design, in Layers once T-9863 lands | 9: size-medium, lock-rectangular, theme, symbol, list, live-time, empty, set-words, data-web |
| `info/transit-day-phases` | Day phases transit | study design, in Layers once T-9863 lands | 11: size-small, size-medium, size-large, standby, theme, symbol, list, timed-screens, set-words, set-time, data-web |
| `info/rss-headlines` | Headlines | study design, in Layers once T-9863 lands | 9: size-large, theme, symbol, list, live-time, empty, tap-web, set-words, data-web |
| `info/news-thumbnails` | Top story | study design, in Layers once T-9863 lands | 6: size-medium, theme, list, image, live-time, tap-web |
| `info/sports-scoreboard` | Scores | study design, in Layers once T-9863 lands | 6: size-medium, lock-rectangular, theme, list, set-words, data-web |
| `info/site-status-board` | Status board | study design, in Layers once T-9863 lands | 8: size-medium, size-large, theme, chart, list, live-time, set-list, data-web |
| `info/github-contrib-heatmap` | Contribution grid | study design, in Layers once T-9863 lands | 5: size-medium, theme, symbol, list, set-words |
| `info/package-tracker` | Parcel tracker | study design, in Layers once T-9863 lands | 9: size-medium, lock-rectangular, theme, symbol, progress, list, live-time, set-words, data-web |
| `info/air-quality-pollen` | Air quality and pollen | study design, in Layers once T-9863 lands | 7: size-medium, lock-circular, theme, gauge, list, set-place, data-web |
| `info/tide-curve` | Tide curve | study design, in Layers once T-9863 lands | 8: size-medium, lock-rectangular, theme, chart, list, zones, set-words, data-web |
| `info/iss-world-map` | Space station map | study design, in Layers once T-9863 lands | 6: size-large, theme, list, live-time, empty, set-place |
| `info/word-of-the-day` | Word of the day | study design, in Layers once T-9863 lands | 4: size-medium, lock-rectangular, lock-inline, theme |
| `info/unit-converter` | Unit converter (currency) | study design, in Layers once T-9863 lands | 6: size-small, standby, theme, symbol, set-words, data-web |
| `info/device-battery-storage` | Battery and storage | study design, in Layers once T-9863 lands | 6: size-small, standby, theme, symbol, chart, data-device |
| `info/api-dashboard-xl` | API dashboard | study design, in Layers once T-9863 lands | 8: size-xl, theme, symbol, chart, list, live-time, set-words, data-web |
| `info/csv-table-viewer` | CSV table | study design, in Layers once T-9863 lands | 5: size-large, theme, symbol, list, set-words |
| `info/url-counter` | Counter from a URL | study design, in Layers once T-9863 lands | 11: size-small, lock-circular, lock-inline, standby, theme, symbol, gauge, progress, live-time, set-words, data-web |
| `info/earthquake-feed` | Earthquakes | study design, in Layers once T-9863 lands | 8: size-large, theme, chart, list, live-time, empty, set-words, data-web |
| `info/flight-status` | Flight status | study design, in Layers once T-9863 lands | 8: size-medium, theme, symbol, pointer, live-time, zones, set-words, data-web |
| `info/chart-over-time` | Chart over time | study design, in Layers once T-9863 lands | 6: size-large, theme, chart, list, set-words, data-web |
| `play/d20-roll` | Twenty-sided roll | study design, in Layers once T-9863 lands | 6: size-small, standby, theme, list, button-run, press-play |
| `play/merge-tiles` | Doubles (sliding number tiles) | study design, in Layers once T-9863 lands | 4: size-large, theme, board, button-run |
| `play/pair-match` | Pairs (memory) | study design, in Layers once T-9863 lands | 6: size-large, theme, symbol, board, button-run, board-tap |
| `play/letter-ladder` | <span title="Our grade scale, nine steps: D, D+, C-, C, C+, B-, B, B+, A. An idea&#x27;s ladder is the letter it reaches before any cap.">Ladder</span> (word steps) | study design, in Layers once T-9863 lands | 7: size-large, theme, list, board, empty, button-run, board-tap |
| `play/pocket-pet` | Moss, a pocket pet | study design, in Layers once T-9863 lands | 10: size-medium, size-large, theme, symbol, progress, board, motion-loop, button-run, board-tap, set-words |
| `play/trivia-daily` | Daily Five (trivia) | study design, in Layers once T-9863 lands | 5: size-medium, theme, symbol, list, button-run |
| `play/sum-grid` | Sum Square (daily puzzle) | study design, in Layers once T-9863 lands | 5: size-medium, theme, symbol, board, board-tap |
| `play/fog-field` | Fog Field (hidden hazards) | study design, in Layers once T-9863 lands | 7: size-large, theme, symbol, board, live-time, button-run, board-tap |
| `play/slide-eight` | Eight (sliding puzzle) | study design, in Layers once T-9863 lands | 7: size-small, size-medium, standby, theme, board, button-run, board-tap |
| `play/echo-pads` | Echo (sequence memory) | study design, in Layers once T-9863 lands | 6: size-medium, theme, board, button-run, board-tap, press-play |
| `play/fence-lines` | Fences (dots and lines, two players) | study design, in Layers once T-9863 lands | 6: size-large, theme, board, button-run, board-tap, online-game |
| `play/word-duel` | Word Duel (daily letters, friends' scores) | study design, in Layers once T-9863 lands | 9: size-medium, size-large, theme, list, board, empty, button-run, board-tap, online-game |
| `play/claim-many` | Claims (up to eight players, timed turns) | study design, in Layers once T-9863 lands | 8: size-large, theme, symbol, list, board, live-time, board-tap, online-game |
| `play/bloom-grid` | Bloom (two-player planting) | study design, in Layers once T-9863 lands | 5: size-medium, theme, board, board-tap, online-game |
| `play/streak-duel` | Streak Duel | study design, in Layers once T-9863 lands | 9: size-small, lock-rectangular, lock-inline, standby, theme, symbol, button-run, set-words, shared |
| `play/friends-board` | This Week (friends' leaderboard) | study design, in Layers once T-9863 lands | 8: size-large, theme, symbol, progress, list, live-time, empty, online-game |
| `play/rank-ring` | Group Rank (Lock Screen) | study design, in Layers once T-9863 lands | 6: lock-circular, lock-rectangular, theme, symbol, gauge, shared |
| `play/shared-list` | Shared list | study design, in Layers once T-9863 lands | 9: size-medium, size-large, theme, symbol, board, live-time, board-tap, set-list, shared |
| `play/thinking-of-you` | Thinking of you | study design, in Layers once T-9863 lands | 8: size-small, standby, theme, symbol, live-time, press-play, set-words, shared |
| `play/pixel-commons` | Today's canvas (public pixel board) | study design, in Layers once T-9863 lands | 8: size-large, theme, board, live-time, button-run, button-rule, board-tap, shared |
| `play/countdown-together` | Together in (a shared countdown) | study design, in Layers once T-9863 lands | 7: size-medium, lock-rectangular, theme, progress, set-list, shared, shared-type |
| `play/chore-board` | House jobs (housemates' chore board) | study design, in Layers once T-9863 lands | 10: size-large, theme, symbol, chart, list, board, board-tap, set-list, shared, shared-type |
| `play/signals` | Signals (a shared board of symbols) | study design, in Layers once T-9863 lands | 8: size-medium, theme, symbol, list, live-time, empty, button-run, shared |
| `play/score-table` | Game night (score keeper) | study design, in Layers once T-9863 lands | 5: size-xl, theme, button-run, button-rule, set-words |
| `time/analog-clock` | Analog clock | study design, in Layers once T-9863 lands | 5: size-small, standby, theme, list, pointer |
| `time/flip-clock-standby` | Flip clock | study design, in Layers once T-9863 lands | 3: size-small, standby, theme |
| `time/word-clock` | Word clock | study design, in Layers once T-9863 lands | 3: size-large, theme, board |
| `time/world-clock-board` | World clock board | study design, in Layers once T-9863 lands | 4: size-large, symbol, board, zones |
| `time/two-zones-inline` | Two zones | study design, in Layers once T-9863 lands | 2: lock-inline, symbol |
| `time/overlap-clocks` | Shared hours | study design, in Layers once T-9863 lands | 6: size-medium, theme, chart, list, zones, set-list |
| `time/countdown-events` | Countdown | study design, in Layers once T-9863 lands | 7: size-small, size-medium, standby, theme, symbol, list, set-list |
| `time/day-progress` | Day, week, month, year | study design, in Layers once T-9863 lands | 4: size-medium, theme, progress, set-words |
| `time/trip-countdown-circular` | Trip countdown | study design, in Layers once T-9863 lands | 2: lock-circular, chart |
| `time/month-calendar` | Month | study design, in Layers once T-9863 lands | 6: size-small, standby, theme, board, set-words, set-list |
| `time/week-planner-xl` | Week planner | study design, in Layers once T-9863 lands | 5: size-xl, theme, list, empty, set-list |
| `time/todo-checklist` | To-do | study design, in Layers once T-9863 lands | 8: size-large, theme, symbol, progress, board, strikethrough, board-tap, set-list |
| `time/todays-three` | Today's three | study design, in Layers once T-9863 lands | 6: size-small, standby, theme, board, board-tap, set-list |
| `time/habit-checkins` | Habits | study design, in Layers once T-9863 lands | 7: size-medium, theme, symbol, list, tap-web, button-run, set-list |
| `time/habit-streak` | Streak | study design, in Layers once T-9863 lands | 5: size-small, standby, symbol, list, button-run |
| `time/habit-heatmap` | Reading log | study design, in Layers once T-9863 lands | 4: size-large, theme, symbol, list |
| `time/focus-timer` | Focus | study design, in Layers once T-9863 lands | 8: size-medium, lock-rectangular, theme, symbol, progress, chart, live-time, button-run |
| `time/time-since` | Time since | study design, in Layers once T-9863 lands | 6: size-medium, theme, symbol, board, live-time, board-tap |
| `time/sky` | Sky | study design, in Layers once T-9863 lands | 7: size-large, theme, symbol, list, fade, live-time, zones |
| `time/moon-phase` | Moon | study design, in Layers once T-9863 lands | 5: size-small, lock-circular, standby, theme, live-time |
| `time/school-timetable` | Timetable | study design, in Layers once T-9863 lands | 6: size-medium, theme, symbol, list, live-time, timed-screens |
| `time/next-event-rect` | Next event | study design, in Layers once T-9863 lands | 2: lock-rectangular, live-time |
| `time/journal-prompt` | Prompt | study design, in Layers once T-9863 lands | 4: size-small, standby, theme, button-run |
| `time/sticky-note` | Sticky note | study design, in Layers once T-9863 lands | 6: size-small, standby, theme, shadow, set-words, set-symbol |
| `time/todo-note` | To-do note | study design, in Layers once T-9863 lands | 10: size-small, standby, theme, symbol, list, fade, shadow, strikethrough, button-run, set-list |
| `tools/tally-counter` | Tally counter | study design, in Layers once T-9863 lands | 7: size-small, lock-circular, standby, theme, symbol, button-rule, set-words |
| `tools/water-tally` | Water tally | study design, in Layers once T-9863 lands | 10: size-small, lock-circular, lock-inline, standby, theme, symbol, gauge, list, button-run, set-words |
| `tools/days-since` | Days since | study design, in Layers once T-9863 lands | 10: size-small, lock-circular, lock-rectangular, lock-inline, standby, theme, symbol, button-run, set-words, set-symbol |
| `tools/unit-table` | Unit conversion table | study design, in Layers once T-9863 lands | 6: size-medium, size-large, lock-inline, theme, list, set-words |
| `tools/decision-picker` | Decision picker | study design, in Layers once T-9863 lands | 9: size-small, size-medium, standby, theme, symbol, list, button-run, set-words, set-list |
| `tools/quote-card` | Quote of the day | study design, in Layers once T-9863 lands | 6: size-medium, size-large, lock-rectangular, theme, symbol, set-words |
| `tools/art-frame` | Art frame (code-drawn print) | study design, in Layers once T-9863 lands | 7: size-small, size-large, standby, theme, list, pointer, set-words |
| `tools/qr-card` | QR code card | study design, in Layers once T-9863 lands | 5: size-small, standby, theme, image, set-words |
| `tools/wifi-card` | Wi-Fi password card | study design, in Layers once T-9863 lands | 5: size-medium, theme, symbol, image, set-words |
| `tools/snippets` | Snippets clipboard | study design, in Layers once T-9863 lands | 8: size-medium, size-large, theme, symbol, list, empty, button-copy, set-list |
| `tools/parked-note` | Where I <span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span> | study design, in Layers once T-9863 lands | 7: size-small, lock-rectangular, standby, theme, live-time, button-run, set-words |
| `tools/shortcut-toggles` | Shortcut toggles | study design, in Layers once T-9863 lands | 5: size-medium, theme, symbol, tap-shortcut, button-rule |
| `tools/shortcuts-launcher` | Shortcuts launcher | study design, in Layers once T-9863 lands | 10: size-small, size-medium, size-large, lock-circular, standby, theme, symbol, list, tap-shortcut, set-list |
| `tools/launcher-mosaic` | Mosaic launcher | study design, in Layers once T-9863 lands | 6: size-medium, size-large, theme, symbol, list, tap-app |
| `tools/launcher-dial` | Dial launcher | study design, in Layers once T-9863 lands | 6: size-large, theme, symbol, list, pointer, tap-app |
| `tools/launcher-lock` | Lock Screen app launcher | study design, in Layers once T-9863 lands | 7: lock-circular, lock-rectangular, theme, symbol, tap-app, set-words, set-symbol |
| `tools/scoreboard` | Board game scoreboard | study design, in Layers once T-9863 lands | 8: size-medium, size-large, theme, symbol, list, button-run, set-words, set-list |
| `tools/packing-list` | Packing checklist | study design, in Layers once T-9863 lands | 9: size-large, theme, symbol, progress, list, empty, button-run, set-words, set-list |
| `tools/bill-split` | Bill split calculator | study design, in Layers once T-9863 lands | 5: size-medium, theme, symbol, button-run, set-words |
| `tools/mute-reminder` | Meeting mute reminder | study design, in Layers once T-9863 lands | 8: size-small, lock-rectangular, standby, theme, symbol, live-time, set-words, set-list |
| `tools/standby-nightstand` | Nightstand buttons (StandBy) | study design, in Layers once T-9863 lands | 7: size-small, standby, theme, symbol, tap-shortcut, set-words, set-symbol |
| `tools/control-toggle` | Control toggle | study design, in Layers once T-9863 lands | 4: control, theme, symbol, button-rule |
| `tools/desk-sign` | Desk sign | study design, in Layers once T-9863 lands | 7: size-small, size-medium, standby, theme, symbol, set-words, set-symbol |
| `tools/widget-ruler` | Widget ruler | study design, in Layers once T-9863 lands | 4: size-large, size-xl, theme, list |

</div>
{% endraw %}

</div>
