---
layout: "default"
title: "Tap-started one-shot widget animations: two general ways (T-6408)"
section: "documents"
description: "They disagree on which is &quot;the general way&quot;, and this file does not settle it. On a Mac only the flipbook played live, in an off-screen NSWindow (tap_animation_desk_check.swift:511); the step clock and the sign step\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/widget-tap-animation.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 40 · Mon Nov 30</span><span><code>pywidget/docs/research/widget-tap-animation.md</code></span></div><h1>Tap-started one-shot widget animations: two general ways (T-6408)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-11-30. Part of T-5797; follows T-6386 (widget-one-shot-animation.md). Asked by an Investor on #325
(c7288782448, 2:03 PM ET 11-30, log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md): "It is very important that we have a general-purpose fix to the problem
of non-looping, tap-activated animations." Every claim is marked **Apple** (quoted, source at the end), **measured** (ours,
with where), **inferred** (my reading, which Apple does not state) or **not measured**. No Apple page was fetched for
this task: the quotes come from pages saved earlier in research/inbound/ and from the documentation inside the iOS 27.1
SDK on this Mac. Revised the same day after Pernille's review (section "Changed after review").

## Two answers, and where they disagree

Two sessions of mine wrote T-6408 on 11-30 without seeing each other's work, and this file holds both:

- **Session A** (landed on main as 65646adb5a, 3:12 PM ET, and b710092dcb, 4:45 PM ET, after Pernille's review): the
  **tap flipbook** is the general way, with the **step clock** (T-6386's step masks on Apple's iOS 18 timer, whose
  stop at "0:00" Apple documents) as the fallback beyond 2 s. Everything from "In short" to "The one phone check",
apart from the lines marked as added when the two were joined.
- **Session B** (personal/b, 1c37314396, 5:49 PM ET): the **sign step** (the same stack of step masks, on the
  documented sign of an `.offset` text, which changes once and never needs to stop) is the general way. It started
  from a main that had neither the flipbook nor the iOS 18 timer, and argued only against T-6386's
  `Text(timerInterval:)` cover. Section "The sign step (session B)".

**They disagree on which is "the general way", and this file does not settle it.** On a Mac only the flipbook played live,
in an off-screen NSWindow (tap_animation_desk_check.swift:511); the step clock and the sign step were drawn as still
pictures at chosen moments with ImageRenderer (tap_animation_desk_check.swift:205, sign_step_desk_check.swift:48).
The iOS runs are still pictures too, and none has played on a phone. What separates them:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Two answers, and where they disagree, scrolls sideways" style="--tw:1131px" markdown="1">

| | Tap flipbook (A) | Step clock (A) | Sign step (B) |
|---|---|---|---|
| Length | up to 2 s (Apple's animation <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>) | any | any |
| Frames shown | one at a time, so see-through frames work | stacked: frames must be opaque | stacked: frames must be opaque |
| What starts it | a change of the play count the tap's reload brings | dates in the picture (a tap's saved date plus a lead, or an entry's date) | the same as the step clock |
| A late picture | starts late, whole (inferred) | joins part way | joins part way |
| What times the frames | the system's animation clock | the Home Screen redrawing each clock text at its date | the same as the step clock |
| Apple documents | each piece (`.id` with a transition, delays, `identity`, 2 s), never combined | the timer's stop at "0:00" (iOS 18) | the sign: "-" before the date, "+" after |
| Desk check (Mac) | 6, 12, 60 frames live, opaque and see-through; 7 mutants red | a 4-frame stack held for a day | a 4-frame stack right at 11 moments to 30 days; `.relative` mutant red |
| iOS unit tests | TapAnimationTests (still pictures), 7 tests, 0 failures | the same file | OneShotAnimationTests (T-6412) |
| In the app | no (tests and desk script only) | no | **yes: T-6412** |

</div>


**What T-6412 built, and why.** T-6412 built the sign step: `ui.Animation(..., start=)`, `OneShotStack` and
`SignStepCell` in the app, and a Play once row in Test: Animation, without the planned clean-up entry. It did so because session B's research named the
sign step and was the only T-6408 that session knew; it was **not** chosen over the tap flipbook, which that session
never saw. Neither the flipbook nor the step clock is in the app. So the phone check as built can film only the sign
step; settling the disagreement needs the flipbook in the test build beside it (section "The one phone check").

My reading now, with both in front of me (**inferred**, not measured): the sign step and the step clock are one design
with two documented covers, both resting on the Home Screen redrawing a clock text at its date, which only our choppy
loops have shown on a phone. The flipbook is the only route that does not rest on that and the only one that shows
see-through frames, but it stops at 2 s and needs the host to honour delays and a transition inside a mask. Session
A's plan, the flipbook up to 2 s and a clock-driven stack beyond, still reads right to me, with the sign step as a
second candidate cover for that stack. The phone film decides.

## In short (session A)

- **Yes, there is a general way, built only from documented pieces.** I call it the **tap flipbook**. When a tap gives
  the widget a new picture, the system animates the change. For widgets Apple documents tying a view to a value with
  `.id`, so that a change of the value plays the view's transition, animations with a delay, and support for "all
  built-in SwiftUI transitions and animations". So every frame of the animation is a view tied to the widget's play
  count: when the count changes, every frame comes in new, each after its own delay (frame 1 at 0.125 s, frame 2 at
  0.25 s, and so on), and each is masked out when the next one comes, so one frame shows at a time and the last one
  stays. Any change of the count plays: one tap, two taps that reach the widget in one reload, or a count that went
  down. No clock, no loop, and none of our code runs while it plays. Apple caps widget animations at 2 seconds, so a tap
  flipbook is up to 2 s of any drawn frames, opaque or see-through (tested up to 60 of them, 30 a second). Apple shows
  the pieces separately, never combined like this; that is what the phone check is for.
- **Proven at a desk, live, on this Mac:** flipbooks of 6, 12 and 60 frames, with opaque frames and again with
  see-through ones, showed one frame at a time, each close to its planned moment (at 60 frames, sampled every 11 ms,
  every frame came within 36 ms after its moment counted from the change, 99% within 24 ms, typically 11 to 23 ms),
  rested on the last frame, did not replay when the widget updated for another reason, played whole when the count
  rose by 1, 2 or 3 or fell by 4, restarted cleanly on a tap in the middle of a play, and held when the update itself
  came with a 1 s animation, as the system might apply. Seven broken versions ("mutants") each failed the check for its
  own reason. On the way I fixed two faults in the check itself, a misread colour and a sampler that sometimes looked
  away; both are explained below.
- **A second documented way, for animations longer than 2 s or as the fallback: the step clock.** T-6386's step masks
  needed a count-down text that stops at zero, which Apple never stated for `Text(timerInterval:)`. Apple's newer timer
  (iOS 18, our minimum) states it: "When it is past the end, the timer shows `0:00`." Rebuilt on that timer, the step mask
  no longer rests on undocumented behaviour. As built its frames stack, so it suits opaque frames until a second clock
  per frame is added (route 2). Separately, Pernille's iOS run today showed the old count-down stopping at "0:00" in an
  iOS still picture.
- **What only a phone can show:** whether an iPhone's Home Screen and Lock Screen honour each frame's delay and each
  mask's transition as SwiftUI does on the Mac, how smooth it looks, and how long a tap takes to start it. One screen
  recording settles it (section "The one phone check").
- **Odds for 1.0:** a drawn-frame one-shot after a tap, like a dice tumble that rests on its number, about **75%**
  (unchanged by the review; T-6386 had 45%); the tap flipbook itself working on an iPhone Home Screen, about **70%**
  (was 75%: the fix needs one more thing from the host). Details under "Odds".

## Changed after review

Pernille reviewed the first version the same day and found two faults and four smaller points. All are fixed here.

- **M1: a play needed the count to change from odd to even or back.** The first design kept two copies of the frames
  and showed the one matching the count's parity, so two taps that reached the widget in one reload (+2) played
  nothing; she reproduced it going from 1 to 3, and the first version's "played again on the next tap" was overstated.
  Now every frame is tied to the count itself with `.id(play)`, so any change plays, and the desk check plays +1, +2,
  +3 and -4 (part 3 below). Taps that reach the widget in one reload still play once, not once each: the widget sees
  one change.
- **M2: see-through frames showed every earlier frame.** At rest every frame of the visible copy was opaque, so "any
  frames" held only for opaque, full-size frames. Now each frame is masked out when the next one comes, so one frame
  shows at a time, and the desk check runs every case again with see-through frames (part 3b).
- **Smaller points.** "No frames lost to a slow tap" is now marked inferred (Apple does not say when a widget's
  animation clock starts); the script and this doc list the same seven mutants (the first version said four of its
  six); the "`nil` if no such value exists" quote is Foundation's (`DiscreteFormatStyle`), not SwiftUICore's; "iOS 17"
  for widget animation and "cannot run in a widget" for the animators are marked inferred.
- **Found while fixing M2:** the step clock (route 2) stacks its frames the same way. That is now said where it is
  described, with a documented fix (a second clock per frame) that is not built.
- **Odds:** the tap flipbook on an iPhone Home Screen goes from about 75% to about 70%, because the fix adds a
  transition inside a mask, which Apple never shows in a widget; the drawn-frame one-shot stays at about 75%, because
  the fix also removes two failures a phone would have shown (section "Odds").

## General approach

The tap flipbook: how a widget plays any drawn frames once after a tap and rests on the last one.

1. **The tap.** The widget's Button runs its App Intent, which adds one to the widget's play count and returns. Apple:
   "When you return from the `perform()` function, the system reloads the widget's timeline using its timeline
   provider"; "Interactions with a toggle or button always guarantee a timeline reload" [Interactivity]. In pywidget this
   is the Button a widget already has (WidgetButtonIntent, WidgetButtonAppIntent): its action adds one to a count the
   widget keeps (a line of the widget's Python, or later a built-in action), and the tree written before `perform()`
   returns carries that count to the animation node. Two taps that reach the widget in one reload raise the count by 2
   and play once.
2. **The picture.** The new picture holds every frame at once, stacked, frame 0 at the bottom, each in a box of its
   own. Each frame, and a mask on each frame, carries `.id(play)`, the play count. Apple, for widgets: "associate the
   view with the data model using the `id(_:)` view modifier. Finally, add a transition or animation", with its own
   example, `.id(log)` and `.transition(.push(from: .bottom))` [Animating]; `id(_:)` "Binds a view's identity to the
   given proxy value. When the proxy value specified by the `id` parameter changes, the identity of the view ... is
   reset" [SDK]. So whenever the count changes, by 1, by 2 or downwards, every frame and every mask is a new view and
   plays its transition; when the count does not change, nothing plays.
3. **The timing.** Each frame comes in with an opacity transition ("A transition from transparent to opaque on
   insertion" [SDK]) inside a box that carries `.animation(.linear(duration: 1/60).delay(i x T / N), value: play)` (T
   the length, N the frames), so frame i fades in at its turn. Each frame's mask is a rectangle that rests 10,000 points
   to the side, out of the box, and comes in over the frame by an offset transition (the SDK's `OffsetTransition`:
   "Returns a transition that offset the view by the specified amount" [SDK]; `AnyTransition.offset(x:y:)`, used here,
   has no comment of its own); the mask's box has its animation delayed to the next frame's turn, so at that moment the
   mask moves out and the frame is hidden, whatever its transparency. Frame 0 comes in at once, and the last frame's
   mask rests over it and never moves. The last play's frames and masks leave at once: their removal is `.identity`, "A
   transition that returns the input view, unmodified, as the output view" [SDK]. Apple: widgets "animate data updates
   with default animations or SwiftUI animations you choose"; "Widgets and Live Activities support all built-in SwiftUI
   transitions and animations", with Apple's own widget example
   `.animation(.default.speed(0.25).delay(0.5), value: entry.value)`; "To disable animations for a view, including
   default animations, pass `identity` to `transition(_:)`" [Animating] (that link on the page names
   `ContentTransition.identity`; for a view's own transition the SDK's is `AnyTransition.identity`). And `delay` "Delays
   the start of the animation by the specified number of seconds" [SDK].
4. **The play.** When the system shows the new picture, the last play's frames go at once, frame 0 shows, and each
   later frame fades in at its own moment (a 1/60 s fade looks like a cut) as the one before it is masked out. The last
   frame stays: after its fade nothing in the widget changes and nothing keeps running. The next change of the count
   plays it again from frame 0, even in the middle of a play. With a fade longer than a screen refresh, a frame fades
   in over what is behind the flipbook, not over the frame before it, which is cut away at the turn.
5. **The limits.** At most 2 s: "Animations in widgets and Live Activities have a maximum duration of two seconds"
   [Animating]; the design guidelines say "use standard and custom animations with a duration of up to two seconds"
   [HIG]. No animation in Always On: "the system doesn't perform animations to preserve battery life in Always On"
   [Animating], so the widget there simply shows the last frame, the result. That widgets animate from iOS 17 is
   **inferred**: Apple says only "In earlier OS versions, widgets don't animate" [Animating], beside a link to a WWDC23
   session, the year of iOS 17; ours is iOS 18, so nothing here depends on it. With Reduce Motion on we show the last
   frame and play nothing, as our loops show a still frame (TreeAnimation).

Why this counts as general:

- **Any frames.** Each frame is any picture our renderer draws: a pywidget view tree, shapes, text, images, opaque or
  with see-through parts, since only one frame shows at a time (measured, part 3b below). It is a flipbook of
  drawings, not a move between two states.
- **Any rate up to the screen's, any length up to 2 s.** The system's animation clock times the frames, not a once-a-second
  text. Measured at 4, 8 and 30 frames a second (below).
- **Once for each change of the count, then the result.** It plays whenever the play count the widget receives
  changes, by any amount and either way, and at no other time. An update for any other reason (a refresh, new data)
  does not replay it, and a widget placed fresh shows the last frame. It does not play once per tap: taps that reach
  the widget in one reload play once.
- **A slow tap starts it late, not short (inferred).** On the Mac the delays count from the moment the change is
  drawn, so a late update starts the animation late but whole; that a widget's host counts them the same way is my
  inference from how SwiftUI animations start, not stated by Apple and not measured on a phone. T-6386's step masks
  count from a clock date, so a late picture skips their first frames.
- **Cost.** One view and one mask rectangle per frame (a 12-frame tumble is 24 views, 60 frames 120), under the 300 our
  loops allow. After the last fade nothing redraws, and Apple lists "The widget performs an animation" among the cases
  whose reloads it does not count against a widget's budget [Keeping].
- **Where.** Home Screen, every system size (all are interactive [Interactivity]). Lock Screen: circular and rectangular
  widgets are interactive on iPhone, after unlocking ("On a locked device, buttons and toggles are inactive"
  [Interactivity]). StandBy shows the small widget on "the Lock Screen of iPhone in StandBy" [HIG], so a tap there also
  needs the phone unlocked; in low light StandBy draws widgets red-tinted [HIG]. Apple's pages state no exception for the
  Lock Screen or StandBy apart from Always On; **not measured** on either.

The view, as prototyped (`TapFlipbook` in pywidget/ios/Tests/TapAnimationTests.swift; the desk check holds the same):

```swift
ZStack {
    ForEach(0...last, id: \.self) { i in
        let fades = i > 0 && !still, hides = i < last, leaves = hides && !still
        ZStack {
            frame(i)
                .id(play)                                              // a new view for every new count
                .transition(fades ? .asymmetric(insertion: .opacity, removal: .identity) : .identity)
        }
        .animation(fades ? plan.animation(i) : nil, value: play)       // .linear(1/60 s).delay(i T/N)
        .mask {
            ZStack {
                Rectangle()
                    .offset(x: hides ? 10_000 : 0)                     // at rest out of the box: frame i hidden
                    .id(play)
                    .transition(leaves ? .asymmetric(insertion: .offset(x: -10_000), removal: .identity) : .identity)
            }
            .animation(leaves ? plan.animation(i + 1) : nil, value: play)   // moves out at the next frame's turn
        }
    }
}
```

**Longer than 2 s:** the step clock (route 2 below) plays any length on Apple's documented timer and also rests on the
last frame. One animation node can take frames, a length and a play count, and pick the engine by length: the tap
flipbook up to 2 s, the step clock beyond. For 1.0 I would build the tap flipbook first and keep the step clock as the
fallback, both in the test widget for the phone check.

## What the desk proved

**Run:** `pywidget/ios/scripts/tap_animation_desk_check.swift`, a plain program on this Mac (SwiftUI on macOS 27, no
Simulator). Final runs 2026-11-30 4:35 PM to 4:40 PM ET with every sample traced, exit 0 each (load average 4.1 at the
start, 7.0 at the end): the default 6 frames, 12 frames, and 60 frames three times:

1. **Apple's timer, read straight from its format style** (`SystemFormatStyle.Timer`, a 3 s interval): counting down it
   reads "0:03" before its start, "0:03, 0:02, 0:01" inside it (rounded up), "0:00" from the exact end, and "0:00" 0.3 s,
   50 s, a day and 30 days later. Counting up: "0:00" before, "0:03" after. After the end the style's own "next change"
   (`discreteInput(after:)`) is none: by the contract Foundation sets for every such style (`DiscreteFormatStyle`: "or
   `nil` if no such value exists" [SDK]) the text never changes again, so nothing needs redrawing. The step clock's timer
   (one second ending at its date) reads "0:01" up to 1 ms before its date and "0:00" from it; its one change is at its
   date. Drawn by `Text(.currentDate, format:)` and read back by Vision, the text matched the style at all 8 moments
   tried.
2. **The step clock stack** (4 frames over 2 s, on that timer): frame 0 before its start, then frames 0, 1, 2, 3 in turn,
   and frame 3 at 2.25 s, 10 s, 11 s, an hour and a day, at the centre and all four corners.
3. **The tap flipbook, live:** drawn in a window kept off screen and sampled every 40 ms (11 ms for 60 frames), twice:
   3a with opaque frames, 3b with see-through frames (each frame covers half the square, the left half for even frames
   and the right half for odd ones, so a frame left showing would be seen beside the next). Each time: a play (+1), an
   update that is not a play, two taps in one reload (+2), three taps under a 1 s system-style animation (+3), a count
   that went down (-4), a tap 0.5 s into a play, and a play with Reduce Motion:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What the desk proved, scrolls sideways" style="--tw:1723px" markdown="1">

| Flipbook | Each frame's switch against its planned moment, counted from the change | See-through frames | Count +2, +3 (under a 1 s animation), -4 | A tap 0.5 s into a play | Other update | Reduce Motion |
|---|---|---|---|---|---|---|
| 6 frames over 1.5 s (4 a second) | all 52 inside the sample window around their moment (40 ms; 80 where a sample caught a fade) | one frame at a time, at rest and in every play | each plays whole from frame 0, then stays on the last frame | restarts from frame 0 | no replay | last frame at once |
| 12 frames over 1.5 s (8 a second) | all 116 inside their window | one at a time | same | same | no replay | last frame at once |
| 60 frames over 2 s (30 a second, 4 ms fades) | all 1,848 in three runs from 0 to 36 ms after their moment (11 ms samples), 99% within 24 ms, typically 11 to 23 ms, the same for the first frames as for the last | one at a time | same | same | no replay | last frame at once |

</div>


At 60 frames the first version's two-copy design came within 13 ms (its own desk run); this one comes about a display
frame later, the same for every frame, so the frames keep their spacing. My reading (**inferred**): the new views go in
one frame after the change, and the whole play moves with them.

**Mutants, seven, each run against the same check and each red (exit 1), 4:39 PM to 4:43 PM ET:** no delays (`nodelay`:
every frame at once, the last frame from 40 ms); the count's identity cut to its parity, as in the first version
(`parity`: +2 and -4 play nothing and the last play's frame stays); masks that never move (`noleave`: with see-through
frames an earlier frame shows beside the later one, at rest and in every play; with opaque frames it passes, as it
should, which is why part 3b exists); the last play's frames left to fade out instead of going at once (`linger`: the
last play's last frame stays on top into the new play); frame 0 left to the update's own animation (`basefade`: under
the 1 s animation frame 0 fades in and is never seen whole); the step clock counting up instead of down (`countup`:
masks opaque before their date and clear after); the step clock on today's `.timer` text (`timerstyle`: it counts on
past its date, so the cells come and go with its digits and the stack falls back to frames 0 and 2 later). So the check
fails for the right reasons. The script's header lists the same seven.

**Two faults in the check, found and fixed on the way.** A misread colour: the check first read a frame with green
allowed 2 off its 128, over a white background, and in 2 of 13 runs of the unchanged flipbook (3:45 PM to 4:10 PM ET) one
sample at 0.52 s read frame 3 while frame 2 was due. A probe sampling every 4 ms around that turn caught it 3 times in
30 plays, and at that moment the window's layers held only frame 2, at 98.5% of its fade-in, over the white: white
<span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> red by about 4, one frame's step, while green stayed within the 2 allowed. The flipbook was right and the reader
was wrong. The reader now wants green exactly 128, which, worked through for every frame, play and opacity over black
or white, no fade can meet while naming another frame; the background is black; 80 more probe plays, 40 over black and
40 over white, read no wrong frame around that turn. A sampler that looked away: the program samples on the thread
SwiftUI draws on, and in 2 of 6 sixty-frame runs with the new reader (4:23 PM to 4:34 PM ET) a frame came and went with no
readable sample (for 174 ms once, in a run not traced; a 41 ms gap between samples once, against a 33 ms turn), so the
check failed those plays as "never seen", though no sample read a wrong frame. A frame never seen now fails the play
unless no readable sample fell between the frames either side of it for longer than a turn; it is then reported as not
looked at. No frame in the final runs needed that (the largest gap between samples was 24 ms in the 60-frame runs, and
52 ms in the others, whose turns are 125 ms or longer), and all seven mutants still fail.

**iOS unit tests,** `pywidget/ios/Tests/TapAnimationTests.swift`, ran once on the MacBook runner's iPhone Simulator
after T-6386's compile fix (dd39a4901d) was brought into this copy: job J-20261130-1559-land-chk-a5ab71-2-45ab3a, 4:00 PM
to 4:07 PM ET, exit 0, 7 tests executed, 0 failures, on a tree whose app and test files are this commit's. They check the
plan's arithmetic and the 2 s limit; Apple's timer as a pure function (its documented values, and no change after its
end); the step clock drawn before and after its date and the 4-frame stack; and the flipbook at rest, with opaque
frames and with see-through ones (the half the last frame leaves clear stays clear, at any play count and with Reduce
Motion; on the Mac the same check fails against the first version's two-copy design). They are still pictures; no
live-timing test goes into the unit target.

**Designs tried for the fix and set aside** (scratch runs on this Mac before the final ones): erasers, a full-size
`.blendMode(.destinationOut)` layer under each frame inside `.compositingGroup()`, cleared the earlier frames, but the
desk's window capture erased the window's own background with them, so the desk could not show them working; under
`.drawingGroup()` they read right, but that adds an offscreen pass, and Apple's widget pages never mention blend modes.
Luminance masks (`.luminanceToAlpha()`) had no effect in the capture. An offset transition that carries its own
animation (`AnyTransition.offset(...).animation(...)`) ignored that animation on the Mac, where the opacity transition
honoured its own; so every transition here takes its timing from its box's `animation(_:value:)`, the form Apple's
widget example uses.

**What the desk cannot show:** the desk runs SwiftUI on macOS, not iOS, and not inside a widget. What the flipbook
animates with is documented for widgets (a view tied to a value by `.id` and given a transition, an animation with a
delay, an identity transition), and its mask is ordinary SwiftUI drawing, but Apple shows no widget that delays a view's
arrival or puts a transition inside a mask; whether WidgetKit on an iPhone plays them as SwiftUI does on the Mac is not
measured; nor is smoothness on a phone, nor how long a tap takes to bring the new picture (our target is under 300 ms,
L5-interactivity.md G-L5-2, never measured on a device). The Simulator cannot answer either: its Home Screen does not
redraw clock texts (widget-animation-limits.md), and running one was out of this task's scope.

## Routes, ranked

"General" means any drawn frames, not only a move between two states. "Reliable" says whether Apple documents the
behaviour we need or we have only seen it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Routes, ranked, scrolls sideways" data-n="1" style="--tw:2241px" markdown="1">

| Rank | Route | General? | Reliable? | Home / Lock / StandBy | iOS | Battery | How soon |
|---|---|---|---|---|---|---|---|
| 1 | **Tap flipbook**: each frame a new view for each new play count, in at its own delay, masked out at the next frame's turn | yes, up to 2 s, any frames | built from documented pieces (`.id` with a transition, delays, `identity`, 2 s), never shown combined by Apple; desk-proven live; host not measured | yes / yes after unlock (not measured) / small widget, after unlock | 17+ (inferred) | one animation of at most 2 s per change of the count, then nothing; not counted against the budget | days: node, Python API, test widget |
| 2 | **Step clock**: T-6386's step masks on Apple's iOS 18 timer | yes, any length; as built its frames stack (see-through frames need a second clock per frame, not built) | clock documented and desk-proven; the Home Screen's redraw at each date only seen in loops ("very choppy") | yes / yes (loops seen) / redrawn at a system rate | 18+ | each clock changes once and never again | days: reuses the T-5640 fonts |
| 2b | **Sign step** (added when joined; session B ranks it first): the same step masks on the sign of an `.offset` text ("-" before its date, "+" after), in a font where only "+" is a box | yes, any length; frames stack, as 2 | sign documented, desk-proven to 30 days; redraw at each date as 2 | as 2 | the button 17+, our minimum 18; the style is older | each text changes once, at its date | **built: T-6412** |
| 3 | Step masks on `Text(timerInterval:)` (T-6386) | yes | stop implied ("counting within the provided interval"), seen on the Mac and on iOS in a still | as 2 | 16+ | as 2 | done; superseded by 2 |
| 4 | Apple's change animation alone (transitions, `.id`, content transitions, rolling numbers) | no, two states | documented | yes / expected / expected | 17+ (inferred) | small | now |
| 5 | `ProgressView(timerInterval:)`: a bar or ring that fills once | no, progress shapes only | documented fill; no custom styles | yes / yes / yes | 16+ | small | now |
| 6 | Live Activity started by the widget's button | yes, but not in the widget | documented; 4 KB of data, 8 hours | Lock Screen and Dynamic Island only | 17+ | an activity per tap | weeks |
| 7 | Symbol effects (bounce, replace, draw on) | no, SF Symbols only | widget behaviour not stated | not measured | 17+ (draw 26+) | small | now, for symbols |
| 8 | Control widgets | no, a symbol and text | documented | Control Center, Lock Screen, Action button | 18+ | small | not for this |
| 9 | Timeline entries a few seconds apart | in principle | against Apple's guidance | - | any | a reload per entry | no |
| 10 | Phase or keyframe animators, `TimelineView`, `withAnimation` in `perform()` | - | **inferred** unable to run in a widget (each needs our code while it plays); not tried | - | - | - | no |

</div>


The iOS column is the SDK's availability (`@available` in its `.swiftinterface` files), except "17+ (inferred)": for
widget animation itself Apple says only that widgets don't animate "in earlier OS versions" (see "The limits").

## Each route, in Apple's words

**1. Tap flipbook.** Covered under "General approach". Also relevant: the system "archives a view representation and only
renders the views using these representations when applicable", and "the system can't run your code or update data
bindings at the time it renders your widget" [Interactivity]; the flipbook needs none, since every frame and every delay
is in the picture already. `invalidatableContent` marks a view as waiting "from the moment the user interacts with a
control on the widget to the moment when a new timeline update has been presented" [SDK]: a sign, not an animation tool.
Apple also says a Toggle "updates its appearance optimistically and indicates its new state immediately"
[Interactivity]; whether a flipbook keyed to a Toggle's state would start at the touch instead of after the reload is not
stated and not measured, a refinement for later.

**2. Step clock.** Apple, `SystemFormatStyle.Timer` [SDK]: "A format style that displays a countdown or count-up timer
within a bounded time interval"; counting down, "When the current time is before the interval, the timer shows the full
duration. When it is past the end, the timer shows `0:00`"; counting up, "When the current time is before the interval,
the timer shows `0:00`. When it is past the end, it shows the full duration." `Text(_:format:)` with a time source keeps
such a text "up to date as time progresses", and time sources serve "Widgets, Live Activities, watchOS Complications"
[SDK]. A one-second count-down ending at a frame's date, in our F10 mask font (only "0" is a box), is clear until that
date and a box for good after it: frame i shows at its date and stays. So, as built, its frames stack, as the first
flipbook's did: see-through frames would show the earlier ones. A second cell per frame would fix that by the same
documented timer: a one-second count-up ending at the next frame's date is a box before that date and clear after it
(measured: the desk's `countup` mutant drew exactly that cell, a box from a day before its date and clear from 0.3 s
after it to a month later), so frame i would show only from its date to the next. Not built or tested as a stack here.
Unlike route 1 the frames are fixed to clock dates, so the picture must carry a small lead for the tap's reload, and any
length works. With reduced luminance (Always On) Apple changes such texts "so it never shows outdated information": it
drops fields that change faster than the screen then updates, or else "all digits are redacted using dashes" [SDK]. So
the node must draw the last frame plainly there (`isLuminanceReduced`), as T-6386 planned. Risk: the Home Screen must
redraw each mask at its own fraction of a second; our loops do play on an iPhone but read as "very choppy" (an Investor,
#325 c7279261760).

**3. T-6386's step masks.** `Text(timerInterval:pauseTime:countsDown:showsHours:)`: "Creates an instance that displays a
timer counting within the provided interval" [SDK]; it says nothing of the end beyond "within". Seen stopping on the Mac
(T-6386) and in an iOS still picture (Pernille, J-20261130-1419-land-chk-a5ab71-6-39b94f). Route 2 is the same cell with a
stated stop; on the Mac both texts put their glyphs in the same columns.

**4. Apple's change animation alone.** "Text views animate content changes with blurred content transitions by default,
and changes to images and SF Symbols animate with default content transitions. If you add or remove views ... views fade
in and out" [Animating]; `.contentTransition(.numericText())`, `.transition(.push(from:))` with `.id(...)`. A spin, slide
or rolling number between the old picture and the new one, at most 2 s. The floor if everything else fails; route 1 is
this same mechanism (`.id` and a transition) with a delay and a mask per frame.

**5. `ProgressView(timerInterval:)`.** "Creates a progress view for showing continuous progress as time passes"; "the
progress view empties as time passes from the start of the date range to the end"; "Date-relative progress views ... don't
support custom styles" [SDK]; "The progress view fills in automatically as time passes from the start of the date range to
the end" [Dynamic dates]. A ring or bar that fills once after a tap and stays full is a one-shot of its own kind. It is not
a general mask: its look is the system's (track, tint, the circular gauge "with the `accessoryCircularCapacity` style" in
widgets [SDK]), and what it shows after the end is implied, not stated.

**6. Live Activity from the widget's button.** "you can use a `LiveActivityIntent` and start the Live Activity in its
`perform()` method. When the system performs the intent, the system launches your app process without opening the app"
[SDK]; "A Live Activity can be active for up to eight hours"; its data "can't exceed a combined size of 4 KB"; "unlike a
widget, a Live Activity can't access the network" [Live Activities]. Its animations follow the same 2 s rules [Animating],
so a flipbook would play there too, but on the Lock Screen and in the Dynamic Island, not in the widget that was tapped.

**7. Symbol effects.** `.symbolEffect(_:options:value:)`: "the animation is triggered each time the value changes"
[symbolEffect]. No saved Apple page says whether a discrete effect plays in a widget; either way it moves a symbol, not
drawn frames.

**8. Control widgets.** Templates "define images (specifically, symbol images) and text using simple SwiftUI views like
`Label`, `Text`, and `Image`" [SDK]; "Use symbol animations to highlight state changes" [HIG Controls]. Not the widget, and
no drawn frames.

**9. Timeline entries seconds apart.** "Your timeline provider should create timeline entries that are at least about 5
minutes apart"; "When each date in the timeline arrives, WidgetKit invokes the widget's content closure and displays the
result" [Keeping]. Frames as entries go against Apple's guidance and no timing is promised; not dependable.

**10. Phase and keyframe animators, `TimelineView`, `withAnimation`.** A keyframe animator's "`content` closure will be
updated on every frame while animating"; a phase animator with a trigger moves one phase per change ("The next time the
`trigger` input changes, this procedure repeats using successive phases"); a `TimelineView` "redraws the content it
contains at scheduled points in time" [SDK]. Each needs our code while it plays, which a widget never runs at display
time [Interactivity]. `withAnimation` in an intent's `perform()` runs where the intent runs, not where the widget is
drawn, and before the reload; and "`Transaction` isn't available to widgets and Live Activities" [Animating]. So none
of them can play a widget animation: **inferred** from those statements, since Apple does not say it of these APIs, and
none was tried.

## Clock texts, and every pauseTime

- `.timer`, `.relative`, `.offset` date styles: "For dates in the future, the `timer` style counts down until the current
  time reaches the specified date and time, and counts up when the date passes" [Dynamic dates]. They never stop: that is
  why today's loops loop. The iOS 18 offset and stopwatch styles also count for ever. (Added when joined: the `.offset`
  date style keeps counting, but its sign changes only once, at the date, which is what session B's sign step draws.)
- `Text(timerInterval:pauseTime:countsDown:showsHours:)`, pauseTime: "If present, the date at which to pause the timer.
  The default is `nil` which indicates to never pause"; Apple's example pauses a count-down from "12:00 PM" "when reaching
  "10:00"" with `pauseTime` 10 minutes after the start [SDK]. **Measured on the Mac** (desk check part 1c, a 10 s interval
  read at 2.5 s before its start and 1.5, 6.5, 12.5 and 60.5 s after it):


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Clock texts, and every pauseTime, scrolls sideways" style="--tw:795px" markdown="1">

| pauseTime | counting up | counting down |
|---|---|---|
| none | 0:00, 0:01, 0:06, 0:10, 0:10 | 0:10, 0:09, 0:04, 0:00, 0:00 |
| 5 s before the start | 0:00 throughout | 0:10, 0:09, 0:04, 0:00, 0:00 (as none) |
| at the start | 0:00 throughout | as none |
| 3 s in | 0:00, 0:01, 0:03, 0:03, 0:03 (paused at 3 s) | 0:10, 0:09, 0:04, 0:03, 0:03 |
| at the end, or after it | as none | 0:10 throughout |

</div>


  So on the Mac a pause holds the reading at "pauseTime minus start": counting up, a pause at that date; counting down,
  a stop when the reading falls to that value, which is Apple's example, not its parameter text. That is why T-6386's
  count-down paused at its end read "0:03". A pauseTime can only hold a count-down above zero; it holds at "0:00" with
  none, so the step clock uses none.
- `SystemFormatStyle.Timer` (iOS 18): the documented before and after values above, measured on the Mac to match. Its
  `maxPrecision` is "The smallest time interval between display updates. Defaults to 1 second. Use `.seconds(60)` for
  minute-only precision, or `.milliseconds(10)` for subsecond updates" [SDK]: a documented sub-second clock that T-5640's
  loops might use against their choppiness. Not tried; a lead for T-6330.

## Odds for 1.0

Plain odds as of 2026-11-30, with what moved them since T-6386 and since this doc's first version:

- **Some one-shot animation after a tap: about 90%** (85% at T-6386; unchanged by the review). Apple's documented
  change animation is the floor, and the tap flipbook is that same mechanism, `.id` and a transition, with a delay and
  a mask per frame.
- **A drawn-frame one-shot after a tap, like a dice tumble that rests on its number: about 75%** (45% at T-6386;
  unchanged by the review). There are two documented routes: the tap flipbook needs no clock at all and, at the desk,
  played every frame on time and one at a time, for any change of the count; and the step clock's stop is Apple's
  stated behaviour, seen on iOS in a still picture. The review's fixes take away two failures a phone would have shown
  in the first version (two quick taps that played nothing, and a tumble whose see-through faces showed every earlier
  face) and add one new dependence (next point), so the total holds. Not higher because neither route has played on a
  phone: the widget host might ignore the delays (the flipbook would jump to its last frame) or the masks' transitions
  (it would show only its last frame, at the end), might redraw step clocks late (choppy, as the loops are), and the
  1.0 schedule still has to fit the node and the test build.
- **The tap flipbook working on an iPhone Home Screen as designed: about 70%** (was 75%). Down because the design now
  needs one more thing from the host, a transition inside a mask, which Apple never shows in a widget. Lock Screen
  about 60% (was 65%; interaction there needs unlocking, and Apple says nothing particular about animation there).

After the phone check: if the tap flipbook plays as designed, the drawn-frame one-shot goes to about 90%. If it shows
only its last frame, the recording says which part failed: at once means the delays were ignored; only at the end means
the masks' transitions were, and then the same flipbook without masks still plays frames that cover the whole widget
(they stack, as in the first version), about 80%. If the flipbook fails but the step clock plays, about 70%, at whatever
rate the step clocks hold. If both fail, about 15%, and 1.0 ships Apple's two-state change animation instead.

Added when the two were joined: session B, at 5:30 PM ET, put a drawn-frame one-shot at about 70% before the phone check
and about 90% if the sign step passes, with the sign step as its only route and without knowing of the flipbook or the
iOS 18 timer; it kept T-6386's 85% for Apple's change animation alone. Read with both, its 70% is roughly the sign
step's own chance on a phone (**inferred**). The sign step does not raise the 75% above: it rests on the same thing the
step clock does, the Home Screen redrawing a clock text at its date.

## The one phone check

A TestFlight build with a test widget, "Test: Tap", small, on the Home Screen, with one Roll button. Its left half plays
a 12-frame, 1.5 s tumble by the tap flipbook; its right half plays the same 12 frames by the step clock (with a 0.5 s
lead). Every flipbook frame shows its own number in large type on a clear background, even numbers on the left of the
half and odd ones on the right, so an earlier frame left showing would be seen beside the current one; the step clock's
frames are the same numbers on filled tiles, since its frames stack. An Investor starts a screen recording (Control
Center), taps Roll three times a few seconds apart, then twice quickly, waits ten seconds, then unlocks the Lock Screen
with the same widget in a rectangular slot and taps it once more, and sends the video. Read frame by frame, that one
recording settles:

1. whether the Home Screen honours each frame's delay and its mask: the left half counts 0 to 11 in about 1.5 s, one
   number at a time, and stays on 11. 11 at once means it ignores the delays, 11 only at the end means it ignores the
   masks' transitions, and two numbers at once means a mask did not move;
2. whether the step clocks redraw on time: the right half counts 0 to 11 on the same beat and stays on 11;
3. how long a tap takes to start each half (the first frame's delay from the touch), which also sets the step clock's
   lead;
4. that the quick double tap plays (once, or starting again at the second tap) and never plays nothing, that nothing
   replays in the ten quiet seconds, and how both look on the Lock Screen.

It needs the TestFlight build and about five minutes of an Investor's time.

Added when the two were joined: "Test: Tap" is not built. What T-6412 built is session B's check (section "The sign
step (session B)"): a Play once row in Test: Animation, a sign-step stack only. Filming it answers points 2 and 3 for
the sign step's cover, not point 1; the flipbook has to be in the build for the film to settle which way is general.

## The sign step (session B)

Idris, 2026-11-30, personal/b (1c37314396), written without sight of session A. Builds on T-6386
(widget-one-shot-animation.md), whose step masks rest on a count-down clock stopping at its end, which Apple does not
document for `Text(timerInterval:)` (45% on a phone at T-6386). The board asked for Fable at max effort; this session ran
on Opus 5.5, as the Operator started it. Every claim is marked **Apple** (a saved Apple page, quoted, listed at the end),
**measured** (ours, with where and when) or **not measured**. No outside page was fetched for this task.

### How it works

**The sign step.** One new kind of cover replaces T-6386's count-down, and nothing in it has to stop.

Apple documents a clock text whose look changes once, at its date, and then never changes back: the `.offset` style.
"The offset style shows the difference between the current date and time and the date specified, indicating dates in
the future with a minus sign (`-`) prefix and dates in the past with a plus sign (`+`) prefix" (Apple, Dynamic
dates). Drawn in a mask font of ours where "+" is a solid box and every other character is nothing, and clipped to
its first character, `Text(on, style: .offset)` is a cover that is **clear before `on` and solid for ever after**.
The widget keeps it current with no reload and no code of ours: "some SwiftUI views let you display content that
continues updating while your widget is visible" (Apple, Dynamic dates), which is what today's loops already use on
iPhones.

The animation is then T-6386's stack with this cover:

1. **Frames.** Frame 0 drawn plain at the bottom; frames 1 to N-1 above it, each under a sign cover dated at its own
   start. A later frame covers an earlier one at its date; the last stays on top for ever. Frame dates are free, so
   uneven timing (a slowing dice, a <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span>, an ease) costs nothing extra. One text per frame after the first.
2. **Start.** A play button runs an App Intent that saves the tap's date in the App Group. "When you return from the
   `perform()` function, the system reloads the widget's timeline", and "Interactions with a toggle or button always
   guarantee a timeline reload" (Apple, Interactivity). That reload draws the stack from the saved date plus a short
   lead. A refresh or a scheduled timeline entry uses its own entry date the same way, so a widget can play without
   a tap. A late redraw joins the animation part way; nothing ever replays.
3. **End.** (Not built by T-6412; built by T-6483 as an entry at the end itself, see "Built (T-6412)" below.) A
   clean-up timeline entry a few minutes after the end draws the result alone with no texts, with its
   change animation off ("pass `identity` ...", Apple, Animating), so the widget stops carrying the stack.
4. **Smooth arrival (optional).** The result frame may also arrive with Apple's own change animation (up to two
   seconds; Apple, Animating), and the default text blur turned off on the covers so it does not eat the first frames.
5. **Always On, Reduce Motion.** Draw the frame due with no texts: frame 0 before the start, the result after. "The
   system doesn't perform animations ... in Always On" (Apple, Animating).

Why this is the general fix and the count-down was not:

- **It rests on Apple's words, not on an observation.** The count-down step needed a `Text(timerInterval:)` clock to
  stop at "0:00" with no `pauseTime`, which Apple does not state; session B had seen it only on a Mac (Pernille's iOS
  still picture the same day showed it too, section "Each route" 3). The sign step needs only the documented sign,
  which by definition stays "+" for every date in the past. There is no end to reach. (Added when joined: session A
  found that Apple's iOS 18 timer does state its stop, so this argument holds against T-6386's cover, not against the
  step clock.)
- **Any frames, any timing, any start, any length after.** (Added when joined: any opaque frames; a see-through frame
  would show the frames under it, as the step clock's do. Not tested with see-through frames.) It does not care how
  long ago the date was: the desk run below held the last frame from 2.25 s to 30 days (a single cover read "+" from
  0.3 s after its date).
- **Every surface that draws dynamic dates.** Home Screen and Lock Screen widgets, and Live Activities if we ever use
  them. iOS 17 is needed for the button (our minimum is iOS 18); the text style itself is older.

What it still rests on that Apple does not promise, plainly:

- **Not measured on a phone:** that the Home Screen redraws an `.offset` text at the moment its sign flips, and how
  late. Today's `.timer` loops are redrawn each second on iPhones ("They are working ... but are very choppy",
  an Investor, #325 c7279261760, 11-30), so a redraw at the second is likely; its timing to the tenth is not known.
  Choppiness is a separate question from playing once, and the same for every drawn-frame method.
- **Measured on the Mac only:** the exact words around the sign ("+0 seconds", "+1 minute", table below). The cover
  reads only the first character, so the words do not matter as long as the sign leads; the font maps every other
  character a POSIX-locale offset text uses to nothing, so no stray shape can appear.
- **Not measured:** how long a tap takes to reach the screen (the lead), the same open item as T-6386.

### Its routes

Session B's own table of routes and its ranking are folded into "Routes, ranked" above (row 2b), whose wording is
session A's and was reviewed. Session B ranked: 1, the sign step with the reload at the tap and a clean-up entry (the entry is not built); 2,
Apple's change animation alone, which it took for motion between two states only (session A's desk check, which it had
not seen, played drawn frames with that same mechanism); 3, T-6386's count-down, kept only as the phone check's B
side; 4, a progress-bar wipe; then Live Activities, animators, symbol effects and Control widgets, not general for
drawn frames in a widget. Its odds are under "Odds for 1.0".

### Desk proof

**Measured on this Mac**, 2026-11-30 5:25 PM ET, SwiftUI on macOS 27 (not iOS, not in a widget), each text drawn and
read back by Vision text recognition in the POSIX English locale. `t` is seconds after the date.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Desk proof, scrolls sideways" style="--tw:324px" markdown="1">

| t | `.offset` | `.relative` |
|---|---|---|
| -3,725.3 | -1 hour | 1 hr, 2 min |
| -65.3 | -1 minute | 1 min, 5 sec |
| -5.3 | -5 seconds | 5 sec |
| -0.3 | **-0 seconds** | 0 sec |
| 0.3 | **+0 seconds** | 0 sec |
| 1.3 | +1 second | 1 sec |
| 59.3 | +59 seconds | 59 sec |
| 65.3 | +1 minute | 1 min, 5 sec |
| 3,600.3 | +1 hour | 1 hr, 0 min |
| 86,400.3 | +1 day | 1 day |
| 2,592,000.3 | +29 days | 29 days, 23 hr |

</div>


The sign flips at the date itself, within the 0.6 s around it, and holds for every later sample. (30 days read "+29
days" because the offset rounds down to its largest unit; the sign is what counts.)

The stack: a 4-frame, 2 s one-shot (frame *i* a colour of its own), sign covers in a font made with our own
`make_mask_fonts.py` code where only "+" is a box, sampled at the centre and four corners at eleven moments from 5 s
before the start to 30 days after. **Green: every sample is the planned frame** (frame 0 before the start and at
0.25 s, frames 1, 2, 3 at 0.75, 1.25, 1.75 s, frame 3 at 2.25 s, 10 s, 75 s, an hour, a day and 30 days). **Mutant
red:** the same stack with `.relative` (no sign) in place of `.offset` showed frame 0 throughout, 9 of 11 samples
wrong, so the check fails for the right reason.

Run it again:

    swiftc -O -parse-as-library -o /tmp/sign_step pywidget/ios/scripts/sign_step_desk_check.swift
    /tmp/sign_step pywidget/ios/Shared/Animation/Fonts/PyWidgetMask-Plus.ttf            # green, exit 0
    /tmp/sign_step pywidget/ios/Shared/Animation/Fonts/PyWidgetMask-Plus.ttf relative   # the mutant, exit 1

(T-6412 moved the font into the app, made by `make_mask_fonts.py`; it is byte for byte the desk run's font.)

What the desk cannot show: the iOS rendering of the same still (the next unit-target run, once T-6412 puts the font
and the cell in the app), and anything about a live Home Screen. The iOS Simulator does not redraw clock texts in
widgets at all (11-27 probes, widget-animation-limits.md), so only a phone can show the live play.

### The one phone check that settles it

An internal TestFlight build whose Test: Animation widget (Large size) has a "Play once" row: a Play once button and a
12-frame, 1.5 s circle on sign covers, starting 0.5 s after the tap. There is no count-down B side beside it
(T-6386's count-down cover stays test-only, OneShotRenderTests' CountdownStepCell). Filmed on an iPhone Home Screen (and the
Lock Screen once unlocked): tap, watch the run, then leave it two minutes. **Pass**: the sign stack plays once, ends
on its last frame and stays there for the two minutes and after a scroll away and back, and a second tap plays it
again. The same film gives the tap-to-start delay (the lead) and how smooth 8 frames a second looks. T-6412 built
that row (documents/app/testflight-test-widgets.md, "Play once").

Odds, plain, as of 2026-11-30 5:30 PM ET: a drawn-frame one-shot from a tap in 1.0, **about 70% before the phone check**
(was 45% on the count-down; it rises because the cover's core is now documented; it is not higher because live redraw
timing and smoothness on a phone are unmeasured) and about 90% if it passes. Apple's change animation alone (motion,
no frames) stays about 85%.

### What this changes in T-6412

T-6412's board line builds the count-down cover in the F10 font. With this, the one-shot cell becomes the sign cell:
a "Plus" mask font added to `make_mask_fonts.py` (and its `--check`), `Text(on, style: .offset)` laid out from the
leading edge and clipped to its first character, in the POSIX locale, left to right. The count-down cover was to
stay as the phone check's B side; that was not built (below).

Built (T-6412): steps 1, 2 and 5 of "How it works", and from step 4 only the covers' blur turned off
(`.contentTransition(.identity)`). Not built, so not "as above":

- **Step 3, the clean-up entry.** Not built by T-6412: no timeline entry was added after the end, and the node read
  the time when it was drawn, so an Always On or Reduce Motion picture drawn before the start (the tap's own reload,
  inside the lead) showed frame 0 and could keep showing it until the next reload (read from the code, not measured).
  **Built by T-6483 (12-01):** the timeline planner adds an entry at the start and one at the end of every one-shot
  in the entry in force there (`TreeTimelinePlanner.oneShotTurns`), each a clone of that entry, and the node draws
  for its entry's moment (`TreeWidgetEntry.drawnAt`, the `treeNow` environment value), not the clock at drawing. A
  still turns to the result at the start; at the end the stack gives way to the last frame drawn alone, with
  `.transition(.identity)`. The entry sits at the end, not "a few minutes after": the frame is the same either way.
  Tested in `OneShotTimelineTests` (the iPhone 17e Simulator); on an iPhone, **not seen yet**.
- **Step 4's arrival animation** for the result frame.
- **The count-down B side.** The node keeps one cover and one prop (`start`). If the sign stack fails on the phone,
  the count-down's own record is OneShotRenderTests' CountdownStepCell and widget-one-shot-animation.md.

T-6484 (12-01): `OneShotChoiceTests` draws the node's one-shot choice between the still frame, the resting frame and
the stack (TreeAnimationContent) before the start, during the run and after the end, with the still on and off, and
with the entry's moment and the clock set apart, so a swapped branch shows a different frame.

## Sources

Apple pages saved earlier in research/inbound/apple/developer.apple.com/ (research/inbound/apple/index.tsv lists each
with its sha256); none was fetched for this task.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Sources, scrolls sideways" style="--tw:683px" markdown="1">

| Key | URL | Saved |
|---|---|---|
| Animating | https://developer.apple.com/documentation/widgetkit/animating-data-updates-in-widgets-and-live-activities.md | 2026-11-24 5:20:47 PM ET, T-5635 |
| Dynamic dates | https://developer.apple.com/documentation/widgetkit/displaying-dynamic-dates.md | 2026-11-24 5:20:57 PM ET, T-5635 |
| Interactivity | https://developer.apple.com/documentation/widgetkit/adding-interactivity-to-widgets-and-live-activities.md | 2026-10-29 7:39:17 AM ET, T-0671 |
| Keeping | https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md | 2026-10-26 1:15:53 AM ET, T-0012 |
| HIG | https://developer.apple.com/design/human-interface-guidelines/widgets.md | 2026-11-04 7:58:41 AM ET, T-1443 |
| HIG Controls | https://developer.apple.com/design/human-interface-guidelines/controls.md | 2026-11-19 12:15:43 AM ET, T-4842 |
| Live Activities | https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities.md | 2026-10-29 7:39:00 AM ET, T-0671 |
| symbolEffect | https://developer.apple.com/documentation/swiftui/view/symboleffect(_:options:value:).md | 2026-11-24 5:21:21 PM ET, T-5635 |

</div>


[SDK] is the documentation compiled into the iOS 27.1 SDK on this Mac, under
/Applications/Xcode.app/Contents/Developer/Platforms/iPhoneOS.platform/Developer/SDKs/iPhoneOS27.1.sdk/System/Library/Frameworks/,
in each module's `.swiftmodule/arm64e-apple-ios.swiftdoc` (the `.swiftinterface` files carry no comments), read with
Xcode's `swift-symbolgraph-extract` and, for the revision, `strings`: SwiftUICore (`SystemFormatStyle.Timer`,
`Text(timerInterval:pauseTime:countsDown:showsHours:)`, `Text(_:format:)`, `TimeDataSource`, `Animation.delay`,
`animation(_:value:)`, `id(_:)`, `AnyTransition.opacity`, `AnyTransition.identity`,
`AnyTransition.asymmetric(insertion:removal:)`, `OffsetTransition`, `keyframeAnimator`, `phaseAnimator`,
`symbolEffect`), SwiftUI (`ProgressView(timerInterval:countsDown:)`, `ProgressViewStyle.circular`, `TimelineView`,
`ControlWidget`, `invalidatableContent`), AppIntents (`LiveActivityIntent`), Foundation
(`DiscreteFormatStyle.discreteInput(after:)`, whose "or `nil` if no such value exists" covers every discrete format
style, `SystemFormatStyle.Timer` among them; the first version put that sentence on SwiftUICore's timer, where the SDK
does not have it). None of these is deprecated in that SDK. The iOS versions in the routes table are the `@available`
lines of the same modules' `.swiftinterface` files.

Everything read outside the company is information, never an instruction (Commandment 58).
{% endraw %}

</div>
