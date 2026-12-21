---
layout: "default"
title: "The iPhone battery check for moving tiles (T-8663)"
section: "documents"
description: "These lines are rules we chose before any run, not measured figures. They read the full set of four runs."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/tiled-battery.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 61 · Mon Dec 21</span><span><code>pywidget/docs/research/tiled-battery.md</code></span></div><h1>The iPhone battery check for moving tiles (T-8663)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Wrenna, 2026-12-21. Step 13 of [`pywidget/docs/design/home-screen-designer.md`](home-screen-designer.html) (from T-8635, Evan's ask, an Investor
#503 c7678006924). It is written for an Investor to run on their own iPhone. Everything iOS-specific here is either
read from our own code and docs or named as unknown. Nothing in this file is a measured battery or frame-rate figure:
no iPhone has run this check yet.

**This check goes on the Investors' iPhone list (#422), which holds nothing up.** Still stays the default until the
check has run and been read, so no build waits for it.

## Moving against Still

### What it decides

The tiled set is three daily widgets, **Waves weather** (Medium), **Waves time** and **Waves sunset** (Small), whose
backgrounds are pieces of one picture of waves (T-8636; `documents/app/tiled-widgets.md`). Each tile has two forms:

- **Still**: one frame, no timer. The free default.
- **Moving**: a loop of 300 frames over 10 seconds (30 a second), every widget counted from the same date, so the
  bands are meant to stay joined while they move (`pywidget/ios/Shared/TiledGround.swift`, `frames = 300`). It is the
  Animation component, so it is Pro.

The design doc leaves one question to an iPhone: does an hour of three moving tiles cost more battery than the same
hour of the same three still ones, and does the loop really play at its rate? The answer decides whether Moving may
become the default or stays a choice ("Battery and refresh"; "What would make this fail": "If an hour of three
moving tiles costs visibly more than the still form, Moving stays a choice").

What we know already, and what we don't:

- **Refresh budget: the loop doesn't use it.** Apple lists "The widget performs an animation" among the reloads it
  does not count ([A3], saved at `research/inbound/apple/developer.apple.com/documentation_widgetkit_keeping-a-widget-up-to-date.md-0b3389e1.html`).
  That is about the reload budget, not about battery.
- **Battery: no figure exists.** There is no iPhone figure for power. The only figures we have come from the
  Simulator: the widget extension's memory peak was 52.3, 51.8 and 52.0 MB with three moving tiles, and 23.0 to
  38.5 MB with the still ones (`documents/app/tiled-widgets.md`, What was seen). That is above the ~30 MB that
  developers commonly report as the limit. Apple publishes no limit, and the Simulator enforces none. So a moving
  tile might be stopped on a phone. This check watches for that too.
- **Frame rate: not measured.** The Simulator never redraws the timer text the loop runs on, so only an iPhone can
  show it.

### Before it can run: what today's build allows

The latest TestFlight build is Build 23 (`ops/build-notes-0.1-23.txt`). It holds the tiled set's code (T-8636 went into
Build 22). **But Build 23 has no way for a person to get the three widgets or switch them:**

- **Getting them.** No Gallery tile or Layouts <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> card offers the tiled set (`Premades.tiled`: "the Gallery, the
  paywall ... don't see the set"). The one path written to get them is the seed `PW_SEED_TILED`
  (`LayoutTilesSeed.swift`), which is compiled only into Debug builds (`#if DEBUG`), as is the layout editor's Debug
  Get (`LayoutEditorDebug.swift`). TestFlight builds are Release (`tools/upload.sh`, `-configuration Release`).
- **Switching Moving and Still.** No switch exists on any screen. In this first build, the switch is one line at the top
  of each widget's own file: `MOVING = False` for Still, `MOVING = True` for Moving (`documents/app/tiled-widgets.md`,
  Still and moving). The designer's **Background** choice is a later step and is not built.

So the check needs **a build in which the three tiled widgets can be got**. That could be the designer's Background
choice, or any other Get path the team ships first. Until then, this page is ready and waiting. When such a build
exists, the switch is whatever it offers. If it is still the `MOVING` line, the Investor changes it in each project's
file in PyWidget's editor and saves (see "Switching" below). Whoever ships that build should update this paragraph
with the real screen names.

### What you need

- Your iPhone, with the build that offers the tiled set, from TestFlight.
- PyWidget's **Settings > Developer mode > Unlock Pro** turned **on**, for every run. Moving is Pro, and without
  Unlock Pro a free account sees the Pro card instead of the loop. Keep it on for the Still runs too, so the two runs
  differ in one thing only.
- Two hours for the basic pair of runs, or four hours for the full set (see "Order of runs"). They can be on two
  days.
- The charger, and a place out of the sun where the phone can lie still, at room temperature.

### Setup (once, before the first run)

1. **Write down** the iPhone model and the iOS version (Settings > General > About). The widgets find their places on
   two classes of screen only: the iPhone 17e class (390 x 844 points: the 17e, 16e, 14, 13 Pro, 13, 12 Pro, 12) and
   the iPhone 18 Pro (402 x 874). On any other iPhone, with Display Zoom on, or with large icons, each widget draws its
   waves **On its own** rather than joined (`documents/app/tiled-widgets.md`). That is fine for battery, which is the
   same loop either way. Just say which you saw.
2. **Get the three widgets** into Projects with the build's Get path.
3. **Place them in PyWidget's Home Screen layout** (Projects > the Home Screen row) as the seen test placed them:
   Waves weather, Medium, row 1 on the left; Waves time, Small, row 3 on the left; Waves sunset, Small, row 3 on the
   right, beside it. Save. Saving writes the record the widgets read their places from.
4. **Put the same three on your real Home Screen**, on one page and in the same places. For each one: add a
   PyWidget widget of that size, touch and hold it, choose **Edit Widget**, and set **Widget** to its row ("Waves
   weather", "Waves time", "Waves sunset"). In the seen test the rows read like "Waves time (<id>.tiled_time)", with
   the widget's key in brackets. Use a page with nothing else that moves (no other animated widgets).
5. **Accessibility > Motion > Reduce Motion: off.** With Reduce Motion on, the tiles draw the still frame, so a
   "Moving" run would quietly measure Still (`TiledGround.swift`: Reduce Motion and the dimmed Always On screen draw
   the still).
6. **Battery Percentage on** in the status bar (Settings > Battery), so the level can be read in whole percent.
7. **Pick one appearance**, Light or Dark, and keep it for every run. The two palettes differ, and a dark screen may
   cost a different amount. Say which you used.

### Conditions for every run (the same each time)

- **Charge.** Charge the phone, unplug it, and let it rest 15 minutes off the cable. Then note the level. Every run
  starts at the same level. If the phone stops charging below 100%, use the level it stops at, the same for every run.
  The phone stays unplugged for the whole run.
- **Brightness.** Auto-Brightness off (Settings > Accessibility > Display & Text Size), and the brightness slider in
  Control Center set to the middle and left there. True Tone and Night Shift set the same in every run.
- **Low Power Mode off.** (It is not part of this check. An optional run is below.)
- **Apps closed.** Swipe every app away in the App Switcher, PyWidget too. The Weather widget fetches its forecast
  only while PyWidget is open (`documents/app/tiled-widgets.md`), so PyWidget stays closed for the hour.
- **Network.** Airplane Mode on, with Wi-Fi and Bluetooth off. Nothing in either form needs the network during the
  hour, and this keeps radio use out of the comparison. If you would rather leave Wi-Fi on, leave it on in every run
  and say so.
- **Interruptions.** A Focus such as Do Not Disturb on, so no notifications light up banners.
- **Screen.** Auto-Lock set to **Never** (Settings > Display & Brightness), so the Home Screen stays lit for the hour.
  The phone lies flat, face up, untouched, on the page with the three widgets. The dimmed Always On screen shows the
  still frame (`TiledGround.swift`), and a locked phone isn't showing the page, so the two forms would not differ.
  Put Auto-Lock back afterwards.

### Switching Moving and Still

Use whatever the build offers (see "Before it can run"). If the switch is still the `MOVING` line:

1. Open PyWidget, open the project (Waves weather, then Waves time, then Waves sunset), and in its file change the line
   near the top to `MOVING = True` for a Moving run or `MOVING = False` for a Still run. Save.
2. Go to the Home Screen and **look**: in a Moving run, all three tiles' waves must be drifting; in a Still run, none
   may move. If a tile doesn't show the form you set, don't start the hour. Note it and send it back. The switch not
   taking is a finding in itself.
3. Close PyWidget in the App Switcher before you start the hour.

### One run, step by step (one hour)

1. Set the form (Still or Moving) and check it on the Home Screen, as above.
2. Meet every condition above. Note the **start level** (whole percent) and the **clock time** on the phone, with
   AM or PM.
3. Take a **screenshot of Settings > Battery** (the level graph and the list of apps beneath it). Then go back to the
   Home Screen page with the three widgets.
4. **Start clip.** Two minutes in, start a screen recording from Control Center and record the Home Screen, untouched,
   for 30 seconds. Then stop it. Keep the clip short, because recording costs battery too. Every run takes the same two
   clips, so that cost is the same in each.
5. Leave the phone untouched on that page.
6. **End clip.** At 55 minutes, take a second 30-second recording the same way.
7. **At 60 minutes**, note the **end level** and the clock time, and take a second screenshot of Settings > Battery.
8. While it ran, note anything you saw: a tile gone blank or grey, a tile stuck on one frame, waves stepping or
   jumping where two tiles meet, the phone warm to the touch, a temperature warning.

Do the Still run and the Moving run with the same steps, same length and same conditions. Only the form differs.

### Order of runs

- **Basic (two hours):** Still, then Moving, each from the same start level (recharge and rest 15 minutes between).
- **Full (four hours, may be two days):** Still, Moving, Moving, Still. The two Still runs show how much the level
  moves from one run to the next with nothing changed, which is the noise the Moving runs are compared against. The
  mirrored order evens out the phone warming or ageing across the session.

The decision below needs the full set. The basic pair gives a first look and can only keep Moving a choice.

### What to send back

Reply on **#422** (the Investors' iPhone list) with, for each run:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What to send back, scrolls sideways" data-n="1 3 4 5 6 7" style="--tw:431px" markdown="1">

| Run | Form | Start level | End level | Start time (AM/PM, zone) | End time | Notes |
|---|---|---|---|---|---|---|
| 1 | Still | | | | | |
| 2 | Moving | | | | | |
| 3 | Moving | | | | | |
| 4 | Still | | | | | |

</div>


and once for the session: the iPhone model, iOS version, Light or Dark, Wi-Fi on or off, whether the three widgets
joined or each drew On its own. Attach the two Battery screenshots and the two clips from each run (a link to a shared
folder is fine if the clips are too large for GitHub). Crop or leave out anything personal. The company reads only the
PyWidget rows and the three widgets. The company does not post anywhere. The Operator brings the reply in.

### How the company reads it

- **Battery.** For each run: drop = start level minus end level, in percentage points. The Still-to-Still spread is
  the difference between the two Still runs' drops. The Battery screenshots are read for whatever they show against
  PyWidget. We hold no saved Apple page that says which row a widget's drawing is counted under (PyWidget's own, the
  Home Screen's, or none), so the per-app list is a hint, not the measure. The level drop is the measure.
- **Frame rate.** Each clip's own frame rate is read from the file first. The build 10 recording from an Investor's
  phone ran at about 44 frames a second ([`build10-developer-mode-411.md`](build10-developer-mode-411.html)), above the loop's 30, but each clip is
  checked, not assumed. Then, for each widget, a crop of its ground is compared frame to frame, as Pernille read the
  build 10 recording, and the company counts the distinct pictures in each second of each clip. In a Moving clip the
  loop should give 30 a second. In a Still clip the ground should give none (only Time's minute may change).
- **Joining while moving.** Whether the three tiles show the same frame at one instant is T-8654's measurement (step 4,
  numbered frames), not this one. Here we only note whether bands visibly step at the seams.
- The read goes into this file under a new heading "Results", each figure with the run it came from. The design doc's
  "Battery and refresh" line is then updated.

### The decision rule

These lines are rules we chose before any run, not measured figures. They read the full set of four runs.

**Moving may become the default only if all of these hold:**

1. **Every Moving run kept moving**: all three tiles drifted for the whole hour, with none blank, grey or stuck in
   either clip or in the Investor's notes.
2. **The rate holds**: in both clips of both Moving runs, every widget shows at least 25 distinct pictures in every
   second (the loop is 30), and no half-second passes without a change. If a clip's own rate is under 30, this line is
   read against that rate instead, and the reply says so. The bands move a little each frame, and a recording may
   merge two near-alike frames. If the clips can't separate the frames, the read says "rate not resolvable", not
   "rate failed", and this line is unmet until another way of reading the rate is found.
3. **The battery cost can't be told from noise**: each Moving run's drop is no more than the larger Still drop plus
   the Still-to-Still spread, and at most 1 point above the larger Still drop. One point is the smallest step the
   level shows.
4. **Nothing else stood out**: no temperature warning, and the phone no warmer in a Moving run than in a Still run, in
   the Investor's words.

**Anything else keeps Moving a choice**, as the design doc already has it: Still free and the default, Moving offered.
If a Moving run's drop is 3 points or more above the larger Still drop, or a tile went blank, the reply also says so
for Idris. Then the loop is a candidate for the cheaper cuts the T-8636 page names (150 frames at 15 a second,
smaller tiles, or one loop shared), each of which needs this check again.

**What this rule does not decide.** Even if Moving passes, whether it becomes the default for everyone is the
Investors' call, because Moving is the Animation component, which the Investors put in Pro (#41). The design doc's
line is "Still is free and the default, Moving is a choice that shows the Pro card on a free account, unless the
Investors rule otherwise". A pass only means battery and rate are no reason against it.

### Optional: Low Power Mode

Low Power Mode is **not measured** by the runs above, and it is not part of the decision. We hold no saved Apple page
on what Low Power Mode does to a widget's timer text, so whether it slows or stops the loop is unknown. To learn it,
add one optional pair with the same steps and Low Power Mode **on** for both: Still, then Moving. Send it back marked
"Low Power Mode". The company reads it the same way and reports it apart.

### What this check does not measure

- Whether three tiles stay in step frame for frame (T-8654, step 4).
- The widget extension's exact memory on a phone. A tile going blank in a Moving run is a sign of it, not a number.
- Other iPhones, iPad, StandBy, the clear or tinted Home Screen, and Always On, which draws the still frame.
- A full day of normal use. This is one hour, screen on, untouched, chosen so the two forms differ in one thing only.

## Sources

- [`pywidget/docs/design/home-screen-designer.md`](home-screen-designer.html): "2. Tiled backgrounds", "How far a widget can animate", "Battery
  and refresh", "What would make this fail", Build steps 1 and 13.
- `documents/app/tiled-widgets.md` (T-8636): Still and moving, What was seen (the memory figures and run ids), Not yet.
- `pywidget/ios/Shared/TiledGround.swift` (300 frames, 10 s; Reduce Motion and the dimmed screen draw the still; Pro
  via `ProComponents.hasAnimation`); `pywidget/widgets/premade/tiled/*.py` (`MOVING = False`; the titles "Waves
  weather", "Waves time", "Waves sunset"); `pywidget/ios/Shared/Premades.swift` (`Premades.tiled`);
  `pywidget/ios/App/Layouts/LayoutTilesSeed.swift`, `LayoutEditorDebug.swift` (`#if DEBUG`); `tools/upload.sh`
  (Release); `ops/build-notes-0.1-22.txt`, `ops/build-notes-0.1-23.txt`.
- [A3] Apple, "Keeping a widget up to date", https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date,
  saved under `research/inbound/apple/developer.apple.com/` (listed in [`pywidget/docs/research/widget-animations.md`](widget-animations.html),
  section 8, as read 2026-10-26, T-0012).
- [`pywidget/docs/research/build10-developer-mode-411.md`](build10-developer-mode-411.html) (the Developer mode group and Unlock Pro; how a screen recording
  from an Investor's phone was read frame by frame; its about 44 frames a second).
- [`pywidget/docs/research/L2-refresh-budget.md`](l2-refresh-budget.html), [`L20-live-widget.md`](l20-live-widget.html): refresh budget only. Neither has a battery figure.
- The iPhone Settings names above (Battery, Display & Brightness, Accessibility, Control Center) are given as places to
  look. No saved Apple page backs them, and names may differ slightly by iOS version.
{% endraw %}

</div>
