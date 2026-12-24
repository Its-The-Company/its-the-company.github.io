---
layout: "default"
title: "Home accessories and music: the two permissions (T-12825)"
section: "documents"
description: "Evan, #638, December 24: &quot;D, both&quot;. Names in the drawings are made up."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/home-and-music.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/home-and-music.md</code></span></div><h1>Home accessories and music: the two permissions (T-12825)</h1><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Evan, #638, December 24: **"D, both"**. Names in the drawings are made up.

## What Apple gives, against what #638 promised

1. **Home: Apple's licence rules out the permission.** An app may use HomeKit, Apple's way into the Home app's accessories, only if it is "primarily designed to provide home configuration or home automation services". PyWidget isn't. The licence also bars sending home data off the device; our scripts and Edit with AI can send. **We advise against asking. A lamp can work through the person's own Shortcut.**
2. **Music: Apple's Music app only.** We found no public way to read what plays in another company's app.
3. **Music isn't live.** We found nothing that wakes a closed PyWidget when the song changes.

## What we know


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What we know, scrolls sideways" style="--tw:825px" markdown="1">

| Fact | Source | State |
|---|---|---|
| HomeKit's purpose and no-export rules | Developer Program License Agreement 3.3.3(I), saved 11-12; Guideline 2.5.1, saved 12-19 | read |
| Song text stays with playback controls; no charging; user-started playback; nobody uploads "MusicKit Content" (covers surely, song text perhaps); collected data goes to no third party except to support the app | Same licence, 3.3.6(D); Guidelines 4.5.2, 4.10 | read |
| Song, play, pause and skip, in the Music app only | iOS 27.1 SDK: `MPMusicPlayerController.h`, `MPNowPlayingInfoCenter.h` | read |
| A play or pause button in a widget uses `AudioPlaybackIntent`, which runs in the app's process | *Adding interactivity to widgets and Live Activities*, saved | read |
| A widget button can run the person's Shortcut, iOS 27 | *RunSystemShortcutIntent*, saved 12-15 | read; phone test T-9960 |
| Whether the widget extension, or the app in the background, can read or start the Music app | not in the headers | **needs a phone** |
| The key `NSAppleMusicUsageDescription`; HomeKit's key and entitlement; the switch in iOS Settings; Shortcuts' Home actions | memory | **not read yet** |

</div>


To read from December 25 (daily page limit): *NSAppleMusicUsageDescription*, *systemMusicPlayer*, *Apple Music Identity Guidelines*, *MPMediaLibrary requestAuthorization*, *NSHomeKitUsageDescription*, *HomeKit entitlement*, *HMHomeManager*.

## How it is today

Calendar is the pattern: only the app reads it (`ios/App/Device/CalendarCall.swift`), asking when its row is added (`BuilderCanvasModel.swift:1112`) or a script run in the app needs it. Widgets read a kept copy (`ios/Shared/CalendarShared.swift`). A Button can already change a saved value, then run a Shortcut (`BuilderStateLooks.swift:86`).

## Music: what a widget can do


*Dark.*

- **Builder:** Connect gets **What's playing**. It adds song, artist and a play button together. Button gets *Play or pause*, *Next song*, *Previous song*.
- **Python:** `music.read()` gives `status, updated, song, artist, album, playing, ends`; `music.button("play_pause")` makes a widget's button; `music.control("next")` works in a script the person runs, and is refused while a widget draws, because Apple wants a person to start playback.
- **Freshness:** read when PyWidget opens, while it is open, on background refresh, and after our own button. One run makes two drawings: *Playing* until the song's end, then *Last played, as of 4:12 PM*. A pause or skip made elsewhere can leave *Playing* wrong for up to one song.

## Home: a lamp with no permission


*Dark.*

The tap runs the person's Shortcut; its last step is our new action, **Set Saved Value**, so the widget shows the new state with no Python. The state is as old as that Shortcut's last run. Python can set the same value today: `widgets.state()` in **Run Script with Input**. The tap opens PyWidget first (T-9960). Untried on a real lamp.

## When it asks, and the words


*Dark.*

Only when a person adds *What's playing*, adds a music button, or runs a script in the app that needs it. No screen of ours comes first; the row says **"From Apple's Music app, once you allow it"**.

**Music (238 characters):**

> PyWidget reads and controls what plays in Apple's Music app for widgets and scripts, also in the background, and never sends it to us. Your scripts can share it. If you use Edit with AI, what a project saves or prints can go to Anthropic.

**Home (146 characters). Held: used only if Apple agrees in writing:**

> PyWidget shows and switches the Home accessories you pick for a widget, and never sends them to us. Your scripts and Edit with AI can't read them.

True only if Python never gets the state; `test_purpose_strings.py` would need an exception.

If step 0 finds nothing works in the background, "also in the background" goes and you see the shorter question.

## What happens on No


*Dark.*

- **Widget:** "Music is off for PyWidget. You can turn it on in Settings." No song, no buttons.
- **Builder:** layers stay, drawn with the sample song. The row's **Open Settings** opens PyWidget's page in iOS Settings.
- **Python:** `status` is `"denied"` and the song is `None`. `music.control` raises PermissionDenied.
- **Later:** iOS asks once. Turned on, the song returns at the next read; turned off, the kept song is deleted.
- **Blocked by Screen Time:** "Music can't be read on this iPhone."
- **Home:** nothing is asked. If it ever is, No shows "Home is off for PyWidget. You can turn it on in Settings."

## What stays on the phone

One song's title, artist, album, times and playing state: no history, no covers, not in backups. Nothing comes to us. **A script can fetch, so it can send the song anywhere its author chose.** The question says so, and an imported project lists it. Music's rules are softer than Home's, not silent: they limit sharing what apps collect (we collect nothing) and ban uploading its content, perhaps titles too. If App Review objects, scripts stop reading the song.

**The lamp's on or off is an ordinary saved value:** scripts can send it, and Edit with AI can see it.

## Privacy and App Review


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Privacy and App Review, scrolls sideways" style="--tw:442px" markdown="1">

| Document | Change |
|---|---|
| Privacy label | No new entry expected: we collect nothing, and what Edit with AI sends is already Other User Content. Wrenna confirms |
| Privacy policy | A bullet beside Calendar's: what is kept, when it is read and deleted, that scripts can share it |
| Review notes | "Music: reads and controls the Music app's current song, asked when first needed. No charge, catalog or covers. A person's own script can send the song." No HomeKit |
| App Store page | Names Apple Music in the description (2.5.1) |
| Pro | The music parts are **free, always** (3.3.6(D), 4.5.2, 4.10) |

</div>


## Decisions


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Decisions, scrolls sideways" style="--tw:725px" markdown="1">

| Decision | Why | Turned down |
|---|---|---|
| Song and button are added together | Licence: song text goes with playback | Listening diary |
| No covers | The licence bans uploading them; scripts could | Covers |
| Music buttons are a native intent | Apple names it for playback; no Python wait | Our Python button |

</div>


**VoiceOver:** "Paper Boats, Ana Reis, last played, as of 4:12 PM", then buttons by name. **Largest text:** the song takes two lines; the artist is dropped. **Reduce Motion:** nothing here moves. **Older apps:** a missing module says "Update PyWidget to see music."; an unknown button has no tap.

## Steps to build

Under `pywidget/`. After step 1, A and B run side by side. H waits only for the lamp try.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Steps to build, scrolls sideways" data-n="1" style="--tw:886px" markdown="1">

| # | Step | Files | Opens, of the 416 |
|---|---|---|---|
| 0 | Read the owed pages; on the test iPhone, try music with PyWidget closed (app and extension, iOS 27 and older), and a lamp Shortcut | throwaway build; result added here | stop, or go |
| 1 | Fix the call's shape | `docs/design/bridge-contract.md` | |
| A | The app reads, keeps and controls | new `ios/App/Device/MusicCall.swift`, `ios/Shared/MusicShared.swift`, `ios/Shared/MusicButtonIntent.swift`; `ios/App/Device/DeviceRouter.swift`, `ios/App/Device/NetPictureFetch.swift`, `ios/Shared/Bridge/LaneDevice.swift`, `ios/Shared/TreeActionButton.swift`, `ios/Shared/WidgetAction.swift`, `ios/App/Runtime/_pywidget_runtime/widget_action.py`, `ios/App/Projects/ProjectOrigin.swift`, `ios/Core/Sources/PyWidgetCore/ProjectManifestFormat2.swift`, `ios/App/Runtime/_pywidget_runtime/app_manifest.py`, `docs/design/manifest.schema.json`, `ios/project.yml`, `ios/App/Info.plist`, `app-guide-03-how-it-works.md`, `tests/privacy/test_purpose_strings.py` | |
| B | Python and Builder | new `ios/App/Runtime/pywidget/music.py`, `ios/python-stubs/pywidget/music.py`; `python/pywidget_ui/__init__.py`, `python/pywidget_builder/ready.py`, `python/pywidget_builder/catalog.py`, `python/pywidget_builder/blocks/button.py`, `ios/App/Builder/BuilderAddConnect.swift`, `ios/App/Builder/BuilderCanvasModel.swift`, `ios/App/Builder/BuilderPalette.swift`, `ios/App/AIEdit/AIEditBuilder.swift`, `ios/Localization/Localizable.xcstrings` | n093, the song playing now |
| C | Privacy and review texts | `docs/release/privacy-label.md`, `privacy-policy-draft.md`, `review-notes-draft.md`, `store-page-draft.md` | |
| H | Set Saved Value | new `ios/App/Intents/SetSavedValueIntent.swift`, `ios/Shared/WidgetStateOps.swift` | n051, the lamp |

</div>


## Test plan


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Test plan, scrolls sideways" style="--tw:638px" markdown="1">

| Case | Where |
|---|---|
| **A song that ended never says Playing** (likeliest) | new `tests/device/test_music.py`, test clock |
| No, Screen Time, turned off later: words, kept song deleted | `DeviceModulesTests`, `BuilderReadyDataTests` |
| Nothing is asked by opening, drawing or refreshing | `PromptDeskTests` |
| Question's words equal in every copy | `test_purpose_strings.py` |
| Set Saved Value: wrong name, wrong type, deleted widget | `AppIntentsTests` |
| Buttons with PyWidget closed; a real lamp | test iPhone |

</div>


## Open questions

The card's A to D. If buttons fail with PyWidget closed, they open it instead.
{% endraw %}

</div>
