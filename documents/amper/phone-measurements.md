---
layout: "default"
title: "The measurements for the company&#x27;s iPhone"
section: "documents"
description: "T-12774, part c. Pernille, 12-24-2026. To run after Build 25 is sent, on the company&#x27;s iPhone SE at its cable. Nobody has to touch the phone: it is the same way of working as T-12610&#x27;s five phone runs of last night."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/phone-measurements.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 68 · Mon Dec 28</span><span><code>pywidget/docs/design/lighter-animations/phone-measurements.md</code></span></div><h1>The measurements for the company's iPhone</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12774, part c. Pernille, 12-24-2026. To run after Build 25 is sent, on the company's iPhone SE at its cable. **Nobody has to touch the phone**: it is the
same way of working as T-12610's five phone runs of last night.

**Where this stands, 12-25 (Idris).** Four runs were made for measurements 0 and 1: the moves are filmed, the memory has no answer (see Results). The coordinator decided that no fifth run
with the probe follows for the memory. That is asked of the real Dice in T-12994: it has to keep drawing on the iPhone, roll after roll. Measurements 2 to 9 stand below as they were planned on 12-24;
none of them has been run and none is ordered.

**The probe's code isn't in the app and isn't on main.** It is kept on the branch `T-12829-probe`, commit cf01c939ce, on the company's Mac. Every file, command and switch of the probe named
below is there and only there. Its Release build for the iPhone was made and run; its last run of the app's tests with the switch off had two red (lists of source files, mended since and not run again), and nobody else has read it.

## What is used

The memory probe does three things: it hands the widget any picture from a list, it taps the widget's button on the Home
Screen, and the widget's process writes down each new high in memory every 2 thousandths of a second. It came from T-12610's test copy; T-12829 made
it a part that can be built again (step 0 says what is where on its branch).

One build carries the pictures of measurements 0 and 1. Other pictures would go in with `tools/memory_trees.py` (packed trees) or `Widget/MemoryLadderMoves.swift`
(moves). Each run gets its list of tries from outside, with no new build.

## Before the first run

0. **The probe is kept on its branch** (task 1), not in the app. `Shared/MemoryLadderProbe.swift` writes the memory and holds the switch that turns a play off, `App/MemoryLadderLoader.swift` gives the test's
   orders, `Widget/MemoryLadderMoves.swift` draws measurement 1, `UITests/MemoryLadderPhoneUITests.swift` is the run and `tools/memory_trees.py` packs a picture for it. All of it is
   compiled only with `PW_EDITOR_BENCH=YES`: `scripts/check_memory_ladder.py` stops an archive, or any other Release build, that has it, and
   `tests/app_sources/test_memory_ladder_flag.py` reads the project's settings.
1. **Check that the phone is free and there.**
   `python3 tools/xc_device.py udid "Company iPhone SE"`, then `python3 tools/xc_device.py check <that UDID> --unlocked`. A 75 means wait and try
   later; don't go on.
2. **Write down** the iOS version, the build, and the commit. A new iOS version means doing measurement 0 again first.
3. **Order of tries.** Each try begins in a new widget process and is preceded by the light picture. Go A, B, A, B, not A, A, B, B, so that a slow drift doesn't
   look like a difference.
4. **How many.** Three tries for each picture. Use the **highest** of the three. If it lies between 27.0 and 28.5, do three more. Fifteen tries of
   one roll differed by up to 0.7, so a difference under 1 between two pictures is "no difference seen".

The run, from the copy that holds the build, as one background command with timeout 7200000:

```
cd '<copy>' && XC_QUIET=3600 XC_DEVICE_LOCK_WAIT=1200 XC_LOCK_WAIT=1200 "$PWD/tools/xc_run.sh" T-NNNN --device \
  --out ../phone-N.log --env TEST_RUNNER_PHONE_CHECK=1 --env TEST_RUNNER_MEMORY_PLAN='<the list>' -- \
  -scheme EditorBench -configuration Release -derivedDataPath build/dd-branch PW_EDITOR_BENCH=YES \
  SWIFT_COMPILATION_MODE=incremental "$(bash pywidget/ios/scripts/gate_session_build.sh --setting)" \
  -resultBundlePath build/phone-N.xcresult -only-testing:PyWidgetUITests/MemoryLadderPhoneUITests test
```

`MEMORY_PLAN` is a list of `name.tries.lane` with commas between, or the name of a list the test holds: `taps` is measurement 0, `moves` is measurement 1 and today's Dice,
`taps,moves` is both. (Dots, because `tools/xc_run.sh` lets no colon through, and no more than 64 characters.) Read the result lines with
`grep "RESULT\|LEFT\|NOT SO\|deleted"` in the newest file in `ops/runs/`; the lines with `FILM` give the square's place on every photo.

A try of a picture took about half a minute last night and a try with a real tap about one (861 to 1,536 seconds for 23 and 49 results, 917 for 15).

**Stop rules.** Phone missing or locked: stop, try later. A run cut off: look for a left-over Medium widget and a "Dice and coin" project, and remove only
those. A signing refusal: stop, it goes to the Investors. One command is cut after two hours, waiting and building included (it happened on
12-24 at 7:33 AM, and the clean-up didn't run), so no run below asks for more than 45 minutes of phone, and the two waits in the command are 20 minutes each at most.
That leaves 35 minutes for the build. If the build isn't ready, make it in a run of its own first.

**<span title="One numbered piece of research into one area of ideas. Each lane has its own file.">Lanes</span>.** "Tap" means a real tap that ran Python in the widget's process. "Plain" means the picture handed to a new process with no Python in it.

## The measurements

### 0. Where Build 25 stands

Real taps on the Gallery's Dice: Roll three times, Flip three times. Then the four-dice size: Roll three times, Flip three times. Then Roll with the play turned off, three
times. 15 tries, about 15 minutes.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 0. Where Build 25 stands, scrolls sideways" style="--tw:640px" markdown="1">

| If | Then |
|---|---|
| All at or under 28.0 | The limit of 7 steps stays. |
| Four dice over 28.0 | The budget has to count the still picture's parts too, not only the steps'. Task 5 does so. |
| Play turned off reads 2 or more under the roll | The steps cost here what they did in the test copy, so moves would save about that much. |
| Play turned off reads within 1 of the roll | Six steps are nearly free in this build. Moves are then for the look, not for the memory, and tasks 6, 7 and 11 come before them. |
| Play turned off reads far from 24.2 | The layers on these pages are the test copy's. Write Build 25's beside them. |

</div>


### 1. Does iOS move a stored picture? (film)

Ten small pictures, each put on the Home Screen and then changed by one tap, filmed. The thing that moves is a plain square with a mark in one corner, so a turn can be seen.
Every picture writes all its modifiers, also where the turn or height is 0.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Does iOS move a stored picture? (film), scrolls sideways" data-n="1" style="--tw:365px" markdown="1">

| Try | What is stored |
|---|---|
| 1a | the square turned by 360 degrees times the count of plays |
| 1b | the same as three turns of 120, one inside the other, each a third later |
| 1c | a hop: a height of -12 points times the count of plays, and outside it one of +12 times the count, which starts later. At rest they cancel out |
| 1d | a flip: both sides are in the picture; the one that was showing goes from full width to none, then the other from none to full |
| 1e | a slide of 40 points |
| 1f | growth from 1 to 1.4 |
| 1g | the face of the square fades to another, during 1a |
| 1h | 1a again, but the square is drawn the way our renderer draws it, inside its general wrapper |
| 1i | 1a, tapped three times quickly |
| 1j | the control: the same turn as six steps of today's `ui.Flipbook`, which played on 12-24 when the same button was tapped twice |

</div>


1a to 1g and 1i are written by hand in the probe's own view, for the app has no such motion yet. 1h goes through our renderer, which can't change a value over time today (read in the code), so the
probe's build gives it one temporary modifier that does. 1j is tapped twice and filmed at the second tap. The probe's picture has a button of its own that only
raises a count and runs no Python, because a motion plays only while the Home Screen is showing. Each move lasts 1.5 seconds here.

The film is a screenshot about every 50 thousandths of a second, as on 12-24, so about 30 for each move. What counts as moving: at least 5 of them between start and end that each show a
different angle, height or width. Film each one three times.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 1. Does iOS move a stored picture? (film), scrolls sideways" style="--tw:582px" markdown="1">

| If | Then |
|---|---|
| 1j doesn't move | The film or the set-up is wrong. Nothing else in this measurement counts; mend it and film again. |
| 1a, 1c, 1g and 1h move | Build moves (tasks 3 and 4) as designed; T-12731 uses them for Dice. |
| 1a stands still but 1b moves | Same, with a turn written as three. |
| 1a moves but 1h doesn't | Our renderer must keep a moving part's identity from picture to picture. Task 3 grows from M to L. |
| 1j moves and none of 1a to 1f does | Moves are out. Drawings 01 and the first fix in 02 go. Task 7, the pictures of what moves, comes first instead. |
| 1i ends in a wrong place | A move must end where the picture says. No release with it before that is mended. |

</div>


### 2. What a move weighs

**Not planned any more** (12-25). In its place T-12994 looks at the real Dice on the iPhone: does it keep drawing, roll after roll? That says whether iOS puts up with it, not how many MiB it takes. The plan was:

This one waits for task 3, for it needs Dice drawn with moves. Real taps, in this order, three times each: Dice at rest; Dice with 1a, 1c and 1g on each die and no steps; the same with four dice; Dice with Build 25's 6 steps.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 2. What a move weighs, scrolls sideways" style="--tw:640px" markdown="1">

| If | Then |
|---|---|
| Moves read within 1 of rest | The saving is as expected. Moves become the default for turn, hop, flip, slide, fade and grow. |
| Moves read 1 or more above rest, and 1 or more under the steps | Still better than steps, but moves have to be counted in the budget. |
| Moves read within 1 of the steps, or over them | No reason to change for memory. Keep them only if the film looks better. |

</div>


### 3. Giving Python's memory back

One switch: after the tap's code and before the picture is stored, ask the allocator to return empty pages, or don't. Dice with 6 steps, real taps, on and off by turns, five each. Also
write down the process's memory just before and just after the call, and how long the call took.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 3. Giving Python&#x27;s memory back, scrolls sideways" style="--tw:640px" markdown="1">

| If | Then |
|---|---|
| The high falls by 1 or more, and the call takes under 50 thousandths of a second | Ship it (task 6). The budget rises by what was read, less 0.5. |
| Falls by less than 1 | Drop it, and say so on the page. |
| Takes longer | Only where the budget is over. |

</div>


### 4. A small picture first

Before the real picture, the process stores a single empty box. Same taps, on and off by turns, five each. **Decides** whether the first store's 6 to 8 MB can be paid before the
steps are. A fall of 1 or more: put it with task 6. Otherwise drop it.

### 5. Endless loops

Plain lane, three times each: loops of 12, 30, 60, 100, 150 and 300 simple steps; loops of 10, 20, 30 and 48 steps of Dice's weight; and Test: Animation's Large.
At the end film 5, 15 and 30 steps a second for 20 seconds each (T-7015 owns the films of loops; this only adds the memory).


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 5. Endless loops, scrolls sideways" style="--tw:582px" markdown="1">

| If | Then |
|---|---|
| The highs lie on one line per part | One budget covers loops and taps. |
| 300 simple steps pass 28.0 | The loop's own limit comes down from 300 to what the line allows, and Test: Animation's Large gets fewer. |
| 15 a second looks as smooth as 30 | 15 becomes the default rate, at half the memory. |

</div>


### 6. People's own pictures

Made-up colour pictures, plain lane, three times each: 1 still; 5 of 742 by 742; 12 of 478; 50 of 234 (all 2.75 million pixels together); 12 of 676 (twice that); 12 of 478 in grey only.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 6. People&#x27;s own pictures, scrolls sideways" style="--tw:640px" markdown="1">

| If | Then |
|---|---|
| All three full sets read about 10.5 above the still | iOS unpacks every picture. The limit of 2.75 million is right, and it must share the one budget. |
| They read much less | Raise the limit to what reads 26.3, and the words "a little soft" come later. |
| 12 of 676 is ended by iOS | Expected if the first row holds. It proves the limit is needed. |
| Grey reads a quarter | Offer grey pictures as a way to have more. |

</div>


### 7. Animations played by `ui.Animation(play=)`

Real taps, three times each: 6, 8 and 14 steps of Dice's weight. T-12721 doesn't wait for this: it starts with `ui.Flipbook`'s number. **Decides** whether that number stays. If it reads
more than 1 higher at 6 than a roll of Dice does, that way of playing gets its own number, or is moved over to the other, in task 5.

### 8. What fits, and what a part and a box cost

- **Where the edge is.** Real taps, three times each: 7 and 8 steps of Dice's weight, empty parts out. Plain lane, twice each: 36, 42 and 48 such steps. These set the two budgets. The highest count
  that stays at or under 28.0 every time is the limit, with no arithmetic between.
- **Prices.** Plain lane, twice each: 28 steps of 1 part, 14 of 2, 7 of 4 (all 28 parts); 7 steps of 4 with 28 boxes; then 14 steps of 2 parts where the second part is a rectangle, a text, a
  symbol, a gradient, a shadow, a picture of 57 points. If the first three differ by 1 or more, a box gets its own price. A kind that costs more than twice a rectangle gets its own weight.
- **Two ideas tried unfairly before.** Real taps, twice each: 8 steps, each flattened by iOS; 8 steps without our masks. If either reads 1 or more under the plain 8, it comes back
  onto the list of ways.

### 9. The tap in PyWidget

Dice with 24 steps and with 30, the tap set to run in PyWidget. PyWidget open in the background, and closed; five each. Read the widget process's high and the time from the tap to the
first changed picture in the film.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 9. The tap in PyWidget, scrolls sideways" style="--tw:640px" markdown="1">

| If | Then |
|---|---|
| 24 steps stay at or under 28.0 | The words "Plays all 24" on drawing 02 are true. Task 11 goes on. |
| 30 steps do too | "About 4 times the room" on drawing 04 is true. If not, the words follow the reading. |
| Closed takes over 4 seconds in more than one of five | Don't offer it. |
| Open takes under 1 second | Say both times in the Builder. |

</div>


## How long, and in what order

The plan of 12-24. Only the first row was done, in four runs; the others aren't ordered.


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: How long, and in what order, scrolls sideways" style="--tw:467px" markdown="1">

| Run | Measurements | Tries | About |
|---|---|---:|---:|
| First | 0 and 1 | 15 + 30 | 45 minutes |
| Second | 3, 4 and 9 | 10 + 10 + 20 | 40 minutes |
| Third | 7 and 8 | 9 + 36 | 35 minutes |
| Fourth | 5 and 6 | 33 + 18 | 30 minutes |
| Fifth, after task 3 | 2 | 12 | 15 minutes |

</div>


(Worked out from last night's times, without the build and without waiting for the phone.) The first run matters most: if only one can be done, do that one.

## Patterns' frame rates

T-13007, Pernille, 12-27. **All fifteen pattern widgets start at 30 pictures a second.** The rule: the highest of 8, 15 and 30 that stays inside the drawing limit and under 28.0 MiB in
every Home Screen size. The drawing limit is 30,000 path pieces in all of a loop's pictures together (`PATTERN_DRAWN_MOST`). All fifteen stay inside it at 30, so the iPhone's memory decides.

The highest the widget's process held while iOS stored the moving pattern, right after Python ran in it, in MiB, each number one reading:


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: Patterns&#x27; frame rates, scrolls sideways" data-n="2 5 7 8" style="--tw:773px" markdown="1">

| Pattern | Before, a second | Pictures at 30 | Pieces at 30 | Large at 15 | Large at 30 | Medium at 30 | Small at 30 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Ridges | 10 | 60 in 2 s | 4,680 | 19.3 | 22.4, 22.2, 22.3 | 22.5 | 22.4 |
| Rose | 8 | 60 in 2 s | 5,820 | 19.5 | 22.9, 22.8, 22.5 | 22.7 | 22.7 |
| Solid | 15 | 60 in 2 s | 3,600 | 19.0 | 21.5, 21.8 | 21.6 | 21.7 |
| Snowflake | 8 | 150 in 5 s | 7,350 | 22.8 | 27.5, 27.4, 27.5 | 27.4 | 27.4 |
| Harmonograph | 8 | 60 in 2 s | 5,460 | 19.4 | 22.7, 22.7 | 22.7 | 22.6 |
| Tiles | 8 | 60 in 2 s | 6,000 | 19.4 | 23.0, 22.8 | 22.9 | 23.0 |
| Gravel | 8 | 60 in 2 s | 7,500 | 19.2 | 22.7, 22.7, 22.7 | 22.5 | 22.6 |
| Lissajous | 15 | 60 in 2 s | 5,820 | 19.5 | 23.0, 22.7 | 22.9 | 22.6 |
| Loops | 15 | 60 in 2 s | 6,360 | 19.5 | 22.7, 22.7, 22.6 | 22.5 | 22.5 |
| Tree | 15 | 60 in 2 s | 7,560 | 19.3 | 22.6, 22.7, 22.6 | 22.4 | 22.7 |
| Sunflower | 8 | 60 in 2 s | 27,000 | 19.0 | 21.5, 21.7, 21.6 | 21.8 | 21.8 |
| Moiré | 8 | 150 in 5 s | 18,000 | 22.6 | 26.8, 27.0, 26.6 | 26.7 | 26.7 |
| Hypercube | 15 | 60 in 2 s | 3,840 | 18.9 | 21.8, 21.8 | 21.8 | 21.8 |
| Orbits | 8 | 150 in 5 s | 8,250 | 22.1 | 25.9, 26.1, 26.2 | 26.3 | 26.0 |
| 3D Model, the cube | 8 | 150 in 5 s | 3,600 | 22.3 | 26.8, 26.8, 26.4 | 27.1 | 26.9 |

</div>


Three tries were planned in Large; for the five with two, the time ran out. No reading was left out, and none came out over the line.

*How it was read.* 12-27, from 11:22 AM to 12:55 PM ET, the company iPhone SE, a Release build of main at ea1eb41fc1 with the probe added (scratch, never merged). Each reading: a new process of the widget, under 6 MiB before
anything of ours; the Dice's Python runs in it; then it hands iOS the pattern's own whole timeline, moving, as the pattern's run makes it (two entries, seven for Ridges and Rose, each with its loop). Then the same process is
asked twice for the highest it ever held, the last time 9 seconds or more after the picture. The controls, two known pictures of 12-26 (12.7 and 14.5), read 12.5 to 12.8 and 14.3 to 14.4 before the patterns, and 12.5 and 14.3 before the Medium's.

*What the readings say.*

- **Twice the pictures costs little.** From 15 to 30 a second the first Large readings rose by 2.5 to 3.6 MiB for a loop of 2 seconds (30 pictures more) and by 3.8 to 4.7 for one of 5 seconds (75 more).
- **The number of pieces hardly shows.** With the same 60 pictures, Sunflower's 27,000 pieces read 21.5 to 21.7 and Solid's 3,600 read 21.5 to 21.8. The number of pictures does: the four with 150 are the four highest.
- **A day of skies costs nothing that shows.** Ridges and Rose store seven loops, one for each sky, and read as the patterns with two.
- **Snowflake has the least room:** its highest is 27.5 here and 27.8 in the later reading below, and iOS ends a widget at 30.

*Weighed again with two mends, 12-28 (T-14054 and T-14149, Idris).* The mends: the loop's mask is 1 pt larger on every side, and the widget's own color is drawn once more under a pattern inside the margins. Large, 30 a
second, read the same way on the same iPhone, 4:53 to 5:20 AM ET, a Release build of 5931fbff56 (the mends as they are on main) with the probe added:


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: Patterns&#x27; frame rates, scrolls sideways" style="--tw:394px" markdown="1">

| Pattern | Before, 12-27 | With the mends, 12-28 |
|---|---:|---:|
| Snowflake | 27.5, 27.4, 27.5 | 27.4, 27.4, 27.8 |
| Moiré | 26.8, 27.0, 26.6 | 26.9, 27.5, 27.1 |
| Sunflower | 21.5, 21.7, 21.6 | 22.2, 21.9, 22.0 |

</div>


In Large all nine are under 28.0, and the three keep 30 a second. Snowflake's highest is 0.2 under that line. On average Snowflake read 0.1 higher than before, Moiré and Sunflower 0.4. The two builds differ in other changes too, so the
mends may not be all of that. The controls, known as 12.7 and 14.5, read 12.6 and 12.5, and 14.3, 14.7 and 14.3; one more was not counted, because its process was not a new one. Small, Medium and the other twelve patterns
were not weighed again: for those the rule rests on the table above, from before the mends. The highest of those are Snowflake in Small and Medium, 27.4, and 3D Model in Medium, 27.1.

*A fault the photos showed, mended since* (T-14054, 8df7d96c85, 12-27). About half of this run's photos of a moving pattern have a thin grey upright line at the left edge of the pattern's area, about 18 pt in: 16 of 30 in Large, 6 of 15 in Medium, 7 of 15 in Small
(counted by a script on the photos' pixels; seven photos looked at). It comes and goes for one and the same pattern: in Large, Orbits has it at 15 a second and not at 30. The morning's earlier run shows it at 8 a second too, so the
higher rate didn't bring it. No design draws such a line. The photos are of the test build, which changes some of the drawing code; whether the app people get draws it too wasn't checked. Where it comes from isn't known; the loop's
own mask (`TimerMaskView.swift`), whose edge lies there, is the first place to look.

*After the mends, 12-27 and 12-28.* The mask was made larger, and the line is gone. Sunflower, Moiré, Snowflake, Solid and Tree, moving at 30 a second in Small, Medium and Large, in light and in dark, 60 photos each on the
same iPhone: no gray line at the left edge and no lighter band round the pattern in any of the 1,800 (counted by a script on the photos' pixels; one whole photo of each pattern, size and look seen by eye). Gravel, which has
no margins, looks as before in Medium. The build is the test build again, not the one people get.

*What these readings do not say.*

- The Python that ran first was the Dice's, not the pattern's. It left the process at 13.9 to 14.3 MiB. A pattern's own run was not weighed.
- How smooth 30 a second looks on this iPhone, and what it takes from the battery. The film is T-7015's.
- A pattern a person changes in Layers (more detail, a 3D model of their own, 10 seconds) is another picture, with another weight. These hold for the numbers the fifteen start with.
- The still picture's run, with a day of turns, was not part of this.
- Patterns, the older widget with seven in one, keeps its own rates: nobody weighed it.
- Measurement 5, the loops of 12 to 300 steps, was not reached. A loop of 300 pictures (30 a second for 10 seconds) is still unread.

An earlier run the same morning (10:02 AM to 11:19 AM) gave no weights. Its test took a process that wrote no last line for one that iOS had ended; the process was still there half a minute later. The test now asks the process
itself, and a missing answer would be written down as not known.

The table's numbers are `WEIGHTS` in `pywidget/tests/widgets/premade_designs/figures.py`, and `test_premade_patterns.py` holds each starting rate to them and to the drawing limit.

## Results

**Run 1**, 12-25, 12:40 AM ET, commit f266c04a54: nothing measured. The iPhone refused to open the test: "the Developer App Certificate is not trusted".

**Run 2**, 1:12 AM, commit fb8ac22211: the same command opened the test, with no tap by anyone on the phone. The refusal had come while the company's network was down (12:39 PM
to 12:44 AM); that this was the cause fits, and isn't shown. No number of this run counts. The known picture, handed over first as the control, met on its first try the process
that had just run the Dice's Python (it began at 22.0 MiB). On its second it met a new one (5.7), stood at 12.3 after 118 ms, and then iOS drew three other
widgets of ours in the same process, which took it to 29.8. They stand on this iPhone's Home Screen from other tests. So the test stopped before any tap or film, as it was built to.
The mend: while the test's order stands the other widgets draw nothing, and they come back at its end; a reading from a used process is printed and not counted, and the try is made again.

**Run 3**, 2:56 to 3:39 AM, commit ca1aa38e37, iOS 27.3: the moves are filmed; measurement 0 is not obtained.

*Measurement 0.* No reading counts. With the other widgets still, nothing took the widget's process away any more, so the known picture and every tap met a process that had
already worked: the known picture read 22.8 to 23.1 MiB there, in nine goes, and not its 13.8. On the second go at the first Flip the tap wasn't saved and the process was
gone, which fits iOS stopping it and isn't proven. After that the Dice most likely ran in the app, as the app does with a widget whose run never came back: each later tap was drawn
by another process, which read 11.5 to 15.4 MiB. The mend: the test's widget process ends itself after the picture that goes before each try, and every line says where Python ran.

*Measurement 1.* Photos about 50 thousandths of a second apart. "On the way" is how many photos in a row differ from each other, from the start and from the end.


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: Results, scrolls sideways" data-n="2" style="--tw:672px" markdown="1">

| Try | Tries | On the way | What the film shows |
|---|---|---|---|
| 1j the control, six steps | 3 | 7, 6, 6 | plays |
| 1a turn | 3 | 28, 29, 30 | turns smoothly |
| 1b three thirds | 2 | 19, 19 | turns, but in 1.0 s and not 1.5: about 240 degrees in the first half second, then 120 |
| 1c hop | 3 | 0, 0, 0 | stands still. Whether its tap was counted was not printed |
| 1d flip | 2 | 29, 28 | one side closes, then the other opens |
| 1e slide | 2 | 27, 28 | goes the 40 points |
| 1f growth | 2 | 9, 9 | grows evenly from 72 to 100 points, in about 29 sizes. The count is low because most steps are under its 1 point |
| 1g fade in a turn | 3 | 26, 27, 28 | turns, and the face fades |
| 1h turn by our renderer | 3 | 29, 28, 29 | turns smoothly |
| 1i three taps | 2 | 30, 29 | not answered: the taps came a second apart, and only the last turn is on the film. It ended upright |

</div>


1b and 1c are the two that put the same modifier on one view more than once. It would fit both if the outer one's timing took over the inner one's; that is not shown. Of the row
"1a, 1c, 1g and 1h move", three do and 1c doesn't, so the row isn't met. Run 4 added `hopbox`: the hop with each half on a view of its own.

*Decided 12-25 by the coordinator:* the hop stood still on the iPhone, so the moves are built without it. The turn, the fade and our renderer's turn did move, and they are what Dice and the
coin need. What the next step takes from this: [dice-by-moves.md](dice-by-moves.html).

*Today's Dice.* Two rolls and two flips were filmed, most likely with Python in the app, so the wait after the tap doesn't stand for the normal way. A roll showed
one tilted picture for about 0.6 s, then the result, the first change 1.65 s after the tap: the limit of 7 frames for a whole picture (`FlipbookFrames`) leaves two for each
die, one tilted and the result. A flip showed four pictures of the coin within 0.6 s; in the second it is seen from its edge, so for about 0.1 s it is nearly gone.

*The films*, in `pywidget/docs/evidence/T-12829/`: `1-dice-roll-today.mp4`, `2-dice-flip-today.mp4`, `3-turn-in-six-steps-today.mp4` (1j) and `4-turn-moved-by-ios.mp4` (1h),
the first try of each. They are the run's photos put one after another, each for as long as it stood, with the time after the tap under it; about 19 photos a second is all
this way of filming gives. On 1h every photo during the 1.5 s shows another angle, so iOS drew at least that many; whether it draws 30 or 60 can't be read from them. On 1j each
picture stands for about 0.25 s, and twice one photo shows two of them at once.

**Run 4**, 6:36 to 6:56 AM, commit 7a779eb60f, iOS 27.3: what run 3 left open about the moves is answered; measurement 0 is again not obtained.

*Measurement 0.* No reading counts. One process (11225) drew the known picture in nine goes, 21.0 to 21.3 MiB and not its 13.8, and then three rolls. The test then left the other taps,
as it was built to.

*Why the process never ended, and what a run that counts would need.* The process was to end itself between one and two seconds after the picture before each try. That window is the likely
fault: iOS seems to put the process to sleep within the first second, once the picture is stored, and when it wakes for the next picture the two seconds are over, so the process stays. What fits
this: its last line came 16 to 45 thousandths of a second after each picture, and its number never changed. It isn't proven, for nothing wrote down when it slept. A run that counts would need three
things: the process ends itself soon after the picture is stored and well before the first second; it writes short marks until then, so the log shows how long it was awake; and before any tap
the known picture meets a new process and reads within 1 of its 13.8, three times, or the run stops there. None of this is built, and no such run is planned.

One thing was seen that a count can't be made of: this time Python ran in the widget for all three rolls. In that used process they began at 21.7 to 22.2 MiB and went to 24.3, 24.3 and 25.3,
and the highest the process had ever been was 25.4. So with two dice nothing that was read there passed 28.0; four dice, the flip and the play turned off weren't read.
What this leaves: none of measurement 0's rows is met, so "do the steps cost memory in this build" has no answer.

*Measurement 1.* The test now also prints how often the tap was counted.


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: Results, scrolls sideways" data-n="2" style="--tw:793px" markdown="1">

| Try | Tries | On the way | What the film shows |
|---|---|---|---|
| 1j the control | 1 | 5 | plays |
| 1c hop | 1 | 0 | stands still, and its tap was counted |
| `hopbox`, each half of the hop on a view of its own | 3 | 0, 0, 0 | stands still, and its tap was counted each time |
| 1i three quick taps | 3 | 12, 12, 12 | two of the three taps were counted, each time. What is on the film runs through without a stop, over in 0.7 to 0.8 s, and ends upright |
| 1b three thirds | 1 | 19 | as in run 3 |
| 1d flip | 1 | 27 | as in run 3 |
| 1e slide | 1 | 28 | as in run 3 |
| 1f growth | 1 | 9 | as in run 3 |

</div>


So a hop whose two halves cancel out at rest doesn't move on this iPhone in either of the two ways tried; that iOS moves only what differs between the two pictures would fit, and isn't shown.
1i's row, "ends in a wrong place", isn't met.

*The three quick taps, closer.* The angles read from the photos add up to 720 degrees in each try, if the square never went a whole turn between two photos; that is one turn for each tap that was
counted. The beginning isn't on the photos: on the first one, 1.15 to 1.29 s after the test asked for the touches, the square already stands at 50 to 67 degrees. From there it goes
the rest of the two turns, about 660 degrees, in 0.7 to 0.8 s, slower and slower towards the end. One tap alone turns evenly, 360 degrees in 1.5 s. So after quick taps iOS didn't keep
the pace written in the picture. How long the whole movement took, and why it ran this way, isn't shown.

- *Which tap was lost: the test can't tell.* It prints the count at the end, not a line for each tap, and no picture with a count of one is on the photos.
- *The gaps between the taps weren't written down.* The three touches went out together and took 0.43 to 0.46 s in all, with the time the test needs around them.
- *Whose fault: the test can't tell.* iOS may have dropped a touch or a button press. The probe's own button may have, too: it reads the count from a file, adds one and writes it back, with nothing to
  keep two presses apart, so two at once leave one count.
- *Whether today's Dice loses one: not tried.* Its films have one tap each. It runs other code for a tap than the probe's button, so this result can't be carried over to it.

T-12994 tests this on Dice itself: the same three touches, with a time written for each press.

*A fifth film*, beside the four: `5-three-quick-taps.mp4`, the first try. Its first photo after the touches came at 1.15 s.

*Today's Dice, with Python in the widget.* Three rolls and three flips. A roll: one tilted picture for 0.62 s in each, then the result, the first change 1.29, 1.30 and 1.30 s after
the test asked for the tap. A flip: six or seven changes within 0.62 to 0.67 s, the first after 1.30 to 1.34 s. The test's own tap takes some of that time (the touch itself goes out about 0.3 s after it is asked for).

**What one phone can't say.** A newer iPhone has three pixels to a point, not two, so measurement 6 may read otherwise there. Always On needs an iPhone that has it. Both stay open.
{% endraw %}

</div>
