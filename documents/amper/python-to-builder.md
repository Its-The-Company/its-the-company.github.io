---
layout: "default"
title: "Converting a Python widget into a Builder widget"
section: "documents"
description: "Not any script as an exact copy that is all editable layers. Yes, for many simple widgets, as an editable copy with the script kept beside it; and any script should open with nothing lost, if the Builder gains a layer\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/research/' | relative_url }}">← Research</a><a href="{{ '/documents/amper/python-to-builder.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 61 · Mon Dec 21</span><span><code>pywidget/docs/research/python-to-builder.md</code></span></div><h1>Converting a Python widget into a Builder widget</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-21, T-10720. Investor ask: an Investor, #503 c7887740724 (8:41 AM ET 12-20): can a Python widget script become a Builder widget "as a direct 1-to-1 copy, analogous to a file type transfer", what would it take, and can it be done without losing any functionality or slowing down vibecoding a widget. A study: no app code changed. Read and run on main at `43476bc7c7`.

## The answer

**Not any script as an exact copy that is all editable layers. Yes, for many simple widgets, as an editable copy with the script kept beside it; and any script should open with nothing lost, if the Builder gains a layer that holds code.** A script is a program and a design is a drawing with named values, so there will always be scripts whose drawing has no fixed list of layers. What can be promised is narrower: the copy looks and works the same, whatever has a layer is a layer, and the rest stays the person's Python, visible as such.

I recommend **part of it**: three steps that are worth doing on their own (a layer that is your code, lighter designs, the missing rows), then a decision on the converter with those in hand.



## How it was measured

Three scripts beside this file. All run on the Mac, none is in the app.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How it was measured, scrolls sideways" style="--tw:557px" markdown="1">

| script | what it does | time |
|---|---|---|
| `reader.py` | Reads 41 scripts with Python's `ast` and **runs none of them**: 23 premades, 15 Gallery widgets, 3 recipes. Counts every view and modifier, where it is written (always, by size, by data, in a loop) and whether the Builder's compiler writes it. | 2 s |
| `copy_trees.py` | A trial converter. Runs the 38 premades and Gallery widgets on the test suite's sample data, copies each finished drawing into one design holding every size, compiles it with the Builder's own compiler, draws it, and compares the two drawings. | under 20 s |
| `by_hand.py` | Three real premades as designs, compared the same way; the size of each design already on main; the cost of one redraw. | under a minute |

</div>


"The same" means the same view tree after giving one spelling to things that draw alike (a capsule behind a piece and a very round corner, for example). It is a comparison of what the renderer is told to draw, on the Mac. **Nothing here was seen on a Simulator or an iPhone.** The recipes were read but not run. `python3 -I pywidget/tests/widgets/test_premade_builder.py`, which holds the designs already on main to their premades, passed on this copy (214 tests, 3 skipped).

## What the scripts use

The language has 38 ways to make a view and 48 modifiers. The Builder's compiler writes 31 and 38 of them.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What the scripts use, scrolls sideways" data-n="2 5 6" style="--tw:474px" markdown="1">

| group | scripts | views | modifiers | not held by the Builder | scripts where all are held |
|---|---|---|---|---|---|
| premades | 23 | 1,768 | 2,569 | 2 | 21 |
| Gallery | 15 | 463 | 762 | 23 | 3 |
| recipes | 3 | 65 | 58 | 5 | 0 |
| all | 41 | 2,296 | 3,389 | 30 | 24 |

</div>


- **Views nothing in the Builder writes:** a container-shaped rectangle, a picture asset, a Pattern of frames, a Pattern from your own function (T-11441 is open), a timer between two dates, a switch, "last updated".
- **Modifiers it doesn't write:** VoiceOver hidden, VoiceOver value, blend mode, fixed size, symbol scale, symbol colouring, dimmed while a tap is worked out, hidden while locked, redacted, and the tinted look of a picture.

So the words are nearly all there: 30 of 5,685 uses have no place. This counts **names only**, not what is passed to them: `frame` counts as held, though a frame that fills the height is not (the next heading finds those). **The structure is the difficulty.** Of the 2,296 views, only 320 are always drawn: 927 depend on the widget's size, 833 on the data, and 216 are made in a loop. The design file handles size well. Data and loops are the hard 46 percent, because a design has no `if` and no `for`: it has "show this layer when a value is true" and "repeat this for a list", and the value or the list has to come from code.

<details><summary>Every script</summary>

"Sizes drawn alike" is the trial converter's: the same, or close (last section of the next heading).


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What the scripts use, scrolls sideways" data-n="2 3 4 5 6 7" style="--tw:661px" markdown="1">

| script | views | always | by size | by data | in a loop | not held | sizes drawn alike |
|---|---|---|---|---|---|---|---|
| premade altitude | 161 | 8 | 68 | 85 | 0 | 0 | 4 of 6 |
| premade checkers | 33 | 9 | 0 | 14 | 10 | 0 | 0 of 1 |
| premade chess | 23 | 10 | 0 | 8 | 5 | 0 | 0 of 1 |
| premade claims | 18 | 6 | 0 | 6 | 6 | 0 | 0 of 1 |
| premade clocks | 82 | 3 | 20 | 33 | 26 | 0 | 3 of 4 |
| premade countdown | 81 | 3 | 33 | 32 | 13 | 1 | 3 of 7 |
| premade day_phases | 135 | 20 | 37 | 67 | 11 | 0 | 5 of 5 |
| premade dice | 43 | 9 | 0 | 24 | 10 | 0 | 0 of 2 |
| premade distance | 181 | 3 | 74 | 84 | 20 | 0 | 6 of 6 |
| premade dot | 5 | 2 | 0 | 0 | 3 | 0 | 0 of 2 |
| premade github | 150 | 5 | 57 | 88 | 0 | 0 | 3 of 5 |
| premade habits | 68 | 1 | 21 | 38 | 8 | 0 | 4 of 4 |
| premade patterns | 4 | 1 | 1 | 2 | 0 | 1 | 0 of 4 |
| premade progress | 46 | 3 | 29 | 4 | 10 | 0 | 7 of 7 |
| premade quote | 29 | 4 | 25 | 0 | 0 | 0 | 4 of 4 |
| premade shortcuts | 43 | 3 | 12 | 21 | 7 | 0 | 4 of 4 |
| premade sites | 84 | 3 | 53 | 21 | 7 | 0 | 5 of 5 |
| premade steps | 168 | 3 | 87 | 73 | 5 | 0 | 5 of 6 |
| premade storage | 108 | 12 | 62 | 34 | 0 | 0 | 4 of 6 |
| premade sun | 121 | 3 | 61 | 57 | 0 | 0 | 4 of 6 |
| premade tictactoe | 22 | 10 | 0 | 8 | 4 | 0 | 0 of 2 |
| premade weather | 143 | 4 | 67 | 70 | 2 | 0 | 4 of 5 |
| premade wordduel | 20 | 9 | 0 | 7 | 4 | 0 | 0 of 1 |
| gallery binary_clock | 17 | 9 | 3 | 0 | 5 | 1 | 0 of 2 |
| gallery character | 17 | 12 | 5 | 0 | 0 | 1 | 0 of 2 |
| gallery endpoints | 43 | 18 | 16 | 0 | 9 | 3 | 1 of 2 |
| gallery focus_timer | 26 | 2 | 20 | 4 | 0 | 4 | 0 of 2 |
| gallery month | 41 | 13 | 13 | 2 | 13 | 1 | 1 of 2 |
| gallery moon | 38 | 9 | 25 | 0 | 4 | 0 | 2 of 4 |
| gallery number_day | 14 | 7 | 3 | 0 | 4 | 0 | 2 of 3 |
| gallery package_updates | 32 | 19 | 4 | 0 | 9 | 3 | 0 of 2 |
| gallery pinned_note | 14 | 9 | 5 | 0 | 0 | 3 | 0 of 2 |
| gallery reading | 33 | 2 | 29 | 2 | 0 | 2 | 1 of 3 |
| gallery review_due | 23 | 14 | 7 | 2 | 0 | 2 | 1 of 3 |
| gallery run_heatmap | 58 | 6 | 44 | 2 | 6 | 1 | 0 of 2 |
| gallery script_output | 30 | 15 | 6 | 0 | 9 | 1 | 0 of 3 |
| gallery sparkline | 47 | 32 | 10 | 5 | 0 | 1 | 1 of 2 |
| gallery word | 30 | 4 | 16 | 6 | 4 | 0 | 3 of 3 |
| recipe next_event | 22 | 5 | 4 | 13 | 0 | 2 | not run |
| recipe pinned_share | 13 | 5 | 1 | 7 | 0 | 1 | not run |
| recipe reminders_today | 30 | 5 | 9 | 14 | 2 | 2 | not run |

</div>


</details>

## What the design file can't hold, and what already closes it

The trial converter drew one moment of each widget. Of 131 views (38 scripts, each at its own sizes), **62 came out the same and 77 the same or close**. "Close" is a difference of under a point, a curve drawn as short lines, or how a line would align if it wrapped.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: What the design file can&#x27;t hold, and what already closes it, scrolls sideways" data-n="2 3" style="--tw:786px" markdown="1">

| what was lost | premade views | Gallery views | who closes it |
|---|---|---|---|
| a piece that fills the height | 14 | 11 | T-11481 (share of the frame), open |
| held to one side of a fixed size | 10 | 6 | T-11481's "where it sits", open |
| a board of squares | 8 | 0 | **Partly the trial's own limit:** the Builder has a Board, and the trial does not write one. But its squares have looks of their own: on Tic-tac-toe the script's are rounded and the design's are not. T-9933 and T-11485 (a board made of plain layers), open |
| a piece laid over another's own box | 6 | 1 | T-11481, open, if a share is of that box (my reading) |
| a piece kept to a shape, such as square | 4 | 2 | no line |
| a text kept at its full size | 0 | 8 | no line |
| a timer that stops, pauses or runs between two dates | 3 | 2 | no line |
| VoiceOver told to skip a piece, or its value | 0 | 6 | T-7909 covers words for a layer; skip and value: no line |
| an animation of frames | 2 | 0 | Also partly the trial's limit: the Builder has an Animation, and the trial does not write one. T-11441, T-11485, open |
| 20 more, 1 or 2 views each (a switch, blend, hidden while locked, a gauge's inside, a symbol's colouring) | 5 | 22 | mostly no line |

</div>


(A view can lose more than one thing, so the rows add up to more than the views.)

Adding them up: **77 of 131 today; about 95 with the lines already open; about 108 with three more rows** (kept to a shape, full-size text, the timer). **In whole widgets, every size alike, that is 8, 18 and 22 of 38.** The 77 and the 8 are measured. The others are estimates: they count a loss as gone if the open line does what I read in it (T-11481, T-9933), and none of those is built. The last 23 views need 23 small things, each for one or two widgets. That tail is why "any script" can't be reached by adding rows.

The other open lines help with what one moment doesn't show:

- **Shapes and colours that follow data:** T-11473 to T-11477 and T-11479. Of the 3,389 modifiers, 147 take a value worked out as the script runs, and 35 of those have no row to follow data with.
- **Loops:** T-9933 and T-11478 (a repeat with fields).
- **Taps:** T-8026 lets a button wrap any group of layers. A Button's and a Board's tap function works today.

**The widget survey** (100 widgets) was drawn as designs from the start, so it isn't in these counts. Its gap list gives the same picture: 39 of 43 gaps built, 3 partly, 1 open (its own typeface), and a short tail beside it: pieces that travel between redraws, computed values, a QR code, a clock in two parts.

**No design or script can have** smooth movement between redraws or a widget that follows a sensor. Those are the iPhone's limits, equal on both sides.

## Do Layers and Components help or stand against it?

**They help.** Every piece the trial converter carried became an ordinary layer, and the [atomic layers](atomic-layers.html) work (14 steps, designed today, not built) would close the biggest rows above. A Gauge or a Board that opens into plain layers is also what a converter would want to write.

Three things in the present structure stand against it:

1. **A design holds no code** ([ADR-008](adr-008-builder.html)): "No value is code, a formula or an expression". That is right for safety and for the editor. It means every `if` and every sum must stay in a Python function that hands over values.
2. **There is no layer that is code.** ADR-008 section 10 planned one: a hand-written view shown as one block the Builder can't open. It was marked "cut first if it runs late" and has not been built. This is the largest missing part.
3. **A design draws all eight sizes every time.** See "What it costs a tap".

## Three premades by hand


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Three premades by hand, scrolls sideways" style="--tw:1280px" markdown="1">

| premade | the design | against the script | what is lost |
|---|---|---|---|
| **Quote** (easy: words only) | On main since T-9429: 35 layers, 12 values | **The same tree** at all 4 sizes, on 3 days | Nothing |
| **Habits** (middle: lists, a streak, a tap per habit) | Written for this study, habits.blocks.json: 62 layers, 14 values, 22 lines of Python to supply them | **Every piece drawn alike** at 4 sizes in 3 states (11 of 11, 30 of 30, 67 of 67, 2 of 2 on the sample). The tree itself differs at the three Home Screen sizes, because a repeated row adds holders; with those taken out, one difference is left | The gap between the dots at Small is 4 points, was 4.5: designs take whole points. The midnight update is lost too (T-10029). VoiceOver's words were not compared |
| **Tic-tac-toe** (hard: taps, a saved game, online play) | On main since T-9811: 101 layers, 24 values, 3 functions called by taps | **Not the same drawing**: 0 of 9 pieces alike at Small, 3 of 17 at Medium on a new game. What it does is held by its tests | The drawing was redone, not copied. The game's Python stayed as it was |

</div>


What this taught: the *layers* of Habits could have been written by a machine. The 22 lines could not, at least not by reading alone: "a day done, today still open, a day missed" had to become three true-or-false values, and only someone who understands the drawing knows that. A converter can produce working values, but with names like "text 14", not "streak".

The 18 premade designs already on main show the same shape. The middle one has 92 layers, reads 23 values and needed 42 added lines of Python. Of the first 18 ported, [2 kept their picture and 16 were redesigned](premades-in-builder.html).

## What a conversion needs

1. **A reader.** `ast` finds sizes, plain `if`s, loops and tap functions without running anything. It can't see what a helper returns or what a loop makes, so it is not enough alone. The second half is to draw the widget once at each size, as `copy_trees.py` does. That runs the person's code, so it may happen only on their tap and only for a script that is theirs. A script from someone else is shown, never run (ADR-012).
2. **A mapping** from each drawn piece to a layer. `copy_trees.py` is a working first draft of it, for one moment.
3. **No new file format.** Today's design file, widened by one kind of layer (code) and a few rows. A second format would have to be kept equal to the first for ever.
4. **A home for what can't be mapped:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: What a conversion needs, scrolls sideways" style="--tw:944px" markdown="1">

| kind of code | today | where it stops |
|---|---|---|
| works out words, numbers, colours, lists | stays Python, as a data function | it can't return a drawing |
| answers a tap | stays Python; a Button or a Board calls it | nothing lost |
| draws a figure from points | `ui.Pattern.own` works in code since tonight (T-10435); the Builder can't choose one until T-11441 | one line or fill of points: no text, no tap, no colours per part |
| **draws views of its own** | **nowhere** | needs the code layer |

</div>


5. **A proof.** Compile the copy, draw both at every size, compare, and show the person what differs before they accept. The comparison exists as test code. A check at one moment is not a proof for every moment: a branch that wasn't drawn can't be compared. Moving only the clock over nine days, 1,249 of 1,410 premade views kept the same pieces, and 18 of 23 premades always did; Habits, Weather, Countdown, Day phases and Sun did not. Changing the data as well would lower both numbers, and I did not measure that. So `if`s the reader can't turn into "show when" have to stay in a code layer.

### What it costs a tap

A converted widget is heavier today than its script. For one update, the 38 scripts' views come to 659 KB in all and the copies' to 7,004 KB, because a design's tree is written once for each of eight sizes. Three copies (Sites 970 KB, Weather 584 KB, Patterns 564 KB) pass the 512 KB a widget may hold and would not draw. A fourth (Run heatmap, 578 layers) passes the 400-layer limit. One redraw of Habits took about 5 ms of the Mac's processor time from the script (26 KB written) and about 120 ms from the design (765 KB): **about 25 times as much** (24 to 30 in four runs). That is the Python part of a redraw. A tap has other parts, an iPhone will give other numbers, and I have neither.

**So a conversion today would probably break Jeremy's second limit for taps.** T-10029 (write the tree once) has to come first. It may not be enough by itself: 765 KB over eight sizes is about 96 KB, still over three times the script's 26 KB. That is arithmetic, not a measurement, so the redraw has to be timed again after it.

T-10029 also decides whether updates are lost. A design is so large that the app keeps only one planned update of a run: Habits loses its change at midnight, and Day progress keeps 1 of its 17.

*Measured again on 22 December, with T-10029 built (Pernille; the same two scripts, on the Mac):* the copies' views come to 874 KB in all, none over the 512 KB. One redraw of Habits takes 16 ms from the design (96 KB) and 4 ms from the script (26 KB), so about four times as much where it was 25. Habits keeps its change at midnight and Day progress all 17 updates. A tap on an iPhone is still not measured.

## The <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>

- **One way** (#325 c7142863083, then c7149027427 A): the Builder writes Python and never reads hand edits back. **This can stand.** The proposal is a one-time copy into a *new* design, on the person's tap, with the script left as it was. After that the design is the Builder's, one way as today.
- **One sentence needs an Investor's word.** ADR-008 says "The only path from code into the Builder is a custom block" and that Python "never becomes blocks". A converter is an exception to that, for a copy asked for once. Steps 1 to 3 below need no change of ruling.
- **Keeping the two in step** (edit either, both change) would reverse c7149027427 A. I don't recommend it: every hand edit would become a conversion that can fail.
- **No functionality lost:** not met today, because planned updates are lost (above). Met once T-10029 is done, the script is kept and the code layer exists.
- **No time added to vibecoding:** met. The AI goes on writing Python, and nothing converts until asked. Tap response is the condition above. Animations: a Pattern's and a Flipbook's are carried or kept as code; none was run on a phone here.

## How realistic it is


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: How realistic it is, scrolls sideways" style="--tw:640px" markdown="1">

| promise | realistic? |
|---|---|
| Any script opens in the Builder, works as before, and says which parts are code | **Yes, I expect**, once there is a code layer that also carries the script's planned updates, settings and saved values. At worst the whole widget is one code layer |
| A simple widget (words, symbols, stacks, gauges) becomes all layers and looks the same | **Yes** for the moment it was copied: 8 of 38 whole widgets today (77 of 131 views); I estimate 18 with the open lines (95 views) and 22 with three more rows (108) |
| A widget with lists and states becomes layers that keep working as data changes | **Partly.** Plain `if`s and loops, yes, I expect; the rest stays code |
| A game or a board as an exact copy in layers | **Not soon.** The trial copied none of the six widgets with a board (it does not write a Board yet), and the designs of them on main are redesigns, not copies |
| Any script, exact and fully editable | **No.** A program can draw what no list of layers describes |

</div>


What it adds for people: a widget made by the AI, copied from a friend or found in the Gallery can be restyled by touch (colour, size, words, order) without reading code. That is real, and it is the gap between the app's two ways of making a widget. Much of it comes from step 1 with a few layers around it.

### The work

A session is one worker's sitting of up to 90 minutes, with its review after it. **All of these are guesses.** What they rest on: 18 premade designs written by four workers between 6:51 PM on 12-14 and 12:20 PM on 12-16, about one to three to a session, with fixes after review in most; and the trial converter here, which took part of one session and does only the easy half.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: The work, scrolls sideways" style="--tw:776px" markdown="1">

| step | sessions (guess) | what it alone gives a person |
|---|---|---|
| 1. A layer that is your code (ADR-008 section 10): choose a function that draws, place it, size it, put layers over it | 3 to 4 | Any widget you or the AI wrote opens in the Builder as it is, and you can add titles, buttons and backgrounds to it by touch |
| 2. Write a design's tree once, not per size (T-10029, open), and measure a tap again | 2 to 3 | Every Builder widget redraws with less work and keeps its planned updates, converted or not |
| 3. The missing rows: kept to a shape, full-size text, a timer between two dates, VoiceOver skip and value, hidden while locked | 3 to 4 | Everyone building by touch gets them |
| **Decide here** | | |
| 4. "Make a Builder copy" for the drawing: read, draw each size, write layers, keep the rest as code layers, show the comparison | 5 to 7 | A simple script becomes editable layers; any other opens with its code parts marked |
| 5. Data: plain `if`s become "show when", loops become repeats, readable names for values (after T-11473 and T-9933) | 4 to 6 | A copied widget's lists and states can be restyled, not only its fixed parts |
| 6. Taps, saved values and animations carried over, and checked on an iPhone | 3 to 4 | Copied buttons and games keep working without a code layer round them |

</div>


Steps 1 to 3 are **8 to 11 sessions**, the whole **20 to 28**. The converter does not hold up the release, and shouldn't be let to.

### Recommendation

**Do part.** Build steps 1 to 3 as ordinary Builder work, because each is worth it with no converter. Then run `copy_trees.py` again: if about 100 of the 131 views come out alike and a tap on a copied widget is as quick as on its script, build step 4 and call it **"Make a Builder copy"**, not "convert". "Convert" promises that the script is gone and nothing changed.

## What I did not check

- Anything on a Simulator or an iPhone, tap time included.
- Scripts written by people outside the company. The 41 here are our own, so tidier and closer to our language than what the AI or a customer writes. Expect lower numbers there.
- Everything in a script that isn't drawing: planned updates, settings, permissions, saved values, what it imports. The reader counts views and their looks only. "Nothing lost" holds only if the code layer carries these too, and that has to be designed in step 1.
- Premades in their other states (no permission, no data, an error); the trial converter used one sample each.
- Ines's own Habits design (T-10011), which is not on main. Mine was written without reading it.
{% endraw %}

</div>
