---
layout: "default"
title: "ADR-015: Projects goes; every widget, every Page and every script is its own item on Home"
section: "documents"
description: "Today a project is a folder that can hold several widgets, Pages and scripts, which share its files. That goes. On a page named Home, every widget is one item and every Page is one item. Scripts are a third kind of\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/build-plan/decisions/' | relative_url }}">← Decisions</a><a href="{{ '/documents/amper/adr-015-home-items.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Decision</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/decisions/ADR-015-home-items.md</code></span></div><h1>ADR-015: Projects goes; every widget, every Page and every script is its own item on Home</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
- Status: **accepted** by Ines (<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">chair</span>), 2026-12-25, on Evan's decision of the same day (below). **Decided, not built.** Until the split in section 5 is on main, the app still works as ADR-012 says. Idris and Pernille read sections 3 to 7 before steps 2, 3 and 4 of the plan are built; what they correct is added here as a dated line.
- Replaces: **ADR-012** (one project, one folder, one ID). Section 9 says, part by part, what of it stands.
- Asked by: Evan (an Investor) on #503, both recorded in `log/rulings.md` on 2026-12-25: 9:07 PM ET (c8082069051, Projects goes from the app) and 10:10 PM ET (c8083201232, his five answers).
- Told to him: our replies on #503, c8082328488 (what changes on each screen, and what is lost) and the one after his answers (the order, and that no screen is built before he has seen its drawing).
- The steps, what each waits for and how each is proven: [`ops/plans/home.md`](../company/home.html).
- Read for this: the code at 3fe8352fc9, and four readings made on 2026-12-25 by Idris (the app), Pernille (the files and the Python side), Maren (the screens) and Ines (the plan); then Idris's technical steps of the same evening, which corrected sections 2, 3, 4, 5 and 7. Nothing was run.

## Plain summary

Today a project is a folder that can hold several widgets, Pages and scripts, which share its files. That goes. On a page named **Home**, every widget is one item and every Page is one item. Scripts are a third kind of item, hidden until a setting shows them.

An item has its own files, its own saved data and keys, its own History and its own chat. A widget and a Page can share saved data, through one setting the person sees. They never share code.

Projects that hold one thing look the same afterwards. A project that holds several is split once by the app, after a backup and with an Undo. Nothing is deleted. Widgets already on a Home Screen keep running, and that is shown on an iPhone before any build has the change.

## 1. Evan's five answers


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. Evan&#x27;s five answers, scrolls sideways" data-n="1" style="--tw:1000px" markdown="1">

| # | Question | His answer | What it decides |
|---|---|---|---|
| 1 | Do plain scripts stay? | "A, although hidden somewhat (through an advanced settings option or some similar way)" | Scripts are a third kind on Home, behind a setting |
| 2 | How does a Page change what a widget shows? | "A." | A widget and a Page can share saved data by one setting, never code |
| 3 | One copy of the code each, or a shared one? | "A: I don't understand the 'personal library' part, but theu should have their own copies" | Each widget has its own copy of its code and components; no personal library is part of this |
| 4 | New Page features now? | "Not yet. Rework the infrastructure, but we want to perfect widgets first before diving into Pages" | A Page becomes an item that any widget or button can open, and nothing more; #610 stays paused |
| 5 | When? | "Do this as soon as it is safe. It is high priority for the next build, but should be placed wherever it can be done most efficiently" | The next build, in the order of [`ops/plans/home.md`](../company/home.html) |

</div>


## 2. The item

1. **One item is one folder, one ID and one `pywidget.json`,** and it makes one thing: one widget, one Page, one script, or one icon set. The folder can hold any number of files; a helper file is part of the item that uses it, not an item.
2. **A widget's sizes are one item.** Small, Medium, Large and the Lock Screen sizes of one widget stay together, with its components, and links between components inside that widget keep working (T-12796).
3. **A Page is named by its item's ID and its internal name,** never by its title, so a rename breaks nothing. It is written `<item ID>.<internal name>`; a bare name still means "in my own item", so no choice stored today is rewritten (Idris). Any widget, button or layer may open any of the person's own Pages.
4. **"The project's first Page" ends for new things.** Every new link names its Page. Old links that name none are answered by the record in section 4.
5. **The file format stays** (ADR-012 section 4, format 2). Its `outputs` can still name several things, so old files, backups and shared files can always be read. The app no longer makes such a file.
6. **Home lists what the files make, not the folders.** Where one folder still makes several things (a project not split yet, one put back by Undo, a script that stays beside a widget), each has its own card, and the card says which other item it shares files with. So there is never a project that Home can't show.

**Scripts.** A script is a file the manifest names as something to run. A helper file isn't one. The setting is off for a new person. It turns itself on for anyone who already has a script, and when a script arrives later by import, restore, Get or the Files app, so that nothing a person has is hidden from them without a word. Shortcuts and Siri run a script whether the setting is on or off.

**Folders on Home** only tidy: they share nothing.

**Not part of this:** a personal library of components (T-7110 stays a separate request), new Page features (#610), and layouts, which keep their own tab.

## 3. Sharing saved data

1. A connection joins a widget and a Page and shares **the saved files the two have in common**. The person sees it on both, and can turn it off on either.
2. A connection never shares a `.py` file, a component, a key, a History or a chat.
3. Python that already works goes on working: `open("list.json")` in a connected widget and in its Page gives the same saved data. How that is done is Pernille's and Idris's to design, on one page, before step 3 of the plan is built. Idris proposes a copy in each item, brought up to date at every save. When both changed at once, the older one is kept as a version in that item's History, so neither is lost. The name must not be `files.shared()` or `pywidget.shared`, which mean something else today.
4. After a Page saves, each connected widget draws again, as it does today inside one project.
5. **The split connects what shares a file today.** A widget and a Page of one project that use the same saved file are connected. If the app can't tell, it connects them: a connection nobody needed can be switched off, but a missing one would make a widget stop updating with nothing to say why.
6. The same holds for two widgets, or a script and a widget, that share a saved file today. The split keeps that as a connection. New connections are only between a widget and a Page, as Evan answered.
7. This is built **before** the split. Without it, a list or tracker edited on a Page would stop changing its widget.

## 4. Where each thing came from

The app keeps one record: old project ID and part name, to the item it is now. It has a file of its own, because an older version of the app would drop it from the app's index; each new item's project file also says where it came from, so a lost record can be made again. It is written by the split and by every import that opens several items, and never by hand. These ask it when they find an old name:

- a tap or link that names a Page of an old project, or "its Page" with no name
- a layout, which names each widget by project ID and part (ADR-013)
- Shortcuts: Open Page, and Run Script, which finds a script by its folder and file name
- an old backup or shared file, when it is opened or restored
- History and Edit with AI, to say where an item came from

**A restore, or a file with several items in it, gives every item a new ID.** So the links and connections between items that arrive together are rewritten to the new IDs as they arrive, and a widget and its Page still belong together afterwards. That never changes a link of an item already on the phone, and a link to something that didn't arrive is treated as one to a deleted Page.

If the record has no answer, the tap does what it does with nothing chosen, and says the Page is gone. For a widget's or button's tap that is today's behavior and it stays. A link or Shortcut that finds no Page opens the Projects list with no word today; step 1 of the plan mends that.

## 5. The split of existing projects

**Who is touched.** A project with one thing in it isn't touched, except for its place on Home. Only a project that holds several widgets, Pages or icon sets is split. One with only scripts isn't, however many it has.

**When it runs.** Only with the app open in front and the phone unlocked, before the first screen lists anything, and after a run under way has ended. iOS also starts the app in the background, for a refresh or a button; such a start never splits anything, and must find every widget working even when a split was stopped half way.

**A widget that has no key yet** (chair, 2026-12-26). A widget gets its key when the app first sends it, so one added in Files a moment ago has none. The split then writes nothing and leaves the project whole for now, because Undo finds each widget by its key. It never makes a key itself. The app's next listing sends the widget and so gives it one, and the split is tried again at every start in front until it is done. If it is still refused after a listing, the project's cards say why and what to do. The person is not asked whether to split.

**What the original keeps.** Its folder, folder name, ID, saved keys, all its files, its History and its chat, and one of its things. A widget that is placed on a Home Screen comes first, then any widget, then a Page, then an icon set.

**What each other widget or Page gets.** A new folder and a new ID, with a full copy of the project's files, components included, and of its saved keys. Its History starts with one version that names the project it came from.

**What never changes for a placed widget.** Its key (ADR-012 section 5), its folder in the shared container, and the names iOS knows it by. A key is copied from the record and never made again from the new ID, even though it then begins with another item's ID.

**Scripts beside a widget or Page stay in the original's folder.** A script often writes what the widget there shows; taking it out could stop that widget. It still runs, Shortcuts still finds it, and Home lists it with the name of the widget it sits with.

**Icon sets** in a project with other things become items of their own by the same rule as a Page.

**A file that isn't the item's own thing is never sent to a widget.** The original still holds the code of a widget that moved out, and without this rule an edit there could send the old code over the new.

**Order of work, each step written in a journal first, so that a crash at any point is finished at the next launch:**

1. Check the free space for a full copy. If there isn't enough, split nothing and say so. The app works as before.
2. Copy aside every folder it will change, every project file and the app's index. This is not the backup in Settings: that one leaves out keys and some files, and comes back as code from someone else.
3. Write the plan: which thing goes where, with which new ID, and which are connected.
4. Make the new folders under hidden names, each with its files and its own project file.
5. Copy the saved keys and read each one back. Keys are copied, never moved, and the originals are not deleted. A key that can't be read because the phone is locked stops the split; it never counts as "no key". The data kept for a widget and the Builder's own copies go too.
6. Write the record of section 4 and the connections.
7. Write the index, then give the folders their real names, then write the original's project file. The index comes first because the app takes a folder it doesn't know for someone else's, and would give its widgets new keys.
8. Last, tell each placed widget which item it belongs to.
9. Say once what was split, with Undo.

**While the journal is open,** nothing that lists the projects writes the index, and sends, imports, saves and deletes wait until the split is finished. A refresh or a Shortcut can list the projects half way through step 7 or 8, and would otherwise mark an item as missing or as someone else's (Idris).

A run that began before the split must still find its keys and files at the end of it. ADR-012's move handled that by keeping the old ones for a time; here it has to be shown again by its own test.

**A project from someone else that is already on the phone stays whole until the person makes it theirs** (chair, 2026-12-26; before, it was to be split like the others). Home shows a card for each thing in it, and nothing in it runs. Make It Mine is asked once, on the page that lists all its code, and the next start splits it. The rule goes by the project's mark, not by a missing key: one found in Files has keys already. It is asked wherever the app starts a split, at a start or from a project's menu, not in the plan, because the same plan opens a shared file or a backup that holds several things. There, each item is still from someone else and does not run until the person makes it theirs.

**The split is run on copies of real folders long before it is switched on.** It is one piece of code that takes folders in and gives a plan out, so the same code opens old backups and shared files that hold several things.

## 6. Undo, History and deleting

- **Undo** puts the project back as it was: the folder, its file, the index and which item each placed widget belongs to. The folders the split made are set aside, not deleted. Placed widgets keep their keys, so they keep running.
- If nobody has edited any of the items, Undo asks nothing. After an edit, it names what was edited and asks first; the edited copies are kept.
- After Undo the app does not split that project again by itself. Home shows its things as section 2 item 6 says, and its menu can split it. "Undone" and "refused" are kept apart: only a refused split is tried again by itself.
- The copy made before the split stays until the person deletes it in Settings, where its size is shown.
- **Go Back** to a version from before the split restores that item's own files. It never brings back a widget or Page that is now another item (this changes ADR-014, item 5).
- **Deleting a Page** first names the widgets that open it. A later tap on one of them says the Page was deleted and offers Choose Another Page.
- **While a project is whole,** Delete, Rename, Share or Go Back on one of its cards names the other things it reaches and asks, before it does anything (chair, 2026-12-26).

## 7. When it is safe

One switch covers everything a person must not get in parts: new things made as items, the split, Home, the one-item Builder and the new words. All of it goes into the main app **switched off**. The switch goes on once, for all of it, by a change of its own (step 10 of the plan), only when all of these are done. So a merge alone can never split anyone's projects. For the check in item 3 it is on in a test copy of the app only.

1. **On the Mac:** made-up projects of every kind, stopped at every step and run twice (the second run changes nothing), and copies of the test app's real folders, where projects with two widgets were really split and put back, not only refused.
2. **Each tap, link, layout, Shortcut, backup and shared file made before the split** opens the right item after it.
3. **On the company iPhone:** the app as it is now, with a widget from a project of several, a ready-made widget, a Shortcut, a saved key and a layout already set up. The new app is installed over it, never fresh. The widgets are photographed before, straight after and after a restart, and each keeps drawing and updating. Then Undo, and the same again.
4. **A button that opens a Page on Small and on the Lock Screen** is tried on that iPhone. Our sources disagree on whether one button can open its own Page on those sizes, so it isn't known until it is tried. (A tap on the whole widget opens a Page on every size today.) If it can't, the app says so where the button is made. Step 1 of the plan has no switch, so a build can have it before this is known only if the button's row says it may not work there.
5. Someone other than the author reads the code of the split, whole.

A new build still waits for an Investor's word. This record doesn't give it.

## 8. What is lost

- Changing shared code once for several widgets. This includes button functions shared between a project's widgets.
- Components linked between two widgets. Links inside one widget stay.
- One History and one chat for several things. The old ones stay with the original.
- A function that fetches data once for several widgets: each widget now runs its own. A saved file that two of them share today stays shared (section 3 item 6).
- Some space: each item has its own copy of the files.

## 9. What stands of ADR-012


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: 9. What stands of ADR-012, scrolls sideways" style="--tw:512px" markdown="1">

| Section of ADR-012 | Now |
|---|---|
| 1 Decision | Items 1 and 3 change: the unit is the item of section 2. Items 2 and 4 to 8 stand |
| 2 The folder | Stands, one folder for each item |
| 3 The ID | Stands whole, with its rules for copied, replaced, restored and missing folders |
| 4 The project file | The format stands. The app makes files with one thing in them, and reads files with several |
| 5 What comes from the ID | Stands. A key can now begin with another item's ID, which section 5 there already allows: keys are stored, never made again |
| 6 The tested move | Done, on every phone that has it. Its pattern (a journal, copy first, resume after a crash, run twice) is the pattern of the split |
| 7 Code from someone else | **Stands whole: shown, never run, until the person makes it theirs.** Every item made from such a project keeps that mark |
| 8 Versions and updates | Stands, for each item |
| 9 Tap and button choices | Stands, but a Page is named by item and name (section 2 item 3), and no longer has to be in the same project |
| 10 to 13 | History |

</div>


## 10. What it changes in other records

Each has one line pointing here, and nothing else in it was rewritten.

- **ADR-001** section 2: the unit is the item, not the project.
- **ADR-006** section 14: a shared or Gallery item is one widget or one Page; a look or a pattern is a widget of its own, and Get All adds them together.
- **ADR-008** sections 23, 25 and 26: the project screen, its groups of parts and the parts picker go. The Builder opens one item.
- **ADR-011** sections 1, 7 and 8: `page` may name any of the person's own Pages; functions shared between widgets go; a deleted Page is as section 6 here.
- **ADR-013**: a layout finds its widgets through the record of section 4.
- **ADR-014** item 5: Go Back restores one item's files.

The pages for people (`documents/`) change with the step that changes the app, not before.

## 11. What would make this fail


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: 11. What would make this fail, scrolls sideways" style="--tw:960px" markdown="1">

| What | How we would see it | What we do |
|---|---|---|
| A placed widget goes blank or stops updating | The iPhone check in section 7 | The split is not switched on |
| A Page stops changing its widget | The test with a list edited on a Page | Section 3 item 5: connect when in doubt |
| An old tap or Shortcut opens nothing | The test of every kind of old link | The record of section 4 is written before the first split |
| A saved key is missing after the split | The read-back in step 5, and the test with a run under way | The step stops, the originals are still there |
| The phone is full | The free-space check | Nothing is split, and the app says why |
| Two copies of one widget grow apart where the person wanted one | People tell us | T-7110, the person's own components, is the place for it |

</div>
{% endraw %}

</div>
