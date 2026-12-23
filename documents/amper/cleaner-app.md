---
layout: "default"
title: "A cleaner, simpler Builder and app (T-12373)"
section: "documents"
description: "How to read it. Each finding says what it rests on. &quot;Picture&quot; is a screenshot I looked at, with its date. &quot;Code&quot; is the Swift on main at 3b8a828201 (12-23), read and not seen running. No Simulator or phone was used for\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/cleaner-app.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 63 · Wed Dec 23</span><span><code>pywidget/docs/design/cleaner-app.md</code></span></div><h1>A cleaner, simpler Builder and app (T-12373)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-23. A plan of small changes, each buildable alone. Nothing here is built. It also settles T-12352,
whether a refresh button may carry words ("The refresh button's words", below).

**What this answers.**

- **Jeremy, #503 c7993472952 (7:59 AM ET 12-23).** Work goes to "the general nature of the Builder": "honing and
  expanding the app's capability, as well as cleaning up the UI". Single widgets are tests, not the goal.
- **Jeremy, #503 c7792628734 (9:16 PM ET 12-16).** A layer's options sit "directly under the Layer's name, take up very
  little space (use dropdowns when you can), and be intuitive", then the data source, then advanced options. This order
  is ruled. Every change below keeps it.
- **Jeremy, #41 c6812296895 (9:09 PM ET 11-11).** "Subtitles and informational text should be eliminated ... when the
  purpose can be intuited by the title". He said it of the site; I use it here as a guide, not as a <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> on the app.
- **Evan, 7:40 AM ET 12-13.** "make sure that the Builder is friendly for a new user, so its design isn't overly
  complicated".
- **Evan, #325 c7249905259 (10:12 PM ET 11-28).** "deliberate and intuitive placement of buttons". On Projects: it is
  "much more likely for users to edit or preview existing projects" than to make one.

**How to read it.** Each finding says what it rests on. "Picture" is a screenshot I looked at, with its date. "Code" is
the Swift on main at 3b8a828201 (12-23), read and not seen running. No Simulator or phone was used for this page. No
change here needs a new colour, icon, voice or visual direction (creative/approved.md).

## What a new person meets today

The parts are good and there is little to unlearn. The trouble is that everything speaks at once. A new person opens the
Builder and finds a widget with no visible edge, seven icons with no words, and the size said three times. They open a
layer and the first thing it asks for is a name. They open Advanced and get one long list with a sentence of help under
many of its settings. In the Gallery every item is marked "Premade", although every item is one. In Projects the largest
thing on the screen is an invitation to plan a Home Screen, and their own work starts below the middle.

Most of the plan is therefore removal: say a thing once, show it when it matters, and put the common choice first.

## The Builder

### The canvas

**C1. The widget has no edge.**
- Seen: `documents/app/builder-components-seen/t10481-components-pattern-figures-die-online-game.png` (12-21, iPhone 17e,
  light) and `reports/evidence/2026-12-22-small-iphone/connect-failed-test-se.png` (12-22, iPhone SE, light). The code
  agrees: `BuilderCanvasWell` draws a hairline only when there is no widget to draw.
- Problem: a light widget on the light stage is invisible at its borders. A new person cannot tell how big it is, or
  whether a layer sits near the edge. It hurts everyone who starts from an empty widget in light mode.
- Change: draw the same hairline (`lineHairline`) round a drawn widget at the Home Screen sizes, in both appearances.
  Draw it where the canvas places the well, not inside `BuilderCanvasWell`: eight other screens use that view, the Home
  Screen layout among them. It stays one hairline thick at any zoom. The Gallery already has its card frame. Lock Screen
  sizes stay as they are.
- Files: `Builder/BuilderCanvasView.swift`. Test: a unit test reads pixels at the edge of a white widget in light and a
  black one in dark; one screenshot of each.

**C2. "Shared with people" opens nothing on an iPhone.** This is a fault, not a matter of taste.
- Seen: code only. `BuilderSharedForm` is presented once, inside `twoColumns`, the iPad layout. `oneColumn`, which every
  iPhone uses, has no such sheet. Add > Connect > "Shared with people" closes the panel, sets `model.sharing`, and
  nothing shows it. Confirm it on a phone or in a UI test first.
- Problem: anyone on an iPhone who wants shared data taps the row, and the app seems to ignore them.
- Change: attach the sheet at the view's `body`, beside the `connecting` sheet that already works in both layouts.
- Files: `Builder/BuilderCanvasView.swift`. Test: a UI test on an iPhone taps the row and finds the form; the iPad test
  still passes.

**C3. The tool row is full, and one of its icons is for a few widgets only.**
- Seen: `research/inbound/503/20261217T021625-1-IMG_7603.jpeg` (12-16, Jeremy's iPhone, Build 22): eye, undo, redo,
  displays, palette, moon, plus. T-10081 adds Test as an eighth.
- Problem: Displays (several faces chosen by rules) is an advanced idea that most widgets never use, and it has the same
  weight as Add. When a widget does have two, a strip with their names already appears under the stage. My look at
  T-10081 (12-22) found eight tools cut off Add on a screen narrower than 420 points. That task fixes it its own way;
  this change gives the room back.
- Change: Displays leaves the row and becomes the last section of the size name's menu (see C4). With one display that
  section is a single line, "Add a Display". The size's name is a menu at every number of sizes, one included, so
  Displays can always be reached. The strip under the stage does not change.
- Files: with C4. Evan asked that widgets with several displays be "previewed and editable effectively" (#325
  c7330984689, 12-01); the strip does that work and stays. I found no Investor's word on the icon's place in the row.

### Sizes

**C4. The size is said three times.**
- Seen: the same 12-16 picture shows "Small" with a menu and eight dots; the code heads the list below "Layers at Small".
- Problem: the name, the dots and the heading all say one fact. It costs most on a small iPhone, which has no room to
  spare.
- Change: the heading says "Layers". The size's name and the dots stay, since they are what a person taps and swipes.
  If T-9994 marks settings that hold at one size only, that mark sits on the setting, not in the heading.
- Files: `Builder/BuilderStagePages.swift`, `Builder/BuilderDisplays.swift`, `Builder/BuilderCanvasView.swift`,
  `Builder/BuilderCanvasModel.swift` (the heading). Test: `BuilderDisplaysAndSizesUITests` reaches Displays through the
  size's name; a unit test reads the heading.
- The swipe itself is T-10087 and which sizes appear is T-10088. Nothing is planned for either here.

### Layers

**L1. An open layer asks for its name first.**
- Seen: code, and `documents/app/builder-layers-seen/row-open-in-place.png` (12-07; the code is newer: since T-10086 a
  layer opens in place of the list, under a pinned head).
- Problem: the pinned head already shows the name. Under it come a Name field and an unlabelled move cross, so a new Text
  opens with "Name" above the words it shows. It is easy to type the widget's words into the wrong field.
- Change: the Name field goes. A tap on the name in the pinned head edits it, and Rename in its menu does the same. The
  move cross goes to the pinned head's trailing side with its spoken name. The first row under the head is the
  layer's own first option: Words for a Text, the action for a Button. This is Jeremy's order more exactly.
- Files: `Builder/BuilderLayerRow.swift`. Test: `BuilderRowSettingsUITests` opens a new Text and finds Words first;
  rename still works by tap, by menu and by VoiceOver action.

**L2. Closed rows point the wrong way.**
- Seen: code. A closed row ends in `chevron.down`, which on iOS means "more opens here". Since T-10086 a tap replaces the
  list, which iOS marks with `chevron.right`. A container also has a fold triangle beside the chevron, and the spoken
  hint still says "Opens its settings here."
- Problem: a new person cannot tell which mark opens a layer and which folds it; a VoiceOver user is told the wrong thing.
- Change: fix both marks together, or a right chevron will sit beside a right triangle. The fold triangle moves to the
  row's leading edge, before the type's tile, as an outline does. The trailing edge has only `chevron.right`. The hint
  becomes "Opens its settings."

      v  [Column]  Column               >
           [Text]  Morning              >
      >  [Row]     Row, 3 layers        >

- Files: `Builder/BuilderLayerRow.swift`. Test: a unit test for the symbols; a UI test folds a container and opens it,
  each by its own 44-point target.

### The style panel

**S1. Advanced is one long list, and the look comes near its end.**
- Seen: code (`BuilderRowAdvanced`). The order is fitting, size and place, priority, motion, when it shows, chart and
  board settings, whole-widget settings, then background, corners, outline, padding and opacity, then shadow and link.
- Problem: background, corners and padding are what a new person looks for, and they come after priority and motion.
- Change: closed groups, each one line until tapped, with its current values at the right. An empty group is left out.

      Look                 Paper, corners 12   >
      Size and Place       Fills               >
      Text Fitting         2 lines             >
      When It Shows        Always              >
      Tap                  Nothing             >
      More                                     >

  More holds priority, motion and the rare settings of one kind. The whole widget's own settings (edge to edge,
  invisible, stale after) are in its More. A group that was opened stays open for the session, as Advanced does today.
- Files: `Builder/BuilderLayerRow.swift`, `Builder/BuilderRowFacts.swift`. Test: a unit test that every control in
  `BuilderRowFacts.advanced` is in exactly one group, for every kind of layer, so nothing is lost; then
  `BuilderRowSettingsUITests`.

**S2. Help is always on.**
- Seen: code. About 55 lines of help are always shown across 23 Builder files; 12 are in the style panel and the layer
  row. One reads "Lines 0: as many as fit. Shrinks to 100 percent: never shrinks. Size 0: the text size's own."
- Problem: the sentence explains a coded value. The reader has to learn that 0 means automatic, three times over.
- Change, for these two files only: first delete. A field whose 0 means automatic shows "Automatic", "None" or "No
  limit" in the field, and its help line goes. What is still needed goes behind one "?" on the group's heading, never one
  per setting. Warnings and errors always stay in view. The other 21 files follow the same rule when next opened; that is
  not one session's work and is not counted below.
- Files: `Builder/BuilderStylePanel.swift`, `Builder/BuilderLayerRow.swift`,
  `pywidget/ios/Localization/Localizable.xcstrings`. Test: a unit test for the words shown at 0; a UI test opens a "?" and VoiceOver reads its text.

### Add Layer

**A1. The panel is long, repeats itself and changes shape.**
- Seen: the 12-21 components picture. Seven pattern figures share one squiggle icon and take most of the screen;
  "Snowflake" is set on one line while its neighbours take two. The code agrees. It also has a group named "Also"
  (Space, Symbol), and each Connect row has a third line with a file and a function.
- Problem: a beginner scrolls past seven drawings to find a die or a game. "Also" says nothing. Code names in Connect
  are for a person who is not in this panel.
- Change: **the seven figures stay Components**, as T-10128 set them after Evan's note (#503 c7817683448, 12-17), but
  they share one row, "Ready-made patterns", last in Components. A tap opens the seven in the same panel, with a back
  button, and each adds what it adds today. Pattern stays in Content. Symbol goes to Content and Space to Layout, so
  "Also" goes. Every row has one layout: the name, and one line under it. Connect rows drop the Code line; the file's
  name still shows once it is added.
- Files: `Builder/BuilderAddPopover.swift`, `Builder/BuilderAddComponents.swift`, `Builder/BuilderAddConnect.swift`.
  Test: `BuilderComponentsUITests`, `BuilderAddConnectUITests`; a unit test that every figure can still be reached.
- Reaching the tabs on a small iPhone is T-12003. A person's own components are T-7110 and T-11845.

### Code view

**D1. The bar breaks on a small iPhone, and a figure is said twice.**
- Seen: `reports/evidence/2026-12-22-small-iphone/connect-failed-test-se.png` (12-22). "Run" wraps to "Ru" over "n".
  "Runs in the widget: Not measured yet" is followed by "Not measured yet". The folded preview says "drawn in 264 ms"
  (12-16 picture), a number for us and not for a new person.
- Problem: it hurts anyone on a small iPhone, where the main button of this view looks broken.
- Change: Run never wraps; the file's name shortens in the middle instead. "Not measured yet" is said once. The drawing
  time leaves the folded strip; "not drawn" stays, because it is a state a person can act on.
- Files: `Builder/BuilderCodeView.swift`, `Builder/BuilderCodeFold.swift`. Test: `BuilderCodeViewUITests` on the small
  iPhone checks that Run is one line high; `BuilderCodeFoldTests` for the strip.
- The keyboard, the console and the Layers/Code toggle are T-8083. Its line names a Run button but not this wrap, so
  whoever builds second checks that the first has not already fixed it.

## The Gallery

**<span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G1</span>. "Premade" is on everything.**
- Seen: `documents/app/gallery-seen/t8776-seen-*` (12-21). Under the heading "Premades 23", every tile has a "Premade"
  badge as well. A category's results repeat the category on every row.
- Problem: a mark on every item marks nothing, and it takes the room of the item's name.
- Change: on the front, under a heading that already says Premades, tiles carry no Premade badge. In a list of one
  category, rows leave that category out. **Search keeps the badge**: Evan asked that one search shows "premades being
  designated with a badge" (#503 c7682079976, 12-13). The Page badge stays everywhere, by the same ruling.
- Files: `Gallery/GalleryView.swift`, `Gallery/GalleryFront.swift`, `Gallery/GallerySearch.swift`. Test:
  `GallerySeenUITests` for the front, `GallerySearchTests` for the badge in search.

**G2. A widget's page has an unlabelled sentence and rows that say No.**
- Seen: the same set, the detail page. "Nothing: every move is made on this iPhone." stands alone; it answers a question
  the page never asks (what the widget reads). "Has a Page: No" fills a row.
- Problem: a person deciding whether to get a widget reads a sentence that makes no sense by itself, and facts about
  what is absent.
- Change: the sentence becomes a fact row, "Reads", with the value in plain words. A row shows only when it has something
  to say, so "Has a Page" appears only for Yes.
- Files: `Gallery/GalleryView.swift`. Test: `GalleryDetailFitTests`, with one premade that reads nothing and one
  that reads the web.
- Get and Add widget stay side by side. Their behaviour came from Evan's note (T-10075), so I leave it alone.

The Filters sheet's button counts the whole Gallery and not the search ("Show 7 widgets"). I note it for whoever next
opens `GalleryFilters.swift`; it is too small for the list.

## Projects

**P1. A person's own work starts below the middle.**
- Seen: `documents/app/projects-page-seen/t7465-cards.png` (12-12, dark). "Plan my Home Screen / See it finished before
  you move anything" is first and largest; the first project starts at about 58 percent of the screen's height. The
  filter chips show with only two projects. The code still has this order.
- Problem: it hurts everyone who comes back, which is what Evan described.
- Change: before a layout exists, the card is one line, "Plan My Home Screen", 44 points high, with no drawing and no
  second sentence. Once there is a layout it keeps its small pictures, which are then the person's own. The chips show
  when at least two of their kinds exist and there are more than six projects.
- By my estimate from the code's sizes, not measured, this gives back about 75 points for the card and 50 for the chips.
- Files: `Layouts/HomeScreenRow.swift`, `Projects/ProjectBrowser.swift`. Test: `HomeScreenRowShelfTests`; a UI test with
  two projects and no layout, where the first project's top is in the upper half on the iPhone 17e, and the builder
  writes down where it lands on the small iPhone.

The Home Screen layout screen has two + buttons and two "..." menus
(`pywidget/docs/evidence/T-7718/iphone-17e-layout-projects-default-light.png`, 12-22). T-12034 is changing the room on that
screen, so I would look again after it and plan nothing now.

## The editor

Nothing new. The stand-alone editor has a trash can beside Run that clears the console, where most people would read
"delete this file" (`documents/app/editor-settings-seen-light.png`, 12-07, and the code). T-11881 removes this editor. If
that is put off, move Clear into the console's own bar.

## Settings

**<span title="The rule that decides whether an idea gets two blind graders now, waits (park), or stops.">T1</span>. The thing a new person needs is buried, and two groups hold one row each.**
- Seen: `pywidget/app-guide-shots/swiss-settings-top-light.png` (11-29) and the code, which is newer.
- Problem: Edit with AI, which Evan calls "an ever-present feature of the app", is the last row of Editor, below Indent
  and Line numbers. Help and Python are groups of one row each.
- Change: Edit with AI is its own group, first. Packages joins Editor. "Show the tour again" joins About.
- Files: `pywidget/docs/design/ide/draw_settings.py`, `pywidget/ios/App/Settings/settings-strings.json` (made by
  `pywidget/ios/scripts/export_settings_strings.py`, never by hand), `Settings/SettingsView.swift`. Test:
  `SettingsUITests`, `AIEditSettingsUITests`.
- Taking the Pro group out is T-10025.

## Words

**W1. One thing has several names.**
- Seen: code. "Centred", "Centered" and "Centre" are three spellings of one choice. Alignment is Left and Right in one
  place, Start and End in another, and leading and trailing in a third. The Theme panel says "Wells". Several lines say
  "in the app" ("Estimated in the app, 1 run"), and the approved voice says "PyWidget", never "the app".
- Problem: a new person wonders whether two names are two things, and "Wells" is a designer's word.
- Change: "Centre" for the choice, everywhere; the app already spells "colour". "Left" and "Right" for what a person
  picks. "Wells" (the surface under a gauge's track and the refresh disc) becomes "Inset colour", beside "Text colour"
  and "Icon colour". Lines about PyWidget name PyWidget. Words sent to the AI are not shown and stay.
- Files: `Builder/BuilderStylePanel.swift`, `BuilderFillAndInside.swift`, `BuilderRowFacts.swift`,
  `BuilderThemePanel.swift`, `BuilderPlace.swift`, `BuilderPreviewView.swift`, `NewProjectSheet.swift`;
  `Editor/LaneReadout.swift`; `pywidget/ios/Localization/Localizable.xcstrings`. Test: a check that these words are not in
  the Builder's shown strings.

## The refresh button's words (T-12352)

**Decision: change it. A Button that refreshes may carry words, an icon or layers of its own, like any other Button. The
Refresh button in the widget's corner keeps its arrow alone.**

There are two things today, and they look the same:


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: The refresh button&#x27;s words (T-12352), scrolls sideways" style="--tw:1115px" markdown="1">

| | What it is | Today | After |
| --- | --- | --- | --- |
| Refresh button | The small one in the corner, there by default (Evan, 12-01) | An arrow | An arrow. No change |
| Button, with the action Refresh | Any button a person adds | An arrow, whatever it is given | What it is given; the arrow when it is given nothing |

</div>


**Why.**

1. The Builder asks for something and throws it away. A Button's panel has a Words field; with Refresh the words are
   saved, and only VoiceOver reads them. The panel needs a note to excuse this. The Builder should draw what it is told.
2. The rule was ours, not an Investor's and not a limit of iOS: "One name, one glyph, one behaviour, so a person learns
   it once" ([`states/state-spec.md`](state-spec.html), section 10). The reason is good, and the corner button still serves it.
3. It reads better. The Die's button is labelled "Roll" in our own file and draws an arrow. "Roll" is what a tap does.

**What stays.** Lock Screen sizes take no tap yet, so nothing changes there. VoiceOver reads the words, or "Refresh" when
there are none. A tap does exactly what it did. The design file does not change. In the compiled tree a refresh button is
already a Button with one child, the arrow; now the child may be something else, and the renderer draws the disc and arrow
only when the child is the arrow. An older PyWidget ignores the child and draws the arrow. The builder checks the tree's
schema test (`ViewTreeSchemaTests`) agrees that no new version is needed.

**With it.** A new Button from Add starts with the action Refresh and no words, so it is a second arrow beside "Refresh
button". It should start with the word "Refresh". It is then true, visible, and plainly the thing to edit.

**Before it is merged,** list every bundled design that has a Button with the action Refresh and words, and look at each
one: its look will change. I found one, the Die in `ready.py`, by reading; the build must check with a script.

- Files: `pywidget/python/pywidget_ui/__init__.py`, `pywidget/python/pywidget_builder/blocks/button.py`,
  `pywidget/ios/Shared/TreeView.swift`, `Builder/BuilderPalette.swift`, `Builder/BuilderButtonFunctions.swift`,
  `Builder/BuilderMoves.swift`, [`states/state-spec.md`](state-spec.html) section 10, `documents/app/builder-blocks.md`.
- Test: a compiler test for words, icon, layers and nothing; `RefreshButtonNameTests` for the spoken name; `RefreshTapTests`
  that a labelled one still refreshes; a picture of the Die.

## In order

The most helpful first. Paths are under `pywidget/ios/App` unless they say otherwise; each finding above has the full list
and the test. "Waits for" names only what must land first for the change to make sense; "Now" means nothing must. Sharing
a file is not waiting, and is listed under the table.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: In order, scrolls sideways" data-n="1" style="--tw:1084px" markdown="1">

| # | Change | Files | Size | Waits for |
| --- | --- | --- | --- | --- |
| 1 | The widget has an edge on the stage (C1) | `Builder/BuilderCanvasView.swift` | Small | Now |
| 2 | "Shared with people" opens its form on an iPhone (C2) | `Builder/BuilderCanvasView.swift` | Small | Now |
| 3 | An open layer starts with what it shows, not its name (L1) | `Builder/BuilderLayerRow.swift` | Medium | Now |
| 4 | Advanced in closed groups, the look first (S1) | `Builder/BuilderLayerRow.swift`, `BuilderRowFacts.swift` | Medium | Now |
| 5 | Projects come first on Projects (P1) | `Layouts/HomeScreenRow.swift`, `Projects/ProjectBrowser.swift` | Small | Now |
| 6 | A Button that refreshes shows its words; a new one says "Refresh" (T-12352) | `Shared/TreeView.swift`, `pywidget_ui`, `blocks/button.py`, three Builder files | Medium | T-10088 (the function a refresh button runs) |
| 7 | Add is shorter: the seven patterns in one row, no "Also", no code names (A1) | `Builder/BuilderAddPopover.swift`, `BuilderAddComponents.swift`, `BuilderAddConnect.swift` | Medium | Now |
| 8 | Help that explains 0 goes; the rest is behind one "?" a group (S2) | `Builder/BuilderStylePanel.swift`, `BuilderLayerRow.swift` | Medium | 4 (the "?" sits on its headings) |
| 9 | The size said once, with Displays in its menu (C3, C4) | `Builder/BuilderStagePages.swift`, `BuilderDisplays.swift`, `BuilderCanvasView.swift`, `BuilderCanvasModel.swift` | Small | Now |
| 10 | Rows point right, the fold on the left (L2) | `Builder/BuilderLayerRow.swift` | Small | Now |
| 11 | No "Premade" badge under a Premades heading (G1) | `Gallery/GalleryView.swift`, `GalleryFront.swift`, `GallerySearch.swift` | Small | Now |
| 12 | The Code bar fits a small iPhone (D1) | `Builder/BuilderCodeView.swift`, `BuilderCodeFold.swift` | Small | Now |
| 13 | A widget's page says what it reads, and no rows of No (G2) | `Gallery/GalleryView.swift` | Small | Now |
| 14 | Edit with AI first in Settings, no groups of one (T1) | `Settings/SettingsView.swift`, `pywidget/docs/design/ide/draw_settings.py` | Small | T-10025 (it takes out the Pro group, first today) |
| 15 | One name for one thing (W1) | Seven Builder files, `Editor/LaneReadout.swift`, `Localizable.xcstrings` | Small | Now, but best after 8, which deletes some of these words |

</div>


**Can start today, side by side:** 1 with 2 (one file, one person); 3; 5; 7; 11; 12. No two of these share a file.

**One at a time, any order unless the table says so:**


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: In order, scrolls sideways" style="--tw:513px" markdown="1">

| File | Changes here | Open tasks that also edit it |
| --- | --- | --- |
| `BuilderCanvasView.swift` | 1, 2, 9 | T-10080, T-10081 |
| `BuilderLayerRow.swift` | 3, 4, 8, 10 | T-11475, T-12075 |
| `BuilderRowFacts.swift` | 4, 15 | T-11475, T-12075 |
| `BuilderStylePanel.swift` | 8, 15 | T-11475 |
| `BuilderStagePages.swift` | 9 | T-10088 |
| `BuilderAddPopover.swift` | 7 | T-10080, T-12003, T-12075 |
| `BuilderMoves.swift` | 6 | T-12075 |
| `BuilderCodeView.swift` | 12 | T-8083, T-10080 |
| `GalleryView.swift` | 11, 13 | T-10025 |

</div>


T-9994 adds a control to many settings; whoever builds 4 after it keeps that control on each one. T-10025 may edit any
file in the app.

**Already planned elsewhere, and left out:** the Setup tab (T-10080), the smooth swipe (T-10087), real sizes only (T-10088
and T-11887), the atomic layers design, large top buttons (T-12081), layer order (T-12074 to T-12076), new widgets that
start empty (T-6714).

**Questions for the Investors:** none.
{% endraw %}

</div>
