---
layout: "default"
title: "Home layouts in their final form (T-12395)"
section: "documents"
description: "What iOS allows. No app from the App Store can put a widget or an app icon on a person&#x27;s Home Screen, move one, or read how they are arranged. Every drawing here is a plan inside PyWidget. The person makes each move by\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/home-layouts-final.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 63 · Wed Dec 23</span><span><code>pywidget/docs/design/home-layouts-final.md</code></span></div><h1>Home layouts in their final form (T-12395)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-23, with Wrenna (research); changed 2026-12-24 with Evan's five answers
(#633, 12:01 AM ET)) and his
second message there (c8021567845, 12:12 AM ET): the AI chat replaces "Arrange for Me". He asked for
the plan on #503 (c7997260444 and c7997575530, 12-23). It is a plan and drawings. Nothing drawn here is built, and no
app was run for it. Step 1 of section 7 is being built (T-12665).

**The plan, in six lines.**

1. **Layouts is a tab of its own,** beside Projects, Gallery and Settings.
2. **Keep as many layouts as you want.** One is Current: you choose it. It is large at the top and shows your next step.
3. **A layout is one page to edit.** Usage goes. Steps becomes "Place It on My iPhone", a mode of the same page.
4. **A new layout is blank,** or comes from the Gallery, or from a file somebody shared.
5. **Adding apps is a search,** with a sort by most opened when there are counts.
6. **The layout's Edit with AI chat can change anything on it,** and replaces every kind of automatic arranging. How it
   works is its own page, [ai-across-the-app.md](ai-across-the-app.html).



**What iOS allows.** No app from the App Store can put a widget or an app icon on a person's Home Screen, move one, or
read how they are arranged. Every drawing here is a plan inside PyWidget. The person makes each move by hand, and
every screen about placing says so.

**The rule for every screen:** the fewest words, and one way to do each thing. That is how I read Jeremy's ask for
"cleaning up the UI" (#503 c7993472952, 12-23). A
touch-and-hold menu may repeat a button, as Apple's apps do; nothing else may.

**How to read the findings.** *(code)* means I read it in the app's source and have not seen it run. *(picture)* means
I looked at a Simulator picture, named with its date. The widgets, names and layouts in the drawings are made up.

## 1. What a person comes for, and where today's designer fails

A person comes with a wish and a chore. The wish: "I want my Home Screen to look like that, with my own widgets on
it." The chore: moving the icons and widgets one at a time. PyWidget can help with the wish completely (see it finished
first) and with the chore only partly (say the next move, and tick the widgets it can see).

What we know from outside is thin. Wrenna read nine public pages on 12-23. Two makers of Home Screen tools both say
that moving icons one by one is the slow part (dailythemes.app, iconmosaicapp.com; both sell a remedy).

Ana has three projects: Tide, Word of the day and Trip. This is her first visit today.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. What a person comes for, and where today&#x27;s designer fails, scrolls sideways" style="--tw:832px" markdown="1">

| Step | What she meets | Where it fails |
|---|---|---|
| 1. Projects | A Home Screen row above her projects (code) | It is in the way of her projects, and holds one layout only |
| 2. Taps it | A question with five style names, or "An empty layout" (code) | She must choose between "Cascade" and "Few pages" before she has seen either |
| 3. The page | Three parts, Layout, Usage and Steps, over a drawn phone. Two + buttons and two "…" buttons (picture: T-12034, 12-22 and 12-23) | Which + adds a widget and which a page? The largest red button moves what she has just placed |
| 4. Usage | Each app marked Daily, Sometimes or Rarely (picture: T-12034) | A form about her habits. It feeds only "Suggest a layout", and nothing says so |
| 5. Steps | "0 of 17 steps done", and lines such as "Move Notes to page 1, row 5, place 1" (picture: T-12034) | One line for every app, in coordinates. The page that shows the answer is behind another tab |
| 6. Fixes a widget | Double tap opens its project (code) | Nobody would guess it. Back goes to Projects, not to the layout (code) |
| 7. Wants a second layout | Get in the Gallery asks "Replace your Home Screen layout?" (code) | She has to give up the first to try another |
| 8. Deletes a project | The cell then reads "Widget not found" with no name (code) | She can't tell what was there |

</div>


## 2. The page



The top row is Back, the AI button, + (add a widget or apps), Undo and More. The page buttons stay above the phone, with
Add Page last, so there is one + and one "…". Jeremy asked for swiping "in addition to clicking the buttons on the top"
(c7716759662), so the buttons stay when T-9422 adds the swipe. Under the page is one line about what is selected, with
**Open**, and one button, **Place It on My iPhone**.


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 2. The page, scrolls sideways" style="--tw:640px" markdown="1">

| Today | In the final form |
|---|---|
| Usage: Daily, Sometimes, Rarely for each app | **Goes** (answer 4). Old answers in a file are still read past, and never asked for |
| Usage: the guess from the kind of app, and Use counts | **Go.** The sort reads the counts itself |
| Usage: how counting works, Forget counts | **Settings, App Opens.** Count App Open stays in Shortcuts |
| Usage: Add app | **+ on the page** |
| Suggest a layout, and the five styles | **Go.** A person asks the AI, or moves things by hand. The Gallery's five layouts stay: the same code draws them, so `LayoutSuggester` and `LayoutUsageGuess` stay behind them |
| Steps: the list | **Place It on My iPhone.** The page shows the numbers and ticks; a card says the next move |
| Steps: one line for every app | **One step for each page of apps** |
| Steps: widget steps that tick themselves, Check again, "I placed it" | **Kept.** The check runs when you come back to PyWidget |
| Steps: Show on layout | **Goes.** You are already looking at the page |
| Steps: coordinates | **VoiceOver only,** where the picture can't help |
| Guide pictures | **"Show Me Behind My Icons",** on the placing card, and still in Shortcuts |
| Start again | **More, Delete Layout…** |

</div>


### Adding apps



- **+, then App, opens one list with a search.** Tap a name and it goes on the page; the first in the place you tapped, the
  next ones in the next free places. Tap it again to take it off. The list stays open until Done.
- **The names are PyWidget's own table** of common apps (T-11548). iOS tells no app what else is installed. A name the
  table doesn't have is added as typed.
- **Any App** is the empty box that Add puts in today: a place to fill later. So the list takes over from "Choose app"
  and "Later". This changes frames 07 and 08 of [`home-screen-designer.md`](home-screen-designer.html), because Evan's answer 4 asks for a search
  at that moment.
- **Name or Most Opened** shows only when at least one app has a count. Apps without a count come after, by name. A row
  says "Opened 41 times in 28 days", as today (code); nothing says "most used" or "screen time".
- Under the choice, one line says where the counts come from: "Counted by your automations in Shortcuts".

**Counting has to reach further than today, or the sort is empty.** Today Count App Open offers only the apps in the
layout, and a count is dropped when its app leaves the layout (code). So, in step 4: the action offers every app on any
layout and every name in the table; a count is dropped after 28 days, by Forget Counts, and no longer because a
layout changed or was deleted.

**A Screen Time picture, tested before it is promised.** Making one automation for each app is a lot of work. A
screenshot of the Screen Time page might give the order at once. As I remember that page it lists **time**, not opens
(not checked). So the test (step 13) says what is on it, and how well the iPhone reads it. If it passes, the picture gives
an order and never a count: no row may say "Opened N times" from it. This is the iPhone reading alone; how well the AI
chat reads the same picture is ai-across-the-app.md's to test.

### Placing it



- The drawn example has 6 steps: three widgets, page 1's apps with the dock, page 2's apps, and hiding the old pages. With
  a step for each app it would have 16. The drawing still counts 7: it has a step for a new, empty page. There is none in
  the app, because we expect iOS to drop an empty page once its icons stop wiggling (not tried on a phone). The first thing
  put on a page makes it, and that thing's card says how (T-12679).
- PyWidget can see *that* a widget of a kind and size is on one of your screens, never *where*. It can't tell the Home
  Screen from StandBy (code). The card and the help say so. When iOS doesn't answer, the person taps I Placed It.
- Apps are always ticked by the person. PyWidget can't see them.
- After a later change the button reads "Place 1 Change" and shows that step only. The app is already built for this:
  a tick is kept by place and name, so a changed cell becomes undone by itself (code).
- **The price:** grouping apps by page loses a tick for each app. If a person stops halfway through a page of apps, the
  card can't say which are left. The page's picture can.

On a small phone the drawn page and the card do not both fit. There the page scrolls and the card and its button stay at
the foot; that has to be seen on an iPhone SE Simulator before it is called done.

### The AI's button

The AI button is left of + on the page, and the tab has one in the same place. On the page it opens the layout's own chat,
which may change the whole layout from any prompt, files or pictures, with Undo; [ai-across-the-app.md](ai-across-the-app.html)
says how ([its own page](ai-across-the-app.html)). The AI needs the person's own key. So Fill from Screenshots stays in More: it is free and works on the phone alone.

## 3. A new layout: blank, or from the Gallery



**Blank.** + on the Layouts tab opens the blank page at once: no name to type, no style to choose. The name starts as
"Home Layout" and changes under More. A layout left empty is not kept. + on Projects doesn't change.



**From the Gallery.** The five layouts become a Layouts chip with a page each. Today they are a sideways <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> below
every premade (picture: `documents/app/gallery-seen/t8776-seen-1-front-light-default.png`, 12-21). **Get makes a new
layout and never replaces one,** so "Replace your Home Screen layout?" goes, with the single "Before" copy behind it. As
now, Get adds the premade widgets the person lacks. **Undo takes away the new layout and leaves those widgets in
Projects,** and the note says so.

**From your own screenshots** (T-11550) is not a way to start. It is More, Fill from Screenshots…, inside a layout.

## 4. Where layouts live

**A tab of their own** (Evan, answer 1): "Projects is where you store, edit, and organize your own Widgets, Pages, and
Icon Packs, but Layouts should be a separate view where you can organize them on a Home Screen."

- The order is Projects, Layouts, Gallery, Settings.
- **The Home Screen row at the top of Projects goes,** and Projects gets no Layouts chip.
- The tab has the AI button and +. A card's touch-and-hold menu has the rest: Make Current, Pin, Rename, Duplicate,
  Share…, Delete…. Search comes when you pull the page down.
- With no layout: one line, New Layout, and Browse Layouts, which opens the Gallery at its Layouts chip.

**What was considered.** Three places were drawn and walked: A, a kind of card in Projects; B, a tab; C, a list behind the
row. The taps were nearly equal. I picked A, because it reuses the search and folders of Projects. **B won** because a
layout is where things are arranged, not one more thing in the pile; the first visit is clearest there, and the pictures
are largest. The price is a fourth tab for everyone. The drawings of A and C are in git at e94333d18f. On 12-06 Jeremy was
leaning towards no separate tab (c7453743699); our reply on #633 tells him so, and he can still object.

### Several layouts, one Current

- **You choose Current.** PyWidget can't see which layout is on the phone. The words are "Current", never "On your iPhone".
- **The first layout is Current by itself.** Every later one, made, got, opened or duplicated, is not.
- **A layout that isn't Current has Make Current in the place of Place It on My iPhone.** One tap, and the button becomes
  Place It on My iPhone. So nobody places a layout that isn't Current.
- **Deleting the Current one** makes the layout you changed last Current, and the question says which: "Work becomes
  Current."
- **Pin** keeps a layout near the top: first the Current one, then the pinned ones, then the rest, last changed first.

Only the Current layout feeds the tiled backgrounds (`home-screen/tiles.json`), the Place choices in Edit Widget and the
guide picture in Shortcuts. **Ticks are kept in each layout's own file,** so going back to a layout brings its ticks
back; only the Current one shows them. Editing another layout must change none of this: step 1 has the test.

One Current is a choice to look at again if people use Focus modes with different pages. A background needs to know which
layout its widget belongs to, and one layout can already hold 15 pages.

### Sharing a layout



**The road is a file,** sent from the share sheet (Messages, Mail, AirDrop). It needs no account, no server and no
review, and people can already send each other a project this way. **The Gallery's community part comes after 1.0**
(#524, question 13 A) and takes Builder designs only; layouts join it then, as a third kind beside widgets and Pages, and
**never with app names.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Sharing a layout, scrolls sideways" style="--tw:640px" markdown="1">

| | |
|---|---|
| **Always goes** | The pages, places and sizes; the theme and background; the layout's name; which Gallery premades it uses (the other person gets their own copy) |
| **Only when you switch it on,** each off at first | **App names,** and the names of Shortcut tiles: your list of apps is personal. Off, every one goes as an empty Any App box. **Each project of yours** on it, by name: it goes with its code, its pictures and what you typed into it, as Export Project sends it. Off, its place is left empty |
| **Never goes** | Your ticks, your counts of opens, any old Daily, Sometimes or Rarely answers, saved keys, the project IDs of this phone, and that the layout is Current or pinned |

</div>


**Opening one** shows the layout drawn and what comes with it, then Add or Cancel. Add makes a new layout and replaces
nothing. A project that comes along is somebody else's project, under the same rule as any project file you open: its code
does not run as yours until you say so. It gets a new identity here, and the layout is joined to it.

No question for the Investors comes out of this: the file road is like the one for projects, the Gallery's date is
answered, and what is personal is off until the person turns it on.

## 5. A widget on a layout, and its project



- **Open** is a button for the selected widget. Double tap stays.
- It opens the same Builder, or the parts list for a widget the Builder can't edit, **inside the Layouts tab.** Back
  names the layout and goes there, with the widget still selected. Today the opener closes the layout and lands on
  Projects (code).
- **A project is open in one tab at a time.** Opening it in the other tab saves it and closes it in the first. This is
  what the tab costs, so step 6 tests it both ways.
- A layout just got in the Gallery opens in the Layouts tab, so Open works there too (step 8). Today it answers "Opening
  is not available here." (code; T-9289).




<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 5. A widget on a layout, and its project, scrolls sideways" style="--tw:960px" markdown="1">

| What happens to the project | Today (code) | In the final form |
|---|---|---|
| Its design or code changes, or it is renamed | The cell draws the new version, and finds it by identity, not name | The same |
| One of its widgets is renamed by hand in `pywidget.json` | A new title shows. A new output name gives "Widget not found" | A new title still shows. After a new output name the place is kept with the old name and Replace, and never says "was deleted" |
| Its widget no longer comes in this size | Nothing says so; the last drawing stays | "It comes in Small only now.", with Use Small |
| It is deleted | "Widget not found", no name | The question names the layouts first. The place keeps the name: "Tide was deleted", with Replace |
| It is restored from a backup | It comes back with a new identity, so the layout has lost it | Layouts are in the backup, and restore joins them again |

</div>


**Not known:** what a widget already on the Home Screen shows after its project is deleted. Its files stay in the
shared folder and it leaves the Edit Widget list (code). Step 7 has to look before it words anything about it.

A layout's cell stores the project's identity and the widget's name in the code, and no name a person would know (code).
Keeping "Tide" after Tide is gone needs a new key in the layout file, so step 7 raises the file's version.

## 6. What this does to the open work


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 6. What this does to the open work, scrolls sideways" style="--tw:960px" markdown="1">

| Line | What it is | Verdict |
|---|---|---|
| T-8777 | The Gallery as the designer's picker | **Holds, and goes first.** It is how + adds a widget |
| T-9422 | Swipe between pages, small faults | **Holds, after T-8777 and before step 2.** Its opener (T-9289) is built in step 8 |
| T-11548 | Find an app by its first letters | **Changes.** It becomes the one list for adding apps (section 2): Any App on top, several taps, a typed name kept. **Paste a list goes:** tapping several names does that job |
| T-9392 | Three small points on open counts | **Changes.** Counting stays, so points 1 and 2 hold, and go into step 4, which rewrites both files. Point 3 is about a Usage line that goes. In the action's file the words are already gone (code) |
| T-11549 | Reading test on real screenshots | **Holds.** It decides T-11550 |
| T-11550 | Start from screenshots | **Changes** to Fill from Screenshots…, inside a layout. Answer 5 says yes to screenshots. It stays beside the AI, because it is free and the picture never leaves the phone |
| T-8659, T-8660, T-8718 | The AI for a whole Home Screen, its Build, and themes by AI | **ai-across-the-app.md decides.** Until it does, start nothing new on them |
| T-8653 | Tile set in the layout file | **Holds, after T-12665** (the same three files). Each layout has its own; only the Current one writes tiles.json. Its text says the version stays 1; the build plan's later rule says a new key raises it |
| T-8655 | Place in Edit Widget, Check the join | **Changes, after step 3.** Its two steps become placing cards |
| T-12387 | Tidy Projects and the Gallery | **Holds as built, and lands before step 5.** Its one-line Home Screen row lives only until step 5; spend no more on it |
| T-12207 | Bring the shown widget into view | **Falls away:** Show on layout goes in step 3. Its proof that the tab bar is gone, and the name clear of the clock, move to step 2 |
| T-12208 | The guess's fill, and "Not drawn yet" | **Part 1 falls away** with Usage in step 4. **Part 2 holds:** a widget that has run must draw on the page |
| T-7495 | Pages made of PyWidget widgets | **Changes.** Keeping and switching several layouts is done here; the rest holds, last |
| T-8727, T-11380 | The guide pictures' look test, and the check on the company iPhone | **Hold.** Steps 3, 5 and 8 move the way to the guide, so each changes these tests. T-11380 is best run before them |
| T-11972 | Look at the Designer and moved projects | **Holds.** Its two Designer rows are looked at before step 2, or on the new page after it |
| T-8855, T-9277 | Steps for Shortcut tiles, icons and whole sets | **Change, after step 3.** Their steps become placing cards |
| T-8716 | Pick a theme for the Home Screen or a page | **Holds,** from More, Theme… |
| T-8656, T-8661, T-8853, T-8854, T-8856, T-9274 to T-9276, T-9278 to T-9280, T-8715, T-8717, T-8719 | The grid measured, tiled designs, icons, icon sets, themes | **Hold** |

</div>


**A gap I found:** frames 11 and 12 of [`home-screen-designer.md`](home-screen-designer.html) draw a Background… screen, and Background in today's menu
only shows a sentence (code). No board line builds it. It is step 9.

## 7. The build order

The numbers are names, kept because board lines use them; **the order is the last column.** Each step can ship alone.
Paths are under `pywidget/ios/`. "Seen" means a Simulator picture in light and dark that somebody has looked at. Each step
also changes its page, `documents/app/home-screen-layouts.md`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 7. The build order, scrolls sideways" data-n="1" style="--tw:1239px" markdown="1">

| Step | What | Files | Shown to work by | When |
|---|---|---|---|---|
| 1 | Keep several layouts, each its own file with a name, one Current (T-12665) | `App/Layouts/HomeScreenLayoutStore.swift`, `HomeScreenLayout.swift`, `HomeScreenLayoutReader.swift`, `HomeScreenLayouts.swift` | Tests: an old file opens as the first layout, Current, with nothing lost; editing another leaves tiles.json, the guide and the ticks untouched | **Being built** |
| 5 | The Layouts tab: the Current card and its next step, the others, Pin, the card's menu, + for a blank page, Make Current at the foot of any other layout. The row on Projects and the five-style question go | `App/Layouts/LayoutsTab.swift` (new; Make Current sits round the page, so `LayoutEditorView.swift` is left to T-9422), `HomeScreenLayouts.swift`, `HomeScreenRow.swift`, `HomeScreenRowSummary.swift`, `App/Projects/AppShell.swift`, `ProjectBrowser.swift` | UI test: + opens a blank page with no question, and leaving it empty keeps nothing; Make Current moves the mark; a pin holds after a restart; deleting the Current one names the next. Seen with 0, 1 and 4 | After 1; T-12387 merges first |
| 6 | Open and Back between a layout and a project, in the Layouts tab | `App/Layouts/LayoutsTab.swift`, `App/Projects/AppShell.swift`, `ProjectsView.swift`, `ProjectBrowser.swift` | UI test: open a widget, Back lands on the same page with it selected; the same project opened in Projects closes here, saved, and the other way round | After 5 |
| 8 | The Gallery's Layouts chip, a page each, Get makes a new one | `App/Gallery/GalleryLayoutsShelf.swift`, `GalleryFilters.swift`, `GalleryGet.swift`, `App/Layouts/LayoutPresets.swift`, `LayoutsTab.swift`, `App/Projects/AppShell.swift` | Test: Get twice gives two layouts and no second copy of a widget; Undo takes the layout and leaves the widgets; Open works after Get. Seen | After 6 |
| 10 | Layouts in the backup, joined again on restore | `App/Backup/ProjectBackup.swift`, `App/Layouts/LayoutRejoin.swift` (new) | Test: back up, restore on a clean app, every widget still found, the same one Current | After 1 |
| 11 | Share a layout as a file, and open one | `App/Layouts/LayoutShare.swift` (new), `LayoutShareSheet.swift` (new), `LayoutRejoin.swift`, `LayoutsTab.swift`, `project.yml` | Test: with every switch off the file holds no app name, no project, no tick, answer, count or local ID; opened, it is a new layout and nothing is replaced | After 5 and 10 |
| 2 | One page: no parts control, one + and one More, the line and button under the page. Suggest a layout goes. Until steps 3 and 4 the placing button opens today's step list, and More opens today's Usage | `App/Layouts/LayoutEditorView.swift`, `LayoutEditorModel.swift`, `LayoutsTab.swift` (its Make Current moves into the page's one button) | Seen on iPhone SE and 17e, the name clear of the clock when scrolled; every move still has a button and a VoiceOver action; the check that the tab bar is gone is seen to fail once (T-12207) | After 5, T-8777 and T-9422 |
| 3 | Place It on My iPhone: numbers and ticks on the page, one card, apps by page | `App/Layouts/LayoutStepsView.swift`, `LayoutSteps.swift`, `LayoutStepWords.swift`, `HomeScreenGuideView.swift` | Tests: the drawn example gives 6 steps, and one changed widget gives one step. Seen on SE | After 2 |
| 4 | Usage goes. Most Opened in the list of apps; counting for any app; App Opens in Settings | `App/Layouts/LayoutUsageView.swift`, `LayoutEditorModel.swift`, `LayoutEditorView.swift`, `AppOpenCounts.swift`, `LayoutAddSheet.swift`, `App/Intents/AppOpenCountIntent.swift`, `App/Settings/SettingsView.swift`; `pywidget/docs/release/` texts | Tests: no count, no sort; a count outlives its layout; an old file with answers still opens; the Gallery's five layouts come out as before. The privacy and review drafts match | After 2 and T-11548 |
| 7 | Deleted, renamed and resized widgets | `App/Layouts/LayoutWidgetLibrary.swift`, `HomeScreenLayout.swift`, `HomeScreenLayoutReader.swift`, `App/Projects/ProjectStore.swift` | A test for each row of section 5's table but the last; a look at a placed widget after its project is deleted | After 2 and T-8653 |
| 9 | The Background… screen, frames 11 and 12 of [`home-screen-designer.md`](home-screen-designer.html) | `App/Layouts/LayoutBackgroundSheet.swift` (new) | Seen: a background chosen and cut on the page | After T-8653 and 2 |
| 12 | The layout's AI chat | ai-across-the-app.md gives its steps and lines | There | There |
| 13 | Test whether a Screen Time screenshot can be read | `App/Layouts/ScreenTimeRead.swift` (new), `Tests/ScreenTimeReadTests.swift` (new), [`pywidget/docs/research/screen-time-reading.md`](screen-time-reading.html) (new) | At least 9 in 10 names read, in order, on code-drawn pictures; then one real picture on the company iPhone, only the counts written down | **Now** |

</div>


**What clashes.** Steps 5, 6, 8, 10, 11 and 13 touch none of the files of T-9422, T-8777, T-8653 or T-11548, so they can go
on beside them; only the docs page is shared. Steps 2, 3, 4, 7 and 9 share files with one or more of the four and wait
for them, as the last column says.

Then the open lines of section 6 in their own order: Fill from Screenshots, themes, icon sets, and T-7495 last.

## 8. What I am not sure of

- Whether one step for a page of apps is easier than one for each app. It is shorter; I have not watched anyone do it.
- How the placing card sits on the iPhone SE, and at the largest text sizes. Not drawn here. Neither is the iPad.
- What a placed widget shows after its project is deleted.
- Whether ticks kept with a layout are still true when you come back to it. PyWidget can't see it; a tap takes a tick off.
- What the Screen Time page shows (step 13).

## The drawings

`home-layouts-final/draw.py` draws all nine files, light above dark, with no picture model and no outside artwork. Run
it with `--check` to confirm that the files match the script, that words fit their room (an estimate) and that small
text has a contrast of at least 4.5 to 1. The lowest is 4.92. I looked at the eight changed files (all but 08) rendered in light and in
dark on 12-24.
{% endraw %}

</div>
