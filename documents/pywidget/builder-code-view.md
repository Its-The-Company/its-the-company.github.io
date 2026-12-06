---
layout: "default"
title: "Code inside the Builder: a scope study (T-7463)"
section: "documents"
description: "Nothing is built by this study. The line asks for an answer on #325 before anything is built."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/research/' | relative_url }}">← Research</a><a href="{{ '/documents/pywidget/builder-code-view.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Research</span><span>Day 45 · Sat Dec 5</span><span><code>pywidget/docs/research/builder-code-view.md</code></span></div><h1>Code inside the Builder: a scope study (T-7463)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, with Idris's engineering view, 2026-12-05, from 11:20 PM ET (by `date`). Part of T-4477, the Builder.

**What this answers.** an Investor's item 3 on #325 (c7451237259, 11:07 PM ET on 12-05):

> A user should be able to view all code files from the Builder easily (maybe as a separate tab, or maybe AI, Layers and Code can be two separate view options under the Widget preview? If we do this, consider moving the full IDE to be a fully integrated part of the Builder, and not a separate tab, allowing files to be edited in the space under the preview, with the preview fully collapsible. The console can run individual files for testing, but can also be integrated into the full app preview (as is already implemented in the new stand-alone IDE preview). Scope this out: let me know what needs to change for this to occur, and whether it helps us achieve our project goal. How does this fit into projects that have no widget component, or Pages? Is this a good idea, or is a separate IDE page preferred? make mockups as needed

Nothing is built by this study. The line asks for an answer on #325 before anything is built.

## The short answer

1. **Yes, for widgets and Pages.** Add a **Code** view beside **Layers** under the Builder's preview. It uses the same editor and console as today, not a second editor.
2. **Keep the stand-alone editor.** Scripts, projects started from scratch and examples have no preview to sit under. "Open the full editor" stays one tap away from the Code view.
3. **The preview folds to one line** with a handle. On iPhone it folds by itself while the keyboard is up, because otherwise the code gets about 120 pt. A fold or unfold by hand is kept until Save or Discard; iPad never folds by itself (Evan's answers, below).
4. **Run has two jobs.** It runs the open file in the console, or it runs the whole widget. The whole-widget run draws the preview, and its printed lines and errors go to the same console.
5. **Smallest first step: the Code view in editing, about 7 to 8 board steps.** Collapsing the preview, the chat in Code and running the widget into the console come next, about 5 steps. iPad and the line map follow, about 3 to 4 steps. Edit with AI is the bottom bar in both views, not a third view (Evan's answers, below). Pages join when the Builder takes Pages.

## What the app does today (read from the code on main, fbf7fc4849)

- **The editor is one screen per window.** `ContentView` (`ios/App/PyWidgetApp.swift`) is the code (`ConsoleEditor`) over the console (`ConsoleTextView`), split by `ContentView.split` (T-0607, T-0611), with Run, Preview, Clear and More in the bar. It shows one file at a time from the window's `ConsoleModel`. Each project has its own console (T-6077). The shell pushes it as the `.editor` route of the Projects stack (`AppShell`, `ProjectsRoute.editor`).
- **The editor's preview** (`EditorPreview`, T-0192, and Pages since T-6078) is a 380 pt column on iPad and a half-height sheet over the code on iPhone. It runs the open file's unsaved text, and only when that file declares a widget or makes a Page. With a data function open, it says "This file declares no widget or Page." It redraws on Run and on its own Refresh, never while typing.
- **A preview run's printed lines never reach the console.** `ConsoleModel.render` shows only the records of the console's own run (`lastRunID`). Evan's "integrated into the full app preview" is what Run does today: Run runs the file in the console, then redraws an open preview after it. The preview's own output isn't shown anywhere.
- **The Builder has no way into the code.** `BuilderScreen` (T-7105) opens on Setup, with Edit beside it. T-7446 turns these into the pencil, Save and Discard. A layer's data files (T-7106) open through `builderOpenInEditor`, which sets `path = [.editor]` (`AppShell.swift`). That **replaces the Projects stack**: the Builder and the project's page are gone, and Back goes to the list of projects. A widget's own view file can only be opened from the project page's file list.
- **The Builder-off rule is built for the editor** (ADR-008 s22.2, T-6694). Every file opens editable with "Made by the Builder". The first edit of the compiled view asks first (`builderEditAsk`, `BuilderKeep.Words.turnOff`), with Cancel and Turn off the Builder. A design file opens over the project's page in its own view with Edit, Cancel and Save, and Save checks it (T-6716). The editor's window doesn't take design files.
- **No widget:** a Page opens full screen (`ProjectPageScreen`), because the Builder doesn't take Pages yet (T-7105 decision 5). A Script opens in the editor. A project started from scratch never offers the Builder (ADR-008 s22.1).
- **The whole-widget run** (`BuilderWholeRun`, T-6081) calls each data function live, then draws, and measures time and memory against the widget's limits.

## The frames

There are 16 SVG frames in `builder-code-view/`: fourteen iPhone frames at 390 x 844 pt and two 11-inch iPad frames in landscape (1180 x 820 pt). Frames 08 and 09 belong to the addendum below, and frames 20 to 26 to Evan's answers. `builder-code-view/draw.py` writes them as plain geometry and text. No image model was used, nothing was downloaded, and the type uses system font names only (SF Pro, New York, SF Mono). The frame, icons, widget and layer list are copied from T-7445's `builder-layout-2/draw.py`, so these frames don't change when that script does. `python3 draw.py --check` exits 1 unless every frame meets all of these:

- it is well-formed;
- it matches the script byte for byte;
- it embeds and links nothing;
- it names only system fonts;
- every text colour drawn reaches 4.5:1 on its ground. The lowest is 5.05:1, the gutter's numbers on a changed line's ground (frame 22).

The look is Swiss in dark (`creative/approved.md` item 10, `swiss-tokens.md` 2.1), with the editor's own Swiss code colours: keywords and numbers in the accent, strings and comments in the second text. The person's widget and Page are in Paper. No colour, face or component is new. The code in the frames is illustrative.

The line names `creative/mockups` as a target. These frames are kept with the T-7445 frames instead, under `pywidget/docs/`, beside the doc that shows them.

**Redrawn for T-7470** (Maren, 2026-12-06, 12:12 AM ET by `date`). Frames 01 to 05 and 07 first drew a third view, AI, from this study's proposal. Evan's answer 2 (below) dropped it, so they are redrawn under the same names, and links stay valid: the picker is **Layers \| Code**, Edit with AI is the full-width button at the bottom in Layers, and the slim bar under the console in Code (over the keys while typing, frame 03). Frame 06 is today's separate editor and never drew an AI view, so it is unchanged.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The frames, scrolls sideways" data-n="1 2 3" style="--tw:219px" markdown="1">

| 01 Layers and Code under the preview | 02 Code: a file and its console | 03 Folded preview while typing |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The frames, scrolls sideways" data-n="1 2 3" style="--tw:254px" markdown="1">

| 04 Every code file from the Builder | 05 A project with only a Page | 06 The alternative: a separate editor page |
|---|---|---|
|  |  |  |

</div>




The preview's handle is drawn at rest here (usual size, frames 01, 02, 04, 05) and folded (frame 03). Evan's 11:14 PM comment (c7451334235) also asks for an expanded size, for resizing and moving pieces. That is board line T-7464 and isn't drawn in this study.

## What would have to change

### Views

- **The Builder in editing gets a view picker under the pinned preview and its tool row**: Layers \| Code, shown only after the pencil, with no AI view (Evan's answers 1 and 2). T-7445's tool row (size, Undo, Redo, Theme, Add) stays where T-7449 builds it. A handle sits between that row and the picker (frame 01).
- **The Code view is the editor's body, not a copy.** The code and the console (today's `editorAndConsole`), the traceback card, the find bar and the key row are <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifted</span> out of `ContentView` into one view, say `EditorPanel`. `ContentView` and the Builder's Code view both host it. Run, Clear, Find and the console toggle move into the panel's own bar (the file bar, frame 02), so they don't depend on the navigation bar, which the Builder uses for Discard and Save.
- **The file menu** (frame 04) lists this widget's files first: its view, then its design file. Then come the files it uses ("Used by every part": its data functions and the modules they import, which T-7106 already finds), and last "Open the full editor". JSON files (design, sample, feed) open in today's read-only views over the Builder, and a design file keeps its Edit, Cancel and Save view (T-6716).
- **A widget that is code** (Builder off, a design the Builder can't read, or a widget written in code) opens editing on Code. Its Layers view shows today's read-only "This widget is code." display (T-6717).
- **A Pro-locked copy** shows Code with the lock and opens the Pro screen, as its files do today (`ProPremadeCopy`, T-6108).

### Navigation

- **No more stack jump.** Opening a data file from a layer (T-7106) switches to the Code view in place, instead of `path = [.editor]`. The Builder, its draft and its scroll position stay.
- **The project page is unchanged.** A widget's card opens the Builder (T-7105). A Script, or any file of a from-scratch project, opens the stand-alone editor. "Open the full editor" pushes `.editor` over the Builder rather than replacing the stack, so Back returns to the Builder.
- **One open file per window, as today.** The Code view and the stand-alone editor show the same `ConsoleModel`, and a window never shows both at once. On iPad, "Open in New Window" stays on the full editor.

### Models

- **`BuilderScreenModel` gains the chosen view** (Layers or Code), the preview's size (usual or folded, and whether the person set it by hand), and the chat's state (closed, open or minimized), which a switch of view keeps. It already holds the window's `ConsoleModel` (`console:`).
- **Code joins the editing draft.** T-7445 makes editing a draft (Save keeps it, Discard drops it), and Claude's changes join it. The editor saves at each pause (runs and imports need the file on disk), so Discard must put back the project's files as they were at Edit. That includes `pywidget.json`, so a Builder turned off in the draft is turned back on, as Undo does. The snapshot T-7444 and T-7451 need for AI changes is the same mechanism, built once. Idris and Pernille confirm it against `BuilderKeep`'s fingerprints and the Builder's own copy.
- **The preview has two drivers.** In Layers, the stage is the canvas (ADR-008 s22.3 b). In Code, the stage shows the last whole-widget run, redrawn on Run, not on each keystroke (`EditorPreview`'s rule). A failed run dims the last good drawing and marks the line, as `EditorPreview` does (T-6750), even when the error is in another file of the widget.

### The Builder-off rule

The rule itself doesn't change. The Code view uses the same check and the same words as the editor (ADR-008 s22.2):

- **Free:** data functions and helpers.
- **Kept when it still reads:** a design file, checked at Save.
- **Asks first:** the first edit of the compiled view, with Cancel or Turn off the Builder. The file menu says this before the file is opened (frame 04).

**What's new is where it lands.** After "Turn off the Builder", the Layers view shows "This widget is code." with "Back to the Builder", in the same screen, instead of a banner on another page. Inside a draft, Discard also undoes the turn-off (see Models).

### Run, console and preview

- **Run is a menu with a default** (frame 02):
  - **Run this file** runs the open file in the console, as today. It's the default for a data function, a helper or a script.
  - **Run the widget** is the whole-widget run (T-6081): data functions live, the view drawn on the stage. It's the default when the open file is the widget's view or its design.
- **The widget's run reaches the console (new).** Its printed lines, its traceback and its time go to the project's console under a header, "Widget: Word of the day, Small" (frame 03). Today the console drops any record that isn't its own run's, so `ConsoleModel.render` must take a second run ID, or the run must report through the console's run. That is a small runtime change for Pernille: preview records keep their stdout.
- **For a Page**, Run runs the Page's run (ADR-012 s4, T-7026). Each tap's run prints into the same console (frame 05; new in the same way).
- **The preview folds with the handle** (frame 03): drag it up, or double-tap it. Folded, it is one line with the widget small, its size, its last run, and Undo and Redo. A tap opens it again.

### iPhone and iPad

**iPhone: height is the cost.** At 844 pt with the keyboard and the key row up (about 335 pt), the navigation bar, the usual preview, the tool row, the handle and the picker leave about 120 pt for the code and the console together. The stand-alone editor leaves about 320 pt for the code alone. So:

- while the keyboard is up, the preview folds by itself, and it opens again when the keyboard goes, unless the person folded it;
- the console keeps its 88 pt floor (T-0611).

Even so, the Code view gives the code about half the height the full editor does while typing (frame 03 against frame 06). That is why "Open the full editor" stays.

**iPad:** two columns, as T-7445's frame 13 (frame 07). The preview and its tool row are pinned on the left, and the views are on the right. The divider between them is the handle: drag it to narrow the preview, or to the edge to fold it to one line. A hardware keyboard keeps ⌘R for Run. ⌘1 and ⌘2 choose the views (new).

### Accessibility

- **The view picker** is a segmented control: VoiceOver reads "Code, 2 of 2".
- **The handle is never drag-only.** It is one adjustable element, "Preview, shown", with the actions Fold and Show, so it works the same with VoiceOver and Switch Control. Double-tap toggles it.
- **The folded strip** reads the widget's spoken words, as the stage does (`GalleryVoice`).
- **Larger text:** at accessibility sizes the preview starts folded on iPhone. The code follows the editor's own zoom (`EditorZoom`).
- **Reduce Motion:** the fold doesn't animate.
- **A widget run announces its result to VoiceOver** (new): "Drawn", or "Failed, line 9".

## Does it serve the mission?

The mission: people make, run and use Python-powered widgets and small services, by writing Python, building with blocks, or picking one ready-made.

**People who write Python gain the most.** Today, a coder working on a widget goes back and forth between the project page, the editor, the preview sheet and the Builder. Opening a data file from the Builder even throws away where they were. With the code under the widget, they see their change drawn by the real run, with its printed lines beside it, in one place. The cost is height on iPhone, which the fold and "Open the full editor" answer.

**People who build with blocks gain a bridge.** ADR-001 s2 and ADR-008 keep the code behind every block visible, and step 7 ("the code beside the blocks", with the line map) was always planned. A Code view one tap from Layers is where that bridge lives. Later, choosing a block lights its lines. The risk is turning the Builder off by accident. The existing first-edit question guards it, the file menu says it before the file is opened, and Undo and Discard both take it back.

**People who only pick ready-mades lose nothing**, provided the views live behind the pencil. Setup stays as T-7445 draws it: the widget, its size and its settings, with no code in sight. A Pro-locked copy shows the lock, as today.

**My judgement:** integrating serves the mission better than a separate editor page for anything that has a preview, because the preview is the point of a widget. But it doesn't replace the editor page. Frame 06 shows what the separate page costs: the preview covers half the code, and the Builder is a Back and a project page away. It is still the right home for a Script, which has nothing to preview.

## Projects with no widget

- **Pages only** (frame 05): when the Builder takes Pages, which ADR-008 s22.1 plans with the Pages feature, a Page's editing screen is the same as a widget's. The preview draws the Page at the phone's width, scaled to the stage (62% in the frame), and it scrolls. Light and Dark take the place of sizes. Layers and Code, with Edit with AI at the bottom, work as for a widget, and Run runs the Page, with taps' output in the console. Until then, a Page opens full screen as today, and its file opens in the stand-alone editor from the project's page.
- **A single Script, or a project from scratch:** there is no Builder and no preview, so the stand-alone editor is the whole answer, unchanged: the code and the console, opened from the project page.
- **A project with a widget and a Script:** the widget's file menu lists the Script under "The rest of this project". It opens in the full editor, over the Builder, and Back returns to the Builder.

## Addendum: scripts-only projects, and widgets the Builder doesn't edit

Maren, 2026-12-05, 11:44 PM ET (by `date`). an Investor on #325 (c7451483673, 11:25 PM ET), in his comment on the Projects page (T-7465):

> For the combined Builder/IDE, consider how this would work for projects that have no visual component (only plain scripts), and for those that are not Builder-eligible (does this simply disable the Layer edit feature?)

Both frames are drawn as Evan answered this study's questions at 11:35 PM ET (c7451628921): two views, Layers and Code, shown after the pencil, and Edit with AI as a slim bar under the console in Code.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Addendum: scripts-only projects, and widgets the Builder doesn&#x27;t edit, scrolls sideways" data-n="1 2" style="--tw:139px" markdown="1">

| 08 A project of plain scripts | 09 A widget that is code |
|---|---|
|  |  |

</div>


### (a) Projects with no visual part: the code view, full height

- **It is the same panel with nothing above it.** The Code view's body (`EditorPanel`, phase 1) shows with no preview, no tool row, no handle and no view picker: there is nothing to draw and nothing to lay out. The code and the console share the whole height (frame 08), as in the stand-alone editor today.
- **No Layers, not a greyed Layers.** A Script has no visual part, so Layers could never come back, and ADR-008 s22.1 says a project made with only a Script, or from scratch, never offers the Builder. A greyed control would promise something that can't happen.
- **No pencil, and no draft.** A script is saved as it is typed, as the editor saves today. Save and Discard belong to editing a widget or a Page, where the code joins the design's draft.
- **Run runs the open file** into the console, as today.
- **The file bar's menu** lists every file of the project, so a project of several scripts is one screen with a file switch.
- **Edit with AI is the same slim bar** as in a widget's Code view, seeing the open file. Today the editor keeps AI in its More menu (T-7104); the bar would replace that, so AI is found the same way everywhere.
- **The way in from Projects.** T-7465's card for such a project shows its script's first lines. A tap on a project of one Script opens straight into this view, by `project-screen.md`'s rule for a project of one part, and Back goes to Projects. A project of several scripts opens its page with its Scripts group, and a Script there opens this view on that file. Touch and hold on the card offers Open Project Page either way.

### (b) Widgets that aren't Builder-eligible: yes, only Layers stops

These are: a widget written in code (no Builder entry, because it was made from scratch or before the Builder's frame), a widget whose Builder was turned off, a design the Builder can't read, and a Gallery copy with no design.

- **The preview stays live** (frame 09). It is T-6717's display, which draws the widget's saved view as the renderer draws it, read-only. Run in Code redraws it; typing doesn't, as in a Builder widget's Code view. Small and Medium still switch it.
- **Code is live, and is where it opens.** The pencil opens editing on Code, with the same Save and Discard draft. Undo and Redo work on the code.
- **Layers is greyed, with a lock, and stays tappable**, so VoiceOver can say why. Tapped, it shows T-6717's words: "This widget is code." and "You can see it here, but only the code editor changes it." (or "The Builder can't read this widget's design."). In Code, a one-line strip under the picker says the same.
- **Theme and Add are greyed** in the tool row: both edit the Builder's design, and there is none to edit.
- **Edit with AI is live** in Code, and changes the code.
- **Turning the Builder back on.** Where ADR-008 s9 offers it (the Builder was turned off, and this phone has the Builder's own copy), the strip and the Layers view carry **Back to the Builder**. It first says how many lines in which files will be lost (s9's words), then puts every Builder file back as the Builder last wrote it, turns Layers on and switches to it. Inside a draft it joins the draft, so Discard undoes it too. A widget written in code never had a design, so it has no Back to the Builder, and its Layers stays greyed. Whether such a widget may be offered a fresh Builder frame is the first open point of ADR-008's step 12, and isn't decided here.
- **A Pro-locked copy** keeps its lock in Code, as its files do (T-6108).

## Recommendation, in phases

Sizes are in board steps of about 45 minutes of work, as ADR-008 s23.7 counts them, each with its test. These are estimates, not measurements. The date effect is Ines's to estimate with the release-range tool. Nothing here moves `ops/milestones.json`.

1. **The Code view in editing (the smallest first step): about 7 to 8 steps.** It comes after T-7446 (the pencil, Save and Discard) and T-7449 (the pinned preview).
   - Lift `EditorPanel` out of `ContentView`, with no visible change (2 steps).
   - The view picker with Layers and Code; Code opens the widget's view in the window's `ConsoleModel`, with all of `openProjectFile`'s rules (1).
   - The file menu, with T-7106's rows switching to Code in place (1).
   - Code edits join the draft, on the same snapshot as T-7444 and T-7451 (1 to 2).
   - VoiceOver, larger text and a UI test (1).

   In this phase, Edit with AI is in both views (Evan's answer 2): T-7451's button at the bottom in Layers, the slim bar under the console in Code, and one chat whose state a switch of view keeps (1 step more, on top of T-7451).
2. **The fold, the chat in Code, and Run into the console: about 5 steps.**
   - The handle and the one-line strip, the fold by itself while the keyboard is up, and a hand fold kept until Save or Discard (2).
   - The chat over Code: its sheet, the bar in the keyboard's row, the open file it sees, its changes marked in the editor (1).
   - Run's menu, and the widget run's printed lines and errors in the console, with the runtime change for preview records (2, Pernille on the runtime side).
3. **iPad and the line map: about 3 to 4 steps.**
   - The iPad columns and the divider handle, with the chat under the preview in the left column (1 to 2).
   - The line map both ways, ADR-008 step 7: a chosen block lights its lines, and a line chooses its block (2).

   AI as a third view is dropped (Evan's answer 2).
4. **Pages:** the same views on a Page's editing screen, when Pages join the Builder (about 1 step on top of that work).

The stand-alone editor stays throughout. It is reached from Scripts, from-scratch projects, examples, "Open the full editor" and, on iPad, new windows.

**Not recommended:** removing the editor page, or putting the Code view on Setup. Without the editor page, Scripts would have nowhere to live. With Code on Setup, code would sit in front of everyone who only picked a ready-made, outside the draft, saved as typed.

## Open questions for Evan (answered 11:35 PM ET; see Evan's answers)

1. **Code only while editing?** We recommend that the views appear after the pencil, so code edits join Save and Discard, and Setup stays code-free. Or should Code also be on Setup?
2. **AI as a third view, or the bottom button?** T-7451 builds Edit with AI as a bottom button and a chat over the Builder (your item 6). In the Code view the bottom belongs to the console and the keyboard. We recommend building T-7451 as it stands now, and moving the chat into a third view in phase 3 if you still want it.
3. **Is the automatic fold right?** On iPhone the preview folds by itself while the keyboard is up, and the full editor stays one tap away for longer sessions of code. Do you want the fold, or would you rather choose it yourself each time?

## Evan's answers (T-7466)

Maren, 2026-12-05, 11:46 PM ET (by `date`). an Investor answered the three questions above on #325 at 11:35 PM ET (c7451628921):

> 1. [...] I think they should join the page after the edit pencil, since code edits are part of the editing process.
>
> 2. [...] I like the bottom Edit with AI button better– this should show on both the Layer edit and code edit tabs, and persist if opened and the user switches between the two tabs. What do you think?, and how should we best implement this on the Code edit page?
>
> 3. [...] What do you think? What makes the best UX?

What changes in this study:

- **1. The views come after the pencil.** Setup stays as T-7445 draws it, with no code. Layers and Code show only while editing, so every code change joins Save and Discard (Models, above).
- **2. No AI view.** The picker is **Layers \| Code**. Edit with AI is the bottom button in Layers and a slim bar in Code; it is one chat, and a switch between the views keeps it open, or minimized, as it was. Phase 3 no longer moves the chat into a view.
- **3. The fold is ours to propose** (below).

### Frames 20 to 26


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Frames 20 to 26, scrolls sideways" data-n="1 2 3" style="--tw:198px" markdown="1">

| 20 Layers, with Edit with AI | 21 Code, with the slim bar | 22 The chat opened from Code |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Frames 20 to 26, scrolls sideways" data-n="1 2 3" style="--tw:212px" markdown="1">

| 23 Typing, the chat minimized | 24 The chat open over Layers | 25 After a tap on Code: the same chat |
|---|---|---|
|  |  |  |

</div>




### Edit with AI in Code (answer 2's question)

- **At rest, a slim bar under the console** (frame 21), 40 pt instead of Layers' 46 pt button, so the console keeps its height. It names the file the chat will see ("Sees widget.py").
- **While typing, it rides above the keyboard**, in the keyboard's row with the editor's keys (frame 23), so it is never pushed off screen and costs no height the code needs. Minimized, it shows its last line there, ringed in the accent.
- **Opened, the chat is a sheet over the lower part of the Code view** (frame 22), with the editor still visible above it. It sits below the view picker, so Layers and Code stay one tap away while it is open (frames 24 and 25).
- **It knows the open file**: the file, the lines on screen and a selection, if any, go with the request, and the sheet's header says so ("sees widget.py, lines 8–13"). It can still change any file of the widget, as in Layers.
- **Its changes show in the editor at once**: changed lines are marked with a gutter bar on the soft ground until the next edit, and each change card links to its lines ("Lines 11–12"), scrolling the code to them under the sheet. Undo on a card and the tool row's Undo take them back.
- **They join the draft**, like every edit after the pencil: Save keeps them, Discard drops them. A change to the Builder's own `widget.py` turns the Builder off inside the draft, with the same question first (ADR-008 s22.2), and Discard turns it back on.
- **One chat for both views.** Its state (closed, open at its height, or minimized) belongs to the editing session, not to a view, so a switch keeps it (frames 24 and 25). In Layers its card opens the change's block, in Code its lines.
- **On iPad** the chat sits in the left column under the preview (frame 26), so neither the widget nor the code is covered, and the code keeps its full height.

### The fold (answer 3's question)

- **On iPhone, the preview folds by itself while the keyboard is up, and opens again when the keyboard goes.** Typing gets the preview's height back (about 136 pt, frame 23), and reading or running gets the widget back without a tap.
- **A fold or unfold done by hand is kept until Save or Discard.** A person who unfolds the preview while typing, to watch the widget, keeps it unfolded; one who folds it while reading keeps it folded. The next editing session starts with the automatic rule again.
- **iPad never folds by itself**: there is room for both, side by side (frame 26). The divider handle still folds it by hand.
- **At accessibility text sizes** the preview starts folded on iPhone, as above; the same hand rule applies.
- **The fold never moves the caret** and never scrolls the code: the code view keeps its line in place as the preview folds above it.

The whole path, from Setup through Layers, Code and the chat to Save, is drawn as one walkthrough in [`pywidget/docs/design/builder-layout-2.md`](builder-layout-2.html), section "T-7470" (frames 17 to 25).

### Still to do on the board line

The frames are to be posted on #325, and the code view's build lines (phase 1 and phase 2) added to the board, each starting after Evan has seen the frames. This design step changes neither.
{% endraw %}

</div>
