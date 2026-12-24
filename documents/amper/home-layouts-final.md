---
layout: "default"
title: "Home layouts in their final form (T-12395)"
section: "documents"
description: "Five questions for Evan and Jeremy are at the end (&quot;Questions for the Investors&quot;). Each touches something one of them asked for or answered before, so I ask and do not decide. The third line above reopens an answer: the\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/home-layouts-final.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 63 · Wed Dec 23</span><span><code>pywidget/docs/design/home-layouts-final.md</code></span></div><h1>Home layouts in their final form (T-12395)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-23, with Wrenna (research). Evan asked for this plan on #503 (c7997260444, 9:58 AM ET, and
c7997575530, 10:07 AM ET, 12-23). It is a plan and drawings. Nothing here is built, and no app was run for it.

**The recommendation, in five lines.**

1. **One page, no tabs.** Usage goes. Steps becomes "Place It on My iPhone", a mode of the same page.
2. **A new layout is always blank,** or it comes from the Gallery. Nothing asks for a style first.
3. **Layouts are their own kind of thing in Projects:** a card you tap to open the page, a Layouts chip, the same
   search, folders and Select. Not a menu of their own.
4. **You can keep several, and one is in use:** the last one you started to place. PyWidget can't see which is on the
   phone, so it goes by what you tell it.
5. **A widget on a layout opens its project with a button, and Back returns to the layout.**



Five questions for Evan and Jeremy are at the end ("Questions for the Investors"). Each touches something one of them
asked for or answered before, so I ask and do not decide. **The third line above reopens an answer:** the company's
record of 12-06 (ADR-013) says a layout is "its own feature and not a kind of project or a tab".

**What iOS allows.** No app from the App Store can put a widget or an app icon on a person's Home Screen, move one, or
read how they are arranged. Every drawing here is a plan inside PyWidget. The person makes each move by hand, and
every screen about placing says so.

**How to read the findings.** *(code)* means I read it in the app's source and have not seen it run. *(picture)* means
I looked at a Simulator picture, named with its date. I have seen no picture of an empty layout or of today's start
question; those are code only. The widgets, names and layouts in the drawings are made up, and their style follows
`home-screen-designer/draw.py`, because [`cleaner-app.md`](cleaner-app.html) has no drawn screens to follow.

## 1. What a person comes for, and where today's designer fails

A person comes with a wish and a chore. The wish: "I want my Home Screen to look like that, with my own widgets on
it." The chore: moving the icons and widgets one at a time. PyWidget can help with the wish completely (see it finished
first) and with the chore only partly (say the next move, and tick the widgets it can see).

What we know from outside is thin. Wrenna read nine public pages on 12-23. Two makers of Home Screen tools both say
that moving icons one by one is the slow part (dailythemes.app, iconmosaicapp.com; both sell a remedy). Two of the
tools she read call the arrangement a "layout", as we do; "theme" is used for the look.

Ana has three projects: Tide, Word of the day and Trip. This is her first visit today.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What a person comes for, and where today&#x27;s designer fails, scrolls sideways" style="--tw:832px" markdown="1">

| Step | What she meets | Where it fails |
|---|---|---|
| 1. Projects | A Home Screen row above her projects: "Plan my Home Screen" (code) | Clear enough. Its place is Jeremy's answer of 12-06 |
| 2. Taps it | A question with five style names, or "An empty layout" (code) | She must choose between "Cascade" and "Few pages" before she has seen either; there are no pictures |
| 3. The page | Three parts, Layout, Usage and Steps, over a drawn phone. Two + buttons and two "…" buttons (picture: T-12034, 12-22 and 12-23) | Which + adds a widget and which a page? The largest red button is "Suggest a layout…", which moves what she has just placed |
| 4. Usage | A list of her apps, each marked Daily, Sometimes or Rarely, with "Guess from the kind of app" (picture: T-12034) | A form about her habits. It feeds only Suggest, and nothing on the page says so |
| 5. Steps | "0 of 17 steps done", and lines such as "Move Notes to page 1, row 5, place 1" (picture: T-12034) | One line for every app, in coordinates. The page that shows the answer is behind another tab |
| 6. Fixes a widget | Double tap opens its project (code). A first-time hint says so (picture: T-7718, 12-22) | After the hint is gone, nobody would guess it. Then Back goes to Projects, not to the layout (code) |
| 7. Wants a second layout | There is one layout only (code). Get in the Gallery asks "Replace your Home Screen layout?" | She has to give up the first to try another. One Undo brings it back |
| 8. Deletes a project | The question names no layout, and the cell then reads "Widget not found" with no name (code) | She can't tell what was there |

</div>


Steps 2, 4 and 5 are the ones Evan named. Steps 6 and 7 follow from there being one layout, outside Projects.

## 2. One tab: the page



The page is the whole designer. The top row is Back, the AI button, + (add a widget or an app), Undo and More. The page
buttons stay above the phone, with Add Page last, so there is one + and one "…". Jeremy asked for swiping "in addition
to clicking the buttons on the top" (c7716759662), so the buttons stay when T-9422 adds the swipe.

Under the page is one line about what is selected, with **Open**, and one button, **Place It on My iPhone**.

### Where each thing goes


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Where each thing goes, scrolls sideways" style="--tw:640px" markdown="1">

| Today | In the final form |
|---|---|
| Usage: Daily, Sometimes, Rarely for each app | **Goes.** No screen asks (question 4) |
| Usage: the guess from the kind of app | **Kept, out of sight.** Arrange for Me uses it to decide which apps sit nearest the thumb |
| Usage: Count App Open, Use counts, Forget counts | **Goes,** with its Shortcuts action (question 4) |
| Usage: Add app | **+ on the page,** where it already is |
| Suggest a layout, and the five styles | **More, Arrange for Me…** Five pictures, one tap, one Undo |
| Steps: the list | **Place It on My iPhone.** The page shows the numbers and ticks; a card says the next move |
| Steps: one line for every app | **One step for each page of apps** |
| Steps: widget steps that tick themselves, Check again, "I placed it" | **Kept.** The check runs when you come back to PyWidget |
| Steps: Show on layout | **Goes.** You are already looking at the page |
| Steps: coordinates | **VoiceOver only,** where the picture can't help |
| Guide pictures | **"Show Me Behind My Icons",** on the placing card, and still in Shortcuts |
| Start again | **More, Delete Layout…** or a new layout |

</div>


### Placing it



- The drawn example has 7 steps: a new empty page, three widgets, page 1's apps with the dock, page 2's apps, and hiding
  the old pages. Counted today's way it would have 16.
- PyWidget can see *that* a widget of a kind and size is on one of your screens, never *where*. It can't tell the Home
  Screen from StandBy (code). The card and the help say so. When iOS doesn't answer, the person taps I Placed It, as
  today.
- Apps are always ticked by the person. PyWidget can't see them.
- After a later change the button reads "Place 1 Change" and shows that step only. The app is already built for this:
  a tick is kept by place and name, so a changed cell becomes undone by itself (code).
- **The price:** grouping apps by page loses a tick for each app. If a person stops halfway through a page of apps, the
  card can't say which are left. The page's picture can.

On a small phone the drawn page and the card do not both fit. [`home-screen-designer.md`](home-screen-designer.html) already records that the 375 x
667 iPhone SE has to scroll. There the page scrolls and the card and its button stay at the foot; that has to be seen
on an SE Simulator before it is called done.

## 3. A new layout: blank, or from the Gallery



**Blank.** + on Projects opens the sheet it opens today, with one new last row, New Home Layout. It opens the blank page
at once: no name to type, no style to choose. It sits apart from the Widget, Page and Script switches because those
combine into one project and a layout doesn't. The name starts as "Home Layout" and changes under More. A layout left
empty is not kept, so looking around leaves nothing behind.



**From the Gallery.** The five layouts become a Layouts chip with a page each. Today they are a sideways <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> below
every premade (picture: `documents/app/gallery-seen/t8776-seen-1-front-light-default.png`, 12-21). **Get makes a new
layout and never replaces one,** so today's "Replace your Home Screen layout?" goes, with the single "Before" copy
behind it. As now, Get adds the premade widgets the person lacks. **Undo takes away the new layout and leaves those
widgets in Projects,** and the note says so. That is today's rule for the Gallery's layouts, "Undo never deletes a project"
(code). What changes is that Undo is there after every Get; today it is there only after a replace.

**From your own screenshots** (T-11550, Jeremy's "quick way" to say which apps you have) is not a third way to start.
It is More, Fill from Screenshots…, inside a layout that began blank. That is question 5.

## 4. Where layouts live

Three real choices, each drawn, walked by the same Ana. She has Autumn, half placed, and Work, a spare.

**A. Their own kind in Projects** (recommended; the drawing at the top of this page). A layout has a card with its pages
drawn small. One tap opens the page, not a parts list. A Layouts chip shows only layouts.

**B. A tab of their own.**



**C. A list behind today's pinned row.**



Taps from Projects, counted on the drawings:


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 4. Where layouts live, scrolls sideways" style="--tw:1067px" markdown="1">

| Ana wants to | Today | A | B | C |
|---|---|---|---|---|
| Open her first blank page | 2 | 1 by the row, 2 by + | 2 | 1 by the row |
| Come back and do the next step | 2 | 1 by the row, which opens at the placing card | 2 | 1, the same way |
| Fix a widget and return to the page | Open, then Back and the row again | Open, Back | Open, Back | Open, Back |
| Open her second layout | Not possible | 1, or 2 by the chip | 2 | 2 |
| Start another layout | Replaces the first | 2 | 2 | 2 |

</div>


**The taps don't decide it.** They are nearly equal. What decides it is this:

- **One place for what I made.** A layout is made, named, duplicated, put in a folder, backed up and deleted, like a
  project. In A it uses the search, folders, sort and Select that exist. B and C each need a second set, or go without.
- **Going back and forth.** The most common trip is from a layout to a widget's project and back. In A both are in
  Projects. In B the same project can be open under two tabs, and Back has to mean two things.
- **A tab is a permanent fourth of the bar,** for everyone, including people who come for scripts, pages or a single
  widget. We have no figure for how many of our own people would use it.

**What B does better,** plainly: a first visit is clearest there, and the pictures are largest. If home layouts were to
become the main reason people get PyWidget, B would be the right answer. Moving from A to B later is cheap, because the
layouts, their cards and their page are the same.

**What was decided before.** On 12-06 Jeremy wrote that a layout is "dissimilar in other ways" from a project and that he
was "leaning towards it being a separate feature (although perhaps not a separate tab" (c7453743699). He then picked the
pinned row (c7453772040, Q2 A). ADR-013 left out "a Layout as a kind of project" and chose one current layout "for stage
1". His words speak against B, and they sit nearer to C than to A. So A is a change to put to him, not something he
asked for. I propose it because Evan's question of 12-23 opens the place again, and because several layouts need a list,
which one pinned row does not give.

A keeps what made a layout different: its own card, page, file and chip. It sits beside projects and is **not** an output inside a project, for three reasons read in the code: a project card always
opens the parts list, export and backup leave out a project with no Python file, and an imported project gets a new
identity, which would break the layout's links.

### What A costs

- The projects list, its search, sort, folders, chips, Select and delete must learn a second kind of thing. That is
  the largest step in the build order.
- One more chip. At 390 points it is partly off the edge until you scroll; the drawing shows it so.
- With the pinned row kept, the layout in use appears twice on All: in the row and as a card.

### The pinned row

Jeremy's answer of 12-06 (c7453772040, Q2 A) pins a Home Screen row at the top of Projects. **This plan does not change
that; it asks (question 2).** Drawn as I would keep it: before any layout, one line, as T-12387 builds it; afterwards,
the layout in use, one tap from the next step. If layouts are cards, the row is no longer the only way in, so its reason
to exist becomes the next step.

### Several layouts, one in use

A person can keep several. One is in use: the last one they started to place. Its card reads "Placing, 2 of 7" and, when
every step is ticked, "Placed by you". It never says "On your iPhone" or "Active", because PyWidget can't check. Only
that layout does the following:

- feeds the tiled backgrounds (`home-screen/tiles.json`) and the Place choices in Edit Widget;
- feeds the guide picture in Shortcuts;
- keeps ticks.

Editing a spare must change none of them. That is the main risk of having several, so it has a test in step 1.

**Nobody has measured whether people want more than one.** Wrenna found one vendor that suggests a layout for work and
one for vacation, and one writer who tried six Focus modes with two pages each and went back to two. That is why it is
question 3.

## 5. A widget on a layout, and its project



- **Open** is a button for the selected widget. Double tap stays.
- It opens the same Builder, or the parts list for a widget the Builder can't edit, as today. Back names the layout and
  goes there, with the widget still selected.
- From a layout just got in the Gallery, Open works too. Today it answers "Opening is not available here." (code;
  T-9289, folded into T-9422).




<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 5. A widget on a layout, and its project, scrolls sideways" style="--tw:937px" markdown="1">

| What happens to the project | Today (code) | In the final form |
|---|---|---|
| Its design or code changes | The cell draws the new version | The same |
| It is renamed | Still found; cells hold its identity, not its name | The same |
| One of its widgets is renamed | No screen in the app does this: the Builder renames functions and layers, Projects renames projects and files. By hand in `pywidget.json`, a new title shows on the layout, and a new output name gives "Widget not found" | No new way to rename. A new title still shows. After a new output name the place is kept with the old name and Replace, and never says "was deleted" |
| Its widget no longer comes in this size | Nothing says so; the last drawing stays | "It comes in Small only now.", with Use Small |
| It is deleted | "Widget not found", no name | The question names the layouts first. The place keeps the name: "Tide was deleted", with Replace |
| It is restored from a backup | It comes back with a new identity, so the layout has lost it | Layouts are in the backup, and restore joins them again |

</div>


**Not known:** what a widget already on the Home Screen shows after its project is deleted. Its files stay in the
shared folder and it leaves the Edit Widget list (code). Step 7 has to look before it words anything about it.

A layout's cell stores the project's identity and the widget's name in the code, and no name a person would know (code).
Keeping "Tide" after Tide is gone needs a new key in the layout file, so step 7 raises the file's version.

## 6. What this does to the designer's open work

From [`home-screen-designer.md`](home-screen-designer.html): tiled backgrounds, themes and the AI for a whole Home Screen all stay. They move from
two menus to one More menu, and the AI button keeps its place in the top row.

**A gap I found:** frames 11 and 12 of that page draw a Background… screen, and Background in today's menu only shows a
sentence (code). I found no board line that builds the screen. It is step 9 below.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 6. What this does to the designer&#x27;s open work, scrolls sideways" style="--tw:960px" markdown="1">

| Line | What it is | Verdict |
|---|---|---|
| T-8653 | Tile set in the layout file | **Holds.** Each layout has its own; only the one in use writes tiles.json. Its text says the version stays 1; the build plan's later rule says a new key raises it |
| T-8655 | Place in Edit Widget, Check the join | **Changes, and goes after step 3.** Its two steps become placing cards, not lines in Steps |
| T-8656 | Measure the grid on every iPhone | **Holds** |
| T-8659 | Ask the AI for a whole Home Screen | **Holds.** Also offered on a blank page |
| T-8660 | Build the proposal with one Undo | **Holds.** Its text still names a dropped tool; Build is the person's tap |
| T-8661 | Tiled background in Builder designs | **Holds** |
| T-8777 | The Gallery as the designer's picker | **Holds, and goes first.** It is how + adds a widget |
| T-9422 | Swipe between pages, small faults | **Holds, and goes after T-8777 and before step 2,** which edits the same two files. Its opener (T-9289) leaves the line and is built in step 6, or the line could not close before step 2 |
| T-11548 | Find an app by its first letters | **Holds** |
| T-11549 | Reading test on real screenshots | **Holds.** It decides T-11550 |
| T-11550 | Start from screenshots | **Changes** to Fill from Screenshots… inside a layout (question 5) |
| T-7495 | Pages made of PyWidget widgets | **Changes.** "Keep several layouts" is done here; the rest holds, last |
| T-9392 | Three small points on open counts | **Falls away** if question 4 retires counts; otherwise holds |
| T-12207 | Bring the shown widget into view | **Falls away:** Show on layout goes in step 3 and the three parts in step 2. Its proof that the tab bar is gone, and the name clear of the clock, move to step 2 |
| T-12208 | The guess's fill, and "Not drawn yet" | **Part 1 falls away** with Usage in step 4, unless question 4 is C: then the fill is mended where the choices go. **Part 2 holds:** a widget that has run must draw on the page |
| T-8727 | Steady the guide pictures' look test | **Holds.** The guide pictures stay. Step 3 moves the way to them and step 8 takes away the Gallery's shelf, so both change this test |
| T-11380 | The guide check on the company iPhone | **Holds, best before step 3.** Its test walks today's Get and Guide pictures; after steps 3 and 8 it needs the new way |
| T-11972 | Look at the Designer and moved projects | **Holds.** Its two Designer rows (T-8658, T-8852) are looked at before step 2, or on the new page after it. The other rows don't touch this plan |
| T-12387 | Tidy Projects and the Gallery | **Holds as built, and lands before steps 2 and 5.** Its one-line row is what I drew |
| T-8853, T-8854, T-8856 | Designed icons, saving them, the phone check | **Hold** |
| T-8855, T-9277 | Steps for Shortcut tiles, icons and whole sets | **Change, and go after step 3.** Their steps become placing cards |
| T-9274, T-9275, T-9276, T-9278, T-9279, T-9280 | Icon sets in a project | **Hold** |
| T-8715, T-8717, T-8718, T-8719 | Themes for designs, by hand, by AI, shared | **Hold** |
| T-8716 | Pick a theme for the Home Screen or a page | **Holds,** from More, Theme… |

</div>


## 7. The build order

Each step can ship alone and leaves the app whole. IDs are for the board to give. Paths are under `pywidget/ios/`.
"Seen" means a Simulator picture in light and dark that somebody has looked at. The step that changes a thing also
changes its page, `documents/app/home-screen-layouts.md`, and ADR-013 where the record says otherwise (steps 1 and 5).


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 7. The build order, scrolls sideways" data-n="1" style="--tw:1332px" markdown="1">

| Step | What | Files | Shown to work by | Waits on |
|---|---|---|---|---|
| 1 | Keep several layouts, each its own file, one in use. Today's layout becomes the first and is marked in use. Old files stay readable | `App/Layouts/HomeScreenLayoutStore.swift`, `HomeScreenLayout.swift`, `HomeScreenLayoutReader.swift` | Tests: an old file opens as the first layout with nothing lost; editing a spare leaves tiles.json, the guide and the ticks untouched | Q3 |
| 2 | One page: no parts control, one + and one More, the line and button under the page. The first layout opens blank and the five-style question goes. Until steps 3 and 4, the placing button opens today's step list and More opens today's Suggest and Usage, so nothing is out of reach | `App/Layouts/LayoutEditorView.swift`, `LayoutEditorModel.swift`, `HomeScreenRow.swift` | UI test: the row opens a blank page with no question. Seen on iPhone SE and 17e, the name clear of the clock when scrolled; every move still has a button and a VoiceOver action; the check that the tab bar is gone is seen to fail once (T-12207) | T-8777, then T-9422 (`LayoutEditorView.swift`, `LayoutEditorModel.swift`); T-12387 on main (`HomeScreenRow.swift`) |
| 3 | Place It on My iPhone: numbers and ticks on the page, one card, apps by page | `App/Layouts/LayoutStepsView.swift`, `LayoutSteps.swift`, `LayoutStepWords.swift`, `HomeScreenGuideView.swift` | Tests: the drawn example gives 7 steps, and one changed widget gives one step. Seen on SE | Step 2 |
| 4 | Arrange for Me with pictures; Usage's screen goes. If question 4 says so, counts go too | `App/Layouts/LayoutUsageView.swift`, `LayoutSuggester.swift`, `AppOpenCounts.swift`, `App/Intents/AppOpenCountIntent.swift`; `pywidget/docs/release/` texts | Tests: the same style gives the same page twice, and one Undo restores it. Privacy, review-note and rejection-reply drafts no longer mention what is gone | Step 2; Q4 |
| 5 | Layouts in Projects: card, chip, search, sort, folders, Select, rename, duplicate, delete, and the row for the one in use | `App/Projects/ProjectBrowser.swift`, `ProjectListFilter.swift`, `App/Layouts/HomeScreenRow.swift`, `HomeScreenRowSummary.swift` | Tests on the mixed list; seen with 0, 1 and 2 layouts | Step 1; T-12387 landed; Q1, Q2 |
| 6 | New Home Layout in the + sheet, for a second layout and later ones; Open and Back between a layout and a project | `App/Builder/NewProjectSheet.swift`, `App/Projects/ProjectBrowser.swift` | UI test: + to a blank page, leave, nothing kept; open a widget, Back lands on the same page | Steps 2 and 5 |
| 7 | Deleted, renamed and resized widgets | `App/Layouts/LayoutWidgetLibrary.swift`, `HomeScreenLayout.swift`, `HomeScreenLayoutReader.swift`, `App/Projects/ProjectStore.swift` | A test for each row of section 5's table but the last, restore, which is step 10's; a look at a placed widget after its project is deleted | Step 5 |
| 8 | The Gallery's Layouts chip, a page each, Get makes a new one | `App/Gallery/GalleryLayoutsShelf.swift`, `GalleryFilters.swift`, `GalleryGet.swift`, `App/Layouts/LayoutPresets.swift` | Test: Get twice gives two layouts and no second copy of a widget; Undo takes the layout and leaves the widgets. Seen | Steps 1 and 5 |
| 9 | The Background… screen, frames 11 and 12 of [`home-screen-designer.md`](home-screen-designer.html) | New file in `App/Layouts/` | Seen: a background chosen and cut on the page | T-8653 |
| 10 | Layouts in the backup, joined again on restore | `App/Backup/ProjectBackup.swift` | Test, the last row of section 5's table: back up, restore on a clean app, every widget still found | Step 1 |

</div>


Then the open lines of section 6 continue in their own order: Fill from Screenshots, the AI, themes, icon sets, and
T-7495 last. Steps 2, 3 and 4 answer Evan's first request, one tab and a blank start. Of those only step 4 waits for an
answer, question 4's.

**If question 1 is B or C,** only step 5 changes, with the way in for steps 6 and 8. **If question 3 is "one",** step 1
shrinks to the old file's reading, step 5 to the row, and Get has to go on replacing.

## 8. What I am not sure of

- Whether people want several layouts. No evidence either way.
- Whether one step for a page of apps is easier than one for each app. It is shorter; I have not watched anyone do it.
- How the placing card sits on the iPhone SE, and at the largest text sizes. Not drawn here.
- What a placed widget shows after its project is deleted.
- Wrenna also found a Mac and Windows program, Icon Mosaic, whose maker says it writes a layout back to an iPhone by
  cable. That is the maker's claim. It doesn't change what an iPhone app can do.

## The drawings

`home-layouts-final/draw.py` draws all nine files, light above dark, with no picture model and no outside artwork. Run
it with `--check` to confirm that the files match the script, that words fit their room (an estimate) and that small
text has a contrast of at least 4.5 to 1. The lowest is 4.92. I looked at every file rendered in both modes on 12-23.
{% endraw %}

</div>
