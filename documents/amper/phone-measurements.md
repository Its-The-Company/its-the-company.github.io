---
layout: "default"
title: "The measurements for the company&#x27;s iPhone"
section: "documents"
description: "T-12774, part c. Pernille, 12-24-2026. To run after Build 25 is sent, on the company&#x27;s iPhone SE at its cable. Nobody has to touch the phone: it is the same way of working as T-12610&#x27;s five phone runs of last night\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/phone-measurements.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/lighter-animations/phone-measurements.md</code></span></div><h1>The measurements for the company's iPhone</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12774, part c. Pernille, 12-24-2026. To run after Build 25 is sent, on the company's iPhone SE at its cable. **Nobody has to touch the phone**: it is the
same way of working as T-12610's five phone runs of last night. None of these has been run.

## What is used

T-12610's temporary probe, which was never merged, does three things: it hands the widget any picture from a list, it taps the widget's button on the Home
Screen, and the widget's process writes down each new high in memory every 2 thousandths of a second. It lives only in the scratch folder
`T-12570-idris/next/`. **Step 0 keeps it before anything else, or the numbers can't be made again.**

One build carries all the pictures below. After that each run gets its list of tries from outside, with no new build.

## Before the first run

0. **Keep the probe.** Put its files into the repository: `T12610LadderPhoneUITests.swift`, `T12610LoaderView.swift`, `T12610MemoryProbe.swift` and
   `ladder/gen_trees.py`; the switch that turns a play off, which is in the scratch copies of `TreeFlipbook.swift` and `TapFlipbook.swift`; and the two places that call them, in
   `App/PyWidgetApp.swift` and `Widget/PyWidget.swift`. All of it is compiled only with `PW_EDITOR_BENCH=YES`, so that no build we send can hold them. A test reads the
   release build's settings and fails if they are in it. (Task 1.)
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
  -resultBundlePath build/phone-N.xcresult -only-testing:PyWidgetUITests/<the class> test
```

`MEMORY_PLAN` is the new name for T-12610's `T12610_PLAN`; task 1 widens it to take pictures as well as taps, as `name:tries:lane`. Read the result
lines with `grep "RESULT\|LEFT\|deleted"` in the newest file in `ops/runs/`.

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

## Results so far

Filmed on the company iPhone SE with iOS 27.3, 12-25, 2:56 to 3:39 AM ET, from T-12829's test copy, which isn't on main yet. This part holds the films only. Measurement 0, the
memory, gave no reading that counts, so nothing here says yet whether a play that iOS moves saves memory.

*Measurement 1.* Photos about 50 thousandths of a second apart. "On the way" is how many photos in a row differ from each other, from the start and from the end.


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: Results so far, scrolls sideways" data-n="2" style="--tw:672px" markdown="1">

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


Of the row "1a, 1c, 1g and 1h move", three do and 1c doesn't, so that row isn't met. Why the hop stood still isn't known.

*Today's Dice.* Two rolls and two flips were filmed. A roll showed one tilted picture for about 0.6 s, then the result: the limit of 7 frames for a whole picture
(`FlipbookFrames`) leaves two for each die, one tilted and the result. A flip showed four pictures of the coin within 0.6 s; in the second it is seen from its edge, so for about
0.1 s it is nearly gone. The first change in a roll came 1.65 s after the tap. Python most likely ran in the app for these taps and not in the widget, as it does normally, so that
wait doesn't stand for the normal one.

*The films*, in `pywidget/docs/evidence/T-12829/`: `1-dice-roll-today.mp4`, `2-dice-flip-today.mp4`, `3-turn-in-six-steps-today.mp4` (1j) and `4-turn-moved-by-ios.mp4` (1h),
the first try of each. They are the photos put one after another, each for as long as it stood, with the time after the tap under it; about 19 photos a second is all this way of
filming gives. On 1h every photo during the 1.5 s shows another angle, so iOS drew at least that many; whether it draws 30 or 60 can't be read from them. On 1j each picture stands
for about 0.25 s, and twice one photo shows two of them at once.

**What one phone can't say.** A newer iPhone has three pixels to a point, not two, so measurement 6 may read otherwise there. Always On needs an iPhone that has it. Both stay open.
{% endraw %}

</div>
