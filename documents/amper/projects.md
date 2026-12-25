---
layout: "default"
title: "Projects, the new-project chooser, the Builder and the Page: where the buttons go (T-6068)"
section: "documents"
description: "Not changed: the search field (people search when the list is long; it is a second tap, not a first), the tab bar, the words."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/projects.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 38 · Sat Nov 28</span><span><code>pywidget/docs/design/ui-review/projects.md</code></span></div><h1>Projects, the new-project chooser, the Builder and the Page: where the buttons go (T-6068)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-11-28. Part of the UI review ([README](ui-review-readme.html)) an Investor asked for on #325 (c7249905259, 10:12 PM ET; c7249946177, 10:16 PM ET). **Proposals only.** Paper and Studio (`creative/approved.md`, item 9) stay the app's look; nothing here changes the app until the Investors say so. The two new screens are drawn in the look picker, in all three looks, light and dark: [Projects, proposed](/app/looks/#look=swiss&screen=projects-2&mode=light) and [New project, proposed](/app/looks/#look=swiss&screen=new-project&mode=light). Their source is `pywidget/docs/design/new-look/screens.py` (`projects_v2`, `new_project`), HTML only: no still set draws them, so every PNG already drawn comes out unchanged.

## The rule I measured against

1. **What people do most is largest and nearest the thumb.** On a 393 by 852 pt phone the thumb reaches the bottom 40 percent of the screen easily and the top-right corner last. A thing done many times a day gets a full-width target (44 pt tall or more) low on the screen; a thing done once a week gets a small control, up and to the right, where iOS puts "+" and "Edit".
2. **One obvious next step per screen.** If a screen has two things in the accent colour, one of them is lying about its importance.
3. **Apple's shapes for ordinary interactions** (Worker rule 1): a "+" in the navigation bar, a sheet for a chooser, "Cancel" top-left, "Done" top-right, a list row for "add one more".

## Projects

### What the drawn Projects does today

- The three ways to make a project (With blocks, From the Gallery, With Python) take the band from 198 to 340 pt: the best space on the screen, under the search field, in the accent colour.
- The projects themselves start at 390 pt, so on a phone four cards show and the rest is below the fold. A person who opens the app to change a widget they already have (the common case, as an Investor says) scrolls past the start buttons every time.
- "Select" sits top-right on its own surface, as big as a primary button, for an action most people use once a month.

### Proposed: [Projects, proposed](/app/looks/#look=swiss&screen=projects-2&mode=light) (`projects-2`)


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Proposed: Projects, proposed (projects-2), scrolls sideways" data-n="1" style="--tw:680px" markdown="1">

| # | Change | Why |
|---|---|---|
| P1 | **The start buttons go.** One round **"+"** (36 pt, accent) sits top-right in the navigation bar, where iOS puts it in Notes, Reminders and Files. It opens the chooser below. | Making a project is rare next to opening one. The accent colour now marks one thing on the screen: "+". |
| P2 | **"Select" becomes a plain text button** beside "+", no surface. | It is an occasional action; it should not look like a primary button. |
| P3 | **A "Keep going" card leads**, full width at 204 pt: the project you were last in, its picture, and two buttons on the card: **Edit** (filled) and **Preview**. Tapping anywhere else on the card opens it too. | The most likely next tap is the project you were just working on; it gets the largest target highest in reach. Preview is on the card because an Investor named "edit or preview" as the two common acts, and Preview should not need the editor to open. |
| P4 | **"All projects"** follows at 356 pt with the cards in two columns, sorted "Recent first" (the link on the right changes the sort). The grid keeps its place (390 pt) and four cards still fit above the tab bar. | The band above the grid now holds the project you were in, not three ways to start another; nothing people open moved down. |
| P5 | **The empty state leads with one way to start, not three** ([First run](/app/looks/#look=swiss&screen=first-run&mode=light), as Ines proposes in [first-run-editor.md](first-run-editor.html)): one filled row, **"Start a project"**, opens the same chooser; **"Try a finished widget"** is the quiet second row; "Start from scratch" and "Import a project" become small pills; the "+" is already top-right. | With nothing to open, making a project is the main act, so it gets the one filled row and is not hidden behind "+"; the "+" beside it teaches on day one where day ten's control lives. |

</div>


Not changed: the search field (people search when the list is long; it is a second tap, not a first), the tab bar, the words.

## The new-project chooser (`new-project`)

[New project, proposed](/app/looks/#look=swiss&screen=new-project&mode=light): "+" opens a sheet over Projects (Projects shows dimmed behind it, so the person knows where they are).


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: The new-project chooser (new-project), scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| # | Element | Where and how big | Why |
|---|---|---|---|
| N1 | Name field | First, full width, "Untitled project" as the placeholder | Optional; the project can be renamed later, and the Builder opens either way. |
| N2 | **What it holds**: Widget, Page, Plain script | A list card, 60 pt rows, with a check circle on the right; Widget and Page are on by default | an Investor's direction: pick the product(s), and the Builder assumes the choice. Checks, not a single-choice picker, because a project can hold more than one. One line under each says what it is in plain words. |
| N3 | "Starts with widget.py, page.py and settings.json." | One grey line under the list, changing with the checks | The person sees which files will be made before pressing the button: no surprise in the Builder. |
| N4 | **Open in the Builder** | The only filled button on the sheet, full width, 54 pt tall, at 610 pt from the top: in the thumb's zone | The one obvious next step (rule 2). |
| N5 | **Other ways**: From the Gallery, From scratch | Two half-width, grey, 44 pt buttons under the main one, with a line saying what From scratch means ("an empty project: you write every file yourself") | an Investor asked for From scratch to stay, smaller and less prominent. From the Gallery belongs here too, because it is a way to make a project and the Projects page no longer shows it. |

</div>


Open question for the Investors: **does a plain script also open in the Builder?** The sheet says the Builder opens whatever is picked; if only widgets and pages have blocks, a script-only project should open in the editor instead, and the button's words would change with the checks ("Open in the editor"). I drew the simple version. *Answered: yes (#608, answer A), and built so (T-8092, 2026-12-25).*

What the app would need: a `NewProjectSheet` (SwiftUI `.sheet` with a medium-to-large detent), a `ProductKind` set on the project, and a starter file per kind written by the runtime before the Builder opens. Idris sizes this; it is an app slot, not a design one.

## The Builder ([as drawn](/app/looks/#look=swiss&screen=builder&mode=light))

No new screen; these are placement notes for whoever draws the next Builder pass.


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: The Builder (as drawn), scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| # | Today | Proposed | Why |
|---|---|---|---|
| B1 | "Add a block" is a small text link at the right of the "Today · 5 blocks" row, mid-screen. | A full-width **"Add a block"** row at the bottom of the block list, 48 pt tall, in the accent: the last row, as "Add Event" is on the Page. | Adding a block is the Builder's commonest act after choosing one, and the bottom of the list is nearest the thumb and where the new block will appear. |
| B2 | The navigation bar has "Projects" (back) and the name, nothing on the right. | **"Done"** top-right, which saves and returns; the back arrow stays. | Apple's convention for an editing screen; today the only way out is the back arrow, which reads as "discard" to some people. |
| B3 | "Small / Medium" is a segmented control in the row under the stage, beside a grey sentence. | The control moves **onto the stage**, bottom-right corner, 30 pt tall; the sentence ("Fits small and medium") stays alone in the row. | The control changes the stage; putting it on the stage ties the cause to the effect, and the row under the stage stops holding two unrelated things. |
| B4 | The chosen block's settings (Shows, Tint with the Home Screen) open inline, inside the ringed row. | Keep. | Right as drawn: the settings sit where the person just tapped, and nothing covers the stage. |
| B5 | "Blocks / Code" segmented control at the top, full width. | Keep, but at 30 pt rather than 34, and only when the project has code. | Switching to Code is rare for a blocks person; the control is a convention worth keeping, at a size that does not compete with the stage. |

</div>


## The Page ([as drawn](/app/looks/#look=swiss&screen=page&mode=light))


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: The Page (as drawn), scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| # | Today | Proposed | Why |
|---|---|---|---|
| <span title="The starting recipe a lane uses to look for ideas. G2, for example, starts from public datasets.">G1</span> | "Add Event" is a row inside the Events list, after the three events. | Keep. | Apple's own shape (Reminders, Calendar lists); it is where a person looks for it. |
| G2 | "Show on Small" (which event the small widget shows) sits at the bottom, under a grey explanation, two cards below the widget. | Move it **directly under the widget well**, where the caption "How your widget looks now." is, so the control and the picture it changes are 6 pt apart; the explanation ("Medium shows the next three…") goes under it. | The control changes the preview above; a person should see the change where they made it. |
| G3 | No "Edit" on the right of the navigation bar. | **"Edit"** top-right for reordering and deleting events (swipe to delete stays). | Convention; without it, deleting an event is a hidden gesture only. |
| G4 | Past events sit inside the same card under a "Past" row. | Keep, but collapsed to "Past (1)" with a chevron when there are more than three. | The common act (the next event) stays near the top as past events pile up. |

</div>


## What I did not do

- No change to the look, the palettes, the fonts or the panel shapes; the proposals are drawn in all three looks so the placement can be judged apart from the look.
- No change to the app, its words elsewhere, or the still sets (the PNGs). Only HTML for the picker, plus this page.
- The Builder and Page changes are written, not drawn; a second pass would draw B1 to B3 and G2 as `builder-2` and `page-2` the same way.
{% endraw %}

</div>
