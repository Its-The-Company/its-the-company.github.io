---
layout: "default"
title: "Builder catalogue: every Builder menu, button and option, and how far each has got"
section: "documents"
description: "Every menu, button and option of the Builder and of the project screens around it, what each holds, the ways of building it that were considered, its status and the board lines behind it."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/write-ups/' | relative_url }}">← Write-ups</a><a href="{{ '/documents/builder-catalogue.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Catalogue</span><span>Day 50 · Thu Dec 10</span><span><code>documents/builder-catalogue.md</code></span></div><h1>Builder catalogue: every Builder menu, button and option, and how far each has got</h1><div class="byline"><span>By Idris, Senior iOS engineer</span></div><p class="lead">Every menu, button and option of the Builder and of the project screens around it, what each holds, the ways of building it that were considered, its status and the board lines behind it.</p><p class="meta doc-src">Sources: <code>pywidget/docs/research/L17-builder.md</code> · <code>ops/plans/feature-catalogues.md</code> · <code>pywidget/docs/decisions/ADR-008-builder.md</code> · <code>ops/plans/T-6711-builder-with-code.md</code> · <code>documents/app/builder.md</code> · <code>documents/app/builder-canvas.md</code> · <code>documents/app/builder-files.md</code> · <code>documents/app/builder-compiler.md</code> · <code>documents/app/builder-blocks.md</code> · <code>documents/app/ai-edit.md</code> · <code>documents/app/new-project.md</code> · <code>documents/app/project-screen.md</code> · <code>documents/app/project-import.md</code> · <code>documents/app/pages.md</code></p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
The second feature catalogue (Jeremy's request of 11-30, step 4 of ops/plans/feature-catalogues.md; the first is
Widget functions). One page that lists every menu, button and option of the Builder, and of
the project screens a person meets on the way to it, so nobody has to re-read the L17 research note, ADR-008 and the
lines of three features (Foundations T-4476, the Builder T-4477, Pages T-4478) to find where a control stands, and so
a claim can be checked against one place.

Written 12-10 at 9:40 AM ET by Idris (T-6454), from the L17 research note, ADR-008 (accepted 12-01, with its
amendments to 12-08), the app's own documents pages named in each entry, the board lines named in each entry and their
commits on main. The lock and "Edit by hand" entries follow ADR-008 section 22.2, the Investors' <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> of 12-01
(#325 c7330984689): there is no lock and no button; a first-edit warning takes their place. Nothing here goes past
its evidence; where a step's proof is not in the sources, the entry stays at **being built** and says why.

## Status key

Each entry has exactly one of these five words, the plan's own.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Status key, scrolls sideways" style="--tw:498px" markdown="1">

| Status | What it means here, and what it rests on |
|---|---|
| **idea** | Decided, drawn or asked for, with an open board line or an ADR step, but no code for it on main yet. |
| **being built** | Code for it is on main, or its open line has commits on main, but no UI test on the iPhone Simulator and no dated "seen" passage in the sources shows it working yet. A ticked line whose proof is only unit tests stays here. |
| **works in the Simulator** | On main, and either a named UI test passed on the iPhone Simulator or a dated passage says it was seen there. |
| **seen on a phone** | An Investor has used it on an iPhone, from a TestFlight build. |
| **ruled out** | Considered and not to be built: replaced by an Investors' ruling, withdrawn, or found worse than another way. |

</div>


No entry is at **seen on a phone** today, and that is not an oversight: the Builder's first phone proof (the compiler
running in the app's own Python on an Investor's iPhone, phone proof 1 of ADR-008 section 6) is the open line
**T-6669**, and the Investors decided on 12-01 (#414) that a passing Simulator test is enough proof for accessibility
until close to release. Every Builder status below therefore stops at the Simulator.

## At a glance


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: At a glance, scrolls sideways" style="--tw:718px" markdown="1">

| Where | Entry | Status |
|---|---|---|
| Making a project | The + button and the new-project sheet | works in the Simulator |
| | A new widget starts with the Builder's frame | works in the Simulator |
| | A new Page starts with the Builder's frame | idea |
| | Asking "blocks or code" when a project is made | ruled out |
| | Import Project and Make It Mine | being built |
| The project page | Widgets, Pages, Scripts and Shared | works in the Simulator |
| | Controls and Live Activities groups | idea |
| | A one-part project opening straight on its part | ruled out |
| | The Builder's banner, Undo and Back to the Builder | works in the Simulator |
| | Show the Builder's files | ruled out |
| | Gallery: Get and View, premades as blocks | being built |
| Setup | A widget card opens the Builder on Setup | works in the Simulator |
| | What it shows (the widget's settings rows) | works in the Simulator |
| | When tapped and Buttons | works in the Simulator |
| | Setup and Edit tabs | ruled out |
| | Edit Widget on the Home Screen | ruled out |
| | Edit with AI | works in the Simulator |
| Editing, top and tool row | Edit, Save and Discard | works in the Simulator |
| | The size control, Preview, Undo and Redo | works in the Simulator |
| | Every widget size on the canvas | being built |
| | The Theme button | works in the Simulator |
| | Light or dark on the stage | works in the Simulator |
| | Add, a short list and More | works in the Simulator |
| The canvas | Pieces on the live widget: choose, drag, snap, corners | works in the Simulator |
| | Size, place, resize handles, Keep proportions, zoom | works in the Simulator |
| | A free canvas of loose blocks | ruled out |
| | Several displays on the canvas | being built |
| | Animation on the canvas | being built |
| Layers and Code | The fold handle and the Layers or Code picker | works in the Simulator |
| | A layer's row and the Move menu | works in the Simulator |
| | A row opened in place: its everyday settings | works in the Simulator |
| | Advanced options | works in the Simulator |
| | A layer's data files | works in the Simulator |
| | A Value's data menu and Connect a data file | works in the Simulator |
| | Ready-made data and built-in components | being built |
| | Ready-made weather | idea |
| | A Button that runs your function | works in the Simulator |
| | Button actions that need no code | idea |
| | A Value from what your functions saved | works in the Simulator |
| | Shape | being built |
| | Board, and Chess layers | works in the Simulator |
| | List and chart blocks | being built |
| | Smaller layer settings still to come | idea |
| | Spoken labels and text fitting in Builder widgets | idea |
| Code and the Builder's files | The Code view inside the Builder | works in the Simulator |
| | The lock (now: the Builder's mark and the first-edit warning) | works in the Simulator |
| | "Edit by hand" (now: the first edit's warning) | works in the Simulator |
| | A design file edited as code, and Add it back | works in the Simulator |
| | A widget that is code, drawn read-only | works in the Simulator |
| | Round trip: code read back into blocks | ruled out |
| Behind every button | The editor's engine | works in the Simulator |
| | Blockly in a web view | ruled out |
| | The compiler: Python built from `ast` nodes, in the app | works in the Simulator |
| | A compiler in Swift or on a server, or from text templates | ruled out |
| | The component library and Save as component | idea |
| | A hand-written view as a block | idea |
| | Sharing by file, with app-made pictures | being built |
| | Pictures or video the sender made, as a shared file's preview | ruled out |
| | The iPad's two columns | being built |
| Pages | A project's own Page, opened full screen | works in the Simulator |
| | Editing Pages in the Builder | idea |
| | The premades' settings screens as Pages | ruled out |

</div>


62 entries: **works in the Simulator** 32, **being built** 10, **idea** 9, **ruled out** 11, **seen on a phone** 0.

## Making a project

### The + button and the new-project sheet

- **What it holds:** the **+** in the Projects page's top bar (and **New Project** on an empty Projects page) opens a
  sheet with an optional **Name**, three product rows to pick (**Widget**, **Page**, **Script**, as many as wanted),
  **Create**, and under it **From scratch** and **From the Gallery**. Import Project and Examples sit in the **More**
  menu beside the +.
- **Solutions considered:** three big start buttons at the top of Projects (From the Gallery, With blocks, With
  Python), replaced on 11-28 by the list first and a smaller + that makes a project by what it should make (#325,
  T-6069).
- **Status:** **works in the Simulator.** ProjectSetupUITests makes its new widget through this sheet in every walk
  (documents/app/builder.md, "Opening the Builder").
- **Evidence:** documents/app/new-project.md; pywidget/ios/App/Builder/NewProjectSheet.swift.
- **Board lines:** T-6069 (done), T-4477.

### A new widget starts with the Builder's frame

- **What it holds:** a Widget picked in the sheet gets the **base design**: the project's name as a Text and the
  refresh button in the top-right corner, compiled on the phone into `widget.py`, with the design file
  (`blocks/widget.blocks.json`) and the Builder's entry and fingerprints in `pywidget.json`. If the code can't be made,
  no project is made.
- **Solutions considered:** a short starting file the app wrote in Swift (the first version, retired by the compiler
  step); the base design compiled by the Builder's own compiler (chosen, ADR-008 section 22.1); opening the new widget
  in the code editor until the canvas existed (the stand-in, `BuilderLanding`), now replaced by opening the Builder
  (T-7462, T-7838: a new widget opens on Layers).
- **Status:** **works in the Simulator.** The compiled base design draws the same tree at both sizes as the old file
  (a test compares them); ProjectSetupUITests' walks open a new widget's card straight onto the canvas.
- **Evidence:** documents/app/builder-compiler.md, "Every new widget starts from a design"; documents/app/builder.md.
- **Board lines:** T-6669 (the compiler and the base design), T-5817 (done, the refresh button in its corner), T-6714
  (every new Widget project with the frame), T-7462, T-7838.

### A new Page starts with the Builder's frame

- **What it holds:** the same as the widget's frame for a Page: an empty design and its compiled Page.
- **Solutions considered:** only this one (ADR-008 section 22.1); it needs the Builder to edit Pages first.
- **Status:** **idea.** T-6715 has no commits yet.
- **Evidence:** ADR-008 section 22.1; ops/plans/T-6711-builder-with-code.md.
- **Board lines:** T-6715, T-4478.

### Asking "blocks or code" when a project is made

- **What it held:** a choice in the new-project sheet between starting with blocks and starting with code.
- **Solutions considered:** the choice (the plan before 12-01); no choice, the Builder's frame for every Widget and
  Page, and no Builder at all for a project made From scratch or with only a Script (chosen).
- **Status:** **ruled out** by the Investors' ruling of 12-01 (#325 c7330984689; ADR-008 section 22.1): "the choice
  between blocks and code goes".
- **Evidence:** ADR-008 section 22.1; documents/app/builder.md, "The Builder and the code editor, on one project".
- **Board lines:** T-6711 (done), T-6714.

### Import Project and Make It Mine

- **What it holds:** **Import Project** in the More menu opens a project someone sent as a file. It is shown, never
  run, with every file listed and what it says it touches, until the person taps **Make It Mine**, which says first
  that it will then run as their own code. For a Builder project, Make It Mine compiles each design again and compares
  it with the code that came with it (ADR-008 section 9). A file of blocks only may draw its preview before then,
  labelled as the sender's sample, with its buttons inert and no network.
- **Solutions considered:** running outside code inside a fence (ruled out in ADR-012 section 7, since the fence
  could be climbed); shown and never run until Make It Mine (chosen, #368 A); for a blocks-only file, its live preview
  (Q1 A, chosen 12-01) or its Layers list only (Q1 B).
- **Status:** **being built.** The shown-never-run import and Make It Mine are built and unit-tested on the Simulator
  (OutsideProjectTests, ProjectOriginTests); the sealed preview of a blocks-only design is built and tested in the
  compiler step (a planted `pywidget_ui.py` is refused and never imported). No UI test of the whole flow is named in
  the sources, and the Builder's syntax-tree compare at Make It Mine belongs to the sharing step, which has no line
  yet.
- **Evidence:** documents/app/project-import.md; documents/app/builder-compiler.md, "A design someone else shared".
- **Board lines:** T-4476, T-6669.

## The project page

### Widgets, Pages, Scripts and Shared

- **What it holds:** a project opens on one page: **Widgets** as cards two to a row, each drawn at its own size;
  **Pages** and **Scripts** as rows; **Shared** under "Used by every part" (data functions, helpers, other files). An
  empty group shows no heading.
- **Solutions considered:** a pager of parts in one row (T-6331, the first version); a separate widget screen with
  display, Settings and Files (T-6821, built and since retired: Setup now lives in the Builder); the grouped page
  (chosen, ADR-008 section 23).
- **Status:** **works in the Simulator.** Seen on the iPhone 17e Simulator, light and dark, with the Tide project
  (ProjectSetupUITests, testATwoWidgetProjectOpensOnWidgetsThenShared).
- **Evidence:** documents/app/project-screen.md (the T-6819 note).
- **Board lines:** T-6818 (done), T-6819 (done), T-6821 (done), T-6331 (done), T-6808, T-6831.

### Controls and Live Activities groups

- **What it holds:** two more groups after Widgets (Controls, then Live Activities), each part a row that opens the
  Builder on Setup as a widget does, so adding them later is a new kind in one list, not a redesign.
- **Solutions considered:** a place for them beside Widgets (chosen, ADR-008 section 25); nothing until they are
  built. A Live Activity updated while the app is closed needs a server, which waits on the Investors.
- **Status:** **idea.** The place is drawn and decided (T-7331); the parts themselves are P3 lines.
- **Evidence:** ADR-008 section 25; documents/app/project-screen.md, "Live Activities and Controls".
- **Board lines:** T-7331 (done), T-7148, T-7149.

### A one-part project opening straight on its part

- **What it held:** a project with one widget, Page or Script skipping the project page and opening on that part.
- **Solutions considered:** the skip (ADR-008 section 23.4, 12-02); every project opening on its project page, a single
  part shown as one card (chosen).
- **Status:** **ruled out.** Withdrawn by Evan's rule of 12-02 (#325 c7360113379); the line was not built.
- **Evidence:** ADR-008 section 23.4.
- **Board lines:** T-6820.

### The Builder's banner, Undo and Back to the Builder

- **What it holds:** when a code edit turns the Builder off for a project, the project page shows a banner saying why,
  with **Undo**; it stays until closed (no time-out, so nobody using VoiceOver or Switch Control is rushed). After it
  is closed, **Back to the Builder** does the same later. Both put every Builder file back as the Builder last wrote
  it, from the app's own copy of the design, and first say how many lines of hand changes will be lost.
- **Solutions considered:** where the copy lives: in the project, or in the app's own storage (chosen, ADR-008 section
  15: a copy in the project could change with it and would travel in every shared file).
- **Status:** **works in the Simulator.** BuilderFilesUITests, light and dark, on the iPhone 17e Simulator (12-05 and
  12-06): the banner with Undo, Undo asking "1 line in widget.py will be lost.", and the Builder back on.
- **Evidence:** documents/app/builder-files.md, "Seen on the Simulator" (shots 5, 5b, 6).
- **Board lines:** T-6694 (done), T-6740 (done).

### Show the Builder's files

- **What it held:** a switch per project that showed or hid the design file and the compiled view in the file list
  (c7149027427 asked for the files to be shown or hidden).
- **Solutions considered:** the switch (ADR-008 section 9, built in T-6694); a list that never shows the Builder's
  files, with Code showing them, locked (chosen, pywidget/docs/design/setup-tab.md decision 3).
- **Status:** **ruled out.** Taken out with the old file list when the project's parts list replaced it.
- **Evidence:** documents/app/builder-files.md, "Not in the parts list".
- **Board lines:** T-6694 (done), T-6740 (done), T-10079.

### Gallery: Get and View, premades as blocks

- **What it holds:** a Gallery item offers **Get** (the person's own copy, with the Builder on) and **View** (its files
  and its Builder view, read only, from which a part can be saved as a component). Each free premade is to be rewritten
  as a design file, with its fetching code as a built-in component.
- **Solutions considered:** premades kept as Python only; premades as blocks where the catalog can draw them, each
  checked by an equality test against today's tree, and the rest listed with the reason (chosen, ADR-008 section 7a).
- **Status:** **being built.** Chess is the first premade with a Builder design (its "Chess layers" widget, below);
  opening every premade on Layers (T-7839) and checking the launcher premades (T-8034) are open with commits.
- **Evidence:** ADR-008 section 7a; documents/app/builder-canvas.md, "What was seen" (Chess).
- **Board lines:** T-7839, T-8034, T-7914 (done), T-4476 (the Gallery's three choices).

## Setup: what a widget opens on

### A widget card opens the Builder on Setup

- **What it holds:** a tap on a widget's card in Projects opens the Builder on **Setup**: the widget at the top at its
  real size, its settings below, the pencil (**Edit**) at the top right, and **Edit with AI** at the bottom. The app's
  tab bar is hidden inside the Builder. A change on Setup is saved as it is made and the widget redrawn.
- **Solutions considered:** a separate widget screen reached from the project page (T-6821, retired); setup on the
  project page with "Open the Builder" and "See the widget" rows (removed); setup inside the Builder (chosen after the
  Investors' 12-03 ruling, #325 c7397144921).
- **Status:** **works in the Simulator.** ProjectSetupUITests' testEditSaveAndDiscardOnABuilderWidget, light and dark,
  12-07 at 11:12 AM ET.
- **Evidence:** documents/app/builder.md, "Opening the Builder"; documents/app/builder-edit-seen/.
- **Board lines:** T-7105, T-7446 (done), T-7002 (done, a Page link arriving while the Builder is open).

### What it shows (the widget's settings rows)

- **What it holds:** the settings a premade declares (Countdown's events, Habit tracker's habits, Sky's place), drawn
  as rows of Setup; later the ones a person's own project declares.
- **Solutions considered:** a separate settings Page per premade (T-4468's first form); one Settings section with the
  widget (ADR-008 section 23.2, chosen; the rows, saving and lock kept as they were).
- **Status:** **works in the Simulator.** ProjectSetupUITests.testGetFromGalleryThenSetUpInTheBuilderAndSeeTheChangeOnSetupAndEdit
  gets Countdown from the Gallery, finds its Events settings on Setup under the widget, adds an event and sees the
  widget change; the class passed 6 of 6 on the MacBook runner's Simulator (12-07).
- **Evidence:** documents/app/builder.md; pywidget/ios/UITests/ProjectSetupUITests.swift.
- **Board lines:** T-6822, T-4468, T-4704, T-7105.

### When tapped and Buttons

- **What it holds:** the **When tapped** row (what a tap on the widget does) and a **Buttons** row per named button,
  stored on the widget's output in `pywidget.json`.
- **Solutions considered:** rows in a separate "widget's settings" detail (the first place, T-4557); the same rows
  moved unchanged into Setup (chosen, ADR-008 section 23.2).
- **Status:** **works in the Simulator** for When tapped, which is on Setup in the seen walk of 12-07. No UI test or
  shot of a Buttons row on Setup is named in the sources, so that row's place on Setup is not claimed here.
- **Evidence:** documents/app/builder.md; ADR-011 section 9.
- **Board lines:** T-4557, T-6823, T-4552, T-4556.

### Setup and Edit tabs

- **What it held:** two tabs at the top of the Builder, Setup and Edit.
- **Solutions considered:** the tabs (T-7105's first form); a pencil that starts editing, with Save and Discard back
  to Setup (chosen, the Investors' 12-05 request, #325 c7450315202 item 2).
- **Status:** **ruled out.** Replaced by T-7446; the Builder has no tabs.
- **Evidence:** documents/app/builder.md, "Opening the Builder".
- **Board lines:** T-7446 (done), T-7454 (done).

### Edit Widget on the Home Screen

- **What it held:** iOS's Edit Widget card (long-press on a placed widget) showing the widget's Settings, When tapped
  and Buttons, kept in step both ways with the app.
- **Solutions considered:** the Settings rows in the card, with each value read fresh from the app (the spike's
  design). The Investors' 12-02 ruling (#325 c7355832862) allowed it only if the card and the app stay in step both
  ways.
- **Status:** **ruled out** for 1.0. The spike on the iPhone 17e Simulator (12-02) found the card shows a value as it
  was stored when chosen, and the app cannot rewrite it, so a change made in the app never shows in the card. The card
  keeps its one row, Choose a widget.
- **Evidence:** ADR-008 section 23.5, "Spike result"; documents/app/t6825-spike/.
- **Board lines:** T-6825 (done), T-6826, T-6827, T-6828, T-6829, T-6830 (dropped by that result).

### Edit with AI

- **What it holds:** a full-width **Edit with AI** button at the bottom, on Setup and while editing. It opens the
  project's one chat over the lower part of the Builder, under the widget; a drag up gives it the whole screen, the
  chevron minimizes it to a bar with Claude's last answer. Claude's changes are drawn on the widget as they land, and
  while editing they join the draft that Save keeps and Discard drops.
- **Solutions considered:** a separate chat screen; the chat over the Builder with the widget kept in view (chosen,
  Maren's frames 01, 11, 12 and 21 to 24).
- **Status:** **works in the Simulator.** Seen on the iPhone 17e Simulator on 12-08
  (testTheChatOpensOverTheBuilderAndMinimizes).
- **Evidence:** documents/app/ai-edit.md; documents/app/builder.md, "Opening the Builder".
- **Board lines:** T-7451 (done), T-7452 (done).

## Editing: the top bar and the tool row

### Edit, Save and Discard

- **What it holds:** the pencil starts editing on the same screen. The top bar then holds only **Discard**, the
  widget's name over "Editing", and **Save**. Save keeps the changes and shows "Saved: 3 changes kept"; Discard drops
  them, asking first when there are any ("Discard your changes? You made 3 changes since you tapped Edit.", with
  Discard Changes and Keep Editing), and puts the data connections back too. If the app quits while editing, the
  changes are kept as if saved.
- **Solutions considered:** tabs (ruled out above); Undo, Redo and Add in the top bar (moved to the tool row, T-7456).
- **Status:** **works in the Simulator.** ProjectSetupUITests on the iPhone 17e Simulator, 12-07 (11:12 AM and
  4:16 PM ET), and the whole class 6 of 6 on the MacBook runner.
- **Evidence:** documents/app/builder.md, "Opening the Builder"; documents/app/builder-edit-seen/.
- **Board lines:** T-7446 (done), T-7454 (done), T-7995.

### The size control, Preview, Undo and Redo

- **What it holds:** the tool row under the widget, pinned while the Layers list scrolls: the size control (**Small**,
  **Medium**; a menu at the accessibility text sizes), **Preview**, **Undo**, **Redo**, then Theme, light or dark, and
  Add (their own entries). Each is a 44-point symbol named for VoiceOver. Undo covers one editing session, from Edit to
  Save or Discard.
- **Solutions considered:** the buttons in the top bar (the first layout, which squeezed the widget's name); the row
  under the widget (chosen, frame 02 of pywidget/docs/design/builder-layout-2.md).
- **Status:** **works in the Simulator.** Seen on the iPhone 17e Simulator on 12-07 (BuilderLayerListUITests: the
  tool row stays in place with the list scrolled to its end); Undo ending with the session seen in ProjectSetupUITests
  the same day.
- **Evidence:** documents/app/builder-canvas.md, "The editing screen"; documents/app/builder-layers-seen/.
- **Board lines:** T-7456 (done), T-7449 (done), T-7454 (done).

### Every widget size on the canvas

- **What it holds:** the size control offering every size the widget supports, beyond Small and Medium, and a design
  naming the sizes it is compiled for.
- **Solutions considered:** one document drawing every size, with a piece hidden at a size by **Shows at** (ADR-008
  section 7, chosen); the compiler's half (several displays and all sizes in Python) is done.
- **Status:** **being built.** The compiler's half is on main (T-7935); the canvas's sizes are open lines.
- **Evidence:** documents/app/builder-canvas.md, "Several displays and every size: the compiler's half".
- **Board lines:** T-7410, T-7926, T-7912, T-7935 (done), T-7447 (the list showing only the chosen size's layers).

### The Theme button

- **What it holds:** a palette button in the tool row that opens the themes as a popover in place of an always-open
  panel; a widget whose theme values were changed shows **Custom**. Every theme has a light and a dark mode, and a look
  pair (Paper in light, Studio in dark). Colours and fonts are theme roles first, so changing the theme restyles a
  Builder widget without touching its design.
- **Solutions considered:** an always-open theme panel (replaced); the button (chosen, the Investors' 12-05 request);
  the theme editor is Pro (#410 C) and lives with the themes feature, not in the Builder.
- **Status:** **works in the Simulator.** BuilderThemeUITests green on the MacBook runner's iPhone 17e Simulator
  (12-06, and the light and dark tests on 12-09).
- **Evidence:** documents/app/builder-canvas.md, "The Theme button", "The look pair", "Every theme has a light and a
  dark mode".
- **Board lines:** T-7455 (done), T-7928 (done), T-7954 (done), T-7448, T-7108, T-7812.

### Light or dark on the stage

- **What it holds:** a toggle in the tool row that draws only the widget in light or dark, whatever the phone's own
  setting, and says so.
- **Solutions considered:** following the phone's setting only; the toggle (chosen, T-7472).
- **Status:** **works in the Simulator.** BuilderAppearanceUITests green on the MacBook runner (12-09).
- **Evidence:** documents/app/builder-canvas.md, "Light or dark on the stage".
- **Board lines:** T-7472 (done).

### Add, a short list and More

- **What it holds:** the tool row's **+** opens a popover: a line saying where the new layer goes ("after Value:
  definition", "in Row: Pronunciation"), a search field and two tabs. **Layers** shows Text, Value, Image, Shape, Symbol
  and Button, two across, then a **More** row. More holds Row, Column, Layers, List, Line and Space; then **Also**
  (Python, Refresh button, Map where the phone offers it, Pattern); then the **Components**. **Connect** holds the
  ready-made data. A tap adds, chooses the new layer and opens its row. With no data on the widget, a new Value draws
  "--" and its settings offer **Choose data** (T-12794).
- **Solutions considered:** L17's palette sheet; a flat menu (the first build); the grouped popover (frame 27); the
  short list with More (chosen 29 December, `pywidget/docs/design/builder-short-lists.md`).
  L17 also listed recipe blocks (Ring, Sparkline, Bars) through a public recipe module; ADR-008 section 5 keeps them out
  until such a module exists, and the chart block (below) is the line that took the need.
- **Status:** **works in the Simulator.** BuilderAddConnectUITests passed on the MacBook runner's Simulator (12-08),
  a layer added from each group; BuilderValueFormatUITests (T-7802) passed there on 12-11
  (J-20261211-0800-land-chk-a5ab71-3-295319): Add's Value, set to Number with a unit, drawn by the widget in Setup.
  Its screenshots were not looked at (the runner keeps only a failing test's). Both runs were of the grouped list.
  The short list and More (T-14719) passed on the iPhone 18 Pro Simulator on 12-31, in light and dark, with search
  (BuilderAddAndCodeBarPicturesUITests, J-20261231-0035-land-chk-a5ab71-2-10ca27); BuilderAddConnectUITests hasn't
  run on them yet.
- **Evidence:** documents/app/builder-canvas.md, "Add, a short list and More"; documents/app/builder-blocks.md, "A
  Value's data, format and unit"; ADR-008 section 5.
- **Board lines:** T-7800 (merged; its review Lows closed by T-7889), T-7802, T-7109, T-14719.

## The canvas

### Pieces on the live widget: choose, drag, snap, corners

- **What it holds:** the widget itself is the canvas, drawn by the Home Screen's own renderer at its real size. A tap
  chooses a piece and opens its row; a drag snaps it into a row, a column or a layer, with the container lit and a bar
  showing the place; corner pieces (the refresh button first) end in the nearest corner. Every move also has a name
  (below), so nothing needs a drag.
- **Solutions considered:** L17's structured list (E1), kept as the Layers list; snap to layout on the live widget
  (chosen, #300 A, Maren's variant 1); a free canvas (ruled out below).
- **Status:** **works in the Simulator.** BuilderCanvasUITests on the Mac mini's iPhone 17e Simulator, 12-06, shots
  looked at: the refresh button whole in each corner, a second Text snapped into a row.
- **Evidence:** documents/app/builder-canvas.md, "What was seen"; documents/app/t6741/ shots.
- **Board lines:** T-6741, T-5817 (done), T-6824, T-7268 (which piece is in front).

### Size, place, resize handles, Keep proportions, zoom

- **What it holds:** a piece's exact size in points, typed or resized by its corners, with a **Keep proportions** switch
  under its width and height; a piece on the widget's own layer, or a corner piece, rests where it is let go, on a
  one-point grid; two fingers zoom the preview.
- **Solutions considered:** snapping only (ADR-008 as accepted); free placement on the widget's own layer added by the
  Investors on 12-03 (#325 c7397144921), with snapping into rows and columns kept.
- **Status:** **works in the Simulator.** BuilderLayoutUITests passed on the MacBook runner (12-04), confirmed through
  the Layers list's spoken values; its screenshots were not looked at.
- **Evidence:** documents/app/builder-canvas.md, "Size, place and text style" and "Zoom, and Keep proportions".
- **Board lines:** T-7107, T-7458 (done), T-7450 (done), T-12881 (Keep proportions as a switch).

### A free canvas of loose blocks

- **What it held:** Scratch-style blocks placed anywhere on a pannable canvas (L17's E2).
- **Solutions considered:** E2, costed at 7 to 9 engineer-weeks beyond the core, cramped at 390 points and hard to make
  accessible; snap to layout on the live widget (chosen). Free placement came back only in its narrow form: pieces on
  the widget's own layer, on a one-point grid (the entry above).
- **Status:** **ruled out** (L17 section 3; ADR-008 section 15).
- **Evidence:** pywidget/docs/research/L17-builder.md, section 3.
- **Board lines:** T-0018 (L17), T-6641 (done, ADR-008).

### Several displays on the canvas

- **What it holds:** one widget with several displays (the multi-phase transit widget's morning, day, evening and
  night), shown as a strip of named displays; picking one draws it at every size, in light and dark, and its pieces are
  edited in place. What moves the widget from one display to the next is written into the design file.
- **Solutions considered:** only this (ADR-008 section 22.4, the 12-01 ruling).
- **Status:** **being built.** The design file and compiler halves have commits (T-6732, T-6733, T-7935 done); the
  canvas strip (T-6718) has commits and no UI test named yet.
- **Evidence:** ADR-008 section 22.4; documents/app/builder-canvas.md, "Several displays and every size".
- **Board lines:** T-6718, T-6732, T-6733, T-6736, T-6738, T-7935 (done), T-7930 (changing on time with no run).

### Animation on the canvas

- **What it holds:** the Pro **Animation** block (from Add's Components) with its frames, rate and loop; on the canvas
  it is to play at its own rate with a pause control, Reduce Motion showing its still frame.
- **Solutions considered:** the block's frames picked or taken from a video (T-5830); playing on the canvas (ADR-008
  section 22.5); starting a drawn animation on a tap (T-8025).
- **Status:** **being built.** The Animation block and its frames are open lines with commits on main; playing and
  editing on the canvas (T-6719) has none yet.
- **Evidence:** ADR-008 section 22.5; documents/widget-functions.md (the animation methods).
- **Board lines:** T-5829, T-5830, T-6719, T-8025.

## Layers and Code

### The fold handle and the Layers or Code picker

- **What it holds:** under the tool row, a fold handle and the **Layers \| Code** picker. Both views share the one pinned
  stage. A tap or drag on the handle folds the stage and tool row to one line (the widget small, its name and size,
  Undo and Redo), and the stage folds by itself while a keyboard is up on iPhone.
- **Solutions considered:** a separate code screen; the picker over one shared stage (chosen, frames 02, 18 and 20).
- **Status:** **works in the Simulator.** BuilderCodeViewUITests and BuilderLayerListUITests in the UI run of 12-07,
  13 of 13, and again on main the same day.
- **Evidence:** documents/app/builder-canvas.md, "The editing screen".
- **Board lines:** T-7468 (done), T-7469 (done), T-7449 (done), T-7806, T-8083.

### A layer's row and the Move menu

- **What it holds:** the Layers list: the widget's own layer first, then each block, each row with its type's symbol,
  its type in words and the person's name for it ("Text: Word of the day"), a detail line, and children indented under
  their container with a triangle to fold them. Its context menu and the open row hold the **Move** menu: Move earlier,
  Move later, Move into the next row, Move out of this column, Wrap in a new row, Move to a corner, Wider, Narrower,
  More space after, Edit style, Delete, and "Add here…". VoiceOver reads type, name and the same facts, with the moves
  as actions.
- **Solutions considered:** a plain list (replaced); rows that say what they are (chosen, frames 06 and 07); every move
  also by name (#300 A).
- **Status:** **works in the Simulator.** BuilderLayerListUITests (seen 12-07) and BuilderCanvasUITests' moves-by-name
  walk (12-06).
- **Evidence:** documents/app/builder-canvas.md, "The editing screen" and "Every move, by name".
- **Board lines:** T-7456 (done), T-7449 (done), T-6741, T-7809 (rename a layer).

### A row opened in place: its everyday settings

- **What it holds:** a tap opens a row as a ringed card, with the piece ringed on the widget: its **name**, the Move
  menu, and the type's everyday settings: a Text's **Words** with **+ Data** (each value a chip with Remove), a
  Value's data, format and unit, the text style (typeface default, rounded, serif or monospaced; bold, italic,
  alignment), a colour, a container's align and spacing, a Line's opacity. Typing is kept on Return or when the focus
  leaves, each as one Undo step. The open row's head sticks under the stage while it scrolls.
- **Solutions considered:** a style panel under the canvas (L17, ADR-008 section 8; replaced); settings opening inside
  the layer's own row (chosen, the Investors' 12-05 request, item 5); style as rows in a fixed order rather than
  stackable blocks (L17 Q3, chosen). A value chip inside the text field at the caret, as the frames draw it, is not
  possible in SwiftUI's text field, so the value is written as `{name}` in the words.
- **Status:** **works in the Simulator.** Seen on the iPhone 17e Simulator on 12-07: a Text's row open in place with
  Name, Words and + Data.
- **Evidence:** documents/app/builder-canvas.md, "The editing screen"; documents/app/builder-layers-seen/.
- **Board lines:** T-7457 (done), T-7107, T-7453, T-7810, T-7802 (a Value's Format and Unit, with a Shows line;
  BuilderValueUnitTests and BuilderValueFormatUITests green 12-11).

### Advanced options

- **What it holds:** closed until tapped, then open for the session: **Size** (W, H), **Place** (X, Y, Back to
  layout), **Shows at** (the sizes a piece appears at), and the **Look** (Background, Corners, Padding, Opacity).
- **Solutions considered:** every setting in view at once; the less used ones behind Advanced options (chosen, the
  Investors' 12-05 request).
- **Status:** **works in the Simulator.** Seen 12-07: Advanced opened and 117 typed in W redrew the Text 117 points
  wide (BuilderLayerListUITests.testARowOpensInPlaceWithAdvancedAndCloses).
- **Evidence:** documents/app/builder-canvas.md; documents/app/builder-layers-seen/advanced-width-117.png.
- **Board lines:** T-7457 (done), T-7107, T-7811, T-8030 (padding on one edge).

### A layer's data files

- **What it holds:** in a layer's open row, the files that give it data, each opening in the code editor.
- **Solutions considered:** finding them in the project's file list only; listing them on the layer (chosen, T-7106).
- **Status:** **works in the Simulator.** BuilderLayerDataUITests among 77 tests passed on the MacBook runner's iPhone
  17e Simulator (12-04).
- **Evidence:** documents/app/builder-canvas.md, "A layer's data files".
- **Board lines:** T-7106.

### A Value's data menu and Connect a data file

- **What it holds:** a Value's data menu lists the values in groups headed by their data file (the function at the
  right), each with its saved sample beside it, then **Connect another data file…**, which opens a sheet of three
  steps: the file (a project's data file not yet connected, or a new one by name with **Make Data File**); its
  function, `read()` chosen by default, with **Run Test**, which writes nothing; and its values, each named or left
  out. **Connect n Values** writes the sample, the project file's source and the binds in one step, and the Value
  shows the first used value at once with no network; a function that raises is refused and nothing is written.
- **Solutions considered:** ADR-008 section 10's "Use this file as a block" on a `.py` file; one connect sheet from the
  Value that connected at once (T-7800, frame 28, the least that did the job); Maren's three steps (frames 33 to 39,
  chosen and built by T-7801). Every data function also has a **Test** button and a saved sample (T-6081).
- **Status:** **works in the Simulator.** BuilderAddConnectUITests passed (12-08); T-7801's three steps on 12-11:
  BuilderConnectStepsUITests (broken.py refused, read() chosen first, streak left out, Connect 3 Values, the Value
  showing learned 12 under progress.py's heading), BuilderAddConnectUITests and BuilderAddConnectTests, 17 tests green
  (J-20261211-1616-land-chk-a5ab71-3-5909aa). The 2-second Connected note is not seen by a UI test yet.
- **Evidence:** documents/app/builder-blocks.md, "A data file as a block: Connect a data file";
  documents/app/builder-canvas.md, "Connect a data file"; ADR-008 section 10.
- **Board lines:** T-7800, T-7801, T-6081.

### Ready-made data and built-in components

- **What it holds:** in Add, **Ready-made data** (Last updated: when the widget last ran; Dice: one six-sided die) and
  **Components** (the die: a Value bound to the roll and a Roll button). Picking one writes a plain data function the
  person may open, its sample, and the bindings, in one write.
- **Solutions considered:** a component as a folder with `component.json` (ADR-008 section 11, kept for Mine and
  sharing); built-in components expanding into ordinary blocks (chosen for now, ADR-008 section 24.2).
- **Status:** **being built.** On main with unit tests; its open line (T-7109) holds the rest, and no passing UI test
  of the whole add is named in the sources.
- **Evidence:** ADR-008 section 24; documents/app/builder-blocks.md, "Ready-made layers, data and components".
- **Board lines:** T-7109.

### Ready-made weather

- **What it holds:** weather data and a weather-icon component in Add.
- **Solutions considered:** a data function fetching from the weather service directly (held: it could not follow the
  service's terms on caching and request limits with what a data function has today); one runtime helper holding the
  premade's rules, asking only in the app (ADR-008 section 24.3, chosen for its own slice).
- **Status:** **idea.** Held until the helper exists; no Builder data function asks the weather service, and no test
  fetches from it.
- **Evidence:** ADR-008 section 24.3.
- **Board lines:** T-7109 (slice D), T-8032, T-8033.

### A Button that runs your function

- **What it holds:** a Button's action can be a function of the person's own project ("Runs next_word() in
  words.py"), picked in its open row; where the function runs (in the widget or in the app) is shown and can be chosen.
- **Solutions considered:** refresh only (the first Button); an ADR-011 action; a function of the project (chosen, the
  Investors' 12-06 request).
- **Status:** **works in the Simulator.** BuilderButtonFunctionUITests passed on the MacBook runner's iPhone 17e
  Simulator (12-08). The tap on a placed widget on the Home Screen is the line's remaining seen check.
- **Evidence:** documents/app/builder-canvas.md, "A Button that runs your function"; documents/app/builder-compiler.md.
- **Board lines:** T-7471, T-7985, T-7989, T-7890, T-7891, T-6856, T-7799, T-8082, T-8089.

### Button actions that need no code

- **What it holds:** ready-made button actions a person picks without writing a function, set by tapping the button on
  the canvas; a Button wrapping a group of layers; a link from any layer.
- **Solutions considered:** only these lines' designs; none started.
- **Status:** **idea.**
- **Evidence:** the board lines.
- **Board lines:** T-6857, T-6858, T-8026, T-8027.

### A Value from what your functions saved

- **What it holds:** a Value showing what the widget's own functions saved between runs (its state), as a data
  function reads it.
- **Solutions considered:** only this (T-7932, with T-7911 handing the state to a bound data function).
- **Status:** **works in the Simulator.** BuilderSavedStateUITests passed (12-10).
- **Evidence:** documents/app/builder-canvas.md, "A Value from what your functions saved".
- **Board lines:** T-7932 (done), T-7911.

### Shape

- **What it holds:** a drawn path from its settings or from data (the sun's arc, a die's pips, a checker piece).
- **Solutions considered:** a special block per premade (ruled out by ADR-008 section 7a's growth rule); one Shape block
  (chosen, after the premades' analyses found 10 of 19 needed one).
- **Status:** **being built.** Built and unit-tested on the Simulator (BuilderShapeBlockTests, 12-09); its line is
  done, but its drawings have not been looked at yet, so it stays here.
- **Evidence:** documents/app/builder-canvas.md, "A Shape".
- **Board lines:** T-7933 (done).

### Board, and Chess layers

- **What it holds:** a Board block whose cells run a function of the project; the Chess premade's "Chess layers" widget
  plays through it.
- **Solutions considered:** Chess kept as Python only; Chess as layers with a Board block (chosen).
- **Status:** **works in the Simulator.** ChessLayersPlayUITests and ChessDesignUITests passed (12-10).
- **Evidence:** documents/app/builder-canvas.md, "A Board".
- **Board lines:** T-7914 (done), T-7907.

### List and chart blocks

- **What it holds:** a list block with one row per item; a chart block for bars, lines and rings.
- **Solutions considered:** L17's recipe calls (Ring, Sparkline, Bars) through a public recipe module (L17 Q4, not
  offered without one); a repeat of a piece per list item (T-6734); blocks of their own (chosen in these lines).
- **Status:** **being built.** Both lines have commits on main.
- **Evidence:** the board lines; L17 section 2 and Q4.
- **Board lines:** T-7931, T-7934, T-6734.

### Smaller layer settings still to come

- **What it holds:** a layer's colour from data, an outline, turning by an angle from data, a time in another place's
  time zone, a value inside a gauge, its own VoiceOver words per layer, settings read by a design and looks bound to
  data.
- **Solutions considered:** each line's own; none started. They come from the gaps Chess's design found, the
  premades' analyses and an Investors' request (#325 c7401494266).
- **Status:** **idea.**
- **Evidence:** the board lines.
- **Board lines:** T-7908, T-7910, T-8028, T-8029, T-8031, T-7909, T-7929.

### Spoken labels and text fitting in Builder widgets

- **What it holds:** Symbol, Image and Gauge blocks with a spoken label setting, written by the compiler; text that
  fits its place; the Builder's screens at the largest text sizes and an Accessibility Inspector audit.
- **Solutions considered:** only this (ADR-008 section 13, step 11).
- **Status:** **idea.** The moves by name are built (above); the labels and audit have no commits yet.
- **Evidence:** ADR-008 section 13.
- **Board lines:** T-7927, T-7909, T-4477.

## Code and the Builder's files

### The Code view inside the Builder

- **What it holds:** **Code** in the picker: a file bar, the editor and the console in the list's place, under the
  same stage. Choosing a block lights its lines, and an error from a run lands on the block that caused it (ADR-008
  sections 6 and 9).
- **Solutions considered:** L17's hybrid (c): a read-only code view until "Edit as code"; the code always editable with
  the first-edit warning (chosen, the 12-01 ruling, ADR-008 section 22.2).
- **Status:** **works in the Simulator.** BuilderCodeViewUITests, 12-07.
- **Evidence:** documents/app/builder-canvas.md, "The editing screen".
- **Board lines:** T-7468 (done), T-7469 (done), T-7466, T-8092, T-7805.

### The lock (now: the Builder's mark and the first-edit warning)

- **What it holds:** there is no lock. A Builder file (the design and the Python compiled from it) opens editable in
  the code editor, with the Builder's mark and the words "Made by the Builder". The first edit of the compiled Python,
  per file and session, or an edit that leaves a design unreadable, asks first: "This edit turns off the Builder for
  this project. Undo puts the Builder's version back." (draft words), with **Cancel**, which leaves the file untouched,
  and **Turn off the Builder**. A data function or any other ordinary Python file edits with no question.
- **Solutions considered:** (a) locked for good; (b) locked and highlighted, with a warning that offers a way out
  (settled by the company in T-5819). Both are **ruled out** by the Investors' ruling of 12-01 (#325 c7330984689,
  ADR-008 section 22.2): every file opens and edits, and the warning comes at the first edit instead.
- **Status:** **works in the Simulator.** BuilderFilesUITests, light and dark, on the iPhone 17e Simulator (12-05 on
  the MacBook runner, 12-06 on the Mac mini): opened marked with no lock; the first edit asks; Cancel keeps the Builder
  on; the next edit asks again.
- **Evidence:** documents/app/builder-files.md, "Seen on the Simulator" (shots 1 to 4, 7).
- **Board lines:** T-6694 (done), T-6740 (done), T-5819 (done), T-6711 (done).

### "Edit by hand" (now: the first edit's warning)

- **What it holds:** there is no "Edit by hand" button. What it did is done by the first-edit warning's **Turn off the
  Builder**: the Builder goes off for the project, the edit stays, the project page shows the banner with Undo, and
  "Back to the Builder" is offered later. It is the one action, with one pair of words, wherever a Builder file is
  edited, in the code editor or in the Builder's Code view.
- **Solutions considered:** an "Edit by hand" button above a locked file, and the same item in the Builder's menu,
  each leading to the warning (ADR-008 section 9 as accepted); **ruled out** by the 12-01 ruling (ADR-008 section
  22.2), which put the same warning at the edit itself.
- **Status:** **works in the Simulator.** The same BuilderFilesUITests walk: Turn off the Builder took the mark away
  and kept the edit (shot 4), and the banner followed (shot 5).
- **Evidence:** documents/app/builder-files.md, "Marked, the first edit, Undo" and "Seen on the Simulator".
- **Board lines:** T-6694 (done), T-6740 (done), T-6711 (done).

### A design file edited as code, and Add it back

- **What it holds:** a design file edited in the code editor that still reads strictly and compiles is kept, with the
  Builder on: its Python is made again and a note says so, with Undo. One left unreadable asks before the save; when
  what is missing is one piece the app can write with its default (the file's version line, its root, the corner
  layer), the editor offers **Add it back** first and the Builder stays on. A design changed outside the app (Files, a
  Mac) follows the same rule; while the Builder is open it reloads, or offers **Use that version** and **Keep yours**.
- **Solutions considered:** any outside change turning the Builder off (c7149027427 A); kept when it still reads
  (chosen, Q2 B, #325 c7312924712, and the 12-01 ruling for the editor).
- **Status:** **works in the Simulator.** BuilderFilesUITests' design-file walk (T-6716), light and dark.
- **Evidence:** documents/app/builder-files.md, "A design file edited as code" and "The version error and Add it back".
- **Board lines:** T-6716 (done), T-6923 (done), T-6694 (done), T-7956.

### A widget that is code, drawn read-only

- **What it holds:** with the Builder off, or a design it can't read, Edit draws the widget as the Home Screen would,
  with "This widget is code." and why; nothing on it can be chosen or moved, and "Back to the Builder" is offered
  where it applies.
- **Solutions considered:** a stored picture of the last run; running the saved view again in its own folder (chosen,
  so a widget that imports its own files draws as it does in the editor's Preview pane).
- **Status:** **works in the Simulator.** Seen on the iPhone 17e Simulator, light and dark (T-6717).
- **Evidence:** documents/app/builder.md; documents/app/builder-code-display-seen/.
- **Board lines:** T-6717 (done), T-7734.

### Round trip: code read back into blocks

- **What it held:** editing either side: a hand edit to the Python within a subset reopening in blocks.
- **Solutions considered:** L17's (b), costed at 2.5 to 3 engineer-weeks on top of (c), with a rule people meet by
  surprise; chosen on 11-14 (#287 C) and replaced on 11-24 by one way, strict (c7149027427 A). Only a design file is
  ever read back; Python never is.
- **Status:** **ruled out** (ADR-008 sections 9 and 15).
- **Evidence:** pywidget/docs/research/L17-builder.md, section 4; ADR-008 section 15.
- **Board lines:** T-5819 (done), T-6641 (done).

## Behind every button

### The editor's engine

- **What it holds:** the Builder's screens, native SwiftUI throughout, with the widget drawn by the Home Screen's own
  renderer, so what the person sees while building is what runs.
- **Solutions considered:** L17's E1 native structured list (6.0 engineer-weeks with the core); E2 a free canvas (ruled
  out above); E3 Blockly in a web view (ruled out below); E4 a template form only (kept as the floor, not the Builder);
  snap to layout on the live widget (chosen, #300 A), with the list kept as the Layers list.
- **Status:** **works in the Simulator** (every canvas and Layers entry above).
- **Evidence:** pywidget/docs/research/L17-builder.md, sections 3 and 5; ADR-008 section 15.
- **Board lines:** T-4477, T-6641 (done), T-6741.

### Blockly in a web view

- **What it held:** Google's block library, bundled in a web view, with custom blocks for our catalog.
- **Solutions considered:** E3, 7 to 9 engineer-weeks with the core; its one strong point was reuse on the web, which
  nothing asks for; it would put a themed web canvas inside native screens, and VoiceOver by touch inside a web view was
  unverified.
- **Status:** **ruled out** (L17 section 5; ADR-008 section 15).
- **Evidence:** pywidget/docs/research/L17-builder.md, section 3.
- **Board lines:** T-0018, T-6641 (done).

### The compiler: Python built from `ast` nodes, in the app

- **What it holds:** each change to a design is turned into readable Python on the phone, in the app's own Python,
  from `ast` nodes: one statement per block under a comment naming it, two fixed first lines no design can change, and
  every value entered as a constant, so nothing typed into a setting can become code. The preview runs that Python.
- **Solutions considered:** see the next entry for the ruled-out ones; the preview could fall back to lowering blocks
  to a tree in Swift if the phone measurement misses its bound (ADR-008 section 8, phone proof 2).
- **Status:** **works in the Simulator.** Built and tested on the Simulator, with the hostile-value and property tests;
  every new widget is made through it. The phone check (phone proof 1) is next.
- **Evidence:** documents/app/builder-compiler.md; L17 section 2 (15 of 15 hostile values stayed one literal).
- **Board lines:** T-6669, T-6658 (done, the design file), T-6689 (done), T-7895 (done).

### A compiler in Swift or on a server, or from text templates

- **What it held:** other ways to turn blocks into Python.
- **Solutions considered:** Swift (a second implementation for the web and a third for any parser); a server (code
  leaving the phone, and something downloaded); text templates (a value could become code). Python built from `ast`
  nodes in the app was chosen.
- **Status:** **ruled out** (ADR-008 section 15; L17 section 2).
- **Evidence:** ADR-008 section 15.
- **Board lines:** T-6641 (done), T-6669.

### The component library and Save as component

- **What it holds:** a library per person with three <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelves</span> (Built in, Mine, From my projects); inserting copies a
  component into the project; **Save as component** on a group of blocks, a data function or a view, checked on the
  device; favourites, and more found in the Gallery.
- **Solutions considered:** the library inside each project, or in the app's own storage with inserts copied (chosen,
  ADR-008 section 15).
- **Status:** **idea.** Step 9 of ADR-008 section 19; its line has no code yet. The Built in shelf's first parts are
  the ready-made components above.
- **Evidence:** ADR-008 section 11.
- **Board lines:** T-7110, T-4477.

### A hand-written view as a block

- **What it holds:** a `draw(data)` function in a project file shown as one block the Builder can't open, compiled to
  one checked import and one call.
- **Solutions considered:** only this (ADR-008 section 10); cut first if the Builder runs late.
- **Status:** **idea.** The data-function half is Connect a data file (above).
- **Evidence:** ADR-008 section 10.
- **Board lines:** T-4477.

### Sharing by file, with app-made pictures

- **What it holds:** a project or a component saved to Files or the share sheet, with a licence picked and "I have the
  right to share this" ticked. A file of blocks only draws its live preview on the receiving phone; every other file
  previews only through pictures the app made when it was shared, one per size, light and dark, labelled as the
  sender's. The app downloads nothing and hosts nothing.
- **Solutions considered:** see the next entry; app-made pictures (chosen, #325 c7313195686).
- **Status:** **being built.** The sealed preview of a blocks-only design is built (Import Project, above); the share
  step itself, ADR-008 section 19's step 10, has no line yet.
- **Evidence:** ADR-008 sections 9 and 11.
- **Board lines:** T-4477, T-6669.

### Pictures or video the sender made, as a shared file's preview

- **What it held:** screenshots or recordings the sender adds to a shared file, shown before Make It Mine.
- **Solutions considered:** a shared file's files only; the sender's pictures or recordings (proposed on 12-01); app-made
  pictures at share time (chosen).
- **Status:** **ruled out** (ADR-008 sections 11 and 15): nothing the sender chose to show stands in for the widget.
- **Evidence:** ADR-008 section 15.
- **Board lines:** T-6641 (done).

### The iPad's two columns

- **What it holds:** on iPad, editing in two columns: the stage, its tool row and Edit with AI on the left; Layers \|
  Code and the list on the right, with the chat over that column only; the divider is the preview's handle (drag to
  widen or narrow, past the fold line to fold the preview to one line).
- **Solutions considered:** Maren's frames 1 and 2 (ADR-008 section 8: palette, widget and style in three columns);
  frame 13 of the layout mockups (two columns, the one built by T-7803, since the second layout's list holds the style).
- **How it was tested:** pure rules in `BuilderColumnsTests` on the runner's iPhone Simulator, 9 tests green (when
  the columns apply, an iPhone in landscape keeping one column and the phone's rules, frame 13's share and limits,
  where the divider settles or folds, the column following a drag, VoiceOver's steps, the stage's height and a
  measured notice), and `BuilderStageTests`' session test for the divider's share (a reload keeps it, Discard ends
  it): 20 tests, J-20261213-1833-land-chk-a5ab71-1-05467f. The whole unit target was green with the first slice
  (J-20261212-1756-land-chk-a5ab71-1-18c89e). `BuilderColumnsUITests` is written for an iPad in landscape and has run
  there once, on 12-12: the columns, the divider's share and its widening, and Code keeping the columns passed; it
  stopped at the chat (the Pro screen showed, a setup fault), so the chat and the fold are unseen.
- **Odds:** good for the layout rules; the look against frame 13 and the chat over the right column are unproven until
  an iPad run.
- **Status:** **being built**. The two columns are in the app (T-7803, partial); the seen check on an iPad in
  landscape is owed.
- **Evidence:** documents/app/builder-blocks.md, "The iPad's two columns"; ADR-008 section 8.
- **Board lines:** T-7803.

## Pages

### A project's own Page, opened full screen

- **What it holds:** a project's Python file makes a Page that opens full screen from the project page, from a widget's
  tap and from Shortcuts' Open Page, and answers a tap by running its Python on the one run queue, with looser limits
  than a widget.
- **Solutions considered:** Pages only as the premades' settings forms (before T-7026); a person's own file making a
  Page (chosen).
- **Status:** **works in the Simulator.** ProjectPageUITests on the Simulator: a new Page opens full screen and a tap
  on its button runs its Python, light and dark; Shortcuts' Open Page opens it.
- **Evidence:** documents/app/pages.md, "What is tested".
- **Board lines:** T-4478, T-7026 (done), T-7067 (done), T-7065 (done), T-7348 (done), T-7066 (done), T-7335.

### Editing Pages in the Builder

- **What it holds:** a tap on a Page in Projects opening the Builder on it, as for a widget; screens and their rules
  edited there. Until then a Page runs full screen when tapped.
- **Solutions considered:** only this (ADR-008 section 22.1 and 23.3).
- **Status:** **idea.**
- **Evidence:** documents/app/builder.md, "Opening the Builder" (Pages still open full screen).
- **Board lines:** T-7804, T-6715, T-6736.

### The premades' settings screens as Pages

- **What it held:** each premade's settings screen moved into the Pages feature as a Page.
- **Solutions considered:** settings screens as Pages (T-4478's first plan); one Settings section with the widget, on
  Setup (chosen, ADR-008 section 23.2, 12-02).
- **Status:** **ruled out** (ADR-008 section 23.6: the premade settings screens no longer move into Pages).
- **Evidence:** ADR-008 sections 23.2 and 23.6.
- **Board lines:** T-4478, T-6822.

## Tally

62 entries: **works in the Simulator** 32, **being built** 10, **idea** 9, **ruled out** 11, **seen on a phone** 0.

## Sources

- pywidget/docs/research/L17-builder.md (Idris, 10-26): the engines and code relationships first costed.
- pywidget/docs/decisions/ADR-008-builder.md (accepted 12-01; amended 12-01, 12-02, 12-03, 12-05 and 12-08): the
  Builder's record, section 22.2 for the first-edit warning.
- ops/plans/feature-catalogues.md (the plan and its five status words) and ops/plans/T-6711-builder-with-code.md.
- documents/app/: builder.md, builder-canvas.md, builder-files.md, builder-compiler.md, builder-blocks.md, ai-edit.md,
  new-project.md, project-screen.md, project-import.md, pages.md.
- The board lines named in each entry (ops/board.md; finished ones in log/board-archive.md) and their commits on main.
{% endraw %}

</div>
