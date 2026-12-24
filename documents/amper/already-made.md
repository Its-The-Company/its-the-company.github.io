---
layout: "default"
title: "What happens to widgets already made (T-12772)"
section: "documents"
description: "The rule: no widget changes its look because of an update. A look changes when a person picks a theme, or changes a theme of their own after being told how many widgets use it."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/already-made.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/themes-in-setup/already-made.md</code></span></div><h1>What happens to widgets already made (T-12772)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/maren.svg' | relative_url }}" alt="Maren" title="Maren"><span>By <a href="{{ '/cast/maren.html' | relative_url }}">Maren</a>, Product and visual designer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Maren, 2026-12-24. Details for [../themes-in-setup.md](themes-in-setup.html). "Today" lines were read in the code; "Then"
lines are the plan, and the tasks on the main page name the test that would show each one.

**The rule: no widget changes its look because of an update.** A look changes when a person picks a theme, or changes a
theme of their own after being told how many widgets use it.


<div class="tbl" role="region" tabindex="0" aria-label="Table 1, scrolls sideways" style="--tw:1280px" markdown="1">

| Widget | Today | Then, until someone picks | When someone picks |
|---|---|---|---|
| Builder design on Paper, no colours of its own (62 of our 90) | Paper, as fixed colours in its code | The same file, the same drawing. Setup says "Paper" | Compiled once so its code names the theme's values. Checked: in its own theme it draws as before. Then every colour changes; a typeface or corners the maker set stay (40 of the 90 set none of the three) |
| Builder design on Paper with some colours of its own (11 of our 90) | Paper round its own colours | The same | The theme's part changes, its own colours stay, and Setup says so on the row |
| Builder design with No theme (17 of our 90) | The phone's named colours, which are Paper's greys since T-9438 | The same. Setup says "No theme" | Dressed. The way back is the row "No theme", which says "Made with this". These have no maker's value to write down, so the code says "if nobody picked, as the iPhone draws it" |
| Design whose theme values were changed by hand (0 of ours; people may have some) | Those values | The same. The Theme page shows it as its own row, "Its own colours, based on Paper" | Dressed. That row brings the old look back |
| Design on a retired theme | That theme | The same. The retired theme is listed on that widget only | Dressed |
| Premade written in code, named colours only (21 of 23) | Paper | The same | Dressed whole by the table alone: no compile |
| Claims and Patterns, and any Python widget with colours in its code | Its own colours | The same | Named colours change, fixed ones stay. If nothing would change, the row says "Uses its own colours" and is not a button |
| A picture or chart drawn by Python itself | Its own colours | The same | Stays. A Python layer that asks for the theme's ground gets the new one at its next run |
| A copy already on a Home Screen | Its widget's look | "As in the App" | Its own Theme row changes that copy only. The Home Screen can't compile, so on a Builder widget made before this the row offers only "As in the App" until a theme has been picked once in Setup |
| A widget placed from an older version | As it was sent | As it was sent. Nothing is compiled during the update | At its first pick |

</div>


## The premades

All 18 Builder premades with a theme are on Paper already. Nothing about them changes on the day this ships. What changes is
what a person can do: Get, then Setup, then Theme. The Gallery keeps View and Get only, with no theme question before Get
(gallery-get.md). Its "Paper" filter stays right for how a premade arrives. Its count of what "follows a theme" is wrong
today (3 of 69 in the study part) and becomes right once the drawn widget names the theme's values.

## Themes and Pro

No widget theme is Pro today (today.md). The Investors ruled that all theming is free for now and that they will decide
closer to launch (#534). So this plan adds no lock and draws none. If a theme is ever made Pro, one rule should be settled
with it: **a widget that already wears it keeps it.** Changing somebody's Home Screen because a purchase ended would break
the rule at the top of this page.

## Where the pick is kept, and what carries it

**In the project's own list, `pywidget.json`**, as one new part: each widget's name and its pick. Read in the code:

- Duplicate copies a project's whole folder (`ProjectCardActions.swift` 106), so the pick is copied.
- A project file and PyWidget's backup carry `pywidget.json` already (`ProjectTransfer.swift` 356). A new file of its own
  would have been **silently left out** of both, since that function lists what goes in.
- The list's reader keeps a part it doesn't know (`app_manifest.py` 784-830), so an older PyWidget shouldn't lose the pick.
  To be shown by a test in both halves of the reader, Python and Swift.
- One effect to accept: a backup decides "already here" from a project's files without this list (`ProjectBackup.swift` 12).
  Restoring a backup over the same project therefore doesn't bring back an older theme pick.

The extension can't read the project folder. The app writes what it needs into the shared `scripts/<widget>/` folder, the
way settings are written now. The project's copy is the true one, and the app can write a widget's shared one again.

**A placed copy's own pick is different** (found in the review). iOS keeps it with the copy's other Edit Widget settings, as the
theme's name only (`WidgetPlacement.swift` 584-640). So the themes a copy may wear are kept in the shared store too, and a
theme the person deletes leaves their list but stays in that store while a copy may wear it. The app can ask iOS which
settings the placed copies have; if it gets no answer, it keeps the theme.

**One copy of each theme, not one per widget.** The list is refused over 64 KB (`ProjectManifestReader.swift` 89), a theme may
be nearly 16 KB, and a project can hold 16 widgets, pages and scripts. Widgets that wear the same theme share its copy, and
the size is checked before anything is written: a pick that would go over is refused with a sentence, and nothing is lost.

**Names.** The pick is filed under the widget's name. A rename moves it, a delete removes it, and a new widget that takes an
old name starts with no pick. An older PyWidget that renames a widget would leave the pick behind; the widget then draws as
its maker made it, and a leftover pick is dropped the next time the list is saved.

**Done, Throw Away and earlier versions.** A pick follows decision 8 of `setup-tab.md`: written at once, so a placed widget can
show it before Done; counted on Done's dot; put back by Throw Away Changes. Earlier versions of a project include
`pywidget.json` (`ProjectHistory.swift` 9), so restoring one brings its pick too. The one exception is the first pick on a
Builder widget made before this: it needs a compile, so the stage shows it at once and the Home Screen gets it with Done,
together with any other edits. That is one run, the same as any Done, so a widget that counts its runs counts one more.

A compiled widget that names theme values carries the maker's colours beside each name, but an **older app can't read the new
form at all**. A shared project must say which version it needs, as it does for other new parts.

## What could go wrong, and what would catch it


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What could go wrong, and what would catch it, scrolls sideways" style="--tw:640px" markdown="1">

| Risk | Caught by |
|---|---|
| The compiled-once widget draws a little differently in its own theme | For all 90 designs in every size, light and dark: the new tree, filled with its own theme, equals today's tree, value for value. None of the 90 has hand-changed values, a mixed light and dark, a retired theme or a fade from the theme's ground, so a made-up design for each is added |
| A fade from the theme's ground turns plain, because a tree's fades take colours only today (`compiler.py`, `fill`) | Fades learn to name a theme's value in task 6; the made-up fade above |
| A placed copy loses its look when its theme is deleted | A test that deletes the theme and compares the copy's drawing |
| A theme leaves words hard to read | The contrast check of screen-themes.md: never refused, the nearest colour that passes is offered. On a widget with its own colours it can't check the pairs it doesn't know, and the row says which colours stay |
| Changing the look starts a game again | A test that a copy's folder is the same before and after a Theme pick |
| A copy with settings of its own misses the widget's theme, because it is drawn from its own folder (`PyWidget.swift` 135-140) | The theme is looked up by the widget, never by the copy's folder; a test with one copy of each kind |
| Kept pictures show the old look | The theme is already in a picture's name; a test that a pick draws a new one |
| A theme's owner changes it and is surprised by six widgets changing | "Used by 6 widgets" stands on the page before the change, and the change can be undone |

</div>
{% endraw %}

</div>
