---
layout: "default"
title: "Walks: ready-made, no code, and a shared file"
section: "documents"
description: "For Wrenna&#x27;s T-12773, 2026-12-24, 9:53 AM ET. Read in the code of branch personal/a2. No walk was run, on a Simulator or a phone. &quot;Test&quot; below means a test file does that step; its latest result was not looked up unless\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/walks-gallery-builder-link.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/first-ten-minutes/walks-gallery-builder-link.md</code></span></div><h1>Walks: ready-made, no code, and a shared file</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
For Wrenna's T-12773, 2026-12-24, 9:53 AM ET. Read in the code of branch `personal/a2`. **No walk was run**, on a
Simulator or a phone. "Test" below means a test file does that step; its latest result was not looked up unless said.

**How it is counted.** A tap is one touch PyWidget needs; an iOS touch is one touch, hold or swipe outside it; typing is
counted in characters. A new word counts once, where it first appears. "Choices" is a rough count of the different
things on the screen that lead somewhere, read from the code (tab bar included), not from a picture. No wait below has a
measurement in the repository that I found, so each says "not measured".

Paths: `App/`, `Shared/`, `Widget/` and `UITests/` are under `pywidget/ios/`; `premade/` is `pywidget/widgets/premade/`;
`shots/` is `pywidget/app-guide-shots/`.

## Totals


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Totals, scrolls sideways" style="--tw:1334px" markdown="1">

| Walk and route | Taps | iOS touches | Typing | New words | Waits | Ends with the person's own thing? |
|---|---|---|---|---|---|---|
| **A1. Ready-made: Get, fill in, then place (shortest)** | 8 | 14 | 10 | 6 | 4 | Yes, if the event is within 9 days |
| A1b. The same with a real date further off | about 13 | 14 | 10 | 6 | 4 | Yes |
| A2. Ready-made: the item sheet's own "Add widget" steps | 9 | 16 | 10 | 6 | 5 | Only after going back to the app |
| A3. Ready-made: own city (Sky) | 8 | 14 | about 6 | 6 | 4 | Yes |
| **B1. No code: the words typed as the project's name (shortest)** | 6 | 14 | 14 | 8 | 4 | Yes: words only |
| B2. No code: change the words in the Builder | 8 | 14 | about 14 | 9 | 4 | Yes: words only |
| B3. Edit with AI | at least 9 | 14, plus the purchase and getting a key | not counted | not counted | not counted | Can't be done inside the app alone |
| **C1. A project file tapped in Files, Mail, Messages or AirDrop (shortest)** | 3 | 14, after 1 to open the file | 1 | 6 | 4 | The sender's widget, as sent |
| C1b. The same, then made their own | about 7 | 14, after 1 | varies | 6 | 4 | Yes, if the widget has something to fill in |
| C2. The same file through Import Project | 6 or 7 | at least 15 | 1 | 7 | 4 | The sender's widget |
| C3. A shared link | none | none | none | none | none | **No such route in this code** |

</div>


Typing includes 1 character for iOS's widget search. "About" and "at least" mark sums with a step I could not count.

## The iOS part, the same for everyone (block H)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The iOS part, the same for everyone (block H), scrolls sideways" data-n="1 3 4" style="--tw:1830px" markdown="1">

| No. | What the person does | Taps | iOS touches | Typing | New words | Wait | Choices | Proof |
|---|---|---|---|---|---|---|---|---|
| H1 | Goes to the Home Screen | 0 | 1 | 0 | | | | |
| H2 | Holds an empty spot | 0 | 1 | 0 | | | | `UITests/AddWidgetTests.swift:224-270` (test) |
| H3 | Taps Edit, drawn as an icon | 0 | 1 | 0 | | | | same; `docs/how-it-works/screens.md:132` |
| H4 | Taps Add Widget | 0 | 1 | 0 | | | | same test |
| H5 | Taps search, types the app's name | 0 | 1 | 1 ("&") or 8 ("PyWidget") | "&" | | | same test; `UITests/UITestLaunch.swift:168-186` |
| H6 | Taps the app's row | 0 | 1 | 0 | | | | same test |
| H7 | Swipes past "Python location widget" (gone since T-12879, 25 December) | 0 | 1 | 0 | "Python location widget", "Python widget" | | 2 kinds, each in sizes | `docs/how-it-works/screens.md:132` (iPhone 17e Simulator, 12-03) |
| H8 | Taps Add Widget | 0 | 1 | 0 | | | | `AddWidgetTests.swift` |
| H9 | Taps Done | 0 | 1 | 0 | "Choose a widget" | The tile says "Choose a widget" | | same; `Shared/WidgetPlacement.swift:696` |
| H10 | Holds the new widget | 0 | 1 | 0 | | | | `UITests/WidgetKitCheckTests.swift:3826` |
| H11 | Taps Edit Widget | 0 | 1 | 0 | "Edit Widget" | | | same file, 3827-3829 |
| H12 | Taps the Widget row | 0 | 1 | 0 | | iOS asks for the list | 3 rows: Widget, Setting, Parameter | same file, 3834; `WidgetPlacement.swift:588-609` |
| H13 | Picks the name | 0 | 1 | 0 | | | one row for each widget in Projects | `WidgetPlacement.swift:541` |
| H14 | Taps outside to close | 0 | 1 | 0 | | Until the tile redraws | | how iOS works, as I know it; not checked |
| | **Total** | **0** | **14** | **1 or 8** | **5** | **3** | | |

</div>


A larger size is another swipe or more at H7. On a fresh Simulator a location question can lie over the sheet
(T-5930, in `AddWidgetTests.swift`): 1 more touch. Whether a phone shows it was not checked.

### The three questions about placing

1. **Does placing need a choice in Edit Widget? Yes, every time.** The widget is unset until one is picked, and the
   steps sheet says so in its third step (`App/Gallery/GalleryView.swift:94`).
2. **Does iOS's gallery offer a ready-filled choice? No.** `Widget/`, `WidgetLocation/` and `Shared/` hold no
   `recommendations` and no `defaultResult`; only `suggestedEntities`, the list inside Edit Widget
   (`WidgetPlacement.swift:541`).
3. **What is seen between placing and choosing?** A card: "Choose a widget", with "Touch and hold, then Edit Widget" on
   Small. If Projects holds no widget: "No widgets yet", "Make or get one in PyWidget"
   (`docs/design/states/state-tokens.json`). A tap on the card opens the app with nowhere to go
   (`Widget/PyWidget.swift:305-319`).

## Walk A. Someone who wants a ready-made widget

Shortest route (A1): a countdown to their own event, filled in before it is placed.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Walk A. Someone who wants a ready-made widget, scrolls sideways" data-n="1 3 4 5" style="--tw:1431px" markdown="1">

| No. | What the person does | Taps | iOS touches | Typing | New words | Wait | Choices | Proof |
|---|---|---|---|---|---|---|---|---|
| 1 | "Use a ready-made widget" | 1 | 0 | 0 | | | 4 | `App/Projects/AppShell.swift:47-58, 673-705`; `shots/swiss-first-run-question-light.png` |
| 2 | Taps Countdown, the first tile | 1 | 0 | 0 | | | about 20: search, up to 12 chips, tiles in view, AI, 3 tabs | `GalleryView.swift:480-600`; `premade/catalog/countdown.json` |
| 3 | Taps Get | 1 | 0 | 0 | "Get" | "Adding", not measured | about 5 | `GalleryView.swift:1233` |
| 4 | Taps Open | 1 | 0 | 0 | | | about 5 | `GalleryView.swift:1247-1253` |
| 5 | Taps the widget in the project's list | 1 | 0 | 0 | | | about 6 | `App/Projects/ProjectsView.swift:735-737` |
| 6 | Taps Add Event | 1 | 0 | 0 | | | about 12 | `shots/t4468-1-countdown-setup.png` (older bar) |
| 7 | Taps Name, types "Lake trip" say | 1 | 0 | 9 | | | about 6 | `App/Pages/SettingsPage.swift:918` |
| 8 | Taps Save; the date stays 7 days ahead | 1 | 0 | 0 | | | | `SettingsPage.swift:944-946` |
| 9 | Block H, choosing Countdown | 0 | 14 | 1 | 5 | 3 | | above |
| | **Total** | **8** | **14** | **10** | **6** | **4** | | |

</div>


**Why the date matters.** Get copies the sample events too: Concert in 9 days, a trip in 24, a birthday in 58
(`Core/Sources/PyWidgetCore/PremadeSamples.swift:51-60`). Small shows the soonest event unless one is chosen
(`premade/countdown.py:95-99`). An event left at the default 7 days shows first; the picture above shows exactly that.
An event in a month stays hidden behind "Concert".

**Other routes**

- **A1b, a real date (about 13 taps).** A1, plus about 3 taps in the date picker and 2 for "Show on Small". My estimate:
  no picture shows the date picker's steps.
- **A2, the sheet's own guidance (9 taps, 16 iOS touches).** Tile, then "Add widget", which Gets the item and shows
  three written steps (`App/Gallery/GalleryAdd.swift:45-52`). After block H the widget shows "Concert". The person
  reopens the app (1 iOS touch), taps Done, Open, the widget, Add Event, Name and Save, and goes Home (1 more). The
  sheet never says the widget still needs their own event. The fifth wait is the redraw after Save.
- **A3, their own city (8 taps).** Sky is the second tile. Its place row, the search field and the first result replace
  steps 6 to 8, with no Save (`App/Pages/PlacePicker.swift:118-122`). Sky uses the iPhone's own location when it has
  one, else this city (`SettingsPage.swift:42`). The weather item is 13th, so 1 more tap to scroll, and its
  forecast is fetched only while PyWidget is open (`SettingsPage.swift:49`). Whether Sky is offered under both widget
  kinds in iOS was not checked.

## Walk B. Someone who doesn't code and wants their own

Shortest route (B1). A new widget is one Text showing the project's name, plus a refresh button
(`App/Builder/BuilderCompile.swift:52-62`), so naming the project "Be kind today" already makes a widget that says it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Walk B. Someone who doesn&#x27;t code and wants their own, scrolls sideways" data-n="1 3 4" style="--tw:1300px" markdown="1">

| No. | What the person does | Taps | iOS touches | Typing | New words | Wait | Choices | Proof |
|---|---|---|---|---|---|---|---|---|
| 1 | "Make my own, no code"; **the Gallery opens** | 1 | 0 | 0 | | | 4 | `AppShell.swift:44-53` |
| 2 | Finds and taps the Projects tab | 1 | 0 | 0 | | | about 20 | `GalleryView.swift:480-600` |
| 3 | Taps + | 1 | 0 | 0 | "New Project" | | about 6 | `ProjectsView.swift:88-112` |
| 4 | Taps the name field, types the words | 1 | 0 | about 13 | | | about 6 | `App/Builder/NewProjectSheet.swift:70` |
| 5 | Ticks Widget | 1 | 0 | 0 | "Page", "Script" | | same sheet | `NewProjectSheet.swift:118` |
| 6 | Taps Create; the Builder opens | 1 | 0 | 0 | | Making it, not measured | about 15 | `NewProjectSheet.swift:101-107`; `ProjectsView.swift:281-315`; `UITests/NewWidgetLandingUITests.swift` |
| 7 | Block H, choosing their widget | 0 | 14 | 1 | 5 | 3 | | already sent, `ProjectsView.swift:303` |
| | **Total** | **6** | **14** | **14** | **8** | **4** | | |

</div>


Choosing Skip in step 1 opens Projects and saves a tap: 5 taps.

**Other routes**

- **B2, the way the screens suggest (8 taps).** Steps 1, 2, 3, 5 and 6 with no name; then a tap on the text in the
  widget, the Words field (`App/Builder/BuilderLayerRow.swift:808-811`) and Done. One more new word, "Layers". Clearing
  the old words is not counted. Changes are sent 2 seconds after the last edit, or on Done
  (`App/Builder/BuilderWidgetSend.swift`).
- **Their own countdown or city in the Builder: no direct route found.** Add's Connect tab has ready-made data such as
  Last updated, Dice, Sky colours, Weather colours, Battery, Calendar and Device, but no days-until entry and no
  city's weather in words (`pywidget/python/pywidget_builder/ready.py`). The working answer is walk A.
- **B3, Edit with AI (at least 9 taps).** The AI button is on Projects from the start, but it needs two things first:
  **PyWidget Pro**, bought once (`App/AIEdit/AIEditAccess.swift:12-20`), and **the person's own Anthropic key**, made
  outside the app, pasted and saved in Settings (`App/AIEdit/AIEditChatView.swift:22-24, 241-257`). The taps, roughly:
  Skip, AI, buy, Open Settings, paste, Save key, back, the message field, Send. Accepting the answer is not in the 9.

## Walk C. Someone who arrives from something shared

**What exists.** A `.pywidget` project file, opened from Files, Mail, Messages or AirDrop, up to 32 MB
(`App/Projects/ProjectFileType.swift`). **What doesn't.** No universal link, no web address of the app's own and no
handler for one (`App/Info.plist`, the entitlements and `project.yml` name none); the community gallery is in test
builds only (`App/Community/GalleryStore.swift`, all inside `#if DEBUG`).

**If PyWidget isn't installed**, nothing in this code can help: the file carries no link to the App Store. What iOS
shows for the unknown file was not tested.

Shortest route (C1): installed, never opened, and the person taps the file. That touch comes before the start.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Walk C. Someone who arrives from something shared, scrolls sideways" data-n="1 3 4 5" style="--tw:1246px" markdown="1">

| No. | What the person does | Taps | iOS touches | Typing | New words | Wait | Choices | Proof |
|---|---|---|---|---|---|---|---|---|
| 1 | Meets "What would you like to do first?" **over the shared project**; taps Skip | 1 | 0 | 0 | | Import, not measured | 4 | `AppShell.swift:366, 411-416, 539-543`; `App/PyWidgetApp.swift:778-788` |
| 2 | Reads "Code from someone else"; taps Make It Mine | 1 | 0 | 0 | "Make It Mine" | | about 8 | `ProjectsView.swift:1228-1283` |
| 3 | Reads the warning; taps Make It Mine again | 1 | 0 | 0 | | | 2 | `ProjectsView.swift:1305-1312`; `App/Projects/ProjectTransfer.swift:445-455` |
| 4 | Block H, choosing the shared widget | 0 | 14 | 1 | 5 | 3 | | sent on Make It Mine, `PyWidgetApp.swift:1687-1696` |
| | **Total** | **3** | **14** | **1** | **6** | **4** | | |

</div>


If the person answers step 1 with either of the first two choices, the Gallery opens and the shared project is left in
Projects, unmentioned. Read in the code; no test found.

**Other routes**

- **C1b (about 7 taps).** After step 3 the project's list shows: its widget, then about 3 taps to fill something in, as in A.
- **C2, Import Project (6 or 7 taps, at least 15 iOS touches).** Skip, the More menu, Import Project, the file in iOS's
  picker, OK if a notice shows, the project's card, Make It Mine twice (`ProjectsView.swift:100-131`). This is the way for a
  plain zip.

## Where a person would stop

"Fact" means the code does this. "Judgement" is my view of what a person would do about it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Where a person would stop, scrolls sideways" style="--tw:1089px" markdown="1">

| Place | Reason | Evidence | Mark |
|---|---|---|---|
| "Make my own, no code" (B1) | It opens the Gallery of ready-made items, the same as the first choice. The code's comment says the starters it promises don't exist yet | `AppShell.swift:44-53` | Fact |
| | They would think they tapped wrong, or that nothing can be made without code | | Judgement |
| The placed tile (H9) | It says "Choose a widget", though they just chose one in the app. Five more touches follow | `WidgetPlacement.swift:541, 696` | Fact |
| | The likeliest place to give up: it looks unfinished and the fix is a <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> | | Judgement |
| The widget shows "Concert" (A2) | Get copies sample events, and the steps sheet ends before the person's own are added | `PremadeSamples.swift:51-60`; `GalleryView.swift:90-101` | Fact |
| Tapping that widget (A2) | It opens the widget's Python file, not its settings | `App/WidgetTapRouting.swift:266-269` | Fact, read only |
| | Someone who chose "ready-made" would think they broke it | | Judgement |
| Their event doesn't show (A1b) | Any event later than Concert's is hidden on Small | `premade/countdown.py:95-99` | Fact |
| Finding the app in iOS (H5) | The steps say "Search for PyWidget"; the Home Screen name is "&". In a Simulator run iOS's search matched "&". The phone is unchecked | `GalleryView.swift:92`; `App/Info.plist:11-12`; `documents/app/name.md:85-103` | Fact |
| The first page in iOS (H7), until T-12879 on 25 December | "Python location widget" comes first; adding it leads to a list without their widget, or "No location widgets" | `docs/how-it-works/screens.md:132`; `state-tokens.json` | Fact |
| Remembering the steps (H1 to H14) | They are three lines of text with no picture, out of sight once the person goes Home | `GalleryAdd.swift:45`; `GalleryView.swift:90-94` | Fact |
| Opening a shared file cold (C1) | The first-run question covers what they came for | `AppShell.swift:366` | Fact, read only |
| Make It Mine (C1) | It warns that the code "can use your saved keys, your other projects and the internet" | `ProjectTransfer.swift:448-450` | Fact |
| | The warning is right to be there, but a non-coder has no way to judge the code | | Judgement |
| Edit with AI (B3) | It needs a purchase and then a key from another company's site | `AIEditAccess.swift:12-20`; `AIEditChatView.swift:22-24` | Fact |

</div>


## Not measured, or not checked: follow-ups

1. **Time each wait** on a phone: Get, Create, importing a shared file, and the redraw after choosing in Edit Widget.
   Get's wait for a design has a 30-second limit in the code (`App/Gallery/GalleryGet.swift:497`); that is a limit, not a
   time.
2. **Search for "PyWidget" and for "&"** in iOS's widget gallery on a phone, and note whether a location question appears.
3. **Open a `.pywidget` file on a fresh install**, and on a phone without PyWidget.
4. **Tap a placed Countdown** and see which screen opens.
5. **Take new pictures.** I found none, by file name, of New Project, the steps sheet, a shared project's page, or Edit Widget.

## Where the documents or pictures and the code disagree

- `screens.md:124` puts a settings row on a ready-made item's sheet; in the code settings are in the project, after Get.
- `screens.md` says Get is at the top and Open shows `countdown.py`; in the code Get and Add widget are at the foot, and
  Open shows the project's list.
- `NewWidgetLandingUITests.swift` expects a project card to open the Builder; `App/Projects/ProjectCardActions.swift:28-31`
  opens the list (T-10079). The test may be out of date.
- `shots/swiss-gallery-shelf-light.png`, `swiss-gallery-premade-countdown-light.png` and `projects-empty-light.png` show
  older screens; `t4468-1-countdown-setup.png` has an older bar, but its rows match.
{% endraw %}

</div>
