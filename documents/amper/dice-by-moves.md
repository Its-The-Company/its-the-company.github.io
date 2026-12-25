---
layout: "default"
title: "What T-12830 needs so that iOS can move the Dice"
section: "documents"
description: "Idris, 12-25-2026, for Pernille and for T-12994&#x27;s builder. Nothing here was built when this was written. &quot;Filmed&quot; means phone run 3 or 4 on the company iPhone SE; &quot;read&quot; means read in the code at 50f98b8d3a and not run\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/dice-by-moves.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/lighter-animations/dice-by-moves.md</code></span></div><h1>What T-12830 needs so that iOS can move the Dice</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 12-25-2026, for Pernille and for T-12994's builder. **Nothing here was built when this was written.** "Filmed" means phone run 3 or 4 on the company iPhone SE; "read" means read in the code at
50f98b8d3a and not run; the rest is my proposal. The films were made with a test probe that isn't in the app: its code is kept on the branch `T-12829-probe`, commit cf01c939ce, on the company's Mac.

**The short of it.** A roll needs two of the kinds that moved: a whole turn, and one face fading to the next during it. The hop stood still, and Dice doesn't need it. The modifier can be
written now. Run 4 has no memory answer, so the reason for it is its looks. Whether iOS puts up with it is asked of the real Dice in T-12994, not of the probe again.

**Two rules for the packet.** The modifier's shape goes in `pywidget/docs/design/viewtree.schema.json`; `ViewTreeSchema.swift` only checks trees against it. And **a roll keeps the dice shown
before** (`dice_was`), as a flip keeps the coin (`coin_was`), or the old face can't fade out.

## The kinds


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The kinds, scrolls sideways" style="--tw:811px" markdown="1">

| Kind | On the iPhone | Dice |
|---|---|---|
| Whole turn, `360 * count` | filmed, 3 of 3, through our own renderer too | each die |
| Fade between two faces inside a turn | filmed, 3 of 3 | old face to new face |
| Flip: one side closes, then the other opens | filmed, 2 of 2 | the coin |
| Slide 40 points, growth to 1.4 | filmed, 2 of 2 each | not needed |
| Hop as two offsets that cancel out at rest, on one view or on two | stood still, 4 of 4 and 3 of 3; its taps were counted in run 4 | leave out |
| Turn as three thirds on one view | 1.0 s in place of 1.5, 3 of 3 | don't use |
| Three quick taps | filmed in run 4, 3 of 3: two taps counted; two whole turns in one go, not at the written pace, ending upright | see "What run 4 said" |

</div>


**One timed change on one view**: two on the same view went wrong both times. And don't build a move out of two that cancel each other out; that stood still even on two views. Why isn't shown.
(The whole turn isn't such a case: 360 degrees more is another value, though it looks the same.)

## The modifier (task 3)

A proposal: `node.move(play, turn=0, slide=None, grow=None, side=None, seconds=0.6, delay=0)`, stored as `{"m": "move", "play": 7, "turn": 360, ...}`. `side` is "even" or "odd": the view shows while
the count is that. Seconds and delay together are 2 at most (Apple's limit). No `hop`: it stood still both ways it was tried.

Three things the code would get wrong if nobody knew them (read):

1. **The turn can't come from "rotation from data".** `BOUND_TURN` in `compiler.py` takes `value % 360`, so 360 times any count is 0 and nothing turns. The modifier carries the count itself.
2. **The count can fall**, when a widget's saved state is cleared. `360 * count` would then spin back through every turn. When the count is lower than the one before, draw the result without the
   animation. `FlipbookPlays` keeps the count before, but only for Flipbooks today.
3. **The structure must stay the same from picture to picture.** A `ui.When` around a moving part whose answer changes with the tap makes it a new view, which fades. The filmed parts always
   had every modifier written.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The modifier (task 3), scrolls sideways" style="--tw:640px" markdown="1">

| File, under `pywidget/` | What changes |
|---|---|
| `python/pywidget_ui/__init__.py`, `__init__.pyi`, `API.md`, `_validate.py` | the method, its name in `MODIFIERS`, its limits |
| `docs/design/viewtree.schema.json` | the modifier's shape. The board line names `ViewTreeSchema.swift`; that is only the checker that reads this file |
| `ios/Shared/TreeView.swift` | a case in `modified`, the name in `drawnModifiers` |
| `ios/Shared/Animation/TreeMove.swift` (new) | the effect and one `.animation(_:value:)`; Reduce Motion and Always On draw the end, as `TreeFlipbook` does |
| `ios/Shared/Animation/FlipbookPlays.swift` | counts of moves too, for point 2 and the fallback below |
| `ios/App/Runtime/pywidget/live.py` | nothing: its list is a cut of its own. Say in `API.md` that a Live Activity doesn't draw it |
| `tests/dsl/catalog.py`, `ios/Tests/TreeNodesTests.swift`, `ios/Tests/TreeNamesS75Tests.swift` | they hold lists of modifiers; look there first when a test goes red |

</div>


The Builder's half (task 8) waits for T-12741. Its setting can't be called `motion`: `catalog.py` has one already (roll, fade, slide, still), and the animation block has another (tumble, hop, flip).

## Dice (task 4, T-12731)

- **Each die**: a box that turns by one whole turn for each roll. In it two faces, "even" and "odd". The face for this count is the new one, the other is the one shown before.
- **State**: `roll` must keep `dice_was`, as `flip` keeps `coin_was`. Without it the face that fades out would already be another number. With other sides or another number of dice, `dice_was` counts for
  nothing and the old face is a blank tile. `kept()` must read an older state that has none.
- **The first roll** can move too, if the box is there before it: the blank tile is the old face. Today the first roll only fades.
- **The line under the dice** must not give the total away early: "Rolling" and the total are two sides, the total with a delay of about the roll's length. A delay was filmed on the
  flip's growth, not on a fade, so film this one.
- **For T-12994's builder, quick taps**: iOS joins the moves. Three quick taps on the test square, two of them counted, gave two whole turns as one movement. All but
  its beginning is on the film: about 660 degrees in 0.7 to 0.8 s, slowing down at the end, where one tap turns 360 degrees evenly in 1.5 s. So "Rolling" and the total, with delays of their own, may not match the move. Film that on Dice.
- **The coin**: two sides, `coin_was` and the new one. Heads after heads closes and opens on heads.
- **Two taps in one picture**: the count goes up by two, so the die turns twice, not at the written pace, and the face changes without a fade. With the plain square and three quick taps the turn ended
  upright (run 4); the face without a fade is by the arithmetic, not filmed.
- **Files**: `widgets/premade/dice.py`, `dice.blocks.json` (written from `tests/widgets/premade_designs/dice_design.py`, never by hand), `tests/widgets/test_premade_dice.py`,
  `ios/Tests/DiceFlipbookTests.swift`, `documents/app/premade-dice.md`.

**The order, decided by the coordinator, 12-25:** the modifier first (T-12830), then T-12994, Dice's new layers, with the moves in it in place of "Tumble keeps today's way", then T-13004, the length of
a roll. All three change the same files, and in another order the tumble would be built twice.

## When memory is short

A move's extra parts are the old faces: about 3 parts for a die (box, tile, face) by my count, so about 6 for two dice and 12 for four. Today's limit is 28 parts of steps
(`mostInOnePicture` 7 times `nodesInOneFrame` 4). That suggests a move is lighter. It is a count, not a reading.

1. **All of it**: turn and both faces.
2. **Turn only**: the old faces are left out and their places stay empty, so the next picture still matches. The new number shows from the start of the turn.
3. **The result, still.** No turn, no old face.

Step 2 is for a design over the budget, known before the picture is stored. Step 3 is for a widget that iOS ended: `FlipbookPlays.settle` already lets every animation rest when another
process asks for the same counts, and moves must follow the same rule. It isn't proof that iOS ended the first process, so it must not lower later taps by itself. Remembering a refusal is
T-12831 (task 10). The tap's result shows on every step.

## What run 4 said

- **No memory answer.** No try met a new process, so nobody knows whether today's steps cost memory in this build, nor whether moves save any. Say nowhere that moves are
  lighter: the modifier and Dice are built for their looks. Four dice start at step 2 of the list above, for they weren't read either.
- **No hop**, in either way of writing it. It stays as pictures where a design has one.
- **Quick taps end in the right place, but iOS sets the pace.** The two turns slowed down towards the end, though the picture says an even pace. What that means for
  "Rolling" and the total is under Dice above.
- **One of three quick taps wasn't counted**, each time. The test can't say which one, nor whether iOS or the probe's own button dropped it: that button reads a file, adds one and writes it back, with
  nothing to keep two presses apart. Today's Dice wasn't tried with quick taps. T-12994 does so, with a time written for each press.

**Decided by the coordinator, 12-25:** the moves are built without the hop. The page's row for building "as designed" asked that turn, hop, fade and our renderer's turn all move; the other three did, and
they are what Dice and the coin need. The hop stood still on the iPhone.

**Also decided by the coordinator, 12-25:** no fifth run with the probe. In T-12994 the real Dice, drawn with moves, has to keep drawing on the iPhone, roll after roll. That shows
whether iOS puts up with it, not how much memory it takes. My advice: try it with four dice too, for run 4 never got to them. And a film of each roll, shown to the Investors before Dice changes.
{% endraw %}

</div>
