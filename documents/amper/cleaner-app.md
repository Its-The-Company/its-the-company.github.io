---
layout: "default"
title: "A cleaner, simpler Builder and app (T-12373)"
section: "documents"
description: "How to read it. Each finding says what it rests on. &quot;Picture&quot; is a screenshot I looked at, with its date. &quot;Code&quot; is the app&#x27;s Swift, first read on main at 3b8a828201 and checked again that evening at c8e8755fb6 (both\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/cleaner-app.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 63 · Wed Dec 23</span><span><code>pywidget/docs/design/cleaner-app.md</code></span></div><h1>A cleaner, simpler Builder and app (T-12373)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-23. A plan of 16 small changes, each drawn and each buildable alone. It also settles T-12352, whether a
refresh button may carry words ("The refresh button's words", below). Go to ["In order"](#in-order) for the list. The
numbers run to 17 because number 16 was taken out: another plan has it (P2).

**What this answers.**

- **Jeremy, #503 c7993472952 (7:59 AM ET 12-23).** Work goes to "the general nature of the Builder": "honing and
  expanding the app's capability, as well as cleaning up the UI". Single widgets are tests, not the goal.
- **Jeremy, #503 c7792628734 (9:16 PM ET 12-16).** A layer's options sit "directly under the Layer’s name, take up very
  little space (use dropdowns when you can), and be intuitive", then the data source, then advanced options. This order
  is ruled. Every change below keeps it.
- **Jeremy, #41 c6812296895 (9:09 PM ET 11-11).** "Subtitles and informational text should be eliminated on every
  page in situations in which the Investors should be able to intuit the purpose just by reading the title." He said it of
  the company's site; I use it here as a guide, not as a <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> on the app.
- **Evan, 7:40 AM ET 12-13, typed into a session (`log/rulings.md`).** "make sure that the
  Builder is friendly for a new user, so its design isn't overly complicated".
- **Evan, #325 c7249905259 (10:12 PM ET 11-28).** "deliberate and intuitive placement of buttons". On Projects: it is
  "much more likely for users to edit or preview existing projects" than to make one.

**How to read it.** Each finding says what it rests on. "Picture" is a screenshot I looked at, with its date. "Code" is
the app's Swift, first read on main at 3b8a828201 and checked again that evening at c8e8755fb6 (both 12-23). I ran no
Simulator and held no phone for this page. No change here needs a new colour, icon, voice or visual direction
(creative/approved.md).

**The drawings.** One a change, today on the left and after on the right, at the size a phone draws it. They show the
part that changes, not a whole screen, and the projects and widgets in them are made up. `cleaner-app/draw.py` draws them
and checks contrast, tap sizes and that this page shows them all; `python3 pywidget/docs/design/cleaner-app/draw.py
--check` runs it.

**Read in code and not seen.** No picture shows these as they are now, so the first step of each build is a picture of
today:

- "Shared with people" opening nothing on an iPhone (change 2). It is a reading of the code until someone taps it.
- The Name field in an open layer's present panel (change 3); the picture I have, of 12-07, is of the older panel.
- The order inside Advanced options below "Size and place" (change 4) and the help sentences (change 8).
- The third line of each Connect row (change 7).
- Settings below "Python" (change 14). The newest picture is of 11-29.
- The several names for one thing (change 15).

## What a new person meets today

The parts are good and there is little to unlearn. The trouble is that everything speaks at once. A new person opens the
Builder and finds a widget with no visible edge, eight tools in one row, and the size said three times. They open a layer
and the first thing it asks for is a name. They open Advanced and get one long list with a sentence of help under many of
its settings. In the Gallery every item is marked "Premade", although every item is one. In Projects the largest thing on
the screen is an invitation to plan a Home Screen, and their own work starts below the middle.

Most of the plan is therefore removal: say a thing once, show it when it matters, and put the common choice first.

## The Builder

### The canvas

**C1. The widget has no edge.** (Hidden.)



- Picture: `reports/evidence/2026-12-22-small-iphone/file-menu-se.png` (12-22, iPhone SE, the right half) and
  `documents/app/builder-components-seen/t10481-components-pattern-figures-die-online-game.png` (12-21, iPhone 17e), both
  light. The code agrees: `BuilderCanvasWell` draws a hairline only when there is no widget to draw.
- Problem: a light widget on the light stage is invisible at its borders. A new person cannot tell how big it is, or
  whether a layer sits near the edge. It hurts everyone who starts from an empty widget in light mode.
- Change: draw the same hairline (`lineHairline`) round a drawn widget at the Home Screen sizes, in both appearances.
  Draw it where the canvas places the well, not inside `BuilderCanvasWell`: seven other files use that view, the Home
  Screen layout among them. It stays one hairline thick at any zoom. The Gallery already has its card frame. Lock Screen
  sizes stay as they are.
- Files: `Builder/BuilderCanvasView.swift`. Test: a unit test reads pixels at the edge of a white widget in light and a
  black one in dark; one screenshot of each.

**C2. "Shared with people" opens nothing on an iPhone.** (Hidden.) This is a fault, not a matter of taste.



- Code only. `BuilderSharedForm` is presented once, inside `twoColumns`, the iPad layout. `oneColumn`, which every
  iPhone uses, has no such sheet. Add > Connect > "Shared with people" closes the panel, sets `model.sharing`, and
  nothing shows it. Confirm it on a phone or in a UI test first.
- Problem: anyone on an iPhone who wants shared data taps the row, and PyWidget seems to ignore them.
- Change: attach the sheet at the view's `body`, beside the `connecting` sheet that already works in both layouts.
- Files: `Builder/BuilderCanvasView.swift`. Test: a UI test on an iPhone taps the row and finds the form; the iPad test
  still passes.

**C3. Displays stays in the tool row. I withdraw this one.** The first version of this page moved Displays (several faces
chosen by rules) into the size's menu, and said no Investor had spoken about the icon's place. That was wrong. In
Jeremy's mockup of 12-16 (`research/inbound/503/20261217T021625-1-IMG_7603.jpeg`) he crosses out the eye, Undo, Redo and
Add, and leaves Displays, Theme and light or dark. The Setup tab's design keeps those three for that reason
([`setup-tab.md`](setup-tab.html), decision 10), and it is T-10080's. The row has eight tools since T-10081 put Test in it, and by the
code's own sum they fit a 375-point iPhone. So nothing changes here.

### Sizes

**C4. The size is said three times.** (Repeated.)



- Picture: `documents/app/builder-align-seen/dawn-card-in-the-builder.png` (12-23): "Medium" with a menu, a dot, and
  "Layers at Medium" over the list.
- Problem: the name, the dots and the heading all say one fact. It costs most on a small iPhone, which has no room to
  spare.
- Change: the heading says "Layers". The size's name and the dots stay, since they are what a person taps and swipes. The
  count of layers hidden at this size stays beside the heading. If T-9994 marks settings that hold at one size only, that
  mark sits on the setting, not in the heading.
- Files: `Builder/BuilderCanvasModel.swift` (the words), `Builder/BuilderLayerRow.swift` (the heading). Test:
  `BuilderLayerListUITests` reads the heading, and looks for "Layers at Small" today.
- The swipe itself is T-10087 and which sizes appear is T-10088. Nothing is planned for either here.

### Layers

**L1. An open layer asks for its name first.** (Repeated.)



- Code, and an older picture, `documents/app/builder-layers-seen/row-open-in-place.png` (12-07; since T-10086 a layer
  opens in place of the list, under a pinned head).
- Problem: the pinned head already shows the name. Under it come a Name field and an unlabelled move cross, so a new Text
  opens with "Name" above the words it shows. It is easy to type the widget's words into the wrong field.
- Change: the Name field goes. A tap on the name in the pinned head edits it, with a pencil beside it to say so, and
  Rename in its menu does the same. The move cross goes to the pinned head's trailing side with its spoken name.
- **What does not change: the order under the head.** It is Jeremy's: the layer's own options (a Text's formatting), then
  its data source (a Text's Words, with Add data), then Advanced, as T-10085 built it. The first version of this page said
  Words should come first and called that his order. It is not, and the build must leave Words where it is.
- Files: `Builder/BuilderLayerRow.swift`. Test: `BuilderRowSettingsUITests` opens a new Text and finds no Name field, its
  options first and Words under them; rename still works by tap, by menu and by VoiceOver action.

**L2. Closed rows point the wrong way.** (Unclear.)



- Picture: `documents/app/builder-align-seen/dawn-card-in-the-builder.png` (12-23). Every row ends in `chevron.down`, and
  a container has a black triangle beside it that also points down. On iOS a down chevron means "more opens here", but
  since T-10086 a tap replaces the list, which iOS marks with `chevron.right`. The spoken hint still says "Opens its
  settings here."
- Problem: a new person cannot tell which mark opens a layer and which folds it; a VoiceOver user is told the wrong thing.
- Change: fix both marks together, or a right chevron will sit beside a right triangle. The fold triangle moves to the
  row's leading edge, before the type's tile, as an outline does. The trailing edge has only `chevron.right`. The hint
  becomes "Opens its settings."
- Files: `Builder/BuilderLayerRow.swift`, `Builder/BuilderCanvasModel.swift` (the hint). Test: a unit test for the
  symbols; a UI test folds a container and opens it, each by its own 44-point target.

### The style panel

**S1. Advanced is one long list, and the look comes near its end.** (Crowded.)



- Code (`BuilderRowAdvanced`). The order is fitting, size and place, priority, motion, when it shows, chart and board
  settings, whole-widget settings, then background, corners, outline, padding and opacity, then shadow and link.
- Problem: background, corners and padding are what a new person looks for, and they come after priority and motion.
- Change: closed groups, each one line until tapped, with its current values at the right. An empty group is left out.
  More holds priority, motion and the rare settings of one kind. The whole widget's own settings (edge to edge,
  invisible, stale after) are in its More. A group that was opened stays open for the session, as Advanced does today.
- The atomic layers design puts a System look switch first in a Progress bar's or Ring gauge's Advanced options (its step
  12b). It stays first, above these groups.
- Files: `Builder/BuilderLayerRow.swift`, `Builder/BuilderRowFacts.swift`. Test: a unit test that every control in
  `BuilderRowFacts.advanced` is in exactly one group, for every kind of layer, so nothing is lost; then
  `BuilderRowSettingsUITests`.

**S2. Help is always on.** (Crowded, unclear.)



- Code. By my count at 3b8a828201, about 55 lines of help are always shown across 23 Builder files; 12 are in the style
  panel and the layer row. One reads "Lines 0: as many as fit. Shrinks to 100 percent: never shrinks. Size 0: the text
  size's own."
- Problem: the sentence explains a coded value. The reader has to learn that 0 means automatic, three times over.
- Change, for these two files only: first delete. A field whose 0 means automatic shows "Automatic", "None" or "No
  limit" in the field, and its help line goes. What is still needed goes behind one "?" on the group's heading, never one
  per setting. Warnings and errors always stay in view. The other 21 files follow the same rule when next opened; that is
  not one session's work and is not counted below.
- Files: `Builder/BuilderStylePanel.swift`, `Builder/BuilderLayerRow.swift`,
  `pywidget/ios/Localization/Localizable.xcstrings`. Test: a unit test for the words shown at 0; a UI test opens a "?" and
  VoiceOver reads its text.

### Add Layer

**A1. The panel is long, repeats itself and changes shape.** (Crowded, repeated.)



- Picture: the 12-21 components picture named in C1. Seven pattern figures share one squiggle icon and take most of the
  screen; "Snowflake" is set on one line while its neighbours take two. The code agrees. It also has a group named "Also"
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

## The editor

There are two places to edit code: the Builder's Code view, and the older editor that stands alone.

**D1. The Code view's bar breaks on a small iPhone, and a figure is said twice.** (Crowded, repeated.)



- Picture: `reports/evidence/2026-12-22-small-iphone/file-menu-se.png` (12-22). "Run" wraps to "Ru" over "n". "Runs in
  the widget" and "Not measured yet" are followed by "Not measured yet" again. The folded preview says "drawn in 264 ms"
  (`research/inbound/503/20261217T021625-2-IMG_7604.png`, 12-16), a number for us and not for a new person.
- Problem: it hurts anyone on a small iPhone, where the main button of this view looks broken.
- Change: Run never wraps. When the bar is short of room the Read only tag drops its words and keeps its lock, then the
  file's name shortens in the middle. "Not measured yet" is said once. The drawing time leaves the folded strip; "not
  drawn" stays, because it is a state a person can act on.
- Files: `Builder/BuilderCodeView.swift`, `Builder/BuilderCodeFold.swift`, and where the words and the buttons come from,
  `Editor/EditorPanel.swift` and `Editor/LaneReadoutStrip.swift`. Test: `BuilderCodeViewUITests` on the small iPhone
  checks that Run is one line high; `BuilderCodeFoldTests` for the strip.
- The keyboard, the console and the Layers/Code toggle are T-8083. **So is Run's wrap, by itself:** T-11978, now a step of
  that line (`ops/board_notes/T-8083.md`), asks for Run on one line on the iPhone SE at the default and the largest text.
  The wrap goes with the rest of the bar, so T-12388, whose draft already mends it, builds it once. T-8083 then has only
  to look at it on the iPhone SE. If T-8083 lands first, T-12388 keeps its mend and does the rest.

**E1. The older editor has a trash can beside Run.** (Unclear.)



- Picture: `documents/app/editor-settings-seen-light.png` (12-07), and the code (`Button("Clear", systemImage: "trash")`).
- Problem: it empties the console. Beside a file's name most people would read "delete this file", and not dare tap it.
- Change: Clear, in words, moves to the console's own bar, beside the button that hides it. It shows when there is
  something to clear.
- Files: `PyWidgetApp.swift`. Test: a UI test runs a script, taps Clear and finds the console empty and the file whole.
- T-11881 removes this editor. Build this only if that is put off.

## The Gallery

**<span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G1</span>. "Premade" is on everything.** (Repeated.)



- Picture: `documents/app/gallery-seen/t8776-seen-1-front-light-default.png` and the rest of that set (12-21). Under the
  heading "Premades 23", every tile has a "Premade" badge as well. A category's results repeat the category on every row.
- Problem: a mark on every item marks nothing, and it takes the room of the item's name.
- Change: on the front, under a heading that already says Premades, tiles carry no Premade badge. In a list of one
  category, rows leave that category out. **Search keeps the badge**: Evan asked that one search shows "premades being
  designated with a badge" (#503 c7682079976, 12-13). The Page badge stays everywhere, by the same ruling.
- Files: `Gallery/GalleryView.swift`, `Gallery/GalleryFront.swift`, `Gallery/GallerySearch.swift`. Test:
  `GallerySeenUITests` for the front, `GallerySearchTests` for the badge in search.

**G2. A widget's page has an unlabelled sentence and rows that say No.** (Unclear.)



- Picture: `documents/app/gallery-seen/t8776-seen-6-detail-facts-light-default.png` (12-21). "Nothing: every move is made
  on this iPhone." stands alone; it answers a question the page never asks (what the widget uses). "Has a Page: No" fills
  a row.
- Problem: a person deciding whether to get a widget reads a sentence that makes no sense by itself, and facts about
  what is absent.
- Change: the sentence becomes a fact row, "Uses", with the value in plain words: what the widget reads and what it
  sends. A row shows only when it has something to say, so "Has a Page" appears only for Yes.
- Files: `Gallery/GalleryView.swift` (the sentence, and the words of both), `Gallery/GalleryFront.swift`
  (`GalleryFactRows`, which draws the rows and the No). Test: `GalleryDetailFitTests`, with one premade that uses nothing
  and one that reads the web.
- Get and Add widget stay side by side. Their behaviour came from Evan's note (T-10075), so I leave it alone.

The Filters sheet's button counts the whole Gallery and not the search ("Show 7 widgets"). I note it for whoever next
opens `GalleryFilters.swift`; it is too small for the list.

## Projects

**P1. A person's own work starts below the middle.** (Crowded.)



- Picture: `documents/app/projects-page-seen/t7465-cards.png` (12-12, dark). "Plan my Home Screen / See it finished before
  you move anything" is first and largest; the first project starts at about 58 percent of the screen's height. The
  filter chips show with only two projects. The code still has this order.
- Problem: it hurts everyone who comes back, which is what Evan described.
- **The Home Screen row stays first.** Jeremy chose a row pinned atop Projects (#325 c7453772040, 2:34 AM ET 12-06;
  ADR-013, decision 1). Only its height changes.
- Change: before a layout exists, the row is one line, "Plan My Home Screen", 44 points high, with no drawing and no
  second sentence. Once there is a layout it keeps its small pictures, which are then the person's own. The chips show
  when at least two of their kinds exist and there are more than six projects.
- By my estimate from the code's sizes, not measured, this gives back about 75 points for the row and 50 for the chips.
- Files: `Layouts/HomeScreenRow.swift` (the height and the drawing), `Layouts/HomeScreenRowSummary.swift` (the row's
  words, the second sentence among them), `Projects/ProjectBrowser.swift`. Test: `HomeScreenRowShelfTests`; a UI test
  with two projects and no layout, where the first project's top is in the upper half on the iPhone 17e, and the builder
  writes down where it lands on the small iPhone.

**P2. The Home Screen layout has two plus buttons and two "..." menus. It is planned elsewhere, so change 16 is out.** The
final Home Layout Designer (T-12395, [`pywidget/docs/design/home-layouts-final.md`](home-layouts-final.html)) plans the same thing as step 2 of its
build order: one plus, one More menu, Add Page in words after the page buttons, and Remove Page 1 in More. Its section 2
has the drawing, `home-layouts-final/02-one-tab.svg`. Build it from there. Its row on Projects is change 5's one line, and
it waits for that.

## Settings

**<span title="The rule that decides whether an idea gets two blind graders now, waits (park), or stops.">T1</span>. The thing a new person needs is buried, and two groups hold one row each.** (Hidden.)



- Picture: `pywidget/app-guide-shots/swiss-settings-top-light.png` (11-29), and the code, which is newer.
- Problem: Edit with AI, which Evan said "should be an ever-present feature of the app" (#503 c7641743981, 12-11), is
  the last row of Editor, below Indent Width and Line Numbers. Help and Python are groups of one row each.
- Change: Edit with AI is its own group, first. Packages joins Editor. "Show the tour again" joins About.
- Not in the drawing, and left where they are: the Backup group, Developer mode in test builds, and the shared data
  group, which shows only in a build that carries it.
- Files: `pywidget/docs/design/ide/draw_settings.py`, `pywidget/ios/App/Settings/settings-strings.json` (made by
  `pywidget/ios/scripts/export_settings_strings.py`, never by hand), `Settings/SettingsView.swift`. Test:
  `SettingsUITests`, `AIEditSettingsUITests`.
- Taking the Pro group out is T-10025.

## Words

**W1. One thing has several names.** (Unclear.)



- Code. "Centred", "Centered" and "Centre" are three spellings of one choice. A text's alignment is Left and Right, and
  Fill the Width says "Content at the Start" and "Content at the End" for the same two sides. The Theme panel says
  "Wells". Many lines say "the app" ("Estimated in the app, 1 run", "Opens the app.", "changed outside the app"), and the
  approved voice says "PyWidget", never "the app".
- Problem: a new person wonders whether two names are two things, and "Wells" is a designer's word.
- Change: "Centre" for the choice, everywhere; the app already spells "colour". "Left" and "Right" for what a person
  picks. "Wells" (the surface under a gauge's track and the refresh disc) becomes "Inset colour", beside "Text colour"
  and "Icon colour". Lines about PyWidget name PyWidget. Three things stay: "Start" and "End" where they mean the
  beginning and the end (a cut text, a stretch of video), the words a person's data must hold ("leading, center or
  trailing"), and words sent to the AI, which nobody is shown.
- Files, all found by a search of the shown strings on 12-23. In `Builder/`, for Centre, Left, Right and Inset colour:
  `BuilderStylePanel.swift`, `BuilderFillAndInside.swift`, `BuilderThemePanel.swift`. For "the app": `BuilderPlace.swift`,
  `BuilderPreviewView.swift`, `NewProjectSheet.swift`, `BuilderPalette.swift`, `BuilderSharedData.swift`,
  `BuilderRename.swift`, `BuilderDraft.swift`, `BuilderKeep.swift`. Then `Editor/LaneReadout.swift` and
  `pywidget/ios/Localization/Localizable.xcstrings`. `BuilderRowFacts.swift` already says "Centre" and needs nothing.
- Test: a check that these words are not in the Builder's shown strings. `BuilderKeep.swift` keeps its words outside
  `Localizable.xcstrings`, so the check has to read the Swift as well. `BuilderProducts.swift` holds one more "The app",
  which stays: it is a line PyWidget once wrote into people's files, kept so that it can be found and taken out.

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

**What stays.** On the Lock Screen the button keeps its arrow, whatever words it is given. (When this was written it took
no tap there; since T-4433, 12-27, a tap on it runs the widget in Circular and Rectangular.) VoiceOver reads the words, or "Refresh" when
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

The most helpful to a new person first. Each finding above has the drawing, the full list of files and the test. Paths
are under `pywidget/ios/App` unless they say otherwise. "Waits for" names only what must land first for the change to make
sense; "Now" means nothing must. Sharing a file is not waiting, and is listed under the table. "Built by" is the board
line that carries it. Board lines name these numbers, so the numbers stay: there is no 16 (P2), and 17 was added last and
helps least.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: In order, scrolls sideways" data-n="1" style="--tw:1168px" markdown="1">

| # | Change | Files | Size | Waits for | Built by |
| --- | --- | --- | --- | --- | --- |
| 1 | The widget has an edge on the stage (C1) | `Builder/BuilderCanvasView.swift` | Small | Now | T-12389 |
| 2 | "Shared with people" opens its form on an iPhone (C2) | `Builder/BuilderCanvasView.swift` | Small | Now | T-12389 |
| 3 | An open layer starts with its options, its name edited in the head (L1) | `Builder/BuilderLayerRow.swift` | Medium | Now | T-12386 |
| 4 | Advanced in closed groups, the look first (S1) | `Builder/BuilderLayerRow.swift`, `BuilderRowFacts.swift` | Medium | Now | T-12386 |
| 5 | Projects start higher; the Home Screen row stays first, one line high (P1) | `Layouts/HomeScreenRow.swift`, `HomeScreenRowSummary.swift`, `Projects/ProjectBrowser.swift` | Small | Now | T-12387 |
| 6 | A Button that refreshes shows its words; a new one says "Refresh" (T-12352) | `pywidget/ios/Shared/TreeView.swift`, `pywidget_ui`, `blocks/button.py`, three Builder files | Medium | T-10088 (the function a refresh button runs) | T-12492 |
| 7 | Add is shorter: the seven patterns in one row, no "Also", no code names (A1) | `Builder/BuilderAddPopover.swift`, `BuilderAddComponents.swift`, `BuilderAddConnect.swift` | Medium | Now | T-12388 |
| 8 | Help that explains 0 goes; the rest is behind one "?" a group (S2) | `Builder/BuilderStylePanel.swift`, `BuilderLayerRow.swift` | Medium | 4 (the "?" sits on its headings) | T-12607 |
| 9 | The size said once (C4) | `Builder/BuilderCanvasModel.swift`, `BuilderLayerRow.swift` | Small | Now | T-12389 |
| 10 | Rows point right, the fold on the left (L2) | `Builder/BuilderLayerRow.swift`, `BuilderCanvasModel.swift` | Small | Now | T-12386 |
| 11 | No "Premade" badge under a Premades heading (G1) | `Gallery/GalleryView.swift`, `GalleryFront.swift`, `GallerySearch.swift` | Small | Now | T-12387 |
| 12 | The Code bar fits a small iPhone (D1) | `Builder/BuilderCodeView.swift`, `BuilderCodeFold.swift`, `Editor/EditorPanel.swift`, `LaneReadoutStrip.swift` | Small | Now | T-12388 |
| 13 | A widget's page says what it uses, and no rows of No (G2) | `Gallery/GalleryView.swift`, `GalleryFront.swift` | Small | Now | T-12387 |
| 14 | Edit with AI first in Settings, no groups of one (T1) | `Settings/SettingsView.swift`, `pywidget/docs/design/ide/draw_settings.py` | Small | T-10025 (it takes out the Pro group, first today) | T-12608 |
| 15 | One name for one thing (W1) | Eleven Builder files, `Editor/LaneReadout.swift`, `Localizable.xcstrings` | Small | Now, but best after 8, which deletes some of these words | T-12609 |
| 17 | Clear sits with the console, in words (E1) | `PyWidgetApp.swift` | Small | Only if T-11881 is put off | None yet |

</div>


**Where the builds stand, 12-23.** None of the 16 is on main. T-12386, T-12387 and T-12388 have drafts in copies of their
own, which their board notes name. T-12607 (change 8), T-12608 (14) and T-12609 (15) were added to the board that evening.
**Two lines were cut from the first version of this page and follow this one instead:** T-12386 (a Text's Words stay under
its options, L1) and T-12389 (Displays stays in the tool row, C3). Idris sent both corrections to the board the same
evening. T-12609's Targets still need `BuilderKeep.swift` (W1).

**Can be built side by side:** 1 with 2 (one file, one person); 3; 5; 7; 11; 12. No two of these share a Swift file.
Most add or change words, so they meet in `Localizable.xcstrings`.

**One at a time, any order unless the table says so.** The open tasks are the ones whose Targets on the board named the
file on 12-23; the board is the list to trust.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: In order, scrolls sideways" style="--tw:627px" markdown="1">

| File | Changes here | Open tasks that also edit it |
| --- | --- | --- |
| `BuilderCanvasView.swift` | 1, 2 | T-6858, T-7890, T-8248, T-10076, T-10080, T-10087, T-10088, T-10580, T-11846, T-12000, T-12062, T-12076, T-12077 |
| `BuilderLayerRow.swift` | 3, 4, 8, 9, 10 | T-8082, T-9934, T-9994, T-10076, T-10088, T-11475, T-11483, T-11806, T-11845, T-11847, T-12061, T-12075, T-12076, T-12283 |
| `BuilderRowFacts.swift` | 4 | T-7810, T-9934, T-10088, T-11475, T-11845, T-12027, T-12061, T-12075 |
| `BuilderStylePanel.swift` | 8, 15 | T-7810, T-7909, T-9994, T-11475, T-11481, T-11805, T-11847, T-12340, T-12341 |
| `BuilderAddPopover.swift` | 7 | T-10080, T-11475, T-11691, T-11844, T-11845, T-12003, T-12075 |
| `BuilderMoves.swift` | 6 | T-9994, T-10088, T-11844, T-12074, T-12075 |
| `BuilderPalette.swift` | 6, 15 | T-6857, T-6858, T-7890, T-8082, T-9934, T-9994, T-10088, T-11475, T-11805, T-11892, T-12061, T-12062 |
| `BuilderCodeView.swift` | 12 | T-7805, T-8083, T-8092, T-10080, T-11878, T-11881 |
| `BuilderSharedData.swift` | 15 | T-7996, T-12061 |
| `BuilderRename.swift` | 15 | T-6732, T-11473, T-11807, T-11848 |
| `BuilderDraft.swift` | 15 | T-10080, T-10088, T-11839 |
| `BuilderKeep.swift` | 15 | T-11842 |
| `GalleryView.swift` | 11, 13 | T-8777, T-8862, T-11981 |
| `GalleryFront.swift` | 11, 13 | None |

</div>


`BuilderCanvasModel.swift` (9 and 10, a line of words each) is in more than twenty open tasks. T-9994 adds a control to
many settings; whoever builds 4 after it keeps that control on each one. T-10025 may edit any file in the app.

**Already planned elsewhere, and left out:** the Setup tab and what its tool row shows (T-10080), the smooth swipe
(T-10087), real sizes only (T-10088 and T-11887), the atomic layers design, large top buttons (T-12081), layer order
(T-12074 to T-12076), new widgets that start empty (T-6714), and the Home Screen layout's own page, its plus and its menu
(T-12395, [`home-layouts-final.md`](home-layouts-final.html)).

**Questions for the Investors:** none.
{% endraw %}

</div>
