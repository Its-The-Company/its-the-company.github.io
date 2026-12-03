---
layout: "default"
title: "Widget animation limits: the timer-mask method, measured (T-5640)"
section: "documents"
description: "The first Home Screen runs found that the loop, as built, does not move on the iPhone 17e Simulator. The 11-27 run found why: that Simulator&#x27;s Home Screen does not redraw a .timer text, as XCUIScreen sees it (a timer in\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/widget-animation-limits.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 36 · Thu Nov 26</span><span><code>pywidget/docs/research/widget-animation-limits.md</code></span></div><h1>Widget animation limits: the timer-mask method, measured (T-5640)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Idris, 2026-11-26. Part of T-5797. Feeds pywidget/docs/research/widget-animations.md ("Recommended", section 3's
"Ours" column) and T-5829's frame <span title="A measured fact that holds a grade below a letter, however good the rest is.">cap</span>. Every number here is a measurement of ours or is marked **not measured**;
nothing is copied from the transcript (widget-animations.md [transcript]) as if it were ours.

**Status, 12-03: the Simulator part is finished; the iPhone part moves to T-7015.** What the iPhone 17e Simulator can
measure is below in "Limits"; what it cannot (the frame rate, the timer count at which an iPhone falls behind, the
extension's memory against its device limit, the Lock Screen) is marked so, and needs the test widget on an iPhone.
Both widgets the task asked for, the breathing circle and the launcher squircle that grows and shrinks, are in the
Test: Animation widget (T-5662; a test widget, not a premade, by an Investor #325 c7091558334), and the Investors have
seen them on an iPhone in TestFlight builds 10 and 11 (the reports below). The history of the runs follows.

The first Home Screen runs found that the loop, as built, does **not move** on the iPhone 17e
Simulator. The 11-27 run found why: that Simulator's Home Screen does not redraw a `.timer` text, as XCUIScreen sees
it (a timer in the system font read the same, pixel for pixel, 3 s apart), so a frame rate cannot be measured there,
only on an iPhone. It also fixed the mask cell, so a masked frame, not the unmasked base frame, now covers the widget.
There is still no gap-free frame rate, timer count or loop length to state, and no cap for T-5662 or T-5829 to use.
The 11-29 run, with the strip test frame fixed, drew 301 timers in one widget with no blank frame. The 11-30 runs, with the cap
raised for the run only, drew 1201 timers with the breathing frame; the strip frame stopped drawing at 1001, by its
own view count, not the timers.
On an iPhone the loops do move: an Investor, 11-30 8:02 AM ET (#325 c7279261760, log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md), on the Test: Animation
widget of the TestFlight build then installed (build 10: each Home Screen loop 50 frames in 10 s, 5 a second; the Lock
Screen circle 20 frames in 10 s, 2 a second): "They are working (on both the home screen and lock screen) but are very
choppy". That is a report, not a measurement of ours: no frame rate, gap count or memory figure came with it.
Section "Limits" says what was measured and what was not.

## How it is built

- **Fonts:** `pywidget/ios/scripts/make_mask_fonts.py` writes six TrueType fonts in our own code, no outside font,
  library or tool (Commandment 6). For loops of 2, 5 and 10 s: a frame font F*P* draws a full box for the seconds'
  ones digits d with d % P = 0 and nothing for the rest; a split font S*P* draws a box for the loop's second half.
  1.4 KB each; bundled in the app and the widget extension (UIAppFonts).
- **View:** `Shared/Animation/TimerMaskView.swift`. Each frame is masked by `Text(date, style: .timer)` in a mask
  font, pinned so only the ones digit shows, so the frame is visible for 1 s of every P. In a widget a `.timer` text
  takes all the width it is offered and starts at its leading edge, so the cell offers it 12 ems, trailing-aligned
  (head truncation as a fallback), and pins that wide frame's trailing edge into its one-em square (T-5640, 11-27).
  Frame *i* starts *i* x P / N seconds after one fixed reference date; frames stack in order, so the newest one on is on top. Two half-stacks
  (the second under the split font's mask) and an unmasked last frame underneath mean a late timer shows the frame
  before it, never a gap. Timers per widget: N + 1. Public APIs only; no private clock API (2.5.1).
- **Node:** `ui.Animation(drawn, frames, seconds, fill, ground)` (pywidget_ui, viewtree.schema.json,
  `Shared/Animation/TreeAnimation.swift`), reference date 2026-01-01 12:00 AM UTC for every widget, Always On shows
  frame 0.
- **Proven at a desk** (unit tests, ImageRenderer): the frame on top is the plan's at every sampled phase
  (TimerMaskRenderTests). ImageRenderer draws the timer as a plain string; the Home Screen does not (below).

## How it is measured

`WK_ANIM=1 WK_ONLY=testWAnimationLimitsOnTheHomeScreen pywidget/ios/scripts/widgetkit_check.sh <out>` on the
pywidget-wk-check Simulator (iPhone 17e, iOS 27.0), `UITests/AnimationLimitsTests.swift`. It first installs a font
probe (the loops' timer drawn visibly, once in the F2 mask font and once in the system font) and shoots it; then it
places a small (breathing circle) and a medium (strip) widget of a person's own id (`new_widget`) and, phase by
phase, installs a strip of N cells over P seconds and shoots the screen as fast as XCUIScreen allows for 12 s (55 to
62 shots a phase). Each shot reads which cell is lit (the red run on the widget's middle row) and compares it with the
frame due at the shot's time. One JSON line a phase goes to `<out>/anim-limits.jsonl`: gaps (no cell lit), lag
against the plan, and how many distinct cells were lit (`lit_distinct`: a loop that moves lights many, a stuck one
lights one). The script samples the extension's footprint every 2 s into `<out>/anim-footprint.tsv`.

Runs, 2026-11-26 (kept in scratch T-5797-idris/) and 11-27 (scratch T-4185-idris/), each with its xcodebuild log in
ops/runs/:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How it is measured, scrolls sideways" style="--tw:421px" markdown="1">

| Run | What it showed |
|---|---|
| 2:02 AM | Harness fault: the document had no `timeline.sampled_at`, which the install requires. Fixed |
| 2:13 AM | Every phase read as a gap: an unknown `pywidget.premade.*` id draws the Pro card. Fixed: the widget is `new_widget` |
| 2:24 AM | The loops draw: no gap in phases of 21 to 121 timers. The lag is spread over the whole loop (2 fps: within one frame in 15 of 58 shots) |
| 2:51 AM | With `lit_distinct`: **one cell lit in every shot of every phase, always the last** (the unmasked base frame). The font probe: the mask font does reach the widget (box glyphs drawn), and the timer reads "7903:54:00" (hours since the reference date) and is **truncated at its tail** ("7903:5..." in the small size), so the ones digit the mask needs is never drawn |
| 3:04 AM | Trial, not kept: the cell given four ems and `.truncationMode(.head)`. A masked frame now shows (cell 12 of 20, 46 of 60), but over the left part of the small circle only, and **still one cell in every shot of a phase**: the loop did not move in any 12 s window |
| 11-27 7:07 AM | With the cell fix above (ops/runs/xcodebuild-20261127-070715.log, scratch T-4185-idris/t5640-redraw/). **Redraw probe:** the medium font probe shot twice 3 s apart: Vision read "7932:11:20" both times from the system-font timer, and 0 pixels changed in either half of the widget. The Home Screen did not redraw the timer in those 3 s. The system-font timer is drawn from the widget's leading edge and the small one is cut at its tail ("7932:1..."), as the 2:51 AM run saw. **Phases:** a masked frame now shows across the whole strip and the whole circle (cells 9, 48, 26, 12 and 100 in the five phases that drew), not the base frame; still one cell in every shot of a phase, as the probe predicts. 151 to 301 timers: no cell read, the strip's spacing again |
| 11-27 1:04 PM | The redraw probe again, a longer wait (scratch T-4185-idris/anim10/, its log anim10.log and try1.log). One shot of the placed font probe 65 s after the first: the status bar reads 1:08 PM, and the medium widget's system-font timer still reads "7938:06:56", which is 1:06:56 PM EST counted from the reference date, the time the widget was drawn. So in at least 65 s the Home Screen did not redraw the timer, as XCUIScreen sees it, while the rest of the screen did (the clock). Two shot pairs, 3 s and 65 s, one Simulator and one iOS; not tried on another Simulator model |
| 11-29 11:08 PM | The strip test frame fixed (What is next 3: past 60 frames the strip keeps 60 cells, 1 pt apart, and each frame lights its share), and two phases added past the renderer's cap (ops/runs/xcodebuild-20261129-230822.log, scratch T-4185-idris/anim11/, 8 s a phase). **151, 201 and 301 timers now draw**: a lit cell read in every shot (39 or 40 a phase, no gap), so the 11-26 "no cell read" was the old strip, as said. **451 and 601 timers:** the medium widget is blank in every shot, but 450 and 600 frames are over `TreeAnimation.maxFrames` (300), so the node drew nothing by our own rule; that is our cap holding, not an iOS limit. Still one cell lit in every phase (the loop does not move here). The extension's footprint over the run: 154 samples, median 18.8 MiB, highest 66.1 MiB |
| 11-30 5:16 AM | The cap raised to 3000 for the run only (`TreeAnimation.maxFrames`, scratch copy, not committed), strip phases of 300 to 2400 frames at 10 s, 8 s a phase (scratch T-4185-idris/anim12/, its xcodebuild log in the scratch copy's ops/runs/xcodebuild-20261130-051555.log). **301, 451, 601 and 901 timers draw** (a lit cell in every shot). **1201, 1801 and 2401: no cell lit in any shot**, and each phase's saved screenshot shows WidgetKit's placeholder (a grey bar on white) where the medium widget was. The extension did not crash (one process through the run, 0 crash reports, 0 fatal errors); its footprint's median rose from 21 to 23 MiB (300 to 900 frames) to 39, 228 and 341 MiB (1200, 1800, 2400), single samples up to 928 MiB |
| 11-30 5:30 AM | Narrowed and split (scratch T-4185-idris/anim13/, harness diff anim13-harness.diff beside it, log ops/runs/xcodebuild-20261130-053032.log in the scratch copy). Strip: **901 draws; 1001, 1101 and 1201 light no cell in any shot**, and their saved screenshots show the placeholder. Then the same 1201 and 901 timers with the **breathing** frame instead of the strip: **both draw** (red on the widget in every shot; the saved screenshots show a frame of the circle), footprint median 23 MiB, at most 46. So the break at 1001 is the strip test frame, not the timer count: the strip draws 60 cells in each of its N frames (54,000 cell views at 900 frames, 60,000 at 1000). The breathing phases' cell reading means only "red is on the widget", not a frame due; the shot shows which frame |
| 12-01 9:15 PM | The redraw probe by a second method, so the frozen timer is not an XCUIScreen artefact (scratch T-5797-idris/redraw/, run.log and host/, the xcodebuild log ops/runs/xcodebuild-20261201-211533.log). `WK_ANIM=probe WK_KEEP=1`: the test's own pair, 3 s apart, read "8042:21:01" both times, 0 pixels changed. Then, with the test over and no XCTest attached, three shots of the kept Simulator from the Mac side (`simctl io screenshot`, the device's own framebuffer) at 9:22:21 PM, 9:22:26 PM and 21:22:55: the three files are **byte for byte the same**, and the medium widget still reads "8042:21:01", the time it was drawn, so the Home Screen did not redraw the timer for at least 114 s. The device was booted headless (the Simulator app was not open); with the Simulator app showing the device was **not tried**, as other runs were using the Mac mini's Simulators then |

</div>


## Limits

Measured on the iPhone 17e Simulator, iOS 27.0, Home Screen, 2026-11-26 to 11-30:

- **Frames on screen without a gap:** no gap in any shot with 21, 51, 61, 121, 151, 201 and 301 timers in the
  medium widget (the base frame under the stacks is always there; 151 to 301 read on 11-29 with the fixed strip). A
  still picture, though: on this Simulator no frame after the first is ever shown.
- **Gap-free frame rate:** **not measured, and not measurable on this Simulator.** The loop did not move (one cell lit
  through every 12 s phase) because the Home Screen there does not redraw a `.timer` text, as XCUIScreen sees it
  (the 11-27 probes, 3 s and 65 s apart), nor from the Mac side with no XCTest attached (12-01, 114 s, byte-identical
  shots of a headless boot). It needs an iPhone: the test widget in a TestFlight build (T-5662), filmed
  by an Investor. On an iPhone, reported not measured (11-30, above): the Home Screen loops play at 5 a second and the
  Lock Screen circle at 2 a second, and both read as "very choppy", which is what 5 and 2 frames a second look like;
  it says nothing yet about where a faster loop falls behind.
- **Timers per widget before it stops drawing:** **not reached on this Simulator up to 1201.** With the cap raised for
  the run only (11-30), 1201 timers in one medium widget drew with the breathing frame (beside 21 in the small one), so
  the transcript's 150 to 200 is not a limit here. What stopped drawing was our strip test frame: 901 timers draw,
  1001 to 2401 show WidgetKit's placeholder, with no extension crash. The strip draws 60 cells in each frame, so that
  break follows the view count of the frame we draw (between 54,000 and 60,000 cell views), not the timers. Above 1201
  was not looked for with a light frame. On an iPhone, where the timers actually redraw and the extension has a memory
  limit, not measured.
- **Loop length:** **not measured** as a limit. As built, a loop lasts 2, 5 or 10 s (`AnimationPlan.periods`: the
  seconds' ones digit repeats every 10 s, so a loop's length divides 10), holding at most 300 frames
  (`TreeAnimation.maxFrames`). Whether a longer loop of known frames (one font per frame slot) plays without a jump
  needs a timer that redraws, so an iPhone.
- **After a reload** (the same tree installed again): it draws with no gap; whether the phase carries on cannot be
  read while the loop does not move.
- **Extension memory:** the median footprint while a phase held was 18.5 to 23.1 MiB for 20 to 300 frames
  (11-26); over the whole 11-29 run, with the 60-cell strip, 18.8 MiB median and 66.1 MiB at most.
  On 11-30, 1201 breathing frames: 23 MiB median, 46 MiB at most; the strip at 1200 to 2400 frames, 39 to 341 MiB
  median, so a frame's own drawing, not the timer count, drives the memory.
  Single 2 s samples jumped to 116 to 491 MiB: in the 2:24 AM run at 150, 200 and 300 frames (116, 248, 451 MiB), in
  the 2:51 AM run at 20 frames just after the probe (298) and at 300 (491), so a peak cannot be tied to the frame count
  yet, and the strip frame draws N cells in each of N frames (N squared views). The Simulator has no extension memory
  limit; a device figure against ADR-007 s6's margin needs a real iPhone. Not measured there.
- **Lock Screen and Always On:** **not measured** (the harness places Home Screen widgets only). Reported on an
  iPhone (11-30, above): the Lock Screen circle plays, as the Home Screen loops do. Always On not reported.
- **30 and 60 frames a second (T-6330):** **not measured, and not measurable on this Simulator** for the same reason
  as the rate above. The Test: Animation widget now plays 5, 30 or 60 a second by its settings (5: 50 frames in 10 s
  at every size, the Lock Screen circle included, where build 10 had 20; 30 and 60: 150 and 300 frames in 5 s; the
  strip 20 cells a loop), with 30 the default until an iPhone recording says which rate stays gap-free on the Home
  Screen and the Lock Screen and inside the extension's memory limit. On this Simulator the 1201-timer run above
  already holds more timers than the 60-a-second Large size (623), but the Simulator has no extension memory limit:
  the 30-a-second counts (151 Small, 302 Medium) and the 60-a-second ones are not measured against ADR-007's C (30 MB
  on the one phone measured). 5 a second is the fallback if a widget draws blank.
  On an iPhone, reported not measured: on build 11 (12-01), an Investor said the 30 a second default works and the
  Home Screen animation is smooth (#325 c7319082271, as T-6675's board line records it). No frame count, gap count,
  Lock Screen word, 60 a second word or memory figure came with it, so 30 stays the default and no rate is yet
  written down as measured. In the same message, tapping the widget in the Gallery crashed the app: the app's own
  preview drew the mask stack, not the widget (T-6675, documents/app/animation-premade.md).
- **Cap, timers per widget view, and cap, frames a second:** none yet. T-5662's widget and T-5829's node wait for them.
- **T-5829's own frames, held until an iPhone measures them** (Odalys's review of a309fccbbe, 12-01): not the drawn
  loop's 300. At most **50 frames** a loop, the largest single loop an iPhone has been seen drawing (build 10's Home
  Screen loops, the 11-30 report above; a report, not a limit found). Their bitmaps together decode to at most
  **2,750,000 pixels**: every frame sits in the mask stack at once, so every bitmap is decoded together, at 4 bytes a
  pixel, against ADR-007 s3 item 3's 11 MB widget peak (W = 23 MB free at rest on the one phone measured, C = 30 MB
  there, with the 2 x margin). That is about five full-size Medium frames at 3x (1.9 MB each) or twelve Small ones.
  Past it the renderer draws the still frame alone (`TreeAnimation.ownPictureBudgetPixels`, `ownMaxFrames`);
  ui.validate refuses inline pictures past it and every loop past 50 frames, and the schema holds 50.

## What is next

1. Done 11-27: the probe. The Simulator's Home Screen does not redraw a `.timer` text, so the rate, the timer count
   at which drawing falls behind, and the loop length are for an iPhone, not this harness. What the Simulator can
   still show: that a masked frame, not the base frame, covers the widget when it is drawn. It cannot show that it
   is the frame due then: with the picture still for 12 s, the lag against the plan runs through the whole loop, so
   its median says nothing.
2. Done 11-27: the ones digit is inside the cell (a 12-em trailing-aligned frame); a masked frame covers the widget.
3. Done 11-29: the strip keeps 60 cells past 60 frames, and 151 to 301 timers read.
4. Done 11-30: above 301 on this Simulator, with the cap raised for the run only. 1201 timers draw with a light frame;
   the strip frame stops drawing at 1001 by its own view count. `TreeAnimation.maxFrames` stays 300 until an iPhone
   number replaces it.
5. Moved to T-7015 (12-03): the frame rate, the loop length and the timer count at which an iPhone falls behind, from the Test:
   Animation widget (T-5662) in a TestFlight build; then the measured caps, in the two lines T-5662's test reads.
{% endraw %}

</div>
