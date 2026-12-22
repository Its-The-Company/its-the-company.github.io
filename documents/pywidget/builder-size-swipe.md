---
layout: "default"
title: "Swiping between a widget&#x27;s sizes in the Builder (T-11769)"
section: "documents"
description: "The ringed layer moves. Everywhere else, a swipe turns the page. This replaces frame 06&#x27;s rule in builder-editing-room.md. A touch is decided once, in screen points."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/builder-size-swipe.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 62 · Tue Dec 22</span><span><code>pywidget/docs/design/builder-size-swipe.md</code></span></div><h1>Swiping between a widget's sizes in the Builder (T-11769)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-12-22. Design note for T-10087. **Status: reviewed by Maren, 2026-12-22; ready to build. Nothing here is built or run**, and the finger's times are modelled (minimum-jerk curve, 60 reports a second). Swift paths are under `pywidget/ios/` at f74becd190; points are the iPhone 17e's.

## What the Investor asked

an Investor, #503 c7792628734, 9:16 PM ET 12-16, testing Build 22:

> "swiping between widget sizes should be continuous– currently it snaps between sizes, which makes it less clear when the swipe is registered, vs. when a user is tapping on a layer. If possible, a swipe should register more easily, even if the swipe begins from within the widget’s preview."


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What the Investor asked, scrolls sideways" style="--tw:631px" markdown="1">

| His words | Answer |
|---|---|
| "continuous" | The page follows the finger from 8 points, then glides |
| "less clear when the swipe is registered" | Under 8 points, a tap; from 8 the page moves and nothing is chosen |
| "register more easily" | 44 points turn the page, as today; 20 while still moving |
| "from within the widget's preview" | Yes; on the chosen layer, ringed, only a quick swipe (a slow one moves it) |

</div>


## How it is today

- Nothing moves until the <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span>, which turns the page from 44 points (`App/Builder/BuilderStagePages.swift:102`).
- Only the stage's empty part turns it: from 8 points, a finger on a layer moves and saves it (`App/Builder/BuilderCanvasModel.swift:1530`), and a new Medium's Text covers 68% of the stage.
- No tap takes a ring off (T-10076 isn't built), so one is nearly always there.
- A swipe on Extra Large's stage does nothing: 628 points wide on 358 (an 11-inch iPad's: 608), it rests at neither edge (`BuilderStagePages.swift:113`), and one finger can't pan it (`BuilderCanvasModel.swift:1356`). The name strip still turns it.

## Decision 1: what a finger on the stage does

**The ringed layer moves. Everywhere else, a swipe turns the page.** This replaces frame 06's rule in [`builder-editing-room.md`](builder-editing-room.html). A touch is decided once, in screen points.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Decision 1: what a finger on the stage does, scrolls sideways" style="--tw:923px" markdown="1">

| The finger goes down on | and then | It is |
|---|---|---|
| anything but a handle | lifts within 8 pt | a tap, as today |
| the empty stage, or an unringed layer | goes 8 pt, more sideways than up or down | a swipe |
| an unringed layer | stays within 8 pt for 0.5 s | picked up: ringed, then moved from 8 pt; a lift before that does nothing more |
| the ringed layer or its handles | within 0.16 s goes 24 pt sideways, or 8 pt and lifts, at least twice as far as up or down | a swipe |
| the same | anything else | moved from 8 pt, resized from 2 pt, as today (a flat start waits up to 0.16 s) |

</div>


A layer inside the ringed one counts as ringed, except to a tap; the widget's own layer never does. Up to <span title="Whether we may and can build it: our rules and banned areas, and a first version Idris can finish by Day 22. A subject off the Investors&#x27; list is noted, not dropped.">Fit</span>, an unringed layer ignores a drag until it turns sideways. Under test (T-10081), with editing off or a page still gliding, every swipe turns the page.

- **In doubt it's a swipe:** a swipe taken for a move changes the design; the other way costs a swipe back.
- **The ringed layer has a quick swipe:** it often fills the widget, and its handles take nearly half the edge beside a Medium. A slower one moves or resizes it.
- **The times.** 0.16 s catches a 150-point swipe of 0.5 s (0.13 would miss 0.4). A layer moved 100 points in 0.5 s still moves; in 0.4, the page turns. A 1.5 s swipe leaves the 8 points in 0.3, before the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span>.
- **Turned down.** Direction alone: no layer could move sideways. A hold before every move: slow. `TabView`: <span title="A second worker who grades the idea without seeing the first worker&#x27;s grades, and records them first.">blind</span> to the ring.

## Decision 2: the page


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Decision 2: the page, scrolls sideways" style="--tw:818px" markdown="1">

| What | Decision | Why |
|---|---|---|
| Following | Pages a screen (iPad: a column) apart move point for point with the finger, from where the swipe is decided (no jump). Only the size coming in is drawn too, a picture from the same drawing | No Python runs; eight live sizes would be slow |
| Letting go | The finger's 44 pt turn one page, or 20 if still moving on at 100 pt a second; moving back as fast, it stays. The rest glides in 0.3 s from the finger's speed, no bounce; the next swipe needn't wait | Half way (195 pt) would refuse swipes that work today |
| Name | It and the dots change at 44 pt; the size and the list, at the lift | An earlier size change removes the view holding the finger |
| Ends | The page gives a third of the way, then returns | No more pages |
| Height | Changes with the glide; until then the page coming in, drawn where it will rest, is cut at the foot | Each new height lays out the whole screen |
| Zoom | Up to Fit (`fitScale`; an expanded Small's is 200%) a swipe turns the page, Extra Large's too (two fingers pan it). Past Fit every such swipe pans, up and down too; at that edge, the next turns the page, shown at Fit | Frame 06's rule, less the dead end |
| Add page, name strip | Both follow the finger. A swipe that starts on a button presses nothing; a tap on the dots glides one page | Buttons take taps |
| Bottom panel, keyboard | The panel takes no swipe. Its open layer, the ring, the keyboard and typed words stay | People compare one layer across sizes |
| Interrupted | A second finger, or the system taking the touch, puts the page back | Never left half way |

</div>


## What a person sees and does

1. Swipe left on the widget: it follows, Medium behind it.
2. At 44 points the name says "Medium". Let go: Medium glides in, its layers below. Move back: Small returns.
3. Tap Title: it's ringed. A drag moves it; a quick swipe turns the page.
4. For another layer, tap or hold it first.

**Without a swipe** (Switch Control, an iPad's keyboard): the name is a menu of the sizes (`BuilderStagePages.swift:245`); a tap beside the dots turns one page.

**VoiceOver:** as today, plus a three-finger swipe that turns the page and says "Medium, size 2 of 8".

**Largest text:** as today, an iPhone's preview starts folded.

**Reduce Motion:** the page follows the finger, then the size fades in over 0.2 s. Apple's accessibility page (`research/inbound/apple/`) asks for both.

## What the design file stores

Nothing: the size shown is the session's. An older app opens the same file.

## Steps to build

After T-10081 and T-10084 to T-10086, and never beside T-10088: they change the same canvas files. Session A first adds `BuilderCanvasModel.pagePosition` (0 is the first size, whole at rest) and `pageNamed` (the name strip's), which B's `BuilderStagePager` reads.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Steps to build, scrolls sideways" data-n="1" style="--tw:692px" markdown="1">

| Step | Files | What |
|---|---|---|
| 1, A | `App/Builder/BuilderStageFinger.swift` (new), `Tests/BuilderStageFingerTests.swift` (new) | Both decisions' numbers, as plain functions |
| 2, A | `App/Builder/BuilderCanvasModel.swift`, `Tests/BuilderStageTests.swift` | `stageMoved`, `stageEnded`, `emptyMoved` and `emptyEnded` ask step 1, with the touch's own time and speed (slow when a test gives none); a timer covers a still finger, at 0.16 and 0.5 s; `touchMoved` changes only inside a ringed layer. The test's drag at line 295 chooses its layer first |
| 3, B | `App/Builder/BuilderStagePager.swift` (new), `Tests/BuilderStagePagerTests.swift` (new) | The pages, glide and fade; the only view that reads the position |
| 4, A | `App/Builder/BuilderCanvasView.swift`, `App/Builder/BuilderStagePages.swift`, `Tests/BuilderStagePagesTests.swift` | Stage and add page in the pager; fingers read in its space, which never moves; every touch taken away reported |
| 5, B | `UITests/BuilderSizeSwipeUITests.swift` (new), `UITests/BuilderLayoutUITests.swift`, `UITests/BuilderCanvasUITests.swift` | Four old drags of an unringed layer tap it first, narrowing `testAShortQuickDragMovesAPieceAcrossAndDown` |
| 6, A | `documents/app/builder-canvas.md`, [`pywidget/docs/design/builder-editing-room.md`](builder-editing-room.html) | Frame 06's rule; the numbers, tuned on the company iPhone |

</div>


## Test plan

On screen (step 5):

- **The likeliest mistake, a swipe that edits:** tap the Text, swipe twice, `.fast`, from its middle. Two pages turned, the Text unmoved, Undo off.
- Nothing ringed: a swipe from inside the preview turns to Medium and rings nothing; a tap there only rings the Text.
- Stopped before the lift, 30 pt goes back and 60 turns.
- A drag after 0.7 s moves an unringed layer; after 0.2 s, the ringed one.
- A right swipe on Small stays in the Builder; one from an add button adds nothing; typed words survive one (use the preview's handle first, or typing folds it).

Unit, by step:

- 1: each number, on both sides.
- 2: at 0.5 s a still finger picks up a layer; its lift saves nothing and plays no Board. A ringed Row moves by its Text. The position at every step of a finger; whole after a cancelled touch, a second finger, or its size removed. Extra Large (red today) and an expanded Small turn at Fit; past it a finger pans first.
- 3: the page coming in reports no frames and is hidden from VoiceOver; Reduce Motion never glides.
- 4: `BuilderCanvasView`'s body doesn't read the position; its types nest at most 40 deep.

XCUITest can't see the page follow; a recording must.

## Open questions

None for the Investors. The build's notes say to tap or hold a layer before dragging it. T-10076 follows in the same copy, before testers get it: only that removes a ring. Unproven: a three-finger swipe reaching the stage's element; step 4 tests it, else each layer takes it.
{% endraw %}

</div>
