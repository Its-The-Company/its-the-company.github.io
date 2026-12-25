---
layout: "default"
title: "Animations that use less memory"
section: "documents"
description: "T-12774. Pernille, with Maren for the drawings, 12-24-2026. A plan: nothing here is built, and no new idea has been tried on an iPhone. Numbers are in MB; iOS ends a widget above 30 and our own line is 28.0. &quot;Read&quot;\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/lighter-animations.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/lighter-animations.md</code></span></div><h1>Animations that use less memory</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12774. Pernille, with Maren for the drawings, 12-24-2026. A plan: **nothing here is built, and no new idea has been tried on an iPhone.** Numbers are in MB;
iOS ends a widget above 30 and our own line is 28.0. "Read" means read on the company's iPhone SE; "worked out" means arithmetic on that.

## What we recommend, and why

**Stop storing an animation as many pictures when iOS can move one picture itself.** For a turn, a hop, a flip, a slide, a fade or
growth, the widget would store one picture and the words "turn once in 0.6 seconds". iOS then moves it at the screen's own rate. For everything that needs one picture after another,
**give the whole widget one budget, thin the animation by itself, and say so in the Builder in plain words.**

The reason is in where the memory goes. In T-12610's test copy, a tap on Dice had used 24 of its 28 MB before anything moved:



- The widget's process 5, Python and what it leaves 11, storing the still picture 8. All read.
- The 6 steps of a roll added 2.1 to 2.7. With 8 steps the same tap read 28.8 and 29.8, over our line. T-12610's limit of 7 lies between them.
- Without Python in the process, 30 steps read only 22.9; 57 were ended by iOS.

So fewer pictures has almost nothing more to give after a tap. Two other things may: storing no steps, and getting Python's 9 MB out of the way.

**What decides it** is one 45-minute run on the company's iPhone after Build 25 is sent. It could change the plan in two ways:

- iOS doesn't move a stored picture as we expect. Then the first half goes and the second half stands.
- Build 25's still picture reads within 1 of its roll. Then moves are for looks, not memory, and tasks 6, 7 and 11 come first. The branch that will ship
  adds up differently from the test copy; its still picture alone was never read.

## an Investor's questions of this morning

**Is the Dice fix a general one?** Yes for every design that plays pictures with `ui.Flipbook`, which is what the Builder's Animation
block uses when pressed. Not yet for `ui.Animation(play=)` (T-12721), endless loops, or people's own pictures. Task 5 joins them all.

**Does Edit with AI know?** Not yet. T-12761 is on the board for it. Task 14 adds the moves once they are proven.

**And the Builder?** It gets the same fix, but tells people nothing. Drawings 01 to 05 show what it would say.

**What have we improved, in numbers?** One roll of Dice:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: an Investor&#x27;s questions of this morning, scrolls sideways" style="--tw:739px" markdown="1">

| | Build 24 | Now, on T-12610's branch |
|---|---:|---:|
| Steps stored | 57 | 6 |
| Drawn parts in them | 261 | 12 (24 to 28 when it was read) |
| Highest memory after a tap | 29.6 and 29.7, ended by iOS | 26.2 to 26.9 in fifteen taps, eight on the branch and seven on the test copy; a flip up to 27.5 |
| What a person saw | nothing happened | the result, with a short motion |

</div>


Four dice at once read 28.1 to 28.8: shown, but over our line, and one tap played no steps. There the still picture is the weight, so moves won't mend it; leaving its empty parts
out may (measurement 0). In the films a roll is still poor: one turned picture, held for half a second.

**Without losing quality or rate?** With steps, no: fewer is choppier. With moves we expect yes, for iOS draws the in-between itself. That is a guess until filmed.

**Are we near the limit for taps?** After Python ran in the same process, yes. With Python elsewhere, no: about 4 times the room (worked out).

**What is left to test?** Ten measurements, 0 to 9. Nobody has to be at the Mac mini.

## The drawings

The words and reasons are in [builder.md](builder.html).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The drawings, scrolls sideways" style="--tw:477px" markdown="1">

| Drawing | What is new in it |
|---|---|
| 01, dark | "How It Moves" puts the moves iOS makes with one picture first. One quiet line says there's room. |
| 02, dark | "Plays 7 of its 24 pictures after a tap, so the widget has room", with three fixes of one tap each. |
| 03, dark | Choose Frames says how sharp the pictures will be before they are made, and offers a crop. |
| 04, dark | One sheet shows how everything that moves shares the room. |
| 05, dark | When iOS refused all the same, the result still shows and the Builder says what happened. |
| 06, above, and dark | Not a screen: where the memory goes. |

</div>




**By itself** the app thins steps, saves pictures smaller, and shows the result when nothing else fits. **For an animation's sake it never** changes the kind of
motion, crops, or makes a tap slower. Those are the person's choice, and Undo takes them back.

## Every way to use less, in short

All fourteen, with each one's cost in looks, are in [ways-to-use-less.md](ways-to-use-less.html).


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Every way to use less, in short, scrolls sideways" style="--tw:1138px" markdown="1">

| Way | Saves | How sure | Our view |
|---|---|---|---|
| iOS moves one picture | 2.1 to 2.7 on Dice in the test copy; unknown on the branch | guess | first |
| Empty parts out, repeats stored once | 57 steps to 30, 261 parts to 108 | counted | done for flipbooks; extend |
| Fewer steps | about 0.26 each | worked out | done; at its floor for taps |
| The still part stored once, shapes for symbols | about 1.5 each, over 30 steps | read once each | do |
| Smaller or cropped pictures | half the width is a quarter of the memory | worked out | do, and say it |
| Fewer steps a second in loops | half the steps, half the memory | worked out | do, once filmed |
| Give Python's freed memory back | 0 to 9 | guess | measure; one line of code |
| The tap runs in PyWidget | about 9 | read, on the older way | a choice; the tap waits 2 to 4 seconds if PyWidget is closed |
| Pictures made ahead of the tap | about 9 | guess | later |

</div>


## The other ways, and why not those

- **Moving every tap into PyWidget.** It has the most room, but we moved them out because you found taps slow.
- **Asking iOS to flatten each step, or taking out our masks.** T-12610 tried both on 57 steps, and iOS still ended the widget. Measurement 8 tries them once more on 8 steps.
- **Apple's private clock-hand effect.** App Review rejects it.
- **Raising our line to 29.** iOS has ended a widget last read at 29.1, and tries of one drawing differ by up to 0.7.
- **Ending the widget's process after each tap** to be rid of Python. To iOS it looks like a crash.

## The measurements

The commands, tries and what each result decides are in [phone-measurements.md](phone-measurements.html).


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The measurements, scrolls sideways" data-n="1" style="--tw:620px" markdown="1">

| | Question | What hangs on it |
|---|---|---|
| 0 | Where does Build 25 stand: still, rolling, four dice? | whether moves save memory at all |
| 1 | Does iOS turn, hop, flip, slide and grow a stored picture? | tasks 3, 4 and 8 |
| 2 | What does such a move weigh? (after task 3) | whether moves are the default |
| 3, 4 | Does handing memory back, or a small first picture, help? | task 6, and a larger budget |
| 5 | What do loops weigh, and is 15 a second smooth enough? | task 13 |
| 6 | Does iOS unpack all of a person's pictures? | task 12's words and its limit |
| 7, 8 | Does `play=` cost the same? How many steps really fit? What does a part or a box cost? | task 5's budget |
| 9 | How much room, and how long a wait, with the tap in PyWidget? | task 11 |

</div>


**December 25:** measurement 1 is done (moves work, the hop doesn't: [`lighter-animations/dice-by-moves.md`](dice-by-moves.html)). The probe gave no memory reading that counts, so no further probe run is planned. What moves cost in memory is watched on the real Dice instead (T-12994). The other measurements aren't ordered.

## Tasks in the order to build them

None is on the board. S is under half a worker's session, M about one. T-12610 and Build 25 come first.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Tasks in the order to build them, scrolls sideways" data-n="1 3" style="--tw:1356px" markdown="1">

| | Task | Size | Files | First | Shown done by |
|---|---|---|---|---|---|
| 1 | *(Not done, December 25: the probe stays on its branch, T-12829-probe.)* Keep T-12610's memory probe as a tool, out of every build we send; it takes its list of pictures from outside | S | `ios/UITests/MemoryLadderPhoneUITests.swift`, `ios/App/MemoryLadderLoader.swift`, `ios/Shared/MemoryLadderProbe.swift`, `tools/memory_trees.py` (all new); its switch in `TreeFlipbook.swift` and `TapFlipbook.swift`; its calls in `ios/App/PyWidgetApp.swift`, `ios/Widget/PyWidget.swift` | T-12610 | a test that the release build holds none of it; one phone run that reads a known picture within 1 |
| 2 | *(Stopped after measurement 1, December 25.)* Run measurements 0 and 1, then 3 to 9, then 2 after task 3; write the numbers in | M | `docs/design/lighter-animations/phone-measurements.md`, `fit.py`, `docs/research/widget-animation-limits.md` | 1, Build 25 sent | the numbers and films, each with its run's name |
| 3 | A motion iOS makes: `ui` gets one modifier that turns, hops, flips, slides, fades or grows a view when a value changes. It is always written, also at 0; Reduce Motion shows the end | M | `python/pywidget_ui/__init__.py`, `ios/Shared/ViewTreeSchema.swift`, `ios/Shared/TreeView.swift`, `ios/Shared/Animation/TreeMove.swift` (new) | measurement 1 | unit tests; a film from the iPhone with at least 5 different positions |
| 4 | Dice rolls by moves, the first roll too. This is T-12731 done this way, not a second task | M | `widgets/premade/dice.py`, `dice.blocks.json`, `ios/Tests/DiceFlipbookTests.swift` | 3 | a film; under 28.0 in a new process, four dice too if measurement 0 leaves them under it at rest |
| 5 | One budget, in parts and boxes, for the whole widget: flipbooks, `play=`, loops and own pictures; larger when no Python ran in the process | M | `ios/Shared/Animation/FlipbookFrames.swift`, `AnimationPlan.swift`, `OneShotStack.swift`, `TreeAnimation.swift` | T-12721, measurements 0, 7, 8 | tests with two kinds in one widget; the phone run repeated under 28.0 |
| 6 | Give Python's freed memory back before the picture is stored (with the small first picture, if that helps) | S | `ios/Widget/PyWidget.swift`, `ios/Shared/WidgetButtonRun.swift` | measurements 3, 4 | the same taps read at least 1 lower |
| 7 | The still part of every step is stored once, behind or in front; small symbols as shapes in Dice | M | `python/pywidget_builder/blocks/animation.py`, `ios/Shared/Animation/TreeFlipbook.swift` | T-12722 | a test that the picture looks the same; fewer parts counted |
| 8 | The Builder's "How It Moves" (drawing 01). A design with the old hop, flip or tumble keeps its look until the person changes it | M | `ios/App/Builder/AnimationInspector.swift`, `python/pywidget_builder/blocks/animation.py`, `compiler.py` | 3, T-12741 | screen tests, light and dark, with VoiceOver's words |
| 9 | The Builder's line, its fixes, and the sheet (02, 04), from the same budget the widget uses | M | `ios/App/Builder/AnimationInspector.swift`, `AnimationRoomSheet.swift` (new) | 5, T-12741; 7 and 8 for their fixes | a test that the Builder's count is the widget's count; screens |
| 10 | The widget remembers a refusal, plays less next time, and the Builder says so (05) | M | `ios/Widget/PyWidget.swift`, `ios/Shared/Animation/PlayRefused.swift` (new), `AnimationInspector.swift` | 5, 9 | a too heavy test picture on the iPhone: refused once, shown the next time |
| 11 | "Run the Tap in PyWidget" as a choice for one widget, iOS 27 and later | M | `ios/Shared/WidgetPython.swift`, `AnimationInspector.swift` | measurement 9, your answer to question 1 | time and memory read on the iPhone |
| 12 | Choose Frames says how sharp, and offers a crop (03) | M | `ios/App/Builder/AnimationFrames.swift`, `AnimationInspector.swift` | measurement 6 | tests of the counts; 12, 20 and 27 pictures looked at on the iPhone |
| 13 | Loops start at the slowest rate that still looks smooth, and stay inside the budget; Test: Animation's Large too | S | `ios/Shared/Animation/LoopFrames.swift`, `widgets/testflight/animation.py` | measurement 5, 5 | the Large reads under 28.0 three times |
| 14 | Edit with AI uses a move first and pictures second; after T-12761 | S | `ios/App/AIEdit/AIEditInstructions.swift`, `documents/app/ai-edit.md` | 3, T-12761 | a test that its numbers are the widget's own |

</div>


Files are under `pywidget/`, except `tools/` and `documents/`.

## What someone who didn't write this found

Idris tried to prove the plan wrong from the phone logs and the code. We checked each point and changed the pages.

- **Our arithmetic promised too much.** It said 14 steps fit after a tap; 8 already read over the line. Now only readings say what fits.
- **The saving from moves was read on the test copy**, not the branch that will ship. Measurement 0 now reads the branch first.
- **We had called 1.9 the difference between tries.** Those were two drawings, one with more empty boxes. It is 0.7, and boxes cost memory.
- **The film test had nothing to compare with, and its hop and flip couldn't have moved.** Both are mended.
- **Task 1 missed four files**, and three tasks their place after T-12721 and T-12741.

Nothing he found contradicts the main idea, and nothing proves it.

## What was not checked

- No new idea has run anywhere, on a phone or a Simulator.
- All readings come from one iPhone SE with iOS 27.3, and nearly all from Dice. The cost of a step rests on nine pictures, each read once; 7 steps after a tap were never read.
- Loops, `play=` and people's own pictures have no phone reading that fits this table, except Test: Animation's Large: ended by iOS twice, stored four times.
- The 2 to 4 seconds comes from the Simulator.
- The drawn screens: not VoiceOver, the largest text sizes, the iPad or other languages.
- What we say about code was read in it, not run.

Every number's source: [where the memory goes](where-the-memory-goes.html).
{% endraw %}

</div>
