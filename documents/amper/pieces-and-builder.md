---
layout: "default"
title: "A Page&#x27;s pieces, and the Builder it is made in (T-12385, part of the Pages plan)"
section: "documents"
description: "Idris checked this file against the code on 2026-12-23, by reading it; nothing was run. My first version said that 15 of the 19 layers work on a Page as they are, and that way A costs one medium and three small pieces\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/pieces-and-builder.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 63 · Wed Dec 23</span><span><code>pywidget/docs/design/pages-plan/pieces-and-builder.md</code></span></div><h1>A Page's pieces, and the Builder it is made in (T-12385, part of the Pages plan)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-23. A plan with drawings only: building Pages stays paused (an Investor, #503 c7997260444). Nothing below is built unless it says "today". The words inside the frames are drafts, and the practice log, its sessions and its numbers are made up.

Idris checked this file against the code on 2026-12-23, by reading it; nothing was run. My first version said that 15 of the 19 layers work on a Page as they are, and that way A costs one medium and three small pieces of work. Both were wrong, and are corrected here.

**In short**

- **The screen can already draw almost everything; the Page around it is what's missing.** Of the 19 layers a widget has, 18 are drawn on a Page today. Only 6 of them need nothing more. The other 12 wait for something a Page doesn't have yet: data, saved values, the project's picture files, or a height. The last one, the Refresh button, gives way to pulling the Page down.
- **The Builder can't make a Page yet.** It draws one, cut off, with its code below, but it can't save a Page as layers. That is large, and it comes before every new piece.
- **What a Page lacks for people is a way to put something in.** The first version needs seven pieces to type, choose, slide and pick with, a longer List, a second screen, and a question before something is deleted.
- **Sound and the camera come second.** A photo the person picks is in the first version, because it needs no permission.
- **One Builder, the same screen (way A).** I still recommend it. It costs more than I first said: two large, two medium and two small pieces of work. A Page mode (way B) needs all of that and about two large more, and then there are two Builders to test and learn.

## 1. The pieces a widget has today

Two questions are kept apart below. **Is it drawn?** A Page is drawn by the same code as a widget, so nearly always yes. **What does the Page lack?** A widget is handed its data, its saved values, its picture files and a fixed height. A Page gets none of these today:

- **Data.** A Page can't be linked to a data function, as a widget is. Someone who writes the Page in Python can load the numbers in that code and hand them to a chart; a layer set up in the Builder can't.
- **Saved values.** A layer that shows or follows a saved value gets nothing, and shows what it has for "no value".
- **Picture files.** A picture in the project draws nothing on a Page.
- **A height.** A Page scrolls, so it gives no height to fill. Without a set height, some layers should shrink to almost nothing. That is Apple's rule for scrolling screens; we haven't seen it on a phone.

### The 19 layers


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The 19 layers, scrolls sideways" style="--tw:1045px" markdown="1">

| Layer | Drawn on a Page today | What the Page lacks for it | What else changes |
| --- | --- | --- | --- |
| Text | Yes | Nothing for fixed words. Values inside the words need data. | |
| Symbol | Yes | Nothing for a fixed symbol. One chosen by data needs data. | |
| Layers | Yes | Nothing | |
| Row | Yes | Nothing | |
| Column | Yes | Nothing | |
| Line | Yes | Nothing | |
| Value | Yes | Data and saved values | It can also show what someone typed or chose. |
| Progress bar | Yes | Data | |
| Ring gauge | Yes | Data | |
| Chart | Yes | Data and a height | Touching a bar to read its number is a later addition. |
| Board | Yes | Data and a height | |
| Shape | Yes | A height; data, when it follows data | One look goes: the Lock Screen's own backdrop, which a Page refuses today. |
| Pattern | Yes | A height; data, when it follows data | |
| Space | Yes | A height: it shrinks to its smallest | |
| Image | Yes, but a picture file shows nothing | Picture files; data, when it follows data | It can also show the photo someone picked. |
| Flipbook | Yes, but picture frames show nothing | Picture files | A Page has no frame limits in Python. The Builder still holds the widget's limits in three places. It is part of Pro. |
| Button | Yes | Saved values: Add 1, On and off, Next and Set can't work on a Page today | It runs a function today. Opening another Page or a link works only in Python so far; the Builder's Button needs it too. New actions: go to a screen, go back, ask first. "Open PyWidget" goes, since the Page is already in it. Copy and the game actions must each be checked. |
| List | Yes | Data | Its row counts are set per widget size, with none for a Page. A button in each row works today; a tap on the whole row and a swipe to delete are new. See section 2. |
| Refresh button | No, a Page refuses it | Makes no sense on a Page | Pulling the Page down does the same job. |

</div>


That is 6 that need nothing (the first six), 12 that wait for something, and 1 that goes.

### The settings and data around them


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The settings and data around them, scrolls sideways" style="--tw:825px" markdown="1">

| Today | Drawn on a Page today | What the Page lacks, or what changes |
| --- | --- | --- |
| Colours, type, padding, corners, shadow, turn, opacity | Yes | Nothing |
| Themes | Yes | Nothing for today's layers. They also need a colour for a field and a switch, taken from each theme's own colours. |
| Settings that follow data; show or hide from data | Yes, with the fallback | Data and saved values. They may also follow what someone typed or chose. |
| Connect (battery, calendar, Game Center and the rest) | Nothing to draw | Data. Each is an ordinary Python file in the project, but a Page can't be linked to one. |
| Fixed width, height and place in points | Yes | Phones differ in width, so a new piece fills the width unless told otherwise. A height must be easy to set, since a Page gives none. |
| Displays (up to eight pictures of one widget) | No, a Page refuses them | A Page has one picture today. Its screens are new work, not Displays under another name; see section 2. |
| Settings fields in Setup | Nothing to draw | A Page isn't handed them today. Most belong on the Page itself, as fields people can see. The controls PyWidget already draws in Setup (text, switch, choice, date, place) show the way for the new pieces. |
| Sizes, and "show at this size" | Makes no sense | A Page has one shape: the phone's. |
| Refresh times | Makes no sense | Replaced by "Update while open". |
| Invisible background, StandBy looks, the tinted Home Screen look, "old data" looks | Makes no sense | Each is about how iOS shows a widget. |

</div>


When a layer is copied from a Page to a widget, a Page-only piece is refused, with a sentence saying why.

**Two of these are gaps in Pages as shipped**, whatever this plan decides: a project's picture files don't draw, and a layer that shows a saved value shows its fallback. Idris found them by reading; each needs a test to confirm.

<details><summary>Technical detail</summary>

Paths are under `pywidget/`. "Idris" marks what he read; I read the first four again myself.

- No data: a `page` output takes only `kind`, `view` and `title` (`ios/App/Runtime/_pywidget_runtime/app_manifest.py` `OUTPUT_FIELDS`), and a Page run refuses `widget.data` (`widget_tree.py` `check_action_context`).
- No saved values: `PageCanvas` (`ios/App/Pages/ProjectPage.swift`) doesn't set `treeState`.
- No picture files: it doesn't set `treeFolder` either (`ios/Shared/TreeNodes.swift`, `Animation/TreeAnimation.swift`). Pictures are PNG only, at most 1 MiB and 1.5 million pixels (Idris).
- No height: the Page is a vertical `ScrollView`. Board is a `GeometryReader`, and the Builder's root asks for infinite height (`python/pywidget_builder/compiler.py`).
- Saved-value Buttons compile to `widget.state_action`, and `ui.Page` has no such method.
- Flipbook's widget limits: `blocks/animation.py`, in the catalog and in the compiler, besides the panel.
- Text's values and Symbol's `bind` need the same data link as Value; Idris listed both layers as without fault, which holds for fixed content.

</details>

## 2. The new pieces a Page needs

**Size of the work.** Small: one Apple control, its settings rows and its line in Python. Medium: it also changes what the Page remembers, or how it runs. Large: several parts at once. Idris checked these sizes by reading the code; where one is only mine, it says so. They are not dates.

### Before any new piece


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Before any new piece, scrolls sideways" style="--tw:690px" markdown="1">

| | What it is | Work |
| --- | --- | --- |
| **1. A Builder design for a Page** | The Builder can save a widget as layers and write its Python. For a Page it can do neither. If a project listed a Page's design today, the Builder would turn itself off for the whole project. | **Large** |
| **2. One rule for what people enter** | A field, switch or slider keeps its value under a name, and Python reads it as `state["name"]`. PyWidget does the typing and dragging by itself, with no Python running ([how-a-page-runs.md](how-a-page-runs.html), section 4). The hard parts: what is typed while Python runs must not be lost, and a field must keep its place when something above it changes. | **Large** |
| **3. What today's layers lack** | Data, saved values, picture files and a height (section 1). Photo needs the picture files too. | Not sized yet |

</div>


### In the first version

Each "small" is fair only after the three above. Even a small piece also needs its settings, its line in the Python guide and in Edit with AI, a refusal in widgets, and tests with VoiceOver and the largest text.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: In the first version, scrolls sideways" style="--tw:1187px" markdown="1">

| Piece | What a person sees and sets | Apple's control | For VoiceOver and large text | Work |
| --- | --- | --- | --- | --- |
| **Text field** | A box to type in. Sets: label, name kept as, keyboard (words, number, email, web address), one line or several, what Return does, whether to remember it. Advanced: run a function after a pause in typing. | `TextField`; `TextEditor` for several lines | The label is always there, never only grey text inside the box. The box grows with the type size. | Medium |
| **Choice** | One of a few, as a row of buttons or a menu. Sets: the options, or a list from data. | `Picker` | Reads the label, then the choice. Turns into a menu at the largest sizes. | Small |
| **Switch** | On or off. Sets: label, starts on. Python has a switch today that draws and does nothing; whether to bring that one to life or add a new one is to be decided. | `Toggle` | Reads "on" or "off"; never colour alone. | Small |
| **Slider** | A number, by dragging. Sets: least, most, step, unit. | `Slider` | Swipe up or down changes it by one step. The number is written beside it. | Small |
| **Stepper** | A number, by taps. Sets: the same. | `Stepper` | As the slider. | Small |
| **Date and time** | A day, a time or both. Sets: which, earliest and latest. | `DatePicker` | Apple's own. | Small |
| **Photo** | A button that opens the person's photos. Sets: label, name kept as, one or several. | `PhotosPicker` (no permission asked: PyWidget sees only what is picked) | The button says what it is for; the picture asks for a description. | Medium |
| **List, longer** | As many rows as the data has. Sets: what a tap on a row does, swipe to delete, the words when it is empty. Apple's list scrolls by itself, so the way the whole Page scrolls has to change. | `List`, `.swipeActions` | Each swipe action is also in VoiceOver's actions menu. | **Large** |
| **Screens** | A second screen that slides in, with Back. Sets: its name, and the one value it is handed (this session). A Page holds exactly one picture today. | `NavigationStack` | Focus moves to the new screen's title; Back is Apple's. | **Large** |
| **Ask first** | A question before a button acts: "Delete this session?" Sets: the question, the button's words, red or not. | `.confirmationDialog` | Apple's own. | Small |
| **<span title="Can a buyer find it? Yes if the phrase is a store search suggestion or a top-10 app under it has over 100 ratings.">Pull</span> to refresh** | Pull the Page down to run a function. Sets: which. | `.refreshable` | Also a VoiceOver action. | Small |
| **Update while open** | Not a piece on the Page, but a setting of it: run a function every so many seconds. | A timer in PyWidget | New words are not read out by themselves unless that is turned on. | Medium |

</div>


With the two sized items before them, that is four large, three medium and seven small.

**This is my list.** Now that List and Screens are both large, [the joined plan](pages-plan.html) puts them right after the first version, and moves opening and sharing a file and a sound on a tap into it. Where this file says "the first version" (here and in sections 4 to 6), it means my list; the plan's order is the one that counts. Its first question lets the Investors choose. The sizes are the same either way.

**Scrolling** is already there when a Page is open: one taller than the phone scrolls today. It isn't there in the Builder, whose preview cuts the Page off (section 4). One drawing of a Page can be at most 512 KiB, and that limit stays.

### Later


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Later, scrolls sideways" style="--tw:1479px" markdown="1">

| Piece | What a person sees and sets | Apple's control | Work | Why not first |
| --- | --- | --- | --- | --- |
| **Sound** | Play a sound file from the project on a tap; volume follows the phone. | `AVAudioPlayer` | Small on a tap. Playing it from Python is more: a function can only send back a drawing today. | Nothing in the example needs it. First in the second version. |
| **Speak** | Read words aloud with the phone's voice. | `AVSpeechSynthesizer` | As Sound | With Sound. |
| **Tap felt in the hand** | A light tap from the phone. | `.sensoryFeedback` | As Sound | Pleasant, not needed. |
| **Camera** | Take a photo, or scan a code. | The system camera; `DataScannerViewController` | Medium | Needs a new permission and its explanation in App Review. PyWidget asks for no camera today. |
| **Record sound** | A record button. | `AVAudioRecorder` | Medium | A second new permission. |
| **Open and share a file** | Pick a CSV; send a result. | `.fileImporter`, `ShareLink` | Small each | Python people will ask for it. If the first version has room for one more, take this. |
| **Sheet** | A small screen that comes up from the bottom. | `.sheet` | Medium | A second screen does the job for now. |
| **Row that scrolls sideways** | Cards side by side. | `ScrollView(.horizontal)` | Small | |
| **Map** | Pins from data. | `Map` | Medium | |
| **Drawing** | Draw with a finger and get the picture. | `PKCanvasView` | Medium | VoiceOver users need another way to do the same thing, so it needs its own design. |
| **Moving game surface** | Pieces that move smoothly. | `Canvas` in a `TimelineView` | Large | Python can't draw each frame. |

</div>


I left out a piece that shows a website. Apple's rules decide that one, and they are in Wrenna's part.

<details><summary>Technical detail</summary>

From Idris's reading; I read the first three again. Paths are under `pywidget/`.

- The compiler writes only `ui.Widget` (`python/pywidget_builder/compiler.py`). A design listed for an output that isn't a widget makes the `builder` key unreadable (`app_manifest.py`; `ProjectManifestFormat2.swift`).
- A run sends the old state and replaces it on return (`ProjectPage.swift` `run`), so typing done meanwhile needs merging. Children are identified by position (`ios/Shared/TreeView.swift` `childViews`), so a field can lose focus or text when layers above it change.
- Displays compile to `ui.Screens`, a timeline with rules, which a Page refuses. A Page document has one `view`.
- `List` has no height of its own inside a `ScrollView`, and `.swipeActions` needs a `List`.
- `ui.Toggle` exists and is drawn in shapes, not as Apple's switch.

</details>

## 3. A finished Page



**08. Practice.** Someone who plays an instrument writes down what they played. The bars and the big number are layers a widget has today; on a Page they wait for data. The field, the stepper and the long list are new. Python adds up the week and saves the sessions in a file, and the same file can feed a widget with the week's total. In light.



**09. Two screens.** A tap on a session opens its own screen. Back, or a swipe from the left edge, returns, and nothing typed is lost. "Delete session…" asks first. In light.

## 4. One Builder or a Page mode

Both ways keep the one Builder of the 13 December <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> ("uses one Builder for all of a Project's Widget, Page, and script components", an Investor, 12:29 AM ET): one parts picker, one Done, one Undo per part, the same Code and the same Edit with AI. They differ in what the screen looks like once a Page is picked.

**What the Builder does with a Page today:** it draws the top 240 points of it, cut off, with its code below. It can't scroll it or show its layers.

### Way A: the same Builder



**01. Editing.** This starts from the approved frame 08 of [builder-code-and-parts.md](builder-code-and-parts.html), with a taller preview. It looks familiar, but **three things in it are new work**:

- **The Page at three quarters size.** The Builder's preview never goes under full size today, and its taller setting, Expanded, is refused for anything taller than the room, as a Page is.
- **A preview that scrolls.** A finger on the empty stage already moves the view or changes the size, so a Page needs its own rule. I propose: up and down scrolls the Page, sideways changes the screen, and a drag that starts on the chosen layer still moves that layer.
- **Dots that stand for screens.** Under a widget they stand for its sizes; Displays have a strip of their own. A Page would use the same name, dots and plus for its **screens**. That replaces frame 08's label "Page · scrolls · no sizes".

In light.



**02. Adding a field.** The Add menu gets one group at its top, "On a Page", which a widget never shows. The new piece goes into the chosen layer, as today. In light.



**03. Setting it up.** The settings open in the layer's row, as for every other layer. "Keep as" gives the name and, beside it, what to write in Python. In light.



**04. Trying it.** This is the Test that Jeremy asked for on every Builder screen (T-10081, written and reviewed, not in the app yet), with a Stop to end it. For a Page it must open at full size: a 44-point button drawn at three quarters is only 33 points, too small to tap well. It runs on a copy of the project, and the foot says what the copy doesn't cover: web requests, notifications and saved keys are real (section 5). The layers stay readable by pulling the bottom strip up. In light.

### Way B: a Page mode



**05. Editing.** The Page fills the screen and the layers become a sheet over it. A small bar over the chosen piece sets, moves or deletes it. In light.



**06. Adding a list.** Pieces sit in a tray and are dragged to where they go. In light.



**07. Trying it.** One switch turns the same picture live, in place. It would need frame 04's two sentences too, and this frame has no place for them yet. In light.

### Side by side


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: Side by side, scrolls sideways" style="--tw:960px" markdown="1">

| | A: the same Builder | B: a Page mode |
| --- | --- | --- |
| How much of the Page shows while editing, as drawn | About 570 points of it, at three quarters size | About 440 at full size with the layers open; about 700 with them down |
| Layers on screen at the same time | 3 rows, or 9 with the preview at its usual height | 4 rows |
| Learning it | Nothing new for someone who has made a widget | A second way to add, move and test |
| Adding a piece | Tap, and it lands in the chosen layer | Drag to the spot, which feels more direct; a tap adds it at the end |
| Trying it | Fills the phone, with Stop | A switch, in place. Better than A here. |
| The two "Practice" titles | The Page is framed on a grey stage, so it is clear which is which | The Builder's bar and the Page's bar touch, and in light they run together |
| iPad | The preview has its own column, as for a widget | Needs its own drawing: a sheet makes no sense there |
| Edit with AI | Takes the layers' place, as on a widget | Needs a new place |
| **What must be built** | **Two large:** a Builder design for a Page; the Page on the stage, smaller than full size and scrolling (T-7804, planned). **Two medium:** screens in the dots; a Test on a copy of the whole project. **Two small:** the Add group; Test at full size, once T-10081 is in the app. | **All of A's, and about two large more.** Its screens and its Page need a place too, only another one. On top: the sheet, the small bar, the tray, and the switch, on iPhone and iPad. Moving a layer by dragging exists today, so only dragging out of the tray is new. |
| **In all** | 2 large, 2 medium, 2 small | About 4 large, 2 medium, 2 small |
| Kept up afterwards | One set of screens | Every later Builder change is made and tested twice |

</div>


The sizes are Idris's, from reading the code, with one exception: the Test on a copy came in after his check, and "medium" there is my estimate from Pernille's section 6. The Builder design for a Page is the same item as number 1 in section 2, so it is counted once in any sum. The new pieces cost the same either way.

**The first version with way A**, all of sections 2 and 4 together: five large, five medium, nine small, and what today's layers lack, which isn't sized. With way B: about seven large. How the Python runs is sized in Pernille's part and isn't in either number.

### My recommendation: still A

A's cost went up, and I looked at the choice again. It holds, because nearly all of what was added is needed by B as well: a Page has to be saved as layers, drawn, scrolled and tested whichever way the screen looks. The gap between them is still about two large.

1. **It is what the rulings already say.** One Builder for widgets, Pages and scripts, and "a Page's editing screen is the same as a widget's" on T-7804's line. Frame 08 was approved as drawn on 11 December.
2. **B's main promise is smaller than it looks.** I drew B expecting it to show much more of the Page. With the layers open it shows less than A, because the sheet covers what the full size gains.
3. **The time goes into the pieces.** A person can't make the practice log without a field and a list, whichever way the Builder looks.

What no longer holds is that A is cheap because the Builder already does it. It doesn't, and A isn't.

**What B does better, and what A should take from it.** Testing in place is quicker than going in and out, so A's Test must open at once and Stop must come back to the same scroll position. Dragging a piece onto the Page is worth adding to A later, for widgets as well.

**What would change my mind.** If people testing A keep opening Test only to see their Page at full size, the stage is too small. The first step then is a taller stage, not a second Builder.

<details><summary>Technical detail</summary>

From Idris's reading; I read these again except the drop code. Paths are under `pywidget/ios/App/`.

- Today's Page in the Builder: `Builder/BuilderScriptPart.swift` `pageStage`, 240 points high and clipped.
- Zoom's least is 1 and Expanded needs the whole piece to fit: `Builder/BuilderStage.swift`. The canvas is one widget size (`BuilderCanvasModel.swift` `canvas`), and an unknown size falls back to Small (`Gallery/GalleryView.swift`).
- The dots are sizes: `Builder/BuilderStagePages.swift`. Displays are a strip: `Builder/BuilderDisplays.swift`. Moving a layer with a drop bar: `Builder/BuilderDrop.swift`.

</details>

## 5. Where this meets the other parts

- **Screens: settled with Pernille** ([how-a-page-runs.md](how-a-page-runs.html), section 5). The first version has **screens inside one Page**. Each is handed one value, a text or a number, and they all share one file and one `state`. Back needs no Python. "Session" makes no sense alone, so it isn't listed in the project. **Another Page** is a part of its own, in the picker. It also gets Back, but it isn't handed a value yet.
- **What Test promises: settled with Pernille** (the same file, section 6). Test runs on a copy of the project's folder, made when it starts and removed after Stop. Frame 04 now says "Testing on a copy. Your project's files stay as they are. Web requests, notifications and saved keys are real." The words "files stay as they are" need one more change: the two Python calls that hand out PyWidget's Documents folder and its shared folder must answer with the copy's during a test. Without it, the line has to be "Files next to your Page stay as they are." The widget's Test already makes a copy, but only of the widget's folder, so this is new work; it is in section 4's table.
- **The limit of eight.** A design holds at most eight displays today. If screens are stored beside them under the same limit, raising it is small: one number, and the two messages that say "8".
- **Remember.** The switch in frame 03 is on by default if a Page opens where it was left, which is Pernille's first question. If the answer is "fresh", it is off by default. On a second screen the switch goes: a field there starts again at each visit, so its row should say what it starts with. That row isn't drawn yet.
{% endraw %}

</div>
