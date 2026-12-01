---
layout: "default"
title: "Build 10 on an iPhone: Developer mode check (T-4865, issue #411)"
section: "documents"
description: "Checked by Pernille, 2026-12-01, from the Investor&#x27;s screen recording of build 10 (TestFlight, internal). The recording is 4 min 10 s (250.4 s, 1180 x 2556, about 44 fps), 6:38 to 6:42 AM on the phone&#x27;s clock. It was\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/build10-developer-mode-411.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 41 · Tue Dec 1</span><span><code>pywidget/docs/research/build10-developer-mode-411.md</code></span></div><h1>Build 10 on an iPhone: Developer mode check (T-4865, issue #411)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Checked by Pernille, 2026-12-01, from the Investor's screen recording of build 10 (TestFlight, internal).
The recording is 4 min 10 s (250.4 s, 1180 x 2556, about 44 fps), 6:38 to 6:42 AM on the phone's clock.
It was read as one frame every 2 s at 600 px wide, then every 0.5 s (0.25 s at the run-log tap) where a
step happened. Times below are from the start of the video (m:ss); the PNG names carry the same moment in seconds.

Personal data in the frames (notifications, contacts, the Investor's own widgets and step counts) is not
copied here. The Home Screen key frame is cropped to the PyWidget widget alone.

## Per-check result


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Per-check result, scrolls sideways" data-n="1" style="--tw:800px" markdown="1">

| Step | Check | Result | Time |
|---|---|---|---|
| 1 | TestFlight shows PyWidget 0.1 (10) | passed by Evan's reply: "build 10" (#411 c7311100391, 7:25 AM ET 12-01); the recording starts inside PyWidget | - |
| 2 | Settings has the Developer mode group; This copy = TestFlight; Unlock Pro off | passed | 0:04, 0:16 |
| 3 | Habit tracker tile says "Live preview. Source opens with Pro."; its sheet has no Get | passed (sheet shows "Edit this with Pro", no Get) | 0:20, 0:24 |
| 4 | Turn Unlock Pro on | passed | 0:48 |
| 5 | Before: "Live preview on your data." with Get; after Get, Habit tracker is in Projects | passed: tile text 0:52, Get 0:55, "Added to Projects as "Habit tracker"." 0:56, Habit tracker listed in Projects 1:10 | 0:52 to 1:10 |
| 6 | Small PyWidget widget set to Habit tracker draws a week of habits (empty is fine), not a Pro message | passed: chosen 2:15, draws "No habits yet / Add a habit in PyWidget." (the empty state, no Pro message) | 2:13 to 2:19 |
| 7 | Refresh widgets now shows "New widget drawings: ..." with a number | passed: "Refreshing..." 2:46, then "New widget drawings: 8. iOS updates your widgets when it allows." | 2:46 to 2:50 |
| 8 | Widget run logs lists the widgets that ran; a tap opens that widget's activity | passed, with defects (below): the list opens 3:08, a tap opens Activity 3:22.75 | 3:08 to 3:24 |
| 9 | Unlock Pro off; Habit tracker says "Source opens with Pro." again, no Get | passed: off 3:48, tile 3:50, sheet with "Edit this with Pro" and no Get 3:52 | 3:48 to 3:58 |
| 10 | Stop and send the recording | passed: the recording reached the Mac mini's Downloads (Evan, #411, 12-01) | 4:10 |
| - | iPhone model and iOS version | iPhone 15, iOS 27.2.1 (Evan's reply, #411 c7311100391) | - |
| - | Reset to first launch (not asked) | not tried | - |

</div>


All ten steps pass: nine on screen, and step 1 by Evan's reply (build 10, iPhone 15, iOS 27.2.1). The phone check is done.

## Things that look wrong (no step names them)

1. **The widget picker shows internal names.** Edit Widget's Widget list (1:50 and 2:13) starts with raw
   storage names, two of them UUIDs (`b6cc8adb-...sites`, `bb556196-...sites`, `f085e23b-...habits`), and
   lower-case duplicates of premades (`altitude`, `altitude-2`, `countdown` beside `Altitude`, `Countdown`).
   A person sees these on the system's own panel.
2. **Widget run logs uses the same raw names** (3:08 to 3:22): `pywidget.premade.ladder10`, UUIDs and the
   like, not the widget titles.
3. **The Activity page does not say which widget it is for**, and its header reads "Working" next to
   "File not found" (3:22.75). Its two runs are both "When PyWidget opened"; the refresh at 2:46 and the
   Home Screen draw at 2:19 are not listed.
4. **The paywall says the phone is offline when it is not.** Tapping "Edit this with Pro" (not a card step)
   opens the Pro sheet: "Loading price..." at 0:28, then "You're offline. The price shows when you
   reconnect." at 0:30, with full Wi-Fi bars. The product did not load in TestFlight; the message names the
   wrong cause.
5. **Test premades are in a TestFlight build's widget list** ("Test: Permissions", "Test: Taps and buttons",
   "Test: Python in the widget", "Test: Libraries", "Test: Animation", 1:52), and one placed on the Home
   Screen shows our task numbers ("not built yet, T-4556", 1:34). Fine for internal testing; must not reach
   the App Store build.
6. **Get stays a live Get after the premade is added** (0:56 to 1:00): the button keeps its title beside
   "Added to Projects ... Open". Whether a second tap adds a second copy is not shown.

## Key frames

- `build10-devmode-0016-settings.png`: 0:16, Developer mode, This copy TestFlight, Unlock Pro off.
- `build10-devmode-0056-get.png`: 0:56, Habit tracker with Unlock Pro on: Get, then "Added to Projects".
- `build10-devmode-0139-widget.png`: 2:19, the Home Screen widget set to Habit tracker, cropped.
- `build10-devmode-0170-refresh.png`: 2:50, "New widget drawings: 8." after Refresh widgets now.

## What closes the check

Closed. Step 1 and the device came in Evan's reply on #411 (c7311100391, 7:25 AM ET 12-01): build 10,
iPhone 15, iOS 27.2.1. The six items above are fixes for a later build, not blockers for this check.
{% endraw %}

</div>
