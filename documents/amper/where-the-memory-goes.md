---
layout: "default"
title: "Where an animated widget&#x27;s memory goes"
section: "documents"
description: "T-12774, part a. Pernille, 12-24-2026. Every number here is in MB of 1,048,576 bytes, the unit iOS&#x27;s own 30 MB limit uses. &quot;Read&quot; means the widget&#x27;s own process wrote it down on the company&#x27;s iPhone SE with iOS 27.3\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/where-the-memory-goes.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/lighter-animations/where-the-memory-goes.md</code></span></div><h1>Where an animated widget's memory goes</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12774, part a. Pernille, 12-24-2026. Every number here is in MB of 1,048,576 bytes, the unit iOS's own 30 MB limit
uses. "Read" means the widget's own process wrote it down on the company's iPhone SE with iOS 27.3. "Worked out" means arithmetic on
such readings; `fit.py` beside this page does it. "Read in the code" means nobody ran it.

## When the limit bites

iOS doesn't stop a widget for playing an animation. It stops it while it **stores the picture**: our process hands iOS every
frame at once, hidden or not, and iOS saves them all before it shows any. The highest moment is a few tenths of a
second long. After that iOS plays the stored picture with our process idle or gone.

So three things don't change the peak: how long the animation is, how fast it plays, and whether anyone looks. What counts is
**how many views are in the picture**, and what the process already held.

When the process goes over, iOS ends it ("exceeded mem limit: ActiveHard 30 MB (fatal)") and asks a new one, which begins without
Python in it. If that one also goes over, the tap seems to do nothing.

## The four layers of a tap on Dice

Read 12-24 between 1:00 and 3:30 AM ET, in new widget processes, with **T-12610's test copy**: Build 24 with a switch in it, not the branch that will ship.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The four layers of a tap on Dice, scrolls sideways" style="--tw:842px" markdown="1">

| What is in memory | MB | Total | Source |
|---|---:|---:|---|
| The widget's process, before anything | 5.2 to 5.4 | 5 | read, start of a process that ran no Python |
| Python, once the tap's code has run, and what it leaves | about 11 | 16 | read, 16.0 to 16.4 when the storing begins. A later picture in the same process begins higher still |
| Storing the still picture (82 views, nothing moving) | about 8 | 24.2, 24.3 | read, two rolls with the play turned off |
| The 6 steps of the roll | about 2.4 | 26.3 to 26.9 | read, seven rolls with 6 steps |
| **Our line** | | **28.0** | company rule |
| **iOS ends the process** | | **30** | read |

</div>


**The branch that will ship adds up differently, and we can't yet say how.** Its totals are the same, 26.2 to 26.9 in eight rolls with 6 steps. But its processes began at 18.0 to 18.4, and
such a roll rose only 8.0 to 8.9, which is about what the still picture alone rose in the test copy. Nobody has read the still picture alone there. So the 2.4 for the steps,
and with it what moves would save, is known for the test copy only. Measurement 0 reads it for Build 25.

The third row is the surprise. With no Python the same still picture costs 13.8 and 13.9, a rise of 8.1. A later store in the same
process rises less, 2.6 to 5.0, but it begins at 21.4 to 22.3, because the first store keeps 6 to 8.

**So in that copy 24 of our 28 MB are gone before anything moves.** The animation has about 3.8.

## What one step costs

Pictures of Dice, each stored once by a new process that ran no Python, with one thing changed at a time (12-24, 2:50 to
3:20 AM ET). A "part" is one view inside a step: a shape, a symbol, a group. Steps and parts were counted from the pictures.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What one step costs, scrolls sideways" data-n="2 3" style="--tw:647px" markdown="1">

| Picture | Steps | Parts in them | Read | Above still |
|---|---:|---:|---:|---:|
| Nothing moves | 0 | 0 | 13.8, 13.9 | 0 |
| Every third step | 14 | 44 | 17.6 | 3.8 |
| Every second step | 18 | 60 | 18.8 | 5.0 |
| Every third step, empty parts in | 20 | 87 | 19.1 | 5.3 |
| One die's animation alone, empty parts in | 14 | 94 | 19.4 | 5.6 |
| No symbols in the steps | 30 | 82 | 19.7 | 5.9 |
| No ground behind the dice | 30 | 82 | 21.3 | 7.5 |
| Drawn circles for symbols | 30 | 108 | 21.4 | 7.6 |
| Two animations, every second step | 28 | 103 | 21.7 | 7.9 |
| All of it, empty parts left out | 30 | 108 | 22.9 | 9.1 |
| Empty steps, nothing drawn in them | 43 | 129 | 20.1 | 6.3 |
| Every step and the coin's empty ones, empty parts left out | 57 | 135 | ended by iOS | over 16 |

</div>


Up to 30 drawn steps the best straight line gives **about 0.26 MB a step, or 0.07 MB a part** (worked out from the nine pictures with drawn steps, which it
misses by up to 1.1).

**Beyond that the line is wrong, and always too low.** It says 26.2 for the 57 steps iOS refused. It says 24.7 for four dice with 40 steps, which iOS refused too. After a tap's Python it says
26.5 for 8 steps, which read 28.8 and 29.8. So these prices say what is worth making lighter; they don't say what fits. **What fits has to be read**:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What one step costs, scrolls sideways" style="--tw:632px" markdown="1">

| | Fitted under 28.0 | Didn't |
|---|---|---|
| After the tap's Python | 6 steps, 24 to 28 parts | 8 steps: 28.8, 29.8 |
| Without Python | 30 steps, 108 parts: 22.9 | 57 steps, 135 parts: ended by iOS |

</div>


T-12610's limit of 7 lies between two readings; 7 itself has not been read.

- Each step also needs a box and a mask that hide it until its turn. Those are ours, not the drawing's, and they cost when empty too: the same roll of 6
  steps read 28.1 with 57 boxes and 26.3 to 26.9 with 32. A budget has to count boxes as well as parts.
- A part that draws nothing still costs: 129 of the 261 parts in the Dice that shipped were empty.
- A symbol costs more than a drawn circle, by about 1.5 MB over this picture's symbols (22.9 against 21.4, one reading each).

**How much two tries differ.** Rolls with the same 6 steps and few boxes read 26.2 to 26.9 in fifteen taps, 0.7 apart. (The first draft said 1.9, and took
the 28.1 with 57 boxes for the same drawing. It isn't.)

## Dice from one build to the next


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Dice from one build to the next, scrolls sideways" style="--tw:1167px" markdown="1">

| | Steps stored for a roll | Parts in them | Read after a real tap | Result |
|---|---:|---:|---:|---|
| Build 24's Dice | 57 | 261 | 29.6, 29.7 | ended by iOS, tap did nothing |
| Repeated steps joined, empty parts still in | 31 | 195 | 29.4 | ended by iOS |
| 8 steps, with 32 boxes and with 57 | 8 | | 28.8, 29.8 | shown, over our line |
| 6 steps, with 57 boxes | 6 | | 28.1 | shown, over our line |
| 6 steps with 32 boxes, and T-12610's branch with 24, empty parts still in | 6 | 24 to 28 | 26.2 to 26.9 in fifteen taps; a flip 26.5 to 27.5 in six | shown |
| Four dice at once, empty parts still in | 0 to 6 | up to 28 | 28.1, 28.4, 28.8 | shown, over our line |

</div>


The last mend (89839c7180) leaves the empty parts out, which takes a roll's 24 parts to 12. In the four-dice picture 46 of the 108 views round the
dice were empty dots. Nobody has read any Dice on the phone since that mend. One of the four-dice taps played no steps at all, only results, and still
read over 28: so with four dice the still picture is the weight, not the motion.

## The other kinds of animation


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: The other kinds of animation, scrolls sideways" style="--tw:960px" markdown="1">

| Kind | What we have | What we lack |
|---|---|---|
| Endless loop (`ui.Animation`, Patterns) | Test: Animation's Large, 356 simple steps, stored at 29.7 and 29.8 four times and was ended at 29.1 and 29.5 twice, without Python. That is at least 0.044 a step (worked out from readings at the limit itself, so perhaps more) | A reading for each frame count and size. On the Simulator, which has no limit, 20 to 300 frames read 18.5 to 23.1 |
| Own pictures in a loop | A rule, not a reading: at most 50 pictures and 2.75 million pixels, which is 10.5 MB unpacked | Whether iOS unpacks all of them while it stores |
| `ui.Animation(play=)` | Nothing. Same way of storing, so probably the same cost a step | T-12721 |
| iOS's own change animation (rolling number, fade, slide) | One picture, no steps. By the way it works it should cost what a still picture does | A reading |
| Pages in the app | No limit: one step is drawn at a time | Nothing |

</div>


The Large test widget is the widest warning here: it is **over our line, and iOS has ended it**, with no Python in the process. The
rate shipped by default there is 30 steps a second, in several loops at once.

## Two costs that aren't the animation's

1. **Python's 9 to 11 MB.** The still picture read 13.8 and 13.9 in a process without Python and 24.2 and 24.3 after the tap's, 10.4 more. When iOS ends a process after a tap, the next one starts
   without Python but reads the saved data, and its storing began at 7: that leaves 9. Nothing else we know of is as large.
2. **The first store's 6 to 8 MB.** We see it and can't yet explain it: SwiftUI's drawing code and fonts loading is a guess.

## What these numbers can't say

- One iPhone, one iOS version. An iPhone 15 read 4.8 to 7.0 for the empty process (ADR-007), close to this.
- Most pictures were read once, and two tries of one drawing differ by up to 0.7. A single reading can't tell 27.7 from 28.3.
- Every drawing here is Dice or our test widget. A step with a photo, a blur or a long text may weigh something else.
{% endraw %}

</div>
