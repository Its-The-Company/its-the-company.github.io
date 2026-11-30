---
layout: "default"
title: "Widget functions: what a pywidget widget can do, and how far each way has got"
section: "documents"
description: "Every kind of widget animation and every way of building it we have tried or thought of, with its tests, odds, evidence and status; the other widget functions follow."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/write-ups/' | relative_url }}">← Write-ups</a><a href="{{ '/documents/widget-functions.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Catalogue</span><span>Day 40 · Mon Nov 30</span><span><code>documents/widget-functions.md</code></span></div><h1>Widget functions: what a pywidget widget can do, and how far each way has got</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div><p class="lead">Every kind of widget animation and every way of building it we have tried or thought of, with its tests, odds, evidence and status; the other widget functions follow.</p><p class="meta doc-src">Sources: <code>pywidget/docs/research/widget-animations.md</code> · <code>pywidget/docs/research/widget-animation-limits.md</code> · <code>pywidget/docs/research/widget-one-shot-animation.md</code> · <code>pywidget/docs/research/widget-tap-animation.md</code> · <code>ops/plans/feature-catalogues.md</code></p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
One page per hard feature, so nobody has to re-read four research notes to find out where a method stands, and so a
claim can be checked against one place (Jeremy's request of 11-30, ops/plans/feature-catalogues.md). Animation comes
first and in full. The other widget functions have their sections marked **to come**; nothing is written there yet.

Written 11-30 at 5:15 PM ET by Idris (T-6452), from the four animation research notes, the board lines named in each
entry and the Investors' recorded <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> on animation. Every odds figure is the research note's own, cited where it
appears; where a note gives no figure, the entry says so. Nothing here goes past its evidence.

## Status key

Each method has exactly one of these five words.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Status key, scrolls sideways" style="--tw:498px" markdown="1">

| Status | What it means here |
|---|---|
| **idea** | Thought of, read in Apple's pages, or proven only at a desk (a program on a Mac, or still pictures in unit tests); not yet in the app or a test widget. |
| **being built** | An open board line is building it into the app, a premade or a test widget. |
| **works in the Simulator** | Plays in a widget on the iPhone Simulator's Home Screen. |
| **seen on a phone** | An Investor has seen it play in a widget on an iPhone, from a TestFlight build. |
| **ruled out** | Not to be used: against Apple's rules, unable to do this kind of animation, or worse than another way. |

</div>


No entry is at **works in the Simulator** today, and that is not an oversight: the iPhone 17e Simulator's Home Screen
does not redraw a ticking clock text (measured 11-27, widget-animation-limits.md), and the newer tap method has not
been placed in a Simulator widget yet. Animation is judged on a phone.

## Animation at a glance

Animation is feature line **T-5797** (Widgets animate smoothly within what Apple allows). Kinds down the side, methods
across the top; "-" means the research does not pair that method with that kind.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Animation at a glance, scrolls sideways" style="--tw:1783px" markdown="1">

| Kind | Frame flipbook (a delay for each frame) | Timer mask | Clock-hand rotation | Step clock / step masks | Apple's change animation | Apple's clock and progress views | Others |
|---|---|---|---|---|---|---|---|
| Looping | - | **seen on a phone** | ruled out | - | ruled out (no loop) | idea | symbol effects: idea; entries seconds apart: ruled out |
| One-shot, started by a tap | **being built** | - | - | idea | idea | idea (a wipe) | Live Activity: idea; symbol effects: idea; result underneath: ruled out; Control widgets, animators, entries seconds apart: ruled out |
| Timed (changes with the time) | - | - | - | idea (started by a refresh) | idea (entry to entry) | idea | entries seconds apart: ruled out |
| Depends on where it is tapped | **being built** (one per button) | - | - | - | - | - | not researched |
| On a data change | - | - | - | - | idea | - | - |

</div>


Rules that hold for every kind, from Apple's pages as the research quotes them:

- **Two seconds at most** for any widget animation: "Animations in widgets and Live Activities have a maximum duration
  of two seconds" (Apple, "Animating data updates in widgets and Live Activities"). Loops built from ticking clock texts
  are not animations in that sense and run on.
- **Always On shows a still picture**: "the system doesn't perform animations to preserve battery life in Always On"
  (same page). Our loops show their first frame there; one-shots should show the result.
- **Public APIs only** (App Review Guideline 2.5.1, "Apps may only use public APIs"), which is why the clock-hand
  rotation below is ruled out.
- **Reloads**: Apple does not count "The widget performs an animation" or a tap on a widget's button against a widget's
  refresh budget ("Keeping a widget up to date"). The budget limits how often frames can be replaced, not how a loop
  plays (widget-animations.md s3).
- **Smooth over stepped**: the Investors' standing direction (11-16, log/rulings.md) is that widget animations aim for a
  smooth, continuous in-and-out; a stepped flipbook is kept for uses where steps are wanted, such as a dice tumble.

## Looping animations

An animation that runs for as long as the widget is on screen, such as a circle that breathes in and out.

### Timer mask (frames uncovered by ticking clock texts)

- **How it works:** each frame is covered by a ticking clock text, `Text(date, style: .timer)`, drawn in a font we make
  in code whose digits are solid boxes for some seconds and blank for the rest. The box uncovers its frame for its turn,
  and every frame's clock counts from one shared date (2026-01-01), so the loop is the same on every widget and a reload
  does not restart it. Frames are stacked in two half-stacks over a plain last frame, so a clock that redraws late
  leaves the previous frame showing, never a gap. It needs no reloads while it runs.
- **How it was tested:** at a desk, TimerMaskRenderTests (pywidget/ios/Tests/TimerMaskTests.swift) check that the
  frame on top is the planned one at every sampled moment. On the Simulator's Home Screen, AnimationLimitsTests
  (pywidget/ios/UITests/AnimationLimitsTests.swift), run 11-26 to 11-30 (logs ops/runs/xcodebuild-20261127-070715.log,
  xcodebuild-20261129-230822.log and two more in scratch copies): up to 301 clock texts in one widget drew with no
  blank frame, and 1,201 drew with the breathing frame when the <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span> was raised for one run; the loop could not be
  seen moving there, because that Simulator does not redraw clock texts. The shapes in the test widget: LoopFramesTests
  (pywidget/ios/Tests/LoopFramesTests.swift) and pywidget/tests/widgets/test_testflight_animation.py, green in jobs
  J-20261130-1137-land-chk-a5ab71-2-032967 and J-20261130-1202-land-chk-a5ab71-1-045d67. On a phone: Evan watched the
  Test: Animation widget of TestFlight build 10 on his iPhone on 11-30 (reported 8:02 AM ET) and saw its loops play on
  the Home Screen and the Lock Screen, not yet smoothly, at the 5 frames a second it was built with (2 a second for
  the Lock Screen circle). That is a report, not a measurement: no frame rate, gap count or memory figure came with it.
- **Odds:** no percentage in the research. App Review risk: rated **Medium, provisional** (widget-animations.md s2.6:
  every API is public, but Apple does not describe a clock text as a frame mask; the store text and review notes will
  say how the widgets move, T-5831). The research recommends it as the only public-API way to a free-running loop
  (widget-animations.md s4).
- **Evidence:** pywidget/docs/research/widget-animations.md (M6), pywidget/docs/research/widget-animation-limits.md
  ("Limits"), pywidget/ios/Shared/Animation/TimerMaskView.swift, pywidget/ios/Shared/Animation/TreeAnimation.swift,
  pywidget/ios/scripts/make_mask_fonts.py, pywidget/widgets/testflight/animation.py, documents/app/testflight-test-widgets.md.
- **Status:** **seen on a phone** (at 5 frames a second). The 30 and 60 frames a second setting is **being built**
  (T-6330: the test widget plays 5, 30 or 60 a second, chosen in its settings; not yet seen on a phone).
- **Board lines:** T-5640 (the method and its limits), T-5662 (Test: Animation widget), T-4578 (breathing shapes),
  T-4579 (pulsing launcher tile), T-6330 (frame rate), T-5829 and T-5830 (the Pro Animation component, back end and
  Builder block), T-5831 (store and review words), T-5635 (the research).

### Timer mask with known frames (a font per frame slot)

- **How it works:** instead of one mask font over any pictures, the frames themselves are drawn into fonts, one font
  per frame slot, so a few clock texts loop a long animation. A video's account of the method reports a 30 s loop at
  8 frames a second on 17 clock texts; that is its author's claim, not our measurement.
- **How it was tested:** not built or tested.
- **Odds:** none given. Not recommended for a person's own video, since it would need fonts made on the phone; kept
  as an option for the company's own premades (widget-animations.md s4).
- **Evidence:** pywidget/docs/research/widget-animations.md (M6, point 5, and s4).
- **Status:** **idea**.
- **Board lines:** T-5640, T-5797.

### Sub-second clock precision

- **How it works:** Apple's newer timer format (iOS 18) has a setting for "The smallest time interval between display
  updates", which can be set below a second. A clock text that updates more often than once a second might let the
  timer-mask loops step more finely.
- **How it was tested:** not tried.
- **Odds:** none given; named as a lead for the frame-rate work (widget-tap-animation.md, "Clock texts").
- **Evidence:** pywidget/docs/research/widget-tap-animation.md (merging with T-6408).
- **Status:** **idea**.
- **Board lines:** T-6330, T-6408.

### Clock-hand rotation (private API)

- **How it works:** a hidden WidgetKit modifier turns a view on a fixed period with no reloads; Apple's clock widget is
  said to use it, and spinning large pie slices with it gives a flipbook. It is not public: it is absent from Apple's
  documentation and from WidgetKit's public interface in the iOS 27.1 SDK.
- **How it was tested:** not built and not tested, on purpose.
- **Odds:** none; never to ship. App Review Guideline 2.5.1: "Apps may only use public APIs".
- **Evidence:** pywidget/docs/research/widget-animations.md (M7, s2.7).
- **Status:** **ruled out**.
- **Board lines:** T-5635, T-5797.

### Apple's change animation, as a loop

- **How it works:** Apple's transitions play when a widget's content changes; they cannot repeat on their own. Changes
  come from timeline entries "at least about 5 minutes apart", from reloads or from taps, so this gives one animation of
  at most 2 s per change, not a loop.
- **How it was tested:** read from Apple's pages; nothing to test for looping.
- **Odds:** none; it cannot loop.
- **Evidence:** pywidget/docs/research/widget-animations.md (s2.1, s3).
- **Status:** **ruled out** for looping (it is the main method for data changes, below).
- **Board lines:** T-5635.

### Apple's clock and progress views, as a loop

- **How it works:** a ticking clock text and a progress bar or ring that fills over a time range update themselves
  "without reloading your widget". A loop would come from filling rings and bars under cut-out shapes, restarted by
  timeline entries.
- **How it was tested:** not tested as a loop. How often the progress view redraws is not measured.
- **Odds:** none given.
- **Evidence:** pywidget/docs/research/widget-animations.md (M5, s2.5).
- **Status:** **idea**. The breathing shapes that were built use the timer mask instead.
- **Board lines:** T-4578, T-5640.

### SF Symbol effects, repeating

- **How it works:** a symbol can bounce or pulse by a symbol effect. Apple's widget page says only that symbols animate
  with default transitions when they change; no page says a repeating effect plays in a widget.
- **How it was tested:** not tested.
- **Odds:** none given.
- **Evidence:** pywidget/docs/research/widget-animations.md (M3).
- **Status:** **idea**.
- **Board lines:** T-5640.

### Timeline entries seconds apart

- **How it works:** one timeline entry per frame, each a few seconds or less apart.
- **How it was tested:** not tried; Apple asks for entries "at least about 5 minutes apart" and promises no timing.
- **Odds:** none; not dependable.
- **Evidence:** pywidget/docs/research/widget-tap-animation.md (route 9), widget-one-shot-animation.md (idea 5).
- **Status:** **ruled out**.
- **Board lines:** T-6408.

## One-shot animations, started by a tap

An animation that plays once when the person taps a button in the widget and rests on a final picture, such as a dice
that tumbles and lands on its number. Jeremy asked for a general way to do this on 11-30; it is the newest work here.

### Frame flipbook with a delay for each frame (the tap flipbook)

- **How it works:** the button adds one to a play count the widget keeps, and the system redraws the widget. Every
  frame of the animation is tied to that count, so when the count changes every frame arrives anew, each after its
  own delay (frame 1 at 0.125 s, frame 2 at 0.25 s, and so on), and each is masked out when the next arrives; the last
  frame stays. No clock and none of our code runs while it plays; it is built only from pieces Apple documents for
  widgets (a view tied to a value, a transition, a delayed animation), though Apple never shows them combined. Up to
  2 s of any drawn frames, opaque or see-through.
- **How it was tested:** at a desk on a Mac, live: pywidget/ios/scripts/tap_animation_desk_check.swift drew flipbooks
  of 6, 12 and 60 frames and sampled them every 40 ms (11 ms at 60 frames) on 11-30, 4:35 to 4:40 PM ET, exit 0 each:
  one frame at a time, each on time (at 60 frames, every frame within 36 ms of its moment, 99% within 24 ms), resting
  on the last frame, no replay on an unrelated update, a whole play for a count that rose by 1, 2 or 3 or fell by 4,
  and a clean restart on a tap mid-play. Seven deliberately broken versions each failed the check for their own
  reason (4:39 to 4:43 PM ET). On the iPhone Simulator, TapAnimationTests (pywidget/ios/Tests/TapAnimationTests.swift)
  ran 7 tests with 0 failures in job J-20261130-1559-land-chk-a5ab71-2-45ab3a; those are still pictures, not a live
  play in a widget. Reviewed by Pernille, who passed it on 11-30.
- **Odds:** a drawn-frame one-shot after a tap in 1.0, **about 75%**; the tap flipbook working as designed on an
  iPhone Home Screen, **about 70%**; on the Lock Screen, **about 60%** (widget-tap-animation.md, "Odds for 1.0"). If it
  plays as designed on a phone, the first goes to about 90%.
- **Evidence:** pywidget/docs/research/widget-tap-animation.md ("General approach", "What the desk proved"; merging
  with T-6408), pywidget/ios/Tests/TapAnimationTests.swift, pywidget/ios/scripts/tap_animation_desk_check.swift.
- **Status:** **being built**: the dice roll and coin flip premade (T-6450) is the first widget to use it, for a
  TestFlight build. It has not been seen on a phone.
- **Board lines:** T-6408 (the research), T-6450 (dice and coin flip), T-6385 (the premade it animates), T-5797.

### Step clock (Apple's iOS 18 timer, one clock per frame)

- **How it works:** each frame after the first is covered by a one-second countdown that ends at the frame's moment,
  in our mask font, where only a zero is a solid box. Apple documents that this timer shows zero once it is past its
  end, so the cover is clear before the frame's moment and solid for good after it: the frame appears and stays, and
  after the last frame nothing changes again. Its frames stack, so it suits opaque frames; it can run longer than 2 s.
- **How it was tested:** at a desk on a Mac, tap_animation_desk_check.swift parts 1 and 2 (11-30): the timer read as
  Apple documents before, during and long after its interval, and a 4-frame, 2 s stack showed frames 0 to 3 in turn and
  frame 3 an hour and a day later. Still pictures of the same in TapAnimationTests, green in
  J-20261130-1559-land-chk-a5ab71-2-45ab3a. A broken version on the old looping clock failed, as it should.
- **Odds:** if the tap flipbook fails on a phone but the step clock plays, a drawn-frame one-shot stays at **about
  70%** (widget-tap-animation.md, "Odds for 1.0").
- **Evidence:** pywidget/docs/research/widget-tap-animation.md (route 2, "Clock texts").
- **Status:** **idea** (desk-proven; kept as the fallback and for animations longer than 2 s).
- **Board lines:** T-6408, T-6412.

### Step masks (the older clock, `Text(timerInterval:)`)

- **How it works:** Jeremy's idea of giving each frame its own start instead of one looping interval, built on a clock
  text that counts within an interval. Each frame switches on at its own moment and never off, so the stack rests on
  the last frame. The clock's stop at its end is seen, not stated by Apple.
- **How it was tested:** pywidget/ios/scripts/one_shot_desk_check.swift on a Mac, green on 11-30 at 12:59 PM and again
  at 1:11 PM ET; with the looping clock swapped in it failed 7 of 10 samples, as it should. OneShotPlanTests and
  OneShotRenderTests (pywidget/ios/Tests/OneShotAnimationTests.swift) ran on the iPhone Simulator in job
  J-20261130-1419-land-chk-a5ab71-6-39b94f: 3 tests, 0 failures, and an iOS still picture showed the countdown stopping
  at zero.
- **Odds:** a drawn-frame one-shot by this route, **about 45%** (widget-one-shot-animation.md, "Odds"), set before the
  tap flipbook and step clock were found.
- **Evidence:** pywidget/docs/research/widget-one-shot-animation.md (ideas 1 to 3), pywidget/ios/Tests/OneShotAnimationTests.swift.
- **Status:** **idea**, superseded by the step clock, which rests on Apple's stated behaviour (widget-tap-animation.md
  ranks it third).
- **Board lines:** T-6386 (the research), T-6412 (the build, open), T-5797.

### Step masks with Apple's change animation

- **How it works:** the stepped tumble supplies the drawn frames, and the result arrives with one of Apple's transitions
  for smooth motion.
- **How it was tested:** not tested as a pair.
- **Odds:** ranked first in widget-one-shot-animation.md ("Ranked"), with no separate percentage; later overtaken by the
  tap flipbook.
- **Evidence:** pywidget/docs/research/widget-one-shot-animation.md (idea 7).
- **Status:** **idea**.
- **Board lines:** T-6386, T-6412.

### Apple's change animation alone

- **How it works:** when a tap gives the widget a new picture, the system animates from the old picture to the new one
  with SwiftUI's transitions: a spin, a slide, a fade or a rolling number, once, up to 2 s. It moves things between two
  states; it cannot play a sequence of drawn frames. The tap flipbook is this same mechanism with a delay and a mask per
  frame.
- **How it was tested:** read from Apple's pages; not built on its own.
- **Odds:** some one-shot animation after a tap in 1.0, **about 90%** (widget-tap-animation.md; 85% in
  widget-one-shot-animation.md). It is the floor if everything else fails.
- **Evidence:** pywidget/docs/research/widget-one-shot-animation.md (idea 6), widget-tap-animation.md (route 4).
- **Status:** **idea**.
- **Board lines:** T-6386, T-6408.

### A timeline entry at the end that draws the result alone

- **How it works:** a second entry dated just after the animation draws the plain result without the stack of frames,
  switched in with no animation. Tidying, not the animation itself.
- **How it was tested:** not tested; how close to its date such an entry is shown is not measured.
- **Odds:** none given.
- **Evidence:** pywidget/docs/research/widget-one-shot-animation.md (idea 5).
- **Status:** **idea** (part of T-6412's plan).
- **Board lines:** T-6386, T-6412.

### A progress bar that fills once, as a wipe

- **How it works:** a progress view fills over a time range by itself; used as a cover, it could reveal a frame with a
  smooth wipe instead of a jump. Its look (track, tint) is the system's, so it may not make a clean cover.
- **How it was tested:** not tried.
- **Odds:** none given; worth one desk test if the stepped routes look choppy.
- **Evidence:** pywidget/docs/research/widget-one-shot-animation.md (idea 8), widget-tap-animation.md (route 5).
- **Status:** **idea**.
- **Board lines:** T-6386, T-6408.

### A Live Activity started by the widget's button

- **How it works:** the button starts a Live Activity, whose animations follow the same 2 s rules, so a flipbook could
  play there; but on the Lock Screen and in the Dynamic Island, not in the widget that was tapped.
- **How it was tested:** not tried; weeks of work.
- **Odds:** none given.
- **Evidence:** pywidget/docs/research/widget-tap-animation.md (route 6).
- **Status:** **idea**.
- **Board lines:** T-6408.

### SF Symbol effects on a tap

- **How it works:** a symbol bounces or swaps each time a value changes. It moves a symbol, not drawn frames, and no
  saved Apple page says a discrete effect plays in a widget.
- **How it was tested:** not tested.
- **Odds:** none given.
- **Evidence:** pywidget/docs/research/widget-tap-animation.md (route 7), widget-animations.md (M3).
- **Status:** **idea**.
- **Board lines:** T-6408, T-5635.

### The result underneath, each frame switched off after its turn

- **How it works:** each frame is shown only during its own turn, over the result drawn underneath. It needs two clocks
  per frame, and a late redraw shows the result early, spoiling the surprise.
- **How it was tested:** not built; reasoned out against the step masks.
- **Odds:** ranked last of six (widget-one-shot-animation.md, "Ranked").
- **Evidence:** pywidget/docs/research/widget-one-shot-animation.md (idea 4).
- **Status:** **ruled out** (not pursued).
- **Board lines:** T-6386.

### Control widgets

- **How it works:** Control Center, Lock Screen and Action button controls show a symbol and text only, with symbol
  animations for state changes. They are not the widget and have no drawn frames.
- **How it was tested:** read from Apple's pages and the SDK.
- **Odds:** none; not for this.
- **Evidence:** pywidget/docs/research/widget-tap-animation.md (route 8).
- **Status:** **ruled out**.
- **Board lines:** T-6408.

### Phase and keyframe animators, `TimelineView`, `withAnimation`

- **How it works:** each of these needs our code to run while the animation plays, and Apple says the system cannot run
  a widget's code when it draws the widget.
- **How it was tested:** not tried; ruled out from Apple's statements (the research marks this as inferred).
- **Odds:** none.
- **Evidence:** pywidget/docs/research/widget-tap-animation.md (route 10).
- **Status:** **ruled out**.
- **Board lines:** T-6408.

## Timed animations (changing with the time)

An animation or change tied to the clock rather than to a tap: a countdown, a bar that fills by a deadline, a roll at
9:00 with no one tapping.

### Apple's clock and progress views

- **How it works:** a ticking clock or countdown text and a progress bar or ring that fills over a time range update
  themselves, even when the widget's code is not running, with no reloads.
- **How it was tested:** not tested as a feature. The timer-mask loops rest on the same clock text, and those play on a
  phone (above). How often a progress view redraws is not measured.
- **Odds:** none given; documented by Apple.
- **Evidence:** pywidget/docs/research/widget-animations.md (M5, s2.5).
- **Status:** **idea**.
- **Board lines:** T-5635, T-5640.

### Apple's change animation from one timeline entry to the next

- **How it works:** a timeline can hold many future entries, and each change from one entry to the next animates, at
  no extra reload. Apple asks for entries about 5 minutes apart, so this is one animation of at most 2 s about every
  5 minutes.
- **How it was tested:** read from Apple's pages; not built as an animation.
- **Odds:** none given.
- **Evidence:** pywidget/docs/research/widget-animations.md (M1, s2.1).
- **Status:** **idea**.
- **Board lines:** T-5635.

### A one-shot started by a refresh

- **How it works:** the step clock or step masks take their start from a timeline entry's date instead of a tap, so a
  widget can play its animation at a set time with no one tapping. If the new picture reaches the screen late, the
  animation is joined part way; nothing replays.
- **How it was tested:** only the tap-started form was tested at a desk (above).
- **Odds:** none given separately.
- **Evidence:** pywidget/docs/research/widget-one-shot-animation.md (idea 2).
- **Status:** **idea** (T-6412's plan includes a refresh-started play).
- **Board lines:** T-6386, T-6412.

## Animations that depend on where the widget is tapped

A widget hears a tap only through its buttons, toggles and links; it takes no gestures
(pywidget/docs/research/L5-interactivity.md s1). So "where" means which button. No research note studies this kind on its own
yet; the one method below comes from a board line.

### One tap flipbook per button

- **How it works:** the dice roll and coin flip premade has two buttons, Roll and Flip. Pressing Roll tumbles the dice
  and pressing Flip turns the coin, each with the tap flipbook above, before each lands on its result.
- **How it was tested:** not yet; the line's test is a unit test that each press replays the frames once and ends on the
  result.
- **Odds:** as the tap flipbook (above); no separate figure.
- **Evidence:** the board line T-6450; pywidget/docs/research/widget-tap-animation.md for the method.
- **Status:** **being built**.
- **Board lines:** T-6450, T-6385, T-6408.

## Animations on a data change

Added from the research: when a widget's data changes (a reload with new numbers, a new photo), the change itself can
animate.

### Apple's change animation (transitions, rolling numbers, symbols)

- **How it works:** widgets support all of SwiftUI's built-in transitions: a view tied to a value can push, slide or
  fade in when the value changes, numbers can roll up or down, and images and symbols change with a default transition.
  At most 2 s, on iOS 17 and later, which our iOS 18 minimum covers.
- **How it was tested:** read from Apple's pages; not built as a feature.
- **Odds:** none given; documented by Apple. The Pro Animation component card plans it for every widget built with
  that component (widget-animations.md s4 and s5).
- **Evidence:** pywidget/docs/research/widget-animations.md (M1, M2, M3, s2.1 to s2.3).
- **Status:** **idea**.
- **Board lines:** T-5635, T-5829.

## Refresh (to come)

How and when a widget redraws on its own and by a tap. Feature line: **T-4181** (Widgets refresh on their own and by a
tap). To come; nothing written yet.

## Taps and buttons (to come)

What a widget's buttons, toggles and links can do. Feature lines: **T-4181** (refresh by a tap) and **T-4185**
(Launcher widgets open the apps a person chose). To come; nothing written yet.

## Data (to come)

What a widget's script reads and shows, and what the widget does when the script fails. Feature line: **T-4182** (A
failing widget says so and can recover). To come; nothing written yet.

## Sizes (to come)

Every widget size on the Home Screen and the Lock Screen. Feature line: **T-4180** (Every premade widget draws on the
iPhone). To come; nothing written yet.

## Sources

- pywidget/docs/research/widget-animations.md (Wrenna, 11-24): the methods Apple allows, with Apple's pages saved
  under research/inbound/apple/.
- pywidget/docs/research/widget-animation-limits.md (Idris, 11-26 to 11-30): the timer-mask method, as measured.
- pywidget/docs/research/widget-one-shot-animation.md (Idris, 11-30): one-shot ideas and step masks.
- pywidget/docs/research/widget-tap-animation.md (Idris, 11-30; reviewed by Pernille; merging with T-6408): the tap
  flipbook and the step clock.
- pywidget/docs/research/L5-interactivity.md: how a widget hears a tap.
- log/rulings.md: the Investors' animation rulings (11-16, 11-22, 11-30).
- The board lines named in each entry (ops/board.md; finished ones in log/board-archive.md).
{% endraw %}

</div>
