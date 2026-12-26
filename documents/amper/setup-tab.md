---
layout: "default"
title: "The Builder&#x27;s Setup tab and a project&#x27;s parts list (T-10078)"
section: "documents"
description: "Since T-13111 (2026-12-25) there is no function screen: where this page names it, a function opens in the Builder&#x27;s Code (builder-one-code-editor.md)."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/setup-tab.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 60 · Sun Dec 20</span><span><code>pywidget/docs/design/setup-tab.md</code></span></div><h1>The Builder's Setup tab and a project's parts list (T-10078)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-20, for Idris to build T-10079 (open a project to a list of its parts) and T-10080 (Setup as the
Builder's third tab). Part of T-4477, the Builder. Nothing here is built.

*Since T-13111 (2026-12-25) there is no function screen: where this page names it, a function opens in the Builder's Code
([builder-one-code-editor.md](builder-one-code-editor.html)).*

**What this answers.**

- **Jeremy, #503 c7792628734 (9:16 PM ET 12-16), from testing Build 22.** "if you click a project, it will show a list of all of the
  items that make up the project, including all widgets, pages, and scripts. when you click on any of these elements,
  it will open up the setup page corresponding to that element." Also: "regarding the setup pages, this will be redesigned to
  be a third tab of the builder ... all setup options will be in the same place as the Layers are ... Editing options,
  like undo/redo, hide, and add layer may be removed or disabled, but we aren't sure about this. Think deeply about the
  best implementation to optimize UX. A user can navigate between Setup, Layers, and Code during the editing process."
  His mockup is `research/inbound/503/20261217T021625-1-IMG_7603.jpeg`.
- **Evan, c7793332118 (9:53 PM ET 12-16).** "T-10079 should fully replace the attached screen ... The list should be very
  basic, much like the Projects home page. Treat this like Google Drive: a project is a folder, and the
  widgets/pages/scripts are the files. Data files, and all files that may be shared between widgets/pages, show as
  scripts (maybe within a "functions" grouping for simplicity for non-coders. Determine the best way to show this."
- **Evan, c7880749536 (11:51 PM ET 12-19).** These requests are top priority for the Builder updates.

The same message asked for things that other lines own, and this plan fits around them without designing them. T-10081
adds a Test button on every Builder screen. T-10082 moves "Turn the Builder off" from Setup into the Read Only pop-up.
T-10083 to T-10088 cover the Code screen's room, the data menu, the layer panel, the size swipe and the refresh button.

**How the frames are made.** There are 18 SVG frames in `setup-tab/`: 15 on the iPhone 17e (390 x 844 pt), 2 on an 11-inch iPad
in landscape (1180 x 820 pt), and one map. `setup-tab/draw.py` writes them in plain Python, as geometry and text.
The parts list is drawn with the Projects page's own pieces, loaded from `projects-page/draw.py`: its bar, section
heads, row drawings and empty state. The Builder frames are drawn with the editing screen's pieces, loaded from
`builder-code-and-parts/draw.py`, which loads `builder-layout-2/draw.py`. No image model was used. Nothing was
downloaded, traced or embedded, and the type names only system fonts.

- `python3 draw.py` writes the frames.
- `python3 draw.py --check` exits 1 unless every frame is well-formed SVG with a size and a viewBox, matches the script
  byte for byte, embeds and links nothing, names only system fonts, and every text colour reaches 4.5:1 on its ground.
  Today: 18 frames, 0 problems, lowest 4.65:1 (the tab bar's chosen word, the accent on its key grey).

**The look.** The approved Swiss look (`creative/approved.md` item 10), dark unless a frame says light. Nothing here is a new
colour, face or component. The one new symbol, Setup's, is a stand-in for the SF Symbol `slider.horizontal.3`. The
row, the menu, the alert and the Setup groups are the ones the Projects page and the Builder already draw. Words are
drafts in the approved voice (item 8). The project, its parts and the times shown are made up to show a real case.

**A note on the drawings.** The Projects page's drawn tab bar was only ever drawn in dark. In light, its chosen word
(#C8281D on #E3E3E3) measures 4.33:1, so frame 02 leaves the tab bar out. The app's tab bar is the system's own, so
this affects only the drawing.



## Decisions

Each decision gives what I chose and why. Where the cards left a choice open, the choice is listed again under
"Open for the Investors" so all of them can go as one question.

1. **A tap on a project's card opens its parts list, always.** This holds even for a project with one part. That is the Drive
   model Evan named: a folder opens to its files, whatever it holds. The whole card is one target, and the small drawings on it
   no longer open their part directly. One target per card is simpler to read and to hear with VoiceOver, and the list
   is one tap from any part. The card menu's **Project Page** goes, because the card's tap now does it. *(Open item A.)*
2. **The parts list replaces the project's page (`ProjectFilesView`).** Nothing else shows a project, so every job
   that page did gets a home, listed in "What moves off the project's page".
3. **The groups are Widgets, Pages, Scripts, Icon sets, Functions and Files, in that order.** A group with nothing in it
   is not shown. The first three are the parts Jeremy named. **Functions** is Evan's "functions grouping for
   non-coders": the data functions and the button-function files, named by their functions. **Files** holds everything
   else a person or Claude put in the folder: helpers, data files, pictures. The Builder's compiled and design files
   are not listed, because they are a widget's insides, the way a document's revisions are not files in Drive. Code still
   shows them, locked. *(Open item B.)*
4. **Shared helpers and data files go under Files, not as scripts.** Evan asked for them to "show as scripts", but a
   helper or a data file does not run by itself. A script row's line says what starts it, and that would be false for
   them. Each row's line names who uses the file ("Helper · used by word_of_day"), and a helper two or more parts
   import carries the **Shared** tag, by the rule the Code list already follows (`BuilderProjectFiles` decision 2). The
   same file then has the same name and tag on both screens. *(Open item B.)*
5. **A tap on a widget, a Page or a script opens the Builder on that part, on Setup.** A tap on a function opens the function
   screen ([`builder-code-and-parts.md`](builder-code-and-parts.html) frame 05, unchanged). A tap on a file opens Code with that file open. Each kind's
   rule is in "What a tap on each kind does".
6. **The Builder has three tabs, chosen with the view button that holds Layers and Code today: Setup, Layers, Code.** On
   the iPhone it stays a menu, with only its icon and chevron, because the title needs the room (T-9428 decision 3), and with the tab's word where a short title leaves the room
   *(changed 2026-12-25, Maren's look)*. The icon is
   the tab on screen. On the iPad it becomes three segments in the top line, one tap each, because there is room. A script has
   no Layers, so its menu lists only Setup and Code. A Page's Layers is greyed with its reason until Pages get blocks
   (T-4478). *(Open item C.)*
7. **The Builder is always editing. The pencil and the Setup mode go.** Opening a part opens it in editing, on the tab
   the way in names: Setup from the parts list, Layers for a widget just made (as [`builder-layout-2.md`](builder-layout-2.html) frame 31 opens
   it), and the tab that was showing when the person comes back from the function screen. Switching parts in the picker keeps
   the tab if the new part has it, and otherwise goes to Setup.
8. **A change on Setup joins the part's draft, with the Layers and Code changes.** Today a Setup change is written at
   once. Inside editing, writing at once would break three things a person already relies on. Done's dot would not count the change.
   **Throw Away Changes** would leave it in place. The count in Back's question would be wrong. Setup's values do not
   live in the project folder or the design file. They live in the widget's own `premade.json` in the App Group
   (`scripts/<widget key>/`), written through `PremadeSettingsFile.write` under its lock (the design only says which
   fields there are). The output's When tapped and button actions live in `pywidget.json`, as the output's `tap` and
   `buttons`. `BuilderDraft.touched` follows only the files Claude changes, so it does not hold these. The draft takes a
   new snapshot of them when the part opens, as it already does for the data connections (`Links`, put back by
   `putBackLinks`, and `restoring(_:in:output:)`): the values of the Page's own keys in `premade.json` plus its
   `sample_keys` list, and the output's `tap` and `buttons`. A Setup change is still written at once (and
   `CopySettingsPage.afterSave` still reloads the widget); Done's dot and Back's count compare the values now with the
   snapshot; Throw Away writes the snapshot back and reloads the widget again. The write-back is narrow. For
   `premade.json` it sets only those keys, under the same lock, and keeps every other key as the file has it (a run's
   own writes, such as a location reading, stay). For `pywidget.json` it restores only this output's `tap` and `buttons`,
   with the data connections' write-back, so the other outputs and the rest of the file are not touched. So the Home
   Screen widget can show a Setup change before Done, as it does today, and goes back if the change is thrown away. Every
   widget gets this snapshot, including those with no Builder draft today (a Gallery copy, a widget written in code),
   which are the ones that have settings fields. `BuilderDraft` is built only for a part with a design
   (`hasBuilder`), so for those the snapshot has to live in a draft that does not need one. *(Open item D.)*
9. **Done saves and closes the Builder. Back asks only when there is something to lose.** Done saved and went to
   Setup because Setup was the mode outside editing. Now Setup is a tab, so Done does what Done does across iOS: it
   keeps the work and ends editing. It saves every part with changes (today's Save All) and returns to where the
   Builder was opened from: the parts list, or, for a Builder opened from outside the list (a Home Screen widget's tap,
   Shortcuts, Edit with AI), that place. Back goes to the same place.
   Back with no changes leaves at once. With changes it asks **Save your changes?** once, naming the parts and where
   the changes are ("1 on Setup, 1 on Layers"), with **Save**, **Throw Away Changes** in red, and **Keep Editing**.
   *(Open item D.)* *(Changed 2026-12-25, Maren's look: the question is an alert, so all three buttons always show. An
   iPhone draws a confirmation dialog as a popover and leaves its Cancel out, and Keep Editing was missing. Save is in
   the text's colour, not the accent, so only Throw Away Changes is red.)*
10. **On Setup the tool row shows only Displays, Light or Dark and Test. Preview, Undo, Redo and Add are hidden, not
    dimmed.** *(Made plain 2026-12-25, Maren's question: Displays shows on Setup only when the design has more than one
    display, since here it only picks which one to look at; with one there is nothing to pick. Test, the triangle, is on
    Setup too, by decision 13, with its word beside it and in the text's colour, so red is left to Done. On Layers, whose
    row is full, it is the triangle alone.)* *(Changed 2026-12-24: Theme stood here too. an Investor's <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span> of 12:31 PM and 12:39 PM ET that day end the
    set themes: a colour is picked by hand, or by a setting the maker adds. So Setup has no Theme button.)* The rest is
    what Jeremy's mockup keeps. His "hide" is the eye at the row's left, which the app calls **Preview**: the row has no Hide button, and his mockup crosses out the eye with Undo, Redo and Add. Hidden rather than dimmed,
    because these never work on Setup: four dimmed buttons would read as broken, and VoiceOver would read each one out
    as dimmed. The row keeps its
    height on every tab, so the stage and the panel never move when the tab changes. The folded strip on Setup shows no Undo or
    Redo. On Setup the Displays menu only picks which display the stage shows; adding and removing a display change
    the design (`BuilderCanvasModel.change`), so they stay on Layers. *(Open item E.)*
11. **Undo and Redo stay the canvas's.** A change on Setup is undone by changing it back, where it was made: a switch,
    a picker, a typed field (which keeps the system's own text undo while typing), or by Throw Away. No
    tool on Setup changes the design, so none of its changes is in the Layers history. One history across Setup and Layers would be
    better, and it is the bigger build. *(Open item E.)*
12. **Setup holds the part's own options, by kind.** A widget's Setup holds its settings fields, When tapped, Buttons
    and its Last runs. A Page's Setup holds its title, **Open Page** and what opens it. A script's Setup holds what starts it and its file. Each is in "What Setup holds". The
    BUILDER section and "Turn the Builder off" are not on Setup: T-10082 puts that choice in the Read Only pop-up.
13. **The Test button (T-10081) is on Setup too, where that line puts it.** While a test runs, Setup's rows are read-only, as
    Layers' are. The tabs still switch, so the settings can be read during a test, as Jeremy asked.

## Part A. The project's parts list (T-10079)



**01 The list.** It is a pushed page of Projects, so the tab bar stays: Back with the page it goes to, the project's name,
and the + and More pair, as a folder's own page has them ([`projects-page-2.md`](projects-page-2.html) frame 07). Each group has the Swiss
section head (the 2 pt rule, then its name). Each row is a Compact row of the Projects page, 64 pt: the part drawn small in a 48 pt square
(a widget from its saved sample, a Page's top, a tile with the kind's symbol for the rest), its name, one line of
what it is, and a chevron. A failing widget carries the Projects page's Failing badge, by the same rule.



**02 Light.** The same rows and heads, in Swiss light.



**03 + makes a part or a file.** **New widget…**, **New Page…** and **New script…** are what the parts picker's foot
does today (ask for a name, add the part, open it: a new widget opens on Layers). **New file…** and **Import Files…**
are the old page's.



**04 More holds the project's own actions.** These are the card menu's actions, minus Project Page: **Rename…**, **Duplicate**, **Move…**,
**Export Project…**, then **Delete Project** in red, which asks first as it does today.



**05 Holding a row.** A file or function row offers **Open**, **Rename…**, **Share…** and **Delete File**, as the old file list's rows did (Delete
asks first, "This can't be undone."). A data function's row adds **Test…**, the old Shared row's Test (`DataTestView`).
A widget, Page or script row offers **Open** and **Share…** (its file). Removing a part is not on the old page and
not in this plan (see "Not covered").



**06 Empty.** A project with no parts and no files shows the Projects page's empty state, with one way to make each kind
of part. **New file…** makes a file and opens nothing. Once a project has a file, the list shows it under Files, and a
tap opens it in the Builder on Code (T-8092).

### What each row says


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What each row says, scrolls sideways" style="--tw:961px" markdown="1">

| Group | One row per | Name | Line |
|---|---|---|---|
| Widgets | widget output in `pywidget.json` | its title | its sizes, in the parts picker's words ("Small and Medium", "Small, Medium and 6 more") |
| Pages | Page output | its title | "Page · scrolls" (today's `line.page`) |
| Scripts | script output | its title, else its file | "Runs when you tap Run", with "· Shortcuts" when an action runs it (today's `ProjectParts.productLine`) |
| Icon sets | icon set | its title | today's `iconSetLines`; the row opens nothing until T-9276, as today |
| Functions | file in Code's Functions group (`BuilderProjectFiles` decision 1) | its function names, monospaced | "Gets data · feeds 3 Values" for a data function; "What Buttons do · actions.py" for button functions |
| Files | every other file the old page listed (its `listed`), less each part's own file, the compiled and design files, and the function files | its path, monospaced | Python: Code's words ("Helper · used by word_of_day", "not imported yet"); other files: "Data · 2 KB", "Picture · 40 KB", "File · 3 KB" |

</div>


The Shared tag sits on a Files row by Code's rule. "Shared · Used by every part" goes as a group: its data functions
are under Functions now and its other files under Files.

### What a tap on each kind does


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What a tap on each kind does, scrolls sideways" style="--tw:776px" markdown="1">

| Row | Opens | When that can't be |
|---|---|---|
| Widget | the Builder on it, editing, on **Setup** (frame 07) | a Pro-locked copy: Setup works (its settings are the person's); Layers and Code say "Opens with Pro" and link to the Pro screen, as its files' rows do today |
| Page | the Builder on it, on **Setup** (frame 11); **Open Page** there shows it full screen, where its buttons work | — |
| Script | the Builder on it, on **Setup** (frame 12) | — |
| Function | the function screen (frame 13, [`builder-code-and-parts.md`](builder-code-and-parts.html) 05) over the Builder on the first widget that uses it (a Value bound to it, or a Button that runs it); its "Builder" button goes to that widget's Setup | no widget uses it: over the first widget; no widget at all: the Builder on the first part, Code, the file open; no part: the Builder on Code, the file as a Script. The function screen isn't built for this row: today every Function row opens the Builder on Code at its file (T-8092) |
| File, Python | the Builder on the first part that imports it, on **Code**, the file open | none imports it: the first part; no part: the Builder on Code, the file as a Script (T-8092) |
| File, not Python | nothing opens; a note says today's words, "This file isn't Python, so it doesn't open in the editor." | Share… from the <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> menu |
| Icon set | nothing yet (T-9276) | — |

</div>


### What moves off the project's page


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: What moves off the project&#x27;s page, scrolls sideways" style="--tw:640px" markdown="1">

| On the old page today | Goes to |
|---|---|
| Widgets as cards, Pages and Scripts as rows (`ProjectGroupsSections`) | the parts list's rows |
| Last runs, under the widget cards | each widget's Setup, **LAST RUNS** (frame 07); a row opens that widget's Activity as today |
| Shared: data functions, with Test | Functions; Test in the row's hold menu |
| Shared: other files | Files |
| Icon sets | Icon sets, unchanged |
| The Builder section: the banner with Undo and Close, Back to the Builder, the kept notes (`BuilderPageSection`) | the widget's Setup, as a note at the top of its panel, with the same buttons, while it applies; "Back to the Builder" also stays where Layers says "This widget is code." |
| The file list: Rename, Delete, Share (swipe and context menu), New File, Import | the row's hold menu (frame 05), and + (frame 03); a swipe on a Files row keeps Delete and Rename |
| The page's open-time work: every window saved (`ProjectScreenSaves.opening`), the Page stand-in move with "Your Page is ready", `drawMissingTrees`, and the Builder's fingerprint check (`builder.settle()`) | the parts list's open, in the same order |
| Landings: `ProjectLanding.projectPage` (the menu's Project Page, a locked copy, a project with nothing to open) | the parts list |
| A widget tap or Shortcuts link to a person's Page (T-7067), and a copy's settings link (`copyPageFocus`) | unchanged: the Page full screen, or the widget's Setup with that row shown |

</div>


`ProjectLanding.of` keeps its part-by-part rule for links from outside the list (a Home Screen widget's tap, Shortcuts,
the AI's "open it"). Only the card's own tap changes (decision 1).

## Part B. Setup, the Builder's third tab (T-10080)



**07 A widget's Setup.** The top line, the stage and the grabber are the editing screen's, unchanged. Setup's options fill the
panel where the Layers list sits, as Jeremy drew it. They scroll under the pinned stage, and the grabber folds the stage to its
strip as it does on Layers.



**08 Switching.** The view button's menu has the three tabs, the one on screen ticked. Switching never asks and never saves.
The draft, the stage's size and the panel's scroll on each tab are kept for as long as the Builder is open.



**09 Layers, one tap away.** The tool row gains Preview, Undo, Redo and Add in their places. Its height and the stage do
not move. Done's dot counts the Setup change made on frame 07 (decision 8).



**10 Back asks once, about both tabs.** The question is T-9428's, with the count split by tab so a Setup change is not a
surprise. With several parts changed it is today's "Leave the Builder?" with Save All, which now names the tabs too.

### What Setup holds

**A widget** (frame 07), top to bottom:

1. A note while one applies: the Builder's kept-from-outside note or its off banner, with its buttons (from the old
   page's Builder section).
2. **SETTINGS**: a copy's settings fields (`SettingsPage`, embedded as today), or a Builder design's own settings fields
   (T-7929). There is no group when the widget has none. Every single setting is a row of this one group, its name at
   the left and its choice at the right: two or three choices as segments, more as a menu, and as a menu too where the
   name and the segments don't fit on one line. A list (Habits' habits) has a group of its own after it, with Reorder in
   its heading. A symbol setting shows the symbol and a colour setting a dot of the colour; an option its author gave no
   words is only that picture, and VoiceOver says its name ("light green"). An empty text setting says **Type here**.
   *(Changed 2026-12-25, Maren's look at the built tab.)*
3. **WHEN TAPPED** and **BUTTONS**: today's `WidgetActionSections`, unchanged.
4. **LAST RUNS**: from the old page (`ProjectLastRunsRow`), each run opening Activity.

The size is not a Setup row: the sizes are the stage's pages on every tab. The BUILDER section is gone (T-10082).



*(Changed 2026-12-25, Maren's look: the words under the Page are "Scrolls if it's long", not the frame's "Page · scrolls ·
no sizes".)*

**A Page** (frame 11): **PAGE** with its **Title** (typed in place; it joins the draft; with none, its short name in grey
and, under the group, "Without a title, lists show “page”.") and **Open Page**, which shows it
full screen where its buttons work. That is what a tap on its row did before. **OPENED BY** lists each widget whose When
tapped opens this Page, read from the same tap settings. It is words only, with a line saying where to change it. A copy's Page with
settings fields shows them first, as a widget's do. Layers on a Page stays greyed until T-4478, with its reason.



**A script** (frame 12): Run, its last run and its console stay where the stage sits, as they do today. The "what
starts it" lines that sat under the console move into Setup as **WHAT STARTS IT**: the Run line ("Runs when you tap
Run", today's words), then one row per Shortcuts action on its file, the same facts those lines list
today. **SCRIPT · File** opens Code on
it. Its view button lists Setup and Code only.



**A function** (frame 13) has no Setup of its own. A Functions row opens this screen on the file's first function, as
Code's Functions rows do (`openFromList`); a file of several functions lists them all in the row's name. The screen already holds what a function's
setup would be: its sample inputs (**RUN WITH**), where its taps run ([`function-place.md`](function-place.html)) and Run.

### What moves from today's Builder screens


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: What moves from today&#x27;s Builder screens, scrolls sideways" style="--tw:640px" markdown="1">

| Today | Now |
|---|---|
| Setup as a mode, with the pencil (`builder.edit`) to start editing (`BuilderMode.setup`, T-7446) | Setup is a tab of editing; the pencil goes |
| "Saved: n changes kept" on Setup after Save | goes: Done closes the Builder, and the parts list shows the saved drawing |
| Setup's settings written at once | still written at once; a snapshot at open puts them back on Throw Away (decision 8) |
| The BUILDER section with Turn the Builder off (T-8260, frame 02 of code-and-parts) | the Read Only pop-up (T-10082) |
| The view button: Layers, Code | Setup, Layers, Code (decision 6) |
| Done: save, back to Setup | save every changed part, back to where the Builder was opened from (decision 9) |
| A script's "what starts it" under its console | its Setup tab |

</div>


### Empty and edge states

- **A widget with no settings, no tap and no Buttons** still shows WHEN TAPPED with its default in today's words ("Opens
  its code", or "Opens its Page" for a copy) and BUTTONS, so Setup is never blank.
- **A widget never run** has no LAST RUNS group.
- **A script with no Shortcuts action** shows only its Run line, with the line about the Shortcuts app.
- **A Page no widget opens** has no OPENED BY group.
- **A widget written in code** (no Builder) opens on Setup like any other. Layers is greyed ("This widget is code."), as
  today.
- **During a test (T-10081)** every Setup row is read-only and the tabs still switch.

## Accessibility

- **VoiceOver, the list.** Each row is one element, read as its name, its kind and its line, for example "Word of the day, widget, Small and
  Medium" or "words.py, file, Helper, used by word_of_day, Shared". The hint is "Opens its Setup", "Opens the function"
  or "Opens it in Code", by kind. The hold menu's actions are also the row's custom actions. The group heads are
  headers, so the rotor moves by group. The drawing is hidden from VoiceOver, because the words say it.
- **VoiceOver, the Builder.** The view button reads "View, Showing Setup". Each menu item reads its tab, the one on
  screen with "selected". On the iPad the segments are one segmented control. Done reads "Done, 2 unsaved changes",
  counting Setup's. The hidden tools are not in the element order on Setup, so nothing dimmed is read.
- **Dynamic Type, the list** (frame 14, drawn at AX2; the same rules hold up to AX5). The title moves under the bar as a large title. Names and lines wrap and are
  never cut. The drawing keeps 48 pt at the row's top, and the section heads grow with the text.
- **Dynamic Type, Setup** (frame 15, drawn at AX2). At the accessibility sizes Setup opens with the stage folded to its strip (the
  fold Layers already has, [`builder-layout-2.md`](builder-layout-2.html) frame 16), so the options get the room; a tap on the strip opens it
  again. Each row puts its value under its label, the switch under both. The tool row scrolls sideways
  rather than wrapping, as it does today.
- **Contrast.** Every pair in the frames reaches 4.5:1 (the check above). Red marks only Delete Project, Delete File and
  Throw Away Changes.





## iPad



**16 The list.** Rows go two to a line from 900 pt of width, the Projects page's rule for Compact rows (`ProjectBrowser`
decision 5). Each group's head spans both columns, and a group starts on a new line.



**17 Setup.** Setup sits beside the 640 pt stage, where Layers sits (T-8255). Code keeps its 380 pt stage
([`builder-code-and-parts.md`](builder-code-and-parts.html) frame 18). The view is three segments in the top line, so a switch is one tap. The picker
stays centred, and the hold menus open as popovers.

## For the build

- **T-10079.** `ProjectBrowser`'s card tap lands on a new `ProjectLanding.parts`. The parts list is a new view in place
  of `ProjectFilesView`, built from `ProjectGroups`, which gains Functions and Files by `BuilderProjectFiles`'
  grouping, read off the main actor as that list is. Identifiers: `parts.list`, `parts.group.<widget|page|script|icons|functions|files>`,
  `parts.<kind>.<output or path>`, `parts.add`, `parts.more`. The UI test the card names opens a project, finds its widget,
  Page and script rows, taps the widget and finds `builder.setup`.
- **T-10080.** `BuilderEditView` gains `.setup` (first). `BuilderMode` and the pencil go, and `BuilderSetupTab`'s content
  moves into the panel under the stage. `BuilderDraft` takes a snapshot of Setup's values at open (the Page's keys in `premade.json`, the output's `tap` and `buttons`) and puts it back on Throw Away (decision 8). The tool row hides
  `builder.preview`, `builder.undo`, `builder.redo` and `builder.add` on Setup. Identifiers: `builder.view.setup`,
  `builder.view.layers`, `builder.view.code` (menu items and iPad segments), and `builder.setup` (the panel). The UI test
  switches Setup, Layers and Code, flips "Show the definition" on Setup, sees Done's dot, and finds the change kept
  after Done.
- **Both lines** update `documents/app/projects-page.md` and `documents/app/builder.md` with screenshots from the build,
  light and dark.

## What this changes in earlier frames and pages

- [`builder-layout-2.md`](builder-layout-2.html) frames 01 to 03 (Setup as a mode, the pencil, Save and Discard): replaced by Setup as a tab.
- [`builder-code-and-parts.md`](builder-code-and-parts.html) frames 02 and 03 (the BUILDER section and its alert on Setup): the alert moves to the Read
  Only pop-up (T-10082), and the section goes.
- [`projects-page-2.md`](projects-page-2.html) frame 23 (where a card's tap lands): the card opens the parts list.
- `documents/app/project-setup.md` and the project page of T-6819 (`ProjectGroupsSections`): replaced by the parts list.

## Open for the Investors

One question for #503, in five parts. Each has the choice this plan makes, and "approve" takes all five as written.

- **A. The card's tap.** The whole card opens the parts list, and its small drawings no longer open their part directly
  (decision 1). The other choice keeps a tap on a drawing going straight to that part, as now, at the cost of two kinds of tap on
  one card.
- **B. The groups.** Widgets, Pages, Scripts, Icon sets, Functions, Files (decisions 3 and 4). Shared helpers and data
  files are under **Files** with a Shared tag, not shown as scripts, because they do not run by themselves. The other
  choice puts them all under Functions, which is fewer groups but names a data file a function.
- **C. Switching tabs on the iPhone.** A menu from the view button: two taps, no room taken. On the iPad it is three
  segments (decision 6). The other choice is a three-segment bar under the stage on the iPhone too: one tap, about 44 pt
  less for the panel.
- **D. Setup changes join the draft, and Done closes the Builder.** A Setup change is still written at once (the Home
  Screen widget can show it before Done, as today), but it counts on Done's dot and Back's **Throw Away Changes** puts it
  back from a snapshot taken at open (decision 8). Done saves and returns to where the Builder was opened from (decisions 8 and 9). The other choices: keep Setup
  changes outside the draft, as today, so Throw Away would not undo them; or hold Setup's writes until Done, so the Home
  Screen widget changes only then, which is the larger build.
- **E. The tool row on Setup.** Preview, Undo, Redo and Add are hidden on Setup, and Displays and Light or Dark stay,
  as Jeremy's mockup has it (his Theme button went on 2026-12-24, decision 10). Undo stays the canvas's (decisions 10 and 11). The other choices are to dim the four
  rather than hide them, or to keep Undo and Redo on Setup with one history across Setup and Layers, which is the larger build.

## Not covered

- Removing a part (a widget, Page or script) from a project. The old page could not do it either. It needs its own
  plan for what happens to the files the part shares.
- The Test button's look and place (T-10081), the Read Only pop-up (T-10082), and the layer panel's changes (T-10084 to
  T-10086). This plan only says how Setup behaves with them.
- An icon set's own screen (T-9276) and Pages' blocks (T-4478).

## Not shown yet

Written 2026-12-25, for the changes of that day from Maren's look. They compile, and nothing more is known: no test on a
Simulator and no picture has shown them. Take a line out once a run or a picture has.

- The alert of decision 9: that Save and Keep Editing are in the text's colour and only Throw Away Changes is red, and
  that its buttons keep their identifiers.
- The menus of symbols and colours: that they show the pictures, and that VoiceOver says each one's name.
- The settings as one list, a setting's name and its segments on one line, and the menu in their place at large text.
- The thin line round a white widget in light, the grey words of an empty field, and the lock's small badge.
- Maren's small points (her look, 8 to 20): the word beside Test on Setup, the word beside a short title, the line in a
  script's empty console, the Page's outline and its light and dark button, the outlines round the sparkles and Done, the
  darker headings, and the list that runs to the screen's foot.
- All of it on the iPhone SE, on an iPad and at the largest text size.
{% endraw %}

</div>
