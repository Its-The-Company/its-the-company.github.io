---
layout: "default"
title: "The first ten minutes: what a person sees when something fails"
section: "documents"
description: "T-12773, for Wrenna, written 2026-12-24. Everything here is read in the code. No failure was made to happen on a phone or in a Simulator. Paths start at pywidget/; App/, Shared/ and Widget/ mean ios/App/, ios/Shared/\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/when-it-fails.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/first-ten-minutes/when-it-fails.md</code></span></div><h1>The first ten minutes: what a person sees when something fails</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12773, for Wrenna, written 2026-12-24. Everything here is **read in the code**. No failure was made to happen on a phone or in a Simulator. Paths start at `pywidget/`; `App/`, `Shared/` and `Widget/` mean `ios/App/`, `ios/Shared/` and `ios/Widget/`; `premade/` means `widgets/premade/`; `states` means `docs/design/states/state-tokens.json`, the table the card words come from.

**The short answer.** Most cards on the Home Screen say what to do. The weak places are the quiet ones: a script that isn't a widget says nothing, an old picture shows only a small mark, and "No view for this size" also stands for other faults. Several messages about a missing connection never say the phone may be offline.

"Next step?" means the words on the screen tell the person what to do. "Tap goes there?" means a tap on that widget or message takes them to the place where they can fix it.

## No internet


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: No internet, scrolls sideways" style="--tw:1648px" markdown="1">

| What happened | Exact words | Where | Next step? | Tap goes there? | Proof |
|---|---|---|---|---|---|
| A Gallery preview needs the internet | "You're offline. This shows sample data." | Gallery, a widget's page | No, but the sample still shows | No | `App/Gallery/GalleryView.swift:44` |
| A Gallery preview failed | "The preview didn't run." with **Try again** | Gallery | Yes | Yes | `App/Gallery/GalleryView.swift:34-35` |
| Weather has no forecast yet | "Not read yet" / "Open PyWidget to read the forecast." | Home Screen | Yes, but offline it won't help and the card doesn't say so | It opens PyWidget | `premade/weather.py:61, 345-350` |
| GitHub was never reached | "Not read yet" / "GitHub could not be reached; trying again soon." | Home Screen | It says to wait | Opens the widget's screen | `premade/github.py`, `UNREACHED` |
| GitHub refused before anything was read (since T-9429, 12-25) | "Not read yet" / "GitHub refused for now; trying again later." | Home Screen | It says to wait | Opens the widget's screen | `premade/github.py`, `REFUSED` |
| The repository can't be read | "Not found" / "{repo} is private or gone." | Home Screen | No | Opens the widget's screen | `premade/github.py:283` |
| Sites, phone offline | Nothing new: the earlier results stay. With one address, and a phone that doesn't report that it is offline, the site is recorded as down | Home Screen | No | Opens the widget's screen | `premade/sites.py:168-169, 267-275` |
| City search | Works offline: "Search 7,342 cities stored on this iPhone." | PyWidget | Not a failure | - | `App/Pages/SettingsPage.swift:30` |
| Edit with AI | "The request did not reach Anthropic: {reason}" | PyWidget | No | No | `App/AIEdit/AnthropicEditClient.swift:80` |
| Shared designs from iCloud | "Can't reach iCloud. Check your connection and try again." | PyWidget | Yes | - | `App/Community/GalleryStore.swift:113` |
| A script asks a site | "Offline: could not reach {host}." or "TimeoutError: {host} did not answer within N s." | Console | No. "Offline" is only the error's name | The line number is shown | `Shared/NetFetch.swift:217-223` |
| A script imports `requests` (this fails online too) | "No module named 'requests'", then "PyWidget doesn't include requests. If it is pure Python, you can add it from Files in Settings > Packages." | Console | Yes, but a newcomer may not know what "pure Python" means | Yes, a **Packages** button | `App/Editor/TracebackCard.swift:89-103` |

</div>


I found no `requests`, `httpx` or `urllib3` in the Python that PyWidget carries, by folder search.

## Permission refused, or never asked

PyWidget's `Info.plist` has reasons for calendars, location, motion and adding pictures to Photos. I found none for the camera, reading photos, the microphone or Local Network, so those four are not asked for in the first hour. What a script that reaches a device on the home network meets was not checked.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Permission refused, or never asked, scrolls sideways" style="--tw:1792px" markdown="1">

| What happened | Exact words | Where | Next step? | Tap goes there? | Proof |
|---|---|---|---|---|---|
| Steps, before being asked | "Steps needs Motion & Fitness to show yours." with **Allow Motion & Fitness** | Gallery | Yes | Yes | `App/Gallery/GalleryView.swift:37-40` |
| Steps, on a device that can't count steps | "This device can’t count steps, so this shows sample data." with no button (T-11824) | Gallery | Yes | There is nothing to turn on | `App/Gallery/GalleryView.swift`, `st.nosteps` |
| Steps, asked for, and iOS ended the ask with an error and no answer | "iOS didn’t ask about Motion & Fitness, so this shows sample data." with **Try again** (T-11824) | Gallery | Yes | Yes, it asks iOS again; not seen on a device | `App/Gallery/GalleryView.swift`, `st.noask` |
| Distance or Altitude, before being asked | "{name} needs your location to show yours." with **Allow Location** | Gallery | Yes | Yes | same |
| Refused earlier | "Location is off for PyWidget." or "Motion & Fitness is off for PyWidget." with **Open Settings** | Gallery | Yes | Yes | `App/Gallery/GalleryView.swift:41-43` |
| Steps, refused, on the Home Screen | "Motion is off" / "Turn on Motion & Fitness for PyWidget in Settings." | Home Screen | Yes | No, it opens PyWidget, not Settings | `premade/steps.py:119` |
| Distance or Altitude, refused **or never asked** | "Location is off" / "Allow location for PyWidget to see distances." (or "... altitude.") | Home Screen | Partly: it doesn't say where | It opens PyWidget | `premade/distance.py:98, 175`; `premade/altitude.py:86-88, 206` |
| Allowed, but no position yet | "No location yet" / "Open PyWidget once to take a fix."; Altitude says "No altitude yet" | Home Screen | Yes, though "take a fix" is a surveyor's phrase | Yes | `premade/distance.py:177`; `premade/altitude.py:210` |
| The sensor gave no answer in time | "No step count" (or "No recent location", "No altitude yet") / "Could not get new data." | Home Screen | No | Opens the widget's screen | `premade/_premade.py:63`; `premade/steps.py:121` |
| The person's own script, never allowed | "This script hasn't been allowed to use your location yet." Fix: "Open PyWidget and run this script once to allow it." Motion has its own version | The error's text | Yes | - | `App/Device/LocationCall.swift:122`; `App/Device/PedometerCall.swift:84-85` |
| The person's own script, refused | "Location access is off for PyWidget." Fix: "Settings > PyWidget > Location" | The error's text | Yes | No | `App/Device/LocationCall.swift:130` |
| Use Current Location, refused or no answer | "Location is off for PyWidget." or "PyWidget couldn't find where this iPhone is. Try again outside or near a window." | PyWidget, Choose a Place | The second does. The first: not checked for a button | - | `App/Pages/SettingsPage.swift:67-69` |
| Notifications | Nothing in the first ten minutes: a script must ask, and only in PyWidget | Console | - | - | `App/Device/NotificationsCall.swift:90` |

</div>


Two limits of these cards:

- The small round Lock Screen size shows only a symbol, and the one-line size shows only the title (`premade/_premade.py:137-140`). "Location is off" then has no next step at all.
- iOS may ask "Allow widgets from PyWidget to use your location?" while the person is still looking at the widget list. That was seen on a Simulator (`ios/UITests/UITestLaunch.swift:131-137`). What each kind shows after a refusal there was not checked.

## A widget that shows nothing useful


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: A widget that shows nothing useful, scrolls sideways" style="--tw:1594px" markdown="1">

| What happened | Exact words | Where | Next step? | Tap goes there? | Proof |
|---|---|---|---|---|---|
| Placed, nobody chose a widget | "Choose a widget" / "Touch and hold this widget, then tap Edit Widget." (small: "Touch and hold, then Edit Widget") | Home Screen | Yes | No: a tap opens PyWidget, and Edit Widget needs a <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> | `states:93-95`; `Widget/PyWidget.swift:300-305` |
| The same, small round size | "Choose" | Lock Screen | No | No | `states:96` |
| No project holds a widget, or PyWidget was never opened | "No widgets yet" / "Make one in PyWidget, or get one from its Gallery." | Home Screen | Yes | It opens PyWidget, not the Gallery | `states:98-104`; `Shared/WidgetPlacement.swift:554-563` |
| The location kind was placed for a plain widget (can't happen since T-12879, 25 December: one kind) | "No location widgets" / "Make one in PyWidget that uses your location." | Home Screen | It sends them the wrong way | It opens PyWidget | `states:105-111`; `ios/WidgetLocation/LocationWidget.swift:47` |
| Chosen, but never drawn | "Not drawn yet" / "Open PyWidget to draw it" | Home Screen | Yes | Yes | `states:113-115` |
| The size has no view, or the saved picture can't be read, or the widget's folder is gone | "No view for this size" | Home Screen | No | Opens the widget's screen, if there is one | `Shared/TreeView.swift:291`; `Shared/WidgetPlacement.swift:824-836` |
| The script failed and there is no earlier picture | "Script error", "Line N", "Tap to open"; larger sizes add "{Type} in {file}" | Home Screen | Yes | Yes, to the failing line | `states:56-61`; `Shared/StateCardView.swift:53-61` |
| The script never got to run | "Could not run" / "Your script did not run" | Home Screen | No | Yes, to Activity | `states:65-68` |
| The script failed, but an earlier picture exists | The old picture with a small mark. The words are only for VoiceOver: "Last run failed at {time}. Showing the result from {good_time}." | Home Screen | No | Small and Lock Screen: yes, to Activity. Medium and larger: only a tap on the mark itself | `states:130`; `Shared/WidgetBadge.swift:61-70` |
| The data is old | The old picture with a small clock. VoiceOver only: "Last updated {good_time}, more than {stale_after} ago." | Home Screen | No | Opens the widget's screen | `states:25, 135` |
| Skipped for memory, or stopped and moved to update only in PyWidget | The same small mark. VoiceOver only: "Skipped to save memory since {time}." or "Last run was stopped at {time}. It now updates when PyWidget opens." | Home Screen | No | As the row two above | `states:132-133` |
| Too big to draw | "Too big to draw" / "Script ran fine" / "Tap to open" | Home Screen | Yes | Yes | `states:78-87`, marked PROPOSED there; not checked that the build shows it |
| Drawn by a newer PyWidget | "Update needed" / "Needs a newer PyWidget" | Home Screen | Yes | It opens PyWidget | `states:69-76` |
| Its project was deleted | The last picture stays; the widget only leaves the Edit Widget list | Home Screen | No, nothing is said | - | `App/Projects/ProjectWidgetPublish.swift:16-17` |
| A widget needs setting up | "No place", "No events", "No repository", "No sites", "No shortcuts", "No habits yet", each with a line such as "Choose a place in PyWidget." | Home Screen | Yes | It opens the widget's screen | `premade/weather.py:344`; `premade/countdown.py:178`; `premade/github.py:281`; `premade/sites.py:381`; `premade/shortcuts.py:69`; `premade/habits.py:100` |

</div>


### In the editor


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: In the editor, scrolls sideways" data-n="3" style="--tw:1019px" markdown="1">

| What happened | Exact words | Next step? | Proof |
|---|---|---|---|
| The script isn't a widget | Nothing about widgets | No | `App/PyWidgetApp.swift:1371, 1379-1380` |
| The script reached its widget, and drawing failed | "{file} reached its widget, but the refresh failed: {Type} in {file}, line N. The widget keeps its last picture. Fix the error, then run or close the file to try again." | Yes | `App/PyWidgetApp.swift:1319` |
| Drawing never started | "{file} reached its widget, but the refresh didn't start. The widget keeps its last picture." | No | `App/PyWidgetApp.swift:1310` |
| The widget was busy | "... Its widget was busy drawing, so its folder wasn't replaced. The next save sends it again." | Yes | `App/Projects/WidgetScriptSave.swift:1021` |
| Preview drew nothing | "The script ran but drew no widget.", "The preview couldn't run.", "Stopped: a preview has 2 seconds to draw." | No | `App/Editor/EditorPreview.swift:216, 241, 248`; `App/Runtime/_pywidget_runtime/limits.py:18` |
| Stuck in native code | "This script is stuck in native code and can't be stopped. Quit and reopen PyWidget to run Python again. Your files are saved." | Yes | `App/PyWidgetApp.swift:500` |

</div>


## Gaps, worst first

The order is judgement. That the words are missing is a fact, from the tables above. Every sentence below is **proposed** and needs Maren's review.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Gaps, worst first, scrolls sideways" data-n="1" style="--tw:680px" markdown="1">

| # | The gap | Proposed sentence |
|---|---|---|
| 1 | A script runs, isn't a widget, and nothing says so (`App/PyWidgetApp.swift:1371-1380`) | "This script isn't a widget yet. Add ui.Widget to show it on your Home Screen." |
| 2 | "No view for this size" stands for three faults and names no step (`Shared/TreeView.swift:291`) | For the size: "This widget has no view for this size. Try another size." For a missing or unreadable picture: "PyWidget can't find this widget's picture. Open PyWidget to draw it again." |
| 3 | An old or failed picture shows only a small mark; sighted people get no words (`states:130-135`) | On the widget's screen, after the tap: "The last run failed at {time}. This picture is from {good time}. Open the script to fix it." |
| 4 | The location kind sends a person with a plain widget the wrong way (`states:105-111`) | "This widget is only for scripts that use your location. For others, add Python widget instead." |
| 5 | "Location is off" also shows when nobody was ever asked, and doesn't say where to allow it (`premade/distance.py:98, 175`; `premade/altitude.py:86-88, 206`) | Never asked: "PyWidget hasn't asked for your location yet. Open PyWidget to allow it." Refused: "Location is off. Turn it on for PyWidget in Settings." |
| 6 | "Not read yet" doesn't say the phone may be offline (`premade/weather.py:61`) | "No forecast yet. Connect to the internet, then open PyWidget." |
| 7 | "Could not run" gives no step (`states:65-68`) | "Your script did not run. Tap to see why." |
| 8 | Edit with AI's failed request gives no step (`App/AIEdit/AnthropicEditClient.swift:80`) | "Your request didn't reach Anthropic. Check your connection, then send it again." |
| 9 | "The refresh didn't start" gives no step (`App/PyWidgetApp.swift:1310`) | "{file} reached its widget, but the widget wasn't drawn again. Run the file to try again." |
| 10 | A preview that draws nothing gives no step (`App/Editor/EditorPreview.swift:248`) | "The script ran but drew no widget. Check that its render function returns a view." |
| 11 | "Could not get new data." gives no step (`premade/_premade.py:63`) | "No new data yet. Open PyWidget to try again." |
| 12 | A deleted project's widget keeps its last picture and says nothing (`App/Projects/ProjectWidgetPublish.swift:16-17`) | When deleting: "Its widget stays on your Home Screen with its last picture. Touch and hold it to remove it." |

</div>


Gap 1's sentence would show for every plain script, so it should appear once, not at every Run. That is judgement.

## Where the code disagrees with something written

- `states` marks several cards as drafts or proposals ("Choose a widget", "Could not run", "Not drawn yet", "Too big to draw"). The Swift code reads this table, so a draft word can be on the screen.
- The Gallery's steps always say "Python widget" (`App/Gallery/GalleryView.swift:92`). A person's own script that uses location is there too since T-12879 (25 December); before that it was in "Python location widget", and no step said so.

## Follow-ups this file could not settle

1. Take pictures on a phone of the offline, refused and wrong-kind cards. No picture in `app-guide-shots/` with these states was found by file name.
2. Check what each widget kind shows after "Don't Allow" on iOS's own widget location question.
3. Check what a script that reaches a device on the home network meets.
4. Check whether deleting a project already warns about its placed widget.
5. Check that the build shows "Too big to draw".
{% endraw %}

</div>
