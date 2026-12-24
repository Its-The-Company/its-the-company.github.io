---
layout: "default"
title: "Every way to use less memory"
section: "documents"
description: "T-12774, part b. Pernille, 12-24-2026. MB as in where-the-memory-goes.md. Each saving is marked read (on the company&#x27;s iPhone), worked out (arithmetic on readings) or guess. A guess has a numbered measurement in\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/ways-to-use-less.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/lighter-animations/ways-to-use-less.md</code></span></div><h1>Every way to use less memory</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12774, part b. Pernille, 12-24-2026. MB as in [`where-the-memory-goes.md`](where-the-memory-goes.html). Each saving is marked **read** (on the
company's iPhone), **worked out** (arithmetic on readings) or **guess**. A guess has a numbered measurement in
[`phone-measurements.md`](phone-measurements.html) that settles it.

What fits today under our line of 28.0 (read): after a tap that ran Python, 6 steps did and 8 didn't. Without Python in the process, 30 steps did (22.9) and 57
didn't. The savings a step or a part below are from `fit.py`, and hold only up to about 30 steps.

## In one table


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: In one table, scrolls sideways" data-n="1" style="--tw:1958px" markdown="1">

| | Way | Saves | How sure | Cost in looks | Suits | Verdict |
|---|---|---|---|---|---|---|
| 1 | Let iOS move the thing itself | nearly all of the animation's own memory: 2.1 to 2.7 on Dice in the test copy; not known on the branch that ships | guess | none, or better: it moves at the screen's own rate | turn, hop, slide, grow, fade, a number that rolls | **do first** |
| 2 | Leave empty parts out | about 0.07 a part; build 24's Dice had 129 | worked out | none | everything | done (T-12610); extend to every kind |
| 3 | Store each different step once | about 0.26 a step; Dice went from 57 to 31 | worked out | none | several animations in one widget, rests, repeats | done (T-12610); extend |
| 4 | Fewer steps, and fewer boxes for them | about 0.26 a step; 8 steps to 6 took off about 2 after a tap (one reading of 8) | read | choppier below about 10 a second | step animations that iOS can't move | done by itself, at 7 a picture; must be said in the Builder |
| 5 | Lighter steps | 1.5 (symbols), 1.6 (ground behind), 3.2 (no symbols at all) over 30 steps | read, one each | none if the drawn shape matches | dice, cards, clocks: anything with symbols | do: draw the still part once, move only what moves |
| 6 | Smaller pictures | 4 bytes a pixel: half the width and height is a quarter | worked out | softer | people's own photos and videos | do: crop to what moves, then say the sharpness |
| 7 | One picture moved over a still one | from up to 50 pictures to 2 | worked out | the thing keeps one pose | a cut-out photo that slides, spins or bobs | do, with way 1 |
| 8 | A step as one small ready-made picture | about 0.07 for every part it replaces, less 4 bytes a pixel | worked out | fixed colours: it can't take the Home Screen's tint | steps of 4 parts or more, under about 90 by 90 points | later, if way 1 fails |
| 9 | Give Python's memory back before storing | up to 9 | guess | none | every widget with a tap | measure; cheap to try |
| 10 | Run the tap in PyWidget, not in the widget | about 9 | read for the memory, on the old way of running taps | the tap answers later: 2 to 4 seconds when PyWidget is closed (Simulator) | long step animations | a person's choice, never by itself for an animation |
| 11 | Make the next pictures ahead of time | about 9, and a faster tap | guess | none | one button, a result that doesn't depend on the moment | later |
| 12 | Store a small picture first | up to 1 to 3 | guess | none | first tap after a rest | measure with 9 |
| 13 | Fewer steps a second in a loop | at least 0.044 a simple step (worked out): 150 steps to 60 is 4 or more | worked out | 30 a second looked "very smooth" to an Investor, 5 "very choppy" | endless loops | do by itself, and say it |
| 14 | Let iOS's own clock move it | all steps | guess | only a bar, a ring or a running time | countdowns, progress | exists; suggest it in the Builder |

</div>


## 1. Let iOS move the thing itself

**What it is.** iOS animates between the picture that was showing and the new one. Apple's own page for widgets says they "support all
built-in SwiftUI transitions and animations", gives an example with a delay, and <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> it at two seconds. Our flipbook uses half of this: every
one of its steps is a new view that fades in after a delay. A move uses the other half, a value that changes on a view that stays. We have not seen that
half work in a stored widget, and the flipbook's success doesn't prove it.

**What changes.** A step animation of a turning die stores the die six times in six poses. A move stores it once, with "turn once, in 0.6
seconds". There are no in-between pictures to store, so nothing to thin.

How each of the Builder's motions would be written:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. Let iOS move the thing itself, scrolls sideways" style="--tw:753px" markdown="1">

| Motion | Today | As a move |
|---|---|---|
| Tumble | a pose written into each step | one view whose turn grows by a full turn with every play; the face fades to the result half way |
| Hop | a height written into each step | two heights on one view that cancel out: up 12 points for every play so far, and down 12 for every play so far, the second one delayed |
| Flip | a squeezed width in each step | both sides are in the picture. The side that was showing squeezes to nothing, then the other opens, delayed. The next play swaps them |
| Slide, fade, grow | steps, or a piece's own Motion setting | the piece's own Motion setting, which exists |

</div>


Two rules follow. iOS compares the picture before with the picture after, so **a motion that ends where it began must still change a number**: that is why a turn and a hop count
the plays. And the view must carry the same modifiers in both pictures, **also when the turn or height is 0**; Dice leaves them out at 0 today (`die` in `dice.py`), which makes it a
new view to iOS. A flip also has to save the side that was showing.

**It may also mend the first tap** (guess). The films of 12-24 show the first Roll only fading in. The boxes were in the blank picture, but with nothing in them, and the iPhone
plays nothing in a box that was empty. A die that is drawn blank before the first tap is there to move.

**What we don't know**, and why this is a guess until measurements 1 and 2 are read:

- Whether a stored widget turns a view all the way round, or takes the shortest way, which for a full turn is not at all. If so,
  three moves of 120 degrees, one after another, are the way round it.
- Whether iOS knows the view as the same one from one picture to the next. Our renderer wraps every part in a general wrapper
  (`AnyView`), and a part that changes kind counts as new. That would give a fade, not a move.
- Whether two moves on one view keep their own delays in a stored widget.

**What it can't do.** Moves have one thing in one look. A walking figure, a flame, a video, a face that shows five other faces on the way:
those need steps. Dice loses the quick run of other numbers while it turns, unless a few steps stay for that.

## 2, 3 and 4. Fewer things stored

These are T-12610's mends, on its branch and not on main at 9:50 AM ET. They took a roll from 57 steps and 261 parts to 6 and 12 (by count; the phone read it with 24 parts, before the last mend).
They hold for every design that uses `ui.Flipbook`, not just for Dice. They don't yet cover `ui.Animation(play=)` (T-12721) or endless
loops.

Way 4 has reached its floor: at 6 steps in 0.6 seconds there is little left to take. The limits today are three separate numbers (steps,
parts in a step, boxes). We suggest **one budget** for the whole picture, in which a drawn part and a box each have a price, and which
depends on what is in the process. After a tap's Python it starts where T-12610 is, 28 parts and 30 boxes, because 24 to 28 parts read 26.2 to 27.5. Without Python it starts at
the 30 steps and 108 parts that read 22.9. It rises only as far as measurement 8 reads: adding up the prices has already been wrong by 2 to 5 MB for heavier pictures.

## 5. Lighter steps

Read over 30 steps, one reading each: without symbols 19.7, without the ground behind the dice 21.3, circles for symbols 21.4, all of it
22.9. So the ground behind a moving thing should be stored once, under the animation, and small symbols such as dots should be drawn as
shapes. The Builder can do the first by itself: any layer that is the same in every step moves out of the steps and stays behind or in front.

## 6 and 7. People's own pictures

The app gives a loop at most 2.75 million pixels for all its pictures together and shrinks them without saying so. On an iPhone with
three pixels to a point:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 6 and 7. People&#x27;s own pictures, scrolls sideways" data-n="1 3" style="--tw:366px" markdown="1">

| Pictures in the loop | Largest square each can keep | In points on the screen |
|---:|---:|---:|
| 5 | 742 pixels | 247 |
| 12 | 478 | 159 |
| 20 | 370 | 123 |
| 50 | 234 | 78 |

</div>


(Worked out.) A Small widget is about 158 points, so past 12 pictures a full-size loop is soft. What helps, in order: crop to what
changes and keep the rest as one still picture; fewer pictures; a cut-out moved by iOS (way 1). Whether iOS holds all the pictures
unpacked while it stores them is measurement 6. If it doesn't, the 2.75 million could rise, and this whole row gets better for free.

## 8. A step as one small picture

A step of 4 drawn parts costs about 0.3 MB. A picture costs 4 bytes a pixel, so it is cheaper only while it is smaller than about 90 by
90 points at three pixels a point. A 57-point die would cost 0.11. Against it: the picture can't take the Home Screen's tint or a theme's colour,
and making it needs memory of its own. T-12610 tried asking iOS to flatten a step while storing ("group", "canvas"): both were ended by iOS at
29.3 to 29.8. But it tried them only on the full 57 steps, where nothing would have fitted, so measurement 8 tries both again on 8 steps.

## 9 and 12. Python's memory

After the tap's code has run, about 9 MB stays: Python itself, the modules, and memory it freed but the system still counts. Python can't be
unloaded, but freed memory can be handed back. Our runner already runs Python's collector after every tap (read in the code,
`runner.py`), but nothing asks the system's allocator to return the empty pages (`malloc_zone_pressure_relief`; only a test tool of ours
does). That is one line at one place, before the picture is stored. It could give anything from nothing to several MB.
Measurement 3 says which.

Ending the process on purpose after the tap, so that a new one stores the picture, would give all 9 back. We advise against it: to iOS it
looks like a crash, and Apple doesn't say how it treats a widget that does so.

## 10. Run the tap in PyWidget

From iOS 27 we choose which process runs a button's code. Taps moved into the widget's own process because starting PyWidget took too long,
which an Investor noticed. For a widget with a long step animation the choice could go the other way. With no Python in it, the widget stored 30
steps at 22.9, where it now has room for 6 or 7. It should be offered with the wait said in the same line, and not switched on by the app because an animation is heavy. (Read in the code,
`WidgetPython.swift`: a function whose own code ran out of memory or time in the widget already moves to PyWidget for good, until its code changes. That rule looks at the code, not at the
picture, and stays.) Apple also offers a third kind of process, for a
button's code alone; we have never built one, and it would need its own copy of Python in the app's download.

## 11. Pictures made ahead

When PyWidget draws a widget, it could also run the button's function a few times and keep the next results. A tap would then only turn to
the next stored picture: no Python, no wait. It suits one button whose result doesn't depend on the moment: a card, a word of the day, a
die. It doesn't suit two buttons, a typed value, or anything that reads the web. It also decides the result before the tap, which people should
be told. It is a large change to how data is saved, so it comes after 1 and 9.

## 13 and 14. Endless loops

A loop shows its steps with timers, one for each step, and all steps are stored. iOS offers no endless move of a view, so way 1 does not
help here. What does:

- Store at most what fits. We know only that 356 simple steps are too many (29.7 and 29.8, or ended) and that 30 steps of Dice's weight fit. Measurement 5 reads the points between.
- Lower the rate before the length: 5 seconds at 12 a second is 60 steps, against 150 at 30.
- For a progress bar, a ring or a running clock, iOS moves it with no steps at all.

## Looked at and left out


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Looked at and left out, scrolls sideways" style="--tw:638px" markdown="1">

| Idea | Why not |
|---|---|
| Apple's clock-hand turning effect | private: App Review rejects it (2.5.1) |
| `TimelineView`, phase and keyframe animators | don't run in a stored widget (Apple's documents; not tried by us) |
| Several timeline entries a second | iOS doesn't promise to show them on time |
| Steps as letters of our own font | one colour, and a font for each design has to be made and signed into the app |
| Taking our masks out | tried by T-12610 on 57 steps only: still ended by iOS, at 28.3 to 29.7. Measurement 8 tries it on 8 steps before we drop it for good |
| One long strip of steps shifted sideways | the strip is as many points as the steps together, and stepping it needs one delayed jump a step; way 8 without its simplicity |
| A line at 29 instead of 28 | iOS has ended a widget whose last reading was 29.1, and tries of one drawing differ by up to 0.7 |

</div>
{% endraw %}

</div>
