---
layout: "default"
title: "The words on the layout screens (part 13)"
section: "documents"
description: "True everywhere: PyWidget sees that a widget of its own is on one of your screens, never where. It can&#x27;t see which layout is on the phone, which apps you have, or an app you placed. No line says it can."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/words-2.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/home-layouts-final/words.md</code></span></div><h1>The words on the layout screens (part 13)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-25. For the builders of T-12675 to T-12682 and T-8777. The design is
[home-layouts-final.md](home-layouts-final.html); the voice is `creative/approved.md` item 8. I read the screens' code for
this and ran nothing.

**How to use it**

- Copy the words exactly, with curly quotes and apostrophes (“ ” ’) and one-character dots (…). In the tables `N`, `Autumn`, `Tide`,
  `Notes` and `Small` stand for the real number, layout, widget, app and size.
- An empty VoiceOver cell means it says the words on screen. VoiceOver words come first on a button, so Voice Control finds it.
- **Buttons are in Title Case, sentences are not.** … ends a button that asks something more first.
- "Longest" marks the lines to look at on the iPhone SE at Accessibility XL. Every line may wrap; none may be cut or shrunk.
- A word that isn't here and is in the app today stays as it is.

**One name for each thing**


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:640px" markdown="1">

| Say | Never |
|---|---|
| layout | plan, design, home layout, Home Screen (for the thing you edit). `Home Layout` is only the name of one nobody has named |
| Current | active, in use, on your iPhone |
| page | screen |
| place | cell, slot, spot |
| Any App | app box, tile, "Later" |
| Place (your Home Screen), placed | install, apply, set up |
| step, ticked | task, complete |
| background | tile set, wallpaper, theme |
| Get (from the Gallery), Add (to a page or to Layouts) | Import, Download |
| “this iPhone” or “this iPad”, by the device | "this device" anywhere but the counts and what a project's deletion says today |

</div>


**True everywhere:** PyWidget sees that a widget of its own is on one of your screens, never where. It can't see which layout is on the
phone, which apps you have, or an app you placed. No line says it can.

## 1. The page and More (T-12678)


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 1. The page and More (T-12678), scrolls sideways" style="--tw:811px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| Name in the bar | the layout's name; one nobody has named is `Home Layout`, then `Home Layout 2` | |
| Back | the arrow, alone | `Layouts, Back` |
| AI button | no words; it is not shown until its own line builds it | `Edit with AI` |
| + | no words | `Add` |
| Undo | no words | `Undo`; with nothing to undo it is dimmed, and nothing else is said |
| More | no words | `More` |
| Page buttons | `Page 1`, `Page 2`, then `Add Page` | `Page 1 of 2`, selected; `Add Page` |
| Add Page, at 15 pages | dimmed | `Add Page`, dimmed; hint: `A layout holds at most 15 pages.` |

</div>


**The line under the page**


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 1. The page and More (T-12678), scrolls sideways" style="--tw:929px" markdown="1">

| What is selected | Name | Under it | Button |
|---|---|---|---|
| Nothing, the page is empty | (none) | `Tap a place to add a widget or an app.` | (none) |
| Nothing, the page has things on it | (none) | `Tap a place to change it or add to it.` | (none) |
| An empty place | `Empty place` | (none) | `Add…`; in the dock `Add Apps…` |
| Your widget | `Tide` | `Small, from your project Tide` | `Open` |
| A widget in a project from someone else | `Tide` | `Small, from Tide, made by someone else` | `Open` |
| A widget that hasn't drawn yet | `Tide` | `Small, not drawn yet. Open it and run it.` | `Open` |
| An app | `Notes` | `App` | (none) |
| A Shortcut tile | `Morning` | `Your shortcut, from the Shortcuts app` | `Try It` |
| Any App | `Any App` | `No app chosen yet` | `Choose App…` |
| A place that lost its widget or its size | section 5 | | |

</div>


VoiceOver reads the name, the line, then the place: `Tide, Small, from your project Tide, Page 1, row 2, place 3`. The place is never
drawn: the ring on the page shows it. Open says `Open Tide`.

**The first-time card** (as now, once): `Drag to move. Drag a corner to resize. Touch and hold for more.` "Double tap to open" goes,
because Open is a button. The double tap stays.

**The one button at the foot**


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: 1. The page and More (T-12678), scrolls sideways" style="--tw:1166px" markdown="1">

| When | Line over it | Button | After the tap |
|---|---|---|---|
| Nothing on any page | (none) | (none) | |
| Current, not all placed | (none) | `Place It on My iPhone` (on an iPad `Place It on My iPad`) | section 2 |
| Current, was all placed, then changed | (none) | `Place 1 Change`, `Place 2 Changes` | section 2 |
| Current, all placed | section 2 | `Go Through the Steps Again` | section 2 |
| Not Current | `Autumn is Current.` | `Make Current` | the line goes; VoiceOver: `Work is now Current.` |
| Not Current, and the Current one can't be read | `Another layout is Current.` | `Make Current` | the same |

</div>


**More**, in this order


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: 1. The page and More (T-12678), scrolls sideways" data-n="1" style="--tw:543px" markdown="1">

| Row | Words | Notes |
|---|---|---|
| 1 | `Theme…` | only when T-8716 is built |
| 2 | `Background…` | from T-12682 |
| 3 | `Fill from Screenshots…` | only when T-11550 is built |
| 4 | `Usage` | only until T-12680 takes it away |
| 5 | `Remove Page 2` | the page on show. Left out when there is one page |
| 6 | `Rename…` | the alert is the tab's: `Rename Layout`, `Cancel`, `Rename` |
| 7 | `Duplicate` | stays on this page. Note: `“Autumn 2” is in Layouts.` with the copy's real name |
| 8 | `Share…` | from T-12677 |
| 9 | `Delete Layout…` | red, last. The tab's own question, note and button |

</div>


**Notes** (one line where the note shows now; VoiceOver announces the same words)


<div class="tbl" role="region" tabindex="0" aria-label="Table 6: 1. The page and More (T-12678), scrolls sideways" style="--tw:640px" markdown="1">

| When | Words |
|---|---|
| Added a page | `Added Page 2.` |
| Removed a page | `Removed Page 2.` |
| Remove Page, with things on it | `Move or remove what is on this page first.` |
| After Undo | `Undone.`; when what came back is on another page, `Undone on Page 2.` |
| Open, and there is nothing to open | `Tide was deleted, so there’s nothing to open.` · `Tide isn’t in Projects, so there’s nothing to open.` · `Widget not found, so there’s nothing to open.` |
| Open, and the project couldn't be opened | `Tide couldn’t be opened. Try again in a moment.` |
| + on a full page | `This page has no free place. Add a page, or take something off this one.` |
| The open layout was changed by a restore or in another window | `This layout was changed somewhere else, so earlier steps can’t be undone.` |
| Opening a layout that was deleted meanwhile | `This layout was deleted.` and `Back to Layouts` |
| Can't be read; made by a newer PyWidget | as now: `PyWidget can’t read this layout.`; `A newer version of PyWidget made this layout. Update PyWidget to open it.` |

</div>


**The tab's alerts.** The title is `Couldn’t Do That` over any refusal. When the file no longer says which layout is Current, PyWidget
picks one, and the title is `Check Your Current Layout` over `PyWidget couldn’t read which layout is Current. It’s “Work” now, and no
layout is pinned.`

**Decided**

- More has no "Place It on My iPhone". The drawing has it, the design's own rule and the board line don't; the board line wins.
- Remove Page can always be tapped when it shows: a dimmed row can't say why. The page itself is never removed with things on it.
- The coordinates under a selected name go from the screen and stay in VoiceOver. "Guide pictures…" leaves More for the placing card.
- Suggest a layout, its styles, "Use the guess" and Start again go, with their words. Delete Layout does what Start again did.

**Longest:** `Tide, Small, from Tide, made by someone else` · `This page has no free place. Add a page, or take something off this one.` ·
the button `Go Through the Steps Again` · `Place It on My iPhone` beside nothing else, full width.

## 2. Placing (T-12679)

Written by Idris from `LayoutStepWords.swift`, and settled by me on 2026-12-25. `& (PyWidget)` is the app's row in iOS's widget list:
the label under our icon, then our name.


<div class="tbl" role="region" tabindex="0" aria-label="Table 7: 2. Placing (T-12679), scrolls sideways" style="--tw:811px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| Bar | `Close` · `Place Autumn` | |
| Count, over the title | `3 of 6`; with several pages `3 of 6 · Page 2` | `Step 3 of 6`, then the title, then the place: `Page 2, row 2, place 3` |
| Under every card | `Only you can place widgets and apps on your Home Screen.` | |
| Guide button | `Show Me Behind My Icons` | hint: `Makes a picture of this layout to use as a wallpaper.` |
| Guide sheet's title | `Behind My Icons`, in place of "Guide pictures". Its other words stay | |
| A number on the page | `3`, or a tick | `Step 3, Word of the day, Small, Page 1, row 2, place 3`, then `ticked`, `seen by PyWidget`, `seen by PyWidget, to check` or `to do` |

</div>


**The cards**

There is no card for a new page: we expect iOS to drop an empty one (not tried), so the first thing put on a page makes it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 8: 2. Placing (T-12679), scrolls sideways" style="--tw:1008px" markdown="1">

| Step | Title | Body | Button |
|---|---|---|---|
| A widget, its page is there | `Add Word of the day, Small` | `On the new page, touch and hold an empty place, tap Edit, then Add Widget. Find & (PyWidget), swipe to “Your widget” and add the Small one. Drag it to the ringed place. Tap Done. Then touch and hold it, tap Edit Widget and choose Word of the day.` | `I Placed It` |
| A widget, the first thing on its page | the same | `Touch and hold an empty place until the icons wiggle. Swipe left past your last page, tap Edit, then Add Widget.` Then from `Find & (PyWidget)` on. No `Drag it to the ringed place.` when it goes at the top left | `I Placed It` |
| A widget iOS sees already | `Check Word of the day, Small` | `If it’s on an old page, drag it to the ringed place on the new page.` First on its page: `If it’s on an old page: touch and hold an empty place until the icons wiggle, then drag it past the right edge of your last page.` Once counted: `If it isn’t in the ringed place, drag it there.` | `It’s There` |
| Apps, on the page | `Move your apps` | `Drag Notes, Mail and Maps onto the new page. The rest can stay where they are.` | `Done` |
| Apps, the first thing on the page | `Move your apps` | `Touch and hold an empty place until the icons wiggle. Drag Notes past the right edge of your last page, then Mail and Maps onto the new page. The rest can stay where they are.` | `Done` |
| Apps in the dock, an iPhone | after the page's | `Drag out of your dock what isn’t in this layout’s dock, then drag Phone and Music into it.` | `Done` |
| Apps in the dock, an iPad | after the page's | `Drag Phone and Music into the dock.` | `Done` |
| One app | `Move Notes` | the same sentences, with one name | `Done` |
| Only Any App boxes | `Choose your apps` | the Any App sentence below | `Done` |
| Only Shortcut tiles | `Add Morning`, `Add your shortcuts` | the Shortcut sentence below | `Done` |
| Old pages | `Hide your old pages, if you like` | `Touch and hold an empty place, tap the dots above the dock and untick them. Hiding keeps them.` | `Done`, and `Keep Them` |

</div>


**Sentences added to a body**


<div class="tbl" role="region" tabindex="0" aria-label="Table 9: 2. Placing (T-12679), scrolls sideways" style="--tw:811px" markdown="1">

| When | Words | Where |
|---|---|---|
| Any App boxes on that page | `Fill the empty box with any app you like.` · `Fill the 2 empty boxes with any apps you like.` | last |
| The first thing on the page is an Any App box | `Touch and hold an empty place until the icons wiggle. Drag any app you like past the right edge of your last page to start a new one. Fill the other empty box with any app you like.` | last |
| A Shortcut tile | `Morning is a shortcut: add it from the Shortcuts app, then drag it to the ringed place.` · `Morning and Gym are shortcuts: add them from the Shortcuts app, then drag them to the ringed places.` | after the apps |
| Old pages, and a widget nobody has looked for | `First check that Tide is on a new page. PyWidget can’t see which page.` | first |
| A changed widget | `If its page isn’t there yet, swipe left past your last page.` · `If it replaces one, take that one off.` | in its place; last |
| The layout is bigger than an iPhone's page | `This layout has 5 columns and an iPhone has 4, so not all of it fits.` · `This layout has more rows than this iPhone, so not all of it fits.` · `This layout has 5 apps in the dock and an iPhone’s holds 4, so not all of them fit.` | before the first move |

</div>


VoiceOver reads each app's name and place after the body: `Notes, row 3, place 1`.

**What PyWidget knows** (one line over the button)


<div class="tbl" role="region" tabindex="0" aria-label="Table 10: 2. Placing (T-12679), scrolls sideways" style="--tw:916px" markdown="1">

| When | Words | Buttons |
|---|---|---|
| Back in PyWidget, the widget is seen | on the next card: `PyWidget saw Word of the day.` | the next card's. VoiceOver: `PyWidget saw Word of the day. Step 4 of 6, Add Tide, Small.` |
| Back in PyWidget, not seen | `PyWidget doesn’t see it yet. Check that it is Small and that you chose Tide in Edit Widget, or tap I Placed It.` | `I Placed It` |
| It never ran | `Run it once first. Until then you can’t choose it in Edit Widget.` | `Open`, then `I Placed It` |
| iOS didn't answer | `PyWidget couldn’t check your widgets just now. If you placed it, tap I Placed It.` | `I Placed It` |
| Placing just opened | nothing: "doesn't see it yet" waits until the person has been away and come back | |
| A ticked step, opened by its number | `Ticked by you.` or `PyWidget sees it on one of your screens, not where.` | `Next`; for a tick of yours also `Not Done` |
| A tick couldn't be kept | as now: `The layout couldn’t be kept, so nothing changed.` | |
| After a tick, or one taken back | nothing on screen | VoiceOver: `Check Tide, Small: done. 2 of 6 steps done.` · the last step, by Done or Keep Them: `Old pages: done. 6 of 6 steps done.` · `Add Tide, Small: not done. 1 of 6 steps done.` · `Check Tide, Small: your tick is off. PyWidget still sees it. 6 of 6 steps done.` |

</div>


**On the page and on the tab's card**


<div class="tbl" role="region" tabindex="0" aria-label="Table 11: 2. Placing (T-12679), scrolls sideways" style="--tw:960px" markdown="1">

| When | The page's line and button | The tab's card |
|---|---|---|
| Not started | `Place It on My iPhone` | `0 of 6 steps done` · `Next: Add Word of the day` (no size here) |
| Some done | `Place It on My iPhone` | `2 of 6 steps done` · `Next: Add Tide` |
| All, some widgets seen | `All placed` · `PyWidget saw 3 widgets, but not where. You ticked the rest.` (`1 widget, but not where`) · `Go Through the Steps Again` | `All placed` |
| All, but iOS gave no answer for a widget nobody ticked | `Checking your widgets…`, then `Not checked` · `PyWidget couldn’t check your widgets just now.` · `Check Again` | how many steps are done, never `All placed` |
| All, no widget seen | `All placed` · `You ticked every step.` · the same button | `All placed` |
| Changed after that, one step | `Place 1 Change` | `1 change to place` · `Next: Add Word of the day` |
| Changed after that, more | `Place 2 Changes` | `2 changes to place` · `Next: …` |

</div>


With changes, the count over the card's title reads `1 change`, or `Change 1 of 2`.

**Decided**

- The words are "All placed" on the page and on the tab. The drawing's "Placed by you" goes: one name.
  They stay after a widget is only moved: PyWidget can't see where it is, and the line under them says so.
- When is it a change? When the last step (old pages) is ticked and another step isn't. This needs no new key in the file. If iOS doesn't
  answer, a widget isn't counted as a change: PyWidget doesn't know.
- Go Through the Steps Again opens step 1 and clears nothing. Next goes on; a wrong tick comes off with Not Done.
- A place whose widget was deleted or lost its size has no step until it is mended (section 5).
- Taking something off the layout makes no step: PyWidget can't say it is still on your Home Screen.
- The drawing's widget steps leave out "Your widget", the name iOS shows ("Python widget" until T-13487, 26 December); the app's own Add to Home Screen help has it, so the card has it.
- "in any order" goes. The page shows where each app belongs.

**Longest:** the widget card's body, about 250 letters with “Word of the day”. On the SE the words scroll inside the card and the button stays. Then
`Hide your old pages, if you like` and `PyWidget couldn’t check your widgets just now. If you placed it, tap I Placed It.`

## 3. Opening a widget and coming back (T-12675)


<div class="tbl" role="region" tabindex="0" aria-label="Table 12: 3. Opening a widget and coming back (T-12675), scrolls sideways" style="--tw:960px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| The page's button | `Open` | `Open Tide` |
| A place's touch-and-hold menu | `Open`, in place of "Open in Builder": the widget may open as a parts list | |
| Back, on the project | `Autumn`, the layout's name; iOS shortens a long one by itself | `Autumn, Back` |
| Back on the page | no words. The widget is still selected and drawn as it is now | the widget: `Tide, Small, from your project Tide, Page 1, row 2, place 3` |
| The project was open in the other tab, and closed there | no words in either tab. That tab shows its own list again | |
| The widget open in the other tab takes over half a second to save | an alert: `Opening…` · `Cancel` | |
| Edit with AI is working on it in the other tab: you open it, or rename or delete its project | an alert, `Couldn’t Do That`, with `OK`: `Edit with AI is working on “Tide” in Projects. Wait for it, or stop it there.` (or `in Layouts`) | the same |
| A widget from someone else's project | opens the page that exists: `Code from someone else` | |
| The project is gone | no Open: section 5 | |
| The layout is gone when Back is tapped | Back goes to the Layouts tab, with no words | |

</div>


**Decided**

- Nothing asks and nothing reports when a project moves from one tab to the other. It was saved, so there is nothing to choose.
- "Opening is not available here." and "can't be opened from here yet" go. So do the spoken "Opening Tide in the Builder": iOS says the new
  screen itself.

**Longest:** `Edit with AI is working on “Word of the day” in Projects. Wait for it, or stop it there.`

## 4. Sharing a layout, and opening one (T-12677)

**Sharing.** `Share…` in a card's menu and in the page's More. On a layout with nothing on its pages the row is dimmed.


<div class="tbl" role="region" tabindex="0" aria-label="Table 13: 4. Sharing a layout, and opening one (T-12677), scrolls sideways" style="--tw:960px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| Bar | `Cancel` · `Share Autumn` | |
| The picture | caption: `This is what they get.` | `What they get, Page 1: 3 widgets, 4 empty places` with the real counts |
| Head of the switches | `Also send` | |
| Switch 1, only with an app on the layout | `App Names` · `11 apps` (`1 app`); with Shortcut tiles `11 apps and 2 shortcuts` | `App Names, 11 apps, off` |
| A switch for each project of yours | `Tide` · `Its code and pictures, and what you typed in it` | `Tide, its code and pictures, and what you typed in it, off` |
| A project that is still someone else's | `Tide` · `Made by someone else, so it isn’t sent.` No switch | |
| A widget of yours in a copy of a Pro one from the Gallery, without Pro | `Steps` · `Its code opens with Pro, so it isn’t sent.` No switch. With Pro it has one | |
| Widgets from the Gallery, when there are any | `Countdown and Day progress` · `They get their own from the Gallery, without your changes.` No switch | |
| A widget that isn't there any more | no row: the picture shows its empty place, and the next line says why | |
| Foot, with a switch off or anything else left behind | `What isn’t sent goes as an empty place.` | |
| Foot, always | `The layout’s name, “Autumn”, goes with it.` | |
| Under it, always | `Your ticks, app counts and saved keys are never sent.` | |
| Button | `Share` | `Share Autumn` |
| Nothing to choose | no head and no switches: the picture, the foot lines and `Share` | |
| A page with nothing on it, in either sheet's picture | | `Page 2: empty` |

</div>


**After Share, when there is something to say first.** An alert with `Share` and `Cancel`, one paragraph for each project:


<div class="tbl" role="region" tabindex="0" aria-label="Table 14: 4. Sharing a layout, and opening one (T-12677), scrolls sideways" style="--tw:860px" markdown="1">

| When | Title | Words |
|---|---|---|
| Some of a project's files can't go | `Share Without These?` | `“Tide” goes without these:` and the lines an export has |
| A whole project can't go | `Share Without These?` | `“Tide” can’t be sent, because of these:` and the same lines |
| A project with every Python file in a folder | `Share Without These?` | `“Tide” can’t be sent, because all its Python files are in folders. It needs one outside them.` |
| Only changes that aren't saved | `Share What Is Saved?` | as a project's Share says it |
| A line that looks like a key or a password (T-13521), alone or with any of the above, which then stand under it | `Share What Looks Like a Key?` | as a project's Share says it, each line with its project: `“Tide/main.py”, line 12`. One list for all the projects, five lines at most and `and 2 more`. The button is `Share Anyway`, not `Share`. **For Maren to look at** |

</div>


**When it can't be shared.** An alert, `Can’t Share This Layout`, with `OK`:


<div class="tbl" role="region" tabindex="0" aria-label="Table 15: 4. Sharing a layout, and opening one (T-12677), scrolls sideways" style="--tw:519px" markdown="1">

| When | Words |
|---|---|
| Too large | `This is too large to send. Turn a project off.` |
| The file couldn't be made | `The file couldn’t be made, so nothing was shared.` |

</div>


**Opening one**


<div class="tbl" role="region" tabindex="0" aria-label="Table 16: 4. Sharing a layout, and opening one (T-12677), scrolls sideways" style="--tw:960px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| While a large file is read | `Opening…` · `Cancel` | |
| Bar | `Cancel` · `Shared Layout` | |
| The picture | the layout's name under it, once: `Autumn` | `Autumn, Page 1: 1 widget, 11 places for apps` |
| Projects in it | `1 project: Tide` · `2 projects: Tide and Trip` | |
| Under that | `From someone else. It goes into Projects, and its code doesn’t run until you make it yours.` For several: `From someone else. They go into Projects, and their code doesn’t run until you make them yours.` | |
| Gallery widgets you don't have | `2 widgets from the Gallery: Countdown and Day progress` · `They go into Projects.` (`It goes into Projects.`) | |
| Gallery widgets you have | the same line · `You have them already.` (`You have it already.`) | |
| Apps without names | `11 places for apps` (`1 place for an app`) · `You choose them.` (`You choose it.`) | |
| Apps with names | `11 apps: Browser, Calendar, Chat and 8 more` · `Change any for one of yours.` | all the names |
| Places whose project wasn't sent | `2 empty places` (`1 empty place`) · `Their widgets weren’t sent.` (`Its widget wasn’t sent.`) | |
| A Gallery widget this PyWidget doesn't have | `“Moon phase” isn’t in this version of PyWidget, so its place is empty.` · `“Moon phase” and “Tides” aren’t in this version of PyWidget, so their places are empty.` | |
| A Gallery widget nobody can get now | `“Moon phase” can’t be added from the Gallery now, so its place is empty.` · `“Moon phase” and “Tides” can’t be added from the Gallery now, so their places are empty.` | |
| It is bigger than your Home Screen | the first that is true: `This layout has 6 columns and your Home Screen has 4, so not all of it fits.` · `This layout has 7 rows and your Home Screen has 6, so not all of it fits.` · `This layout has 6 apps in the dock and yours holds 4, so not all of them fit.` | |
| Button | `Add Layout` | |
| Under the button while it adds, only when a Gallery widget made of layers has its design made. `Cancel` is dimmed then | `This can take a few minutes.` | announced at the tap |
| After Add | the layout's page with section 7's note: `New layout` · `Tide came with it. Undo leaves it.` | |
| After Add, when a Gallery widget was tried and failed | the same note, with `“Countdown” couldn’t be added, so its place is empty.` after it · `“Countdown” and “Tides” couldn’t be added, so their places are empty.` | |
| After Add, when files of a project stayed out | an alert, `Added Without Some Files`, with the lines an import has, one paragraph for each project | |

</div>


**When it can't be opened.** An alert, `Can’t Open This Layout`, with `OK`. After Add Layout the title is `Can’t Add This Layout`:


<div class="tbl" role="region" tabindex="0" aria-label="Table 17: 4. Sharing a layout, and opening one (T-12677), scrolls sideways" style="--tw:640px" markdown="1">

| File | Words |
|---|---|
| From a newer PyWidget | `A newer version of PyWidget made this layout. Update PyWidget to open it.` |
| Damaged | `The file is damaged, so nothing was added. Ask for it again.` |
| Not a layout, or packed in a way PyWidget never packs one (`unsupported`) | `This file isn’t a PyWidget layout.` |
| Too large | `This file is too large, so nothing was added.` |
| The phone couldn't hand the file over (`unreadable`) | `The file couldn’t be read, so nothing was added. Try again.` |
| It couldn't be kept (no room, or a project failed) | `The layout couldn’t be added, so nothing changed. Try again.` |
| The same, and something from it stays in Projects | `The layout couldn’t be added. “Tide” is in Projects now.` · `The layout couldn’t be added. “Tide” and “Trip” are in Projects now.` |

</div>


**Decided**

- The drawing says "Your project, with its code". It becomes `Its code and pictures, and what you typed in it`: the pictures and the
  settings go too, and a person has to know that before the switch.
- The drawing says "1 widget: Tide". What travels is a project, so the line says project. "Somebody else" is "someone else", as in Projects.
- "Opens with Pro" is what the Gallery, Projects and the backup say of such a copy; "part of Pro" goes. Pro opens the code. The widget and its
  settings are free, and the Gallery's own widget in the same project still goes by name.
- "A deleted widget" goes. PyWidget knows only that it isn't here, not that somebody deleted it, and one project can hold several.
- One foot line for all that stays behind, in place of a sentence for each reason.
- The drawing has no line about never sending ticks, counts and keys. It gets one, because the person can't check it.
- All or nothing: if one project in the file can't be added, the layout isn't either. A Gallery widget that is missing only empties its place.
- A layout added this way isn't Current, unless it is the only one.
- A Gallery widget made only of layers, such as a pattern, goes by its Gallery name as every Gallery widget does, with no switch and no words of
  its own. `They get their own from the Gallery, without your changes.` already says that a changed one goes as the original: no second line.
- A widget nobody can get now and one that just failed get a sentence each. "Can't … now" would be wrong of the second: the empty place's
  own Add may work the next minute. It doesn't say to open the file again, because that adds a second layout.
- The wait is said only while it happens, and only when a design has to be made: the button shows a spinner and Cancel is off, so without a
  word it looks stuck. No number of minutes, because it depends on how many there are.

**Longest:** `From someone else. They go into Projects, and their code doesn’t run until you make them yours.` · `They get their own from the
Gallery, without your changes.` beside no switch · `11 apps: Browser, Calendar, Chat and 8 more`.

## 5. A widget that was deleted, renamed or lost a size (T-12681)

**The question before a project is deleted.** `Delete “Tide”?`, `Delete Project` and `Cancel` stay. Under the question, one text:


<div class="tbl" role="region" tabindex="0" aria-label="Table 18: 5. A widget that was deleted, renamed or lost a size (T-12681), scrolls sideways" style="--tw:640px" markdown="1">

| The project is on | Words |
|---|---|
| No layout | as now: `Its files are deleted from this device. This can't be undone.` |
| One layout | `Its files are deleted from this device. Your layout Autumn keeps its place. This can't be undone.` |
| Two | `… Your layouts Autumn and Work keep its place. …` |
| Three or more | `… Your layouts Autumn, Work and 2 more keep its place. …` |
| Several projects deleted at once | `… Your layout Autumn keeps their places. …` · `… Your layouts Autumn and Work keep their places. …` |
| A project that is itself missing, on a layout | `Its saved keys are deleted from this device. Your layout Autumn keeps its place. This can't be undone.` |

</div>


**The place on the page, and the line under it**


<div class="tbl" role="region" tabindex="0" aria-label="Table 19: 5. A widget that was deleted, renamed or lost a size (T-12681), scrolls sideways" style="--tw:1230px" markdown="1">

| What happened | On the place | Name under the page | Line | Button |
|---|---|---|---|---|
| You deleted its project | `Tide` · `was deleted` | `Tide was deleted` | `Its place is kept until you choose.` | `Replace…` |
| Its project isn't on this phone, and PyWidget didn't delete it | `Tide` · `not in Projects` | `Tide isn’t in Projects` | `Its place is kept until you choose.` | `Replace…` |
| Its project is in the list, and its folder isn't there | `Tide` · `missing` | `Tide is missing` | `Its project’s folder can’t be found.` | `Replace…` |
| The project is here, the widget isn't found in it | `Tide` · `not found` | `Tide isn’t found in its project` | `Its name in the code may have changed.` | `Replace…` |
| The same, and the layout has no name for it (an older file) | `Widget not found` | `Widget not found` | `Its place is kept until you choose.` | `Replace…` |
| It lost its size, and one it has fits here | `Countdown` · `no longer in Medium` | `Countdown` | `It comes in Small only now.` · `It comes in Small and Large now.` | `Use Small` |
| It lost its size, and none it has fits here | the same | `Countdown` | `It comes in Large only now, and there’s no room here.` | `Replace…` |
| It has no Home Screen size left | the same | `Countdown` | `It has no Home Screen size now.` | `Replace…` |
| A new title, or a new design | nothing is said; the page shows it | | | `Open` |

</div>


VoiceOver says the name, the line and the place: `Tide was deleted. Its place is kept until you choose. Page 1, row 4, place 1`. On the page the cell says
`Tide was deleted, Page 1, row 4, place 1`. The button says `Replace Tide` or `Use Small for Countdown`.

**Notes after:** `Replaced Tide with Moon phase.` · `Countdown is Small now.` · `Undone.`

**Touch and hold** on such a place has `Replace…`, `Move to` and `Remove`. No Open and no Size; `Use Small` when it is offered.

**Decided**

- The drawing's question says the layout "will show an empty place where Tide was". The place isn't empty, it says Tide was deleted, so
  the question says "keeps its place".
- "was deleted" is said only when PyWidget itself deleted the project, so the name written at that moment is also the proof. In every other
  case PyWidget doesn't know, and says only that it isn't there.
- The name kept is the widget's own title, not the project's: a project can have several widgets.
- Use Small offers the largest size that fits the place. Another one is under Size, by touch and hold, once it is mended.
- A project that comes back from a backup fills its place by itself. Nothing is said.
- The restore's line for a widget that isn't there (section 10) quotes no place: a place can say “not in Projects”, “missing” or “not
  found”.
- **Open:** what a widget already on the Home Screen shows after its project is deleted. The builder looks first; until then the question says
  nothing about it.

**Longest:** `Your layouts Autumn, Work and 2 more keep its place.` inside the question · `no longer in Medium` on a Small-width place: it takes
three lines, so the name may drop to one. VoiceOver keeps both.

## 6. The picker (T-8777)

**The Add sheet**, from + or Add… (on the dock, Add Apps opens at once)


<div class="tbl" role="region" tabindex="0" aria-label="Table 20: 6. The picker (T-8777), scrolls sideways" data-n="3" style="--tw:498px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| Bar | `Cancel` · `Add to row 2, place 3` (on page 2 or later `Add to page 2, row 2, place 3`), as now | |
| Row 1 | `Widget` · `Yours, or from the Gallery.` | |
| Row 2 | `App` · `Search by name, or save a place for later.` as now | |

</div>


**The picker**


<div class="tbl" role="region" tabindex="0" aria-label="Table 21: 6. The picker (T-8777), scrolls sideways" style="--tw:960px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| Bar | Back (iOS's own arrow) · `Add a Widget` · `Cancel`; for a place that holds something `Replace with a Widget` | `Add, Back` |
| The way in from Replace… on an app | `Choose a Widget…` · under it `Yours, or from the Gallery.` | |
| Line over the list | `Page 1, row 2, place 3. Room for Small or Medium.` | |
| The same, nothing fits | `Page 1, row 6, place 4. No room for a widget here.` | |
| Search | `Search widgets` | |
| Chips | the Gallery's own, then `Yours` and `Fits Here` | `Fits Here, on` or `off` |
| Your widgets | `Your widgets`, then each project's name as a head, with its widgets drawn under it | the project's name is a heading |
| Gallery widgets | `From the Gallery` | heading |
| Count, only while searching or filtering | `18 widgets`, `1 widget` | announced when it changes |
| Under a widget that fits | `Small, Medium` (the sizes that fit here, and no others) | `Tide, Small and Medium fit here` |
| Under one that doesn't, with Fits Here off | `Large, on page 2` · `Too large for this layout` | `Trip, Large fits on page 2` · `Trip, too large for this layout` |
| Under a Gallery widget made only of layers, for the seconds its design takes | `Adding…` in place of the sizes | `Adding Countdown`, announced as it starts |
| You have no widgets | `You have no widgets yet. Make one in Projects.` as now | |
| Nothing found | `Nothing matches “tide”.` as now; with Fits Here on also the button `Show All Sizes` | |
| Nothing fits | `No widget fits here.` · `Show All Sizes` | |
| The Gallery can't be read | `The Gallery couldn’t be opened. Your own widgets are here.`; with none of your own `The Gallery couldn’t be opened.` | |
| A place that holds something, under a widget too large for it | `Too large for this place` | `Trip, too large for this place` |
| The size step, when none fits | `Page 1, row 2, place 3. None of its sizes fit here.` | |
| Adding a Shortcut tile, its own screen | `Cancel` · `Add a shortcut` · `Add` | |

</div>


**The size, only when more than one fits**


<div class="tbl" role="region" tabindex="0" aria-label="Table 22: 6. The picker (T-8777), scrolls sideways" style="--tw:561px" markdown="1">

| Where | Words |
|---|---|
| Bar | Back · `Choose a Size` · `Cancel` |
| Line | `Page 1, row 2, place 3. Room for Small or Medium.` |
| A size that doesn't fit | its reason as now: `Too tall here: the page ends at row 6.` and `Place on page 2` when there is room there |
| A Gallery widget you don't have | `It goes into Projects too.` in place of "It goes into Projects once, as Get does." |
| Button | `Place Small`; while a design is made `Adding…`, and VoiceOver announces `Adding Countdown` |

</div>


**After**


<div class="tbl" role="region" tabindex="0" aria-label="Table 23: 6. The picker (T-8777), scrolls sideways" style="--tw:832px" markdown="1">

| When | Note | Button |
|---|---|---|
| One of yours was placed | `Added Tide.` | none: Undo is in the bar |
| A Gallery widget you didn't have | `Added Countdown, and put it in Projects.` | `Undo` |
| A Gallery widget you had | `Added Countdown. It was in Projects already.` | `Undo` |
| A Gallery widget you had, but yours is no longer that widget or not in this size | `Added a new Countdown, and put it in Projects. The Countdown you had is different, and stays as it is.` | `Undo` |
| Undo, the project came with it and is as it came | `Took Countdown off the layout and out of Projects.` | |
| Undo, the project was changed since | `Took Countdown off the layout. You changed its project, so it stays in Projects.` | |
| Undo, its project got something else in it, or it couldn't go out | `Took Countdown off the layout. It stays in Projects.` | |
| Undo, it was in Projects before | `Took Countdown off the layout.` | |
| Undo of any of these, when you have a different Countdown too | `the new Countdown` in place of `Countdown`: `Took the new Countdown off the layout and out of Projects.` | |
| Undo of a Replace that got a widget | the same, then what is back: `Took Countdown off the layout and out of Projects. Tide is back on the layout.` Not said when nothing tells what the widget was called | |
| It couldn't be placed, or its design failed or took too long | `Countdown couldn’t be added, so nothing changed. Try again.` | |
| Cancel while its design is made, and the copy was changed meanwhile or can't go out of Projects | `Countdown stays in Projects.` | |
| It was refused after its copy was made, and the copy can't go out of Projects | why it was refused, then `Countdown stays in Projects.` | |
| The copy has no ID a layout can name, and it can't go out of Projects | `Countdown couldn’t be added to the layout. Countdown stays in Projects.` | |
| The copy you had has no such ID | `Open your copy of “Countdown” once, then try again.` as in section 7 | |
| The Gallery is still making the copy | `Countdown is still being added to Projects. Try again in a moment.` | |
| Its project went while the picker was open | `PyWidget can’t find Countdown any more, so nothing changed.` | |
| It lost that size meanwhile | `Countdown no longer comes in Medium, so nothing changed.` | |
| Replace… (section 5) | section 5's note: `Replaced Tide with Moon phase.` A Gallery widget you had says the same | none: Undo is in the bar |
| Replace…, a Gallery widget you didn't have | `Replaced Tide with Countdown, which is in Projects now.` | `Undo` |
| Replace…, and yours is no longer that widget or not in this size | `Replaced Tide with a new Countdown, which is in Projects now. The Countdown you had is different, and stays as it is.` | `Undo` |

</div>


**The card with Undo**, under the note: `Countdown, from the Gallery` and `Undo`. Its head, `Added to Projects`, is there only when a copy
was made. For one you had there is no head, because Projects got nothing new, and the note over the card says where it was. VoiceOver: `Undo, Countdown`.

In the Gallery, `Get another copy` when a layout's Get made a copy a moment before: `A copy of “Countdown” was added a moment before, so this
one wasn’t made. If you want one more, try again.` It stands after the Gallery's `Couldn’t add it to Projects.`, so it doesn't say Projects again.

VoiceOver announces the note, and the first time adds the place: `Added Countdown, and put it in Projects. Page 1, row 2, place 3.`

**Decided**

- Fits Here starts on. A widget that can't go here only costs a tap. `Show All Sizes` turns it off; "Turn Fits here off" goes.
- One fitting size: a tap on the widget places it. More than one: the size step. There is no Get in the picker and no page for a widget.
- Yours come first, by project, in the order Projects has them; a project with no widget isn't listed. Then the Gallery's, in its own order.
- "Premade" and "By PyWidget" go here: the head `From the Gallery` says it.
- Layouts and Pages aren't in the picker: neither can go on a place. The search field says "widgets" only.
- Example data isn't mentioned here. The Gallery's page and the widget itself say it.
- The Gallery tile's two VoiceOver actions, Get and Add widget (`gallery-search.md` section 8), are dropped. A tile has one action in each place:
  in the Gallery it opens, in the picker it adds.
- A design that couldn't be made says what any failed add says. "PyWidget couldn't make Countdown" named a step the person never asked for,
  and "nothing was added" didn't say that after Replace… the old widget is still there.
- "Its project has no ID to name it by" goes: nobody can act on it. A copy that went out of Projects again is any failed add.
- After Cancel the note says only that Countdown stays: the person knows they cancelled. It gives no reason, because there are two.
- After Undo, "You changed its project" is said only when the person did. When another widget of the set came in, it just stays.
- When the first page is full, + says so (section 1), so the picker opens on a full page only from a place that holds something (Replace…).

**Longest:** `Took Countdown off the layout. You changed its project, so it stays in Projects.` · `Page 1, row 2, place 3. Room for Small or
Medium.` · `Too large for this layout` under a Small tile, two to a row: at the largest text the tiles go one to a row.

## 7. The Gallery's layouts (T-12676)


<div class="tbl" role="region" tabindex="0" aria-label="Table 24: 7. The Gallery&#x27;s layouts (T-12676), scrolls sideways" style="--tw:760px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| Chip, after `All` and `Widgets` | `Layouts` | `Layouts, selected` |
| Head and line | `Layouts` with the count `5` · `Home Screens to start from. You place them.` | `Layouts, 5`, heading |
| A card | `Few pages` · `3 widgets, 12 apps` | `Few pages, 3 widgets, 12 apps` |
| The names | `Few pages` · `Many pages` · `Large and centred` · `Small side by side` · `Cascade`, as now | |

</div>


**One layout's page**


<div class="tbl" role="region" tabindex="0" aria-label="Table 25: 7. The Gallery&#x27;s layouts (T-12676), scrolls sideways" style="--tw:860px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| Title | `Few pages` | |
| The picture | no caption | `Few pages, Page 1: 3 widgets, 12 apps`; each page is one stop |
| Counts | `3 widgets, 12 apps, 1 page` (`2 pages`), counted from the layout | |
| Widgets | `Widgets with sample data: Countdown, Day progress, Overlap clocks.` | |
| Apps | `Change any app for one of yours.` | |
| What Get does | `Get makes a new layout. Your others stay as they are.` | |
| The same, with no layout yet | `Get makes your first layout.` | |
| Button | `Get`, also when you have it already; while it works `Adding…` | `Get Few pages` · `Adding Few pages` |
| Foot | `Only you can place widgets and apps on your Home Screen.` | |

</div>


**After Get**: the new layout's page, in the Layouts tab. The note stays until Undo, the first change, or leaving the page.


<div class="tbl" role="region" tabindex="0" aria-label="Table 26: 7. The Gallery&#x27;s layouts (T-12676), scrolls sideways" data-n="4" style="--tw:800px" markdown="1">

| When | Head | Line | Button |
|---|---|---|---|
| Widgets were added to Projects | `New layout` | `3 widgets came with it. Undo leaves them.` · `1 widget came with it. Undo leaves it.` | `Undo` |
| You had them all | `New layout` | `You had its widgets already.` | `Undo` |
| A shared layout whose project came along (section 4) | `New layout` | `Tide came with it. Undo leaves it.` · `Tide and Trip came with it. Undo leaves them.` Three or more are counted: `3 projects came with it. Undo leaves them.` · `3 widgets came with it. Undo leaves them.` · `1 project and 2 widgets came with it. Undo leaves them.` A Gallery widget is named, and counted, as a widget: several can be in one project | `Undo` |
| A shared layout where nothing came along | `New layout` | (none) | `Undo` |

</div>


Undo here says `Undo New Layout` to VoiceOver: the bar has an Undo too. If the layout was changed meanwhile, it stays: `Couldn’t Do That`
over `This layout has changed, so it stays.` If it was deleted meanwhile, `This layout was deleted, so nothing changed.` stands on the
tab's cards. If the person left the Gallery's page while it was adding, the note waits there with `Open`
(`Open Few pages`).

The button at the foot is section 1's: `Autumn is Current.` · `Make Current`; for a first layout `Place It on My iPhone`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 27: 7. The Gallery&#x27;s layouts (T-12676), scrolls sideways" style="--tw:526px" markdown="1">

| After Undo | Words |
|---|---|
| Where you land | the Layouts tab |
| Widgets came with it | `Took Few pages away. Its 3 widgets are in Projects.` · `Took Few pages away. Its widget is in Projects.` |
| A shared one with projects | `Took Autumn away. Tide is in Projects.` · `Took Autumn away. Its 2 projects are in Projects.` · with Gallery widgets: `Took Autumn away. Its 1 project and 2 widgets are in Projects.` |
| Nothing came with it | `Took Few pages away.` |

</div>


**When Get can't.** One title, `Couldn’t Get This Layout`, and `OK`. Once its page was left the title names it: `Couldn’t Get “Few pages”`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 28: 7. The Gallery&#x27;s layouts (T-12676), scrolls sideways" style="--tw:596px" markdown="1">

| Reason | Words |
|---|---|
| A widget couldn't be added | `“Countdown” couldn’t be added to Projects, so there is no new layout.` |
| A copy of yours can't be named yet | `Open your copy of “Countdown” once, then try again.` |
| It doesn't fit | `This layout doesn’t fit on a Home Screen.` |
| It couldn't be kept | `The layout couldn’t be kept. Try again.` |
| The same, with widgets added already | `The layout couldn’t be kept, but 1 widget was added to Projects. Try again.` · `… but 3 widgets were added to Projects. Try again.` |

</div>


The first two may leave widgets in Projects that came before the one that failed. If so, add `The others are in Projects.`

**Decided**

- Get is always Get. "Added" and "Open" go from the cards, with "Replace your Home Screen layout?", its note, "Replace" and "Your earlier
  layout is back.".
- A second Get gives `Few pages 2`, named as Duplicate names a copy.
- The <span title="The App Store results a buyer sees for a search phrase. The top 10 is the first ten, dated the day we read them.">shelf</span> under the premades goes: the chip is the one place. All shows no layouts, and the search field still says what it searches.
- The drawing's counts are made up: Few pages has 3 widgets, but its page after Get says "2 widgets came with it". The words count what really came.
- The drawing puts Make Current in the note. It stays at the foot (section 1): one button for one thing.
- The kinds a layout starts with are plain words (Phone, Chat, Mail) and never another app's name.

**Longest:** `Widgets with sample data: Countdown, Day progress, Overlap clocks.` · `Small side by side` as a card's name in a two-wide grid ·
`Took Few pages away. Its 3 widgets are in Projects.`

## 8. Background (T-12682)

Written again for the screen as built (commit `c7b27118a4`): the person makes the waves with colours and sliders, and there are no
ready-made looks (#643). "As now" is that commit.

`Background…` in the page's More. It is for the page on show, not the whole layout.


<div class="tbl" role="region" tabindex="0" aria-label="Table 29: 8. Background (T-12682), scrolls sideways" style="--tw:776px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| Bar | `Cancel` · `Background` · `Done` | with nothing changed, Done closes and says nothing |
| Under the bar | `Page 1 · used by 3 widgets` (`1 widget`); with none `Page 1` alone | |
| The two pictures | `Light` · `Dark` | `Page 1, preview in light and dark` as now |
| Head | `Waves` | heading |
| Row 1 | `Built-in` · `PyWidget’s red waves.` | adds `selected` |
| Row 2, always | `This page’s own` · `You choose the colours and the shape.` | adds `selected` |

</div>


**One line under the pictures, the first of these that is true**


<div class="tbl" role="region" tabindex="0" aria-label="Table 30: 8. Background (T-12682), scrolls sideways" style="--tw:640px" markdown="1">

| When | Words |
|---|---|
| Done couldn't keep it | the note's own words: `That background can’t be used. Page 1 hasn’t changed.` Without one: `The background couldn’t be changed. Tap Cancel, then open this screen again.` Both as now |
| The page had its own waves and Built-in is chosen | `After Done, only Undo brings this page’s own waves back.` |
| Some widgets haven't been drawn | `1 widget isn’t drawn yet, so it isn’t counted. Run it, then open this screen again.` as now (`2 widgets aren’t …`) |
| A widget here is on another page too, at the same size, and shows that page's | `1 widget is on another page too, at the same size, so it doesn’t show this page’s background.` · `2 widgets are on another page too, at the same size, so they don’t show this page’s background.` |
| No widget on the page shows it | `No widget on this page shows its background.` |
| A choice here goes to another page as well | `1 widget is on another page too, at the same size, so its background changes there as well.` · `2 widgets are on another page too, at the same size, so their background changes there as well.` |
| This layout isn't Current | `Autumn is Current, so the widgets on your Home Screen keep its backgrounds.` as now |
| This iPhone's measures aren't known | `PyWidget can’t tell where your widgets sit on this iPhone, so each one shows the whole picture.` (`this iPad`) |
| A widget is here more than once | `1 widget is in this layout more than once at the same size, so each copy shows the whole picture.` (`2 widgets are …`) |
| Otherwise | `The waves join up only when your widgets sit where this layout puts them.` as now |

</div>


"Isn't drawn yet" comes before "No widget": until every widget is drawn, PyWidget can't say that none shows it. "Is Current" comes before the two about how a
widget is drawn: on a layout that isn't Current those say nothing about the phone.

**Colours and shape**, only with This page's own


<div class="tbl" role="region" tabindex="0" aria-label="Table 31: 8. Background (T-12682), scrolls sideways" style="--tw:879px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| Head | `Colours` | heading |
| Two rows, each with its swatches and Aa | `Light` · `Dark` | `Light, 4 colours` · `Dark, 4 colours` |
| − and + | `Number of colours`, the number under it | `Number of colours, 4` |
| Under them | one of the lines below | |
| Head | `Shape` | heading |
| Three sliders, each with its number | `Wave spacing` · `Wave length` · `Wave height` · `64 pt` | `Wave spacing, 64 points` |
| A row's own screen, title | `Light Colours` · `Dark Colours` | |
| Its list | `Colour 1`, `Colour 2` … | |
| Under its list | `Colour 1 is at the top of the page. After the last one they start again.` | |

</div>


**Can the words be read?** One line under Colours:


<div class="tbl" role="region" tabindex="0" aria-label="Table 32: 8. Background (T-12682), scrolls sideways" style="--tw:640px" markdown="1">

| When | Words |
|---|---|
| Every colour is fine | `Aa shows a widget’s words where they are hardest to read.` |
| Not in light | `In light, a widget’s words may be hard to read. Lighter colours help.` |
| Not in dark | `In dark, a widget’s words may be hard to read. Darker colours help.` |
| Neither | both lines, light first |
| Only the quieter words, in light | `In light, a widget’s quieter words may be hard to read. Lighter colours help.` |
| Only the quieter words, in dark | `In dark, a widget’s quieter words may be hard to read. Darker colours help.` |
| Wide waves leave no room for the last colours | `This page has room for 6 of the 12 colours.` |

</div>


Quieter words need 4.5 to 1, as all words do. The colours a page starts with are judged like any others. On a page whose widgets
have quieter words the line shows from the start: the two quieter colours reach only 3.21 and 2.59 to 1 on the deepest light one
(#ea9a90), and the quietest 3.85 on the deepest dark one (#671b15). The approved colours don't change.

The line for light or for dark also stands under that row's own list, over "Colour 1 is at the top". It stops nobody: Done works.
"May", because a widget can have a text colour of its own.

**After Done**, a note on the page


<div class="tbl" role="region" tabindex="0" aria-label="Table 33: 8. Background (T-12682), scrolls sideways" style="--tw:449px" markdown="1">

| When | Words |
|---|---|
| This page's own | `Page 1 has a new background.` as now |
| Built-in | `Page 1 uses the built-in background again.` as now |
| Undo | `Undone.` (section 1), in one tap for the whole page |

</div>


**Cancel, with something changed.** An alert: `Throw away your changes?` · `Throw Away Changes`, red · `Keep Editing`. No line under the
question: the title says it all. With nothing changed Cancel closes.

**Simpler on the screen itself**

1. The three shape rows have − and + and a slider for the same number. Keep the slider, take − and + away, and let VoiceOver move the
   slider by the same steps (1, 10 and 1), since VoiceOver has only − and + today.
2. `Background…` stands in More, in a widget's touch-and-hold menu and in its VoiceOver actions. Keep More. In a widget's menu it reads as
   that widget's background, and it changes the page's.
3. The readability line is on the first screen, and the colours are changed on the second, where nobody sees it. It has to stand on both.
4. The line under This page's own no longer changes while the person works. The warning moves under the pictures and shows only when it is true.

**Decided**

- "Band" goes: the screen had waves, bands and colours for two things. A stripe is a colour, and the shape is of the waves.

- The board line says None. The row says `Built-in`, because a widget that shows the page's background always draws one: with nothing chosen it
  draws PyWidget's red waves. "None" would promise an empty ground. In the tests and the file it stays None.
- In a place's touch-and-hold menu, Background › Its own goes, with "You can't change Tide's background here yet." It changes nothing. A
  widget's own background is changed in the widget: `Open`.
- "Widgets on your Home Screen use the backgrounds of your Current layout." goes; the line that names the Current layout replaces it, and only
  shows when it matters.
- One line under the pictures, not a stack of up to four. Frames 11 and 12 also draw One loop, Still and Moving: they stay out, nothing in
  the file holds them.
- More's row is dimmed only on a page with nothing on it. With widgets that don't use the background, the screen opens and says so.

**Longest:** `PyWidget can’t tell where your widgets sit on this iPhone, so each one shows the whole picture.` · `Number of colours` beside
− and + · both readability lines together. At the largest text the two pictures stand one above the other.

## 9. App Opens (T-12680)

**In Add Apps.** The rest of the list keeps its words.


<div class="tbl" role="region" tabindex="0" aria-label="Table 34: 9. App Opens (T-12680), scrolls sideways" style="--tw:930px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| The sort, only when an app has a count | `Name` · `Most Opened` | `Sort by` first, then the choice and `selected` |
| Under it, on Most Opened | `Counted by your automations in Shortcuts.` | |
| An app with a count, on Most Opened | `Chat` · `Opened 212 times in 28 days` · `Opened 1 time in 28 days` | `Chat, opened 212 times in 28 days` |
| The rest | `Not counted`, then the apps by name | heading |
| No app has a count | no sort and no word about it | |
| Searching | the same sort holds; heads without rows go | |

</div>


**Settings, App Opens**


<div class="tbl" role="region" tabindex="0" aria-label="Table 35: 9. App Opens (T-12680), scrolls sideways" style="--tw:767px" markdown="1">

| Where | Words | VoiceOver, where it differs |
|---|---|---|
| The row in Settings | `App Opens` · at the right `4 apps`, `1 app`, or nothing | |
| Title | `App Opens` | |
| No counts | `No opens counted.` | |
| Counts | each app, most first: `Chat` · `212 times`, `1 time`; under the list `Only the last 28 days count.` | `Chat, opened 212 times in 28 days` |
| Head | `How counting works` | heading |
| 1 | `In Shortcuts, make an automation that runs when an app is opened.` | |
| 2 | `Add the action Count App Open and choose the same app. If it isn’t listed, add it to a layout first.` | |
| 3 | `Do this for each app you want to count.` | |
| Foot | `PyWidget can’t see which apps you have or open. It only hears from your automations. The counts stay on this device and only sort the apps in Add Apps.` | |
| Button, only with counts | `Forget Counts…`, red | |
| The question | `Forget all counts?` · `The counts of 4 apps are deleted from this device. Your automations stay, so counting starts again. This can’t be undone.` (`The count of 1 app is deleted …`; when the counts can't be read `All counts are deleted …`) · `Forget Counts` · `Cancel` | |
| After it | `Counts forgotten.` as now | announced |
| It failed | `The counts couldn’t be forgotten. Try again.` | |

</div>


**In Shortcuts**


<div class="tbl" role="region" tabindex="0" aria-label="Table 36: 9. App Opens (T-12680), scrolls sideways" style="--tw:498px" markdown="1">

| Where | Words |
|---|---|
| Action | `Count App Open` · `Count an open of [App]` as now |
| Its description | `Adds one to how often you opened an app. Use it in an automation that runs when the app is opened, and choose the same app here. The counts stay on this device and only sort the apps you can add to a layout.` |
| The choice | `App`: every app on any layout, and every name in PyWidget's own list; by name |
| Couldn't be kept | `The open couldn’t be counted. Try again.` as now |
| The name can't be used | `PyWidget can’t count this app. Choose it again in this automation.` |

</div>


**Decided**

- An app once chosen goes on being counted, also when it is on no layout. So "You don't have a Home Screen layout yet", "Your Home Screen layout
  couldn't be read" and "isn't an app in your Home Screen layout now" go.
- The screen lists the counts. A person who may delete something should see it first. It deletes all at once, never one app.
- The count belongs to the name. Renaming an app on a layout starts a new count; nothing on screen says so, and the docs page does.
- "Usage", Daily, Sometimes, Rarely, the guess, "Use counts" and "Opens your automations counted" go, and the question before forgetting no
  longer mentions them.
- "No opens counted." has no "yet": it is also what stands there after Forget Counts, and when the file couldn't be read.
- The words "Most Opened" are only the sort's name. No line says "most used", "screen time" or "this iPhone".
- The texts inside Shortcuts name no Apple product, so its name goes from the description and from the errors. PyWidget's own screens may say
  Shortcuts, as they do for a Shortcut tile.
- `privacy-policy-draft.md` and `review-notes-draft.md` say "an app in the plan". They become "an app you choose", in this line's own work.

**Longest:** the foot under How counting works · `Opened 212 times in 28 days` beside a tick · `Counted by your automations in Shortcuts.` The
sort's two names fit side by side until the largest sizes; there they become a menu that reads `Sort by Name`.

## 10. Layouts in a backup (T-8653)

Only the lines that were draft at commit `0fce2ea7c8`. They keep the straight apostrophe the backup's other lines have, because they
stand in the same alert.


<div class="tbl" role="region" tabindex="0" aria-label="Table 37: 10. Layouts in a backup (T-8653), scrolls sideways" style="--tw:640px" markdown="1">

| When | Words |
|---|---|
| Backed up, layouts and no project | `1 Home Screen layout is in the backup.` · `3 Home Screen layouts are in the backup.` as drafted |
| Projects from someone else, or restored and not made yours | `“trip” wasn't backed up: it isn't marked as yours. If it's yours, open the project and tap Make It Mine, then back up again.` · `“maps” and “trip” weren't backed up: they aren't marked as yours. For each one that's yours, open the project and tap Make It Mine, then back up again.` Every one is named, however many (T-13461) |
| Nothing at all to back up | `There's nothing to back up yet.` |
| Nothing can go in, and something was left out | `There's nothing PyWidget can back up yet.` Then the lines on what was left out, a blank line between two (T-13461) |
| Restored, layouts and no project: they came back | `1 Home Screen layout was restored.` · `3 Home Screen layouts were restored.` as drafted |
| They were here already | `The Home Screen layout in the backup is already here.` · `Every Home Screen layout in the backup is already here.` as drafted |
| None could be restored | `No Home Screen layout was restored.` as drafted. The reason stands below, under Layouts not restored |
| A restored layout has widgets that aren't here | `1 of its widgets isn't in Projects. Its place is kept: replace it on the layout.` · `2 of its widgets aren't in Projects. Their places are kept: replace them on the layout.` |
| More layouts than a backup holds | `1 Home Screen layout isn't in the backup: it holds up to 200.` · `3 Home Screen layouts aren't in the backup: it holds up to 200.` |
| A layout can't be read | `A Home Screen layout wasn't backed up: PyWidget can't read it.` |
| One an earlier Get replaced, and no layout to stand beside | `An earlier Home Screen layout wasn't backed up. It comes back to Layouts when you make a new one.` |
| A restored layout took the place of one with its name | the one that was here is `Autumn before` |

</div>


**Decided**

- "It's code from someone else" goes. A person's own project, restored from their own backup, has the same mark until they say it is theirs,
  so the line could be false. The new one is true of both and says what to do: the project's page has `Make It Mine`.
- "There are no projects of your own to back up yet" goes, because a layout is now enough for a backup.
- "Home Screen layout" in full, not "layout": Settings and the restore sheet's head say it so, outside the Layouts tab.
{% endraw %}

</div>
