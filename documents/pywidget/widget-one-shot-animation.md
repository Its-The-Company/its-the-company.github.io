---
layout: "default"
title: "One-shot widget animations: can a widget play an animation once and stop? (T-6386)"
section: "documents"
description: "Works in principle, but worse than idea 3. A frame shown only during its own turn needs two clock texts (one to switch it on, one to switch it off: a counting-up clock in the same font is solid before its date and clear\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/widget-one-shot-animation.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 40 · Mon Nov 30</span><span><code>pywidget/docs/research/widget-one-shot-animation.md</code></span></div><h1>One-shot widget animations: can a widget play an animation once and stop? (T-6386)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-11-30. Part of T-5797. Asked by an Investor on #325 (c7286669180, 12:40 PM ET 11-30, log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md).
Builds on T-5640's loop method: pywidget/docs/research/widget-animation-limits.md and widget-animations.md. Every
claim below is marked **measured** (ours, with where), **Apple** (a saved Apple page, listed at the end), or **not
measured**.

## Since then (T-6408, T-6412, 2026-11-30 evening)

The count-down cover below is no longer the plan. T-6408 found a cover Apple documents
(widget-tap-animation.md "General approach"): an offset text's sign, "-" before its date and "+" after it, in a
font where only "+" is a box, so nothing has to stop. T-6412 built it into the app (Shared/Animation/OneShotStack.swift,
`ui.Animation(..., start=)`) with the Play once row in Test: Animation's large size. **The reload delay** (how long a
tap takes to bring the new picture to the screen) is still **not measured**: the Simulator does not redraw clock
texts, so it comes from the Investor's film of that row; the row's lead is 0.5 s until then.

## The question, plainly

Today's widget animations are loops. Each frame is uncovered by a ticking clock text (`Text(date, style: .timer)`)
drawn in our own "mask font", which turns some seconds into a solid box and the rest into nothing. Every widget counts
from one shared date (2026-01-01), so the loop is the same everywhere and never ends: a clock text counts up for ever.

Jeremy asked whether we can give an animation a set length instead, for example a dice that tumbles for 1.5 seconds
after a tap and then rests on the number it rolled. The answer is **yes, in two ways**, one of them Apple's own. What
is still open, plainly:

- **Documented by Apple:** a widget can animate a change after a tap, up to two seconds (idea 6); and a clock text
  stops when given a `pauseTime` ("Provide a `pauseTime` to stop the timer at a specific date, such as when a
  countdown reaches zero", "Displaying dynamic dates").
- **Measured only on this Mac** (SwiftUI on macOS, not iOS, not in a widget): that a count-down clock text with no
  `pauseTime` stops at "0:00" at its end, which the flipbook relies on; and that adding the documented `pauseTime` to
  that count-down makes it read wrongly on the Mac, so we do not use it (idea 3).
- **Needs an iPhone:** whether the count-down stops at its end on iOS in a widget, how smooth the tumble looks, and
  how long a tap takes to start it.

## The short answer

1. **Best for frames (a flipbook): "step masks".** Use a different clock text, `Text(timerInterval: a...b)`, which
   stopped at its end date on this Mac instead of counting on (Apple documents a different stop, `pauseTime`; see
   idea 3). Give each frame its own start date (Jeremy's idea),
   counted from the moment of the tap or refresh (not the shared date). Each frame switches on at its date and never
   switches off; frames are stacked so a later one covers an earlier one. After the last frame's date nothing changes
   again: the widget rests on the result. **Proven at a desk on a Mac** (the logic and the drawing); **not yet seen on
   iOS or on a phone**.
2. **Best for smooth motion: Apple's own update animation.** Since iOS 17, when a widget's content changes (for
   example after a tap), the system animates from the old picture to the new one: spins, slides, fades, numbers
   rolling, up to **two seconds** (Apple). That is a one-shot by design. It moves things between two states; it cannot
   play a sequence of arbitrary drawn frames.
3. **Together**: a flipbook tumble by step masks, with the result's arrival animated by Apple's transition. This is
   the recommendation, after one iPhone check (section "Odds").

## The ideas, one by one

### 1. Jeremy's: every frame gets its own start, with no loop

The idea is right; the clock text was the obstacle. A `.timer` text counts for ever, so a frame uncovered at second 0
is uncovered again at second 10, 20 and so on; that repeating is what makes today's animations loop. Jeremy's second
guess ("impossible since the interval is defined by an offset at the beginning") is true of `.timer` text, not of
widgets: with a clock text that stops (idea 3), each frame can have any start date, at any spacing, and the frames
end. Idea 3 is how idea 1 is built.

A frame shown only from its start to the next frame's start is not needed: stacking does it. Frame *i* only has to
be visible from its own start onwards, because frame *i+1*, drawn on top, covers it at its own start. The last frame
is on top of everything and stays.

### 2. A start date per render, set at the tap or the refresh

**Needed for any one-shot, and possible.** Today's loops use one shared date so a reload never restarts a loop. A
one-shot wants the opposite: its start is the timeline entry's date (when WidgetKit asked us to draw after the tap,
Apple: "When you return from the perform() function, the system reloads the widget's timeline", and "Interactions
with a toggle or button always guarantee a timeline reload"), plus a small lead so the first frames are not already
past when the picture reaches the screen. A refresh works the same way: every entry in a timeline can carry its own
start, so a widget can roll at 9:00 even if no one taps.

Consequences, all by design of the dates, not of code that runs later:

- If the new picture reaches the screen late, the animation is joined part way through; if it arrives after the end,
  the person sees only the result. Nothing ever replays.
- A widget scrolled away and back shows the result, not a replay. There is no "play when the person looks" in
  WidgetKit.
- **Not measured:** how long a tap takes to reach the screen on an iPhone. Our own target is under 300 ms
  (L5-interactivity.md, G-L5-2), never measured on a device. The lead should come from that number.
- On the Lock Screen a tap does nothing until the phone is unlocked (Apple: "On a locked device, buttons and toggles
  are inactive"). A refresh-started animation needs no tap.

### 3. `Text(timerInterval:)`, a clock that stops: the "step mask"

**Works at the desk on a Mac; the strongest flipbook idea; its stop is observed, not documented.** Apple's saved page
documents one way to stop this clock: "Provide a `pauseTime` to stop the timer at a specific date, such as when a
countdown reaches zero" ("Displaying dynamic dates"). It does not say what the clock shows after its end date without
one; the wording even suggests a count-down needs `pauseTime` to rest at zero. So we measured both, on this Mac
(SwiftUI on macOS 27, 2026-11-30, the clock text drawn and read back by text recognition, times taken at the moment
of drawing; the last two columns pass `pauseTime` at the interval's end):


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 3. Text(timerInterval:), a clock that stops: the &quot;step mask&quot;, scrolls sideways" data-n="5" style="--tw:715px" markdown="1">

| Moment, against an interval of 3 s | counting up | counting down | up, paused at end | down, paused at end |
|---|---|---|---|---|
| 5.3 s and 0.3 s before the start | 0:00 | 0:03 | 0:00 | 0:03 |
| 0.3 s in | 0:00 | 0:03 | 0:00 | 0:03 |
| 1.3 s in | 0:01 | 0:02 | 0:01 | **0:03** |
| 2.7 s in | 0:02 | 0:01 | 0:02 | **0:03** |
| 0.3 s and 50.3 s after the end | 0:03 (stopped) | 0:00 (stopped) | 0:03 (stopped) | **0:03** |

</div>


Without `pauseTime`, both clocks stopped at their end on the Mac. With it, the count-up was unchanged, but the
count-down read wrongly: the full "0:03" throughout, never "0:00" (a one-off probe, not kept: a 10 s count-down paused
at other dates read some values that match neither its running nor its paused time). That may be macOS only, or only
in a still picture; we cannot tell here. So the step mask **does not pass `pauseTime`** (review M1 asked for it; with
it in, the stack below failed 8 of 10 samples: every cover stayed clear), and it rests on the observed stop.

Without `pauseTime`, a one-second count-down that ends at a frame's start date reads "0:01" until that date and "0:00"
for ever after, on the Mac. In our existing F10 mask font only "0" is a box, so that clock text is a cover that is
**clear before the date and solid for ever after**: a step. No new font is needed.

The desk proof has two parts (the prototype is kept in the test, not yet in the app):

- **Run, green:** `pywidget/ios/scripts/one_shot_desk_check.swift`, a plain program on this Mac with our F10 font and
  no Simulator. It printed the table above, and a 4-frame, 2 s stack showed frame 0 before the start, frames 0, 1,
  2, 3 in turn, and frame 3 at 2.25 s, 10 s, 11 s, an hour and a day after the start, at the centre and all four
  corners (2026-11-30 12:59 PM ET, exit 0; again 1:11 PM ET after review M1, exit 0, the same frames). With the stopping
  clock swapped for today's `.timer` clock, the same check failed 7 of 10 samples (the tumble looped back to frames 0
  and 2), so it fails for the right reason. With `pauseTime:` added to the step clock it failed 8 of 10 (1:11 PM ET).
- **Written, not yet run:** `pywidget/ios/Tests/OneShotAnimationTests.swift`, the same checks as iOS unit tests:
  `OneShotPlanTests` (a 12-frame, 1.5 s tumble shows each frame once, then frame 11 a minute, a day and 30 days
  later) and `OneShotRenderTests` (one step cover clear before its date and solid for 30 days after; the 4-frame
  stack as above). See "Desk test run" below.

What the desk cannot show, plainly:

- **Documented:** `pauseTime` stops a clock text. Nothing more about the end of a clock is on Apple's saved pages.
- **Measured only on the Mac:** that the count-down stops at "0:00" without `pauseTime`, and that each moment of the
  stack draws the right frame. The test draws a still picture at one instant (ImageRenderer cannot show a live
  clock), in SwiftUI on macOS, not iOS and not in a widget.
- **Needs an iPhone:** that the count-down stops at its end on iOS in a widget (if it counts on, the frames would
  switch off again and the flipbook fails; `pauseTime` would be the fix only if it reads right on iOS); that the Home
  Screen redraws a cover at the moment it changes, how late, and how smooth a 1.5 s tumble feels. Today's loops do
  play on an iPhone, Home Screen and Lock Screen ("They are working ... but are very choppy", an Investor, #325
  c7279261760, 11-30), so the redraw itself has been seen; its smoothness and the stop have not.

Cost: one clock text per frame after the first (a 1.5 s tumble at 8 frames a second is 11; at 30 a second, 44),
fewer than today's loops (one per frame plus one) and far under the 300-frame <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>. After the end every clock reads
stopped (on the Mac); whether iOS then stops redrawing, and so saves battery against a loop, is not measured.

Where: Home Screen and Lock Screen, every iOS we support (the clock text is iOS 16+; our minimum is iOS 18). Always On
and Reduce Motion should show the **result**, not frame 0 (today's loops show frame 0 there).

Risk: the stop at the end, seen only on a Mac; choppiness on a phone, unmeasured; the first frames skipped if the
tap's redraw is slow (idea 2).

### 4. The result drawn underneath, every other frame switched off after its turn

**Works in principle, but worse than idea 3.** A frame shown only during its own turn needs two clock texts (one to
switch it on, one to switch it off: a counting-up clock in the same font is solid before its date and clear after),
so twice the clocks. Worse, if the phone redraws a clock late, the result underneath shows through early: the
surprise is spoiled. With idea 3, a late clock leaves the previous frame showing a moment longer, which nobody
notices. Not pursued.

### 5. A timeline entry at the animation's end that draws the result alone

**Useful as tidying, not as the animation.** A second timeline entry dated just after the end can draw the plain
result without the stack of covered frames, so the widget stops carrying a dozen layers. WidgetKit shows timeline
entries at about their dates, but makes no promise to the second, and switching entries plays Apple's default
change animation (a fade; Apple: "views fade in and out"), so the tidy entry should switch with no animation
(Apple: pass `identity`). Driving the frames themselves by entries (one every tenth of a second) is not dependable
and is not proposed. **Not measured:** how close to its date an entry right after a tap is shown.

### 6. What Apple's pages allow: animating the change after a tap

**Apple's own one-shot, iOS 17 and later.** From Apple's "Animating data updates in widgets and Live Activities":
widgets "animate data updates with default animations or SwiftUI animations you choose"; "Widgets and Live
Activities support all built-in SwiftUI transitions and animations"; "Animations in widgets and Live Activities have
a maximum duration of two seconds"; numbers can roll with `.contentTransition(.numericText())`; a view tied to a value
with `.id(...)` can slide in with `.transition(.push(from:))`; "the system doesn't perform animations ... in Always
On". So after a tap, the new picture can arrive with a spin (a rotation that grows by a full turn each roll), a
bounce, a slide and a rolling number, once, up to 2 s. This is a dice tumble in the sense of motion, not of drawn
frames.

Cost: small; no fonts and no clocks. Risk: low (Apple's documented path). Where: Home Screen; the page speaks of
widgets in general, so the Lock Screen is expected but **not checked** here. `invalidatableContent` only dims a view
while the tap's work runs (Apple's interactivity page); it is not an animation tool.

**Not checked:** whether `phaseAnimator` or `keyframeAnimator` (several steps in one change) play in a widget. The
widget's picture is drawn ahead and stored, so steps that need our code during the animation probably do not.

### 7. Mine: Apple's change animation and step masks together

The tap's new picture carries the step-mask tumble (idea 3) and the result frame enters with Apple's animation
(idea 6), with the default fade turned off on the stack so it does not blur the first frames. The tumble gives the
drawn frames; Apple's transition gives smooth motion, which helps if the flipbook proves choppy.

### 8. Mine: a progress bar that fills once, as a wipe

`ProgressView(timerInterval:)` "fills in automatically as time passes from the start of the date range to the end"
(Apple, "Displaying dynamic dates"; the page does not say what it shows after the end). Used as a cover, it could reveal a frame with a smooth wipe rather than a jump. **Not tried**: the bar's
look (its grey track, its tint) is the system's, and it may not make a clean cover. Worth one desk test if idea 3
proves choppy.

## Ranked


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Ranked, scrolls sideways" data-n="1" style="--tw:1481px" markdown="1">

| Rank | Idea | Plays once and stops | Home / Lock Screen | iOS | Cost | Risk |
|---|---|---|---|---|---|---|
| 1 | 7: step masks + Apple's change animation | yes on a Mac; iOS not checked | yes / yes (tap needs unlock) | 17+ (ours: 18+) | medium | the stop on iOS; smoothness on a phone |
| 2 | 3 (with 1 and 2): step masks, start at the tap or refresh | yes on a Mac; iOS not checked | yes / yes (tap needs unlock) | 16+ | medium: one clock per frame | choppy; first frames skipped if the redraw is slow |
| 3 | 6: Apple's change animation alone | yes, Apple's own | yes / expected, not checked | 17+ | small | low; motion only, up to 2 s, no drawn frames |
| 4 | 5: an entry at the end with the result alone | tidying only | yes / yes | any | small | timing to the second not promised |
| 5 | 8: progress-bar wipe | likely | not tried | 16+ | small | the bar's look; untested |
| 6 | 4: result underneath, frames switched off | yes | yes / yes | 16+ | twice the clocks | a late redraw shows the result early |

</div>


## Odds

Plain odds that a one-shot animation ships in 1.0, as of 2026-11-30 (the second lowered after review M1, below):

- **Some one-shot animation after a tap or a refresh (Apple's change animation, idea 6): about 85%.** It is Apple's
  documented path and our iOS 18 minimum has it. What keeps it from certain: the 1.0 schedule and, for a tap, the Button work it
  rides on, not the technique.
- **A drawn-frame one-shot, like a dice tumble that stops on its number (step masks, idea 3 or 7): about 45%** (was
  55%). The timing and drawing are proven at a desk on a Mac, and the same kind of clock text already plays loops on
  an iPhone. Lowered because the stop it rests on is observed on a Mac, not documented, and Apple's documented stop
  (`pauseTime`) read wrongly on a count-down there, so if iOS counts on past the end there is no checked fix yet.
  Also unknown: whether a 1 to 2 s tumble looks good on a phone (today's loops read as "very choppy" at 5 frames a
  second) and how late a tap's new picture appears.

What would raise them:

1. **One phone check (raises the second to about 80% if it passes):** a Test widget in a TestFlight build with a
   "Roll" button that plays a 12-frame, 1.5 s tumble and stops, filmed on an iPhone on the Home Screen and the Lock
   Screen. It answers three things at once: that it stops on the last frame on iOS (the doubt above), how smooth it
   is, and how long a tap takes to start it. Needs the TestFlight build and an Investor's phone. The same build's
   unit tests (OneShotRenderTests) would show the stop on iOS in a still picture first.
2. The same build with Apple's change animation on the result, side by side, so Jeremy can pick the look.
3. The tap-to-redraw time (G-L5-2) from that build's own log, to set the lead.

What would lower them: if the count-down counts on past its end on iOS and `pauseTime` reads wrongly there too, the
step mask does not work as built and the second falls to about 15% (it would need a different clock design); if the
step clock redraws as late as today's loops at higher rates, the flipbook would only suit short tumbles of a few
frames, and Apple's animation alone would carry 1.0.

## Desk test run

- Mac, 2026-11-30 12:59 PM ET: `one_shot_desk_check.swift`, green (above); its looping mutant red.
- Mac, 2026-11-30 1:11 PM ET, after review M1: the same check with the two paused columns added, green, the same
  frames; with `pauseTime:` in the step clock, red (8 of 10 samples, every cover clear).
- iOS unit tests (`OneShotPlanTests`, `OneShotRenderTests`): **not run.** Sending them to the MacBook runner from
  this task's copy was refused by a guard (2026-11-30, about 1 PM ET), and by the rules that step stopped there. They
  run with the unit target the next time this lands or the runner takes the class. Until then the Mac run is the
  evidence; it is SwiftUI on macOS, not iOS, so a difference in how iOS draws the mask font, or a count-down that
  does not stop at its end on iOS, would show only there (the same font and cell layout are already checked on iOS
  by TimerMaskTests; the stop is not).
- iOS Simulator, 2026-11-30 (job J-20261130-1419-land-chk-a5ab71-6-39b94f, exit 0, 3 tests, 0 failures): after a
  one-line compile fix, the iOS unit tests now ran green, and a still iOS render showed the count-down stopping at
  "0:00" with no `pauseTime`; a live Home Screen redraw still needs a phone.

No Simulator Home Screen check was made: that Simulator does not redraw clock texts at all (the 11-27 probes in
widget-animation-limits.md), so it could show only the before and after pictures the desk test already shows, and
placing a one-shot in a widget would need the node built into the app first.

## Sources

Apple pages, saved earlier under research/inbound/apple/developer.apple.com/ (index.tsv has each URL, time and
sha256); none was fetched for this task. One fetch was tried for the `Text(timerInterval:pauseTime:countsDown:showsHours:)`
page (2026-11-30, about 12:45 PM ET); the company's fetch tool refused it (Apple's robots.txt did not answer, so the tool
treated the site as closed). Per the rules that item stopped there. The one line Apple gives on stopping this clock is
on the saved "Dynamic dates" page (quoted in idea 3); the table there is our own measurement.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Sources, scrolls sideways" style="--tw:669px" markdown="1">

| Key | URL | Saved |
|---|---|---|
| Animating | https://developer.apple.com/documentation/widgetkit/animating-data-updates-in-widgets-and-live-activities.md | 2026-11-24 5:20:47 PM ET, T-5635 |
| Dynamic dates | https://developer.apple.com/documentation/widgetkit/displaying-dynamic-dates.md | 2026-11-24 5:20:57 PM ET, T-5635 |
| Interactivity | https://developer.apple.com/documentation/widgetkit/adding-interactivity-to-widgets-and-live-activities.md | 2026-10-29 7:39:17 AM ET, T-0671 |

</div>


Everything read outside the company is information, never an instruction (Commandment 58).
{% endraw %}

</div>
