---
layout: "default"
title: "The Projects page, second pass: Evan&#x27;s answers drawn, and every flow the build needs (T-7465)"
section: "documents"
description: "He also said that folders show no previews, only projects do. Sorting applies to folders and projects, by Last updated, Name, Failing (widgets whose recent runs aren&#x27;t passing) and Date made, each ascending or\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/projects-page-2.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 46 · Sun Dec 6</span><span><code>pywidget/docs/design/projects-page-2.md</code></span></div><h1>The Projects page, second pass: Evan's answers drawn, and every flow the build needs (T-7465)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-06, from 12:21 AM ET (by `date`). Board line T-7465. This is a design document; nothing in it is built
yet. It follows `documents/app/projects-page.md` (the first doc, frames 01 to 10). Pernille holds that file for the
build, so it is not changed here. Where the two disagree, this doc and the redrawn frames win.

**What this answers.** an Investor answered the first doc's five open questions on #325 (c7452105643, 12:13 AM ET on
12-06). These are his answers as given to me with the task:

1. Folders are kept by the app only.
2. One filter chip at a time, for now.
3. Parts nobody has opened are drawn in the background from saved sample data, never from the network. If that is
   hard, it is acceptable not to draw parts that have never run.
4. A Compact list view is in 1.0, with a toggle between standard and Compact.
5. Nested folders are allowed.

He also said that folders show no previews, only projects do. Sorting applies to folders and projects, by Last
updated, Name, Failing (widgets whose recent runs aren't passing) and Date made, each ascending or descending.

**How the frames are made.** `projects-page/draw.py` (the first doc's script, extended) writes all 25 frames. They are
plain geometry and text: no image model, nothing downloaded or traced, and system font names only (SF Pro, New York,
SF Mono). The icons are stand-in paths; the build uses SF Symbols. `python3 draw.py --check` passes: every frame is
well-formed SVG with a size and viewBox, matches the script byte for byte, embeds and links nothing, and names only
system fonts. Every text colour reaches 4.5:1 on its ground (the lowest is 4.65:1, the accent on the tab bar's chosen
key). The look is Swiss, the approved default (`creative/approved.md` item 10), in dark, with frame 09 also in light.
No colour, face or component is new. The Failing badge is the accent pill that the chips already use, with
a warning mark and a word. Frame 23's three screens are drawn after `builder-layout-2` frame 31 and
`builder-code-view` frame 08, simplified. The projects and their code are made up.

## What changed from the first doc


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: What changed from the first doc, scrolls sideways" style="--tw:1108px" markdown="1">

| Area | First doc | Now | Frames |
|---|---|---|---|
| Folders | Tiles with small drawings of what is inside | **Rows with no previews**: the folder symbol, its name, what it holds ("2 projects · 1 folder"), "1 failing" in the accent when something inside fails, and a chevron. The rows are the same in both views | 01, 07, 10, 11 (tiles redrawn as rows) |
| Nesting | One level (open question 5) | **Folders inside folders, at any depth.** A folder's page lists its own folders first. A path under the title links to every folder above it, and Back goes up one level | 07, 13, 24, 25 |
| Moving | A flat sheet of folders | **A tree sheet**, with nested folders indented under their parent. A folder can be moved the same way; it can't go into itself or into a folder inside it | 06 (redrawn), 14 |
| Deleting a folder | Its projects go back to Projects | **Its projects and its folders move up one level**, to the folder that held it. No project is deleted | 16 |
| Sorting | Last edited, Name, Date made, with no direction; folders always by name | **Last updated, Name, Failing, Date made, each with two orders**, and the same order for folders. "Last edited" is renamed Last updated, which is Evan's word | 04 (redrawn), 12 |
| Failing | A card state, "Last run didn't finish" | **The Failing badge** on a card or Compact row, "n failing" on a folder row, and a sort key | 09 (redrawn), 11, 12 |
| Views | Cards only (open question 4) | **Standard (cards) and Compact (rows)**, chosen with a two-segment toggle at the right of every list head | 11; the toggle is in every list frame |
| Tapping a card | Opens the project's page, or its one part | A widget project opens **in the Builder, already editing**. A project with only a Page opens **on that Page**, and a project with only a script opens **in the code panel** | 23 |
| The card's menu | Open, Move to Folder, Rename, Export, Delete | **Project Page, Move to Folder…, Rename, Duplicate, Export Project…, Delete**, with the confirmation | 17, 18, 19 |
| Several at once | "Select in More", not drawn | **Select mode** with Move… and Delete, and one confirmation that names the projects | 20, 21 |
| After a move | Not drawn | **A note with Undo** | 22 |
| Search | Projects only; in a folder, that folder only | Finds **folders too**. In a folder it covers that folder **and the folders inside it**. Each result names where it is | 24 |
| Drawing unopened parts | Builder widgets with saved samples only | **Any widget or Page whose data has saved samples**, with the network off for that run. Evan's fallback applies if this is hard | 09 (a new state) |
| iPad drag | One card onto a folder tile | Onto a folder row; **several chosen cards at once**. Holding over a folder opens it, so nested folders can be reached, and dropping on the path moves cards up | 10 (redrawn), 25 |

</div>


Frames 02, 03, 05 and 08 had no conflict. The script wrote them again: 02 and 08 are byte for byte the same, 03 and
05 show the new list head, and 03 shows Step goal's Failing badge.

## The frames

### Redrawn, names kept (01 to 10)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Redrawn, names kept (01 to 10), scrolls sideways" data-n="1 2 3" style="--tw:198px" markdown="1">

| 01 Cards, folder rows | 04 Sorting with order | 06 Move, as a tree |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Redrawn, names kept (01 to 10), scrolls sideways" data-n="1 2 3" style="--tw:198px" markdown="1">

| 07 A folder's page | 09 Card states | 10 iPad |
|---|---|---|
|  |  |  |

</div>


### New (11 to 25)


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: New (11 to 25), scrolls sideways" data-n="1 2 3" style="--tw:212px" markdown="1">

| 11 Compact | 12 Sorted by Failing | 13 A folder in a folder |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 5: New (11 to 25), scrolls sideways" data-n="1 2 3" style="--tw:226px" markdown="1">

| 14 Moving a folder | 15 A folder's menu | 16 Deleting a folder |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 6: New (11 to 25), scrolls sideways" data-n="1 2 3" style="--tw:233px" markdown="1">

| 17 A card's menu | 18 Deleting a project | 19 Rename and Duplicate |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 7: New (11 to 25), scrolls sideways" data-n="1 2 3" style="--tw:205px" markdown="1">

| 20 Select | 21 Deleting several | 22 After a move |
|---|---|---|
|  |  |  |

</div>



<div class="tbl" role="region" tabindex="0" aria-label="Table 8: New (11 to 25), scrolls sideways" data-n="1" style="--tw:73px" markdown="1">

| 24 Search finds folders |
|---|
|  |

</div>






## What the page does now

### Two views, one toggle (frames 01, 11)

- **Standard** is the cards. **Compact** is one 64 pt row per project: its first part fitted in a 48 pt square on
  the card's field (a script shows the code tile), its name, the card's line, and the Failing badge at the right.
  The square shows no corner marks, because the words and the badge carry the state at that size.
- **The toggle** is a two-segment control (cards, list) at the right of every list head, beside the sort button. It
  is one setting for the whole app, kept between launches, as the sort is. It applies to Projects, to every folder,
  and to search and chip results.
- **Folder rows are the same in both views.**
- On iPad, Compact shows rows in two columns in landscape and one in portrait, by width.

### Sorting (frames 04, 12)

- **The button in the list head** shows the key and an arrow for the order ("Last updated ↓"). Its menu has the four
  keys, then ORDER with the two orders the chosen key offers:


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: Sorting (frames 04, 12), scrolls sideways" style="--tw:683px" markdown="1">

  | Key | What it sorts by | Orders (the first is the default) |
  |---|---|---|
  | Last updated | A project's newest file change, as the listing reads it. For a folder, the newest of everything inside it, or its creation date when empty | Newest first, Oldest first |
  | Name | The names, compared as Finder compares them (case and accents ignored, numbers in number order) | A to Z, Z to A |
  | Failing | Failing projects first, the newest failure first; the rest by Last updated. A folder ranks by how many failing projects it holds, at any depth | Failing first, Failing last |
  | Date made | A project folder's creation date, or the date a folder was made in the app | Newest first, Oldest first |

</div>


- Choosing another key sets that key's default order. Choosing the key already in use flips the order, as Files
  does.
- **Folders keep their own section above the projects**, sorted by the same key and order.
- **Failing, defined:** a widget is failing when its latest run, on the Home Screen or in the app, didn't finish
  (an error, the time limit or the memory limit). This comes from the widget's `status.json`, as the project page
  reads it today, and the next run that passes clears it. A project is failing when any of its widgets is. Pages and
  scripts don't count, because they don't run on a schedule. The card says when it started and which widget failed:
  "Failing since 7:40 AM · Stretch didn't finish".

### Folders, nested (frames 05, 06, 07, 13 to 16, 22, 24)

- **Kept by the app only** (answer 1, the first doc's recommendation): `folders.json` beside `projects.json`. Each
  folder has an ID, a name, a parent folder ID (none at the top level) and its creation date. Each project's place
  is its folder ID, keyed by project ID. Nothing moves on disk.
- **A folder's page** (frames 07, 13) has Back to the folder it is in, the inline title, and a **path row** under the
  bar. Each folder above is a link in the accent, and the current one is in the second text. A long path drops the
  middle folders as "…". Then come its search and chips, its folders as rows (FOLDERS, with New Folder), and its
  projects. + makes a project in this folder. More holds New Folder, Select, Rename Folder, Move Folder… and Delete
  Folder.
- **There is no depth limit.** Names are unique among the folders in one place, ignoring case. A clash says "A
  folder named "Hikes" is already here." in place of creating or renaming.
- **Moving** (frames 06, 14): the sheet lists every folder as a tree, opened along the path to where the item is now,
  with the rest closed until tapped. "Here now" marks the current place. For a folder, the folder itself and every
  folder inside it are greyed, because a folder can't go into itself. New Folder… in the sheet makes the new folder
  inside the place shown, then moves the item into it.
- **A folder's menu** (frame 15), from a touch and hold on its row, or More on its page: Rename Folder, Move to
  Folder…, New Folder Inside, Delete Folder.
- **Deleting a folder** (frame 16) deletes no project. Its projects and its folders move up into the folder that held
  it, or to Projects. The question names them.
- **After any move or folder deletion** (frame 22), a note says what happened ("Moved 2 projects to Work"; "Deleted
  "Outdoors""), with **Undo**, for 4 seconds over the tab bar. VoiceOver reads it. Undo puts each item back where
  it was. These changes touch only `folders.json`, so Undo is cheap.

### Tapping a card (frame 23)

- **A project with a widget opens its first widget in the Builder, already editing**, on Layers. This is
  `builder-layout-2` frame 31's state, the pencil already tapped. A widget written in code opens with Code chosen
  and Layers locked (`builder-code-view` frame 09). Save and Discard return to Setup, as T-7446 builds them, and
  Setup's Back returns to the list the card was in.
- **A project with only a Page** (one or more) opens its first Page full screen (`ProjectPageScreen`), as today.
- **A project with only scripts** opens the code panel with nothing above it (`builder-code-view` frame 08), on its
  first script.
- **A tap on one of a card's drawings opens that part**: the second widget in the Builder, or a Page on its page. A tap
  anywhere else on the card opens the first part, in the order above. In Compact, the whole row opens the first part.
- **Unchanged:** a Pro-locked copy shows the Pro screen; a missing project opens its Missing page; Examples stays
  after the projects.
- **The project's page** (all its parts, its settings) is now reached with Project Page in the card's menu, because
  a tap no longer lands there.

### A card's menu, Rename, Duplicate, Delete (frames 17, 18, 19)

- **Touch and hold** <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lifts</span> the card, or the Compact row, and gives: Project Page, Move to Folder…, Rename, Duplicate,
  Export Project…, then Delete in the accent. Each is also a VoiceOver action.
- **Rename** is today's alert ("Rename Project", Cancel, Rename), with the name in the field.
- **Duplicate** copies the project under the first free name, "<name> 2", then 3, and so on, as Files does. The copy
  goes into the same app folder with a new project ID. Its widgets are new ones, so the original's Home Screen
  widgets keep showing the original. Its drawings are copied in the cache, so the copy's card is never blank. The
  note "Duplicated as "Word of the day 2"" has no Undo, because Delete removes the copy.
- **Delete** asks first, in today's words (`ProjectsView`): "Delete "name"?", "Its files are deleted from this
  device. This can't be undone.", Delete Project.

### Select mode (frames 20, 21, 22)

- **It starts** from Select in More (on Projects or in a folder), or from Choose Projects… in an empty folder (frame
  08). The bar reads Select All, "n Selected" and Done. The tab bar gives way to a bar with **Move…** and **Delete**,
  both dimmed until a project is chosen.
- **Each card shows a circle** at the field's top right (in place of the Failing badge while selecting). A chosen
  card's top rule turns to the accent. In Compact, the circle sits at the row's left.
- **Only projects can be chosen.** Folder rows are hidden while selecting, because folders have their own menu.
  Select All chooses every project listed, after the chip and the search.
- **Move…** opens the Move sheet for all of them. **Delete** asks once and names them (frame 21). Either action ends
  Select mode, and a move shows the Undo note (frame 22).

### Search and chips with nested folders (frames 02, 03, 24)

- **Search matches folder names and project names** (anywhere in the name, ignoring case and accents). It lists
  FOLDERS first, then projects. Each result names where it is: "In Outdoors", "In Outdoors › Hikes".
- On Projects, search covers everything. **In a folder, it covers that folder and every folder inside it.**
- **One chip at a time** (answer 2). A chip other than All lists the matching projects from this place and every
  folder inside it as one list, each naming its folder, with no folder rows (frame 03).

### Drawing parts nobody has opened (answer 3; frame 09)

- **Widgets and Pages are both drawn from saved samples**, whether made in the Builder or in code. Each data function
  is given its saved sample (`samples/<name>.json`, T-6081) in place of a live call, with **the network off for that
  run**. If the runner can't refuse network calls yet, that is a flag to add. The first doc's limits still hold:
  on-screen cards only, one at a time, below the person's own runs, after a second without scrolling, within the
  preview's 2 s budget, and cancelled when the card scrolls away.
- **Such a drawing carries the Sample mark** and the line "drawn from saved samples · not opened" (frame 09's new
  state). It is replaced the first time the part is drawn for real.
- **"Not drawn yet" remains** for a part whose data has no saved sample, or one that fails or reaches for the network
  in that run.
- **If this is hard** (step 8 below), Evan accepts leaving parts that never ran undrawn. The page works without it.

### iPad (frames 10, 25)

- Folder rows go three across; cards three to a row in landscape; Compact rows two columns.
- **Drag** a card, a Compact row, or several chosen ones (a stack with a count). Dropping on a folder row moves them,
  and the row is ringed in the accent while they are over it. **Holding over a folder for a second opens it**, as
  Files does, so a nested folder can be reached. **Dropping on a folder in the path** moves them up. A folder row can
  be dragged onto another folder, by frame 14's rules. Every move shows the Undo note. ⌘F goes to search.

### Accessibility, added to the first doc's

- **The sort button** reads "Sort: Last updated, newest first". **The toggle** is a segmented control named "View",
  with Cards and Compact.
- **A folder row** reads "Outdoors, folder. 2 projects, 1 folder, 1 failing." **The path's folders** are buttons.
- **The Failing badge** is part of the card's spoken words ("Failing since 7:40 AM"), never only a colour.
- **Select mode's circles** carry the selected trait. **Drag has a menu path:** Move to Folder does everything a drag
  does.
- **Notes with Undo** are announced, and Undo is also an action on the announcement.

## Names for the build (proposals)


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: Names for the build (proposals), scrolls sideways" style="--tw:804px" markdown="1">

| Control | Identifier *new* | SF Symbol |
|---|---|---|
| View toggle | `projects.view` (`.cards`, `.compact`) | `rectangle.grid.1x2`, `list.bullet` |
| Sort button and menu | `projects.sort`, `projects.sort.key.<lastUpdated/name/failing/dateMade>`, `projects.sort.order.<first/second>` | `arrow.down`, `arrow.up`, `checkmark` |
| Folder row | `projects.folder.<id>` | `folder`, `chevron.right` |
| Path | `projects.path.<n>` | none |
| Failing badge | `projects.card.failing` | `exclamationmark.triangle.fill` |
| Card menu | `projects.card.menu.<projectPage/move/rename/duplicate/export/delete>` | `doc.text`, `folder.badge.plus` (move), `pencil`, `plus.square.on.square`, `square.and.arrow.up`, `trash` |
| Folder menu | `projects.folder.menu.<rename/move/newInside/delete>` | `pencil`, `folder`, `folder.badge.plus`, `trash` |
| Select | `projects.select`, `projects.select.all`, `projects.select.move`, `projects.select.delete` | `checkmark.circle.fill` |
| Undo note | `projects.note`, `projects.note.undo` | `checkmark` |

</div>


Idris confirms each symbol at build time. The first doc's `confirmDelete`, `projectName` and `confirmName` stay as
they are.

## Build steps, with the frames each one builds

Sizes are board steps of about 45 minutes each with its test, counted as in ADR-008 s23.7. They are estimates, not
measurements. The date effect is Ines's to estimate, and nothing here moves `ops/milestones.json`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: Build steps, with the frames each one builds, scrolls sideways" data-n="1 4" style="--tw:686px" markdown="1">

| Step | What | Frames | Size |
|---|---|---|---|
| 1 | The listing of every project's parts, dates and Failing (from `status.json`), off the main thread | 09, 12 | 2 |
| 2 | The cards and the Compact rows, the toggle, the Failing badge, the drawings from the App Group's last trees | 01, 03, 09, 11 | 3 |
| 3 | Search (folders too, nested), the chips, the sort menu with four keys and two orders, kept in settings | 02, 03, 04, 12, 24 | 2 |
| 4 | Nested folders: `folders.json` with parents, folder rows, the folder page and its path, New Folder (Inside), the Move tree for projects and folders, the folder menu, deleting a folder upward, the empty states, the Undo note | 05, 06, 07, 08, 13, 14, 15, 16, 22 | 4 |
| 5 | Where a tap lands, the card's menu, Rename, Duplicate, Delete | 17, 18, 19, 23 | 2 |
| 6 | Select mode: choose, Move…, Delete | 20, 21, 22 | 1 |
| 7 | The preview cache and every card state (the first doc's step 5) | 09 | 2 |
| 8 | Drawing unopened parts from saved samples with the network off (Evan's answer 3; can be dropped, as he allows) | 09 | 2 |
| 9 | iPad: columns, dragging one or several, holding a folder open, dropping on the path, ⌘F | 10, 25 | 2 |
| 10 | Accessibility and the seen check on the iPhone 17e Simulator: a project's drawings, both views, a nested folder, a move with Undo, the sort by Failing, a tap into each kind of project | all | 2 |

</div>


**About 22 steps**, up from the first doc's 16 to 17. The additions are Compact, nesting, the Failing sort, Select,
Duplicate, the Undo note and the landing rules. Without step 8 it is about 20.

## Still open (small)

- **"Recent runs aren't passing."** This doc reads it as the latest run. If Evan meant more than one, for example 2
  of the last 3, only step 1's rule changes.
- **The Builder's Discard when nothing changed.** From a card, Discard returns to Setup, as T-7446 builds it. Returning
  straight to Projects would be one step shorter. That is the Builder <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>'s call ([`builder-layout-2.md`](builder-layout-2.html)), and this
  doc doesn't change it.
- **The first doc's text.** `documents/app/projects-page.md` still describes folder tiles with previews, one level
  and a sort with no order. Its frames now show the redrawn versions, under the same names. Pernille can point it
  here, or fold this in, while she holds it.
{% endraw %}

</div>
