---
layout: "default"
title: "The first ten minutes: the coder&#x27;s walk, and every other way to a placed widget"
section: "documents"
description: "T-12773, for Wrenna, written 2026-12-24. Everything here is read in the code, not seen on a phone. No walk was run or timed. Paths start at pywidget/; App/, Shared/ and Widget/ mean ios/App/, ios/Shared/ and ios/Widget/."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/walk-coder-and-other-ways.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/first-ten-minutes/walk-coder-and-other-ways.md</code></span></div><h1>The first ten minutes: the coder's walk, and every other way to a placed widget</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/wrenna.svg' | relative_url }}" alt="Wrenna" title="Wrenna"><span>By <a href="{{ '/cast/wrenna.html' | relative_url }}">Wrenna</a>, Market and product researcher</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
T-12773, for Wrenna, written 2026-12-24. Everything here is **read in the code**, not seen on a phone. No walk was run or timed. Paths start at `pywidget/`; `App/`, `Shared/` and `Widget/` mean `ios/App/`, `ios/Shared/` and `ios/Widget/`.

**The short answer.** A coder who picks "Write Python" gets one line, `print("Hello from main.py")`. It is not a widget. Nothing found in the editor says so, says how to make one, or says how to place one. A coder who already knows the code needs 3 taps, about 13 iOS touches and 122 characters. One who doesn't know it has to find the guide outside PyWidget.

## How it was counted

- A tap is one touch in PyWidget. An iOS touch is one touch, hold or swipe outside it. Start: the first screen after tapping the icon. End: the placed widget shows the person's own content.
- iOS touches come from PyWidget's own written steps (`App/Gallery/GalleryView.swift:90-95`) and the order our UI test uses (`ios/UITests/AddWidgetTests.swift:224-264`). Nobody counted them on a phone for this file.
- Typing is characters of text, line breaks included. Switching the iPhone keyboard to reach `@ _ ( ) "` costs more touches, which are not counted.
- Choices are a rough count of the buttons, rows and fields in the code for that screen.

## The coder's walk


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The coder&#x27;s walk, scrolls sideways" data-n="1 3 4 5" style="--tw:1803px" markdown="1">

| # | What the person does | Taps | iOS | Typing | New words | Wait | Choices | Proof |
|---|---|---|---|---|---|---|---|---|
| 1 | Reads "What would you like to do first?" and taps **Write Python** | 1 | 0 | 0 | none | Python starts; one older picture shows "ready (0.17 s)", device not recorded | 4 (three rows, Skip) | `App/Projects/AppShell.swift:82-88`; `app-guide-shots/console-after-run-light.png` |
| 2 | Lands in `main.py` of "First Project", which holds the one print line. Taps in the text | 1 | 0 | 0 | main.py | none | about 7 (back, Run, Clear, Edit with AI where sold, More, the text, the console's input) | `App/Projects/ProjectStore.swift:55`; `App/PyWidgetApp.swift:2528-2556` |
| 3 | Types a widget. The smallest I could write is 114 characters; the guide's "hello" is 333 | 0 | 0 | 114 | pywidget_ui, Widget id, render, ctx, ui.Text | none | same, plus **Preview**, which appears only once the text declares a widget | `docs/guide/widgets.md`; `App/PyWidgetApp.swift:2540-2546` |
| 4 | Taps **Run**. The file is saved, sent to its widget and run. The console says "Finished in N s" and nothing about the widget | 1 | 0 | 0 | Run | the run, then the widget's own draw: not measured | same | `App/PyWidgetApp.swift:1362-1408, 2414` |
| 5 | Goes to the Home Screen, holds it, taps Edit, then Add Widget | 0 | 4 | 0 | none | none | iOS's | `App/Gallery/GalleryView.swift:90` |
| 6 | Taps the search field, types PyWidget, taps its row | 0 | 2 | 8 | "&" (the name under the icon) | iOS's gallery loads: not measured | iOS's | `ios/project.yml:289, 735` |
| 7 | Picks "Python widget", taps Add Widget, then Done | 0 | 2 | 0 | Python widget, Python location widget | not measured | 2 kinds, several sizes | `Widget/PyWidget.swift:237`; `ios/WidgetLocation/LocationWidget.swift:108` |
| 8 | The widget reads "Choose a widget". Holds it, taps Edit Widget, taps the Widget row, taps the name, taps outside | 0 | 5 | 0 | Edit Widget, Setting and Parameter | the widget draws again: not measured | Widget, up to six Setting rows, Parameter | `Shared/WidgetPlacement.swift:584-606` |
| | **Total** | **3** | **13** | **122** | **12** | **5, none measured on a phone** | | |

</div>


What can add to it:

- **One swipe** in step 7 for a larger size, or if "Python widget" isn't the first page shown.
- **One iOS question.** On a Simulator that had never been asked, iOS put "Allow widgets from PyWidget to use your location?" over the widget list, because the location kind's preview draws there (`ios/UITests/UITestLaunch.swift:131-137`). A person making a plain widget may meet it. Not checked on a phone.
- **One tap** for Preview, the only place in the editor that shows the widget drawn.

### How the script reaches its widget

- No button sends it. The send happens at Run, on opening another file, on going back to Projects, and on leaving PyWidget. The pause that saves the file does not send it.
- A file is sent only if its text declares `ui.Widget("...")`. If it doesn't, the code clears its state and prints nothing (`App/PyWidgetApp.swift:1371, 1379-1380`).
- A send that works prints nothing either. Lines appear only for a refusal, a changed id, several widgets in one file, an import of `main`, or a widget that can update only while PyWidget runs it (`:1387-1407`).

## Every other way from first launch

"Place" means steps 5 to 8 above: 13 iOS touches and 8 characters.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Every other way from first launch, scrolls sideways" style="--tw:1479px" markdown="1">

| Way | Taps | iOS | Typing | Does it end in a placed widget? | Proof |
|---|---|---|---|---|---|
| **Use a ready-made widget**: the row, a tile, **Add widget** (it Gets the copy first, then shows three written steps) | 3 | 13 | 8 | Yes, with what the widget shows by itself. Weather, Countdown, GitHub, Sites and others need setup first, which is not counted | `App/Gallery/GalleryView.swift:1310-1318`; `App/Gallery/GalleryAdd.swift:41-92` |
| **Make my own, no code** | 3 | 13 | 8 | Yes, but it opens the same Gallery, not the Builder | `App/Projects/AppShell.swift:45-56` |
| **Skip**, then New Project, tick Widget, Create | 4 | 13 | 8 | Yes, but it shows only the starting design (its name and a refresh button). Making it the person's own is extra and not counted | `App/Projects/ProjectBrowser.swift:947-957`; `App/Builder/NewProjectSheet.swift:12-31`; `App/Builder/BuilderProducts.swift:154-172` |
| **Projects' +** after a first-run choice: Projects tab, +, Widget, Create | 5 | 13 | 8 | Same as the row above | `App/Projects/ProjectsView.swift:98` |
| New Project, **Script** or **Page** | 4 | - | - | No. Script starts from the same print line; Page is a screen in PyWidget | `App/Builder/NewProjectSheet.swift:29-31` |
| **Open an Example** | 3 to open one | - | - | No. None of the 11 examples declares a widget | `examples/`; `App/Examples.swift:86-90` |
| **Import Project** (a .zip or .pywidget the person already has): Skip, Import Project, the project, Make It Mine, confirm | about 5 | about 15 | 8 | Yes, if the project holds a widget. It is never run or sent before Make It Mine | `App/PyWidgetApp.swift:1956`; `App/Projects/ProjectTransfer.swift:451` |
| **Home Screen layout**: the Gallery row, scroll to the <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span>, Get, Open, Steps | about 5 | about 13 for **each** widget, plus moving icons | 8 each | Yes, after the written steps. The longest way that finishes | `App/Gallery/GalleryView.swift:534-536`; `App/Layouts/LayoutStepWords.swift:9-11, 69-71` |
| **Lock Screen**: a Gallery widget as above, then the Lock Screen steps | 3 | about 13 | 0 | Yes, for widgets that have a Lock Screen size | `App/Gallery/GalleryView.swift:96-100` |
| **iOS's widget list first**, PyWidget never opened | 3 | about 15 | 8 | Yes, by a detour: the card reads "No widgets yet", a tap opens PyWidget at the first-run question, then the Gallery, then Edit Widget | `docs/design/states/state-tokens.json:98-104`; `Shared/WidgetPlacement.swift:558-563` |
| **Launcher widget** | - | - | - | Only in builds made with `PYWIDGET_LAUNCHER` | `ios/project.yml:274, 498` |
| **Shortcuts** | - | - | - | No. They run a script, refresh widgets or open a Page | `App/Intents/RunScriptIntents.swift:543-554` |
| **Controls** (Run Python, Open and Run Python, Python Switch) | - | - | - | No. They are Control Center buttons and need a function to run | `Widget/PyWidgetControls.swift:195-226` |

</div>


**Shortest:** a ready-made widget, 3 taps and 13 iOS touches, no code. **Longest that finishes:** a Home Screen layout. **Dead ends:** Open an Example; New Project with only Script or Page.

## Where a person would stop


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Where a person would stop, scrolls sideways" data-n="1" style="--tw:1320px" markdown="1">

| # | Place | Why | Evidence | Kind |
|---|---|---|---|---|
| 1 | `main.py` opens with one print line | It is not a widget, and nothing on the screen says what would make it one | `App/Projects/ProjectStore.swift:55`; a search of the editor's code for `pywidget_ui` and `ui.Widget` found no teaching text | Fact: the line, the search. Judgement: they stop |
| 2 | After Run, with no widget declared | The console says "Finished", so it looks done. The person places a widget and finds "No widgets yet" | `App/PyWidgetApp.swift:1371-1380`; `state-tokens.json:98-101` | Fact: no message. Judgement: they misread it |
| 3 | After Run, with a widget declared | Still no word that it was sent, and no word about the Home Screen. The written steps are in the Gallery and in Edit with AI's text only | `App/PyWidgetApp.swift:1381-1401`; `App/Gallery/GalleryView.swift:90-101`; `App/AIEdit/AIEditRegister.swift:142-146` | Fact |
| 4 | Looking for help in PyWidget | Settings has no guide link: its Help group is the tour, and nothing passes the tour in, so the group is hidden | `App/Settings/SettingsView.swift:59, 139-145` | Fact |
| 5 | Opening an example to learn from | None is a widget, and "save it as a project" names a step I found no control for | `App/Examples.swift:90` | Fact, by search |
| 6 | Finding PyWidget in iOS's list | The icon is named "&", the steps say "Search for PyWidget", and the extensions are named PyWidget | `ios/project.yml:289, 735, 852` | Fact: the names. What iOS's search finds: not checked |
| 7 | Two kinds, "Python widget" and "Python location widget" (one since T-12879, 25 December) | The wrong one can't show a plain widget | `ios/WidgetLocation/LocationWidget.swift:47, 108-109` | Fact: the lists differ. Judgement: they pick wrong |
| 8 | The placed widget still says "Choose a widget" | Placing is only half; five more touches follow | `state-tokens.json:93-95` | Fact |
| 9 | "Make my own, no code" | It opens ready-made widgets, although + then Widget opens the Builder | `App/Projects/AppShell.swift:45-56`; `App/Builder/BuilderProducts.swift:161-172` | Fact |

</div>


## Where the code disagrees with something written

- `App/Projects/WidgetScriptSave.swift:8` says a new project declares `ui.Widget("new_widget", ...)`. The template is one print line (`ProjectStore.swift:55`).
- `App/Projects/AppShell.swift:45-46` says the no-code starters don't exist yet. New Project now opens the Builder on a widget.
- "Blocks are coming ... isn't ready yet" is still in the build (`AppShell.swift:78-80`). I found no button that shows it.
- The Gallery says tap Edit, then Add Widget (`GalleryView.swift:90`). The layout steps say tap the plus button (`LayoutStepWords.swift:71`).
- `docs/how-it-works/script-to-home-screen.md` speaks of when a person "saves" a script. The send happens at Run or on leaving the file, not at the automatic save.
- `app-guide-shots/projects-empty-light.png` shows three large start buttons and an older sentence. The code has three plain links and a sentence about Edit with AI. The pictures were last committed 2026-11-29.

## Follow-ups this file could not settle

1. Film the coder's walk on a phone and count the touches and waits.
2. On a phone: does iOS's widget search find PyWidget by "PyWidget", by "&", or both?
3. On a phone: does the location question appear when a person adds a plain widget?
4. Count the touches to make a new Builder widget the person's own.
{% endraw %}

</div>
