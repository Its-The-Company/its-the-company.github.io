---
layout: "default"
title: "What the Builder says about an animation&#x27;s weight"
section: "documents"
description: "T-12774, part d. Maren, 12-24-2026. A plan with drawings. None of the drawn screens is built. The leaf, word and boat designs, and their numbers, are made up. draw.py writes the drawings; draw.py --check compares them\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/lighter-animations/builder.md</code></span></div><h1>What the Builder says about an animation's weight</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12774, part d. Maren, 12-24-2026. A plan with drawings. **None of the drawn screens is built.** The leaf, word and boat designs, and their
numbers, are made up. `draw.py` writes the drawings; `draw.py --check` compares them with this page.

**The answer: the app makes the animation fit by itself, says so in one plain line, and offers what would show more of it.**
Nobody has to know what a megabyte is. A count of pictures is the only number a person sees.

## The drawings

Each is two files, `-light.svg` and `-dark.svg`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The drawings, scrolls sideways" style="--tw:491px" markdown="1">

| File | What is new in it |
|---|---|
| `01-moved-by-ios` | Moves that iOS makes with one picture come first; one quiet line says it fits. |
| `02-over-the-room` | The app has left pictures out, says how many play, and offers three fixes of one tap each. |
| `03-how-sharp` | Choose Frames says how sharp the pictures will be before they are made, and offers a crop. |
| `04-room-in-the-widget` | One sheet shows how everything that moves shares the room. "Why?" and the quiet line open it. |
| `05-ios-had-no-room` | When iOS refused, the tap still shows its result, and the Builder says what happened. |
| `06-where-it-goes` | For the report, not the app: where the memory goes, from Pernille's readings. |

</div>


The exact words:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The drawings, scrolls sideways" data-n="1" style="--tw:393px" markdown="1">

| Drawing | Words |
|---|---|
| 01 | "How It Moves": "Turn", "Flip", "Hop", "Slide", "Fade", "Grow", "Pictures, one after another". Then "There's room for this" |
| 02 | "Plays 7 of its 24 pictures after a tap, so the widget has room." "Why?" "To show more of it" |
| 02 | "Let iOS Move One Picture": "It flips smoothly. The other 23 aren't shown." |
| 02 | "Draw the Still Parts Once": "Only the leaf is redrawn. Plays 12 of 24." |
| 02 | "Run the Tap in PyWidget": "Plays all 24, but the tap answers later: 2 to 4 seconds when PyWidget is closed." |
| 03 | "20 pictures will be a little soft." "The more there are, the smaller each one is saved. Only the boat moves here." |
| 03 | "Sharp to 12", "A little soft to 27", "Soft to 50" |
| 03 | "Crop to What Moves": "Sharp with all 20. The rest is one still picture." |
| 03 | "Use 12 of the 20": "Sharp at full size, but it moves less smoothly." |
| 04 | "Everything that moves after a tap shares this:" "More than half", "About a quarter", "A little", "Free" |
| 04 | "PyWidget leaves out pictures by itself until all of them fit. Your design keeps every one." |
| 04 | "Let iOS Move the Leaf Card": "Frees more than half. It keeps one picture." |
| 04 | "Run the Tap in PyWidget": "About 4 times the room, but the tap answers later: 2 to 4 seconds when PyWidget is closed." |
| 04 | "Why is there a limit?" "iOS gives every widget the same small space. The still picture and the code your tap runs come first." |
| 05 | "At 9:41 AM iOS had no room to play this." "The new leaf showed, without the flip." |
| 05 | "The next tap plays 4 of its 24 pictures." "Until then it played 7." "Test on This iPhone" |
| 05 | In the list of layers: "iOS had no room to play it" |

</div>


## What the app does by itself


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What the app does by itself, scrolls sideways" style="--tw:1094px" markdown="1">

| What | When | What it says | Today |
|---|---|---|---|
| Leaves out pictures, evenly, keeping the first and last | The animations need more than the room | 02's line | On T-12610's branch, for what a tap plays. The Builder doesn't say so. |
| Shares one room between all animations | More than one moves after a tap | 04's sheet | The branch has three separate limits; one shared room is planned |
| Saves loop pictures smaller | Many pictures in one loop | 03's line | Read in the code: it cuts their size. The form doesn't say so. |
| Shows the result without the motion | iOS refused the picture | 05's first two lines | On the branch, by its document. The Builder doesn't say so. |
| Plays less next time | iOS refused | 05's third line | Planned. The branch's document says the widget doesn't remember. |

</div>


The branch isn't on main. It leaves out pictures by their place, not by what they show, so a blink can vanish. That is one more
reason to say in the Builder how many play.

For an animation's sake it never changes the kind of move, crops, or runs a tap in PyWidget by itself. Those change the look or the
wait, so a person chooses them, and one Undo takes each back. (Read in the code: a function whose own code ran out of memory or time in the
widget is already moved to PyWidget for good. That stays.) A fix shows only when it helps this animation, and says what it gives and costs.

## Evidence and judgement

**Evidence**, in Pernille's two pages beside this one: iOS ends a widget over 30 MB; after a tap that ran Python, 6 steps fit under our
line and 8 didn't; without it 30 did, which is where "about 4 times" comes from. The 2 to 4 seconds is from the Simulator, not the iPhone.

**Arithmetic:** a loop shares 2.75 million dots between its pictures, so a Small widget 158 points wide keeps full sharpness up to
12 pictures and two thirds of it up to 27. Cropped to the boat, 20 stay sharp.

**Judgement:** the names "sharp" and "a little soft" for those two steps, and the order of the fixes. Someone should look at 12, 20
and 27 pictures on the iPhone before we use the words.

**Needs building or proof first:**

1. iOS moving one picture in place of many. Not proven on the iPhone. If it fails there, 01 and the first fix go.
2. Knowing that iOS refused. A widget that iOS ends can't report it, and a fresh start alone proves nothing. It could leave a note
   before it stores the picture and clear it after; a start that finds the note knows.
3. Finding the still parts and what moves, by comparing the pictures on the phone.
4. "Test on This iPhone". I found no such button in the app or its plans. If it isn't built, 05 works without it.

## Looked at and dropped

- **A number in MB, or a percentage.** It asks people to learn our problem, and it is different after each kind of tap.
- **A gauge always on screen.** Most widgets never come near the limit; it would make people worry about nothing.
- **A red mark or a warning.** The app has already made it fit. Red stays for something broken.
- **A menu for the moves.** It hides the light choices behind the heavy one.
- **"Take Out the Still Parts".** It sounded like deleting them.
- **The same moves on a loop.** iOS offers no endless move, so choosing "On a Loop" leaves
  only "Pictures, one after another", with a rate, and says why. Not drawn.

## Not checked

The iPhone, VoiceOver, the largest text sizes, the iPad, other languages, and whether the Swift side can be built as drawn. "Tumble",
a move the app has today, isn't one of the six tiles; a design that has it should keep it under Pictures. That needs its own look.
{% endraw %}

</div>
