---
layout: "default"
title: "Which layer is in front (T-7268)"
section: "documents"
description: "The list turns round. On 12-04 we told him &quot;a piece further down the list is drawn in front&quot; (#325 c7418269752). That is today&#x27;s list. The one promised there has its front at the top: you see that first, and Move\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/builder-layer-order.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-layer-order.md</code></span></div><h1>Which layer is in front (T-7268)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-22. **Status: ready to build; read by Idris**, "Resting over a background" too (2026-12-23). Swift was only read, on main at 7a13b89998; "tried" means its Python. Bare names are in `pywidget/ios/App/Builder/`, short paths in `pywidget/ios/`.

## What the Investor asked

an Investor, #325 c7418235410, 11:58 AM ET 12-04, then c7418336681, 12:02 PM:

> "My understanding is that “layers” refer to the z-component of widget UI elements—is this understanding correct? Please correct me if I’m wrong. If so, do you have current plans to visualize the layer order and move the components between them? If not, I think this should be worth investigating for an intuitive interface"

> "“Move earlier” and “Move later” is confusing; moving layers should be phrased as “Move forward” or “Move backward” or the like to make more sense in this context"

**The list turns round.** On 12-04 we told him "a piece further down the list is drawn in front" (#325 c7418269752). That is today's list. The one promised there has its front at the top: you see that first, and Move forward moves a row up.

## How it is today


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How it is today, scrolls sideways" style="--tw:554px" markdown="1">

| He asked | Today |
|---|---|
| Are layers front and back? | Mostly; not in a Row or Column. Corner layers are drawn over all (`pywidget/python/pywidget_builder/compiler.py:1862`, tried) |
| Show the order | Half: the list has it, back first, unsaid (`BuilderCanvasModel.swift:1738`). The ring is whole, covered or not (`BuilderCanvasView.swift:553`) |
| Move components between layers | By menu; a drag on the widget also brings a layer to the front (`BuilderDrop.swift:105`) |
| Move forward, Move backward | No |

</div>


- A tap goes by the file (`BuilderCanvasModel.swift:1534`), so it can miss a corner layer.
- An Animation from a list (Dice) stacks its layers (`pywidget/python/pywidget_builder/blocks/animation.py:211`, tried) but takes no new one (`BuilderMoves.swift:91`).
- Edit with AI isn't told the order (`App/AIEdit/AIEditBuilder.swift:179`).

## One order

**Yes: where layers lie over one another, the top of the list is the front.** Elsewhere it follows the eye:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: One order, scrolls sideways" style="--tw:790px" markdown="1">

| Group | Its rows | Its moves |
|---|---|---|
| The widget, Layers, Button, Board's cell, Animation from a list, List with axis layered or grid (T-9933) | front to back | Bring to front, Move forward, Move backward, Send to back |
| Column; List with axis horizontal, each item a column | top to bottom | Move up, Move down |
| Row; List with axis vertical, each item a row | left to right | Move left, Move right |
| Animation of its layers | first to last | Move earlier, Move later: moments in time |
| Layers not drawn: Animation of pictures, Button that refreshes | the file's, unsaid | none |

</div>


- A group's row says it: "4 inside · front to back".
- Corner layers come first: "Top right corner, always in front". No grip, none of the four. "Inside" and places count this size's layers; places without corners.
- `BuilderStackOrder` answers for rows, the note of hidden layers, menus, Add, VoiceOver, taps and drops. It names every kind: none is a default.

Turned down: reversing every group (a Column reads upside down).

## Decisions


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Decisions, scrolls sideways" style="--tw:923px" markdown="1">

| | Decided | Why |
|---|---|---|
| 1. Menus | These moves come first (`.menuOrder(.fixed)`). The Move menu dims what changes nothing at this size; a row's long press and VoiceOver leave it out | Apple's rule for each |
| 2. One step | Past the next layer shown at this size | Else nothing visible happens |
| 3. Its place | "2 of 3 from the front" (the top, the left; "Frame 2 of 3") starts the open layer's line. None when alone | Its neighbours aren't on screen |
| 4. Its ring | Dashed where a layer in front lies over it, gaps in the surface colour. A layer's frame decides: a Text's empty edges and layers inside a group count; a Space or a group with no background doesn't. "Behind Sea" names the nearest | Outlines of what's in front would look chosen too |
| 5. On the widget | A tap takes what is drawn in front, corners too; any other finger in the ring, but never the widget's own, counts as on the chosen layer, covered or not ([`builder-size-swipe.md`](builder-size-swipe.html)). Whatever is in front of it where the finger goes down takes no drop and starts no Row until the finger has left it: a group with all it holds, background or not. Dragged in its own stack (nested too) or Animation, a layer rests where it's let go and keeps its order; in another it lands in front, placed as today. In a Row, a Column or a List's item laid out like one, the middles decide; the finger's rest makes a Row only in a Column, or in a List's item laid out as one (next section) | You take what you see; what is ringed moves |
| 6. Groups | Front means of its group; Move out of this Layers lands just in front of it. A linked copy moves as one; inside it, no grips or moves ([`linked-components.md`](linked-components.html)) | Drawn as one |
| 7. List, Board, Animation from a list | A move changes every item, cell or frame | They share one set of layers |
| 8. One size | One order at every size; the menu and drag say so | `by_size` refuses `children` (tried) |
| 9. Other words | "Move into the Column behind" (in front, above, below, to the left, to the right). In a stack, Move to… lists each layer shown, front first, no corners: "at the front", "behind Title"; Add says "in front of Title", "at the front of Layers: Tide" | "Next" says nothing in a stack |

</div>


## Resting over a background

A rest is a finger still for 0.6 s with a layer on it. Today it makes a Row of that layer and any other under the finger, a background too (`BuilderDrop.swift:95`).

**A rest makes a Row only in a Column** (or a List's item laid out as one). Everywhere else it changes nothing. T-12092 builds this, as step 6.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Resting over a background, scrolls sideways" style="--tw:960px" markdown="1">

| The finger rests over | What lights | Let go |
|---|---|---|
| A layer in a Column, wherever the dragged one is from | At 0.6 s that layer, whole, in place of the bar across; past 4 points, the bar again | A Row of the two, the dragged one on the finger's side |
| A layer in a stack: a background, a card, a second Text | No change: the whole stack, or a corner | As without the rest (5) |
| A layer in a Row | No change: the upright bar | Beside it; today, a Row in the Row |

</div>


So the bar across is the sign. A Button or another group under the finger takes the layer in, and its own kind decides. A Button never takes a Button or a Board: held over a Button in a Column, either goes beside it, as today.

**Why.** A rest is for what moving can't say. In a Column that is "beside"; in a Row, moving says it; in a stack, where a layer can be let go anywhere (T-7107, step 1), the finger shows the place and stops there to aim. The Row made there also comes out wrong: it goes to the middle, and a layer that had been moved stays off its place by as much (tried).

No size is measured, so every widget size and text size gives one answer. Turned down: a limit on size, which nobody could see coming; sparing only Shapes and Pictures, since a dot beside a Text is wanted.

**A Row on purpose in a stack,** as today: Move, "Wrap in a new row" on one layer, then drag the other onto it. VoiceOver needs no rest: it does both with its moves.

**Today's tests.** `testHoldingOverAPieceWrapsTheTwoInANewRow` (`Tests/Core/BuilderDropTests.swift:116`) rests in a Column and stays as written. `testASlowDragNeverHoldsAndAStillFingerDoes` (`Tests/BuilderCanvasTests.swift:246`) changes: over a Text on the widget its still finger makes no Row; once both Texts are in a Column, it makes one. Do its slow drag in the Column too: on the widget no drag can make a Row any more, so a check there could never fail. New: the same rest in a List's item laid out as a Column makes a Row, and in one laid out otherwise makes none; after a rest over a Shape that fills the widget, one that fills its Layers, a card, a second Text, or a layer in a Row or a Button, the layer lands as without it; so it does at every point of the grid test (`:183`) outside a Column.

## What a person sees and does


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: What a person sees and does, scrolls sideways" data-n="1 2 3" style="--tw:198px" markdown="1">

| 01 The list | 02 Dragging | 03 Behind |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 6: What a person sees and does, scrolls sideways" data-n="1 2 3" style="--tw:198px" markdown="1">

| 04 In front | 05 In a Column | 06 Largest text |
|---|---|---|
|  |  |  |

</div>


`builder-layer-order/draw.py` draws these, dark too, and names the SF Symbols.

1. "Layers at Medium": the refresh button, the Column ("2 inside · top to bottom"), the sea, the moon.
2. Tap Moon: "3 of 3 from the front", its ring dashed under the sea.
3. Move, "At every size": the four, two dimmed, then today's others.
4. Move forward: over the sea, ring whole, "2 of 3 from the front".
5. Open the Column: "Top to bottom"; Time says "2 of 2 from the top".

**Dragging a row**

- While editing, a grip replaces each chevron. The <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> row says its new place, the heading "Order at every size"; that group's line turns accent. Its layer is ringed, not opened (never set `selection`).
- Upper half of a row: before. Lower half: after, or first inside an open or empty group. A corner layer: the front. Under the last row: the back. To land after an open group that ends another, fold it.
- 0.6 s over a closed group opens it. A dragged group folds. The list scrolls near its ends. No room opens where a row can't go. One redraw, one Undo, at the drop.
- Turned down: a long press (the menu's), SwiftUI's `onMove` (one flat list).

**VoiceOver** reads "Shape, Moon, 3 of 3 from the front, behind Sea", has each move as an action, then says "Moon moved. 2 of 3 from the front"; it skips the grip. **Largest text:** the grip goes over its row's name. **Reduce Motion:** rows jump.

## What the design file stores

Nothing new: `children` keeps its order. An older app lists it back first.

## Steps to build

Session A takes 1, 6, 2, 3; B takes 5, then 4. Testers get 1 and 2 in one build, with 6 if it is ready. **2 is never built beside T-11475, T-9994, T-11845 or T-12003**: the same files.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: Steps to build, scrolls sideways" style="--tw:830px" markdown="1">

| Board line | Files | After |
|---|---|---|
| 1. Keep a dragged layer's place (5) | `BuilderStackOrder.swift` (new) and its link `Core/Sources/PyWidgetCore/BuilderStackOrder.swift` (new), `BuilderDrop.swift`, `BuilderMoves.swift`, `BuilderCanvasModel.swift`; `Tests/Core/BuilderStackOrderTests.swift` (new), `Tests/Core/BuilderDropTests.swift`, `Tests/BuilderCanvasTests.swift`, `Tests/BuilderResizeSettleTests.swift`, `Tests/BuilderAnimationLayersTests.swift`; `documents/app/builder-canvas.md` | T-10081, T-10087, T-10088 |
| 2. List layers front to back (1–3, 6–9) | `BuilderMoves.swift`, `BuilderCanvasModel.swift`, `BuilderLayerRow.swift`, `BuilderRowFacts.swift`, `BuilderAddPopover.swift`, `Localization/Localizable.xcstrings`; `Tests/Core/BuilderMovesTests.swift`, `Tests/Core/BuilderRowFactsTests.swift`, `Tests/Core/BuilderButtonFaceTests.swift`, `Tests/BuilderCanvasTests.swift`, `Tests/BuilderLayerRowTests.swift`, `Tests/BuilderAddConnectTests.swift`, `UITests/BuilderAddConnectUITests.swift`, `UITests/BuilderLayerListUITests.swift`, `UITests/BuilderLayoutUITests.swift`; `scripts/builder_canvas_svg.py`, `documents/app/builder-canvas.svg`, `documents/app/builder-canvas.md`, `documents/app/builder-blocks.md`, [`documents/builder-catalogue.md`](../builder-catalogue.html), [`pywidget/docs/decisions/ADR-008-builder.md`](adr-008-builder.html) | 1 |
| 3. Drag a layer's row | `BuilderListDrop.swift` (new) and its link `Core/Sources/PyWidgetCore/BuilderListDrop.swift` (new), `BuilderListDrag.swift` (new), `BuilderLayerRow.swift`, `BuilderCanvasModel.swift`, `BuilderCanvasView.swift`, `Localization/Localizable.xcstrings`; `Tests/Core/BuilderListDropTests.swift` (new), `UITests/BuilderLayerOrderUITests.swift` (new); `documents/app/builder-canvas.md` | 2, 4 |
| 4. Dash a covered layer's ring (4) | `BuilderRing.swift` (new), `BuilderCanvasView.swift`; `Tests/BuilderRingTests.swift` (new) | 1 |
| 5. Tell Edit with AI the order | `App/AIEdit/AIEditBuilder.swift`, [`documents/app/edit-with-ai-reads.md`](edit-with-ai-reads.html), `pywidget/tests/dsl/test_ai_edit_builder.py` | T-10088 |
| 6. Make a Row by resting only in a Column | `BuilderDrop.swift`, `BuilderCanvasModel.swift`; `Tests/Core/BuilderDropTests.swift`, `Tests/BuilderCanvasTests.swift`; `scripts/builder_canvas_svg.py`, `documents/app/builder-canvas.svg`, `documents/app/builder-canvas.md` | 1 |

</div>


- **1** also says what lies over a layer, for 2 and 4, and lets an Animation from a list take layers.
- **2** is one change, else Move forward sends a row down. Names in code, identifiers and "In the Row" stay.
- **6** asks step 1's `BuilderStackOrder` which groups run top to bottom.

## Test plan

All run as `land:xc` on the MacBook, 5 as `land:host` too. Merges run no UI tests: 1 to 3 run theirs on the iPhone 17e Simulator.

- **1:** each kind's order; the back layer, dragged on the widget, inside a Layers and wholly covered, moves but keeps its order. `Tests/BuilderResizeSettleTests.swift:246` reorders by a named move, not a drag. UI: BuilderSizeSwipeUITests, BuilderCanvasUITests, BuilderLayoutUITests.
- **2, the likeliest mistake: one place still the other way round** (`Tests/BuilderCanvasTests.swift`). Two layers overlap; a corner is written first. After each of the four moves the row has gone the way its word says, drawing and number agree, and a tap takes the front one. UI: BuilderAddConnectUITests, BuilderCanvasUITests, and `UITests/BuilderLayerListUITests.swift:367` and `UITests/BuilderLayoutUITests.swift:374`, whose list now ends with the first Text.
- **3:** every drop above; a group into itself. UI: the five steps, a drag, its Undo, at usual and largest text.
- **4 and 5:** in their board lines. **6:** in its section; no UI test of the Builder rests longer than 0.3 s.

## Open questions

None.
{% endraw %}

</div>
