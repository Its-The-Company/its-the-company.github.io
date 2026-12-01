---
layout: "default"
title: "Build 10 on an iPhone: steps, location and the two test widgets (T-4188, T-5658, T-5661; issue #413)"
section: "documents"
description: "Checked by Pernille, 2026-12-01, from Evan&#x27;s screen recording of build 10 (TestFlight, internal; built from main 3d715a3b58), iPhone 15, iOS 27.2.1 (Evan, #413 c7311230378, 7:30 AM ET 12-01). The recording is 7 min 1 s\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/build10-steps-location-413.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 41 · Tue Dec 1</span><span><code>pywidget/docs/research/build10-steps-location-413.md</code></span></div><h1>Build 10 on an iPhone: steps, location and the two test widgets (T-4188, T-5658, T-5661; issue #413)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Checked by Pernille, 2026-12-01, from Evan's screen recording of build 10 (TestFlight, internal; built from main
3d715a3b58), iPhone 15, iOS 27.2.1 (Evan, #413 c7311230378, 7:30 AM ET 12-01).
The recording is 7 min 1 s (420.8 s, 1180 x 2556, about 45 fps), 7:07 to 7:14 AM on the phone's clock.
It was read as one frame every 2 s at 600 px wide, then every 1 s at full width where a step happened. Times below
are from the start of the video (m:ss); the JPEG names carry the same moment as mmss.

Location readings are not copied here: no distance, direction, place name, map or coordinate. The key frames are
cropped to widgets that show none. Other personal data in the frames (the Apple Account name, the Wi-Fi name, the
Investor's other widgets and photos) is not copied either.

## Per-check result


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Per-check result, scrolls sideways" data-n="1" style="--tw:828px" markdown="1">

| Step | Check | Result | Time |
|---|---|---|---|
| 1 | TestFlight shows PyWidget 0.1 (10) | not shown (the recording starts at the Home Screen; Evan's reply says build 10) | - |
| 2 | Steps and floors tile asks for Motion & Fitness with an Allow button | not shown: allowed before, the tile already shows steps, so the card's skip to step 4 applies | 0:22 |
| 3 | iOS Motion box wording; after Allow the tile shows steps, no button | box not shown (allowed before); tile shows steps and floors, no button: passed | 0:22 |
| 4 | Distance tile: no Allow Location button | passed (allowed before; iOS Settings shows "While Using the App or Widgets" at 5:05) | 0:46 |
| 5 | Places row says 1 place | passed (one place was already saved, so Add Place was not repeated) | 0:54 to 1:06 |
| 6 | Small widget set to Steps and floors | passed | 3:10 |
| 7 | Small widget set to Distance; large widget set to Test: Permissions | Distance passed 2:58; Test: Permissions was placed small at 4:00 and made large only at 6:08, after the location-off step | 2:58, 4:00, 6:08 |
| 8 | After Refresh widgets now: Steps shows today's steps | passed ("Refreshing..." 4:24, read 4:30) | 4:30 |
| 8 | Distance shows how far and which way | passed (a distance and a compass direction, "as of 7:12 AM") | 4:30 |
| 8 | No widget blank | passed | 4:30 |
| 9 | Test: Permissions top line counts pass, fail, not here | passed: "8 pass · 0 fail · 2 not here" | 6:08 |
| 9 | Location "allowed while using" with "fix yes, within ... m" | not shown: the large widget was first read after Location was set to Never | - |
| 9 | Steps and motion "allowed" with today's steps | passed | 6:08 |
| 9 | Time zone names your zone | **failed**: "no zone name · UTC-05:00" (the widget ticks it) | 6:08 |
| 9 | Ask in the app and Send test say "not built yet" | passed | 6:08 |
| 9 | Any line with a cross | none | 6:08 |
| 10 | iOS Settings: PyWidget Location set to Never | passed | 5:05 to 5:07 |
| 10 | Motion & Fitness turned off | not done: on at 5:05 and never turned off in the recording | 5:05 |
| 11 | Distance says "Location is off" and "Allow location for PyWidget to see distances." | passed (Refresh 5:13 to 5:28) | 5:30 |
| 11 | Steps and floors says "Motion is off" | not shown (Motion stayed on; the widget still shows steps) | 5:30 |
| 11 | Test: Permissions Location "denied (or Location off), no fix read" with a tick | passed (the large widget's rows are from the 5:13 refresh, the last before 6:08) | 6:08 |
| 11 | Test: Permissions Steps and motion "denied, no count read" with a tick | not shown (Motion stayed on) | - |
| 12 | Location back to While Using | passed ("While Using the App or Widgets"); after Refresh at 6:46, Distance shows a distance again, "as of 7:14 AM" | 5:39, 6:54 |
| 12 | Motion & Fitness back on | not needed (never off) | - |
| 13 | Test: Libraries "App column: now" with a tick | passed | 6:20 |
| 13 | "Widget column: no run there yet" with a dash | passed | 6:20 |
| 13 | Each group's app part is ticks, or dashes with their reason | **failed**: "88 pass · 1 fail · 5 not here"; Packages (8) app ✓7 ✗1; "✗ parso 0.8.7, app: imported, one line parsed gave the wrong answer" | 6:20 |
| 14 | Stop and send the recording | passed (AirDrop to the Mac mini's Downloads) | 7:01 |

</div>


Summary: 18 checks pass and 2 fail (time zone name, parso). 5 are not shown: the version line, the Motion
prompt, the Location "allowed" row of Test: Permissions, and the two Motion-off checks. Motion & Fitness was never
turned off (step 10), so its back-on step was not needed. Step 7's large widget came late, but nothing was lost
by it except the Location "allowed" row. The missing parts need steps 9 to 12 again: read the large Test:
Permissions widget while Location is on, then turn Motion & Fitness off and back on.

## Failures and their likely causes

**F1. Time zone row: "no zone name · UTC-05:00" (6:08).** `read_zone` in
`pywidget/widgets/testflight/permissions.py:231-245` takes the zone name only from the `TZ` environment variable
or from where `/etc/localtime` links to. Nothing in `pywidget/ios` sets `TZ` for Python, and on the iPhone the link
did not resolve to a path containing `zoneinfo/` (seen from the output; the sandbox's view of the link was not
traced on the device). With no name, the function returns a pass by design (line 245), so the widget ticks a row
the card expected to name the zone. The fix is for the app to hand Python iOS's own zone name
(`TimeZone.current.identifier`) for every run. That name then needs zone data to check against, which is the open
question of T-0703. Main does not fix it: `permissions.py` is unchanged since 3d715a3b58, and there is still no
`TZ` set anywhere in `pywidget/ios`.

**F2. Test: Libraries parso row (6:20).** The check in `pywidget/widgets/testflight/libraries.py:315-317` is
`parso.parse("x = 1\n").children[0].type == "expr_stmt"`. Parso 0.8.7 (the shipped wheel) parses that text, with
its trailing newline, as a Module whose first child is a `simple_stmt` node holding the `expr_stmt` and the newline.
Only without the newline is the first child the `expr_stmt`. Checked on the Mac with parso 0.8.7:
`[PythonNode(simple_stmt, [<ExprStmt: x = 1@1,0>, <Newline: '\n'>]), <EndMarker ...>]`. Parso imports and works
on the phone. The row's own expectation is wrong. Main does not fix it (`libraries.py` is unchanged since
3d715a3b58). The fix: parse `"x = 1"`, or check `children[0].children[0].type`.

## Things that look wrong (no step names them)

1. **Opening the app took no location fix. Only Refresh widgets now did.** The Gallery's Distance tile says "No
   location yet. Open PyWidget once to take a fix." while PyWidget is open, Location is allowed and the status bar
   shows location in use (0:22, 0:46 to 1:30, again 4:18). The Home Screen Distance widget, placed at 2:58, drew
   the previous evening's reading ("Last read 7:49 PM" with an orange clock) until Refresh widgets now at 4:24
   took a new one. Cause not found from the code read. A Gallery preview runs in the `preview` context, which
   `DeviceContextApp.swift:14` maps to widget mode and `DeviceSupport.swift:21` reads live only when the app is in
   the foreground. A run whose context reads as background gets the app-group copy (`LocationCall.swift`, the
   `sample` case), and an empty copy draws "No location yet". The phone's Widget run logs for the launch pass
   would settle it. The card's step 8 hid this, because it used Refresh widgets now.
2. **The Widget picker lists the person's own widgets by id** ("9c53c418-...-1dbcbb3aab59.distance", "...sites",
   "...habits"). It also shows near-duplicate names: Countdown and countdown, quote, tapcheck, altitude and
   altitude-2 (2:44, 3:56). The Gallery's copy of Distance is listed by its id, although the app said "Added to
   Projects as "Distance to a saved place"" (1:16). The cause is `pywidget/ios/Shared/WidgetPlacement.swift:63`,
   `WidgetChoice(id: $0, title: $0, kind: .own)`: an own widget's title is its id. Main still has it.
3. **Build 10 already has the second location widget.** The card says "a second widget for location is not built
   either", but iOS offers "Python location widget" ("Shows one of your widgets that uses your location", 3:12),
   and PyWidget's Location setting offers "While Using the App or Widgets" (5:05).
   `pywidget/ios/WidgetLocation/LocationWidget.swift` is in 3d715a3b58. Set to the Gallery copy of distance.py, it
   drew "No saved places. Save a place in PyWidget." (3:30), although the premade has one place. Likely cause: a
   copy has its own settings, so it does not have the premade's places (not traced). Evan removed it at 3:40.
4. **A stale crash line on a new file.** Opening the just-made copy of distance.py (1:20) shows "Your last run
   didn't finish: iOS closed PyWidget while it was in the background." This is the launch line from
   `CrashMarker.swift:71`, and it belongs to an earlier run, not to this file, which had never run.
5. **Test: Libraries reports "App column: now, peak +0.0 MiB"** (6:20), and its Memory row is a dash. A zero peak
   after importing the shipped packages looks unmeasured.
6. **Test: Permissions shows "Send test" in large type under its rows** (6:08), and the row above says "not built
   yet". It reads like a button that does nothing.

## Key frames

- `build10-steps-0244-widget-picker-ids.jpg`: the Widget picker listing own widgets by id (thing 2).
- `build10-steps-0530-distance-location-off.jpg`: Distance says Location is off after the refresh (step 11).
- `build10-steps-0610-test-permissions-location-off.jpg`: the large Test: Permissions widget, with the Location
  row denied, Steps and motion allowed, and "no zone name" (steps 9 and 11, F1).
- `build10-steps-0620-test-libraries.jpg`: Test: Libraries with the parso cross (step 13, F2).
{% endraw %}

</div>
